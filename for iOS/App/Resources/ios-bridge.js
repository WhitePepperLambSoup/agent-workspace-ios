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

  // What operates the phone needs Android's accessibility service: the schedule and trigger
  // switches, and on 设备与工具 the accessibility, background-screen (Shizuku), live-screen, pause,
  // blocked-apps, hosted-limits and take-over controls.
  var hidden = document.createElement("style");
  hidden.textContent = [
    "label[for=\"schedulePhoneControl\"]", "label[for=\"schedulePhoneControl\"] + .setting-hint", "label[for=\"triggerPhone\"]",
    "#btnAccessibilitySettings", "#accessibilityRepair", "#backgroundScreenSection",
    "label[for=\"liveScreenToggle\"]", "label[for=\"liveScreenToggle\"] + .setting-hint", "label[for=\"systemPaused\"]",
    "#blockedAppsSection", "#hostedLimitsSection", ".page-toolbar:has(#btnTakeover)", "#systemObservation"
  ].join(", ") + " { display: none !important; }";
  (document.head || document.documentElement).appendChild(hidden);
  // The same page's summary rows for those (system control, screenshots), in each language.
  var androidOnlyTerms = ["系统操作", "系統操作", "System control", "システム操作", "시스템 조작",
    "截图", "截圖", "Screenshots", "スクリーンショット", "스크린샷"];
  function dropAndroidTerms(list) {
    Array.prototype.slice.call(list.querySelectorAll("dt")).forEach(function (term) {
      if (androidOnlyTerms.indexOf(term.textContent.trim()) < 0) return;
      var value = term.nextElementSibling;
      if (value && value.tagName === "DD") value.remove();
      term.remove();
    });
  }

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
    // Triggers: an app is named as in the Shortcuts automation (iOS lists no installed apps).
    triggerValueLabel: [
      ["应用（输入名字可以搜索）", "应用名称（和快捷指令自动化里的一致）"],
      ["應用（輸入名字可以搜尋）", "應用名稱（和捷徑自動化裡的一致）"],
      ["App (type its name to search)", "App name (as in the Shortcuts automation)"],
      ["アプリ（名前を入力して検索）", "アプリ名（ショートカットのオートメーションと同じ）"],
      ["앱(이름을 입력해 검색)", "앱 이름(단축어 자동화와 같게)"]
    ],
    // On-device models: Metal runs on every iPhone; only the Simulator has no GPU for them.
    localAcceleratorStatus: [
      ["这台手机的 GPU 暂不支持（GPU 加速支持高通骁龙 Adreno 7xx/8xx），使用 CPU。", "没有可用的 GPU，使用 CPU。"],
      ["這臺手機的 GPU 暫不支援（GPU 加速支援高通驍龍 Adreno 7xx/8xx），使用 CPU。", "沒有可用的 GPU，使用 CPU。"],
      ["This phone's GPU is not supported (GPU acceleration supports Qualcomm Snapdragon Adreno 7xx/8xx); using the CPU.", "No GPU is available; using the CPU."],
      ["このスマホの GPU にはまだ対応していません（GPU アクセラレーションは Qualcomm Snapdragon の Adreno 7xx/8xx に対応）。CPU を使います。", "使える GPU がないため、CPU を使います。"],
      ["이 휴대폰의 GPU는 아직 지원되지 않습니다(GPU 가속은 퀄컴 스냅드래곤 Adreno 7xx/8xx 지원). CPU를 사용합니다.", "사용할 수 있는 GPU가 없어 CPU를 사용합니다."]
    ],
    // Liquid glass: WebKit has no refraction for web pages, so on iOS it is frosted glass (ios-glass.css).
    "#stylePicker + .setting-hint": [
      ["液态玻璃让顶栏、输入区和菜单变成会折射光线的玻璃，内容从下方经过时会在边缘弯曲。在较旧的手机上更耗电。",
        "液态玻璃让顶栏、输入区和菜单变成磨砂玻璃，背景和下方经过的内容会透出来。在较旧的 iPhone 上更耗电。"],
      ["液態玻璃讓頂欄、輸入區和選單變成會折射光線的玻璃，內容從下方經過時會在邊緣彎曲。在較舊的手機上更耗電。",
        "液態玻璃讓頂欄、輸入區和選單變成霧面玻璃，背景和下方經過的內容會透出來。在較舊的 iPhone 上更耗電。"],
      ["Liquid glass turns the top bar, composer and menus into glass that refracts light: content passing underneath bends at their edges. Uses more power on older phones.",
        "Liquid glass turns the top bar, composer and menus into frosted glass that the backdrop and passing content show through. Uses more power on older iPhones."],
      ["リキッドグラスは、上部バー、入力欄、メニューを光を屈折させるガラスにします。下を通る内容は縁で曲がって見えます。古いスマホでは電池の消費が増えます。",
        "リキッドグラスは、上部バー、入力欄、メニューをすりガラスにし、背景や下を通る内容が透けて見えます。古い iPhone では電池の消費が増えます。"],
      ["리퀴드 글래스는 상단 바, 입력창, 메뉴를 빛을 굴절시키는 유리로 바꿉니다. 아래로 지나가는 내용은 가장자리에서 휘어 보입니다. 오래된 휴대폰에서는 전력을 더 씁니다.",
        "리퀴드 글래스는 상단 바, 입력창, 메뉴를 반투명 유리로 바꿔 배경과 아래로 지나가는 내용이 비쳐 보입니다. 오래된 iPhone에서는 전력을 더 씁니다."]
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
    // The reason the iOS adjustments give the tools that start programs (ios_adapter/adjustments.py),
    // in the page's language; it is not in the page's own list of engine messages.
    var language = (window.MobileI18n && window.MobileI18n.language) || "zh";
    var noProcesses = {
      zh: "iOS 不允许应用启动其他程序", "zh-Hant": "iOS 不允許 App 啟動其他程式",
      ja: "iOS ではアプリがほかのプログラムを起動できません", ko: "iOS에서는 앱이 다른 프로그램을 실행할 수 없습니다"
    }[language];
    if (noProcesses) wording.doctorTools = [["iOS apps cannot start other processes", noProcesses]];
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
    var summary = document.getElementById("doctorSummary");
    if (summary) {
      dropAndroidTerms(summary);
      new MutationObserver(function () { dropAndroidTerms(summary); }).observe(summary, { childList: true });
    }
    addIosNotes();
  });

  // What iOS adds to a page: notes in the page's language (MobileI18n.language).
  function localText(texts) {
    var language = (window.MobileI18n && window.MobileI18n.language) || "zh";
    return texts[language] || texts.en;
  }
  function addNote(anchor, position, texts) {
    if (!anchor) return;
    var note = document.createElement("p");
    note.className = "setting-hint";
    note.textContent = localText(texts);
    anchor.insertAdjacentElement(position, note);
  }
  function addIosNotes() {
    // Shortcuts automations cannot see an unlock.
    var unlock = document.querySelector('#triggerKind option[value="unlock"]');
    if (unlock) unlock.remove();
    addNote(document.getElementById("btnSaveSchedule"), "beforebegin", {
      zh: "iOS 不让应用在后台准时启动：到时间会收到通知，打开 Agent Workspace 就会运行（晚 24 小时内都会补上）。想不打开应用也准时开始，在「快捷指令」App 的「自动化」里新建「特定时间」自动化，操作选「运行到期的 Agent 定时任务」。",
      "zh-Hant": "iOS 不讓應用在背景準時啟動：到時間會收到通知，打開 Agent Workspace 就會執行（晚 24 小時內都會補上）。想不打開應用也準時開始，在「捷徑」App 的「自動化」裡新增「特定時間」自動化，動作選「运行到期的 Agent 定时任务」。",
      en: "iOS does not let apps start on time in the background: at the due time you get a notification, and opening Agent Workspace runs the task (up to 24 hours late). To start on time without opening the app, add a Time of Day automation in the Shortcuts app with the action “Run due Agent schedules”.",
      ja: "iOS ではアプリがバックグラウンドで時間どおりに起動できません。時間になると通知が届き、Agent Workspace を開くと実行されます（24 時間以内の遅れは取り戻します）。開かずに時間どおり始めるには、「ショートカット」App の「オートメーション」で「時刻」のオートメーションを作り、アクションに「Run due Agent schedules」を選んでください。",
      ko: "iOS에서는 앱이 백그라운드에서 정시에 시작할 수 없습니다. 시간이 되면 알림이 오고, Agent Workspace를 열면 실행됩니다(24시간 이내 지연은 따라잡습니다). 앱을 열지 않고 정시에 시작하려면 ‘단축어’ 앱의 ‘자동화’에서 ‘특정 시간’ 자동화를 만들고 동작으로 ‘Run due Agent schedules’를 고르세요."
    });
    addNote(document.querySelector("#triggersSection > .setting-hint"), "afterend", {
      zh: "iOS 上，应用不在前台时收不到这些事件。在「快捷指令」App 的「自动化」里新建对应的自动化（如「充电器：已连接」「无线局域网：加入」「App：已打开」「电池电量：低于」「蓝牙：已连接」），操作选「触发 Agent 自动规则」并选同一事件；Wi‑Fi、应用和耳机的名称要和这里填的一致。日程触发不用设置。",
      "zh-Hant": "在 iOS 上，應用不在前景時收不到這些事件。在「捷徑」App 的「自動化」裡新增對應的自動化（如「充電器：已連接」「Wi‑Fi：加入」「App：已打開」「電池電量：低於」「藍牙：已連接」），動作選「触发 Agent 自动规则」並選同一事件；Wi‑Fi、應用和耳機的名稱要和這裡填的一致。日程觸發不用設定。",
      en: "On iOS the app does not receive these events while it is not in front. In the Shortcuts app, add the matching automation (Charger is connected, Wi‑Fi joins, App is opened, Battery Level falls below, Bluetooth connects) with the action “Run Agent rule” and the same event; Wi‑Fi, app and headphone names must match the ones here. Calendar triggers need no setup.",
      ja: "iOS では、アプリが前面にないときはこれらのイベントを受け取れません。「ショートカット」App の「オートメーション」で対応するオートメーション（充電器に接続、Wi‑Fi に接続、App を開く、バッテリー残量が下回る、Bluetooth に接続）を作り、アクションに「Run Agent rule」を選んで同じイベントを指定してください。Wi‑Fi、アプリ、イヤホンの名前はここで入力したものと同じにします。カレンダーのトリガーは設定不要です。",
      ko: "iOS에서는 앱이 화면에 없을 때 이 이벤트를 받지 못합니다. ‘단축어’ 앱의 ‘자동화’에서 해당 자동화(충전기 연결, Wi‑Fi 연결, 앱 열기, 배터리 잔량 미만, Bluetooth 연결)를 만들고 동작으로 ‘Run Agent rule’을 골라 같은 이벤트를 지정하세요. Wi‑Fi, 앱, 이어폰 이름은 여기에 입력한 것과 같아야 합니다. 캘린더 트리거는 설정이 필요 없습니다."
    });
  }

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
