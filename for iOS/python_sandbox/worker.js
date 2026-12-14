// The Python sandbox's worker: Pyodide (CPython compiled to WebAssembly) running one script at a
// time for run_python (ios_adapter/python_tool.py, App/Native/PythonSandbox.swift).
//
// It stays up between runs, so packages already loaded are not loaded again and only workspace
// files that changed since the last run are copied in. Nothing here reaches the network: every
// load goes to the app's aw-python: scheme (the page's content policy allows nothing else), which
// serves Pyodide from the app and fetches packages that are not in it. While a run approved with
// network_hosts runs, the code's http(s) requests go to the app too (net?u=), which makes them to
// those hosts only (SandboxNetwork.swift).
import { loadPyodide } from "./pyodide/pyodide.mjs";

const BASE = new URL("./", import.meta.url).href;
const WORKSPACE = "/workspace";
const FONT_DIR = "/usr/share/fonts/truetype/droid";
const FONT_PATH = `${FONT_DIR}/DroidSansFallbackFull.ttf`;
const MPL_DIR = "/home/pyodide/.matplotlib";
const FETCHES = 6;
const LIVE_LIMIT = 256 * 1024;
const HEAD_KEEP = 48 * 1024;
const TAIL_KEEP = 16 * 1024;
const FILE_LIMIT = 32 * 1024 * 1024;
const SAVE_LIMIT = 64 * 1024 * 1024;
const PYPI_INDEX = `${BASE}pypi/{package_name}/json`;
// micropip downloads wheels only from http(s) addresses, so the app lists PyPI's files under this
// one (PythonSandbox.swift) and the worker fetches them from the app instead.
const PYPI_FILES = "https://pypi-files.invalid/";

let networkOn = false;
const throughApp = (url) =>
  networkOn && /^https?:\/\//i.test(url) && !url.startsWith(PYPI_FILES) ? `${BASE}net?u=${encodeURIComponent(url)}` : url;

const nativeFetch = self.fetch.bind(self);
self.fetch = (input, init) => {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input && input.url;
  if (typeof url === "string" && url.startsWith(PYPI_FILES)) {
    return nativeFetch(`${BASE}pypi-files/${url.slice(PYPI_FILES.length)}`, init);
  }
  const routed = typeof url === "string" ? throughApp(url) : url;
  if (routed !== url) return nativeFetch(typeof input === "object" && !(input instanceof URL) ? new Request(routed, input) : routed, init);
  return nativeFetch(input, init);
};

// requests (urllib3's Pyodide support), pyodide.http.pyxhr and runner.py's urllib handler.
if (self.XMLHttpRequest) {
  const NativeRequest = self.XMLHttpRequest;
  self.XMLHttpRequest = class extends NativeRequest {
    open(method, url, ...rest) {
      return super.open(method, throughApp(url instanceof URL ? url.href : String(url)), ...rest);
    }
  };
}

let pyodide = null;
let runner = null;
let rootKey = null;
let pipNames = {};
let fontReady = false;
let importIndex = null;
const synced = new Map();
const savedState = new Set();
const installedFromPypi = new Set();
let busy = Promise.resolve();

const post = (message, transfer) => self.postMessage(message, transfer || []);
const now = () => performance.now();
const ms = (value) => (value instanceof Date ? value.getTime() : Number(value));
const dirname = (path) => path.slice(0, Math.max(path.lastIndexOf("/"), 0)) || "/";
const encodePath = (path) => path.split("/").map(encodeURIComponent).join("/");

function exists(path) {
  try {
    pyodide.FS.stat(path);
    return true;
  } catch (error) {
    return false;
  }
}

function removeTree(path) {
  const FS = pyodide.FS;
  if (!exists(path)) return;
  for (const name of FS.readdir(path)) {
    if (name === "." || name === "..") continue;
    const child = `${path}/${name}`;
    if (FS.isDir(FS.stat(child).mode)) removeTree(child);
    else FS.unlink(child);
  }
  if (path !== WORKSPACE) FS.rmdir(path);
}

function walk(path, visit) {
  const FS = pyodide.FS;
  for (const name of FS.readdir(path)) {
    if (name === "." || name === ".." || name === "__pycache__") continue;
    const child = `${path}/${name}`;
    const stat = FS.stat(child);
    if (FS.isDir(stat.mode)) walk(child, visit);
    else if (FS.isFile(stat.mode)) visit(child, stat);
  }
}

async function pool(items, limit, work) {
  let next = 0;
  const lanes = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) await work(items[next++]);
  });
  await Promise.all(lanes);
}

// Output kept the way the app's run_terminal keeps it: the start and the end of each stream, the
// first part also shown live.
function makeStream(name, id, live) {
  const decoder = new TextDecoder();
  let head = "";
  let tail = "";
  let total = 0;
  let pending = "";
  let last = 0;
  const send = () => {
    if (pending && live.sent < LIVE_LIMIT) {
      const text = pending.slice(0, LIVE_LIMIT - live.sent);
      live.sent += text.length;
      post({ kind: "output", id, stream: name, text });
    }
    pending = "";
    last = now();
  };
  const add = (text) => {
    if (!text) return;
    total += text.length;
    if (live.sent + pending.length < LIVE_LIMIT) pending += text;
    if (head.length < HEAD_KEEP) {
      const room = HEAD_KEEP - head.length;
      head += text.slice(0, room);
      text = text.slice(room);
    }
    if (text) tail = (tail + text).slice(-TAIL_KEEP);
  };
  return {
    write(buffer) {
      add(decoder.decode(buffer, { stream: true }));
      if (pending.length > 8192 || now() - last > 120) send();
      return buffer.length;
    },
    note(text) {
      add(text);
      send();
    },
    finish() {
      add(decoder.decode());
      send();
      const dropped = total - head.length - tail.length;
      return dropped > 0 ? `${head}\n… ${dropped} characters left out …\n${tail}` : head + tail;
    },
    get total() {
      return total;
    },
  };
}

function lockIndex() {
  if (importIndex) return importIndex;
  importIndex = new Map();
  for (const [name, entry] of Object.entries(pyodide.lockfile.packages)) {
    for (const module of entry.imports || []) if (!importIndex.has(module)) importIndex.set(module, name);
  }
  return importIndex;
}

const normalize = (name) => name.trim().toLowerCase().replace(/[-_.]+/g, "-");

// loadedPackages is keyed by each package's own spelling ("Pillow"), the lock by the normalized
// name ("pillow"): pillow, loaded with matplotlib, was reported as "could not be loaded".
function isLoaded(name) {
  if (!name) return false;
  if (pyodide.loadedPackages[name]) return true;
  const wanted = normalize(name);
  return Object.keys(pyodide.loadedPackages).some((loaded) => normalize(loaded) === wanted);
}

async function pipInstall(names, report) {
  if (!names.length) return;
  if (!pyodide.loadedPackages.micropip) {
    await pyodide.loadPackage("micropip", { messageCallback: () => {}, errorCallback: (text) => report.notes.push(text) });
  }
  const micropip = pyodide.pyimport("micropip");
  for (const name of names) {
    report.notes.push(`Installing ${name} from PyPI`);
    try {
      await micropip.install.callKwargs(name, { index_urls: [PYPI_INDEX] });
      installedFromPypi.add(name);
      for (const module of runner.top_level(name).toJs()) pipNames[module] = name;
      report.loaded.push(name);
    } catch (error) {
      const message = String(error && error.message ? error.message : error).split("\n").filter(Boolean).pop() || "failed";
      report.failed.push({ name, reason: message.slice(0, 300) });
    }
  }
  post({ kind: "pip", names: pipNames });
}

// Packages for what the code imports (from the app's Pyodide distribution, or PyPI for pure-Python
// ones installed before) and those asked for by name (pip install).
async function ensurePackages(imported, asked, report) {
  const index = lockIndex();
  const lock = pyodide.lockfile.packages;
  const wanted = new Set();
  const fromPypi = new Set();
  for (const module of imported) {
    if (index.has(module)) wanted.add(index.get(module));
    else if (pipNames[module] && !installedFromPypi.has(pipNames[module])) fromPypi.add(pipNames[module]);
  }
  for (const raw of asked) {
    const name = normalize(raw.split(/[<>=!~\[; ]/)[0] || "");
    if (!name) continue;
    if (lock[name]) wanted.add(name);
    else if (!installedFromPypi.has(name)) fromPypi.add(name);
  }
  const missing = [...wanted].filter((name) => !isLoaded(name));
  if (missing.length) {
    const errors = [];
    await pyodide.loadPackage(missing, {
      messageCallback: (text) => report.notes.push(text),
      errorCallback: (text) => errors.push(text),
    });
    for (const name of missing) {
      if (isLoaded(name)) report.loaded.push(name);
      else report.failed.push({ name, reason: (errors.find((text) => text.includes(name)) || errors[0] || "could not be loaded").slice(0, 300) });
    }
  }
  await pipInstall([...fromPypi].filter((name) => !report.loaded.includes(name)), report);
}

async function setUpFonts() {
  if (fontReady || !(isLoaded("matplotlib") || isLoaded("pillow"))) return;
  fontReady = true;
  const FS = pyodide.FS;
  try {
    const response = await fetch(`${BASE}fonts/DroidSansFallbackFull.ttf`);
    if (response.ok) {
      FS.mkdirTree(FONT_DIR);
      FS.writeFile(FONT_PATH, new Uint8Array(await response.arrayBuffer()));
    }
  } catch (error) {}
  // matplotlib's font list, built once on this device (scanning the fonts takes seconds).
  try {
    const listing = await fetch(`${BASE}state/matplotlib/`);
    for (const name of listing.ok ? await listing.json() : []) {
      if (!/^fontlist-v\d+\.json$/.test(name)) continue;
      const file = await fetch(`${BASE}state/matplotlib/${name}`);
      if (!file.ok) continue;
      FS.writeFile(`${MPL_DIR}/${name}`, await file.text());
      savedState.add(name);
    }
  } catch (error) {}
}

function keepState() {
  const FS = pyodide.FS;
  for (const name of FS.readdir(MPL_DIR)) {
    if (!/^fontlist-v\d+\.json$/.test(name) || savedState.has(name)) continue;
    savedState.add(name);
    post({ kind: "state", name: `matplotlib/${name}`, text: FS.readFile(`${MPL_DIR}/${name}`, { encoding: "utf8" }) });
  }
}

// Workspace files in: only those new or changed since the last run (the app lists what is there).
async function syncIn(command, report) {
  const FS = pyodide.FS;
  if (command.root_key !== rootKey) {
    removeTree(WORKSPACE);
    FS.mkdirTree(WORKSPACE);
    synced.clear();
    rootKey = command.root_key;
  }
  const listed = new Set();
  const wanted = [];
  for (const [path, size, mtime] of command.files) {
    const full = `${WORKSPACE}/${path}`;
    if (size < 0) {
      FS.mkdirTree(full);
      continue;
    }
    listed.add(path);
    const known = synced.get(path);
    if (known && known.size === size && known.mtime === mtime && exists(full)) continue;
    wanted.push([path, mtime]);
  }
  for (const path of [...synced.keys()]) {
    if (listed.has(path)) continue;
    try {
      FS.unlink(`${WORKSPACE}/${path}`);
    } catch (error) {}
    synced.delete(path);
  }
  let bytes = 0;
  await pool(wanted, FETCHES, async ([path, mtime]) => {
    try {
      const response = await fetch(`${BASE}workspace/${encodePath(path)}?run=${command.id}`);
      if (!response.ok) throw new Error(`status ${response.status}`);
      const data = new Uint8Array(await response.arrayBuffer());
      const full = `${WORKSPACE}/${path}`;
      FS.mkdirTree(dirname(full));
      if (exists(full) && FS.isDir(FS.stat(full).mode)) removeTree(full);
      FS.writeFile(full, data);
      FS.utime(full, mtime, mtime);
      synced.set(path, { size: data.length, mtime });
      bytes += data.length;
    } catch (error) {
      report.not_copied.push(path);
    }
  });
  report.copied = wanted.length - report.not_copied.length;
  report.copied_bytes = bytes;
}

// Files the run wrote or deleted go back to the workspace.
function syncOut(id, report) {
  const changed = [];
  const seen = new Set();
  walk(WORKSPACE, (full, stat) => {
    const path = full.slice(WORKSPACE.length + 1);
    seen.add(path);
    const known = synced.get(path);
    const mtime = ms(stat.mtime);
    if (!known || known.size !== stat.size || known.mtime !== mtime) changed.push({ path, size: stat.size, mtime });
  });
  changed.sort((a, b) => a.size - b.size);
  let saved = 0;
  for (const file of changed) {
    if (file.size > FILE_LIMIT || saved + file.size > SAVE_LIMIT) {
      report.not_saved.push(file.path);
      continue;
    }
    const data = pyodide.FS.readFile(`${WORKSPACE}/${file.path}`);
    saved += data.length;
    post({ kind: "file", id, path: file.path, mtime: file.mtime, data }, [data.buffer]);
    synced.set(file.path, { size: file.size, mtime: file.mtime });
    report.written.push(file.path);
  }
  for (const [path, known] of [...synced]) {
    if (seen.has(path)) continue;
    post({ kind: "remove", id, path, size: known.size, mtime: known.mtime });
    synced.delete(path);
    report.removed.push(path);
  }
}

function pythonFiles(folder) {
  const FS = pyodide.FS;
  const found = [];
  try {
    for (const name of FS.readdir(folder)) {
      if (name.endsWith(".py")) found.push(`${folder}/${name}`);
      if (found.length >= 64) break;
    }
  } catch (error) {}
  return found;
}

async function boot(command) {
  const started = now();
  pipNames = command.pip || {};
  pyodide = await loadPyodide({
    indexURL: `${BASE}pyodide/`,
    lockFileURL: `${BASE}pyodide/pyodide-lock.json`,
    packageBaseUrl: `${BASE}packages/`,
    env: { HOME: "/home/pyodide", MPLBACKEND: "Agg", MPLCONFIGDIR: MPL_DIR },
    stdout: () => {},
    stderr: () => {},
  });
  const FS = pyodide.FS;
  FS.mkdirTree(WORKSPACE);
  FS.mkdirTree(MPL_DIR);
  FS.mkdirTree("/lib/aw");
  FS.writeFile("/lib/aw/aw_runner.py", await (await fetch(`${BASE}runner.py`)).text());
  pyodide.runPython("import sys; sys.path.insert(0, '/lib/aw')");
  runner = pyodide.pyimport("aw_runner");
  post({ kind: "booted", ms: Math.round(now() - started), version: pyodide.version });
  if (command.preload && command.preload.length) await warm(command.preload);
}

async function warm(names) {
  const started = now();
  const report = { loaded: [], failed: [], notes: [] };
  await ensurePackages(names, [], report);
  await setUpFonts();
  const modules = names.filter((name) => isLoaded(lockIndex().get(name)));
  runner.warm(pyodide.toPy(modules));
  keepState();
  post({ kind: "warmed", ms: Math.round(now() - started), modules });
}

async function run(command) {
  const started = now();
  const live = { sent: 0 };
  const stdout = makeStream("stdout", command.id, live);
  const stderr = makeStream("stderr", command.id, live);
  const report = {
    copied: 0, copied_bytes: 0, not_copied: [], written: [], removed: [], not_saved: [],
    packages: { loaded: [], failed: [], notes: [] },
  };
  // Until the code starts, what Pyodide and micropip print (loading packages) is a note, not output.
  const decoder = new TextDecoder();
  const toNotes = (buffer) => {
    const text = decoder.decode(buffer, { stream: true }).trim();
    if (text && report.packages.notes.length < 50) report.packages.notes.push(text.slice(0, 300));
    return buffer.length;
  };
  pyodide.setStdout({ write: toNotes });
  pyodide.setStderr({ write: toNotes });
  let input = typeof command.input === "string" && command.input ? command.input : null;
  pyodide.setStdin({
    stdin: () => {
      const text = input;
      input = null;
      return text;
    },
  });
  await syncIn(command, report);
  const cwd = command.cwd && command.cwd !== "." ? `${WORKSPACE}/${command.cwd}` : WORKSPACE;
  pyodide.FS.mkdirTree(cwd);
  const script = command.mode === "script" ? `${WORKSPACE}/${command.script}` : "";
  const files = command.mode === "script" ? [script, ...pythonFiles(dirname(script))] : pythonFiles(cwd);
  const imported = runner.imports(pyodide.toPy(files), command.mode === "code" ? command.code : null).toJs();
  // What the code uses from the distribution: the app loads these ahead of the next task.
  report.packages.modules = imported.filter((module) => lockIndex().has(module));
  const preparing = now();
  await ensurePackages(imported, command.packages || [], report.packages);
  await setUpFonts();
  const argv = [command.mode === "script" ? script : "-c", ...(command.args || [])];
  pyodide.setStdout({ write: (buffer) => stdout.write(buffer) });
  pyodide.setStderr({ write: (buffer) => stderr.write(buffer) });
  post({ kind: "started", id: command.id });
  const running = now();
  let exitCode = 1;
  const network = Array.isArray(command.network_hosts) && command.network_hosts.length > 0;
  networkOn = network;
  try {
    exitCode = runner.run(command.mode, command.code || "", script, pyodide.toPy(argv), cwd, network);
  } catch (error) {
    stderr.note(String(error && error.message ? error.message : error));
  } finally {
    networkOn = false;
  }
  const runMs = Math.round(now() - running);
  const quiet = (buffer) => buffer.length;
  pyodide.setStdout({ write: quiet });
  pyodide.setStderr({ write: quiet });
  syncOut(command.id, report);
  keepState();
  post({
    kind: "result",
    id: command.id,
    exit_code: exitCode,
    stdout: stdout.finish(),
    stderr: stderr.finish(),
    stdout_chars: stdout.total,
    stderr_chars: stderr.total,
    run_ms: runMs,
    prepare_ms: Math.round(running - preparing),
    sync_ms: Math.round(preparing - started),
    files: report,
  });
}

self.onmessage = (event) => {
  const command = event.data;
  busy = busy.then(async () => {
    try {
      if (command.kind === "boot") await boot(command);
      else if (command.kind === "warm") await warm(command.names || []);
      else if (command.kind === "run") await run(command);
    } catch (error) {
      const message = String(error && error.stack ? error.stack : error).slice(0, 2000);
      if (command.kind === "boot") post({ kind: "boot_failed", error: message });
      else if (command.kind === "run") post({ kind: "run_failed", id: command.id, error: message });
    }
  });
};
