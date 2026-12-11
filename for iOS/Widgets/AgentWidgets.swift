import ActivityKit
import AlarmKit
import AppIntents
import SwiftUI
import WidgetKit

// Home Screen and Lock Screen widgets, Control Center controls and the running task's Live
// Activity (Android: AgentWidgets' quick-ask, quick-task, task and AI card widgets).

@main
struct AgentWidgetsBundle: WidgetBundle {
    var body: some Widget {
        QuickAskWidget()
        QuickTasksWidget()
        TasksWidget()
        CardWidget()
        TaskLiveActivity()
        if #available(iOS 26.0, *) {
            AgentTimerLiveActivity()
        }
        AskControl()
        VoiceControl()
        CameraControl()
        VoiceNoteControl()
    }
}

private let accent = Color(red: 0.05, green: 0.46, blue: 0.42)

private var chinese: Bool {
    (Locale.preferredLanguages.first ?? "").hasPrefix("zh")
}

// MARK: - Timeline

struct AgentEntry: TimelineEntry {
    let date: Date
    let state: WidgetState?
    let shared: Bool
}

struct AgentProvider: TimelineProvider {
    func placeholder(in context: Context) -> AgentEntry {
        AgentEntry(date: Date(), state: nil, shared: true)
    }

    func getSnapshot(in context: Context, completion: @escaping (AgentEntry) -> Void) {
        completion(current())
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<AgentEntry>) -> Void) {
        let entry = current()
        // The app reloads the widgets when something changes; after a due time the schedule line moves on.
        if let due = entry.state?.nextSchedule?.due, due > Date() {
            completion(Timeline(entries: [entry], policy: .after(due.addingTimeInterval(60))))
        } else {
            completion(Timeline(entries: [entry], policy: .never))
        }
    }

    private func current() -> AgentEntry {
        AgentEntry(date: Date(), state: WidgetStore.read(), shared: WidgetStore.available)
    }
}

// MARK: - Quick ask

struct QuickAskWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "AgentQuickAsk", provider: AgentProvider()) { _ in
            QuickAskView()
        }
        .configurationDisplayName("问 Agent")
        .description("新对话、语音提问、拍照提问和录音速记。")
        .supportedFamilies([.systemSmall, .systemMedium, .accessoryCircular, .accessoryRectangular])
    }
}

private struct EntryButton {
    let mode: String
    let title: LocalizedStringKey
    let symbol: String
}

private let entryButtons = [
    EntryButton(mode: "text", title: "新对话", symbol: "square.and.pencil"),
    EntryButton(mode: "voice", title: "语音", symbol: "mic"),
    EntryButton(mode: "camera", title: "拍照", symbol: "camera"),
    EntryButton(mode: "note", title: "速记", symbol: "waveform"),
]

struct QuickAskView: View {
    @Environment(\.widgetFamily) private var family

    var body: some View {
        switch family {
        case .accessoryCircular:
            ZStack {
                AccessoryWidgetBackground()
                Image(systemName: "mic.fill").font(.title3)
            }
            .widgetURL(AgentLinks.quick("voice"))
            .containerBackground(for: .widget) { Color.clear }
        case .accessoryRectangular:
            HStack(spacing: 6) {
                Image(systemName: "sparkles").font(.title3).widgetAccentable()
                VStack(alignment: .leading, spacing: 1) {
                    Text("问 Agent").font(.headline)
                    Text("新对话 · 语音 · 拍照").font(.caption).foregroundStyle(.secondary)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .widgetURL(AgentLinks.quick("text"))
            .containerBackground(for: .widget) { Color.clear }
        case .systemMedium:
            VStack(alignment: .leading, spacing: 10) {
                Label("问 Agent", systemImage: "sparkles")
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(accent)
                    .widgetAccentable()
                HStack(spacing: 8) {
                    ForEach(entryButtons, id: \.mode) { button in
                        Link(destination: AgentLinks.quick(button.mode)) {
                            VStack(spacing: 6) {
                                Image(systemName: button.symbol).font(.title3)
                                Text(button.title).font(.caption).lineLimit(1)
                            }
                            .frame(maxWidth: .infinity, maxHeight: .infinity)
                            .background(accent.opacity(0.12), in: RoundedRectangle(cornerRadius: 14, style: .continuous))
                        }
                    }
                }
            }
            .containerBackground(.background, for: .widget)
        default:
            VStack(alignment: .leading, spacing: 4) {
                Image(systemName: "sparkles")
                    .font(.title2)
                    .foregroundStyle(accent)
                    .widgetAccentable()
                Spacer(minLength: 0)
                Text("问 Agent").font(.headline)
                Text("开一个新对话").font(.caption).foregroundStyle(.secondary)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
            .widgetURL(AgentLinks.quick("text"))
            .containerBackground(.background, for: .widget)
        }
    }
}

// MARK: - Quick tasks

struct QuickTasksWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "AgentQuickTasks", provider: AgentProvider()) { entry in
            QuickTasksView(entry: entry)
        }
        .configurationDisplayName("快捷任务")
        .description("点一下用快捷任务开一个新对话，指令先填在输入框里。")
        .supportedFamilies([.systemMedium, .systemLarge])
    }
}

struct QuickTasksView: View {
    let entry: AgentEntry
    @Environment(\.widgetFamily) private var family

    private var tasks: [WidgetState.QuickTask] {
        if let stored = entry.state?.quickTasks, !stored.isEmpty { return stored }
        return chinese ? [
            WidgetState.QuickTask(title: "总结要点", detail: "文档、网页或聊天记录", prompt: "总结下面内容的要点，并列出需要我跟进的事项：\n"),
            WidgetState.QuickTask(title: "翻译润色", detail: "中英互译，语气自然", prompt: "把下面的内容翻译成英文，语气自然：\n"),
            WidgetState.QuickTask(title: "做个网页", detail: "生成可直接预览的页面", prompt: "做一个单页网页（HTML），主题是："),
            WidgetState.QuickTask(title: "分析数据", detail: "表格或 CSV 出结论与图表", prompt: "分析附件里的数据，给出关键结论并画一张图表："),
        ] : [
            WidgetState.QuickTask(title: "Summarize", detail: "Docs, pages or chats", prompt: "Summarize the key points below and list anything I need to follow up on:\n"),
            WidgetState.QuickTask(title: "Translate", detail: "Chinese ↔ English, natural tone", prompt: "Translate the following between Chinese and English, keeping the tone natural:\n"),
            WidgetState.QuickTask(title: "Make a web page", detail: "A page you can preview", prompt: "Make a single-page website (HTML) about: "),
            WidgetState.QuickTask(title: "Analyze data", detail: "Findings and a chart from a sheet or CSV", prompt: "Analyze the data in the attachment, give the key findings and draw a chart: "),
        ]
    }

    var body: some View {
        let shown = Array(tasks.prefix(4))
        let columns = [GridItem(.flexible(), spacing: 8), GridItem(.flexible(), spacing: 8)]
        LazyVGrid(columns: columns, spacing: 8) {
            ForEach(Array(shown.enumerated()), id: \.offset) { _, task in
                Link(destination: AgentLinks.quick("text", text: task.prompt)) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text(task.title).font(.subheadline.weight(.semibold)).lineLimit(1)
                        if family == .systemLarge || !task.detail.isEmpty {
                            Text(task.detail).font(.caption).foregroundStyle(.secondary).lineLimit(family == .systemLarge ? 3 : 1)
                        }
                    }
                    .frame(maxWidth: .infinity, minHeight: family == .systemLarge ? 110 : 52, alignment: .topLeading)
                    .padding(8)
                    .background(accent.opacity(0.10), in: RoundedRectangle(cornerRadius: 14, style: .continuous))
                }
            }
        }
        .containerBackground(.background, for: .widget)
    }
}

// MARK: - Tasks and the next schedule

struct TasksWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "AgentTasks", provider: AgentProvider()) { entry in
            TasksView(entry: entry)
        }
        .configurationDisplayName("任务")
        .description("进行中和等待批准的任务，以及下一个定时任务。")
        .supportedFamilies([.systemSmall, .systemMedium])
    }
}

struct TasksView: View {
    let entry: AgentEntry

    var body: some View {
        Group {
            if !entry.shared {
                NoSharedData()
            } else {
                content
            }
        }
        .containerBackground(.background, for: .widget)
    }

    @ViewBuilder
    private var content: some View {
        let tasks = entry.state?.tasks
        VStack(alignment: .leading, spacing: 6) {
            Label("任务", systemImage: "checklist")
                .font(.caption.weight(.semibold))
                .foregroundStyle(accent)
                .widgetAccentable()
            if let tasks, tasks.waiting > 0 {
                Text("\(tasks.waiting) 个等待批准").font(.headline)
            } else if let tasks, tasks.active > 0 {
                Text("\(tasks.active) 个进行中").font(.headline)
            } else {
                Text("没有进行中的任务").font(.headline)
            }
            if let preview = tasks?.preview, !preview.isEmpty, (tasks?.active ?? 0) + (tasks?.waiting ?? 0) > 0 {
                Text(preview).font(.caption).foregroundStyle(.secondary).lineLimit(2)
            }
            Spacer(minLength: 0)
            if let next = entry.state?.nextSchedule, next.due > entry.date {
                VStack(alignment: .leading, spacing: 1) {
                    Text(next.title.isEmpty ? "下一个定时任务" : next.title).font(.caption.weight(.medium)).lineLimit(1)
                    Text(next.due, style: .relative).font(.caption2).foregroundStyle(.secondary)
                }
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .widgetURL(tasks.map { $0.sessionId.isEmpty ? AgentLinks.quick("text") : AgentLinks.session($0.sessionId) } ?? AgentLinks.quick("text"))
    }
}

/// The installed signature has no App Group, so the widget cannot read what the app writes.
struct NoSharedData: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            Image(systemName: "exclamationmark.triangle").foregroundStyle(.secondary)
            Text("读不到应用数据").font(.subheadline.weight(.semibold))
            Text("用「含小组件数据」的安装包安装后显示，见 README。").font(.caption).foregroundStyle(.secondary)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .widgetURL(AgentLinks.quick("text"))
    }
}

// MARK: - AI card

struct CardWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "AgentCard", provider: AgentProvider()) { entry in
            CardView(entry: entry)
        }
        .configurationDisplayName("AI 卡片")
        .description("一个定时任务（比如每日早报）最近一次的结果。")
        .supportedFamilies([.systemMedium, .systemLarge])
    }
}

struct CardView: View {
    let entry: AgentEntry

    var body: some View {
        Group {
            if !entry.shared {
                NoSharedData()
            } else if let card = entry.state?.card, !(card.title.isEmpty && card.text.isEmpty) {
                VStack(alignment: .leading, spacing: 6) {
                    HStack {
                        Text(card.title.isEmpty ? "AI 卡片" : card.title)
                            .font(.subheadline.weight(.semibold))
                            .foregroundStyle(accent)
                            .widgetAccentable()
                            .lineLimit(1)
                        Spacer()
                        Text(card.at, style: .time).font(.caption2).foregroundStyle(.secondary)
                    }
                    Text(card.text).font(.callout).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
                }
                .widgetURL(card.sessionId.isEmpty ? AgentLinks.quick("text") : AgentLinks.session(card.sessionId))
            } else {
                VStack(alignment: .leading, spacing: 4) {
                    Text("AI 卡片").font(.subheadline.weight(.semibold)).foregroundStyle(accent)
                    Text("在「定时任务」里给一个任务选「显示在桌面卡片」，它每次运行的结果会显示在这里。")
                        .font(.caption).foregroundStyle(.secondary)
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
                .widgetURL(AgentLinks.quick("text"))
            }
        }
        .containerBackground(.background, for: .widget)
    }
}

// MARK: - Live Activity

private func phaseColor(_ phase: String) -> Color {
    switch phase {
    case "waiting": return .orange
    case "failed": return .red
    case "done": return .green
    default: return accent
    }
}

/// The clock: running time while the task is live and the card fresh; once stale (a suspended app
/// cannot update it) the time of the last update instead; once ended, the time it took.
struct TaskClock: View {
    let state: AgentTaskAttributes.ContentState
    let stale: Bool

    var body: some View {
        if let ended = state.endedAt {
            Text(Self.duration(ended.timeIntervalSince(state.startedAt)))
        } else if stale {
            Text(state.updatedAt, style: .time)
        } else {
            Text(state.startedAt, style: .timer)
        }
    }

    static func duration(_ seconds: TimeInterval) -> String {
        let total = max(0, Int(seconds))
        let hours = total / 3600
        let minutes = total % 3600 / 60
        let rest = total % 60
        return hours > 0 ? String(format: "%d:%02d:%02d", hours, minutes, rest) : String(format: "%d:%02d", minutes, rest)
    }
}

/// "第 7 步 · 另有 1 个任务", or what a stale card means. Swiping the card away does not stop the
/// task, so nothing here suggests it does.
private func taskFootnote(_ state: AgentTaskAttributes.ContentState, stale: Bool) -> String {
    if stale {
        return chinese ? "应用已暂停，打开后继续" : "The app is paused; open it to go on"
    }
    var parts: [String] = []
    if state.steps > 0 {
        if state.endedAt != nil {
            parts.append(chinese ? "共 \(state.steps) 步" : "\(state.steps) steps")
        } else {
            parts.append(chinese ? "第 \(state.steps) 步" : "Step \(state.steps)")
        }
    }
    if state.others > 0 { parts.append(chinese ? "另有 \(state.others) 个任务" : "\(state.others) more") }
    switch state.phase {
    case "waiting": parts.append(chinese ? "点按查看并批准" : "Tap to review")
    case "done", "failed": parts.append(chinese ? "点按查看" : "Tap to open")
    default: break
    }
    return parts.joined(separator: " · ")
}

struct TaskLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: AgentTaskAttributes.self) { context in
            TaskActivityView(context: context)
                .padding(16)
                .widgetURL(AgentLinks.session(context.attributes.sessionId))
        } dynamicIsland: { context in
            let state = context.state
            let stale = context.isStale && state.live
            let symbol = stale ? "pause.circle.fill" : state.symbol
            let tint = stale ? Color.secondary : phaseColor(state.phase)
            return DynamicIsland {
                DynamicIslandExpandedRegion(.leading) {
                    Image(systemName: symbol)
                        .font(.title2)
                        .foregroundStyle(tint)
                        .padding(.leading, 4)
                }
                DynamicIslandExpandedRegion(.trailing) {
                    TaskClock(state: state, stale: stale)
                        .font(.title3.monospacedDigit())
                        .multilineTextAlignment(.trailing)
                        .frame(maxWidth: 84, alignment: .trailing)
                }
                DynamicIslandExpandedRegion(.center) {
                    Text(state.title).font(.headline).lineLimit(1)
                }
                DynamicIslandExpandedRegion(.bottom) {
                    // Two short lines: the expanded island cuts anything past 160 points.
                    VStack(alignment: .leading, spacing: 6) {
                        Text(state.detail).font(.caption).foregroundStyle(.secondary).lineLimit(1)
                        HStack(spacing: 8) {
                            Text(taskFootnote(state, stale: stale)).font(.caption2).foregroundStyle(.secondary).lineLimit(1)
                            Spacer(minLength: 0)
                            if state.phase == "running" || state.phase == "queued" {
                                Button(intent: StopAgentTaskIntent(taskId: context.attributes.taskId)) {
                                    Label(chinese ? "停止" : "Stop", systemImage: "stop.fill").font(.caption)
                                }
                                .tint(.red)
                            }
                        }
                    }
                }
            } compactLeading: {
                Image(systemName: symbol).foregroundStyle(tint)
            } compactTrailing: {
                if stale {
                    Text(state.updatedAt, style: .time)
                        .font(.caption2.monospacedDigit())
                        .foregroundStyle(.secondary)
                        .frame(maxWidth: 44)
                } else if state.phase == "waiting" {
                    Text(chinese ? "待批准" : "Review").font(.caption2).foregroundStyle(.orange)
                } else {
                    TaskClock(state: state, stale: false)
                        .font(.caption.monospacedDigit())
                        .frame(maxWidth: 44)
                }
            } minimal: {
                Image(systemName: symbol).foregroundStyle(tint)
            }
            .keylineTint(tint)
            .widgetURL(AgentLinks.session(context.attributes.sessionId))
        }
    }
}

struct TaskActivityView: View {
    let context: ActivityViewContext<AgentTaskAttributes>

    var body: some View {
        let state = context.state
        let stale = context.isStale && state.live
        let note = taskFootnote(state, stale: stale)
        HStack(alignment: .center, spacing: 12) {
            Image(systemName: stale ? "pause.circle.fill" : state.symbol)
                .font(.title2)
                .foregroundStyle(stale ? Color.secondary : phaseColor(state.phase))
                .frame(width: 32)
            VStack(alignment: .leading, spacing: 2) {
                HStack(spacing: 4) {
                    Text(state.title).font(.headline).lineLimit(1)
                    Spacer(minLength: 4)
                    TaskClock(state: state, stale: stale)
                        .font(.caption.monospacedDigit())
                        .foregroundStyle(.secondary)
                        .multilineTextAlignment(.trailing)
                        .frame(maxWidth: 64, alignment: .trailing)
                }
                Text(state.detail.isEmpty ? "Agent Workspace" : state.detail)
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    .lineLimit(1)
                if !note.isEmpty {
                    Text(note).font(.caption2).foregroundStyle(.tertiary).lineLimit(1)
                }
            }
            if state.phase == "running" || state.phase == "queued" {
                Button(intent: StopAgentTaskIntent(taskId: context.attributes.taskId)) {
                    Image(systemName: "stop.fill")
                }
                .tint(.red)
                .accessibilityLabel(Text(chinese ? "停止" : "Stop"))
            }
        }
    }
}

// MARK: - Timers (AlarmKit, iOS 26)

/// The timer's own name ("泡茶"), else 计时. A helper so the call compiles whether or not the
/// attributes hold the metadata as an optional.
@available(iOS 26.0, *)
private func timerLabel(_ metadata: AgentAlarmMetadata?) -> String {
    let label = metadata?.label ?? ""
    return label.isEmpty ? (chinese ? "计时" : "Timer") : label
}

/// The system runs this clock: it keeps counting while the app is suspended or closed.
@available(iOS 26.0, *)
struct TimerClock: View {
    let state: AlarmPresentationState

    var body: some View {
        switch state.mode {
        case .countdown(let countdown):
            Text(countdown.fireDate, style: .timer)
        case .paused:
            Text(chinese ? "已暂停" : "Paused")
        case .alert:
            Text(chinese ? "时间到" : "Time's up")
        @unknown default:
            Text("")
        }
    }
}

@available(iOS 26.0, *)
struct TimerButtons: View {
    let state: AlarmPresentationState

    var body: some View {
        let id = state.alarmID.uuidString
        HStack(spacing: 10) {
            switch state.mode {
            case .countdown:
                Button(intent: PauseAgentTimerIntent(alarmId: id)) {
                    Label(chinese ? "暂停" : "Pause", systemImage: "pause.fill")
                }
                .tint(accent)
            case .paused:
                Button(intent: ResumeAgentTimerIntent(alarmId: id)) {
                    Label(chinese ? "继续" : "Resume", systemImage: "play.fill")
                }
                .tint(accent)
            default:
                EmptyView()
            }
            Spacer(minLength: 0)
            Button(intent: CancelAgentTimerIntent(alarmId: id)) {
                Label(chinese ? "取消" : "Cancel", systemImage: "xmark")
            }
            .tint(.gray)
        }
        .font(.caption)
    }
}

@available(iOS 26.0, *)
struct TimerActivityView: View {
    let context: ActivityViewContext<AlarmAttributes<AgentAlarmMetadata>>

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 10) {
                Image(systemName: "timer").font(.title2).foregroundStyle(accent)
                Text(timerLabel(context.attributes.metadata)).font(.headline).lineLimit(1)
                Spacer(minLength: 4)
                TimerClock(state: context.state)
                    .font(.title.monospacedDigit())
                    .multilineTextAlignment(.trailing)
                    .frame(maxWidth: 140, alignment: .trailing)
            }
            TimerButtons(state: context.state)
        }
    }
}

@available(iOS 26.0, *)
struct AgentTimerLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: AlarmAttributes<AgentAlarmMetadata>.self) { context in
            TimerActivityView(context: context)
                .padding(16)
        } dynamicIsland: { context in
            DynamicIsland {
                DynamicIslandExpandedRegion(.leading) {
                    Image(systemName: "timer").font(.title2).foregroundStyle(accent).padding(.leading, 4)
                }
                DynamicIslandExpandedRegion(.trailing) {
                    TimerClock(state: context.state)
                        .font(.title2.monospacedDigit())
                        .multilineTextAlignment(.trailing)
                        .frame(maxWidth: 110, alignment: .trailing)
                }
                DynamicIslandExpandedRegion(.center) {
                    Text(timerLabel(context.attributes.metadata)).font(.headline).lineLimit(1)
                }
                DynamicIslandExpandedRegion(.bottom) {
                    TimerButtons(state: context.state)
                }
            } compactLeading: {
                Image(systemName: "timer").foregroundStyle(accent)
            } compactTrailing: {
                TimerClock(state: context.state)
                    .font(.caption.monospacedDigit())
                    .frame(maxWidth: 52)
            } minimal: {
                Image(systemName: "timer").foregroundStyle(accent)
            }
            .keylineTint(accent)
        }
    }
}

// MARK: - Control Center

struct AskControl: ControlWidget {
    var body: some ControlWidgetConfiguration {
        StaticControlConfiguration(kind: "io.github.whitepepperlambsoup.agentworkspace.control.ask") {
            ControlWidgetButton(action: OpenAgentIntent(mode: .text)) {
                Label("问 Agent", systemImage: "square.and.pencil")
            }
        }
        .displayName("问 Agent")
        .description("在 Agent Workspace 里开一个新对话。")
    }
}

struct VoiceControl: ControlWidget {
    var body: some ControlWidgetConfiguration {
        StaticControlConfiguration(kind: "io.github.whitepepperlambsoup.agentworkspace.control.voice") {
            ControlWidgetButton(action: OpenAgentIntent(mode: .voice)) {
                Label("语音提问", systemImage: "mic")
            }
        }
        .displayName("语音提问")
        .description("开一个新对话并开始语音输入。")
    }
}

struct CameraControl: ControlWidget {
    var body: some ControlWidgetConfiguration {
        StaticControlConfiguration(kind: "io.github.whitepepperlambsoup.agentworkspace.control.camera") {
            ControlWidgetButton(action: OpenAgentIntent(mode: .camera)) {
                Label("拍照提问", systemImage: "camera")
            }
        }
        .displayName("拍照提问")
        .description("开一个新对话并打开相机。")
    }
}

struct VoiceNoteControl: ControlWidget {
    var body: some ControlWidgetConfiguration {
        StaticControlConfiguration(kind: "io.github.whitepepperlambsoup.agentworkspace.control.note") {
            ControlWidgetButton(action: OpenAgentIntent(mode: .note)) {
                Label("录音速记", systemImage: "waveform")
            }
        }
        .displayName("录音速记")
        .description("开始录音；录完在手机上转写并整理成纪要。")
    }
}
