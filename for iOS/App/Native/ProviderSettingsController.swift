import UIKit

/// The full model settings (Android: WebUiActivity.showProviderSettings): provider, address, key,
/// model (from the provider's own list), reasoning effort and execution mode. Opened from the
/// page's provider button and the first-use screen's "more providers".
final class ProviderSettingsController: UIViewController, UITextFieldDelegate {
    static func present(from main: MainViewController) {
        let navigation = UINavigationController(rootViewController: ProviderSettingsController())
        navigation.modalPresentationStyle = .pageSheet
        main.topPresenter().present(navigation, animated: true)
    }

    private let current = ProviderSettings.load()
    private let presets = ProviderSettings.presets
    private var presetIndex = 0
    private var effortOptions: [String] = ["auto"]
    private var effort = "auto"
    private var autonomy = "workspace"
    private var models: [String] = []
    private var listTask: DispatchWorkItem?
    private var listGeneration = 0

    private let stack = UIStackView()
    private let providerButton = UIButton(type: .system)
    private let baseUrlField = UITextField()
    private let lanRow = UIStackView()
    private let lanSwitch = UISwitch()
    private let lanHint = UILabel()
    private let keyField = UITextField()
    private let removeKeyRow = UIStackView()
    private let removeKeySwitch = UISwitch()
    private let modelField = UITextField()
    private let modelPicker = UIButton(type: .system)
    private let modelStatus = UILabel()
    private let effortButton = UIButton(type: .system)
    private let autonomyButton = UIButton(type: .system)

    override func viewDidLoad() {
        super.viewDidLoad()
        title = UiText.of("模型设置", "Model settings")
        view.backgroundColor = .systemGroupedBackground
        navigationItem.leftBarButtonItem = UIBarButtonItem(systemItem: .cancel, primaryAction: UIAction { [weak self] _ in
            self?.dismiss(animated: true)
        })
        navigationItem.rightBarButtonItem = UIBarButtonItem(title: UiText.of("保存", "Save"), style: .done, target: self,
                                                            action: #selector(save))
        presetIndex = ProviderSettings.presetIndex(current.protocolName, current.baseUrl)
        effort = current.reasoningEffort
        autonomy = current.autonomy
        buildForm()
        baseUrlField.text = current.baseUrl
        modelField.text = current.model
        lanSwitch.isOn = current.allowLanHttp
        keyField.placeholder = (current.apiKey ?? "").isEmpty ? "API Key" : UiText.of("API Key（留空则保留）", "API key (leave blank to keep)")
        removeKeyRow.superview?.isHidden = (current.apiKey ?? "").isEmpty
        refreshProvider()
        refreshAllowLan()
        refreshEfforts()
        refreshAutonomy()
        showModels()
        // A list read more than a day ago is read again (models come and go).
        let listed = ProviderCatalog.cached(current.protocolName, current.baseUrl)
        if listed == nil || Date().timeIntervalSince1970 * 1000 - Double(listed?.fetchedAt ?? 0) > 24 * 3600 * 1000 {
            readModelList(userAsked: false)
        }
    }

    // MARK: Layout

    private func buildForm() {
        let scroll = UIScrollView()
        scroll.keyboardDismissMode = .interactive
        scroll.alwaysBounceVertical = true
        scroll.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(scroll)
        stack.axis = .vertical
        stack.spacing = 18
        stack.translatesAutoresizingMaskIntoConstraints = false
        scroll.addSubview(stack)
        NSLayoutConstraint.activate([
            scroll.topAnchor.constraint(equalTo: view.topAnchor),
            scroll.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            scroll.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            scroll.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            stack.topAnchor.constraint(equalTo: scroll.contentLayoutGuide.topAnchor, constant: 16),
            stack.bottomAnchor.constraint(equalTo: scroll.contentLayoutGuide.bottomAnchor, constant: -24),
            stack.leadingAnchor.constraint(equalTo: scroll.frameLayoutGuide.leadingAnchor, constant: 20),
            stack.trailingAnchor.constraint(equalTo: scroll.frameLayoutGuide.trailingAnchor, constant: -20),
        ])

        for button in [providerButton, effortButton, autonomyButton, modelPicker] {
            button.showsMenuAsPrimaryAction = true
            button.contentHorizontalAlignment = .leading
        }
        stack.addArrangedSubview(group(UiText.of("模型服务商", "Model provider"), [card(providerButton)]))

        configure(baseUrlField, placeholder: UiText.of("API 地址", "API address"))
        baseUrlField.keyboardType = .URL
        baseUrlField.addTarget(self, action: #selector(addressChanged), for: .editingChanged)
        lanRow.axis = .horizontal
        lanRow.spacing = 12
        let lanLabel = UILabel()
        lanLabel.text = UiText.of("允许局域网 HTTP", "Allow local network HTTP")
        lanLabel.font = .preferredFont(forTextStyle: .body)
        lanRow.addArrangedSubview(lanLabel)
        lanRow.addArrangedSubview(lanSwitch)
        lanSwitch.addTarget(self, action: #selector(lanChanged), for: .valueChanged)
        lanHint.text = UiText.of(
            "只对 192.168.x.x、10.x.x.x 这类内网地址生效，内容在局域网内不加密传输。电脑上的 Ollama 需要设置 OLLAMA_HOST=0.0.0.0 才能被手机访问。",
            "Only for private addresses such as 192.168.x.x or 10.x.x.x; traffic on your network is not encrypted. Ollama on a computer needs OLLAMA_HOST=0.0.0.0 to be reachable from the phone.")
        hintStyle(lanHint)
        stack.addArrangedSubview(group(UiText.of("API 地址", "API address"), [card(baseUrlField), card(lanRow), lanHint]))

        // The key comes before the model: the model list is read with it.
        configure(keyField, placeholder: "API Key")
        keyField.isSecureTextEntry = true
        keyField.textContentType = .password
        keyField.addTarget(self, action: #selector(keyChanged), for: .editingChanged)
        removeKeyRow.axis = .horizontal
        removeKeyRow.spacing = 12
        let removeLabel = UILabel()
        removeLabel.text = UiText.of("删除已有 API Key", "Delete saved API key")
        removeKeyRow.addArrangedSubview(removeLabel)
        removeKeyRow.addArrangedSubview(removeKeySwitch)
        stack.addArrangedSubview(group("API Key", [card(keyField), card(removeKeyRow)]))

        configure(modelField, placeholder: UiText.of("模型名称", "Model name"))
        modelField.addTarget(self, action: #selector(modelChanged), for: .editingChanged)
        modelPicker.setImage(UIImage(systemName: "chevron.up.chevron.down"), for: .normal)
        modelPicker.accessibilityLabel = UiText.of("选择模型", "Choose a model")
        modelPicker.setContentHuggingPriority(.required, for: .horizontal)
        let modelRow = UIStackView(arrangedSubviews: [modelField, modelPicker])
        modelRow.spacing = 8
        hintStyle(modelStatus)
        let fetch = UIButton(type: .system)
        fetch.setTitle(UiText.of("获取模型列表", "Get model list"), for: .normal)
        fetch.contentHorizontalAlignment = .leading
        fetch.addAction(UIAction { [weak self] _ in self?.readModelList(userAsked: true) }, for: .touchUpInside)
        stack.addArrangedSubview(group(UiText.of("模型", "Model"), [card(modelRow), modelStatus, fetch]))

        stack.addArrangedSubview(group(UiText.of("思考程度", "Reasoning effort"), [card(effortButton)]))
        stack.addArrangedSubview(group(UiText.of("执行模式", "Execution mode"), [card(autonomyButton)]))
    }

    private func configure(_ field: UITextField, placeholder: String) {
        field.placeholder = placeholder
        field.autocapitalizationType = .none
        field.autocorrectionType = .no
        field.spellCheckingType = .no
        field.clearButtonMode = .whileEditing
        field.returnKeyType = .done
        field.delegate = self
        field.font = .preferredFont(forTextStyle: .body)
        field.accessibilityLabel = placeholder
    }

    private func hintStyle(_ label: UILabel) {
        label.font = .preferredFont(forTextStyle: .footnote)
        label.textColor = .secondaryLabel
        label.numberOfLines = 0
    }

    private func card(_ content: UIView) -> UIView {
        let box = UIView()
        box.backgroundColor = .secondarySystemGroupedBackground
        box.layer.cornerRadius = 10
        content.translatesAutoresizingMaskIntoConstraints = false
        box.addSubview(content)
        NSLayoutConstraint.activate([
            content.topAnchor.constraint(equalTo: box.topAnchor, constant: 8),
            content.bottomAnchor.constraint(equalTo: box.bottomAnchor, constant: -8),
            content.leadingAnchor.constraint(equalTo: box.leadingAnchor, constant: 14),
            content.trailingAnchor.constraint(equalTo: box.trailingAnchor, constant: -14),
            box.heightAnchor.constraint(greaterThanOrEqualToConstant: 44),
        ])
        return box
    }

    private func group(_ title: String, _ views: [UIView]) -> UIStackView {
        let label = UILabel()
        label.text = title
        label.font = .preferredFont(forTextStyle: .subheadline)
        label.textColor = .secondaryLabel
        let group = UIStackView(arrangedSubviews: [label] + views)
        group.axis = .vertical
        group.spacing = 6
        return group
    }

    // MARK: State

    private var protocolName: String { presets[presetIndex].protocolName }
    private var baseUrl: String { (baseUrlField.text ?? "").trimmingCharacters(in: .whitespaces) }
    private var model: String { (modelField.text ?? "").trimmingCharacters(in: .whitespaces) }
    private var typedKey: String? {
        let key = (keyField.text ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        return key.isEmpty ? nil : key
    }

    private func refreshProvider() {
        providerButton.setTitle(presets[presetIndex].name, for: .normal)
        providerButton.menu = UIMenu(children: presets.enumerated().map { index, preset in
            UIAction(title: preset.name, state: index == presetIndex ? .on : .off) { [weak self] _ in self?.choosePreset(index) }
        })
    }

    private func choosePreset(_ index: Int) {
        let preset = presets[index]
        if index != presetIndex, let address = preset.baseUrl {
            baseUrlField.text = address
            modelField.text = preset.models.first ?? ""
        }
        presetIndex = index
        refreshProvider()
        refreshAllowLan()
        refreshEfforts()
        showModels()
        readModelListSoon()
    }

    /// Plain HTTP to a computer on the home or office network: shown for such an address only.
    private func refreshAllowLan() {
        let url = URL(string: baseUrl)
        let relevant = url?.scheme == "http" && ProviderSettings.isPrivateLanHost(url?.host)
        let show = relevant || lanSwitch.isOn
        lanRow.superview?.isHidden = !show
        lanHint.isHidden = !show
    }

    private func refreshEfforts() {
        effortOptions = ProviderSettings.reasoningEfforts(protocolName, baseUrl, model)
        if !effortOptions.contains(effort) { effort = "auto" }
        effortButton.setTitle(effortLabel(effort), for: .normal)
        effortButton.isEnabled = effortOptions.count > 1
        effortButton.menu = UIMenu(children: effortOptions.map { value in
            UIAction(title: effortLabel(value), state: value == effort ? .on : .off) { [weak self] _ in
                self?.effort = value
                self?.refreshEfforts()
            }
        })
    }

    private func effortLabel(_ value: String) -> String {
        switch value {
        case "auto": return UiText.of("自动", "Auto")
        case "none": return UiText.of("关闭", "Off")
        case "low": return UiText.of("低", "Low")
        case "medium": return UiText.of("中", "Medium")
        case "high": return UiText.of("高", "High")
        case "xhigh": return UiText.of("很高", "Very high")
        default: return UiText.of("最高", "Max")
        }
    }

    private func refreshAutonomy() {
        let labels = ["workspace": UiText.of("工作区", "Workspace"), "yolo": "YOLO", "full_access": UiText.of("完全访问", "Full access")]
        autonomyButton.setTitle(labels[autonomy] ?? autonomy, for: .normal)
        autonomyButton.menu = UIMenu(children: ProviderSettings.autonomies.map { value in
            UIAction(title: labels[value] ?? value, state: value == autonomy ? .on : .off) { [weak self] _ in
                self?.autonomy = value
                self?.refreshAutonomy()
            }
        })
    }

    private func showModels(listed: [String]? = nil, note: String? = nil) {
        let cached = ProviderCatalog.cached(protocolName, ProviderSettings.trimmed(baseUrl))
        models = listed ?? cached?.models.map(\.id) ?? presets[presetIndex].models
        modelPicker.isEnabled = !models.isEmpty
        modelPicker.menu = UIMenu(children: models.prefix(300).map { id in
            UIAction(title: id, state: id == model ? .on : .off) { [weak self] _ in
                self?.modelField.text = id
                self?.modelChanged()
            }
        })
        if let note {
            modelStatus.text = note
        } else if listed != nil || cached != nil {
            modelStatus.text = UiText.of("\(models.count) 个模型（来自服务商），点右侧按钮选择",
                                         "\(models.count) models from the provider; tap the button on the right to choose")
        } else {
            modelStatus.text = UiText.of("填好地址和 API Key 后会自动获取模型列表", "The model list is read once the address and API key are in")
        }
    }

    // MARK: Model list

    private func readModelListSoon() {
        listTask?.cancel()
        let task = DispatchWorkItem { [weak self] in self?.readModelList(userAsked: false) }
        listTask = task
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.9, execute: task)
    }

    private func readModelList(userAsked: Bool) {
        let protocolName = self.protocolName
        let base = ProviderSettings.trimmed(baseUrl)
        let key = typedKey
        let lanHttp = lanSwitch.isOn
        guard !base.isEmpty, !ProviderSettings.isEmbedded(base) else { return }
        if !userAsked, key == nil, protocolName != "ollama", (ProviderSettings.apiKeyFor(protocolName, base) ?? "").isEmpty { return }
        listGeneration += 1
        let generation = listGeneration
        modelStatus.text = UiText.of("正在获取模型列表…", "Reading the model list…")
        DispatchQueue.global(qos: .userInitiated).async {
            let result = Result { try ProviderCatalog.fetch(protocolName, base, apiKey: key, allowLanHttp: lanHttp) }
            DispatchQueue.main.async { [weak self] in
                guard let self, generation == self.listGeneration else { return }
                switch result {
                case .success(let listed):
                    let ids = listed.map(\.id)
                    self.showModels(listed: ids, note: UiText.of("已获取 \(ids.count) 个模型，点右侧按钮选择",
                                                                  "\(ids.count) models; tap the button on the right to choose"))
                case .failure(let error):
                    self.showModels(note: error.localizedDescription)
                }
            }
        }
    }

    // MARK: Events

    @objc private func addressChanged() {
        refreshAllowLan()
        refreshEfforts()
        readModelListSoon()
    }

    @objc private func keyChanged() { readModelListSoon() }

    @objc private func modelChanged() {
        refreshEfforts()
        showModels(listed: models.isEmpty ? nil : models, note: modelStatus.text)
    }

    @objc private func lanChanged() {
        refreshAllowLan()
        readModelListSoon()
    }

    func textFieldShouldReturn(_ textField: UITextField) -> Bool {
        textField.resignFirstResponder()
        return true
    }

    @objc private func save() {
        view.endEditing(true)
        let protocolName = self.protocolName
        let base = ProviderSettings.trimmed(baseUrl)
        let model = self.model
        let key = typedKey
        let deleteKey = removeKeySwitch.isOn && removeKeyRow.superview?.isHidden != true
        let effort = self.effort
        let autonomy = self.autonomy
        let lanHttp = lanSwitch.isOn
        navigationItem.rightBarButtonItem?.isEnabled = false
        listTask?.cancel()
        DispatchQueue.global(qos: .userInitiated).async {
            do {
                try ProviderChange.applyWithRestart {
                    try ProviderSettings.save(protocolName: protocolName, baseUrl: base, model: model, newApiKey: key,
                                              deleteApiKey: deleteKey, reasoningEffort: effort, autonomy: autonomy,
                                              allowLanHttp: lanHttp)
                }
                DispatchQueue.main.async { [weak self] in self?.dismiss(animated: true) }
            } catch {
                DispatchQueue.main.async { [weak self] in
                    guard let self else { return }
                    self.navigationItem.rightBarButtonItem?.isEnabled = true
                    let alert = UIAlertController(title: UiText.of("保存失败", "Save failed"), message: error.localizedDescription,
                                                  preferredStyle: .alert)
                    alert.addAction(UIAlertAction(title: UiText.of("好", "OK"), style: .default))
                    self.present(alert, animated: true)
                }
            }
        }
    }
}
