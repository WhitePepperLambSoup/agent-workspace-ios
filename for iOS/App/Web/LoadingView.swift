import UIKit

/// The start-up screen shown until the page is ready, with the reason and a retry when it fails.
final class LoadingView: UIView {
    var onRetry: (() -> Void)?

    private let spinner = UIActivityIndicatorView(style: .medium)
    private let titleLabel = UILabel()
    private let messageLabel = UILabel()
    private let detailView = UITextView()
    private let retryButton = UIButton(type: .system)
    private let copyButton = UIButton(type: .system)

    override init(frame: CGRect) {
        super.init(frame: frame)
        backgroundColor = UIColor(named: "LaunchBackground") ?? .systemBackground

        titleLabel.text = "Agent Workspace"
        titleLabel.font = .systemFont(ofSize: 22, weight: .semibold)
        titleLabel.textAlignment = .center

        messageLabel.font = .preferredFont(forTextStyle: .subheadline)
        messageLabel.textColor = .secondaryLabel
        messageLabel.textAlignment = .center
        messageLabel.numberOfLines = 0

        detailView.isEditable = false
        detailView.font = .monospacedSystemFont(ofSize: 11, weight: .regular)
        detailView.textColor = .secondaryLabel
        detailView.backgroundColor = .secondarySystemBackground
        detailView.layer.cornerRadius = 10
        detailView.isHidden = true

        retryButton.setTitle(UiText.of("重试", "Try again"), for: .normal)
        retryButton.titleLabel?.font = .systemFont(ofSize: 17, weight: .semibold)
        retryButton.addTarget(self, action: #selector(retry), for: .touchUpInside)
        retryButton.isHidden = true

        copyButton.setTitle(UiText.of("复制错误信息", "Copy the error"), for: .normal)
        copyButton.addTarget(self, action: #selector(copyDetails), for: .touchUpInside)
        copyButton.isHidden = true

        // iOS 26 and later: the system's glass buttons.
        if #available(iOS 26.0, *) {
            var retryStyle = UIButton.Configuration.prominentGlass()
            retryStyle.title = UiText.of("重试", "Try again")
            retryButton.configuration = retryStyle
            var copyStyle = UIButton.Configuration.glass()
            copyStyle.title = UiText.of("复制错误信息", "Copy the error")
            copyButton.configuration = copyStyle
        }

        let buttons = UIStackView(arrangedSubviews: [copyButton, retryButton])
        buttons.axis = .horizontal
        buttons.spacing = 24

        let stack = UIStackView(arrangedSubviews: [titleLabel, spinner, messageLabel, detailView, buttons])
        stack.axis = .vertical
        stack.alignment = .center
        stack.spacing = 16
        stack.translatesAutoresizingMaskIntoConstraints = false
        addSubview(stack)
        NSLayoutConstraint.activate([
            stack.centerYAnchor.constraint(equalTo: safeAreaLayoutGuide.centerYAnchor),
            stack.leadingAnchor.constraint(equalTo: layoutMarginsGuide.leadingAnchor, constant: 8),
            stack.trailingAnchor.constraint(equalTo: layoutMarginsGuide.trailingAnchor, constant: -8),
            detailView.widthAnchor.constraint(equalTo: stack.widthAnchor),
            detailView.heightAnchor.constraint(lessThanOrEqualToConstant: 260),
            detailView.heightAnchor.constraint(greaterThanOrEqualToConstant: 120),
        ])
    }

    required init?(coder: NSCoder) { fatalError("not used") }

    func show(message: String, error: String?) {
        isHidden = false
        alpha = 1
        messageLabel.text = message
        let failed = error != nil
        failed ? spinner.stopAnimating() : spinner.startAnimating()
        spinner.isHidden = failed
        detailView.text = error
        detailView.isHidden = !failed
        retryButton.isHidden = !failed
        copyButton.isHidden = !failed
    }

    func hide() {
        guard !isHidden else { return }
        UIView.animate(withDuration: 0.25, animations: { self.alpha = 0 }) { _ in
            self.isHidden = true
            self.spinner.stopAnimating()
        }
    }

    @objc private func retry() { onRetry?() }

    @objc private func copyDetails() {
        UIPasteboard.general.string = detailView.text
    }
}

/// A short message near the bottom of the screen (Android's Toast).
enum ToastView {
    static func show(_ text: String, in view: UIView) {
        guard !text.isEmpty else { return }
        if #available(iOS 26.0, *) {
            showGlass(text, in: view)
            return
        }
        let label = PaddedLabel()
        label.text = text
        label.numberOfLines = 3
        label.textAlignment = .center
        label.font = .preferredFont(forTextStyle: .subheadline)
        label.textColor = .white
        label.backgroundColor = UIColor.black.withAlphaComponent(0.78)
        label.layer.cornerRadius = 14
        label.clipsToBounds = true
        label.alpha = 0
        label.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(label)
        NSLayoutConstraint.activate([
            label.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            label.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor, constant: -72),
            label.widthAnchor.constraint(lessThanOrEqualTo: view.widthAnchor, multiplier: 0.86),
        ])
        UIView.animate(withDuration: 0.2) { label.alpha = 1 }
        UIView.animate(withDuration: 0.3, delay: 2.2, options: []) { label.alpha = 0 } completion: { _ in label.removeFromSuperview() }
    }

    /// iOS 26 and later: a glass capsule that forms and dissolves as system glass does.
    @available(iOS 26.0, *)
    private static func showGlass(_ text: String, in view: UIView) {
        let glass = UIVisualEffectView(effect: nil)
        glass.layer.cornerRadius = 20
        glass.layer.cornerCurve = .continuous
        glass.clipsToBounds = true
        glass.translatesAutoresizingMaskIntoConstraints = false
        let label = PaddedLabel()
        label.text = text
        label.numberOfLines = 3
        label.textAlignment = .center
        label.font = .preferredFont(forTextStyle: .subheadline)
        label.textColor = .label
        label.alpha = 0
        label.translatesAutoresizingMaskIntoConstraints = false
        glass.contentView.addSubview(label)
        view.addSubview(glass)
        NSLayoutConstraint.activate([
            label.topAnchor.constraint(equalTo: glass.contentView.topAnchor),
            label.bottomAnchor.constraint(equalTo: glass.contentView.bottomAnchor),
            label.leadingAnchor.constraint(equalTo: glass.contentView.leadingAnchor),
            label.trailingAnchor.constraint(equalTo: glass.contentView.trailingAnchor),
            glass.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            glass.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor, constant: -72),
            glass.widthAnchor.constraint(lessThanOrEqualTo: view.widthAnchor, multiplier: 0.86),
        ])
        // Reduce Transparency: the system shows glass as a solid surface by itself.
        let effect = UIGlassEffect(style: .regular)
        UIView.animate(withDuration: 0.25) {
            glass.effect = effect
            label.alpha = 1
        }
        // A visual effect change animates only when it starts now, so the dissolve waits outside UIKit.
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.2) {
            UIView.animate(withDuration: 0.3) {
                glass.effect = nil
                label.alpha = 0
            } completion: { _ in glass.removeFromSuperview() }
        }
    }
}

private final class PaddedLabel: UILabel {
    private let insets = UIEdgeInsets(top: 10, left: 16, bottom: 10, right: 16)
    override func drawText(in rect: CGRect) { super.drawText(in: rect.inset(by: insets)) }
    override var intrinsicContentSize: CGSize {
        let size = super.intrinsicContentSize
        return CGSize(width: size.width + insets.left + insets.right, height: size.height + insets.top + insets.bottom)
    }
}
