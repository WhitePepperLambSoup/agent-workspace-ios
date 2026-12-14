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

## 商店资料清单

- 名称、副标题、描述、关键词、类别（效率）、价格（免费）
- 截图：6.9 英寸 iPhone、13 英寸 iPad（CI 的 `build-logs/smoke/layout/` 有 iPad 和 iPhone Duo 的截图可参考）
- 隐私政策网址、支持网址
- App 隐私：开发者不收集数据；对话内容只发给用户自己设置并同意过的模型服务（App 内会先询问）
- 年龄分级问卷
- 审核备注：说明需要模型服务的 API 密钥，附一个限额的测试密钥（审核结束后作废）；或说明可在 设置 → 模型服务 选择手机上的本地模型
- 出口合规：已在 Info.plist 声明只用标准加密（`ITSAppUsesNonExemptEncryption = NO`）
- 地区：不勾选中国大陆（生成式 AI 需要备案）

## 构建里已经处理的审核要求

- 发给云端模型前逐个服务征得同意（`App/Native/AiConsent.swift`、`ios_adapter/ai_consent.py`）
- 商店版只从 App Store 更新，不提 GitHub（`AWDistribution = appstore`）
- 隐私清单：主程序和每个扩展都有 `PrivacyInfo.xcprivacy`
- 可重新下载的内容不进 iCloud 备份（`App/Support/BackupExclusion.swift`）
- Python 运行时里去掉了 `itms-services` 字样（`scripts/prepare_python.sh`），CI 会检查
- 程序内 设备与工具 → 运行自检 的"上架检查"一项会复查以上几点
