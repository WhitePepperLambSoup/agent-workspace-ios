import ActivityKit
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

struct TaskLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: AgentTaskAttributes.self) { context in
            TaskActivityView(context: context)
                .padding(16)
                .widgetURL(AgentLinks.session(context.attributes.sessionId))
        } dynamicIsland: { context in
            DynamicIsland {
                DynamicIslandExpandedRegion(.leading) {
                    Image(systemName: context.state.waiting ? "hand.raised.fill" : "sparkles")
                        .font(.title3)
                        .foregroundStyle(context.state.waiting ? Color.orange : accent)
                }
                DynamicIslandExpandedRegion(.trailing) {
                    Text(context.state.startedAt, style: .timer)
                        .font(.callout.monospacedDigit())
                        .multilineTextAlignment(.trailing)
                        .frame(maxWidth: 64)
                }
                DynamicIslandExpandedRegion(.center) {
                    Text(context.state.waiting ? "等待批准" : "Agent 正在执行任务").font(.headline).lineLimit(1)
                }
                DynamicIslandExpandedRegion(.bottom) {
                    HStack(alignment: .center, spacing: 10) {
                        Text(context.state.detail).font(.caption).foregroundStyle(.secondary).lineLimit(2)
                        Spacer(minLength: 0)
                        Button(intent: StopAgentTaskIntent(taskId: context.attributes.taskId)) {
                            Label("停止", systemImage: "stop.fill")
                        }
                        .tint(.red)
                    }
                }
            } compactLeading: {
                Image(systemName: context.state.waiting ? "hand.raised.fill" : "sparkles")
                    .foregroundStyle(context.state.waiting ? Color.orange : accent)
            } compactTrailing: {
                Text(context.state.startedAt, style: .timer)
                    .font(.caption.monospacedDigit())
                    .frame(maxWidth: 44)
            } minimal: {
                Image(systemName: context.state.waiting ? "hand.raised.fill" : "sparkles")
                    .foregroundStyle(context.state.waiting ? Color.orange : accent)
            }
            .widgetURL(AgentLinks.session(context.attributes.sessionId))
        }
    }
}

struct TaskActivityView: View {
    let context: ActivityViewContext<AgentTaskAttributes>

    var body: some View {
        HStack(alignment: .center, spacing: 12) {
            Image(systemName: context.state.waiting ? "hand.raised.fill" : "sparkles")
                .font(.title2)
                .foregroundStyle(context.state.waiting ? Color.orange : accent)
            VStack(alignment: .leading, spacing: 2) {
                HStack {
                    Text(context.state.waiting ? "等待批准" : "Agent 正在执行任务").font(.headline).lineLimit(1)
                    Spacer(minLength: 4)
                    Text(context.state.startedAt, style: .timer)
                        .font(.caption.monospacedDigit())
                        .foregroundStyle(.secondary)
                        .multilineTextAlignment(.trailing)
                        .frame(maxWidth: 60)
                }
                Text(context.state.detail.isEmpty ? "Agent Workspace" : context.state.detail)
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    .lineLimit(2)
            }
            Button(intent: StopAgentTaskIntent(taskId: context.attributes.taskId)) {
                Image(systemName: "stop.fill")
            }
            .tint(.red)
            .accessibilityLabel(Text("停止"))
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
