import GameController
import UIKit

/// Commands for a hardware keyboard and the iPad's menu bar: they show in the menu bar and in the
/// list iPadOS shows while ⌘ is held, and each runs `window.AgentMobileUi.command(name)` in the
/// window in front (97-keys-and-drops.js).
enum KeyCommands {
    struct Command {
        let name: String
        let title: String
        let input: String
        let modifiers: UIKeyModifierFlags
        let action: Selector
    }

    static let newSession = Command(name: "new-session", title: UiText.of("新建会话", "New Conversation"), input: "n",
                                    modifiers: .command, action: #selector(MainViewController.awNewSession(_:)))
    static let attach = Command(name: "attach", title: UiText.of("添加文件…", "Add Files…"), input: "o",
                                modifiers: .command, action: #selector(MainViewController.awAttach(_:)))
    static let search = Command(name: "search", title: UiText.of("搜索会话", "Search Conversations"), input: "f",
                                modifiers: .command, action: #selector(MainViewController.awSearch(_:)))
    static let send = Command(name: "send", title: UiText.of("发送", "Send"), input: "\r",
                              modifiers: .command, action: #selector(MainViewController.awSend(_:)))
    static let stop = Command(name: "stop", title: UiText.of("停止任务", "Stop Task"), input: ".",
                              modifiers: .command, action: #selector(MainViewController.awStop(_:)))
    static let previous = Command(name: "previous-session", title: UiText.of("上一个会话", "Previous Conversation"),
                                  input: UIKeyCommand.inputUpArrow, modifiers: [.command, .alternate],
                                  action: #selector(MainViewController.awPreviousSession(_:)))
    static let next = Command(name: "next-session", title: UiText.of("下一个会话", "Next Conversation"),
                              input: UIKeyCommand.inputDownArrow, modifiers: [.command, .alternate],
                              action: #selector(MainViewController.awNextSession(_:)))
    static let sidebar = Command(name: "toggle-sidebar", title: UiText.of("显示或隐藏会话列表", "Show or Hide Conversation List"),
                                 input: "s", modifiers: [.command, .control],
                                 action: #selector(MainViewController.awToggleSidebar(_:)))
    static let settings = Command(name: "settings", title: UiText.of("设置…", "Settings…"), input: ",",
                                  modifiers: .command, action: #selector(MainViewController.awSettings(_:)))

    static let all = [newSession, attach, search, send, stop, previous, next, sidebar, settings]

    static func name(for action: Selector) -> String? {
        all.first { $0.action == action }?.name
    }

    private static func keyCommand(_ command: Command) -> UIKeyCommand {
        let key = UIKeyCommand(title: command.title, action: command.action, input: command.input,
                               modifierFlags: command.modifiers)
        // ⌘↩ and the arrows also mean something in a text field: the app's meaning wins.
        key.wantsPriorityOverSystemBehavior = true
        return key
    }

    private static func inline(_ identifier: String, _ commands: [Command]) -> UIMenu {
        UIMenu(title: "", identifier: UIMenu.Identifier("io.github.whitepepperlambsoup.agentworkspace.\(identifier)"),
               options: .displayInline, children: commands.map(keyCommand))
    }

    /// AppDelegate.buildMenu: the app's commands in the File, Edit and View menus and a menu of
    /// their own; the text menus the page has no use for are left out.
    static func build(_ builder: UIMenuBuilder) {
        guard builder.system == .main else { return }
        builder.remove(menu: .format)
        builder.insertChild(inline("file", [newSession, attach]), atStartOfMenu: .file)
        builder.insertChild(inline("find", [search]), atEndOfMenu: .edit)
        builder.insertChild(inline("view", [sidebar]), atStartOfMenu: .view)
        let conversation = UIMenu(title: UiText.of("会话", "Conversation"),
                                  identifier: UIMenu.Identifier("io.github.whitepepperlambsoup.agentworkspace.conversation"),
                                  children: [inline("task", [send, stop]), inline("move", [previous, next])])
        builder.insertSibling(conversation, afterMenu: .view)
        if builder.menu(for: .preferences) != nil {
            builder.replaceChildren(ofMenu: .preferences) { _ in [keyCommand(settings)] }
        } else {
            builder.insertChild(inline("settings", [settings]), atEndOfMenu: .application)
        }
    }

    // MARK: Hardware keyboard

    /// Whether a hardware keyboard is attached: the page then sends with Enter (Shift+Enter for a
    /// new line) instead of treating Enter as a soft keyboard's line break.
    static var hardwareKeyboard: Bool { GCKeyboard.coalesced != nil }

    static func keyboardScript() -> String {
        hardwareKeyboard
            ? "document.documentElement.dataset.hardwareKeyboard = 'true';"
            : "delete document.documentElement.dataset.hardwareKeyboard;"
    }
}

extension MainViewController {
    private func runPageCommand(_ action: Selector) {
        guard let name = KeyCommands.name(for: action) else { return }
        evaluate("window.AgentMobileUi && window.AgentMobileUi.command ? window.AgentMobileUi.command(\(JSON.string(name))) : false")
    }

    @objc func awNewSession(_ sender: Any?) { runPageCommand(#selector(awNewSession(_:))) }
    @objc func awAttach(_ sender: Any?) { runPageCommand(#selector(awAttach(_:))) }
    @objc func awSearch(_ sender: Any?) { runPageCommand(#selector(awSearch(_:))) }
    @objc func awSend(_ sender: Any?) { runPageCommand(#selector(awSend(_:))) }
    @objc func awStop(_ sender: Any?) { runPageCommand(#selector(awStop(_:))) }
    @objc func awPreviousSession(_ sender: Any?) { runPageCommand(#selector(awPreviousSession(_:))) }
    @objc func awNextSession(_ sender: Any?) { runPageCommand(#selector(awNextSession(_:))) }
    @objc func awToggleSidebar(_ sender: Any?) { runPageCommand(#selector(awToggleSidebar(_:))) }
    @objc func awSettings(_ sender: Any?) { runPageCommand(#selector(awSettings(_:))) }
}
