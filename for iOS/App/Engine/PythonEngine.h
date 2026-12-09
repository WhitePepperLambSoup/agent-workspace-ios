#import <Foundation/Foundation.h>

NS_ASSUME_NONNULL_BEGIN

/// Handles one call from Python (`_aw_native.call(method, payload)`).
/// Runs on the calling Python thread with the GIL released; returns a JSON string (or nil for null).
typedef NSString * _Nullable (^AWNativeCallHandler)(NSString *method, NSString *payload);

/// Hosts the embedded CPython runtime that runs the agent engine.
///
/// Python lives on its own thread with a large stack. The engine's entry module blocks while the
/// gateway serves; when it returns or raises, `completion` reports the exit code and any traceback.
@interface PythonEngine : NSObject

/// Installs the handler behind the `_aw_native` built-in module. Call before `startModule`.
+ (void)setNativeCallHandler:(AWNativeCallHandler)handler;

/// Starts the interpreter once per process and runs `module` as `__main__`.
/// `environment` entries are exported with setenv before the interpreter starts.
+ (void)startModule:(NSString *)module
        environment:(NSDictionary<NSString *, NSString *> *)environment
         completion:(void (^)(int exitCode, NSString *_Nullable traceback))completion;

/// Whether the interpreter thread is running.
+ (BOOL)isRunning;

/// Delivers an event to Python's `_aw_native` event queue (read by `_aw_native.next_event`).
+ (void)postEvent:(NSString *)name payload:(NSString *)payload;

@end

NS_ASSUME_NONNULL_END
