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
    ],
    // App lock: Face ID / Touch ID / passcode instead of fingerprint / face / screen lock.
    'label[for="appLockToggle"]': [
      ["打开应用时验证指纹、面容或锁屏密码", "打开应用时用面容 ID、触控 ID 或锁屏密码验证"],
      ["開啟應用時驗證指紋、面容或鎖屏密碼", "開啟應用時以 Face ID、Touch ID 或密碼驗證"],
      ["Ask for fingerprint, face or screen lock when opening the app", "Ask for Face ID, Touch ID or the passcode when opening the app"],
      ["アプリを開くときに指紋、顔、または画面ロックで認証", "アプリを開くときに Face ID、Touch ID またはパスコードで認証"],
      ["앱을 열 때 지문, 얼굴 또는 화면 잠금으로 확인", "앱을 열 때 Face ID, Touch ID 또는 암호로 확인"]
    ],
    // Workspaces: the Files app instead of Android's document provider and shared Documents folder.
    btnBrowseWorkspaceSystem: [
      ["在系统文件浏览器中查看当前工作区", "在「文件」App 中查看当前工作区"],
      ["在系統檔案瀏覽器中檢視當前工作區", "在「檔案」App 中檢視當前工作區"],
      ["Open the current workspace in the system file browser", "Open the current workspace in the Files app"],
      ["システムのファイルブラウザで現在のワークスペースを開く", "「ファイル」App で現在のワークスペースを開く"],
      ["시스템 파일 탐색기에서 현재 워크스페이스 열기", "‘파일’ 앱에서 현재 워크스페이스 열기"]
    ],
    workspaceDocumentsHint: [
      ["系统文件浏览器的「Agent Workspace」入口可浏览工作区和附件，按文件名搜索并读取。编辑请使用应用内文件页或公共文件夹。引擎停止后，请打开 Agent 启动引擎再重试。",
        "放在「我的 iPhone › Agent Workspace」或你选的文件夹里的工作区，可以在「文件」App 中查看和编辑。默认工作区在应用内部，「文件」App 里看不到。"],
      ["系統檔案瀏覽器的「Agent Workspace」入口可瀏覽工作區和附件，按檔名搜尋並讀取。編輯請使用應用內檔案頁或公共資料夾。引擎停止後，請開啟 Agent 啟動引擎再重試。",
        "放在「我的 iPhone › Agent Workspace」或你選的資料夾裡的工作區，可以在「檔案」App 中檢視和編輯。預設工作區在應用內部，「檔案」App 裡看不到。"],
      ["The “Agent Workspace” entry in the system file browser lets you browse, search by name and read workspaces and attachments. Edit files in the app's Files page or in a public folder. If the engine stops, open Agent to start it and try again.",
        "Workspaces in On My iPhone › Agent Workspace, or in a folder you chose, can be viewed and edited in the Files app. The default workspace is inside the app and does not show there."],
      ["システムのファイルブラウザにある「Agent Workspace」から、ワークスペースと添付ファイルを閲覧し、ファイル名で検索して読み取れます。編集はアプリ内のファイルページか共有フォルダで行ってください。エンジンが停止したら、Agent を開いてエンジンを起動してからやり直してください。",
        "「このiPhone内 › Agent Workspace」または選んだフォルダにあるワークスペースは、「ファイル」App で表示・編集できます。既定のワークスペースはアプリ内部にあり、そこには表示されません。"],
      ["시스템 파일 탐색기의 ‘Agent Workspace’ 항목에서 워크스페이스와 첨부 파일을 둘러보고, 파일 이름으로 검색해 읽을 수 있습니다. 편집은 앱의 파일 페이지나 공용 폴더에서 하세요. 엔진이 멈추면 Agent를 열어 엔진을 시작한 뒤 다시 시도하세요.",
        "‘나의 iPhone › Agent Workspace’ 또는 직접 고른 폴더에 있는 워크스페이스는 ‘파일’ 앱에서 보고 편집할 수 있습니다. 기본 워크스페이스는 앱 내부에 있어 그곳에 표시되지 않습니다."]
    ],
    btnSuggestWorkspaceFolder: [
      ["使用公共文档目录", "放到「文件」App 里"],
      ["使用公共文件目錄", "放到「檔案」App 裡"],
      ["Use the public Documents folder", "Put it in the Files app"],
      ["共有のドキュメントフォルダを使う", "「ファイル」App に置く"],
      ["공용 문서 폴더 사용", "‘파일’ 앱에 두기"]
    ],
    workspacePublicFolderHint: [
      ["推荐 Documents/AgentWorkspace 下的独立项目文件夹，便于用手机文件管理器查找、编辑和分享。此建议仅填写新建表单。",
        "建议放在「我的 iPhone › Agent Workspace」下的独立文件夹，便于在「文件」App 中查找、编辑和分享。此建议仅填写新建表单。"],
      ["推薦 Documents/AgentWorkspace 下的獨立專案資料夾，便於用手機檔案管理器查詢、編輯和分享。此建議僅填寫新建表單。",
        "建議放在「我的 iPhone › Agent Workspace」下的獨立資料夾，便於在「檔案」App 中查詢、編輯和分享。此建議僅填寫新建表單。"],
      ["A project folder under Documents/AgentWorkspace is easy to find, edit and share with a file manager. This only fills in the form.",
        "A project folder under On My iPhone › Agent Workspace is easy to find, edit and share in the Files app. This only fills in the form."],
      ["Documents/AgentWorkspace 以下に専用のプロジェクトフォルダを作ると、スマホのファイルマネージャーで探す、編集する、共有するのが簡単です。この候補は新規作成フォームに入力するだけです。",
        "「このiPhone内 › Agent Workspace」以下に専用のフォルダを作ると、「ファイル」App で探す、編集する、共有するのが簡単です。この候補は新規作成フォームに入力するだけです。"],
      ["Documents/AgentWorkspace 아래에 별도의 프로젝트 폴더를 두면 휴대폰 파일 관리자에서 찾고, 편집하고, 공유하기 쉽습니다. 이 추천은 새로 만들기 양식만 채웁니다.",
        "‘나의 iPhone › Agent Workspace’ 아래에 별도의 폴더를 두면 ‘파일’ 앱에서 찾고, 편집하고, 공유하기 쉽습니다. 이 추천은 새로 만들기 양식만 채웁니다."]
    ]
  };
  // Placeholders the page sets (and translates) on form fields.
  var placeholders = {
    workspaceFolderInput: [["/storage/emulated/0/Documents/AgentWorkspace/", "…/Documents/"]]
  };
  function replaced(text, changes) {
    var changed = text;
    changes.forEach(function (change) { changed = changed.split(change[0]).join(change[1]); });
    return changed;
  }
  // Text nodes one by one, so icons and other child elements stay.
  function reword(element, changes) {
    var walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      var changed = replaced(node.nodeValue, changes);
      if (changed !== node.nodeValue) node.nodeValue = changed;
    }
  }
  document.addEventListener("DOMContentLoaded", function () {
    Object.keys(wording).forEach(function (id) {
      // An id, or a selector for elements that have none.
      var element = document.getElementById(id) || (/[\[.#\s]/.test(id) ? document.querySelector(id) : null);
      if (!element) return;
      reword(element, wording[id]);
      new MutationObserver(function () { reword(element, wording[id]); })
        .observe(element, { childList: true, characterData: true, subtree: true });
    });
    Object.keys(placeholders).forEach(function (id) {
      var element = document.getElementById(id);
      if (!element) return;
      var apply = function () {
        var changed = replaced(element.placeholder || "", placeholders[id]);
        if (changed !== element.placeholder) element.placeholder = changed;
      };
      apply();
      new MutationObserver(apply).observe(element, { attributes: true, attributeFilter: ["placeholder"] });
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
