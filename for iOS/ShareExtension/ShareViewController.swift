import UIKit
import UniformTypeIdentifiers

/// "Agent Workspace" in other apps' share sheets: files, photos, a web page's link or text are left
/// for the app in the App Group (Shared/ShareHandoff.swift). The next time the app comes to the
/// front, files go to the attachment inbox and text and links into the message box.
final class ShareViewController: UIViewController {
    private static let maxItems = 20
    private static let maxText = 100_000

    private let symbol = UIImageView()
    private let titleLabel = UILabel()
    private let messageLabel = UILabel()
    private let spinner = UIActivityIndicatorView(style: .large)
    private let doneButton = UIButton(configuration: .filled())

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .systemBackground
        symbol.preferredSymbolConfiguration = UIImage.SymbolConfiguration(pointSize: 44, weight: .regular)
        symbol.tintColor = .tintColor
        symbol.isHidden = true
        titleLabel.font = .preferredFont(forTextStyle: .headline)
        titleLabel.textAlignment = .center
        titleLabel.text = Self.text("正在保存…", "Saving…")
        messageLabel.font = .preferredFont(forTextStyle: .subheadline)
        messageLabel.textColor = .secondaryLabel
        messageLabel.textAlignment = .center
        messageLabel.numberOfLines = 0
        doneButton.configuration?.title = Self.text("完成", "Done")
        doneButton.isHidden = true
        doneButton.addAction(UIAction { [weak self] _ in self?.close() }, for: .touchUpInside)
        spinner.startAnimating()
        let stack = UIStackView(arrangedSubviews: [spinner, symbol, titleLabel, messageLabel, doneButton])
        stack.axis = .vertical
        stack.alignment = .center
        stack.spacing = 14
        stack.setCustomSpacing(24, after: messageLabel)
        stack.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(stack)
        NSLayoutConstraint.activate([
            stack.centerYAnchor.constraint(equalTo: view.safeAreaLayoutGuide.centerYAnchor),
            stack.leadingAnchor.constraint(equalTo: view.readableContentGuide.leadingAnchor, constant: 12),
            stack.trailingAnchor.constraint(equalTo: view.readableContentGuide.trailingAnchor, constant: -12),
            doneButton.widthAnchor.constraint(greaterThanOrEqualToConstant: 160),
        ])
        Task { await take() }
    }

    private func take() async {
        let providers = Array(((extensionContext?.inputItems as? [NSExtensionItem]) ?? [])
            .flatMap { $0.attachments ?? [] }.prefix(Self.maxItems))
        guard ShareHandoff.container != nil, let folder = try? ShareHandoff.newFolder() else {
            return show("exclamationmark.triangle", Self.text("无法保存", "Cannot save"), Self.text(
                "这个安装包没有共享存储，分享到 Agent Workspace 用不了。可以改装带小组件数据的安装包，或在应用里用回形针按钮选择文件。",
                "This install has no shared storage, so sharing to Agent Workspace cannot work. Install the build with widget data, or pick the file with the paperclip button in the app."))
        }
        var files: [String] = []
        var texts: [String] = []
        var failed = 0
        for (index, provider) in providers.enumerated() {
            let fallback = "shared-\(index + 1)"
            switch Self.kind(of: provider) {
            case .file(let type):
                if let name = await copy(provider, type: type, into: folder, fallback: fallback) { files.append(name) } else { failed += 1 }
            case .link:
                if let url = try? await provider.loadItem(forTypeIdentifier: UTType.url.identifier) as? URL {
                    texts.append(url.absoluteString)
                } else { failed += 1 }
            case .text:
                let item = try? await provider.loadItem(forTypeIdentifier: UTType.plainText.identifier)
                if let string = item as? String {
                    texts.append(string)
                } else if let data = item as? Data, let string = String(data: data, encoding: .utf8) {
                    texts.append(string)
                } else { failed += 1 }
            case .unknown:
                failed += 1
            }
        }
        // A web page often comes as its title and its link: each once, in order.
        var seen = Set<String>()
        let text = texts.map { $0.trimmingCharacters(in: .whitespacesAndNewlines) }
            .filter { !$0.isEmpty && seen.insert($0).inserted }
            .joined(separator: "\n")
        guard !files.isEmpty || !text.isEmpty,
              (try? ShareHandoff.finish(folder, files: files, text: text.isEmpty ? nil : String(text.prefix(Self.maxText)))) != nil
        else {
            ShareHandoff.remove(folder)
            return show("exclamationmark.triangle", Self.text("无法保存", "Cannot save"),
                        Self.text("没有可以保存的内容。", "There was nothing that could be saved."))
        }
        var message = files.isEmpty
            ? Self.text("打开 Agent Workspace 后，会放进输入框。", "Open Agent Workspace and it is in the message box.")
            : text.isEmpty
            ? Self.text("打开 Agent Workspace 后，在「附件收件箱」里选择要加入的对话。", "Open Agent Workspace and choose a conversation for it in the attachment inbox.")
            : Self.text("打开 Agent Workspace 后，文件在「附件收件箱」里，文字放进输入框。", "Open Agent Workspace: the files are in the attachment inbox and the text is in the message box.")
        if failed > 0 {
            message += Self.text("有 \(failed) 项无法读取。", " \(failed) item(s) could not be read.")
        }
        show("checkmark.circle", Self.text("已存入 Agent Workspace", "Saved to Agent Workspace"), message)
        try? await Task.sleep(nanoseconds: 2_500_000_000)
        close()
    }

    private enum Kind { case file(String), link, text, unknown }

    /// A file (photo, video, document) comes as its own type; a web page as a link; text as text.
    private static func kind(of provider: NSItemProvider) -> Kind {
        let types = provider.registeredTypeIdentifiers.compactMap(UTType.init)
        let isFile = types.contains { $0.conforms(to: .fileURL) }
        let content = types.first { !$0.conforms(to: .url) && ($0.conforms(to: .data) || $0.conforms(to: .package)) }
        let textOnly = content.map { $0.conforms(to: .plainText) } ?? false
        if let content, isFile || !textOnly { return .file(content.identifier) }
        if types.contains(where: { $0.conforms(to: .url) && !$0.conforms(to: .fileURL) }) { return .link }
        if types.contains(where: { $0.conforms(to: .plainText) }) { return .text }
        return .unknown
    }

    /// The file the other app lends, copied into the share's folder under a name of its own.
    private func copy(_ provider: NSItemProvider, type: String, into folder: URL, fallback: String) async -> String? {
        await withCheckedContinuation { continuation in
            _ = provider.loadFileRepresentation(forTypeIdentifier: type) { url, _ in
                guard let url else { return continuation.resume(returning: nil) }
                let ext = url.pathExtension.isEmpty ? (UTType(type)?.preferredFilenameExtension ?? "") : url.pathExtension
                let base = provider.suggestedName.flatMap { $0.isEmpty ? nil : $0 } ?? url.deletingPathExtension().lastPathComponent
                let full = ext.isEmpty || base.lowercased().hasSuffix(".\(ext.lowercased())") ? base : "\(base).\(ext)"
                var name = ShareHandoff.safeName(full, fallback: ext.isEmpty ? fallback : "\(fallback).\(ext)")
                var counter = 2
                while FileManager.default.fileExists(atPath: folder.appendingPathComponent(name).path) {
                    let stem = (name as NSString).deletingPathExtension, suffix = (name as NSString).pathExtension
                    name = suffix.isEmpty ? "\(stem)-\(counter)" : "\(stem)-\(counter).\(suffix)"
                    counter += 1
                }
                do {
                    try FileManager.default.copyItem(at: url, to: folder.appendingPathComponent(name))
                    continuation.resume(returning: name)
                } catch {
                    continuation.resume(returning: nil)
                }
            }
        }
    }

    private func show(_ symbolName: String, _ title: String, _ message: String) {
        spinner.stopAnimating()
        spinner.isHidden = true
        symbol.image = UIImage(systemName: symbolName)
        symbol.isHidden = false
        titleLabel.text = title
        messageLabel.text = message
        doneButton.isHidden = false
    }

    private var closed = false

    private func close() {
        guard !closed else { return }
        closed = true
        extensionContext?.completeRequest(returningItems: nil)
    }

    /// Chinese when the phone's first language is, else English.
    private static func text(_ chinese: String, _ english: String) -> String {
        (Locale.preferredLanguages.first ?? "").hasPrefix("zh") ? chinese : english
    }
}
