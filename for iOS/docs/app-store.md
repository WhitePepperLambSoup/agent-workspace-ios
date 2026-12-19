# 上架 App Store

签名和上传都在 GitHub Actions 里完成（`.github/workflows/appstore.yml`），不需要 Mac。

## 一次性准备（账号主人自己做）

1. 加入 Apple Developer Program，记下团队 ID（Membership 页面的 Team ID）。
2. 在 developer.apple.com → 证书、标识符和描述文件 → 标识符 里先登记 App Group 和 iCloud 容器，再登记四个 App ID（都选"明确"）：

   | 标识符 | 类型 | 功能 |
   |---|---|---|
   | `group.io.github.whitepepperlambsoup.agentworkspace` | App Group | |
   | `iCloud.io.github.whitepepperlambsoup.agentworkspace` | iCloud Containers | |
   | `io.github.whitepepperlambsoup.agentworkspace` | App ID（主程序） | App Groups，选上面的组；HealthKit；iCloud（点 Configure 选上面的 iCloud 容器）；Increased Memory Limit；Extended Virtual Address Space |
   | `io.github.whitepepperlambsoup.agentworkspace.widgets` | App ID（小组件） | App Groups，选上面的组 |
   | `io.github.whitepepperlambsoup.agentworkspace.share` | App ID（分享扩展） | App Groups，选上面的组 |
   | `io.github.whitepepperlambsoup.agentworkspace.watchkitapp` | App ID（手表 App） | 不勾 |

   然后在 App Store Connect 新建 App，套装 ID 选主程序的那个。

   主程序的 App ID 已经登记过的，只补 iCloud：先在 iCloud Containers 里登记容器，再打开主程序 App ID，勾上 iCloud，点 Configure 选这个容器，保存。iCloud 用来在用户的 iPhone 和 iPad 之间同步对话（文件，不用 CloudKit 数据库，所以不需要在 CloudKit 控制台里部署任何东西）。没有它，`appstore.yml` 在检查签名那一步会停下并说明原因。

   同样只需补一次的还有 Increased Memory Limit 和 Extended Virtual Address Space：在主程序 App ID 的功能列表里勾上这两项，保存。内存较大的 iPhone 和 iPad 靠它们才能加载 Qwen3.5 4B、9B 和 Gemma 4 E4B 这些较大的本地模型（`ios_adapter/larger_models.py`）。
3. App Store Connect → 用户和访问 → 集成 → App Store Connect API，新建一个**管理（Admin）**角色的密钥，下载 `.p8` 文件（只能下载一次），记下密钥 ID 和 Issuer ID。
4. 在 GitHub 仓库 Settings → Secrets and variables → Actions 里添加：

   | 名称 | 内容 |
   |---|---|
   | `ASC_KEY_ID` | 密钥 ID |
   | `ASC_ISSUER_ID` | Issuer ID |
   | `ASC_KEY_P8` | `.p8` 文件的全部文字 |
   | `APPLE_TEAM_ID` | 团队 ID |

不需要登记设备，也不需要自己建证书：归档时不签名，导出时由 Apple 的云端分发证书签名。

## 每次发布

1. Actions → App Store → Run workflow，填版本号（如 `1.0.0`），模式选 `upload`。`ipa` 只生成签好名的安装包，`archive` 只检查能否归档，不需要密钥。
2. 几十分钟后构建出现在 App Store Connect 的 TestFlight 里，先装到自己手机上试。
3. 在 App Store Connect 填好这个版本的资料，提交审核。

## 商店资料

文字、App 隐私和年龄分级的答案、审核备注和截图都在 [store](../store/README.md) 里，照着填到 App Store Connect。审核备注里的测试密钥、联系人姓名、电话和邮箱只在 App Store Connect 里填写。

## 构建里已经处理的审核要求

- 发给云端模型前逐个服务征得同意（`App/Native/AiConsent.swift`、`ios_adapter/ai_consent.py`）
- 读取健康数据默认关闭，打开时说明读取什么、发给谁；只读取（`App/Native/HealthReader.swift`）
- 商店版只从 App Store 更新，不提 GitHub（`AWDistribution = appstore`）
- 隐私政策：关于与更新 → 隐私 里有链接，并列出同意过的 AI 服务，可以撤回
- 隐私清单：主程序和每个扩展都有 `PrivacyInfo.xcprivacy`
- 可重新下载的内容不进 iCloud 备份（`App/Support/BackupExclusion.swift`）
- Python 运行时里去掉了 `itms-services` 字样（`scripts/prepare_python.sh`），CI 会检查
- 程序内 设备与工具 → 运行自检 的"上架检查"一项会复查以上几点
