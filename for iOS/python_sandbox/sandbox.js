// The Python sandbox page (App/Native/PythonSandbox.swift): starts the Pyodide worker, ends a run
// that goes past its time by stopping the worker (a fresh one starts at once), and passes messages
// between the worker and the app.
(() => {
  const handler = window.webkit.messageHandlers.awPython;
  const send = (message) => handler.postMessage(message);
  const PREPARE_LIMIT_MS = 300 * 1000;
  const TICK_MS = 500;
  let worker = null;
  let bootOptions = {};
  let current = null;

  const base64 = (bytes) => {
    if (typeof bytes.toBase64 === "function") return bytes.toBase64();
    let text = "";
    for (let index = 0; index < bytes.length; index += 0x8000) {
      text += String.fromCharCode.apply(null, bytes.subarray(index, index + 0x8000));
    }
    return btoa(text);
  };

  function receive(message) {
    if (message.kind === "file") {
      send({ kind: "file", id: message.id, path: message.path, mtime: message.mtime, b64: base64(message.data) });
      return;
    }
    if (current && message.id === current.id) {
      if (message.kind === "started") {
        limit(current.limit, "timeout");
      } else if (message.kind === "result" || message.kind === "run_failed") {
        clearInterval(current.timer);
        current = null;
      }
    }
    send(message);
  }

  function startWorker() {
    worker = new Worker("worker.js", { type: "module" });
    worker.onmessage = (event) => receive(event.data);
    worker.onerror = (event) => {
      const message = String((event && event.message) || "the Python worker failed to start");
      event.preventDefault && event.preventDefault();
      send({ kind: "worker_error", error: message });
      if (current) {
        const id = current.id;
        clearInterval(current.timer);
        current = null;
        send({ kind: "run_failed", id, error: message });
      }
      if (worker) worker.terminate();
      worker = null;
    };
    worker.postMessage({ kind: "boot", ...bootOptions });
  }

  // Stops the run after this much time of its own. iOS stops the page and its worker while the app
  // is away; that time does not count, and the app hears from the page only while it runs.
  function limit(milliseconds, reason) {
    clearInterval(current.timer);
    let left = milliseconds;
    let last = performance.now();
    let ticks = 0;
    current.timer = setInterval(() => {
      const now = performance.now();
      left -= Math.min(now - last, 3000);
      last = now;
      if (left <= 0) stopWorker(reason);
      else if (++ticks % 4 === 0) send({ kind: "alive", id: current.id });
    }, TICK_MS);
  }

  // A run that is past its time, or that the task stopped: the worker goes and a new one boots.
  function stopWorker(reason) {
    if (!current) return;
    const id = current.id;
    clearInterval(current.timer);
    current = null;
    if (worker) worker.terminate();
    worker = null;
    send({ kind: "killed", id, reason });
    startWorker();
  }

  window.__awSandbox = {
    boot(options) {
      bootOptions = options || {};
      if (!worker) startWorker();
    },
    warm(names) {
      if (!worker) startWorker();
      worker.postMessage({ kind: "warm", names });
    },
    run(command) {
      if (!worker) startWorker();
      current = { id: command.id, limit: Math.max(1, command.timeout_seconds || 60) * 1000, timer: null };
      // Copying files in and loading packages has its own, longer limit.
      limit(PREPARE_LIMIT_MS, "preparing");
      worker.postMessage({ kind: "run", ...command });
    },
    stop(id) {
      if (current && current.id === id) stopWorker("stopped");
    },
    release() {
      if (worker) worker.terminate();
      worker = null;
    },
  };
  send({ kind: "page_ready" });
})();
