#import "PythonEngine.h"
#import <UIKit/UIKit.h>
#include <Python/Python.h>
#include <signal.h>

// The Python version bundled by scripts/prepare_python.sh.
static NSString *const kPythonTag = @"3.12";

static AWNativeCallHandler gCallHandler = nil;
static NSCondition *gEventLock = nil;
static NSMutableArray<NSArray<NSString *> *> *gEvents = nil;
static BOOL gInitialized = NO;
static BOOL gRunning = NO;

#pragma mark - _aw_native built-in module

static PyObject *aw_native_call(PyObject *self, PyObject *args) {
    const char *method = NULL;
    const char *payload = NULL;
    if (!PyArg_ParseTuple(args, "ss", &method, &payload)) {
        return NULL;
    }
    AWNativeCallHandler handler = gCallHandler;
    if (handler == nil) {
        PyErr_SetString(PyExc_RuntimeError, "native bridge is not ready");
        return NULL;
    }
    NSString *methodString = [NSString stringWithUTF8String:method];
    NSString *payloadString = [NSString stringWithUTF8String:payload] ?: @"null";
    __block NSString *result = nil;
    Py_BEGIN_ALLOW_THREADS
    @autoreleasepool {
        result = handler(methodString, payloadString);
    }
    Py_END_ALLOW_THREADS
    if (result == nil) {
        Py_RETURN_NONE;
    }
    return PyUnicode_FromString(result.UTF8String);
}

static PyObject *aw_native_next_event(PyObject *self, PyObject *args) {
    double timeout = 1.0;
    if (!PyArg_ParseTuple(args, "|d", &timeout)) {
        return NULL;
    }
    __block NSArray<NSString *> *event = nil;
    Py_BEGIN_ALLOW_THREADS
    [gEventLock lock];
    NSDate *deadline = [NSDate dateWithTimeIntervalSinceNow:MAX(0.0, timeout)];
    while (gEvents.count == 0) {
        if (![gEventLock waitUntilDate:deadline]) {
            break;
        }
    }
    if (gEvents.count > 0) {
        event = gEvents.firstObject;
        [gEvents removeObjectAtIndex:0];
    }
    [gEventLock unlock];
    Py_END_ALLOW_THREADS
    if (event == nil) {
        Py_RETURN_NONE;
    }
    return Py_BuildValue("(ss)", event[0].UTF8String, event[1].UTF8String);
}

static PyObject *aw_native_log(PyObject *self, PyObject *args) {
    const char *message = NULL;
    if (!PyArg_ParseTuple(args, "s", &message)) {
        return NULL;
    }
    NSLog(@"[engine] %s", message);
    Py_RETURN_NONE;
}

static PyMethodDef AWNativeMethods[] = {
    {"call", aw_native_call, METH_VARARGS, "call(method, payload_json) -> result_json | None"},
    {"next_event", aw_native_next_event, METH_VARARGS, "next_event(timeout=1.0) -> (name, payload_json) | None"},
    {"log", aw_native_log, METH_VARARGS, "log(message)"},
    {NULL, NULL, 0, NULL},
};

static struct PyModuleDef AWNativeModule = {
    PyModuleDef_HEAD_INIT, "_aw_native", "Bridge from the engine to the iOS app.", -1, AWNativeMethods,
};

static PyObject *PyInit_aw_native(void) {
    return PyModule_Create(&AWNativeModule);
}

#pragma mark - Interpreter

static NSString *FormatCurrentException(void) {
    PyObject *type = NULL, *value = NULL, *traceback = NULL;
    PyErr_Fetch(&type, &value, &traceback);
    PyErr_NormalizeException(&type, &value, &traceback);
    NSString *text = @"unknown Python error";
    PyObject *module = PyImport_ImportModule("traceback");
    if (module != NULL && type != NULL) {
        PyObject *format = PyObject_GetAttrString(module, "format_exception");
        if (format != NULL) {
            PyObject *lines = PyObject_CallFunctionObjArgs(
                format, type, value ?: Py_None, traceback ?: Py_None, NULL);
            if (lines != NULL) {
                PyObject *empty = PyUnicode_FromString("");
                PyObject *joined = PyUnicode_Join(empty, lines);
                if (joined != NULL) {
                    const char *utf8 = PyUnicode_AsUTF8(joined);
                    if (utf8 != NULL) {
                        text = [NSString stringWithUTF8String:utf8];
                    }
                    Py_DECREF(joined);
                }
                Py_XDECREF(empty);
                Py_DECREF(lines);
            }
            Py_DECREF(format);
        }
        Py_DECREF(module);
    }
    PyErr_Clear();
    Py_XDECREF(type);
    Py_XDECREF(value);
    Py_XDECREF(traceback);
    return text;
}

static NSString *AppendSearchPath(PyConfig *config, NSString *path) {
    wchar_t *wide = Py_DecodeLocale(path.UTF8String, NULL);
    PyStatus status = PyWideStringList_Append(&config->module_search_paths, wide);
    PyMem_RawFree(wide);
    if (PyStatus_Exception(status)) {
        return [NSString stringWithFormat:@"Unable to add %@ to the module path: %s", path, status.err_msg];
    }
    return nil;
}

/// Initializes the interpreter on the calling thread. Returns an error message, or nil.
static NSString *InitializeInterpreter(void) {
    NSString *resources = NSBundle.mainBundle.resourcePath;
    NSString *home = [resources stringByAppendingPathComponent:@"python"];
    NSString *stdlib = [home stringByAppendingFormat:@"/lib/python%@", kPythonTag];

    PyPreConfig preconfig;
    PyPreConfig_InitIsolatedConfig(&preconfig);
    preconfig.utf8_mode = 1;
    preconfig.configure_locale = 1;
    PyStatus status = Py_PreInitialize(&preconfig);
    if (PyStatus_Exception(status)) {
        return [NSString stringWithFormat:@"Unable to pre-initialize Python: %s", status.err_msg];
    }

    if (PyImport_AppendInittab("_aw_native", PyInit_aw_native) != 0) {
        return @"Unable to register the _aw_native module";
    }

    PyConfig config;
    PyConfig_InitIsolatedConfig(&config);
    config.buffered_stdio = 0;
    // The app bundle is signed and read-only; bytecode is compiled at build time.
    config.write_bytecode = 0;
    // UIKit owns signals; Python must not replace the crash handlers.
    config.install_signal_handlers = 0;
    // Which also leaves SIGPIPE at its default, ending the process: Python ignores it only when it
    // installs its handlers. A write to a connection the other side has closed then killed the app
    // instead of raising BrokenPipeError, and leaving the app closes them (the page's streams, the
    // sockets iOS takes back from a suspended app): every switch to another app and back started
    // the app again. Ignoring SIGPIPE is not a crash handler; crashes still reach UIKit's.
    signal(SIGPIPE, SIG_IGN);
    config.module_search_paths_set = 1;

    wchar_t *wideHome = Py_DecodeLocale(home.UTF8String, NULL);
    status = PyConfig_SetString(&config, &config.home, wideHome);
    PyMem_RawFree(wideHome);
    if (PyStatus_Exception(status)) {
        PyConfig_Clear(&config);
        return [NSString stringWithFormat:@"Unable to set the Python home: %s", status.err_msg];
    }
    status = PyConfig_Read(&config);
    if (PyStatus_Exception(status)) {
        PyConfig_Clear(&config);
        return [NSString stringWithFormat:@"Unable to read the Python configuration: %s", status.err_msg];
    }
    NSArray<NSString *> *paths = @[
        stdlib,
        [stdlib stringByAppendingPathComponent:@"lib-dynload"],
        [resources stringByAppendingPathComponent:@"app"],
    ];
    for (NSString *path in paths) {
        NSString *error = AppendSearchPath(&config, path);
        if (error != nil) {
            PyConfig_Clear(&config);
            return error;
        }
    }
    status = Py_InitializeFromConfig(&config);
    PyConfig_Clear(&config);
    if (PyStatus_Exception(status)) {
        return [NSString stringWithFormat:@"Unable to initialize Python: %s", status.err_msg];
    }

    // app_packages holds the bundled wheels; addsitedir also runs their .pth files.
    NSString *packages = [resources stringByAppendingPathComponent:@"app_packages"];
    PyObject *site = PyImport_ImportModule("site");
    PyObject *added = site ? PyObject_CallMethod(site, "addsitedir", "s", packages.UTF8String) : NULL;
    Py_XDECREF(site);
    if (added == NULL) {
        return [@"Unable to add app_packages:\n" stringByAppendingString:FormatCurrentException()];
    }
    Py_DECREF(added);
    return nil;
}

/// Runs `module` as __main__ on the calling thread, which must hold the GIL.
static int RunModule(NSString *module, NSString **traceback) {
    PyObject *runpy = PyImport_ImportModule("runpy");
    PyObject *run = runpy ? PyObject_GetAttrString(runpy, "_run_module_as_main") : NULL;
    Py_XDECREF(runpy);
    if (run == NULL) {
        *traceback = FormatCurrentException();
        return -2;
    }
    PyObject *result = PyObject_CallFunction(run, "si", module.UTF8String, 0);
    Py_DECREF(run);
    if (result != NULL) {
        Py_DECREF(result);
        return 0;
    }
    if (PyErr_ExceptionMatches(PyExc_SystemExit)) {
        PyObject *type = NULL, *value = NULL, *tb = NULL;
        PyErr_Fetch(&type, &value, &tb);
        PyErr_NormalizeException(&type, &value, &tb);
        int code = 0;
        PyObject *codeObject = value ? PyObject_GetAttrString(value, "code") : NULL;
        if (codeObject != NULL && PyLong_Check(codeObject)) {
            code = (int)PyLong_AsLong(codeObject);
        } else if (codeObject != NULL && codeObject != Py_None) {
            code = 1;
            PyObject *text = PyObject_Str(codeObject);
            const char *utf8 = text ? PyUnicode_AsUTF8(text) : NULL;
            if (utf8 != NULL) {
                *traceback = [NSString stringWithUTF8String:utf8];
            }
            Py_XDECREF(text);
        }
        Py_XDECREF(codeObject);
        Py_XDECREF(type);
        Py_XDECREF(value);
        Py_XDECREF(tb);
        PyErr_Clear();
        return code;
    }
    *traceback = FormatCurrentException();
    return -6;
}

@implementation PythonEngine

+ (void)initialize {
    if (self == [PythonEngine class]) {
        gEventLock = [[NSCondition alloc] init];
        gEvents = [NSMutableArray array];
    }
}

+ (void)setNativeCallHandler:(AWNativeCallHandler)handler {
    gCallHandler = [handler copy];
}

+ (BOOL)isRunning {
    @synchronized(self) {
        return gRunning;
    }
}

+ (void)postEvent:(NSString *)name payload:(NSString *)payload {
    [gEventLock lock];
    [gEvents addObject:@[name, payload ?: @"null"]];
    [gEventLock signal];
    [gEventLock unlock];
}

+ (void)startModule:(NSString *)module
        environment:(NSDictionary<NSString *, NSString *> *)environment
         completion:(void (^)(int, NSString *_Nullable))completion {
    @synchronized(self) {
        if (gRunning) {
            return;
        }
        gRunning = YES;
    }
    NSString *moduleName = [module copy];
    NSDictionary *env = [environment copy];
    void (^done)(int, NSString *) = [completion copy];
    NSThread *thread = [[NSThread alloc] initWithBlock:^{
        NSString *traceback = nil;
        int code = 0;
        @autoreleasepool {
            for (NSString *key in env) {
                setenv(key.UTF8String, [env[key] UTF8String], 1);
            }
            BOOL first = !gInitialized;
            PyGILState_STATE gil = PyGILState_UNLOCKED;
            if (first) {
                setenv("LANG", [NSString stringWithFormat:@"%@.UTF-8",
                                         NSLocale.currentLocale.localeIdentifier].UTF8String, 1);
                NSString *error = InitializeInterpreter();
                if (error != nil) {
                    traceback = error;
                    code = -1;
                } else {
                    gInitialized = YES;
                }
            } else {
                gil = PyGILState_Ensure();
                // Later runs read the new environment through os.environ.
                PyObject *os = PyImport_ImportModule("os");
                PyObject *environ = os ? PyObject_GetAttrString(os, "environ") : NULL;
                for (NSString *key in env) {
                    PyObject *value = PyUnicode_FromString([env[key] UTF8String]);
                    if (environ != NULL && value != NULL) {
                        PyMapping_SetItemString(environ, key.UTF8String, value);
                    }
                    Py_XDECREF(value);
                }
                Py_XDECREF(environ);
                Py_XDECREF(os);
                PyErr_Clear();
            }
            if (code == 0) {
                code = RunModule(moduleName, &traceback);
            }
            if (first && gInitialized) {
                // Keep the interpreter alive for a later run; just give up the GIL.
                PyEval_SaveThread();
            } else if (!first) {
                PyGILState_Release(gil);
            }
        }
        @synchronized([PythonEngine class]) {
            gRunning = NO;
        }
        dispatch_async(dispatch_get_main_queue(), ^{
            done(code, traceback);
        });
    }];
    thread.name = @"agent-engine";
    // The engine recurses deeply (JSON, regex, asyncio); secondary threads default to 512 KiB.
    thread.stackSize = 16 * 1024 * 1024;
    thread.qualityOfService = NSQualityOfServiceUserInitiated;
    [thread start];
}

@end
