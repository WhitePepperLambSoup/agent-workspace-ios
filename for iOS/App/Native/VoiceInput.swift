import AVFoundation
import Speech
import UIKit

/// The composer's voice input (Android: launchVoiceInput): a sheet that listens and shows what it
/// hears. The text goes to the composer as shared text; a voice conversation on the page sends it.
/// Closing without text tells the page (agent-voice-input, ended), which ends the conversation.
///
/// Recognition runs on the device when iOS has a model for the language, else through Apple's
/// service like the keyboard's dictation. The language is SpeechLanguage's; the sheet's language
/// button changes it and starts listening again.
final class VoiceInputController: UIViewController {
    private weak var main: MainViewController?
    private let statusLabel = UILabel()
    private let textLabel = UILabel()
    private let languageButton = UIButton(type: .system)
    /// Each start of listening; answers from an earlier one are ignored.
    private var round = 0
    private var tapped = false
    private let audio = AVAudioEngine()
    private var recognizer: SFSpeechRecognizer?
    private var request: SFSpeechAudioBufferRecognitionRequest?
    private var task: SFSpeechRecognitionTask?
    private var heard = ""
    private var silence: Timer?
    private var limit: Timer?
    private var finished = false

    static func present(from main: MainViewController) {
        guard !(main.topPresenter() is VoiceInputController) else { return }
        let controller = VoiceInputController()
        controller.main = main
        controller.modalPresentationStyle = .pageSheet
        if let sheet = controller.sheetPresentationController {
            sheet.detents = [.custom { _ in 300 }]
            sheet.prefersGrabberVisible = true
        }
        main.topPresenter().present(controller, animated: true)
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .systemBackground
        statusLabel.font = .preferredFont(forTextStyle: .subheadline)
        statusLabel.textColor = .secondaryLabel
        statusLabel.textAlignment = .center
        statusLabel.text = UiText.of("正在准备…", "Getting ready…")
        textLabel.font = .preferredFont(forTextStyle: .title3)
        textLabel.numberOfLines = 4
        textLabel.textAlignment = .center
        textLabel.lineBreakMode = .byTruncatingHead

        let cancel = UIButton(type: .system)
        cancel.setTitle(UiText.of("取消", "Cancel"), for: .normal)
        cancel.addTarget(self, action: #selector(cancelTapped), for: .touchUpInside)
        let done = UIButton(type: .system)
        done.setTitle(UiText.of("完成", "Done"), for: .normal)
        done.titleLabel?.font = .preferredFont(forTextStyle: .headline)
        done.addTarget(self, action: #selector(doneTapped), for: .touchUpInside)
        let buttons = UIStackView(arrangedSubviews: [cancel, done])
        buttons.distribution = .fillEqually

        languageButton.showsMenuAsPrimaryAction = true
        languageButton.setImage(UIImage(systemName: "globe"), for: .normal)
        languageButton.titleLabel?.font = .preferredFont(forTextStyle: .footnote)
        languageButton.accessibilityHint = UiText.of("选择识别的语言", "Chooses the language to recognize")
        // While the user picks, silence does not close the sheet.
        languageButton.addAction(UIAction { [weak self] _ in self?.silence?.invalidate() }, for: .menuActionTriggered)
        updateLanguageButton()

        let stack = UIStackView(arrangedSubviews: [languageButton, statusLabel, textLabel, buttons])
        stack.axis = .vertical
        stack.spacing = 18
        stack.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(stack)
        NSLayoutConstraint.activate([
            stack.leadingAnchor.constraint(equalTo: view.layoutMarginsGuide.leadingAnchor),
            stack.trailingAnchor.constraint(equalTo: view.layoutMarginsGuide.trailingAnchor),
            stack.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor, constant: 28),
            textLabel.heightAnchor.constraint(greaterThanOrEqualToConstant: 80),
        ])
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        authorize { [weak self] problem in
            guard let self else { return }
            if let problem { self.fail(problem) } else { self.listen() }
        }
    }

    override func viewDidDisappear(_ animated: Bool) {
        super.viewDidDisappear(animated)
        // Swiped down: the same as Cancel.
        finish(sending: false)
    }

    private func authorize(_ completion: @escaping (String?) -> Void) {
        AVAudioApplication.requestRecordPermission { allowed in
            guard allowed else {
                DispatchQueue.main.async {
                    completion(UiText.of("麦克风没有允许：在 iOS 设置 → Agent Workspace 里打开", "The microphone is off: turn it on in iOS Settings → Agent Workspace"))
                }
                return
            }
            SFSpeechRecognizer.requestAuthorization { status in
                DispatchQueue.main.async {
                    completion(status == .authorized ? nil
                        : UiText.of("语音识别没有允许：在 iOS 设置 → Agent Workspace 里打开", "Speech recognition is off: turn it on in iOS Settings → Agent Workspace"))
                }
            }
        }
    }

    private func updateLanguageButton() {
        let current = SpeechLanguage.current()
        languageButton.setTitle(" " + SpeechLanguage.displayName(current), for: .normal)
        let actions = SpeechLanguage.choices().map { identifier in
            UIAction(title: SpeechLanguage.displayName(identifier), state: identifier == current ? .on : .off) { [weak self] _ in
                self?.switchLanguage(to: identifier)
            }
        }
        languageButton.menu = UIMenu(title: UiText.of("识别的语言", "Language to recognize"), children: actions)
    }

    /// Kept for the next time; what was heard so far is dropped and listening starts again.
    private func switchLanguage(to identifier: String) {
        SpeechLanguage.chosen = identifier
        updateLanguageButton()
        guard !finished else { return }
        stopAudio()
        heard = ""
        textLabel.text = ""
        statusLabel.textColor = .secondaryLabel
        listen()
    }

    private func listen() {
        round += 1
        let round = self.round
        guard let recognizer = SFSpeechRecognizer(locale: Locale(identifier: SpeechLanguage.current())), recognizer.isAvailable else {
            fail(UiText.of("现在不能语音识别，稍后再试", "Speech recognition is not available right now; try again later"))
            return
        }
        self.recognizer = recognizer
        let request = SFSpeechAudioBufferRecognitionRequest()
        request.shouldReportPartialResults = true
        request.addsPunctuation = true
        if recognizer.supportsOnDeviceRecognition { request.requiresOnDeviceRecognition = true }
        self.request = request
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.record, mode: .measurement, options: [.duckOthers])
            try session.setActive(true, options: .notifyOthersOnDeactivation)
            let input = audio.inputNode
            input.installTap(onBus: 0, bufferSize: 1024, format: input.outputFormat(forBus: 0)) { [weak request] buffer, _ in
                request?.append(buffer)
            }
            tapped = true
            audio.prepare()
            try audio.start()
        } catch {
            fail(UiText.of("无法打开麦克风", "Could not open the microphone") + ": \(error.localizedDescription)")
            return
        }
        statusLabel.text = UiText.of("请说话，说完会自动结束", "Speak; it stops when you pause")
        task = recognizer.recognitionTask(with: request) { [weak self] result, error in
            DispatchQueue.main.async {
                guard let self, !self.finished, self.round == round else { return }
                if let result {
                    self.heard = result.bestTranscription.formattedString
                    self.textLabel.text = self.heard
                    self.restartSilenceTimer()
                    if result.isFinal { self.finish(sending: true) }
                } else if error != nil {
                    self.finish(sending: !self.heard.isEmpty)
                }
            }
        }
        // Nothing said in 8 s closes it; a long dictation stops at a minute.
        silence = Timer.scheduledTimer(withTimeInterval: 8, repeats: false) { [weak self] _ in self?.finish(sending: false) }
        limit = Timer.scheduledTimer(withTimeInterval: 60, repeats: false) { [weak self] _ in self?.finish(sending: true) }
    }

    private func restartSilenceTimer() {
        silence?.invalidate()
        silence = Timer.scheduledTimer(withTimeInterval: 1.8, repeats: false) { [weak self] _ in self?.finish(sending: true) }
    }

    private func fail(_ message: String) {
        statusLabel.text = message
        statusLabel.textColor = .systemRed
        stopAudio()
    }

    @objc private func cancelTapped() { finish(sending: false) }
    @objc private func doneTapped() { finish(sending: true) }

    private func stopAudio() {
        silence?.invalidate()
        limit?.invalidate()
        if audio.isRunning { audio.stop() }
        if tapped {
            audio.inputNode.removeTap(onBus: 0)
            tapped = false
        }
        request?.endAudio()
        task?.cancel()
        try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
    }

    private func finish(sending: Bool) {
        guard !finished else { return }
        finished = true
        stopAudio()
        let text = heard.trimmingCharacters(in: .whitespacesAndNewlines)
        let main = self.main
        if sending && !text.isEmpty {
            main?.deliverSharedText(text) { taken in
                if !taken { main?.dispatchPageEvent("agent-voice-input", detail: ["ended": true]) }
            }
        } else {
            main?.dispatchPageEvent("agent-voice-input", detail: ["ended": true])
        }
        if presentingViewController != nil { dismiss(animated: true) }
    }
}
