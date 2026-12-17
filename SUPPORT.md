[简体中文](#使用帮助) | [English](#english)

# 使用帮助

## 联系开发者

在 [GitHub Issues](https://github.com/WhitePepperLambSoup/agent-workspace-ios/issues/new) 提交问题，中文或英文都可以。请写明设备型号、系统版本、应用版本（菜单 → 关于与更新）和出现问题前的操作。

需要附日志时，在应用里打开 菜单 → 关于与更新 → 导出诊断日志。密钥和令牌会自动隐去，日志里可能有任务内容片段，提交前请检查：Issues 是公开的。

AI 给出不当内容时，也可以在这里反馈，请附上使用的模型和你的问题。

## 常见问题

**发消息时提示没有模型**
打开 菜单 → 服务商与 API 设置，选择服务商并粘贴 API 密钥；或者在 菜单 → 本地模型 里下载一个模型，在设备上运行。

**API 密钥在哪里获取**
在你选择的 AI 服务的网站上注册并创建。费用由该服务收取，与本应用无关。

**离开应用后任务停了**
iOS 26 起，任务会在后台继续，系统会显示进度。手机资源紧张，或你在系统的进度显示里点了停止时，这种持续运行会结束。更早的系统只允许应用在后台运行约 30 秒。持续运行结束后，正在等的模型回复由系统接收，每收到一次，任务执行一步，速度会慢很多。打开应用后，任务立即继续，应用被 iOS 在后台结束过也一样。

要让任务在后台运行得更久：

- 确认「设置 → 通用 → 后台 App 刷新」已打开，并关闭低电量模式。
- 不要在应用切换器里把 Agent Workspace 划掉。划掉后 iOS 会停止它的全部后台运行。
- 需要运行 Python 或操作网页的步骤只能在应用打开时完成，任务执行到这类步骤时会等你回来。
- 由系统接收回复时，模型约 1 分钟没有输出（只思考、不显示思考过程的模型常这样），系统会放弃接收这次回复，任务在你打开应用后重新请求。

任务显示“任务已中断”时，点「恢复任务」继续。

**定时任务没有准点开始**
iOS 不允许应用在后台准时启动。到时间会收到通知，打开应用就会运行；iOS 在这之后给应用后台时间时，任务也会自己开始，具体时间由系统决定。需要准时开始的，可以在「快捷指令」App 里新建“特定时间”自动化，操作选「运行到期的 Agent 定时任务」。

**小组件没有内容**
先打开一次应用，再等待系统刷新小组件。

**应用锁会隐藏哪些内容**
打开应用时需要验证，Apple Watch 和系统搜索里不再显示对话内容。小组件、通知和锁屏上的任务进度仍会显示部分内容，不想显示时，请移除小组件，并在系统「设置」里关闭本应用的通知和实时活动。

**怎样换到新设备**
在旧设备上打开 菜单 → 备份与恢复，创建备份，再在新设备上恢复。备份不包含 API 密钥，需要重新填写。

**某项功能不正常**
打开 菜单 → 设备与工具，点「运行自检」，它会逐项检查文档、浏览器、通知、小组件和 Python 沙盒。

[隐私政策](PRIVACY.md)

---

# English

## Contact the developer

Open an issue on [GitHub Issues](https://github.com/WhitePepperLambSoup/agent-workspace-ios/issues/new), in English or Chinese. Include the device model, the system version, the app version (Menu → About and updates) and what you did before the problem.

To attach logs, open Menu → About and updates → Export diagnostic logs in the app. Keys and tokens are masked, but fragments of your tasks may remain, so check the file first: issues are public.

You can also report inappropriate AI output here, with the model you used and your question.

## Common questions

**A message says there is no model**
Open Menu → Provider & API settings, choose a service and paste an API key; or download a model under Menu → Local models and run it on the device.

**Where do I get an API key?**
Sign up on the website of the AI service you chose and create one there. That service charges for its use, separately from this app.

**A task stops when I leave the app**
From iOS 26, tasks continue in the background and the system shows their progress. This ends when the phone is short of resources, or when you stop it in the system's progress display. Earlier versions let apps run in the background for about 30 seconds. After that, the system receives the model's reply the task is waiting for, and the task takes one step with each reply, much more slowly. When you open the app the task goes on at once, also if iOS had ended the app in the background.

To let tasks run longer in the background:

- Check that Settings > General > Background App Refresh is on, and turn Low Power Mode off.
- Do not swipe Agent Workspace away in the app switcher. iOS then stops everything it does in the background.
- Steps that run Python or operate a web page need the app to be open. A task that reaches one waits until you are back.
- While the system receives a reply, a model that sends nothing for about a minute (common with models that think without showing it) makes the system give up on that reply; the task asks again when you open the app.

When a task is shown as interrupted, tap Resume task to go on.

**A schedule does not start on time**
iOS does not let apps start on time in the background. You get a notification at the due time, and opening the app runs the task. If iOS gives the app time in the background after that, the task starts by itself; iOS decides when. For an exact time, add a Time of Day automation in the Shortcuts app with the action "Run due Agent schedules".

**A widget is empty**
Open the app once, then wait for the system to refresh the widget.

**What does the app lock hide?**
Opening the app needs Face ID, Touch ID or the passcode, and conversation content no longer appears on Apple Watch or in system search. Widgets, notifications and task progress on the Lock Screen still show some content. To hide that too, remove the widgets and turn off notifications and Live Activities for the app in the system Settings.

**Moving to a new device**
On the old device, create a backup under Menu → Backup and restore, then restore it on the new one. API keys are not part of a backup and have to be entered again.

**A feature does not work**
Open Menu → Device & tools and tap Run self-check. It tests documents, the browser, notifications, widgets and the Python sandbox one by one.

[Privacy policy](PRIVACY.en.md)
