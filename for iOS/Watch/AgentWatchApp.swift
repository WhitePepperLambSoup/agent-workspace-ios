import SwiftUI

/// Agent Workspace on the Apple Watch: the phone's tasks as they run, the start of each reply,
/// a new question or a reply by dictation, and one approval at a time. The work itself runs on
/// the iPhone (App/Native/WatchLink.swift).
@main
struct AgentWatchApp: App {
    @StateObject private var model = WatchModel()

    var body: some Scene {
        WindowGroup {
            NavigationStack {
                TaskListView()
            }
            .environmentObject(model)
        }
    }
}

struct TaskListView: View {
    @EnvironmentObject private var model: WatchModel

    var body: some View {
        List {
            Section {
                TextFieldLink(prompt: Text(L.of("要做什么？", "What should it do?"))) {
                    Label(L.of("问 Agent", "Ask Agent"), systemImage: "square.and.pencil")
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
            Section(L.of("任务", "Tasks")) {
                if model.state.tasks.isEmpty {
                    Text(L.of("还没有任务。iPhone 上的任务会出现在这里。", "No tasks yet. Tasks on the iPhone show up here."))
                        .font(.footnote)
                        .foregroundStyle(.secondary)
                }
                ForEach(model.state.tasks) { task in
                    NavigationLink(value: task.id) {
                        TaskRow(task: task, locked: model.state.locked)
                    }
                }
            }
            Section {
                StatusFooter()
            }
        }
        .navigationTitle("Agent")
        .navigationDestination(for: String.self) { id in
            TaskDetailView(taskId: id)
        }
        .onAppear { model.refresh() }
    }
}

struct TaskRow: View {
    let task: WatchTask
    let locked: Bool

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

struct TaskDetailView: View {
    @EnvironmentObject private var model: WatchModel
    let taskId: String
    @State private var confirmAllow = false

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
                        approvalView(task)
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
                            model.reply(text, to: task)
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

    @ViewBuilder
    private func approvalView(_ task: WatchTask) -> some View {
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
