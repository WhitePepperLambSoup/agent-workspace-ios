// window.AndroidBridge on iOS: the shared web UI calls the app synchronously, as on Android.
// Each call goes through window.prompt, which WKWebView hands to the app (WebBridge.swift) and which
// blocks this script until the app answers. Only the methods the iOS app implements are defined.
(function () {
  "use strict";
  if (window.AndroidBridge) return;
  var names = __AW_METHODS__;
  var marker = "__aw_bridge__";

  function call(name, args) {
    var raw = null;
    try {
      raw = window.prompt(marker, JSON.stringify([name, args]));
    } catch (error) {
      return undefined;
    }
    if (raw === null || raw === undefined) return undefined;
    var envelope;
    try {
      envelope = JSON.parse(raw);
    } catch (error) {
      return undefined;
    }
    if (envelope && Object.prototype.hasOwnProperty.call(envelope, "e")) {
      if (window.console && console.warn) console.warn("AndroidBridge." + name + ": " + envelope.e);
      return undefined;
    }
    return envelope ? envelope.v : undefined;
  }

  var bridge = {};
  names.forEach(function (name) {
    bridge[name] = function () {
      return call(name, Array.prototype.slice.call(arguments));
    };
  });
  Object.defineProperty(window, "AndroidBridge", { value: Object.freeze(bridge), writable: false, configurable: false });
  Object.defineProperty(window, "AgentPlatform", { value: "ios", writable: false, configurable: false });

  // Entry points of features the iOS version does not have yet (on-device models).
  var hidden = document.createElement("style");
  hidden.textContent = "#btnSetupLocal, #btnLocalModelsPage { display: none !important; }";
  (document.head || document.documentElement).appendChild(hidden);

  // Sentences of the shared page that are true only on Android, in each of its languages, and what
  // they say on iOS. Applied to the listed elements whenever the page writes their text.
  var wording = {
    appLockHint: [
      ["；悬浮球、圈选提问这些快捷入口不受影响。", "。"],
      ["；懸浮球、圈選提問這些快捷入口不受影響。", "。"],
      ["; the floating bubble and circle-to-ask are not affected.", "."],
      ["フローティングボタンや囲んで質問などのショートカットには影響しません。", ""],
      [" 플로팅 버튼, 동그라미로 질문 같은 바로가기는 영향을 받지 않습니다.", ""],
      ["（或系统低于 Android 10）", ""],
      ["（或系統低於 Android 10）", ""],
      [" (or is older than Android 10)", ""],
      ["（または Android 10 未満の）", ""],
      ["(또는 Android 10 미만) ", " "]
    ]
  };
  function reword(element, changes) {
    var text = element.textContent;
    var changed = text;
    changes.forEach(function (change) { changed = changed.split(change[0]).join(change[1]); });
    if (changed !== text) element.textContent = changed;
  }
  document.addEventListener("DOMContentLoaded", function () {
    Object.keys(wording).forEach(function (id) {
      var element = document.getElementById(id);
      if (!element) return;
      reword(element, wording[id]);
      new MutationObserver(function () { reword(element, wording[id]); })
        .observe(element, { childList: true, characterData: true, subtree: true });
    });
  });

  // Page errors go to the app's diagnostics (the console is not visible on the phone).
  function report(kind, message) {
    try {
      window.webkit.messageHandlers.pageLog.postMessage({ kind: kind, message: String(message).slice(0, 4000) });
    } catch (error) { /* the app is not listening */ }
  }
  window.addEventListener("error", function (event) {
    report("error", (event.message || "error") + " @ " + (event.filename || "") + ":" + (event.lineno || 0));
  });
  window.addEventListener("unhandledrejection", function (event) {
    var reason = event.reason;
    report("rejection", reason && reason.stack ? reason.stack : reason);
  });
  var originalError = console.error;
  console.error = function () {
    report("console", Array.prototype.map.call(arguments, String).join(" "));
    return originalError.apply(console, arguments);
  };
})();
