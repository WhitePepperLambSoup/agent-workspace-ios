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
  // blocked-apps, hosted-limits and take-over controls. Also there: the downloaded developer
  // toolchain (an app cannot start programs), Android's battery settings and its GPU report. On
  // 记忆, what earlier phone tasks learned about other apps; on 可复用流程, recorded taps and the
  // steps and package names that go with them, which leaves the saved instructions. On 本地模型, the
  // speech model: here the system recognizes speech, and on 语音输入 the note that Android's system
  // recognizer decides when listening ends (here the app does, by the pause setting).
  var hidden = document.createElement("style");
  hidden.textContent = [
    "label[for=\"schedulePhoneControl\"]", "label[for=\"schedulePhoneControl\"] + .setting-hint", "label[for=\"triggerPhone\"]",
    "#btnAccessibilitySettings", "#accessibilityRepair", "#backgroundScreenSection",
    "label[for=\"liveScreenToggle\"]", "label[for=\"liveScreenToggle\"] + .setting-hint", "label[for=\"systemPaused\"]",
    "#blockedAppsSection", "#hostedLimitsSection", ".page-toolbar:has(#btnTakeover)", "#systemObservation",
    ".management-section:has(> #toolchainStatus)", ".management-section:has(> #btnBatterySettings)", "#gpuReportSection",
    "#appNotesSection", "#speechSection", "#voicePauseSystemHint", "#shortcutsSection > :not(#shareFingerprint)", "#shortcutsSection:has(> #shareFingerprint[hidden])",
    "label[for=\"workflowMode\"]", "#workflowMode", "label[for=\"workflowPackage\"]", "#workflowPackage",
    "label[for=\"workflowExpectedPackage\"]", "#workflowExpectedPackage", "label[for=\"workflowExpectedText\"]",
    "#workflowExpectedText", "details:has(> #workflowImportForm)"
  ].join(", ") + " { display: none !important; }"
    // On a phone the settings sheet rises from the bottom and stops below the status bar, so its
    // own room for the status bar was an empty band above the title; its pages scroll on behind
    // the home indicator instead of stopping above it.
    + " @media (max-width: 599px) { :root #settingsSheet { padding-top: 0; padding-bottom: 0; }"
    + " :root #settingsScrollBody { padding-bottom: env(safe-area-inset-bottom); } }";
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
    // 长辈模式: the AI answers and looks things up; it does not operate the phone on iOS.
    "p:has(+ #btnElderStart)": [
      ["AI 直接回答、查询，也会直接替长辈操作手机。", "AI 直接回答和查询。"],
      ["银行、支付类应用建议加到「设备与工具 → 不让 AI 操作的应用」里。", ""],
      ["AI 直接回答、查詢，也會直接替長輩操作手機。", "AI 直接回答和查詢。"],
      ["銀行、支付類應用建議加到「裝置與工具 → 不讓 AI 操作的應用」裡。", ""],
      ["the AI answers, looks things up and also operates the phone for them directly.", "the AI answers and looks things up directly."],
      [" Banking and payment apps are best added under Device & tools → Apps the agent may not use.", ""],
      ["AI がそのまま答え、調べ、スマホの操作も直接代わりに行います。", "AI がそのまま答え、調べます。"],
      ["銀行や決済アプリは「デバイスとツール → AI に操作させないアプリ」に追加しておくことをおすすめします。", ""],
      ["AI가 바로 답하고, 찾아보고, 휴대폰 조작도 어르신 대신 직접 합니다.", "AI가 바로 답하고 찾아봅니다."],
      [" 은행, 결제 앱은 ‘기기 및 도구 → AI가 조작하지 않을 앱’에 추가해 두는 것이 좋습니다.", ""]
    ],
    // 设备与工具: alarms are system alarms or notifications, not the Clock app's (ClockCalendar.swift).
    "#clockCalendarSection > .setting-hint": [
      ["AI 会在系统时钟里设好闹钟或计时，不需要授权。", "AI 会设好闹钟或计时。iOS 26 起是系统闹钟，第一次会请你允许；更早的系统到点发带声音的通知。它们不在「时钟」App 里，问 AI 可以查看和删除。"],
      ["AI 會在系統時鐘裡設好鬧鐘或計時，不需要授權。", "AI 會設好鬧鐘或計時。iOS 26 起是系統鬧鐘，第一次會請你允許；更早的系統到點發帶聲音的通知。它們不在「時鐘」App 裡，問 AI 可以檢視和刪除。"],
      ["the AI sets an alarm or timer in the Clock app; no permission needed.", "the AI sets an alarm or timer. From iOS 26 it is a system alarm, which asks for permission the first time; earlier versions get a notification with a sound. The Clock app does not list them: ask the AI to see or remove them."],
      ["AI がシステムの時計アプリでアラームやタイマーを設定します。許可は不要です。", "AI がアラームやタイマーを設定します。iOS 26 以降はシステムのアラームで、初回に許可を求めます。それより前の iOS では、時間になると音付きの通知が届きます。「時計」App には表示されないので、確認や削除は AI に頼んでください。"],
      ["AI가 시스템 시계 앱에 알람이나 타이머를 설정합니다. 권한은 필요 없습니다.", "AI가 알람이나 타이머를 설정합니다. iOS 26부터는 시스템 알람이며 처음에 허용을 요청합니다. 이전 버전에서는 시간이 되면 소리가 나는 알림이 옵니다. ‘시계’ 앱에는 표시되지 않으니 확인이나 삭제는 AI에게 요청하세요."]
    ],
    "#personalInfoSection > strong": [
      ["联系人、位置与系统开关", "联系人、位置与健康数据"],
      ["聯絡人、位置與系統開關", "聯絡人、位置與健康資料"],
      ["Contacts, location and switches", "Contacts, location and Health data"],
      ["連絡先、位置情報、システムのスイッチ", "連絡先、位置情報、ヘルスケアデータ"],
      ["연락처, 위치, 시스템 스위치", "연락처, 위치, 건강 데이터"]
    ],
    "#personalInfoSection > .setting-hint": [
      ["音量、亮度、勿扰和媒体播放可以让 AI 调整（需要你确认）；Wi‑Fi 和蓝牙只能由你在弹出的面板里开关。",
        "屏幕亮度可以让 AI 调整（需要你确认）；音量、专注模式、Wi‑Fi 和蓝牙不能由应用更改，可以让 AI 运行你在「快捷指令」里做好的快捷指令。"],
      ["音量、亮度、勿擾和媒體播放可以讓 AI 調整（需要你確認）；Wi‑Fi 和藍芽只能由你在彈出的面板裡開關。",
        "螢幕亮度可以讓 AI 調整（需要你確認）；音量、專注模式、Wi‑Fi 和藍牙不能由應用更改，可以讓 AI 執行你在「捷徑」裡做好的捷徑。"],
      ["The AI can change volume, brightness, Do Not Disturb and media playback (after you confirm); Wi-Fi and Bluetooth can only be switched by you in the panel it opens.",
        "The AI can change the screen brightness (after you confirm). Apps cannot change the volume, Focus, Wi-Fi or Bluetooth; the AI can run shortcuts you made for them in the Shortcuts app."],
      ["音量、明るさ、おやすみモード、メディア再生は AI が調整できます（確認が必要）。Wi‑Fi と Bluetooth は、表示されるパネルであなた自身が切り替えます。",
        "画面の明るさは AI が調整できます（確認が必要）。音量、集中モード、Wi‑Fi、Bluetooth はアプリから変更できませんが、「ショートカット」App で作ったショートカットを AI が実行できます。"],
      ["음량, 밝기, 방해 금지, 미디어 재생은 AI가 조정할 수 있습니다(확인 필요). Wi‑Fi와 블루투스는 열리는 패널에서 직접 켜고 끕니다.",
        "화면 밝기는 AI가 조정할 수 있습니다(확인 필요). 음량, 집중 모드, Wi‑Fi, Bluetooth는 앱이 바꿀 수 없으며, ‘단축어’ 앱에서 만들어 둔 단축어를 AI가 실행할 수 있습니다."]
    ],
    // Sent with no network: away from the app, iOS decides when it runs again (BackgroundRun).
    sessionSheetStatus: [
      ["（App 在后台也会发）", "（离开应用后，发送时间由 iOS 决定）"],
      ["，App 在后台也会发。", "。离开应用后，发送时间由 iOS 决定。"],
      ["（App 在背景也會傳）", "（離開應用後，傳送時間由 iOS 決定）"],
      ["，App 在背景也會傳。", "。離開應用後，傳送時間由 iOS 決定。"],
      [" (also with the app in the background)", " (once you leave the app, iOS decides when)"],
      [", also with the app in the background.", ". Once you leave the app, iOS decides when."],
      ["（アプリがバックグラウンドでも送信します）", "（アプリを離れている間の送信時刻は iOS が決めます）"],
      ["アプリがバックグラウンドでも送信します。", "アプリを離れている間の送信時刻は iOS が決めます。"],
      ["(앱이 백그라운드에 있어도 보냅니다)", "(앱을 벗어난 동안 보내는 시점은 iOS가 정합니다)"],
      ["앱이 백그라운드에 있어도 보냅니다.", "앱을 벗어난 동안 보내는 시점은 iOS가 정합니다."]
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
  // 关于与更新: an App Store build updates in the App Store and does not mention GitHub
  // (UpdateCheck.fromAppStore); a sideloaded one gets its IPA from the releases page.
  (function () {
    var fromStore = false;
    try { fromStore = !!JSON.parse(bridge.getUpdateSettings()).appStore; } catch (error) { /* an earlier app */ }
    wording["#settingsAbout #updateStatus ~ .setting-hint"] = [
      ["从 GitHub 发布页下载，安装前会校验 SHA-256 和签名；安装需要你在系统安装界面确认。",
        fromStore ? "有新版本时在 App Store 里更新。" : "新版本在 GitHub 发布页，用安装时的工具（如 Sideloadly、AltStore）装上。"],
      ["從 GitHub 釋出頁下載，安裝前會校驗 SHA-256 和簽名；安裝需要你在系統安裝介面確認。",
        fromStore ? "有新版本時在 App Store 裡更新。" : "新版本在 GitHub 釋出頁，用安裝時的工具（如 Sideloadly、AltStore）裝上。"],
      ["Updates come from the GitHub releases page. The SHA-256 and signature are verified before installing, and you confirm the install in Android's installer.",
        fromStore ? "New versions are installed from the App Store." : "New versions are on the GitHub releases page; install them with the tool you used before (such as Sideloadly or AltStore)."],
      ["GitHub のリリースページからダウンロードし、インストール前に SHA-256 と署名を検証します。インストールにはシステムのインストール画面での確認が必要です。",
        fromStore ? "新しいバージョンは App Store で更新します。" : "新しいバージョンは GitHub のリリースページにあります。前回と同じツール（Sideloadly、AltStore など）でインストールしてください。"],
      ["GitHub 릴리스 페이지에서 다운로드하며, 설치 전에 SHA-256과 서명을 검증합니다. 설치하려면 시스템 설치 화면에서 확인해야 합니다.",
        fromStore ? "새 버전은 App Store에서 업데이트합니다." : "새 버전은 GitHub 릴리스 페이지에 있으며, 설치할 때 쓴 도구(Sideloadly, AltStore 등)로 설치하세요."]
    ];
    if (fromStore) wording.updateStatus = [
      ["正在检查 GitHub 上的新版本...", "正在查询 App Store 上的版本..."],
      ["正在檢查 GitHub 上的新版本...", "正在查詢 App Store 上的版本..."],
      ["Checking GitHub for a new version...", "Checking the App Store for a new version..."],
      ["GitHub で新しいバージョンを確認中...", "App Store で新しいバージョンを確認中..."],
      ["GitHub에서 새 버전을 확인하는 중...", "App Store에서 새 버전을 확인하는 중..."]
    ];
  })();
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
  // Menu rows for what iOS does not let an app do: 应用体检 needs the list of installed apps and
  // their permissions, 后台服务 lists programs the AI started, 任务评测 runs tasks in Android's
  // settings. Hidden with the attribute, which menu search also skips (CSS would not).
  var androidOnlyRows = ["btnAppCheckPage", "btnServicesPage", "btnEvaluationsPage"];
  document.addEventListener("DOMContentLoaded", function () {
    androidOnlyRows.forEach(function (id) {
      var row = document.getElementById(id);
      if (row) row.hidden = true;
    });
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
    addOpenBrowser();
    addHealthRow();
    // The list of some ninety tools comes last on 设备与工具, after what can be set there.
    var tools = document.getElementById("doctorTools");
    if (tools) tools.parentNode.appendChild(tools);
    addPrivacy();
    addCloudSync();
    addSelfCheck();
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
    // Conversation titles in Spotlight (App/Native/SpotlightIndex.swift).
    addNote(document.getElementById("appLockHint"), "afterend", {
      zh: "对话标题会出现在系统搜索里，点开即可进入对话，对话内容不会被收录。开启应用锁后标题会从搜索中移除；也可以在「设置」›「App」›「Agent Workspace」›「搜索」里关闭。",
      "zh-Hant": "對話標題會出現在系統搜尋裡，點開即可進入對話，對話內容不會被收錄。開啟應用鎖後標題會從搜尋中移除；也可以在「設定」›「App」›「Agent Workspace」›「搜尋」裡關閉。",
      en: "Conversation titles appear in system search and open the conversation when tapped; what was said is not indexed. Turning on the app lock removes them, or turn search off in Settings › Apps › Agent Workspace › Search.",
      ja: "会話のタイトルはシステムの検索に表示され、タップすると会話が開きます。会話の内容は登録されません。アプリロックをオンにするとタイトルは検索から消えます。「設定」›「アプリ」›「Agent Workspace」›「検索」でオフにすることもできます。",
      ko: "대화 제목이 시스템 검색에 표시되고 누르면 대화가 열립니다. 대화 내용은 등록되지 않습니다. 앱 잠금을 켜면 제목이 검색에서 사라지며, ‘설정’ › ‘앱’ › ‘Agent Workspace’ › ‘검색’에서 끌 수도 있습니다."
    });
    // Shortcuts automations cannot see an unlock.
    var unlock = document.querySelector('#triggerKind option[value="unlock"]');
    if (unlock) unlock.remove();
    addNote(document.getElementById("btnSaveSchedule"), "beforebegin", {
      zh: "iOS 不让应用在后台准时启动：到时间会收到通知，打开 Agent Workspace 就会运行（晚 24 小时内都会补上）；iOS 给应用后台时间时也会自己开始，具体时间由系统决定。想不打开应用也准时开始，在「快捷指令」App 的「自动化」里新建「特定时间」自动化，操作选「运行到期的 Agent 定时任务」。",
      "zh-Hant": "iOS 不讓應用在背景準時啟動：到時間會收到通知，打開 Agent Workspace 就會執行（晚 24 小時內都會補上）；iOS 給應用背景時間時也會自己開始，具體時間由系統決定。想不打開應用也準時開始，在「捷徑」App 的「自動化」裡新增「特定時間」自動化，動作選「运行到期的 Agent 定时任务」。",
      en: "iOS does not let apps start on time in the background: at the due time you get a notification, and opening Agent Workspace runs the task (up to 24 hours late). It also starts when iOS gives the app time in the background; iOS decides when. To start on time without opening the app, add a Time of Day automation in the Shortcuts app with the action “Run due Agent schedules”.",
      ja: "iOS ではアプリがバックグラウンドで時間どおりに起動できません。時間になると通知が届き、Agent Workspace を開くと実行されます（24 時間以内の遅れは取り戻します）。iOS がアプリにバックグラウンド時間を与えたときにも始まりますが、時刻は iOS が決めます。開かずに時間どおり始めるには、「ショートカット」App の「オートメーション」で「時刻」のオートメーションを作り、アクションに「Run due Agent schedules」を選んでください。",
      ko: "iOS에서는 앱이 백그라운드에서 정시에 시작할 수 없습니다. 시간이 되면 알림이 오고, Agent Workspace를 열면 실행됩니다(24시간 이내 지연은 따라잡습니다). iOS가 앱에 백그라운드 시간을 줄 때에도 시작되며, 시점은 iOS가 정합니다. 앱을 열지 않고 정시에 시작하려면 ‘단축어’ 앱의 ‘자동화’에서 ‘특정 시간’ 자동화를 만들고 동작으로 ‘Run due Agent schedules’를 고르세요."
    });
    addNote(document.querySelector("#triggersSection > .setting-hint"), "afterend", {
      zh: "iOS 上，应用不在前台时收不到这些事件。在「快捷指令」App 的「自动化」里新建对应的自动化（如「充电器：已连接」「无线局域网：加入」「App：已打开」「电池电量：低于」「蓝牙：已连接」），操作选「触发 Agent 自动规则」并选同一事件；Wi‑Fi、应用和耳机的名称要和这里填的一致。日程触发不用设置。",
      "zh-Hant": "在 iOS 上，應用不在前景時收不到這些事件。在「捷徑」App 的「自動化」裡新增對應的自動化（如「充電器：已連接」「Wi‑Fi：加入」「App：已打開」「電池電量：低於」「藍牙：已連接」），動作選「触发 Agent 自动规则」並選同一事件；Wi‑Fi、應用和耳機的名稱要和這裡填的一致。日程觸發不用設定。",
      en: "On iOS the app does not receive these events while it is not in front. In the Shortcuts app, add the matching automation (Charger is connected, Wi‑Fi joins, App is opened, Battery Level falls below, Bluetooth connects) with the action “Run Agent rule” and the same event; Wi‑Fi, app and headphone names must match the ones here. Calendar triggers need no setup.",
      ja: "iOS では、アプリが前面にないときはこれらのイベントを受け取れません。「ショートカット」App の「オートメーション」で対応するオートメーション（充電器に接続、Wi‑Fi に接続、App を開く、バッテリー残量が下回る、Bluetooth に接続）を作り、アクションに「Run Agent rule」を選んで同じイベントを指定してください。Wi‑Fi、アプリ、イヤホンの名前はここで入力したものと同じにします。カレンダーのトリガーは設定不要です。",
      ko: "iOS에서는 앱이 화면에 없을 때 이 이벤트를 받지 못합니다. ‘단축어’ 앱의 ‘자동화’에서 해당 자동화(충전기 연결, Wi‑Fi 연결, 앱 열기, 배터리 잔량 미만, Bluetooth 연결)를 만들고 동작으로 ‘Run Agent rule’을 골라 같은 이벤트를 지정하세요. Wi‑Fi, 앱, 이어폰 이름은 여기에 입력한 것과 같아야 합니다. 캘린더 트리거는 설정이 필요 없습니다."
    });
  }

  // 关于与更新: the privacy policy, and the cloud AI services the user agreed to send conversations
  // to (App/Native/AiConsent.swift), where each agreement can be taken back.
  // Texts per language, as selfCheckText: zh, zh-Hant, en, ja, ko.
  var privacyPolicy = "https://github.com/WhitePepperLambSoup/agent-workspace-ios/blob/main/";
  var privacyText = {
    title: ["隐私", "隱私", "Privacy", "プライバシー", "개인정보"],
    hint: [
      "开发者不收集你的数据。对话、文件和设置存在这台设备上；打开 iCloud 同步后，对话也存在你的 iCloud 里。使用云端模型时，内容只发给你同意过的 AI 服务。",
      "開發者不收集你的資料。對話、檔案和設定存在這台裝置上；打開 iCloud 同步後，對話也存在你的 iCloud 裡。使用雲端模型時，內容只傳給你同意過的 AI 服務。",
      "The developer collects no data from you. Conversations, files and settings are kept on this device, and with iCloud sync on, conversations are also kept in your iCloud. With a cloud model, they are sent only to the AI services you agreed to.",
      "開発者があなたのデータを収集することはありません。会話、ファイル、設定はこのデバイスに保存され、iCloud 同期をオンにすると会話はあなたの iCloud にも保存されます。クラウドのモデルを使うときは、同意した AI サービスにだけ送信されます。",
      "개발자는 사용자의 데이터를 수집하지 않습니다. 대화, 파일, 설정은 이 기기에 저장되며, iCloud 동기화를 켜면 대화가 사용자의 iCloud에도 저장됩니다. 클라우드 모델을 쓸 때는 동의한 AI 서비스로만 전송됩니다."
    ],
    policy: ["隐私政策", "隱私權政策", "Privacy policy", "プライバシーポリシー", "개인정보 처리방침"],
    agreed: ["已同意接收对话内容的 AI 服务", "已同意接收對話內容的 AI 服務", "AI services you agreed to send conversations to",
      "会話の送信に同意した AI サービス", "대화 전송에 동의한 AI 서비스"],
    none: ["还没有", "還沒有", "None yet", "まだありません", "아직 없음"],
    withdraw: ["撤回同意", "撤回同意", "Withdraw", "同意を取り消す", "동의 철회"],
    withdrawn: ["已撤回对 {name} 的同意。下次要发给它之前会再问你。", "已撤回對 {name} 的同意。下次要傳給它之前會再問你。",
      "Withdrawn for {name}. You will be asked again before anything is sent to it.",
      "{name} への同意を取り消しました。次に送信する前に、もう一度確認します。", "{name}에 대한 동의를 철회했습니다. 다음에 보내기 전에 다시 묻습니다."]
  };
  function addPrivacy() {
    var bridge = window.AndroidBridge;
    var page = document.getElementById("settingsAbout");
    if (!page || document.getElementById("iosPrivacySection") || typeof bridge.openExternal !== "function") return;
    var section = document.createElement("div");
    section.className = "management-section";
    section.id = "iosPrivacySection";
    var title = document.createElement("strong");
    title.textContent = inLanguage(privacyText.title);
    var hint = document.createElement("p");
    hint.className = "setting-hint";
    hint.textContent = inLanguage(privacyText.hint);
    var policy = document.createElement("button");
    policy.id = "btnPrivacyPolicy";
    policy.className = "menu-row";
    policy.type = "button";
    // Icons of rows already in the menu (the page's own icon set is not in reach here).
    var model = document.getElementById("btnShareDiagnostics");
    var icons = model ? model.querySelectorAll("[data-icon]") : [];
    var shield = document.querySelector("#btnPermissionPage [data-icon=\"shield\"]");
    if (shield || icons.length) policy.appendChild((shield || icons[0]).cloneNode(true));
    var label = document.createElement("span");
    label.textContent = inLanguage(privacyText.policy);
    policy.appendChild(label);
    if (icons.length > 1) policy.appendChild(icons[icons.length - 1].cloneNode(true));
    policy.addEventListener("click", function () {
      var chinese = /^zh/.test((window.MobileI18n && window.MobileI18n.language) || "zh");
      bridge.openExternal(privacyPolicy + (chinese ? "PRIVACY.md" : "PRIVACY.en.md"));
    });
    section.append(title, hint, policy);
    page.appendChild(section);
    if (typeof bridge.getAiConsents !== "function" || typeof bridge.withdrawAiConsent !== "function") return;

    var heading = document.createElement("p");
    heading.className = "setting-hint";
    heading.textContent = inLanguage(privacyText.agreed);
    var list = document.createElement("div");
    list.id = "aiConsentList";
    list.className = "management-list";
    var status = document.createElement("p");
    status.id = "aiConsentStatus";
    status.className = "page-status";
    status.setAttribute("role", "status");
    section.append(heading, list, status);
    function read(text) {
      try { return JSON.parse(text).services || []; } catch (error) { return []; }
    }
    function render(services) {
      list.textContent = "";
      list.hidden = !services.length;
      heading.textContent = inLanguage(privacyText.agreed) + (services.length ? "" : inLanguage(["：", "：", ": ", "：", ": "]) + inLanguage(privacyText.none));
      services.forEach(function (service) {
        var row = document.createElement("div");
        row.className = "management-row";
        var body = document.createElement("div");
        body.className = "management-row-body";
        var name = document.createElement("strong");
        name.textContent = service.name || service.host;
        var detail = document.createElement("small");
        var date = service.at ? new Date(service.at).toLocaleDateString(document.documentElement.lang || undefined) : "";
        detail.textContent = [service.name && service.name !== service.host ? service.host : "", date].filter(Boolean).join(" · ");
        body.append(name, detail);
        var button = document.createElement("button");
        button.className = "button-secondary";
        button.type = "button";
        button.textContent = inLanguage(privacyText.withdraw);
        button.addEventListener("click", function () {
          render(read(bridge.withdrawAiConsent(service.host)));
          status.textContent = fill(inLanguage(privacyText.withdrawn), { name: service.name || service.host });
        });
        row.append(body, button);
        list.appendChild(row);
      });
    }
    function refresh() {
      if (page.hidden) return;
      status.textContent = "";
      render(read(bridge.getAiConsents()));
    }
    new MutationObserver(refresh).observe(page, { attributes: true, attributeFilter: ["hidden"] });
    refresh();
  }

  // 设备与工具 → 内置浏览器: the agent's page on the user's screen, to sign in somewhere before a task
  // or to see where it is (App/Native/BrowserSheet.swift).
  function addOpenBrowser() {
    var test = document.getElementById("btnBrowserTest");
    if (!test || typeof window.AndroidBridge.openAgentBrowser !== "function" || document.getElementById("btnBrowserOpen")) return;
    var button = document.createElement("button");
    button.id = "btnBrowserOpen";
    button.className = "button-secondary";
    button.type = "button";
    button.textContent = localText({ zh: "打开浏览器", "zh-Hant": "打開瀏覽器", en: "Open the browser", ja: "ブラウザを開く", ko: "브라우저 열기" });
    button.addEventListener("click", function () { window.AndroidBridge.openAgentBrowser(); });
    test.parentNode.insertBefore(button, test);
    addNote(test.parentNode, "beforebegin", {
      zh: "需要登录的网站，可以先在这里打开并登录，AI 之后打开同一个网站时就是登录状态。任务中遇到登录、验证码或付款时，AI 也会把网页交给你操作。你输入的密码不会进入对话。",
      "zh-Hant": "需要登入的網站，可以先在這裡打開並登入，AI 之後打開同一個網站時就是登入狀態。任務中遇到登入、驗證碼或付款時，AI 也會把網頁交給你操作。你輸入的密碼不會進入對話。",
      en: "Sign in to a site here first, and the AI finds it signed in when it opens that site later. When a task comes to a sign-in, a verification code or a payment, the AI hands the page to you. Passwords you type do not enter the conversation.",
      ja: "ログインが必要なサイトは先にここで開いてログインしておくと、後で AI が同じサイトを開いたときもログイン済みです。作業中にログイン、確認コード、支払いが必要になると、AI がページの操作をあなたに任せます。入力したパスワードは会話に入りません。",
      ko: "로그인이 필요한 사이트는 여기에서 먼저 열어 로그인해 두면 나중에 AI가 같은 사이트를 열 때도 로그인된 상태입니다. 작업 중 로그인, 인증 코드, 결제가 필요하면 AI가 페이지를 넘겨 드립니다. 입력한 비밀번호는 대화에 들어가지 않습니다."
    });
  }

  // 设备与工具 → 联系人、位置与健康数据: whether the AI may read workouts, activity, heart rate and
  // sleep (App/Native/HealthReader.swift). Hidden where the device has no Health data.
  function addHealthRow() {
    var location = document.getElementById("btnLocationAccess");
    var bridge = window.AndroidBridge;
    if (!location || typeof bridge.getPersonalAccess !== "function" || document.getElementById("btnHealthAccess")) return;
    var access = function () { try { return JSON.parse(bridge.getPersonalAccess() || "{}"); } catch (error) { return {}; } };
    if (access().health_available !== true) return;
    var row = location.cloneNode(true);
    row.id = "btnHealthAccess";
    var label = row.querySelector("span:not([data-icon])");
    var state = row.querySelector("small");
    state.id = "healthAccessState";
    label.firstChild.nodeValue = localText({ zh: "健康数据", "zh-Hant": "健康資料", en: "Health data", ja: "ヘルスケアデータ", ko: "건강 데이터" });
    var symbol = row.querySelector("[data-icon] svg");
    if (symbol) symbol.innerHTML = '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>';
    var show = function () {
      var scope = access().health;
      state.textContent = scope === "device"
        ? localText({ zh: "仅限手机上的模型：数据不会发给 AI 服务。点这里更改", "zh-Hant": "僅限手機上的模型：資料不會傳給 AI 服務。點這裡更改",
          en: "On-device models only: nothing is sent to AI services. Tap to change",
          ja: "デバイス上のモデルのみ：データは AI サービスに送信されません。タップして変更", ko: "기기 내 모델만: 데이터를 AI 서비스로 보내지 않습니다. 눌러서 변경" })
        : scope === "any"
        ? localText({ zh: "已允许：读到的数据会发给你使用的 AI 服务。点这里更改", "zh-Hant": "已允許：讀到的資料會傳給你使用的 AI 服務。點這裡更改",
          en: "Allowed: what is read is sent to the AI service you use. Tap to change",
          ja: "許可済み：読み取ったデータは使用中の AI サービスに送信されます。タップして変更", ko: "허용됨: 읽은 데이터를 사용 중인 AI 서비스로 보냅니다. 눌러서 변경" })
        : localText({ zh: "未允许：点这里授权", "zh-Hant": "未允許：點這裡授權", en: "Not allowed: tap to allow", ja: "未許可：タップして許可", ko: "허용되지 않음: 눌러서 허용" });
    };
    row.addEventListener("click", function () { bridge.requestPersonalAccess("health"); });
    window.addEventListener("agent-personal-access-changed", show);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) show(); });
    location.parentNode.insertBefore(row, location.nextSibling);
    addNote(row, "afterend", {
      zh: "健康数据来自 iPhone 的「健康」App，包括 Apple Watch 记录的运动。只读取，不修改。允许哪几类数据，可以在系统「设置」›「隐私与安全性」›「健康」›「Agent Workspace」里改。",
      "zh-Hant": "健康資料來自 iPhone 的「健康」App，包括 Apple Watch 記錄的運動。只讀取，不修改。允許哪幾類資料，可以在系統「設定」›「隱私權與安全性」›「健康」›「Agent Workspace」裡更改。",
      en: "Health data comes from the iPhone's Health app, including workouts recorded by Apple Watch. It is only read, never changed. Choose which kinds are allowed in Settings › Privacy & Security › Health › Agent Workspace.",
      ja: "ヘルスケアデータは iPhone の「ヘルスケア」App のもので、Apple Watch が記録したワークアウトも含まれます。読み取るだけで、変更はしません。許可する種類は「設定」›「プライバシーとセキュリティ」›「ヘルスケア」›「Agent Workspace」で変えられます。",
      ko: "건강 데이터는 iPhone의 ‘건강’ 앱에서 가져오며 Apple Watch가 기록한 운동도 포함됩니다. 읽기만 하고 바꾸지 않습니다. 허용할 종류는 ‘설정’ › ‘개인정보 보호 및 보안’ › ‘건강’ › ‘Agent Workspace’에서 바꿀 수 있습니다."
    });
    show();
  }


  // 备份与恢复 → iCloud 同步: conversations kept the same on the iPhone and iPad signed in to one Apple
  // Account (App/Native/CloudSync.swift, ios_adapter/cloud_sync.py). Texts: zh, zh-Hant, en, ja, ko.
  var cloudText = {
    title: ["iCloud 同步", "iCloud 同步", "iCloud sync", "iCloud 同期", "iCloud 동기화"],
    toggle: ["同步对话", "同步對話", "Sync conversations", "会話を同期", "대화 동기화"],
    toggleHint: [
      "登录同一个 Apple 账户的 iPhone 和 iPad 显示同样的对话，在哪台上都能接着聊。每台设备都要打开。",
      "登入同一個 Apple 帳號的 iPhone 和 iPad 顯示同樣的對話，在哪台上都能接著聊。每台裝置都要打開。",
      "An iPhone and an iPad signed in to the same Apple Account show the same conversations, and either can carry one on. Turn it on on each device.",
      "同じ Apple アカウントでサインインした iPhone と iPad に同じ会話が表示され、どちらでも続きを話せます。各デバイスでオンにしてください。",
      "같은 Apple 계정으로 로그인한 iPhone과 iPad에 같은 대화가 표시되고, 어느 기기에서나 이어서 대화할 수 있습니다. 기기마다 켜야 합니다."
    ],
    hint: [
      "同步的是对话里的文字。工具步骤、图片和工作区里的文件留在原来的设备上，由手机上的模型回答的内容不上传。对话存在你的 iCloud 里，开发者收不到。在一台设备上删除对话，其他设备上也会删除。",
      "同步的是對話裡的文字。工具步驟、圖片和工作區裡的檔案留在原來的裝置上，由手機上的模型回答的內容不上傳。對話存在你的 iCloud 裡，開發者收不到。在一台裝置上刪除對話，其他裝置上也會刪除。",
      "What syncs is the text of conversations. Tool steps, pictures and workspace files stay on the device they came from, and answers from the on-device model are not uploaded. Conversations are kept in your iCloud; the developer cannot see them. A conversation deleted on one device is deleted on the others too.",
      "同期されるのは会話のテキストです。ツールの手順、画像、ワークスペースのファイルは元のデバイスに残り、デバイス上のモデルが答えた内容はアップロードされません。会話はあなたの iCloud に保存され、開発者は見られません。あるデバイスで会話を削除すると、ほかのデバイスでも削除されます。",
      "동기화되는 것은 대화의 텍스트입니다. 도구 단계, 이미지, 작업 공간의 파일은 원래 기기에 남고, 기기 내 모델이 답한 내용은 업로드되지 않습니다. 대화는 사용자의 iCloud에 저장되며 개발자는 볼 수 없습니다. 한 기기에서 대화를 삭제하면 다른 기기에서도 삭제됩니다."
    ],
    looking: ["正在连接 iCloud…", "正在連接 iCloud…", "Connecting to iCloud…", "iCloud に接続しています…", "iCloud에 연결하는 중…"],
    syncing: ["正在同步…", "正在同步…", "Syncing…", "同期しています…", "동기화하는 중…"],
    noAccount: [
      "这台设备没有登录 iCloud，或者在「设置」›「Apple 账户」›「iCloud」里关掉了 iCloud 云盘。",
      "這台裝置沒有登入 iCloud，或者在「設定」›「Apple 帳號」›「iCloud」裡關閉了 iCloud 雲碟。",
      "This device is not signed in to iCloud, or iCloud Drive is off in Settings › Apple Account › iCloud.",
      "このデバイスは iCloud にサインインしていないか、「設定」›「Apple アカウント」›「iCloud」で iCloud Drive がオフになっています。",
      "이 기기가 iCloud에 로그인되어 있지 않거나 ‘설정’ › ‘Apple 계정’ › ‘iCloud’에서 iCloud Drive가 꺼져 있습니다."
    ],
    noContainer: [
      "这个安装版本不能使用 iCloud：自己签名安装的版本没有 iCloud 权限，App Store 和 TestFlight 版本可以。",
      "這個安裝版本不能使用 iCloud：自己簽名安裝的版本沒有 iCloud 權限，App Store 和 TestFlight 版本可以。",
      "This copy of the app cannot use iCloud: copies you sign and install yourself have no iCloud access. The App Store and TestFlight versions do.",
      "このアプリは iCloud を使えません。自分で署名してインストールしたものには iCloud の権限がありません。App Store 版と TestFlight 版は使えます。",
      "이 앱은 iCloud를 쓸 수 없습니다. 직접 서명해 설치한 앱에는 iCloud 권한이 없으며, App Store 버전과 TestFlight 버전은 쓸 수 있습니다."
    ],
    accountChanged: [
      "iCloud 账户换了，同步已停止。再打开开关，会和现在这个账户同步。",
      "iCloud 帳號換了，同步已停止。再打開開關，會和現在這個帳號同步。",
      "The iCloud account changed, so sync stopped. Turn it on again to sync with the account signed in now.",
      "iCloud アカウントが変わったため、同期を止めました。もう一度オンにすると、今のアカウントと同期します。",
      "iCloud 계정이 바뀌어 동기화를 멈췄습니다. 다시 켜면 지금 계정과 동기화합니다."
    ],
    synced: ["上次同步：{time}。{devices}", "上次同步：{time}。{devices}", "Last synced {time}. {devices}", "最終同期：{time}。{devices}", "마지막 동기화: {time}. {devices}"],
    others: ["其他设备：{names}。", "其他裝置：{names}。", "Other devices: {names}.", "ほかのデバイス：{names}。", "다른 기기: {names}."],
    alone: ["还没有其他设备打开同步。", "還沒有其他裝置打開同步。", "No other device has sync on yet.", "同期をオンにしたほかのデバイスはまだありません。", "동기화를 켠 다른 기기가 아직 없습니다."],
    waiting: ["{n} 个对话正在运行任务，结束后再同步。", "{n} 個對話正在執行任務，結束後再同步。", "{n} conversations are running a task and sync once it ends.",
      "{n} 件の会話はタスクの実行中で、終わってから同期します。", "대화 {n}개는 작업 중이라 끝난 뒤 동기화합니다."],
    failed: ["无法更改同步设置", "無法更改同步設定", "Sync could not be changed", "同期の設定を変更できません", "동기화 설정을 바꿀 수 없습니다"]
  };
  function addCloudSync() {
    var bridge = window.AndroidBridge;
    var page = document.getElementById("settingsBackup");
    if (!page || typeof bridge.getCloudSync !== "function" || typeof bridge.setCloudSync !== "function") return;
    if (document.getElementById("iosCloudSyncSection")) return;
    var section = document.createElement("div");
    section.className = "management-section";
    section.id = "iosCloudSyncSection";
    var title = document.createElement("strong");
    title.textContent = inLanguage(cloudText.title);
    var row = document.createElement("label");
    row.className = "toggle-row";
    row.htmlFor = "cloudSyncToggle";
    var label = document.createElement("span");
    label.textContent = inLanguage(cloudText.toggle);
    var small = document.createElement("small");
    small.textContent = inLanguage(cloudText.toggleHint);
    label.appendChild(small);
    var toggle = document.createElement("input");
    toggle.type = "checkbox";
    toggle.id = "cloudSyncToggle";
    row.append(label, toggle);
    var hint = document.createElement("p");
    hint.className = "setting-hint";
    hint.textContent = inLanguage(cloudText.hint);
    var status = document.createElement("p");
    status.id = "cloudSyncStatus";
    status.className = "page-status";
    status.setAttribute("role", "status");
    section.append(title, row, hint, status);
    page.insertBefore(section, page.firstChild);
    // The menu's search finds 备份与恢复 by these words too.
    var menuRow = document.getElementById("btnBackupPage");
    if (menuRow) menuRow.setAttribute("data-keywords", (menuRow.getAttribute("data-keywords") || "") + " iCloud 同步 sync");

    function read(text) {
      try { return JSON.parse(text) || {}; } catch (error) { return {}; }
    }
    function when(at) {
      var date = new Date(at);
      if (isNaN(date.getTime())) return "";
      var lang = document.documentElement.lang || undefined;
      return new Date().toDateString() === date.toDateString()
        ? date.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" })
        : date.toLocaleString(lang, { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
    }
    function render(state) {
      toggle.checked = state.on === true;
      var report = state.report || {};
      var text = "";
      if (state.on !== true) text = state.reason === "account_changed" ? inLanguage(cloudText.accountChanged) : "";
      else if (state.reason === "no_account") text = inLanguage(cloudText.noAccount);
      else if (state.reason === "no_container") text = inLanguage(cloudText.noContainer);
      else if (state.reason === "looking") text = inLanguage(cloudText.looking);
      else if (report.synced !== true || !report.at) text = inLanguage(cloudText.syncing);
      else {
        var chinese = /^(zh|ja)/.test((window.MobileI18n && window.MobileI18n.language) || "zh");
        var names = (Array.isArray(report.devices) ? report.devices : []).map(function (device) { return device.name || "?"; });
        var devices = names.length ? fill(inLanguage(cloudText.others), { names: names.join(chinese ? "、" : ", ") }) : inLanguage(cloudText.alone);
        text = fill(inLanguage(cloudText.synced), { time: when(report.at), devices: devices });
        if (report.waiting > 0) text += " " + fill(inLanguage(cloudText.waiting), { n: report.waiting });
      }
      status.textContent = text;
    }
    function refresh() {
      if (page.hidden) return;
      render(read(bridge.getCloudSync()));
    }
    toggle.addEventListener("change", function () {
      var answer;
      try { answer = read(bridge.setCloudSync(toggle.checked)); } catch (error) { answer = { ok: false }; }
      if (answer.ok === false) {
        refresh();
        status.textContent = inLanguage(cloudText.failed);
        return;
      }
      render(answer);
    });
    // While the page is open the status follows the rounds (the engine syncs every 20 s or sooner).
    var timer = null;
    new MutationObserver(function () {
      if (timer) { clearInterval(timer); timer = null; }
      if (!page.hidden) { refresh(); timer = setInterval(refresh, 3000); }
    }).observe(page, { attributes: true, attributeFilter: ["hidden"] });
    refresh();
  }

  // 设备与工具: 运行自检 runs the app's test of its native parts on this device (App/Web/NativeSelfCheck.swift)
  // and lists the results, which the diagnostics file (导出诊断日志 on 关于与更新) also carries.
  // Texts per language: zh, zh-Hant, en, ja, ko.
  var selfCheckLanguages = ["zh", "zh-Hant", "en", "ja", "ko"];
  var selfCheckText = {
    title: ["自检", "自我檢查", "Self-check", "セルフチェック", "자가 점검"],
    hint: [
      "检查文档、应用内浏览器、配对码识别、通知、小组件、本机模型引擎和 Python 沙盒在这台设备上是否正常，需要几分钟，期间请留在应用里。第一次会下载 pandas 等 Python 包，建议连接 Wi‑Fi；iOS 可能会询问是否允许查找本地网络上的设备。结果会写进诊断日志。",
      "檢查文件、應用內瀏覽器、配對碼辨識、通知、小工具、本機模型引擎和 Python 沙盒在這台裝置上是否正常，需要幾分鐘，期間請留在應用中。第一次會下載 pandas 等 Python 套件，建議連接 Wi‑Fi；iOS 可能會詢問是否允許尋找區域網路上的裝置。結果會寫入診斷日誌。",
      "Checks that documents, the in-app browser, pairing-code reading, notifications, widgets, the on-device model engine and the Python sandbox work on this device. It takes a few minutes; stay in the app meanwhile. The first run downloads pandas and other Python packages, so Wi‑Fi is better; iOS may ask whether the app can find devices on your local network. The results go into the diagnostics file.",
      "書類、アプリ内ブラウザ、ペアリングコードの読み取り、通知、ウィジェット、端末内モデルのエンジン、Python サンドボックスがこのデバイスで正しく動くかを確かめます。数分かかるので、その間はアプリを開いたままにしてください。初回は pandas などの Python パッケージをダウンロードするため、Wi‑Fi をおすすめします。iOS がローカルネットワーク上のデバイスを探す許可を求めることがあります。結果は診断ログに含まれます。",
      "문서, 앱 내 브라우저, 페어링 코드 인식, 알림, 위젯, 기기 내 모델 엔진, Python 샌드박스가 이 기기에서 제대로 동작하는지 확인합니다. 몇 분 걸리며 그동안 앱을 열어 두세요. 처음에는 pandas 등 Python 패키지를 내려받으므로 Wi‑Fi를 권장합니다. iOS가 로컬 네트워크의 기기를 찾도록 허용할지 물을 수 있습니다. 결과는 진단 로그에 포함됩니다."
    ],
    run: ["运行自检", "執行自我檢查", "Run self-check", "セルフチェックを実行", "자가 점검 실행"],
    starting: ["正在开始…", "正在開始…", "Starting…", "開始しています…", "시작하는 중…"],
    running: ["正在检查：{name}（{n}/{total}）", "正在檢查：{name}（{n}/{total}）", "Checking: {name} ({n}/{total})",
      "確認中：{name}（{n}/{total}）", "확인 중: {name} ({n}/{total})"],
    allPassed: ["{time} 完成，{total} 项全部通过", "{time} 完成，{total} 項全部通過", "Finished {time}: all {total} checks passed",
      "{time} 完了：{total} 項目すべて合格", "{time} 완료: {total}개 항목 모두 통과"],
    someFailed: ["{time} 完成，{failed} 项未通过", "{time} 完成，{failed} 項未通過", "Finished {time}: {failed} failed",
      "{time} 完了：{failed} 項目が不合格", "{time} 완료: {failed}개 항목 실패"],
    unfinished: ["上次自检没有做完，可能是中途离开了应用", "上次自我檢查沒有完成，可能是中途離開了應用",
      "The last self-check did not finish; the app may have been left while it ran",
      "前回のセルフチェックは終わっていません。途中でアプリを離れた可能性があります", "지난 자가 점검이 끝나지 않았습니다. 도중에 앱을 벗어났을 수 있습니다"],
    passedItem: ["通过，{s} 秒", "通過，{s} 秒", "Passed in {s} s", "合格（{s} 秒）", "통과 ({s}초)"],
    failedItem: ["未通过，{s} 秒：{error}", "未通過，{s} 秒：{error}", "Failed after {s} s: {error}", "不合格（{s} 秒）：{error}", "실패 ({s}초): {error}"],
    couldNotStart: ["无法开始自检", "無法開始自我檢查", "The self-check could not start", "セルフチェックを開始できません", "자가 점검을 시작할 수 없습니다"]
  };
  // NativeSelfCheck.checks, by name.
  var selfCheckLabels = {
    "create_pdf text": ["生成 PDF（文字）", "產生 PDF（文字）", "Create a PDF (text)", "PDF 作成（テキスト）", "PDF 만들기(텍스트)"],
    "create_pdf markdown": ["生成 PDF（Markdown 和公式）", "產生 PDF（Markdown 與公式）", "Create a PDF (Markdown and math)", "PDF 作成（Markdown と数式）", "PDF 만들기(Markdown과 수식)"],
    "render_pdf with text recognition": ["PDF 转图片并识别文字", "PDF 轉圖片並辨識文字", "Render a PDF and recognize its text", "PDF を画像にして文字認識", "PDF를 이미지로 바꾸고 글자 인식"],
    long_image: ["拼长图", "拼長圖", "Long picture", "縦長画像の作成", "긴 이미지 만들기"],
    read_image_text: ["识别图片文字和二维码", "辨識圖片文字與 QR 碼", "Text and codes in a picture", "画像の文字とコードの読み取り", "이미지 속 글자와 코드 읽기"],
    check_page: ["网页检查", "網頁檢查", "Page check", "ページのチェック", "페이지 검사"],
    browser: ["应用内浏览器", "應用內瀏覽器", "In-app browser", "アプリ内ブラウザ", "앱 내 브라우저"],
    "pairing code from a picture": ["从图片识别配对码", "從圖片辨識配對碼", "Pairing code from a picture", "画像からペアリングコードを読み取る", "이미지에서 페어링 코드 읽기"],
    "files for a computer": ["准备发给电脑的文件", "準備傳給電腦的檔案", "Files for a computer", "パソコンに送るファイルの準備", "컴퓨터로 보낼 파일 준비"],
    "computers nearby": ["查找附近的电脑", "尋找附近的電腦", "Computers nearby", "近くのパソコンを探す", "주변 컴퓨터 찾기"],
    "share inbox": ["附件收件箱（压缩大图）", "附件收件匣（壓縮大圖）", "Attachment inbox (large picture shrunk)", "添付ファイルの受信箱（大きな画像の縮小）", "첨부 파일 받은편지함(큰 이미지 축소)"],
    "device link notice": ["设备连接通知", "裝置連線通知", "Device link notice", "デバイス連携の通知", "기기 연결 알림"],
    "schedule notices": ["定时任务提醒", "定時任務提醒", "Schedule notices", "スケジュールの通知", "예약 작업 알림"],
    widgets: ["小组件和快捷指令回调", "小工具與捷徑回呼", "Widgets and Shortcuts callbacks", "ウィジェットとショートカットのコールバック", "위젯과 단축어 콜백"],
    "system alarms": ["系统闹钟", "系統鬧鐘", "System alarms", "システムのアラーム", "시스템 알람"],
    "trigger from an automation": ["快捷指令自动化触发", "捷徑自動化觸發", "Trigger from an automation", "オートメーションからのトリガー", "자동화에서 트리거"],
    "local models": ["本机模型引擎", "本機模型引擎", "On-device model engine", "端末内モデルのエンジン", "기기 내 모델 엔진"],
    "python sandbox": ["Python 沙盒", "Python 沙盒", "Python sandbox", "Python サンドボックス", "Python 샌드박스"],
    "python packages from the network": ["联网下载 Python 包", "連網下載 Python 套件", "Python packages from the network", "ネットから Python パッケージを取得", "네트워크에서 Python 패키지 받기"],
    "python network": ["Python 联网", "Python 連網", "Python network access", "Python のネット接続", "Python 네트워크 접속"],
    "apple model": ["Apple 端侧模型", "Apple 裝置端模型", "Apple on-device model", "Apple のデバイス上モデル", "Apple 기기 내 모델"],
    health: ["读取健康数据", "讀取健康資料", "Reading Health data", "ヘルスケアデータの読み取り", "건강 데이터 읽기"],
    "apple watch": ["Apple Watch 应用", "Apple Watch App", "Apple Watch app", "Apple Watch アプリ", "Apple Watch 앱"],
    "speech language": ["语音识别的语言", "語音辨識的語言", "Speech recognition language", "音声認識の言語", "음성 인식 언어"],
    "voice options": ["语音输入设置（常用词、停顿）", "語音輸入設定（常用詞、停頓）", "Voice input options (your words, pauses)", "音声入力の設定（よく使う語、間）", "음성 입력 설정(자주 쓰는 단어, 멈춤)"],
    "icloud sync": ["iCloud 同步", "iCloud 同步", "iCloud sync", "iCloud 同期", "iCloud 동기화"],
    "store readiness": ["上架检查（备份、隐私清单）", "上架檢查（備份、隱私清單）", "Store readiness (backups, privacy manifests)", "ストア公開の確認（バックアップ、プライバシーマニフェスト）", "스토어 출시 점검(백업, 개인정보 매니페스트)"],
    "background run": ["离开应用后继续任务", "離開應用後繼續任務", "Tasks going on after you leave the app", "アプリを離れた後のタスクの継続", "앱을 벗어난 뒤 작업 계속"],
    "requests without the app": ["应用停止后由系统接收模型回复", "應用停止後由系統接收模型回覆", "Model replies received by the system while the app is stopped", "アプリ停止中のモデル応答の受信（システム）", "앱이 멈춘 동안 시스템이 모델 답변 받기"]
  };
  function inLanguage(texts) {
    var index = selfCheckLanguages.indexOf((window.MobileI18n && window.MobileI18n.language) || "zh");
    return texts[index < 0 ? 2 : index] || texts[2];
  }
  function fill(template, values) {
    return template.replace(/\{(\w+)\}/g, function (all, key) { return values[key] === undefined ? all : String(values[key]); });
  }
  function addSelfCheck() {
    var bridge = window.AndroidBridge;
    var page = document.getElementById("settingsDoctor");
    if (!page || typeof bridge.getSelfCheckStatus !== "function" || typeof bridge.startSelfCheck !== "function") return;
    if (document.getElementById("iosSelfCheckSection")) return;
    var overlay = document.getElementById("settingsOverlay");
    var section = document.createElement("div");
    section.className = "management-section";
    section.id = "iosSelfCheckSection";
    var title = document.createElement("strong");
    title.textContent = inLanguage(selfCheckText.title);
    var hint = document.createElement("p");
    hint.className = "setting-hint";
    hint.textContent = inLanguage(selfCheckText.hint);
    var toolbar = document.createElement("div");
    toolbar.className = "page-toolbar";
    var button = document.createElement("button");
    button.id = "btnSelfCheck";
    button.className = "button-secondary";
    button.type = "button";
    button.textContent = inLanguage(selfCheckText.run);
    toolbar.appendChild(button);
    var status = document.createElement("p");
    status.id = "selfCheckStatus";
    status.className = "page-status";
    status.setAttribute("role", "status");
    var list = document.createElement("dl");
    list.id = "selfCheckResults";
    list.className = "usage-summary";
    list.hidden = true;
    section.append(title, hint, toolbar, status, list);
    // Under the page's summary, above its long tool list.
    var summary = document.getElementById("doctorSummary");
    if (summary && summary.parentNode === page) summary.insertAdjacentElement("afterend", section);
    else page.insertBefore(section, page.firstChild);

    function label(name) { return selfCheckLabels[name] ? inLanguage(selfCheckLabels[name]) : name; }
    function when(stamp) {
      var date = stamp ? new Date(stamp) : null;
      if (!date || isNaN(date.getTime())) return "";
      return date.toLocaleString(document.documentElement.lang || undefined,
        { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
    }
    function render(state) {
      var report = state && state.report && typeof state.report === "object" ? state.report : null;
      var results = report && Array.isArray(report.results) ? report.results : [];
      button.disabled = !!(state && state.running);
      if (state && state.running) {
        status.textContent = state.current
          ? fill(inLanguage(selfCheckText.running), { name: label(state.current), n: Math.min((state.completed || 0) + 1, state.total), total: state.total })
          : inLanguage(selfCheckText.starting);
      } else if (report && report.done) {
        var failed = Array.isArray(report.failed) ? report.failed.length : 0;
        status.textContent = failed
          ? fill(inLanguage(selfCheckText.someFailed), { time: when(report.finished_at), failed: failed })
          : fill(inLanguage(selfCheckText.allPassed), { time: when(report.finished_at), total: results.length });
      } else {
        status.textContent = report ? inLanguage(selfCheckText.unfinished) : "";
      }
      list.textContent = "";
      results.forEach(function (item) {
        var term = document.createElement("dt");
        term.textContent = label(item.name);
        var value = document.createElement("dd");
        value.textContent = item.ok
          ? fill(inLanguage(selfCheckText.passedItem), { s: item.seconds })
          : fill(inLanguage(selfCheckText.failedItem), { s: item.seconds, error: String(item.error || "").slice(0, 240) });
        list.append(term, value);
      });
      list.hidden = results.length === 0;
    }
    // Polled each second while a check runs and the page is in view; the check goes on without it.
    var timer = null;
    function shown() { return !page.hidden && !(overlay && overlay.hidden); }
    function refresh() {
      var state = null;
      try { state = JSON.parse(bridge.getSelfCheckStatus()); } catch (error) { state = null; }
      render(state);
      clearTimeout(timer);
      timer = state && state.running && shown() ? setTimeout(refresh, 1000) : null;
    }
    button.addEventListener("click", function () {
      var answer = null;
      try { answer = JSON.parse(bridge.startSelfCheck()); } catch (error) { answer = null; }
      if (!answer || answer.ok === false) {
        status.textContent = (answer && answer.error) || inLanguage(selfCheckText.couldNotStart);
        return;
      }
      refresh();
    });
    var watch = function () { if (shown()) refresh(); };
    new MutationObserver(watch).observe(page, { attributes: true, attributeFilter: ["hidden"] });
    if (overlay) new MutationObserver(watch).observe(overlay, { attributes: true, attributeFilter: ["hidden"] });
    watch();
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
