import UIKit
import WebKit

/// The agent's browser on the user's screen: opened from 设备与工具, or by the agent when a step is
/// the user's to do (`hand_over`: signing in, a verification code, checking out). It is the very
/// page the agent works with, so a sign-in done here is there for the agent's next step. Nothing
/// typed here goes into the conversation; the agent sees the page again once the sheet closes.
final class BrowserSheet: UIViewController, UITextFieldDelegate {
    /// What the sheet was closed with.
    enum Answer: String { case done, closed }

    let web: WKWebView
    private let reason: String?
    private let onClose: (Answer) -> Void
    private var answered = false
    private let address = UITextField()
    private let progress = UIProgressView(progressViewStyle: .bar)
    private lazy var backButton = button("chevron.backward", UiText.of("后退", "Back")) { $0.goBack() }
    private lazy var forwardButton = button("chevron.forward", UiText.of("前进", "Forward")) { $0.goForward() }
    private lazy var reloadButton = button("arrow.clockwise", UiText.of("重新载入", "Reload")) { $0.reload() }
    private var watched: [NSKeyValueObservation] = []
    /// A question of the page on screen; WebKit must get an answer even when the sheet closes first.
    private var unanswered: (() -> Void)?

    /// `reason` is the agent's own wording of what to do here; nil when the user opened the sheet.
    init(web: WKWebView, reason: String?, onClose: @escaping (Answer) -> Void) {
        self.web = web
        self.reason = reason
        self.onClose = onClose
        super.init(nibName: nil, bundle: nil)
    }

    @available(*, unavailable)
    required init?(coder: NSCoder) { fatalError("not used") }

    /// False when the presenter would not show it.
    func present(from presenter: UIViewController) -> Bool {
        let navigation = UINavigationController(rootViewController: self)
        // Full screen: a swipe down would end the agent's wait by accident.
        navigation.modalPresentationStyle = .fullScreen
        navigation.isToolbarHidden = false
        presenter.present(navigation, animated: true)
        return navigation.presentingViewController != nil
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        if reason == nil, web.url == nil { address.becomeFirstResponder() }
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .systemBackground
        setUpBars()

        let stack = UIStackView()
        stack.axis = .vertical
        stack.translatesAutoresizingMaskIntoConstraints = false
        if let reason {
            let label = UILabel()
            label.text = reason
            label.numberOfLines = 4
            label.font = .preferredFont(forTextStyle: .subheadline)
            label.adjustsFontForContentSizeCategory = true
            let banner = UIView()
            banner.backgroundColor = .secondarySystemBackground
            label.translatesAutoresizingMaskIntoConstraints = false
            banner.addSubview(label)
            NSLayoutConstraint.activate([
                label.leadingAnchor.constraint(equalTo: banner.layoutMarginsGuide.leadingAnchor),
                label.trailingAnchor.constraint(equalTo: banner.layoutMarginsGuide.trailingAnchor),
                label.topAnchor.constraint(equalTo: banner.topAnchor, constant: 10),
                label.bottomAnchor.constraint(equalTo: banner.bottomAnchor, constant: -10),
            ])
            stack.addArrangedSubview(banner)
        }
        stack.addArrangedSubview(progress)
        view.addSubview(stack)

        web.removeFromSuperview()
        web.translatesAutoresizingMaskIntoConstraints = false
        web.isUserInteractionEnabled = true
        web.allowsBackForwardNavigationGestures = true
        view.addSubview(web)
        NSLayoutConstraint.activate([
            stack.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            stack.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            stack.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
            web.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            web.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            web.topAnchor.constraint(equalTo: stack.bottomAnchor),
            web.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor),
        ])
        watched = [
            web.observe(\.url) { [weak self] _, _ in DispatchQueue.main.async { self?.refresh() } },
            web.observe(\.canGoBack) { [weak self] _, _ in DispatchQueue.main.async { self?.refresh() } },
            web.observe(\.canGoForward) { [weak self] _, _ in DispatchQueue.main.async { self?.refresh() } },
            web.observe(\.estimatedProgress) { [weak self] _, _ in DispatchQueue.main.async { self?.refresh() } },
        ]
        refresh()
    }

    private func setUpBars() {
        address.borderStyle = .roundedRect
        address.font = .preferredFont(forTextStyle: .callout)
        address.adjustsFontForContentSizeCategory = true
        address.placeholder = UiText.of("输入网址或搜索", "Address or search")
        address.keyboardType = .webSearch
        address.autocapitalizationType = .none
        address.autocorrectionType = .no
        address.clearButtonMode = .whileEditing
        address.returnKeyType = .go
        address.accessibilityLabel = UiText.of("网址", "Address")
        address.delegate = self
        address.frame = CGRect(x: 0, y: 0, width: 2000, height: 36)
        navigationItem.titleView = address
        navigationItem.rightBarButtonItem = UIBarButtonItem(title: UiText.of("完成", "Done"), style: .done, target: self, action: #selector(done))
        if reason != nil {
            navigationItem.leftBarButtonItem = UIBarButtonItem(title: UiText.of("不做了", "Skip"), primaryAction: UIAction { [weak self] _ in
                self?.finish(.closed)
            })
        }
        toolbarItems = [backButton, .flexibleSpace(), forwardButton, .flexibleSpace(), .flexibleSpace(), .flexibleSpace(), reloadButton]
    }

    @objc private func done() { finish(.done) }

    private func button(_ symbol: String, _ name: String, _ act: @escaping (WKWebView) -> Void) -> UIBarButtonItem {
        let item = UIBarButtonItem(image: UIImage(systemName: symbol), primaryAction: UIAction { [weak self] _ in
            if let web = self?.web { act(web) }
        })
        item.accessibilityLabel = name
        return item
    }

    private func refresh() {
        backButton.isEnabled = web.canGoBack
        forwardButton.isEnabled = web.canGoForward
        progress.progress = Float(web.estimatedProgress)
        progress.isHidden = web.estimatedProgress >= 1 || web.estimatedProgress <= 0
        if !address.isEditing { address.text = web.url?.host ?? "" }
    }

    // MARK: The address

    func textFieldDidBeginEditing(_ field: UITextField) {
        field.text = web.url?.absoluteString
        DispatchQueue.main.async { field.selectAll(nil) }
    }

    func textFieldDidEndEditing(_ field: UITextField) { refresh() }

    func textFieldShouldReturn(_ field: UITextField) -> Bool {
        let text = (field.text ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        field.resignFirstResponder()
        if let url = Self.destination(text), AgentBrowser.shared.allowed(url) { web.load(URLRequest(url: url)) }
        return true
    }

    /// An address as typed ("example.com", "https://…"), else a search for the words.
    static func destination(_ text: String) -> URL? {
        guard !text.isEmpty else { return nil }
        if text.contains("://") { return URL(string: text) }
        if !text.contains(" "), text.contains("."), !text.hasSuffix("."), let url = URL(string: "https://" + text), url.host != nil { return url }
        var search = URLComponents(string: "https://www.bing.com/search")
        search?.queryItems = [URLQueryItem(name: "q", value: text)]
        return search?.url
    }

    // MARK: Closing

    func finish(_ answer: Answer, animated: Bool = true, then: (() -> Void)? = nil) {
        guard !answered else { then?(); return }
        answered = true
        watched = []
        viewIfLoaded?.endEditing(true)
        unanswered?()
        unanswered = nil
        // The page goes back behind the app's screen before the sheet is gone: it never stands still.
        onClose(answer)
        // From the presenter, which also takes down a question of the page still open above the sheet.
        guard let presenter = navigationController?.presentingViewController else { then?(); return }
        presenter.dismiss(animated: animated, completion: then)
    }

    // MARK: The page's questions (alert, confirm, prompt)

    /// Puts it to the user; false when the sheet cannot show it now. `answer` is called exactly once.
    func ask(_ message: String, from host: String, input: String? = nil, cancel: Bool = true,
             answer: @escaping (_ accepted: Bool, _ text: String?) -> Void) -> Bool {
        guard !answered, viewIfLoaded?.window != nil, presentedViewController == nil, unanswered == nil else { return false }
        let alert = UIAlertController(title: host, message: String(message.prefix(2000)), preferredStyle: .alert)
        if let input { alert.addTextField { field in field.text = input } }
        let reply: (Bool, String?) -> Void = { [weak self] accepted, text in
            self?.unanswered = nil
            answer(accepted, text)
        }
        if cancel {
            alert.addAction(UIAlertAction(title: UiText.of("取消", "Cancel"), style: .cancel) { _ in reply(false, nil) })
        }
        alert.addAction(UIAlertAction(title: UiText.of("好", "OK"), style: .default) { [weak alert] _ in
            reply(true, alert?.textFields?.first?.text)
        })
        unanswered = { answer(false, nil) }
        present(alert, animated: true)
        return true
    }
}
