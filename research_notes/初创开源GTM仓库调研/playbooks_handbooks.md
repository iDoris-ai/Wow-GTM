# 初创 / 开源 GTM 的 "knowledge base / playbook" 型开源仓库调研

> 核验方式：所有 star、最后推送时间、license 均于 2026-11-10 通过 GitHub REST API（`gh api repos/<owner>/<repo>`）或 GitLab API 实时读取；正文引用均来自当日直接下载的 raw 文件。未能打开或未核验的内容一律放入 Gaps。
> 注意：GitHub API 的 `license` 字段只识别根目录 LICENSE 文件，若与 README 内声明不一致，下文两者都列出。

## 问题 1：有哪些仓库？哪 4-6 个最强且互不重复？

### Takeaway
真正"带阶段、带模板、可直接当 AI 框架原料"的仓库很少：最强的 6 个是 PostHog/posthog.com（PLG + 开源，含显式 5 级 PMF 关卡）、GitLab handbook（sales-led / open core，含 0-10 的 opportunity stage）、Gingiris/gingiris-opensource（开源发布 T-4 周到 T+7 的 SOP）、draftdev/startup-marketing-checklist（按时间排序的 119 项清单）、github/opensource.guide（社区主导的开源项目指南）、coreyhaines31/marketingskills（把 playbook 写成 AI skill 的形态）。其余大多是只有链接、没有阶段模型的 awesome-list，且多数已停更或归档。

### Cited Findings

**入选的 6 个仓库（核验数据，2026-11-10）**

| 仓库 | Stars | Forks | 最后 push | License（API） | 形态 |
|---|---|---|---|---|---|
| PostHog/posthog.com | 1,168 | 950 | 2026-11-10 | NOASSERTION（自定义双许可，见下） | 公司 handbook + founders 文章 |
| gitlab-com/content-sites/handbook（GitLab.com 上） | 156 | 772 | 2026-11-10 | API 返回 None；仓库 LICENSE 为 MIT，站点页脚为 CC BY-SA 4.0 | 公司 handbook |
| Gingiris/gingiris-opensource | 266 | 39 | 2026-05-07 | MIT | 开源发布 playbook + SKILL.md |
| draftdev/startup-marketing-checklist | 5,680 | 541 | 2021-11-08 | API 为 none；README 声明 MIT | 单文件 checklist |
| github/opensource.guide | 15,792 | 15,580 | 2026-11-05 | CC-BY-4.0 | 开源项目指南 |
| coreyhaines31/marketingskills | 59,454 | 8,681 | 2026-11-10 | MIT | 营销 playbook 写成 agent skills |

- 来源：[PostHog/posthog.com](https://github.com/PostHog/posthog.com)；[GitLab handbook 仓库](https://gitlab.com/gitlab-com/content-sites/handbook)；[Gingiris/gingiris-opensource](https://github.com/Gingiris/gingiris-opensource)；[draftdev/startup-marketing-checklist](https://github.com/draftdev/startup-marketing-checklist)；[github/opensource.guide](https://github.com/github/opensource.guide)；[coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)

**候选但未入选前 6 的仓库（均已打开核验存在）**

| 仓库 | Stars | 最后 push | License | 未入选原因 |
|---|---|---|---|---|
| [goabstract/Marketing-for-Engineers](https://github.com/goabstract/Marketing-for-Engineers) | 13,258 | 2020-10-27，**已 archived** | NOASSERTION，仓库内无 LICENSE 文件 | 纯链接合集，按主题而非阶段组织，停更 6 年 |
| [mezod/awesome-indie](https://github.com/mezod/awesome-indie) | 11,963 | 2024-06-12 | NOASSERTION | 链接合集 |
| [mmccaff/PlacesToPostYourStartup](https://github.com/mmccaff/PlacesToPostYourStartup) | 8,397 | 2026-08-29 | CC0-1.0 | 只是发布渠道清单（来自 Ask HN） |
| [trekhleb/promote-your-next-startup](https://github.com/trekhleb/promote-your-next-startup) | 2,248 | 2026-06-19 | Unlicense | 发布渠道清单 |
| [fmerian/awesome-product-hunt](https://github.com/fmerian/awesome-product-hunt) | 151 | 2026-11-09 | CC0-1.0 | Product Hunt 上的 devtool 案例清单 |
| [ronakganatra/awesome-developer-marketing](https://github.com/ronakganatra/awesome-developer-marketing) | 414 | 2026-10-06 | 无 license | developer marketing 链接合集（含 "Internal Handbooks" 一节） |
| [orbit-love/orbit-model](https://github.com/orbit-love/orbit-model) | 1,016 | 2026-03-07 | MIT | 社区增长框架，README 自述"不再积极开发"；作为 community-led 的补充很有价值 |
| [nayafia/lemonade-stand](https://github.com/nayafia/lemonade-stand) | 7,702 | 2025-08-06 | CC0-1.0 | 开源项目资金来源指南，只覆盖变现 |
| [PayDevs/awesome-oss-monetization](https://github.com/PayDevs/awesome-oss-monetization) | 934 | 2025-03-27 | CC0-1.0 | 开源变现方式清单 |
| [kdeldycke/awesome-billing](https://github.com/kdeldycke/awesome-billing) | 1,373 | 2026-11-09 | CC0-1.0 | 定价 / 计费知识，只覆盖 pricing |
| [heathermeeker/COSSPlaybook](https://github.com/heathermeeker/COSSPlaybook) | 18 | 2024-09-27 | CC BY-NC-SA 4.0（LICENSE 文件） | 20 步 COSS 创业清单，偏法律；**NC 条款限制商用** |
| [arturdeinis/startup-playbook-skill](https://github.com/arturdeinis/startup-playbook-skill) | 4 | 2026-07-18 | MIT | 10 阶段 + exit gate 的 YC CS183B 提炼；结构最接近目标形态，但几乎无人使用 |
| [marketinguys/awesome-gtm-engineering](https://github.com/marketinguys/awesome-gtm-engineering) | 179 | 2025-06-08 | MIT | GTM 工具清单 |
| [devrelcollective/awesome-devrel](https://github.com/devrelcollective/awesome-devrel) | 762 | 2025-05-09 | CC-BY-SA-4.0 | DevRel 链接合集 |
| [sourcegraph/handbook](https://github.com/sourcegraph/handbook) | 186 | 2024-07-02，**已 archived** | Apache-2.0 | 已归档 |
| [mattermost/mattermost-handbook](https://github.com/mattermost/mattermost-handbook) | 54 | 2026-11-03 | 无 license | 未深入阅读 |
| [calcom/handbook](https://github.com/calcom/handbook) | 29 | 2026-07-21 | 无 license | 未深入阅读 |

- GitHub 搜索 "open source go-to-market"、"startup playbook"、"commercial open source" 得到的其他结果都在 20 star 以下（如 leroyoakley777/GTM-Wiki 0 star、afsalali1238/gtm-os 0 star、NadavShanun-design/opengtm 5 star），说明"开源 GTM playbook"这一品类在 GitHub 上没有头部项目 — [GitHub 搜索](https://github.com/search?q=open+source+go-to-market&type=repositories&s=stars)
- 搜索 "launch checklist" 得到的高星结果全部是**网站上线**检查表（如 phanan/kupo 381 star），不是产品 GTM 发布清单 — [GitHub 搜索](https://github.com/search?q=launch+checklist&type=repositories&s=stars)

### Inferences
- 这一模式可分三代：(a) 2017-2020 的 awesome-list（Marketing-for-Engineers、awesome-indie），高星但停更；(b) 公司公开 handbook（PostHog、GitLab），持续更新但写的是"我们怎么做"，不是"你该怎么做"；(c) 2026 年出现的 skill 化 playbook（marketingskills 59k star、Gingiris、startup-playbook-skill）。star 的重心已明显移到第三代。
- 对"AI 引导的 GTM 框架"最有用的原料组合是：PostHog founders 文章提供阶段与关卡，GitLab 提供 sales-led 的阶段定义，Gingiris 提供开源发布的时间线与量化目标，draftdev 提供可勾选的任务库。

### Gaps
- `ycombinator/library` 在 GitHub 上返回 404，未找到 YC Library 的官方 GitHub 镜像；startup-playbook-skill 是第三方对 CS183B 的非官方提炼。
- Open Core Ventures handbook：尝试的 `opencoreventures/handbook`（GitHub）返回 404，未核验其实际托管位置与 license。
- 任务中提到的 "awesome-oss-gtm" 未找到同名仓库；flaviocopes 的 developer-marketing 仓库未找到。
- `LisaDziuba/Marketing-for-Engineers` 现在重定向到 `goabstract/Marketing-for-Engineers`。
- 未逐个阅读 mattermost、calcom handbook 的 GTM 章节。

---

## 问题 2：每个头部仓库的 star、更新、license 与显式阶段模型

### Takeaway
6 个仓库里只有 PostHog（5 级 PMF game）、GitLab（opportunity stage 0-10）、Gingiris（T-4 周至 T+7 天 7 阶段）和 draftdev（Pre-Launch / Post-Launch / Recurring / Optimizations）有显式顺序；opensource.guide 是主题式章节，marketingskills 的阶段模型藏在单个 `launch` skill 内（5 phase）。license 上最干净可复用的是 Gingiris、marketingskills（MIT）和 opensource.guide（CC-BY-4.0）；PostHog 的 `/contents/` 是类 MIT 许可，GitLab 内容是 CC BY-SA 4.0（有 share-alike 传染）。

### Cited Findings

#### 2.1 PostHog/posthog.com — PLG + 开源，founder 视角最强
- **基本信息**：1,168 stars，950 forks，创建于 2020-05-01，2026-11-10 当日仍有 push；仓库描述 "Official docs, website, and handbook for PostHog" — [仓库](https://github.com/PostHog/posthog.com)
- **License（代码 vs 内容）**：LICENSE 分两段。"For all content except the /contents/ folder" 明确写 "Please do not duplicate, copy, or use our website for commercial or non-commercial use"；"For content in the /contents/ folder" 则是 MIT 式的 "Permission is hereby granted, free of charge..."。即 handbook / founders / newsletter 文章可复用，网站设计不可 — [LICENSE](https://github.com/PostHog/posthog.com/blob/master/LICENSE)
- **维护者**：PostHog Inc.；关键 GTM 文章作者为 CEO James Hawkins（frontmatter `author: james-hawkins`）— [product-market-fit-game.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)
- **阶段模型（按顺序）**：《The Product-Market Fit Game》（2023-06-08）定义 5 级："1. Find a significant problem to work on 2. Validate the problem by talking to users 3. Get users to use your product 4. Keep users coming back 5. Onboard your first 5 reference customers"，并要求 "You need to complete all five levels to win... go through them sequentially" — [product-market-fit-game.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)
- **具体产物 / 模板**（均在 `contents/` 下，已在仓库树中核验存在）：
  - ICP：`handbook/who-we-build-for.md`，用 Description / Criteria / Why they matter / Examples 四行表格定义 ICP，并区分 ICP（团队）与 Persona（使用者），还有 "anti persona" — [who-we-build-for.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/who-we-build-for.md)
  - ICP 方法文章：`founders/creating-ideal-customer-profile.md`（2022-11-14），列出 ICP 决定的 7 类决策（公司描述、网站风格、定价模式、获客渠道、竞品定位、bug 与功能优先级、功能选择）— [creating-ideal-customer-profile.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/creating-ideal-customer-profile.md)
  - Positioning：`handbook/marketing/positioning/` 下每个产品一份（analytics、feature-flags、session-replay 等 11 个文件），另有 `how-we-position-and-sell/` — [positioning 目录](https://github.com/PostHog/posthog.com/tree/master/contents/handbook/marketing/positioning)
  - 发布：`handbook/marketing/product-announcements.md`，4 级发布分层（Tier 1 新产品 → Tier 4 minor changelog），Tier 1 配有 GitHub issue 模板 "Launch Plan"，并注明 "How we launch: rolling, not big bang" — [product-announcements.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/marketing/product-announcements.md)
  - 销售流程：`handbook/growth/sales/new-sales.md`，7 步（get a lead → qualify → first call → second call → product evaluation → security & legal review → commercial evaluation → closed won/lost），含 BANT — [new-sales.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/growth/sales/new-sales.md)
  - Product-led sales 与 lead scoring：`product-led-sales.md`、`lead-scoring.md`、`revops/icp-fit-score.md` — [sales 目录](https://github.com/PostHog/posthog.com/tree/master/contents/handbook/growth/sales)
  - 定价：`handbook/how-we-make-money.md`、`founders/pricing-lessons.md`、`founders/how-to-treat-your-pricing-like-a-product.md`、`handbook/growth/shipping-a-pricing-change.md` — [how-we-make-money.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/how-we-make-money.md)
  - 早期获客复盘：`founders/first-1000-users.md`（"Reaching 100 users in four weeks" → "Reaching 1,000 users in three months" → "Getting our first sales" → "Launching PostHog Cloud"）— [first-1000-users.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/first-1000-users.md)
  - founder-led sales：`founders/startup-sales-strategy.md`，按 5 个问题组织（Getting meetings / Running a sales meeting / Closing a deal / Pricing / Nailing customer success）— [startup-sales-strategy.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/startup-sales-strategy.md)
- **规模**：仓库树共 8,978 个路径；`contents/founders/` 与 `contents/newsletter/` 合计 132 个文件 — [仓库树](https://github.com/PostHog/posthog.com/tree/master/contents)
- **优势**：持续更新；内容许可宽松；同时覆盖 0→1（founders 文章）与规模化（handbook）；关卡有失败模式（每级有 "Failure modes" 小节）。
- **劣势**：handbook 部分描述的是一家已有 "Over 500,000 teams" 注册的公司的现状（[how-we-get-users.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/how-we-get-users.md)），不能直接套给 0 用户的创始人；内容散落在数百个文件里，没有单一的"阶段索引"；部分链接指向内部工具（Salesforce、Vitally、Clay）。

#### 2.2 GitLab handbook — sales-led / open core 的参考实现
- **基本信息**：GitLab.com 项目 `gitlab-com/content-sites/handbook`，156 stars，772 forks，last_activity 2026-11-10；描述 "The GitLab handbook, rendered with Hugo and GitLab pages... Everyone can contribute" — [仓库](https://gitlab.com/gitlab-com/content-sites/handbook)
- **License**：仓库 LICENSE 文件是 MIT（"Copyright (c) 2011-present GitLab B.V."）— [LICENSE](https://gitlab.com/gitlab-com/content-sites/handbook/-/blob/main/LICENSE)；渲染站点页脚链接到 creativecommons.org/licenses/by-sa/4.0 — [handbook.gitlab.com](https://handbook.gitlab.com/handbook/)
- **阶段模型**：Opportunity Stages 从 `0-Pending Acceptance` → `1-Discovery` → `2-Scoping` → `3-Technical Evaluation` → `4-Proposal` → `5-Negotiating` → `6-Awaiting Signature` →（closed won）→ `8-Closed Lost` / `9-Unqualified` / `10-Duplicate`，每个阶段有 "What to Complete in This Stage" 清单 — [Go to Market 页面源文件](https://gitlab.com/gitlab-com/content-sites/handbook/-/blob/main/content/handbook/sales/field-operations/gtm-resources/_index.md)；[渲染页](https://handbook.gitlab.com/handbook/sales/field-operations/gtm-resources/)
- **漏斗术语表**：同一页定义 MQL（"Marketo Qualified Lead - an inquiry that has been qualified through systematic means"）、Qualified Lead、SAO（"Sales Accepted Opportunity - an opportunity Sales agrees to pursue following an Initial Qualifying Meeting"）— [同上](https://handbook.gitlab.com/handbook/sales/field-operations/gtm-resources/)
- **具体产物**：
  - `marketing/` 目录含 account-based-marketing、campaigns、demand-generation、developer-relations、lifecycle-marketing、product-and-technical-marketing、sales-plays、`positioning-faq.md`、`prescriptive-buyer-journeys.md`、`use-cases.md`、`utm-strategy.md` — [marketing 目录](https://gitlab.com/gitlab-com/content-sites/handbook/-/tree/main/content/handbook/marketing)
  - `prescriptive-buyer-journeys.md` 含 Audience Identification、Positioning and messaging、Storyboarding、content gap analysis、content journey template 等小节 — [源文件](https://gitlab.com/gitlab-com/content-sites/handbook/-/blob/main/content/handbook/marketing/prescriptive-buyer-journeys.md)
  - `sales/` 目录含 `meddppicc.md`、`qualification-questions.md`、`prospecting.md`、`negotiate-to-close.md`、`territory-planning.md`、account-planning、playbook、sales-development — [sales 目录](https://gitlab.com/gitlab-com/content-sites/handbook/-/tree/main/content/handbook/sales)
  - Command of the Message 页面列出 4 个 Customer Value Drivers 和一张 Differentiators 表，可作为 value-based messaging 的示例 — [源文件](https://gitlab.com/gitlab-com/content-sites/handbook/-/blob/main/content/handbook/sales/command-of-the-message/_index.md)
- **优势**：对 sales-led 的阶段、交接点（MQL→SAO→SQO）、阶段不可回退规则定义最完整；持续更新。
- **劣势**：是上市公司的运营手册，面向数百人的 field 团队，对早期创始人过重；CC BY-SA 4.0 要求衍生内容同许可；部分内容已移入内部 handbook——Command of the Message 页面自述 "Due to IP constraints, we have migrated content from this page to GitLab's internal Handbook" — [源文件](https://gitlab.com/gitlab-com/content-sites/handbook/-/blob/main/content/handbook/sales/command-of-the-message/_index.md)；`handbook/company/pricing/` 在公开站点返回 404（2026-11-10 实测）— [URL](https://handbook.gitlab.com/handbook/company/pricing/)

#### 2.3 Gingiris/gingiris-opensource — 开源发布 SOP（community / KOL 驱动）
- **基本信息**：266 stars，39 forks，创建于 2026-03-05，最后 push 2026-05-07，MIT；作者自署 "Iris (生姜iris)"，README 标注 "Version: 5.0 (Final)"，中英日韩四语 — [README](https://github.com/Gingiris/gingiris-opensource/blob/main/README.md)
- **阶段模型（README "Overall Timeline"）**：Strategic Planning（T-4 周：定位、价值主张、商业模式）→ Asset Preparation（T-3 周：README、网站、PR 材料、文档）→ Channel Preparation（T-2 周：KOL 外联、Reddit 账号、群组）→ Team Assignment（T-1 周：预算、分工）→ Launch Sprint（T-3 天）→ Launch Day（T-0）→ Sustained Operations（T+1 至 T+7）— [README](https://github.com/Gingiris/gingiris-opensource/blob/main/README.md)
- **具体产物**：`references/en/preparation.md`（发布前 SOP）、`launch-day.md`（发布日清单）、`post-launch.md`（含每日 checklist 与数据监控表）、`kol-list.md`、`channels.md`、`templates.md`（文案模板）、`seo-geo-guide.md`，以及根目录 `SKILL.md`（可作为 agent skill 安装）— [references 目录](https://github.com/Gingiris/gingiris-opensource/tree/main/references)
- **核心理念原文**："Prepare your business model before open sourcing — otherwise you'll waste the traffic this action brings." — [README](https://github.com/Gingiris/gingiris-opensource/blob/main/README.md)
- **优势**：唯一一个专门针对"开源项目发布"且带时间线与数字目标的仓库；有中文原文；已是 skill 形态。
- **劣势**：README 大篇幅是作者的付费咨询广告（$150-$1,500 的报价表）；业绩（"30x PH #1"、"60k Stars"）均为作者自述，README 的 "Community Success Stories" 表目前是空的占位行；以 star 数为核心指标，部分战术（"WeChat Group Infiltration"、每天向 50-100 个群分发、准备 "Reddit accounts"）接近刷量，存在平台规则与声誉风险；不覆盖 ICP 验证、定价、销售 — [README](https://github.com/Gingiris/gingiris-opensource/blob/main/README.md)；[post-launch.md](https://github.com/Gingiris/gingiris-opensource/blob/main/references/en/post-launch.md)

#### 2.4 draftdev/startup-marketing-checklist — 按时间排序的任务清单
- **基本信息**：5,680 stars，541 forks，创建于 2017-07-29，最后 push 2021-11-08（停更 5 年）；README 声明 "This project is offered via the MIT License. Copyright 2021, Portable CTO LLC"，但没有独立 LICENSE 文件 — [README](https://github.com/draftdev/startup-marketing-checklist/blob/master/README.md)
- **阶段模型**：单文件 `marketing-checklist.md`，顶层为 Pre-Launch（Competitor Research、Customer Research、PR Preparations、Website Setup、Email Setup、Blog Setup、Social Media Setup）→ Post-Launch（Free Promotional Channels、Paid Promotional Channels）→ Recurring（Blogging、Email、Social Media、Public Relations、External Sites）→ Optimizations；共 119 个顶层 `- [ ]` 复选项 — [marketing-checklist.md](https://github.com/draftdev/startup-marketing-checklist/blob/master/marketing-checklist.md)
- **定位原文**："a comprehensive, chronologically ordered list of marketing tactics and ideas"；用法是 fork 后增删并勾选 — [README](https://github.com/draftdev/startup-marketing-checklist/blob/master/README.md)
- **优势**：结构最简单、机器可读（Markdown checkbox），天然适合转成任务库；MIT。
- **劣势**：没有任何阶段关卡或指标；内容停在 2021 年（工具链接可能失效）；偏 side project / 内容营销，不涉及定价、销售、开源社区。

#### 2.5 github/opensource.guide — community-led 开源项目指南
- **基本信息**：15,792 stars，15,580 forks，创建于 2016-06-15，最后 push 2026-11-05；"Content is released under CC-BY-4.0"；由 GitHub 创建并维护，初版作者 @nayafia、@bkeepers、@stephbwills、@mlinksva — [README](https://github.com/github/opensource.guide/blob/main/README.md)
- **结构（主题式，非严格阶段）**：`_articles/` 下有 starting-a-project、finding-users、building-community、best-practices、leadership-and-governance、getting-paid、metrics、legal、code-of-conduct 等，并有 20 多种语言目录（含 zh-hans、zh-hant）— [_articles 目录](https://github.com/github/opensource.guide/tree/main/_articles)
- **与 GTM 最相关的三章**：
  - finding-users：Figure out your message → Help people find and follow your project → Go where your project's audience is (online / offline) → Build a reputation → Keep at it — [finding-users.md](https://github.com/github/opensource.guide/blob/main/_articles/finding-users.md)
  - building-community：Setting your project up for success → Growing your community → Resolving conflicts — [building-community.md](https://github.com/github/opensource.guide/blob/main/_articles/building-community.md)
  - getting-paid：Funding your own time → Finding funding for your project（crowdfunding / sponsorships、revenue stream、grant）→ Building a case for financial support（Impact、Traction、Value to funder、Use of funds）— [getting-paid.md](https://github.com/github/opensource.guide/blob/main/_articles/getting-paid.md)
- **优势**：许可清晰、多语言、仍在维护、中立（README 称目标是 "aggregate community best practices, not what GitHub... thinks is best"）。
- **劣势**：面向开源维护者而非创业公司，不谈 ICP、定价、销售，也没有数字门槛。

#### 2.6 coreyhaines31/marketingskills — skill 化的营销 playbook（相邻形态）
- **基本信息**：59,454 stars，最后 push 2026-11-10，MIT；描述 "Marketing skills for Claude Code and AI agents. CRO, copywriting, SEO, analytics, and growth engineering" — [仓库](https://github.com/coreyhaines31/marketingskills)
- **规模**：`skills/` 下有 53 个 skill 目录（如 launch、pricing、product-marketing、customer-research、cold-email、community-marketing、referrals、sales-enablement、marketing-plan、revops）— [skills 目录](https://github.com/coreyhaines31/marketingskills/tree/main/skills)
- **阶段模型**：`skills/launch/SKILL.md` 的小节依次为 The ORB Framework（Owned / Rented / Borrowed Channels）→ "Readiness Gate: Are You Ready to Launch?" → Five-Phase Launch Approach（Internal → Alpha → Beta → Early Access → Full Launch）→ Product Hunt Launch Strategy → Post-Launch Product Marketing → Launch Checklist（Pre-Launch / Launch Day / Post-Launch）— [launch/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/main/skills/launch/SKILL.md)
- **优势**：使用量最大；已经是 AI 可执行格式；有共享的 product-marketing context 文件机制（README "Migrate the product marketing context file" 一节）— [README](https://github.com/coreyhaines31/marketingskills/blob/main/README.md)
- **劣势**：是一组并列的战术 skill，没有跨 skill 的"公司处于哪个阶段"的总体模型；偏 SaaS 营销，不专门处理开源。

#### 补充：两个结构上值得借鉴的小仓库
- **arturdeinis/startup-playbook-skill**（4 stars，MIT，2026-07-18）：`SKILL.md` 用一张表给出 10 个阶段，每阶段一列 "Exit gate → advance when…"，并规定 "If the gate isn't met, the work is to meet it, not to move on"；自述为对 YC CS183B 的非官方提炼 — [SKILL.md](https://github.com/arturdeinis/startup-playbook-skill/blob/main/SKILL.md)；[README](https://github.com/arturdeinis/startup-playbook-skill/blob/main/README.md)
- **orbit-love/orbit-model**（1,016 stars，MIT）：把社区成员分为 4 个 Orbit Level（Orbit 1 为最核心，Orbit 4 "Exploring" 为新来者与旁观者），并有 love / reach / gravity 的度量页面以及 `impact/community-led-growth.mdx` 与 sales / marketing flywheel 页面；README 称 "The project is no longer under active development" — [orbit-levels.mdx](https://github.com/orbit-love/orbit-model/blob/main/pages/love/orbit-levels.mdx)；[README](https://github.com/orbit-love/orbit-model/blob/main/README.md)

### Inferences
- "阶段 + exit gate + 每阶段参考文件"这一结构（startup-playbook-skill、Gingiris、marketingskills 的 launch skill 都在用）已是 skill 化 playbook 的事实格式，新框架沿用它可直接兼容现有 agent 生态。
- 高 star 不等于可用：Marketing-for-Engineers（13k）与 draftdev（5.7k）都已多年不更新；而结构最好的 startup-playbook-skill 只有 4 star。选原料时应按"结构质量 + 许可"而不是 star 排序。
- 许可上需要分三类处理：可自由改编（MIT / CC0 / CC-BY：PostHog `/contents/`、Gingiris、marketingskills、opensource.guide、draftdev）；需同许可（CC BY-SA：GitLab）；不可商用（CC BY-NC-SA：COSSPlaybook）。

### Gaps
- 未取 marketingskills 的贡献者数；未读其 `pricing`、`customer-research` 等 skill 的正文。
- PostHog 的 LICENSE 文本版权年份写的是 "2020-2025"，API 识别为 NOASSERTION；它并非标准 SPDX 许可，正式复用前建议让法务确认。
- GitLab 站点页脚的 CC BY-SA 4.0 是从首页 HTML 中的链接读到的，未找到仓库内明确写"handbook 内容采用 CC BY-SA 4.0"的文件；仓库 LICENSE 本身只写 MIT。两者的适用边界未完全厘清。
- draftdev 仓库没有 LICENSE 文件，MIT 仅在 README 中声明。
- 未统计各仓库的贡献者人数与近一年 commit 数。

---

## 问题 3：这些仓库给出了哪些显式的阶段关卡 / 指标门槛？

### Takeaway
带数字的硬门槛几乎全部来自 PostHog（5 个付全价的 reference customer、约 $1M ARR 前由创始人自己卖、$20k/年以上才进入销售流程）和 Gingiris（发布日 500+ star、首周 1,000+、每天 ≥100）；GitLab 给的是流程性关卡（阶段不可回退、SAO 的定义），其余仓库基本没有任何门槛。

### Cited Findings

**PostHog — PMF 与销售关卡**
- 问题验证阶段的时间上限："Try to move to level 3 as quickly as possible. Tim and I typically spent one week per idea in level 2. If you spend two weeks at level 2, it may be time to pivot back to level 1." — [product-market-fit-game.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)
- 验证期的活动量目标："I got 2 meetings a day, 5 days a week while doing any other random tasks" — [同上](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)
- 进入 Level 3 的条件："You should start level 3 as soon as you have something for users to use." — [同上](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)
- 留存关卡（定性）："Figure out what your expected frequency is for usage, and check if that's roughly how often users are using your product"；并警告不要靠提醒邮件或 push 拉回用户 — [同上](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)
- 通关条件："a customer that pays full list price, is using the product as you expect, and would happily recommend you to others. If you manage this five times – congratulations, you've completed the product-market fit game." — [同上](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)
- 可重复性检验与回退规则："you can't sell a different product to every customer and call that product market fit! Can you repeat one of the sales you made four more times? Then you've completed this level. If not, go back a level." — [同上](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)
- founder-led sales 的持续时间："Repeat your formula to around $1M in ARR, by yourself. I'd advocate for a minimum of $500K if you are confident at sales and everything is feeling easy and repeatable, more than $1M if you are still feeling things are different every time you sell" — [同上](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)
- 无法通关即 pivot："You might find you cannot complete a level. This is a sign you need to pivot your entire company." — [同上](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)
- 定价档位与成交难度（founder 销售文章）："Up to $5k per year – Below the amount anyone cares about；$5k-$10k per year – Something one person can buy；$10k-$30k per year – Something two or three people can buy；$30K-$100K+ per year – Quite hard to move forward；$500K+ per year – Very hard to move forward" — [startup-sales-strategy.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/startup-sales-strategy.md)
- self-serve 与 sales 的分界："We look after customers who are paying or could pay $20k+/yr"；企业单的一条判定为 "The deal is larger than $250k/year" — [sales/overview.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/growth/sales/overview.md)
- 低于门槛的处理："If you realize that they will be too small (<$20k) to go through our sales-led process... you should route to self-serve" — [new-sales.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/growth/sales/new-sales.md)
- Product-led lead 的触发规则示例："Customers with MRR between $500-1,667, employee count > 50, user count > 7, based in ICP country, and has been paying for at least 3 months"；"First signup from a company with 500+ employees who have ingested at least 1 event and invited at least 1 person"；"Customers with MRR >$1K and >50% forecasted spend increase this month" — [lead-scoring.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/growth/sales/lead-scoring.md)
- 获客效率自述："the total spend we have on marketing and sales per customer we acquire pays itself off within 3 months of them signing up for a paid plan" — [how-we-get-users.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/how-we-get-users.md)
- 早期里程碑（复盘，非处方）：章节标题 "Reaching 100 users in four weeks"、"Reaching 1,000 users in three months"；并说明当时选择 "Not to monetize at launch"，同时注明 "This worked for us, but it isn't universally good advice... Had we been building into a new market with less validation from competitors, a worse fundraising environment, or bootstrapping, then monetizing sooner would have been important." — [first-1000-users.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/first-1000-users.md)
- 首批销售的做法："It was easier to get sales from totally new users via our pricing page than from the existing community" — [first-1000-users.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/first-1000-users.md)

**Gingiris — 开源发布的量化目标**
- 目标表：Launch Day Stars 500+；First Week Stars 1,000+；Daily New Stars (Week 1) 100+；KOL Quotes 100-150（5 天）；Reddit Posts 每天 3-5 个 subreddit；Community Shares 每天 50-100 个群 — [README](https://github.com/Gingiris/gingiris-opensource/blob/main/README.md)
- 发布后的纠偏规则："Daily new Stars ≥ 100. If not met, immediately review and add channel traffic." — [post-launch.md](https://github.com/Gingiris/gingiris-opensource/blob/main/references/en/post-launch.md)
- 渠道预期：Hackathon Sponsors (India) "200-500 stars/event"；University Tech Communities "50-150 stars/community"；YouTube Ads 预算 $100，投放印度、印尼 — [README](https://github.com/Gingiris/gingiris-opensource/blob/main/README.md)；[post-launch.md](https://github.com/Gingiris/gingiris-opensource/blob/main/references/en/post-launch.md)
- 前置条件（定性关卡）："Prepare your business model before open sourcing" — [README](https://github.com/Gingiris/gingiris-opensource/blob/main/README.md)

**GitLab — 流程性关卡**
- SAO 的判定："An Opportunity is deemed a Sales Accepted Opportunity (SAO) when the Opportunity is moved from Stage `0-Pending Acceptance` to `1-Discovery`" — [gtm-resources](https://handbook.gitlab.com/handbook/sales/field-operations/gtm-resources/)
- SQO 的判定："Should the opportunity progress from `1-Discovery` to the next stage... it will be considered a `Sales Qualified Opportunity`" — [同上](https://handbook.gitlab.com/handbook/sales/field-operations/gtm-resources/)
- 不可回退："once you qualify an opportunity via our standard qualification process, you cannot revert an opportunity back to the following stages: `0-Pending Acceptance`, or `9-Unqualified`" — [同上](https://handbook.gitlab.com/handbook/sales/field-operations/gtm-resources/)
- 线索路由门槛："Routing through Lean Data when a record has no less than 30 points, this means that they have engaged with at least one piece of content or visited a high value page" — [同上](https://handbook.gitlab.com/handbook/sales/field-operations/gtm-resources/)
- 丢单通知门槛：new business 中 Large / PubSec 账户或 "Net ARR is equal or greater than $12,000" 的丢单会通知 #lost-deals 频道 — [同上](https://handbook.gitlab.com/handbook/sales/field-operations/gtm-resources/)

**startup-playbook-skill — 每阶段 exit gate（定性为主）**
- Stage 5（Launch & first users）："First users recruited by hand; some are 'champions' who tell others"；Stage 6（PMF & growth）："A cohort retention curve that flattens above zero; a north-star metric; a working channel"；Stage 7："Traction that lets you raise from strength; repeatable early sales" — [SKILL.md](https://github.com/arturdeinis/startup-playbook-skill/blob/main/SKILL.md)
- 总则："Before product/market fit, only two things matter: build the product and talk to users." — [README](https://github.com/arturdeinis/startup-playbook-skill/blob/main/README.md)

**没有门槛的仓库**
- draftdev checklist 只有任务项，没有"做到什么程度进入下一段"的说明 — [marketing-checklist.md](https://github.com/draftdev/startup-marketing-checklist/blob/master/marketing-checklist.md)
- opensource.guide 的 finding-users / building-community / getting-paid 章节标题中没有数字门槛 — [_articles](https://github.com/github/opensource.guide/tree/main/_articles)

### Inferences
- 现有仓库里的门槛分三种类型，新框架应分别建模：(1) 结果型（5 个 reference customer、$1M ARR）；(2) 时间盒型（Level 2 一周、最多两周）；(3) 活动量型（每天 2 个会、每天 100 star）。Gingiris 只有第 3 种，容易把"努力程度"误当"验证结果"。
- PostHog 的关卡带"回退规则"（go back a level / pivot），这是其他仓库都没有的，对 AI 引导流程很关键：框架不仅要判断"能否前进"，还要判断"是否该后退"。
- 开源项目特有的门槛（多少 star / 多少活跃部署后才开始变现）在所有核验过的仓库里都没有明确数字；PostHog 只给了"发布时不变现"的个案及其适用条件。
- $20k/年 这条 self-serve 与 sales-assist 的分界是 PostHog 自己的数字，不应当作通用门槛，但"设一个明确的 ACV 分界线来决定是否投入人力销售"这一做法可直接复用。

### Gaps
- 未找到任何仓库给出"star → 活跃用户 → 付费客户"的转化基准。
- GitLab 的 SMB / Mid-Market / Large 分段所对应的员工数阈值未在已下载的页面中读到（该页只说明分段基于 `Max Family Employees`），未核验具体数字。
- GitLab MQL 的评分细则在 marketing operations 子页，未阅读。
- marketingskills `launch` skill 中 "Readiness Gate" 的具体条目未阅读正文，只核验了小节标题。
- Gingiris 的目标数字是作者基于自身项目的经验值，没有独立来源佐证其可复制性。

---

## 问题 4：不同模式（PLG / community-led / sales-led / founder-led sales）的 GTM 差异，各由哪个仓库代表？

### Takeaway
PLG 与 founder-led sales 的最佳代表都是 PostHog（前者在 handbook，后者在 founders 文章）；sales-led 是 GitLab handbook；community / 开源主导是 Gingiris（发布冲刺）+ opensource.guide（长期社区）+ orbit-model（度量）。没有一个仓库在同一套框架里横向比较这四种模式并给出选择标准。

### Cited Findings

**PLG / inbound-led — PostHog handbook**
- 自我定位："We're primarily inbound-led — most customers buy without talking to sales"；"Word of mouth growth by not spending too much outside of the product"；定价 "Transparent, self serve" — [creating-ideal-customer-profile.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/creating-ideal-customer-profile.md)
- 网站即销售："When we were just a couple of people, we realized that our website is our sales team" — [how-we-get-users.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/how-we-get-users.md)
- 拒绝冷外联的理由："I cannot think of any harder group than developers to convince, via a cold-call or email, to buy software. We should focus on inbound." — [how-we-make-money.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/how-we-make-money.md)
- 定价配合 PLG："Before a user has decided to buy the product, we should let them try it for free"；按产品且按用量计费 — [how-we-make-money.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/how-we-make-money.md)
- PLG 之上叠加销售（product-led sales）："A large proportion of our paying customer base sign up to a paid plan without ever talking to the Sales team"；若认为客户 "have potential to end up paying more than $20k a year" 才主动联系 — [product-led-sales.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/growth/sales/product-led-sales.md)
- 对转向 sales-led 的警告：受访的成功创始人 "The one regret they all had in common was letting go of their growth engine (people recommending their product to each other) and getting focused on sales" — [how-we-get-users.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/how-we-get-users.md)
- 模式对比文章：`founders/product-led-growth.md` 的小节把 Marketing-led Growth、Sales-led Growth 与 product-led 并列，并有 "One Size Doesn't Fit All"（Funding、Open Source Software、Breadth of Experience）一节 — [product-led-growth.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-led-growth.md)

**Founder-led sales — PostHog founders 文章**
- 创始人亲自卖到约 $1M ARR（见问题 3 引文）— [product-market-fit-game.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)
- 需要 "A simple, repeatable sales motion" 与 "Risk-free pricing"，资格判定用 BANT："The simplest method is BANT (Budget, Authority, Need, Timeline)" — [同上](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)
- 响应速度："You should aim to respond within 30 seconds if someone messages you back" — [同上](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)
- 首批销售手法：在 pricing 页列出付费功能并嵌入创始人日历，"gradually making this self-serve over time" — [first-1000-users.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/first-1000-users.md)

**Sales-led / enterprise（open core）— GitLab handbook**
- 以 Salesforce opportunity stage 为主轴（0-10），每阶段有必填项，如 `1-Discovery` 要求 "Begin filling out MEDDPPICC"、"Send Plan Letter/Recap Email to Attendees"、"Scheduled Scoping Call" — [gtm-resources](https://handbook.gitlab.com/handbook/sales/field-operations/gtm-resources/)
- 销售方法论为 value-based messaging："GitLab has adopted and operationalized Force Management's Command of the Message value-based sales messaging methodology" — [command-of-the-message](https://gitlab.com/gitlab-com/content-sites/handbook/-/blob/main/content/handbook/sales/command-of-the-message/_index.md)
- 分工结构：BDR / SDR 负责把 lead 资格化并转成 opportunity，再交给 Sales Representative（"Qualified Lead" 定义）；按 segment、region、territory 路由 — [gtm-resources](https://handbook.gitlab.com/handbook/sales/field-operations/gtm-resources/)
- 开源作为差异化卖点而非获客机制：Differentiators 表中有 "Open Source; Everyone Can Contribute" 一行 — [command-of-the-message](https://gitlab.com/gitlab-com/content-sites/handbook/-/blob/main/content/handbook/sales/command-of-the-message/_index.md)

**Community-led / open-source-led — Gingiris、opensource.guide、orbit-model**
- Gingiris 的开源漏斗表述："ask developers to contribute influence (love), and ask B2B customers to contribute money"；开源发布 "can convert into hundreds or thousands of stars and bring many SMB leads" — [README](https://github.com/Gingiris/gingiris-opensource/blob/main/README.md)
- Gingiris 的渠道组合：学生开发者网络、领域 KOL、熟人网络、相邻 startup 社区（Discord、LinkedIn、Indie Hacker / Twitter），并观察到 "Day 1: crickets → Day 2: first reshares → Day 3: compound effect" — [README](https://github.com/Gingiris/gingiris-opensource/blob/main/README.md)
- Gingiris 的贡献者转化 4 步：Lower barriers（`Help Wanted` 标签）→ Screen talent → Deepen collaboration → Incentive system — [post-launch.md](https://github.com/Gingiris/gingiris-opensource/blob/main/references/en/post-launch.md)
- opensource.guide 的路径是"先讲清信息、再去受众所在处、建立声誉"，社区章节强调 "Make people feel welcome"、"Document everything"、"Be responsive"、"Share ownership of your project" — [finding-users.md](https://github.com/github/opensource.guide/blob/main/_articles/finding-users.md)；[building-community.md](https://github.com/github/opensource.guide/blob/main/_articles/building-community.md)
- orbit-model 用 Orbit Level 分层运营成员："Orbit levels help us build targeted community programs that meet members where they are, while creating clear pathways for those who wish to move up and in"；并提醒各层比例失衡会导致增长回撤（"If the ratio is out of balance... gravity will decrease and any growth is likely to retract"）— [orbit-levels.mdx](https://github.com/orbit-love/orbit-model/blob/main/pages/love/orbit-levels.mdx)
- PostHog 作为开源公司的早期选择：5 个关键决定为 "Build a product for developers"、"Focus on self-hosting"、"Be open source and transparent"、"Make it easy to deploy"、"Not to monetize at launch" — [first-1000-users.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/first-1000-users.md)

**Marketing-led / content-led（side project、SaaS）— draftdev、marketingskills**
- draftdev 以竞品研究、客户研究、网站 / 邮件 / 博客 / 社媒搭建为 Pre-Launch 主体，之后是免费与付费推广渠道、周期性内容 — [marketing-checklist.md](https://github.com/draftdev/startup-marketing-checklist/blob/master/marketing-checklist.md)
- marketingskills 的发布模型以渠道所有权划分（ORB：Owned / Rented / Borrowed）并分 5 个放量阶段 — [launch/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/main/skills/launch/SKILL.md)

### Inferences
- 各模式的"第一性动作"不同，可作为框架的分支点：PLG 先做网站、免费试用与透明定价；founder-led sales 先约会议、手工成交到可重复；sales-led 先定义 segment 与 opportunity stage；community-led 先做 README、渠道与 KOL，把 star / 成员当先导指标。
- 这些模式在实践中是叠加而非互斥：PostHog 自身就是"开源获客 → PLG 自助付费 → $20k+ 再叠加 product-led sales"。更贴近现实的建模是"随阶段叠加的层"，而不是让创始人四选一。
- 两类开源路线存在张力：Gingiris 追求发布期 star 冲量，PostHog 强调 "Repeat users are more important than volume"（[first-1000-users.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/first-1000-users.md) 的小节标题）。框架应把 star 视为触达指标，把留存与 reference customer 视为验证指标。
- 模式选择的判据目前只能从 PostHog 的零散论述中拼出：买家是否是开发者（冷外联无效 → inbound）、ACV 档位（<$5k 无人在意、$30k+ 需多人决策 → 需要销售）、融资环境与市场成熟度（决定能否延后变现）。

### Gaps
- 没有找到一个开源仓库系统比较 PLG / sales-led / community-led / founder-led 并给出选择决策树；`founders/product-led-growth.md` 只读了小节标题，未读正文论据。
- 纯 outbound 的 founder-led sales playbook（非开发者买家场景）在核验过的仓库中没有代表；PostHog 的内容明确偏 inbound。
- orbit-model 的 `impact/community-led-growth.mdx` 及 sales / marketing flywheel 页面只确认存在，未读正文。
- 未核验 PostHog `newsletter/open-source-benefits.md`、`newsletter/b2b-startup-marketing-strategy.md` 的内容，它们可能包含更多开源 GTM 的论述。
- 关于开源公司何时、如何从社区转向商业化（open core 功能划分、云托管时机）的门槛，GitLab 的 pricing 页已不公开（404），stewardship 页存在但未读。
