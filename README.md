[简体中文](#agent-workspace-ios-版) | [English](#agent-workspace-for-ios)

# Agent Workspace iOS 版

> 安卓版：[agent-workspace-android](https://github.com/WhitePepperLambSoup/agent-workspace-android)　电脑版：[agent-workspace-desktop](https://github.com/WhitePepperLambSoup/agent-workspace-desktop)（Windows）

在 iPhone 和 iPad 上运行的 AI Agent，是安卓版的 iOS 移植。界面和 Agent 引擎与安卓版是同一套代码：应用内嵌 Python 3.12 运行引擎，界面由引擎在本机提供，Swift 部分负责系统能力（钥匙串、分享、剪贴板、通知等）。

**目前处于早期开发阶段**，功能在逐批移植，还没有正式版本。

## 安装

每次推送都会由 GitHub Actions 在云端 Mac 上构建，并在 iOS 模拟器里启动检查。构建产物是未签名的 IPA：

1. 打开 [Actions](https://github.com/WhitePepperLambSoup/agent-workspace-ios/actions) 里最近一次成功的 `iOS` 工作流运行，下载 `AgentWorkspace-unsigned-ipa`，解压得到 `AgentWorkspace-unsigned.ipa`。
2. 用 [Sideloadly](https://sideloadly.io/) 或 [AltStore](https://altstore.io/) 以你自己的 Apple ID 签名并安装。
3. 在 iPhone 的「设置 → 通用 → VPN 与设备管理」里信任你的开发者证书；iOS 16 及以上还要在「设置 → 隐私与安全性」里打开「开发者模式」。

免费 Apple ID 签名的应用 7 天后需要重新签名（Sideloadly / AltStore 可以自动续签），同一账号最多同时装 3 个这样的应用。应用带小组件、分享扩展和 Apple Watch 应用，签名时一共用 4 个 App ID（免费账号每周 10 个）；不用手表的话，签名工具里可以去掉手表应用。

同一次运行里还有 `AgentWorkspace-widget-data-unsigned-ipa`：内容相同，但申请了 App Group，让「任务」和「AI 卡片」小组件能读到应用的数据。签名工具要能为你的 Apple ID 注册 App Group 才能装上；装不上就用上面那个，其他功能都一样。

装好后，可以在「菜单 → 设备与工具」里点「运行自检」，检查文档、浏览器、通知、小组件、本机模型和 Python 沙盒在你的手机上能否正常工作，CI 在模拟器里跑的也是这套检查。遇到问题时，「菜单 → 关于与更新」里的「导出诊断日志」会把自检结果一起带上。

- 需要 iOS 17.0 及以上。
- 首次使用需要填写模型服务（DeepSeek、OpenAI 兼容接口、Anthropic、Gemini、局域网里的 Ollama 等）和 API 密钥；密钥保存在系统钥匙串里，只留在这台设备上。

## 移植进度

| 部分 | 状态 |
| --- | --- |
| 内嵌 Python 引擎、本机界面、云端模型对话 | 已完成，模拟器启动检查通过，待真机验证 |
| 模型设置、服务商配置切换、密钥保存 | 已完成，待真机验证 |
| 工作区文件（预览、分享、另存）、导入照片和文件；预览图片和 PDF 时可以用标记工具或 Apple Pencil 批注，批注后的副本进附件收件箱，可以发给 AI | 已完成，待真机验证 |
| 在「文件」App 里的工作区（「我的 iPhone › Agent Workspace」下新建，或选 iCloud 云盘等处的文件夹），从工作区页直接打开「文件」App | 已完成，待真机验证 |
| 附件收件箱：从其他应用或「文件」用 Agent Workspace 打开文件、拍照和选照片（HEIC 和大图自动转换）、录音速记（在手机上转写并整理纪要） | 已完成，待真机验证 |
| 任务通知（等待批准、失败、完成；可直接回复）、日历、闹钟和计时（iOS 26 起为系统闹钟） | 已完成，待真机验证 |
| 朗读、语音输入、录音转文字（在手机上识别）、应用锁 | 已完成，待真机验证 |
| 联系人、位置、编辑短信、电量与亮度 | 已完成，待真机验证 |
| 「健康」数据（只读）：体能训练、步数、距离、活动圆环、心率、睡眠，包括 Apple Watch 记录的；默认关闭，可以只允许手机上的模型读取，在 设备与工具 → 健康数据 里打开。自己签名安装的版本没有这项权限 | 已完成，待真机验证 |
| 备份与恢复（可加口令，与安卓版的备份互通） | 已完成，加密格式在云端检查通过，待真机验证 |
| 完整模型设置窗口、导出诊断日志、设备自检、检查更新、分享码签名（与安卓版互认） | 已完成，待真机验证 |
| 快捷指令和 Siri、长按应用图标的菜单（新对话、语音提问、拍照提问、录音速记）；「让 Agent 完成任务」不打开应用就在后台做，做完由 Siri 说出回复，没做完的完成后发通知 | 已完成，待真机验证 |
| 后台继续任务（iOS 26 起离开应用后任务继续，系统显示进度；系统暂停或结束应用后，模型的回复由系统接收，任务每收到一次回复执行一步；回到应用后任务接着执行） | 已完成，待真机验证 |
| 定时任务（到时间发通知，打开应用即运行；用快捷指令的「特定时间」自动化可以不打开应用准时开始）、自动触发（应用在前台时直接响应充电、Wi‑Fi、电量、耳机；其他时候由快捷指令的自动化触发；日程触发照常） | 已完成，待真机验证 |
| 小组件（问 Agent、快捷任务；「任务」和「AI 卡片」需要含小组件数据的安装包）、控制中心按钮、锁屏和灵动岛上的任务进度（可以直接停止）；需要 iOS 18 | 已完成，待真机验证 |
| 读 PDF（含扫描件的文字识别，在手机上）、生成 PDF（Markdown、LaTeX 公式）、对话导出长图 | 已完成，待真机验证 |
| 应用内浏览器（AI 打开网页、点按、填写、截图、读取商品的价格与库存数据；登录、验证码和付款可以交给用户操作）、网页预览（AI 写的网页和小工具在应用里隔离运行）、检查网页 | 已完成，待真机验证 |
| 连接电脑版（扫描配对码、查找同一网络里的电脑、互发文件和文字、交接任务、电脑消息通知） | 已完成，待真机验证；应用退到后台后暂停收发 |
| iOS 26、27 的液态玻璃：「玻璃」外观按 iOS 调过材质和高光（iOS 27 加深边缘），按住玻璃按钮时会微微鼓起；跟随系统的「降低透明度」「增强对比度」；iOS 26 起新安装默认用玻璃外观；启动页按钮和提示用系统玻璃；应用图标有深色和着色版本 | 已完成，待真机验证 |
| 本机模型（Qwen3.5、Qwen3、Gemma 4 E2B，与安卓版同一个 llama.cpp 引擎和同一批模型；用 Metal GPU 加速；Qwen3.5 能看图；知识库语义搜索） | 已完成，模拟器里引擎能启动，待真机验证；能跑多大的模型取决于 iPhone 的内存 |
| iPad：屏幕够宽时对话列表留在对话旁边（可以收起）、多个窗口（对话可以在新窗口打开）、键盘快捷键（菜单栏和 ⌘ 列表；接实体键盘时回车发送）、拖入或粘贴文件即作为附件 | 已完成，iPad 模拟器里看过宽屏布局，待真机验证 |
| iPhone Duo：按系统报告的折痕分栏，内屏展开时对话列表在左半边、对话在右半边 | 已完成，模拟器里看过合上时的外屏；展开后的分栏待真机验证（需要 iOS 27.1） |
| 扫描纸质文件成 PDF、提醒事项（查看；添加需要批准；完成）、识别图片里的文字和二维码（在手机上）、离线翻译（iOS 26 起）、对话标题出现在聚焦搜索里（应用锁打开时不出现） | 已完成，待真机验证 |
| 分享扩展：在其他应用的分享菜单里选 Agent Workspace，文件、照片和视频进附件收件箱，文字和链接进输入框；需要含小组件数据的安装包 | 已完成，待真机验证 |
| Apple 端侧模型（iOS 26 起、打开了 Apple 智能的设备）：在模型配置里选「Apple 端侧模型」，模型在手机上运行，对话不发给云端模型服务；能用提醒事项、搜索、读写文件、健康数据等少量工具，上下文较短，适合简单任务。使用云端模型时，没有网络或含个人号码的消息也可以单独交给它回答 | 已完成，待真机验证 |
| 专注模式过滤（在某个专注模式里让任务通知安静送达）、视觉智能（iOS 26 起，把相机或截屏的画面放进新对话） | 已完成，待真机验证 |
| Apple Watch 应用（watchOS 10 起）：看 iPhone 上的对话和最近的消息、任务进展，用听写开始新对话或在原来的对话里接着说，批准或拒绝一次请求；任务在 iPhone 上运行，应用锁打开时手表上不显示对话内容 | 已完成，待真机验证 |
| 上架准备：第一次发给某个云端模型服务前先征得同意，App Store 版只从 App Store 更新，隐私清单，模型和缓存不进 iCloud 备份；App Store 工作流（自动签名，上传 TestFlight，见 docs/app-store.md） | 已完成，待用开发者账号验证 |

### iOS 的限制和替代做法

| 安卓版的做法 | iOS 不允许的地方 | iOS 版的替代做法 |
| --- | --- | --- |
| 在「时钟」里设闹钟和计时器 | 应用不能往「时钟」里加闹钟 | iOS 26 起是系统级闹钟：静音模式下也响，锁屏全屏提醒；「时钟」里看不到，问 AI「我有哪些闹钟」可以查看和删除。更早的系统用到点响铃的通知 |
| 调音量、勿扰模式、Wi‑Fi、蓝牙 | 应用不能改这些开关 | AI 可以运行你在「快捷指令」里做好的快捷指令（每次先请你批准），例如用「设定音量」「设定专注模式」「设定无线局域网」做几个快捷指令，告诉 AI 名字即可；也可以去控制中心 |
| 截屏提问、圈选提问 | 应用不能截取其他应用的画面 | 快捷指令里有「交给 Agent」：把「截屏」和它放进一个快捷指令，设为辅助功能里的「轻点背面」或操作按钮，截屏后直接问；iOS 26 起也可以在视觉智能（相机控制或截屏）的结果里选「问 Agent Workspace」 |
| 通知里直接回复 | — | 长按「任务已完成」的通知可以直接回复，对话在后台接着进行 |
| 定时任务准点在后台运行 | 应用不能常驻后台 | 到点发通知，打开应用即运行；iOS 在到点后给应用后台时间时也会运行，时间由系统决定；要准点，用快捷指令的「特定时间」自动化运行「运行到期的 Agent 定时任务」 |
| 充电、Wi‑Fi、打开应用等自动触发 | 应用收不到这些系统事件 | 应用在前台时直接响应；其他时候用快捷指令的自动化运行「触发 Agent 自动规则」 |
| 在终端里运行 Python 脚本、`pip install` | 应用不能启动其他进程 | AI 用「运行 Python」在沙盒里运行代码（[Pyodide](https://pyodide.org/)，Python 3.14 的 WebAssembly 版本，在隔离的网页进程里运行）。代码默认不能联网；需要时 AI 会列出要访问的网站（最多 10 个），你批准这次运行后，代码只能访问这些网站和它们的子域名，本机和局域网地址一律拒绝。numpy、matplotlib（图表里的中文能正常显示）随应用安装，离线也能用；pandas、scipy 等 Pyodide 自带的包和 PyPI 上的纯 Python 包在第一次用到时下载，之后留在手机上。沙盒在任务开始时提前启动，空闲 5 分钟后释放；每次只拷入改动过的工作区文件 |

下面这些 iOS 版没有，也没有替代做法：

- 用无障碍服务操作其他应用、悬浮球、后台屏幕；
- 读取其他应用的通知、应用体检；
- Linux 工具链和终端：Node、Git、编译器和命令行工具都运行不了，Python 只能在上面的沙盒里运行，带 C 扩展、Pyodide 里没有的包装不上。

## 自己构建

需要 macOS、Xcode 26、Python 3.12 和 [XcodeGen](https://github.com/yonaskolb/XcodeGen)：

```sh
cd "for iOS"
scripts/prepare_python.sh          # 下载 Python 运行时（BeeWare Python-Apple-support）和依赖
scripts/prepare_llama.sh           # 下载本机模型用的 llama.cpp（与安卓版同一版本）
python3.12 scripts/assemble_resources.py
scripts/prepare_pyodide.sh         # 下载「运行 Python」沙盒用的 Pyodide、numpy、matplotlib 和中文字体
xcodegen generate --spec project.yml
open AgentWorkspace.xcodeproj
```

完整步骤见 [.github/workflows/ios.yml](.github/workflows/ios.yml)。

## 许可

[Apache-2.0](LICENSE)

---

# Agent Workspace for iOS

> Android: [agent-workspace-android](https://github.com/WhitePepperLambSoup/agent-workspace-android) · Desktop: [agent-workspace-desktop](https://github.com/WhitePepperLambSoup/agent-workspace-desktop) (Windows)

An AI agent for iPhone and iPad, ported from the Android app. The interface and the agent engine are the same code as on Android: the app embeds Python 3.12 to run the engine, the engine serves the interface on the device, and the Swift layer provides the system features (Keychain, sharing, clipboard, notifications and so on).

**This is an early work in progress.** Features are being ported in batches and there is no release yet.

## Install

GitHub Actions builds every push on a cloud Mac and starts the app in the iOS Simulator as a check. The build output is an unsigned IPA:

1. Open the latest successful `iOS` workflow run under [Actions](https://github.com/WhitePepperLambSoup/agent-workspace-ios/actions), download `AgentWorkspace-unsigned-ipa` and unzip it.
2. Sign and install `AgentWorkspace-unsigned.ipa` with your own Apple ID using [Sideloadly](https://sideloadly.io/) or [AltStore](https://altstore.io/).
3. Trust your developer certificate under Settings → General → VPN & Device Management; on iOS 16 and later, also turn on Developer Mode under Settings → Privacy & Security.

Apps signed with a free Apple ID must be signed again after 7 days (Sideloadly and AltStore can do it automatically), and one account can have at most 3 such apps installed. The app comes with widgets, a share extension and an Apple Watch app, four App IDs in all when signing (a free account gets 10 a week); without a watch, the signing tool can leave the watch app out.

The same run also has `AgentWorkspace-widget-data-unsigned-ipa`: the same app, asking for an App Group so the Tasks and AI card widgets can read the app's data. It installs only where the signing tool can register an App Group for your Apple ID; otherwise use the plain IPA, which has everything else.

Once installed, Menu → Device & tools → Run self-check tests whether documents, the browser, notifications, widgets, on-device models and the Python sandbox work on your phone; it is the same set of checks CI runs in the Simulator. If something goes wrong, Menu → About and updates → Export diagnostic logs includes the self-check results.

- Requires iOS 17.0 or later.
- On first use, enter a model provider (DeepSeek, OpenAI-compatible endpoints, Anthropic, Gemini, Ollama on your network and others) and its API key. Keys are kept in the system Keychain and stay on the device.

## Porting status

| Part | Status |
| --- | --- |
| Embedded Python engine, on-device interface, chat with cloud models | Done, passes the Simulator start check, not yet checked on a device |
| Model settings, provider profiles, key storage | Done, not yet checked on a device |
| Workspace files (preview, share, save), importing photos and files; pictures and PDFs can be marked up in the preview with the markup tools or Apple Pencil, and the marked-up copy goes to the attachment inbox to send to the AI | Done, not yet checked on a device |
| Workspaces in the Files app (created under On My iPhone › Agent Workspace, or a folder you pick, iCloud Drive included), opened in Files from the workspace page | Done, not yet checked on a device |
| Attachment inbox: files opened in Agent Workspace from other apps or Files, camera and photo picks (HEIC and large pictures converted), voice notes (transcribed on the device and turned into minutes) | Done, not yet checked on a device |
| Task notifications (waiting for approval, failed, finished; reply from the notification), calendar, alarms and timers (system alarms from iOS 26) | Done, not yet checked on a device |
| Read aloud, voice input, transcribing recordings (on the device), app lock | Done, not yet checked on a device |
| Contacts, location, composing a text message, battery and brightness | Done, not yet checked on a device |
| Health data (read only): workouts, steps, distances, activity rings, heart rate and sleep, including what Apple Watch recorded; off by default, turned on under Device & tools → Health data. Copies you sign yourself do not have this permission | Done, not yet checked on a device |
| Backup and restore (optionally locked with a passphrase, interchangeable with Android backups) | Done, the encryption format passes the CI check, not yet checked on a device |
| Full model settings, exporting diagnostics, a self-check of the device, checking for updates, signed share codes (accepted by the Android app) | Done, not yet checked on a device |
| Shortcuts and Siri, the app icon's long-press menu (new chat, ask by voice, ask about a photo, voice note); Have Agent do a task runs in the background without opening the app, Siri says the reply when it is done in time, and a notice follows when it takes longer | Done, not yet checked on a device |
| Tasks that go on after you leave the app (iOS 26 and later, with the system showing progress; once the system has paused or ended the app, the system receives the model's replies and the task takes a step with each one; it goes on at once when you open the app) | Done, not yet checked on a device |
| Schedules (a notification at the due time, the task runs when you open the app; a Time of Day automation in Shortcuts starts it on time without opening the app), automatic triggers (charging, Wi‑Fi, battery and headphones while the app is in front; Shortcuts automations at other times; calendar triggers as before) | Done, not yet checked on a device |
| Widgets (Ask Agent, quick tasks; Tasks and AI card need the IPA with widget data), Control Center buttons, the running task on the Lock Screen and in the Dynamic Island (with a stop button); iOS 18 | Done, not yet checked on a device |
| Reading PDFs (scans recognized on the device), writing PDFs (Markdown, LaTeX math), conversations as long pictures | Done, not yet checked on a device |
| In-app browser (the AI opens pages, taps, fills in, takes screenshots, reads a product's price and stock data; signing in, verification codes and payments can be handed to the user), HTML preview (pages and small tools the AI writes run isolated in the app), page check | Done, not yet checked on a device |
| Desktop link (scanning the pairing code, finding computers on the same network, sending files and text both ways, handing over tasks, notices from the computer) | Done, not yet checked on a device; pauses while the app is in the background |
| Liquid Glass on iOS 26 and 27: the Glass style tuned for iOS (material and highlights; a darker edge on iOS 27), glass buttons that swell slightly while held; follows Reduce Transparency and Increase Contrast; new installs on iOS 26 and later start in the Glass style; system glass on the start screen's buttons and notices; dark and tinted app icons | Done, not yet checked on a device |
| On-device models (Qwen3.5, Qwen3, Gemma 4 E2B: the same llama.cpp engine and models as on Android; Metal GPU acceleration; Qwen3.5 reads pictures; semantic knowledge-base search) | Done, the engine starts in the Simulator, not yet checked on a device; how large a model runs depends on the iPhone's memory |
| iPad: on a wide enough screen the conversation list stays beside the conversation (it can be put away), several windows (a conversation can open in a new one), keyboard shortcuts (the menu bar and the ⌘ list; Return sends with a hardware keyboard), files dropped or pasted in become attachments | Done, wide layout seen in the iPad Simulator, not yet checked on a device |
| iPhone Duo: split at the fold the system reports, with the conversation list on the left half of the open inner screen and the conversation on the right | Done, the folded outer screen seen in the Simulator; the split on the open inner screen not yet checked on a device (needs iOS 27.1) |
| Scanning paper into a PDF, Reminders (listing; adding asks first; completing), reading text, QR codes and barcodes in pictures (on the device), offline translation (iOS 26 and later), conversation titles in Spotlight (none while the app lock is on) | Done, not yet checked on a device |
| Share extension: pick Agent Workspace in another app's share sheet; files, photos and videos go to the attachment inbox, text and links into the message box; needs the IPA with widget data | Done, not yet checked on a device |
| Apple's on-device model (iOS 26 and later, on devices with Apple Intelligence on): choose Apple on-device in the model profiles; the model runs on the device and conversations do not go to a cloud model service; it has a few tools (Reminders, search, reading and writing files, Health data) and a short context, for simple tasks. With a cloud model in use, a single message sent without a network or holding personal numbers can also go to it | Done, not yet checked on a device |
| Focus filter (task notices arrive quietly in a chosen Focus), visual intelligence (iOS 26 and later: what the camera or a screenshot shows goes into a new conversation) | Done, not yet checked on a device |
| Apple Watch app (watchOS 10 and later): the iPhone's conversations with their latest messages, its tasks, a new conversation or a reply in an existing one by dictation, allowing or declining one request; tasks run on the iPhone, and no conversation text reaches the watch while the app lock is on | Done, not yet checked on a device |
| Store readiness: consent before a conversation first goes to a cloud model service, App Store builds update from the App Store only, privacy manifests, models and caches kept out of iCloud backups; an App Store workflow (automatic signing, upload to TestFlight; docs/app-store.md) | Done, not yet checked with a developer account |

### iOS limits and what the iOS version does instead

| On Android | What iOS does not allow | On iOS |
| --- | --- | --- |
| Alarms and timers in the Clock app | Apps cannot add alarms to the Clock app | From iOS 26 they are system alarms: they ring in silent mode and fill the Lock Screen. The Clock app does not list them; ask the AI which alarms you have to see or remove them. Older iOS versions get a notification with a sound |
| Volume, Do Not Disturb, Wi‑Fi, Bluetooth | Apps cannot change these switches | The AI can run shortcuts you made in the Shortcuts app (asking you each time), for example a few built with Set Volume, Set Focus or Set Wi-Fi: tell the AI their names. Control Center works too |
| Asking about the screen, circle to ask | Apps cannot capture other apps' screens | Shortcuts has Send to Agent: put it after Take Screenshot in a shortcut and set that as Back Tap in Accessibility or as the Action button. From iOS 26, visual intelligence (the Camera Control, or a screenshot) also offers Ask Agent Workspace |
| Replying from a notification | — | Long-press a Task completed notification to reply; the conversation goes on in the background |
| Schedules that run on time in the background | Apps cannot stay running in the background | A notification at the due time, and the task runs when you open the app, or earlier if iOS gives the app time in the background; for an exact time, a Time of Day automation in Shortcuts running Run due Agent schedules |
| Automatic triggers (charging, Wi‑Fi, opening an app and others) | Apps do not get these system events | Handled directly while the app is in front; at other times a Shortcuts automation runs Run Agent rule |
| Running Python scripts and `pip install` in the terminal | Apps cannot start other processes | The AI runs code in a sandbox with Run Python ([Pyodide](https://pyodide.org/), Python 3.14 built for WebAssembly, running in an isolated web process). The code has no network access unless the AI names the sites it needs (up to 10): once you approve the run, it can reach only those sites and their subdomains, never local or private addresses. numpy and matplotlib (Chinese text in charts included) come with the app and work offline; pandas, scipy and the other packages Pyodide builds, and pure-Python packages from PyPI, download the first time they are used and stay on the phone. The sandbox starts ahead of time when a task begins and is let go after 5 idle minutes; only workspace files that changed are copied in |

The iOS version does not have these, and there is no way around them:

- operating other apps through accessibility, the floating ball, the background screen;
- reading other apps' notifications, the app check;
- the Linux toolchain and terminal: Node, Git, compilers and command-line tools cannot run, Python runs only in the sandbox above, and packages with C extensions that Pyodide does not build cannot be installed.

## Build it yourself

You need macOS, Xcode 26, Python 3.12 and [XcodeGen](https://github.com/yonaskolb/XcodeGen):

```sh
cd "for iOS"
scripts/prepare_python.sh          # downloads the Python runtime (BeeWare Python-Apple-support) and dependencies
scripts/prepare_llama.sh           # downloads llama.cpp for on-device models (the Android app's revision)
python3.12 scripts/assemble_resources.py
scripts/prepare_pyodide.sh         # downloads Pyodide, numpy, matplotlib and a CJK font for the Run Python sandbox
xcodegen generate --spec project.yml
open AgentWorkspace.xcodeproj
```

See [.github/workflows/ios.yml](.github/workflows/ios.yml) for the full steps.

## License

[Apache-2.0](LICENSE)
