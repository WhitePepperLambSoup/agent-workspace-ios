import AVFoundation
import Speech
import UIKit

/// What the page opens voice input with (77-voice.js openVoiceInput, mobile_voice.py): phrases the
/// recognizer should expect (names in the conversation and the workspace, the user's own words)
/// and how long a pause ends listening. Opened without options (a shortcut, the elder screen) it
/// listens as before: a short pause ends it, at most a minute.
struct VoiceOptions: Equatable {
    var hints: [String] = []
    var pause = "short"

    /// Silence after speech that ends listening; nil when only Done ends it.
    var endSilence: TimeInterval? { pause == "long" ? 4 : pause == "manual" ? nil : 1.8 }
    /// How long listening waits for the first word.
    var firstWordWait: TimeInterval { pause == "long" ? 12 : pause == "manual" ? 30 : 8 }
    var longest: TimeInterval { pause == "short" ? 60 : 300 }

    static func parse(_ json: String?) -> VoiceOptions {
        guard let json, !json.isEmpty, json.count <= 32_768, let data = json.data(using: .utf8),
              let value = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else { return VoiceOptions() }
        var options = VoiceOptions()
        if let hints = value["hints"] as? [Any] {
            for case let hint as String in hints.prefix(100) {
                let trimmed = hint.trimmingCharacters(in: .whitespacesAndNewlines)
                if !trimmed.isEmpty, trimmed.count <= 60, !options.hints.contains(trimmed) { options.hints.append(trimmed) }
            }
        }
        if let pause = value["pause"] as? String, ["short", "long", "manual"].contains(pause) { options.pause = pause }
        return options
    }

    /// Text from one recognition task after the text of the earlier ones.
    static func joined(_ earlier: String, _ next: String) -> String {
        guard !earlier.isEmpty else { return next }
        guard !next.isEmpty else { return earlier }
        let space = earlier.last.map { $0.isASCII && !$0.isWhitespace } == true && next.first?.isASCII == true
        return earlier + (space ? " " : "") + next
    }
}

/// The current recognition request, read by the microphone's tap on the audio thread while the
/// main thread replaces it when one recognition task ends and the next begins.
private final class RequestHolder: @unchecked Sendable {
    private let lock = NSLock()
    private var request: SFSpeechAudioBufferRecognitionRequest?

    var current: SFSpeechAudioBufferRecognitionRequest? {
        get { lock.lock(); defer { lock.unlock() }; return request }
        set { lock.lock(); request = newValue; lock.unlock() }
    }

    func append(_ buffer: AVAudioPCMBuffer) {
        lock.lock()
        let request = self.request
        lock.unlock()
        request?.append(buffer)
    }
}

/// The composer's voice input (Android: launchVoiceInput): a sheet that listens and shows what it
/// hears. The text goes to the composer as shared text; a voice conversation on the page sends it.
/// Closing without text tells the page (agent-voice-input, ended), which ends the conversation.
///
/// Recognition runs on the device when iOS has a model for the language, else through Apple's
/// service like the keyboard's dictation. The language is SpeechLanguage's; the sheet's language
/// button changes it and starts listening again. The page's phrases go to the recognizer as
/// contextual strings. For a long dictation, a recognition task that ends by itself (Apple's
/// service stops after about a minute) is followed by the next, until the pause or Done.
final class VoiceInputController: UIViewController {
    private weak var main: MainViewController?
    private var options = VoiceOptions()
    private let statusLabel = UILabel()
    private let textLabel = UILabel()
    private let languageButton = UIButton(type: .system)
    /// Each start of listening; answers from an earlier one are ignored.
    private var round = 0
    /// Each recognition task within one round of listening.
    private var taskNumber = 0
    private var tasksInRound = 0
    private var tapped = false
    private let audio = AVAudioEngine()
    private var recognizer: SFSpeechRecognizer?
    private let holder = RequestHolder()
    private var task: SFSpeechRecognitionTask?
    /// What earlier recognition tasks of this round heard.
    private var committed = ""
    private var heard = ""
    private var startedAt = Date()
    private var silence: Timer?
    private var limit: Timer?
    private var finished = false

    static func present(from main: MainViewController, options: VoiceOptions = VoiceOptions()) {
        guard !(main.topPresenter() is VoiceInputController) else { return }
        let controller = VoiceInputController()
        controller.main = main
        controller.options = options
        controller.modalPresentationStyle = .pageSheet
        if let sheet = controller.sheetPresentationController {
            let height: CGFloat = options.pause == "short" ? 300 : 400
            sheet.detents = [.custom { _ in height }]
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
        statusLabel.numberOfLines = 2
        statusLabel.text = UiText.of("正在准备…", "Getting ready…")
        textLabel.font = .preferredFont(forTextStyle: .title3)
        textLabel.numberOfLines = options.pause == "short" ? 4 : 8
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
        tasksInRound = 0
        committed = ""
        heard = ""
        guard let recognizer = SFSpeechRecognizer(locale: Locale(identifier: SpeechLanguage.current())), recognizer.isAvailable else {
            fail(UiText.of("现在不能语音识别，稍后再试", "Speech recognition is not available right now; try again later"))
            return
        }
        self.recognizer = recognizer
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.record, mode: .measurement, options: [.duckOthers])
            try session.setActive(true, options: .notifyOthersOnDeactivation)
            let input = audio.inputNode
            let holder = self.holder
            input.installTap(onBus: 0, bufferSize: 1024, format: input.outputFormat(forBus: 0)) { buffer, _ in
                holder.append(buffer)
            }
            tapped = true
            audio.prepare()
            try audio.start()
        } catch {
            fail(UiText.of("无法打开麦克风", "Could not open the microphone") + ": \(error.localizedDescription)")
            return
        }
        statusLabel.text = options.endSilence == nil
            ? UiText.of("请说话，说完点“完成”", "Speak, then tap Done")
            : UiText.of("请说话，说完会自动结束", "Speak; it stops when you pause")
        startedAt = Date()
        startTask()
        // Nothing said for a while closes it; a long dictation stops at its limit.
        silence = Timer.scheduledTimer(withTimeInterval: options.firstWordWait, repeats: false) { [weak self] _ in
            guard let self else { return }
            self.finish(sending: !self.heard.isEmpty)
        }
        limit = Timer.scheduledTimer(withTimeInterval: options.longest, repeats: false) { [weak self] _ in self?.finish(sending: true) }
    }

    /// One recognition task on the running microphone.
    private func startTask() {
        guard let recognizer else { return }
        taskNumber += 1
        tasksInRound += 1
        let round = self.round
        let number = taskNumber
        let request = SFSpeechAudioBufferRecognitionRequest()
        request.shouldReportPartialResults = true
        request.addsPunctuation = true
        request.contextualStrings = options.hints
        if recognizer.supportsOnDeviceRecognition { request.requiresOnDeviceRecognition = true }
        holder.current = request
        task = recognizer.recognitionTask(with: request) { [weak self] result, error in
            DispatchQueue.main.async {
                guard let self, !self.finished, self.round == round, self.taskNumber == number else { return }
                if let result {
                    self.heard = VoiceOptions.joined(self.committed, result.bestTranscription.formattedString)
                    self.textLabel.text = self.heard
                    if !result.bestTranscription.formattedString.isEmpty { self.restartSilenceTimer() }
                    if result.isFinal { self.taskEnded() }
                } else if error != nil {
                    self.taskEnded()
                }
            }
        }
    }

    /// A recognition task ended by itself: a long dictation goes on with the next one.
    private func taskEnded() {
        let goesOn = options.pause != "short" && tasksInRound < 30
            && Date().timeIntervalSince(startedAt) < options.longest - 2
        guard goesOn else {
            finish(sending: !heard.isEmpty)
            return
        }
        committed = heard
        holder.current?.endAudio()
        task?.cancel()
        startTask()
    }

    private func restartSilenceTimer() {
        silence?.invalidate()
        guard let end = options.endSilence else { return }
        silence = Timer.scheduledTimer(withTimeInterval: end, repeats: false) { [weak self] _ in self?.finish(sending: true) }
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
        holder.current?.endAudio()
        holder.current = nil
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
