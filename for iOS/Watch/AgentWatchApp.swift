import SwiftUI

/// Agent Workspace on the Apple Watch: the phone's conversations with what was said last in each,
/// its tasks as they run, a new question or a reply by dictation, and one approval at a time. The
/// work itself runs on the iPhone (App/Native/WatchLink.swift).
@main
struct AgentWatchApp: App {
    @StateObject private var model = WatchModel()

    var body: some Scene {
        WindowGroup {
            NavigationStack(path: $model.path) {
                HomeView()
            }
            .environmentObject(model)
        }
    }
}

struct HomeView: View {
    @EnvironmentObject private var model: WatchModel

    /// Conversations are shown unless the app lock is on or the phone's app is older than them.
    private var conversations: [WatchConversation]? { model.state.locked ? nil : model.state.conversations }

    var body: some View {
        List {
            Section {
                TextFieldLink(prompt: Text(L.of("要做什么？", "What should it do?"))) {
                    Label(L.of("新对话", "New conversation"), systemImage: "square.and.pencil")
                } onSubmit: { text in
                    model.ask(text)
                }
                .disabled(model.busy)
                if let notice = model.notice {
                    Text(notice)
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                }
            }
            if let conversations {
                let unfinished = model.state.tasks.filter { !$0.finished }
                if !unfinished.isEmpty {
                    Section(L.of("进行中", "In progress")) {
                        ForEach(unfinished) { task in
                            NavigationLink(value: WatchRoute.conversation(task.sessionId)) {
                                TaskRow(task: task)
                            }
                        }
                    }
                }
                Section(L.of("iPhone 上的对话", "Conversations on the iPhone")) {
                    if conversations.isEmpty {
                        Text(L.of("还没有对话。", "No conversations yet."))
                            .font(.footnote)
                            .foregroundStyle(.secondary)
                    }
                    ForEach(conversations) { conversation in
                        NavigationLink(value: WatchRoute.conversation(conversation.id)) {
                            ConversationRow(conversation: conversation)
                        }
                    }
                }
            } else {
                Section(L.of("任务", "Tasks")) {
                    if model.state.tasks.isEmpty {
                        Text(L.of("还没有任务。iPhone 上的任务会出现在这里。", "No tasks yet. Tasks on the iPhone show up here."))
                            .font(.footnote)
                            .foregroundStyle(.secondary)
                    }
                    ForEach(model.state.tasks) { task in
                        NavigationLink(value: WatchRoute.task(task.id)) {
                            TaskRow(task: task)
                        }
                    }
                }
            }
            Section {
                StatusFooter()
            }
        }
        .navigationTitle("Agent")
        .navigationDestination(for: WatchRoute.self) { route in
            switch route {
            case .conversation(let id): ConversationView(sessionId: id)
            case .task(let id): TaskDetailView(taskId: id)
            }
        }
        .onAppear { model.refresh() }
    }
}

struct ConversationRow: View {
    let conversation: WatchConversation

    var body: some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(conversation.title)
                .font(.body)
                .lineLimit(2)
            HStack(spacing: 4) {
                if conversation.open {
                    Image(systemName: "iphone")
                        .accessibilityHidden(true)
                    Text(L.of("iPhone 上打开着", "Open on the iPhone"))
                } else if let updated = conversation.updatedAt {
                    Text(updated, format: .relative(presentation: .numeric))
                }
            }
            .font(.footnote)
            .foregroundStyle(.secondary)
            .lineLimit(1)
        }
    }
}

struct TaskRow: View {
    let task: WatchTask

    var body: some View {
        HStack(alignment: .top, spacing: 8) {
            StateIcon(state: task.state)
            VStack(alignment: .leading, spacing: 2) {
                Text(task.prompt.isEmpty ? L.state(task.state) : task.prompt)
                    .font(.body)
                    .lineLimit(2)
                HStack(spacing: 4) {
                    if !task.prompt.isEmpty { Text(L.state(task.state)) }
                    if let created = task.createdAt {
                        Text(created, style: .relative)
                    }
                }
                .font(.footnote)
                .foregroundStyle(.secondary)
                .lineLimit(1)
            }
        }
    }
}

struct StateIcon: View {
    let state: String

    var body: some View {
        Image(systemName: symbol)
            .foregroundStyle(color)
            .imageScale(.medium)
            .accessibilityLabel(L.state(state))
    }

    private var symbol: String {
        switch state {
        case "queued": return "clock"
        case "running": return "ellipsis.circle"
        case "waiting_approval": return "hand.raised.fill"
        case "succeeded": return "checkmark.circle.fill"
        case "failed": return "exclamationmark.triangle.fill"
        default: return "xmark.circle"
        }
    }

    private var color: Color {
        switch state {
        case "running", "queued": return .blue
        case "waiting_approval": return .orange
        case "succeeded": return .green
        case "failed": return .red
        default: return .secondary
        }
    }
}

struct StatusFooter: View {
    @EnvironmentObject private var model: WatchModel

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            if !model.reachable {
                Label(L.of("iPhone 不在附近", "iPhone not nearby"), systemImage: "iphone.slash")
            } else if !model.state.engineRunning, model.state.updatedAt > .distantPast {
                Text(L.of("iPhone 上的 Agent Workspace 没有在运行，列表可能不是最新的。",
                          "Agent Workspace is not running on the iPhone; the list may be out of date."))
            }
            if model.state.locked {
                Text(L.of("iPhone 上的应用锁已打开：手表上不显示对话内容。", "The app lock is on: conversations stay on the iPhone."))
            }
            if model.state.updatedAt > .distantPast {
                HStack(spacing: 4) {
                    Text(L.of("更新于", "Updated"))
                    Text(model.state.updatedAt, style: .time)
                }
            }
        }
        .font(.footnote)
        .foregroundStyle(.secondary)
    }
}

/// One of the phone's conversations: what was said last, what its task does now, and a reply.
struct ConversationView: View {
    @EnvironmentObject private var model: WatchModel
    let sessionId: String

    private var tasks: [WatchTask] { model.state.tasks.filter { $0.sessionId == sessionId } }
    private var unfinished: [WatchTask] { tasks.filter { !$0.finished } }
    private var messages: [WatchMessage] { model.messages[sessionId] ?? [] }
    private var title: String {
        model.state.conversations?.first { $0.id == sessionId }?.title ?? L.of("对话", "Conversation")
    }
    private var waiting: WatchTask? { unfinished.first { $0.state == "waiting_approval" } }
    /// What the messages depend on: they are read again when a task begins, gets on or ends.
    private var progress: String { tasks.map { "\($0.id) \($0.state) \($0.steps)" }.joined(separator: "\n") }

    var body: some View {
        Group {
            if let waiting {
                request(waiting)
            } else {
                conversation
            }
        }
        .navigationTitle(title)
        .navigationBarTitleDisplayMode(.inline)
        .task(id: progress) { model.read(sessionId) }
        .task(id: unfinished.isEmpty) {
            // The phone is asked while someone looks: a task begun from the watch also goes on then.
            while !unfinished.isEmpty {
                try? await Task.sleep(nanoseconds: 4_000_000_000)
                if Task.isCancelled { return }
                model.refresh()
            }
        }
    }

    /// A step that waits for the user has the screen to itself, from its first line.
    private func request(_ task: WatchTask) -> some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 10) {
                if !task.prompt.isEmpty {
                    Text(task.prompt)
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                        .lineLimit(2)
                }
                ApprovalView(task: task)
                if let notice = model.notice {
                    Text(notice)
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
    }

    private var conversation: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 10) {
                if messages.isEmpty {
                    if model.reading == sessionId {
                        ProgressView()
                            .frame(maxWidth: .infinity)
                    } else if let problem = model.readingProblem {
                        Text(problem)
                            .font(.footnote)
                            .foregroundStyle(.secondary)
                    } else if unfinished.isEmpty {
                        Text(L.of("这个对话还没有内容。", "Nothing has been said here yet."))
                            .font(.footnote)
                            .foregroundStyle(.secondary)
                    }
                }
                ForEach(messages) { MessageView(message: $0) }
                ForEach(unfinished.reversed()) { task in
                    // Just sent: the conversation does not have the message yet.
                    if !task.prompt.isEmpty, !said(task.prompt) {
                        MessageView(message: WatchMessage(id: task.id, mine: true, text: task.prompt, cut: false))
                    }
                    HStack(spacing: 6) {
                        StateIcon(state: task.state)
                        Text(L.state(task.state) + steps(task))
                            .font(.footnote)
                    }
                }
                if unfinished.isEmpty, let error = tasks.first?.error {
                    Text(error)
                        .font(.footnote)
                        .foregroundStyle(.red)
                }
                if !model.state.locked {
                    TextFieldLink(prompt: Text(L.of("让 Agent 接着做…", "What next?"))) {
                        Label(L.of("接着说", "Reply"), systemImage: "arrowshape.turn.up.left")
                            .frame(maxWidth: .infinity)
                    } onSubmit: { text in
                        model.reply(text, in: sessionId)
                    }
                    .disabled(model.busy)
                }
                if let notice = model.notice {
                    Text(notice)
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .defaultScrollAnchor(.bottom)
    }

    private func said(_ prompt: String) -> Bool {
        let start = prompt.trimmingCharacters(in: .whitespacesAndNewlines).prefix(16)
        return messages.last { $0.mine }?.text.hasPrefix(start) ?? false
    }

    private func steps(_ task: WatchTask) -> String {
        guard task.state == "running", task.steps > 0 else { return "" }
        return " · " + L.of("\(task.steps) 步", "\(task.steps) step(s)") + (task.tool.isEmpty ? "" : " · \(task.tool)")
    }
}

struct MessageView: View {
    let message: WatchMessage

    var body: some View {
        Group {
            if message.mine {
                Text(message.text)
                    .padding(.horizontal, 10)
                    .padding(.vertical, 6)
                    .background(Color.accentColor.opacity(0.3), in: RoundedRectangle(cornerRadius: 12))
                    .frame(maxWidth: .infinity, alignment: .trailing)
                    .padding(.leading, 16)
            } else {
                VStack(alignment: .leading, spacing: 4) {
                    Text(Self.marked(message.text))
                    if message.cut {
                        Text(L.of("后面的内容在 iPhone 上看。", "Read the rest on the iPhone."))
                            .font(.footnote)
                            .foregroundStyle(.secondary)
                    }
                }
            }
        }
        .accessibilityElement(children: .combine)
        .accessibilityLabel((message.mine ? L.of("您：", "You: ") : "Agent: ") + message.text)
    }

    /// Bold, code and links as such; lines stay as they are.
    private static func marked(_ text: String) -> AttributedString {
        let lines = text.components(separatedBy: "\n").map { line -> String in
            guard let mark = line.range(of: "^#{1,6} +", options: .regularExpression) else { return line }
            return "**\(line[mark.upperBound...].replacingOccurrences(of: "**", with: ""))**"
        }
        let joined = lines.joined(separator: "\n")
        return (try? AttributedString(markdown: joined, options: .init(interpretedSyntax: .inlineOnlyPreservingWhitespace)))
            ?? AttributedString(text)
    }
}

/// What a waiting task asks to do, allowed once or declined.
struct ApprovalView: View {
    @EnvironmentObject private var model: WatchModel
    let task: WatchTask
    @State private var confirmAllow = false

    var body: some View {
        if model.state.locked {
            Text(L.of("应用锁已打开：请在 iPhone 上处理这个请求。", "The app lock is on: handle this request on the iPhone."))
                .font(.footnote)
        } else if let approval = task.approval {
            if let warning = approval.warning {
                Label(warning, systemImage: "exclamationmark.triangle.fill")
                    .font(.footnote)
                    .foregroundStyle(.orange)
            }
            Text(approval.title).font(.headline)
            if !approval.detail.isEmpty {
                Text(approval.detail).font(.footnote)
            }
            Button(L.of("允许一次", "Allow once")) { confirmAllow = true }
                .tint(.green)
                .disabled(model.busy)
                .confirmationDialog(L.of("允许这一步？", "Allow this step?"), isPresented: $confirmAllow) {
                    Button(L.of("允许", "Allow")) { model.resolve(task, allowed: true) }
                    Button(L.of("取消", "Cancel"), role: .cancel) {}
                }
            Button(L.of("拒绝", "Decline"), role: .destructive) { model.resolve(task, allowed: false) }
                .disabled(model.busy)
        } else {
            Text(L.of("请在 iPhone 上查看这个请求。", "See this request on the iPhone."))
                .font(.footnote)
        }
    }
}

/// One task by itself: with the app lock on (no text in it then), or with an older phone app.
struct TaskDetailView: View {
    @EnvironmentObject private var model: WatchModel
    let taskId: String

    private var task: WatchTask? { model.state.tasks.first { $0.id == taskId } }

    var body: some View {
        ScrollView {
            if let task {
                VStack(alignment: .leading, spacing: 10) {
                    HStack(spacing: 6) {
                        StateIcon(state: task.state)
                        Text(L.state(task.state)).font(.headline)
                    }
                    if !task.prompt.isEmpty {
                        Text(task.prompt)
                            .font(.footnote)
                            .foregroundStyle(.secondary)
                    }
                    if task.state == "running", task.steps > 0 {
                        Text(L.of("已执行 \(task.steps) 步", "\(task.steps) step(s) so far") + (task.tool.isEmpty ? "" : " · \(task.tool)"))
                            .font(.footnote)
                    }
                    if task.state == "waiting_approval" {
                        ApprovalView(task: task)
                    }
                    if let answer = task.answer {
                        Text(answer)
                    }
                    if let error = task.error {
                        Text(error)
                            .font(.footnote)
                            .foregroundStyle(.red)
                    }
                    if task.finished, !model.state.locked {
                        TextFieldLink(prompt: Text(L.of("让 Agent 接着做…", "What next?"))) {
                            Label(L.of("接着说", "Reply"), systemImage: "arrowshape.turn.up.left")
                        } onSubmit: { text in
                            model.reply(text, in: task.sessionId)
                        }
                        .disabled(model.busy)
                    }
                    if let notice = model.notice {
                        Text(notice)
                            .font(.footnote)
                            .foregroundStyle(.secondary)
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
            } else {
                Text(L.of("这个任务已经不在列表里了。", "This task is no longer in the list."))
                    .foregroundStyle(.secondary)
            }
        }
        .navigationTitle(L.of("任务", "Task"))
    }
}
