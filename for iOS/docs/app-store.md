# 上架 App Store

签名和上传都在 GitHub Actions 里完成（`.github/workflows/appstore.yml`），不需要 Mac。

## 一次性准备（账号主人自己做）

1. 加入 Apple Developer Program，记下团队 ID（Membership 页面的 Team ID）。
2. 在 App Store Connect 新建 App：
   - 套装 ID（Bundle ID）：`io.github.whitepepperlambsoup.agentworkspace`
   - 小组件：`io.github.whitepepperlambsoup.agentworkspace.widgets`
   - 分享扩展：`io.github.whitepepperlambsoup.agentworkspace.share`
   - 手表 App：`io.github.whitepepperlambsoup.agentworkspace.watchkitapp`
   - App Group：`group.io.github.whitepepperlambsoup.agentworkspace`
   新建 App 时套装 ID 只能从已登记的里选，所以先在 developer.apple.com → 证书、标识符和描述文件 → 标识符 里登记主程序的 ID（明确 App ID，不勾功能）。其余 ID 和 App Group 由自动签名第一次运行时登记。
3. App Store Connect → 用户和访问 → 集成 → App Store Connect API，新建一个**管理（Admin）**角色的密钥，下载 `.p8` 文件（只能下载一次），记下密钥 ID 和 Issuer ID。
4. 在 GitHub 仓库 Settings → Secrets and variables → Actions 里添加：

   | 名称 | 内容 |
   |---|---|
   | `ASC_KEY_ID` | 密钥 ID |
   | `ASC_ISSUER_ID` | Issuer ID |
   | `ASC_KEY_P8` | `.p8` 文件的全部文字 |
   | `APPLE_TEAM_ID` | 团队 ID |

## 每次发布

1. Actions → App Store → Run workflow，填版本号（如 `1.0.0`），勾选上传。
2. 几十分钟后构建出现在 App Store Connect 的 TestFlight 里，先装到自己手机上试。
3. 在 App Store Connect 填好这个版本的资料，提交审核。

## 商店资料

文字、App 隐私和年龄分级的答案、审核备注和截图都在 [store](../store/README.md) 里，照着填到 App Store Connect。审核备注里的测试密钥、联系人姓名、电话和邮箱只在 App Store Connect 里填写。

## 构建里已经处理的审核要求

- 发给云端模型前逐个服务征得同意（`App/Native/AiConsent.swift`、`ios_adapter/ai_consent.py`）
- 商店版只从 App Store 更新，不提 GitHub（`AWDistribution = appstore`）
- 隐私政策：关于与更新 → 隐私 里有链接，并列出同意过的 AI 服务，可以撤回
- 隐私清单：主程序和每个扩展都有 `PrivacyInfo.xcprivacy`
- 可重新下载的内容不进 iCloud 备份（`App/Support/BackupExclusion.swift`）
- Python 运行时里去掉了 `itms-services` 字样（`scripts/prepare_python.sh`），CI 会检查
- 程序内 设备与工具 → 运行自检 的"上架检查"一项会复查以上几点
