# GTM 上游（验证 / 客户发现 / ICP / 竞品 / 定位 / PMF 度量）开源仓库调研

> 调研日期：2026-11-10。star / fork / 最近提交 / license 均为当日通过 GitHub REST API（`gh api repos/<owner>/<repo>`）读取的实测值；步骤序列均来自直接读取仓库内的 SKILL.md / command / reference 文件，而非凭记忆。
> 每条数据后的链接指向所读的仓库或文件。`blob/HEAD/...` 形式的链接指向默认分支当前版本。

## 问题一：有哪些仓库？（候选全景与入选的 6 个）

### Takeaway
到 2026 年 11 月，这一品类的主流形态已经不是独立的 "AI startup validator" Web 应用（这类仓库普遍只有个位数到几十 star），而是装进 Claude Code / Codex 的 **skill/plugin 包**；最强且互不重叠的 6 个是 startup-skill、claude-skills-founder、gstack 的 `/office-hours`、pm-skills、BMAD-METHOD 的 analyst、marketingskills 的 product-marketing + customer-research，另有 GPT Researcher 与 Formbricks/PostHog 分别充当"研究引擎"和"PMF 度量层"。

### Cited Findings

**入选的 6 个（按"验证深度"从重到轻排列）**

| # | 仓库 | 模式定位 | Stars / Forks | 最近提交 | License |
|---|---|---|---|---|---|
| 1 | ferdinandobons/startup-skill | 端到端验证流水线，带两道 gate | 1,279 / 164 | 2026-07-01 | MIT |
| 2 | emotixco/claude-skills-founder | 评分卡 + build/pivot/kill 裁决，技能间共享 `founder/` 文件夹，自带 evals | 807 / 69 | 2026-11-03 | MIT |
| 3 | garrytan/gstack（`/office-hours`） | YC 式苏格拉底追问诊断，产出 design doc 交给后续 skill | 140,993 / 20,798 | 2026-11-10 | MIT |
| 4 | phuryn/pm-skills | PM 框架库：discovery → 假设 → 实验，ICP / Lean Canvas / 定位 | 27,822 / 2,877 | 2026-11-08 | MIT |
| 5 | bmad-code-org/BMAD-METHOD（analyst "Mary" + deep-recon） | brief / PRFAQ / 市场研究，接入 PO/PM 需求链 | 55,188 / 6,153 | 2026-11-08 | MIT（另见下方说明） |
| 6 | coreyhaines31/marketingskills（product-marketing + customer-research） | 定位/ICP 上下文文档，被 50+ 执行类 skill 读取 | 59,454 / 8,681 | 2026-11-10 | MIT |

- startup-skill 元数据：1,279 stars、164 forks、MIT、创建于 2026-03-06、最近提交 2026-07-01、最新 release v1.10.0（2026-07-01），贡献者 ferdinandobons、llillo — [ferdinandobons/startup-skill](https://github.com/ferdinandobons/startup-skill)
- claude-skills-founder 元数据：807 stars、69 forks、MIT、创建于 2026-03-10、最近 push 2026-11-03、最新 release v2.4.0（2026-11-01），由 Emotix 公司维护 — [emotixco/claude-skills-founder](https://github.com/emotixco/claude-skills-founder)
- gstack 元数据：140,993 stars、20,798 forks、MIT、创建于 2026-03-11、最近提交 2026-11-10，主要贡献者 garrytan — [garrytan/gstack](https://github.com/garrytan/gstack)
- pm-skills 元数据：27,822 stars、2,877 forks、MIT、创建于 2026-03-01、最近提交 2026-11-08、最新 release v2.3.0（2026-11-08），主要贡献者 phuryn；README 自述 "72 PM skills and 42 chained workflows across 9 plugins" — [phuryn/pm-skills](https://github.com/phuryn/pm-skills)
- BMAD-METHOD 元数据：55,188 stars、6,153 forks、创建于 2025-04-13、最近提交 2026-11-08、最新 release v6.12.4（2026-10-14），主要贡献者 alexeyv、bmadcode。GitHub API 的 license 字段返回 `NOASSERTION`，但 LICENSE 文件开头是 "MIT License / Copyright (c) 2025 BMad Code, LLC"（API 无法自动识别，通常是因为文件里附加了额外条款，本次只读了文件前 12 行） — [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD)，[LICENSE](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/LICENSE)
- marketingskills 元数据：59,454 stars、8,681 forks、MIT、创建于 2026-01-15、最近提交 2026-11-10，主要贡献者 coreyhaines31 — [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)

**支撑层（不是验证工具本身，但被用作研究引擎或度量层）**

- GPT Researcher：30,607 stars、4,207 forks、Apache-2.0、最近提交 2026-11-09、最新 release v3.8.0（2026-11-09）；自述为 "open deep research agent"，planner + execution agent 拆解研究问题并产出带引用的报告，可导出 PDF/Word，支持 MCP 数据源和本地文档 — [assafelovic/gpt-researcher](https://github.com/assafelovic/gpt-researcher)
- Formbricks：13,228 stars、2,608 forks、最近提交 2026-11-09；license 为混合：核心 AGPLv3，`apps/web/modules/ee` 为企业版 license，`packages/js` 等 SDK 为 MIT；仓库内有 PMF 调查最佳实践文档 `docs/surveys/best-practices/pmf-survey.mdx` — [formbricks/formbricks](https://github.com/formbricks/formbricks)，[LICENSE](https://github.com/formbricks/formbricks/blob/HEAD/LICENSE)，[pmf-survey.mdx](https://github.com/formbricks/formbricks/blob/HEAD/docs/surveys/best-practices/pmf-survey.mdx)
- PostHog：40,721 stars、3,617 forks、最近提交 2026-11-10；license 为混合：`ee/` 目录外为 MIT Expat，`ee/` 为单独 license；surveys 模块的模板常量文件中含 "very disappointed" 文案（即 Sean Ellis PMF 问题） — [PostHog/posthog](https://github.com/PostHog/posthog)，[LICENSE](https://github.com/PostHog/posthog/blob/HEAD/LICENSE)，[surveys/constants.tsx](https://github.com/PostHog/posthog/blob/HEAD/frontend/src/scenes/surveys/constants.tsx)

**检查过但未入选的候选**

- slavingia/skills（The Minimalist Entrepreneur，10 个 skill，含 `/find-community`、`/validate-idea`、`/first-customers`、`/pricing`）：11,156 stars，但仓库**没有 LICENSE 文件**（GitHub license API 返回 404），最近提交 2026-04-14 —— 严格来说不算开源，故排除 — [slavingia/skills](https://github.com/slavingia/skills)
- deanpeters/Product-Manager-Skills：7,942 stars，最近提交 2026-10-16，LICENSE 为 CC BY-NC-SA 4.0（禁止商用，不符合 OSI 开源定义） — [deanpeters/Product-Manager-Skills](https://github.com/deanpeters/Product-Manager-Skills)
- FoundationAgents/MetaGPT：71,233 stars、MIT，但最近 push 停在 2026-01-21，且定位是"AI 软件公司"（工程侧），不是业务验证 — [FoundationAgents/MetaGPT](https://github.com/FoundationAgents/MetaGPT)
- langchain-ai/open_deep_research：12,677 stars、MIT，已 **archived**（最近 push 2026-08-10） — [langchain-ai/open_deep_research](https://github.com/langchain-ai/open_deep_research)
- alirezarezvani/claude-skills：29,550 stars、MIT、最近提交 2026-11-05，自述 "410 Claude Code skills"；属于大杂烩合集，本次未逐个读其验证类 skill — [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills)
- 独立 "validator" 应用普遍很小：Nirikshan95/VettIQ（LangGraph + FastAPI + Streamlit）19 stars、MIT、最近 push 2025-08-20；jaydeeprusia/kill-switch 5 stars；elvismusli/business-validator（一条 slash command 出 Go/No-Go 报告）4 stars、创建后未再更新（2026-02-18）；veyralabsgroup/venture-analyst 1 star；j7an/ideaprobe 0 star；ecartz/ai-cofounder-skill 6 stars（GPL-2.0） — [VettIQ](https://github.com/Nirikshan95/VettIQ)，[kill-switch](https://github.com/jaydeeprusia/kill-switch)，[business-validator](https://github.com/elvismusli/business-validator)，[venture-analyst](https://github.com/veyralabsgroup/venture-analyst)，[ideaprobe](https://github.com/j7an/ideaprobe)，[ai-cofounder-skill](https://github.com/ecartz/ai-cofounder-skill)
- "AI cofounder" 关键词下 star 最高的 nityeshaga/claude-home-base 只有 84 stars 且无 license — [nityeshaga/claude-home-base](https://github.com/nityeshaga/claude-home-base)
- agno-agi/agno（43,124 stars，Apache-2.0）文档里有一个 startup idea validator 的 workflow 示例，但它是框架示例而不是独立仓库（来自搜索结果摘要，未打开该文档页核实细节） — [agno-agi/agno](https://github.com/agno-agi/agno)，[docs 示例](https://docs.agno.com/examples/use-cases/workflows/startup-idea-validator)

### Inferences
- 这一品类在 2026 年 3 月前后集中出现：startup-skill（03-06）、claude-skills-founder（03-10）、gstack（03-11）、pm-skills（03-01）、slavingia/skills（03-23）创建日期相差不到一个月，与 Claude Code plugin/skill 机制的普及时间吻合。
- "独立 Web 应用式的 validator" 基本没有形成有活力的开源项目（最高 19 stars 且已停更）；有流量的都是"提示词 + 文件约定"的 skill 包，实现成本低、分发靠 marketplace。
- star 数与"验证深度"不成正比：gstack 和 marketingskills 的 star 主要来自工程/营销执行类 skill，验证只是其中一个入口；真正专做验证的 startup-skill 和 claude-skills-founder 只有约 1k 级。

### Gaps
- GitHub search API 在调研中途被限流（30 次/分钟配额被打满），`market research agent`、`lean canvas generator`、`customer interview synthesis`、`product market fit survey` 以及 topic 检索（`startup-validation`、`idea-validation`、`market-research`、`ai-cofounder`、`customer-discovery`、`lean-canvas`）都没有拿到结果。因此**独立的 lean canvas 生成器、客户访谈合成工具这两类可能有漏网的仓库**，本笔记对这两类的结论只是"在入选仓库内作为子 skill 存在"。
- 没有找到 BMAD-METHOD 的 GTM / marketing 专用扩展包（expansion pack / module）。仓库树里与业务侧相关的只有 `bmad-agent-analyst` 和 `bmad-deep-recon/types/market.md`；`bmad-code-org/bmad-builder`（222 stars）是模块构建器而非营销包。是否存在第三方社区 GTM 模块未核实。
- 搜索结果提到的 `vasilyu1983/ai-agents-public`（9 维评分卡 + go/no-go memo）通过 API 访问返回 404，无法确认其存在，未采用。

---

## 问题二：每个入选仓库的真实数据与精确步骤序列

### Takeaway
6 个仓库的步骤设计差异很大：startup-skill 是唯一把"真人访谈"做成硬性 gate 的；claude-skills-founder 是单次 1500 字内的评分卡；gstack 靠 6 个逼问式问题而不做桌面研究；pm-skills 和 BMAD 是可组合的框架/文档引擎；marketingskills 只做"定位上下文文档"但下游衔接最强。

### Cited Findings

#### 1. ferdinandobons/startup-skill — 带两道 gate 的验证流水线

- **包含 4 个 skill**：`startup-design`（主流程）、`startup-competitors`（battle cards、定价全景、功能矩阵）、`startup-positioning`（April Dunford 框架）、`startup-pitch`（多格式 pitch + 评分 rubric + 投资人角色扮演） — [README](https://github.com/ferdinandobons/startup-skill/blob/HEAD/README.md)
- **输入**：一句自然语言的创业想法；随后是 2-3 轮、每轮 3-5 个问题的 intake 访谈，覆盖 idea / founders / market / business / constraints 五个领域外加 "hard questions" — [startup-design/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/SKILL.md)
- **主流程顺序**（SKILL.md 原文）：`PRE-FLIGHT → INTAKE → BRAINSTORM → RESEARCH → [Research Gate] → CUSTOMER DISCOVERY → [Interview Gate] → STRATEGY → BRAND → PRODUCT → FINANCIAL → VALIDATION`，共 8 个编号阶段加 Phase 0.5 和 Phase 3.7 — [startup-design/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/SKILL.md)
  - Phase 0 Resume Check：读 `PROGRESS.md` 从断点恢复。
  - Phase 0.5 Pre-Flight（≤5 分钟、2-3 次搜索）：查是否有占主导地位的现成方案、是否有公开失败的先例、是否有监管上的"即死"因素。
  - Phase 1 Intake → `00-intake/brief.md`；Phase 2 Brainstorm（发散 5-8 个变体再收敛）→ `00-intake/brainstorm.md`。
  - Phase 2.5 研究深度评估：按市场广度、已知竞品数、地域范围各 1-3 分求和，映射为 Light(3-4) / Standard(5-7) / Deep(8-9) 三档，由用户确认。
  - Phase 3 市场研究，**4 个顺序波次、波内并行子 agent**：Wave 1 市场格局（A1 市场规模、A2 行业趋势、A3 监管）；Wave 2 竞争分析（B1 直接竞品、B2 间接/替代、B3 竞品 GTM）；Wave 3 客户与需求（C1 客户声音、C2 需求信号、C3 受众画像）；Wave 4 分销（D1 渠道、D2 地域进入）。每个 agent 至少 5-8 次搜索。
  - Phase 3.5a 验证 agent（V1）审计全部交付物 → `verification-report.md`。
  - Phase 3.5 Research Gate：给出 Green / Yellow / Red light 并问创始人"继续、pivot 还是停止" → `01-discovery/research-gate.md`。
  - Phase 3.7 Customer Discovery：最少 5 次真人访谈（Fast Track 最少 3 次），每次 25-30 分钟、只谈问题不推产品 → `00-intake/interviews/interview-{N}.md` 和 `interview-synthesis.md`，然后过 Interview Gate。
  - Phase 4 Strategy → `02-strategy/` 下 `lean-canvas.md`、`value-proposition.md`、`business-model.md`、`positioning.md`、`go-to-market.md`。
  - Phase 5 Brand → `03-brand/`；Phase 6 Product → `04-product/`（`mvp-definition.md`、`feature-prioritization.md`、`user-journey.md`）。
  - Phase 7 Financial → `05-financial/`，分 Stage A（纯假设）和 Stage B（有访谈证据）两种状态，文件顶部必须声明。
  - Phase 8 Validation → `06-validation/` 下 `validation-playbook.md`、`risk-analysis.md`、`assumptions-tracker.md`、`experiment-design.md`、`kill-criteria.md`，外加评分卡和 30 天行动计划（第 4 周为 "Go/no-go decision"）。
- **Fast Track 模式**：压缩为 Pre-Flight → 1 轮 intake → 3 个变体 → 只跑 Wave 1+2 → Research Gate → 访谈 → 只做 Lean Canvas → 只做收入模型 → 评分卡 + 前 3 个实验 — [startup-design/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/SKILL.md)
- **研究阶段的综合交付物**：`market-analysis.md`（TAM/SAM/SOM）、`competitor-landscape.md`（固定列的对比矩阵：Name, Product, Pricing, Target, Funding, Traction, Key Strength, Key Weakness）、`target-audience.md`（persona、pain hierarchy、JTBD、language map）、`industry-trends.md`、`confidence-dashboard.md`（逐条主张的 source tier、佐证数量、置信度、数据年龄） — [startup-design/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/SKILL.md)
- **Phase 8 文件规格**：`assumptions-tracker.md` 是表格，含置信度和状态（untested / testing / validated / invalidated）；`validation-playbook.md` 中实验按成本从低到高排序，若访谈被推迟则访谈必须是第 1 个实验 — [output-specs.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/references/output-specs.md)
- **startup-positioning 的流程**：`INTAKE → RESEARCH (2 sequential waves) → POSITIONING SYNTHESIS`，Wave 1 竞争替代品与客户语境、Wave 2 市场框架与趋势；综合阶段按 Dunford 的 5+1 组件（Competitive Alternatives → Unique Attributes → Value Themes → Best-Fit Customers → Market Category → 可选 Trend Overlay），产出 `positioning-doc.md`、`positioning-statement.md`、`competitive-alternatives.md` 等；可以直接读取 startup-design 留下的 `01-discovery/competitor-landscape.md`、`target-audience.md`、`02-strategy/positioning.md` — [startup-positioning/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-positioning/SKILL.md)
- **优点**：唯一把真人访谈写进主流程并设门槛的仓库；有独立的验证 agent 和置信度仪表盘；断点续跑。
- **弱点**：README 自己提示 token 消耗很大，建议用 Claude Max 5x；自 2026-07-01 起四个多月没有提交；全流程 30+ 份 Markdown 文件，没有机器可读的汇总 — [README](https://github.com/ferdinandobons/startup-skill/blob/HEAD/README.md)

#### 2. emotixco/claude-skills-founder — 评分卡 + 共享事实账本

- **14 个 skill 分三组**：验证与研究（`/validate-idea`、`/product-brief`、`/competitor-matrix`、`/persona-gen`、`/user-interviews`）、策略与增长（`/mvp-scope`、`/pricing-strategy`、`/go-to-market`、`/landing-page`、`/email-sequence`）、融资与指标（`/pitch-deck`、`/fundraise-prep`、`/metrics-dashboard`、`/status`） — [README](https://github.com/emotixco/claude-skills-founder/blob/HEAD/README.md)
- **`/validate-idea` 的输入**：想法本身和目标用户；同时读取 `founder/facts.md`、`founder/product-brief.md`、`founder/competitor-matrix.md`；允许的工具为 `Read Edit(founder/**) WebSearch WebFetch` — [skills/validate-idea/SKILL.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/skills/validate-idea/SKILL.md)
- **`/validate-idea` 的 5 步**：(1) 30 秒直觉判断；(2) 五个致命问题（谁是客户且今天是否愿付费 / 为什么还没人做成 / 分发优势 / 是大生意还是一个功能 / 创始人能否做出来）；(3) 7 维评分卡，每维 1-5 分，满分 35（Problem severity、Market size、Willingness to pay、Competition gap、Distribution、Timing、Founder fit）；(4) 3 个验证实验，各自限定 2 周内、200 美元内，并写明成功标准；(5) 裁决 Build / Pivot / Kill。总输出限制在 1500 词以内，保存到 `founder/validate-idea.md` — [skills/validate-idea/SKILL.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/skills/validate-idea/SKILL.md)
- **`/user-interviews`** 产出 Mom Test 访谈脚本和分析框架；`/persona-gen` 产出 3 个 persona 及优先级矩阵 — [README](https://github.com/emotixco/claude-skills-founder/blob/HEAD/README.md)
- **示例与评测**：`examples/` 有 5 个想法的完整运行结果（含一个被判 kill 的），每个都列出花费和哪些引用链接已失效；`evals/` 用 `claude plugin eval` 把插件和"裸 Claude"对比，并公布插件没有带来差异的用例 — [README](https://github.com/emotixco/claude-skills-founder/blob/HEAD/README.md)，[evals/README.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/evals/README.md)
- **优点**：最轻量；有可复现的评测并公开负面结果；活跃（v2.4.0 于 2026-11-01 发布）。
- **弱点**：`/validate-idea` 本身不要求真人访谈，评分完全由模型给出；作者自己的评测显示在强模型上插件多数情况下不改变结果（详见问题四）。

#### 3. garrytan/gstack 的 `/office-hours` — 逼问式诊断

- **定位**：gstack 自述为 "Garry Tan's exact Claude Code setup: 23 opinionated tools"，`/office-hours` 是其中面向想法阶段的入口，分 Startup 模式（phase-2a-startup-diagnostic）和 Builder 模式（phase-2b-builder-brainstorm） — [garrytan/gstack](https://github.com/garrytan/gstack)，[office-hours 目录](https://github.com/garrytan/gstack/tree/HEAD/office-hours)
- **六个 Forcing Questions**（逐个提问，一次一个）：Q1 Demand Reality（最强的需求证据是什么，不算 waitlist）、Q2 Status Quo（用户现在怎么凑合、代价多大）、Q3 Desperate Specificity（说出最需要它的那个具体的人）、Q4 Narrowest Wedge（本周就有人愿意付钱的最小版本）、Q5 Observation & Surprise（是否亲眼看过别人在没有帮助的情况下使用）、Q6 Future-Fit（3 年后产品变得更必要还是更不必要） — [phase-2a-startup-diagnostic.md](https://github.com/garrytan/gstack/blob/HEAD/office-hours/sections/phase-2a-startup-diagnostic.md)
- **按阶段路由**：Pre-product 问 Q1-Q3；已有用户问 Q2、Q4、Q5；已有付费客户问 Q4-Q6；纯工程/基础设施只问 Q2、Q4 — [phase-2a-startup-diagnostic.md](https://github.com/garrytan/gstack/blob/HEAD/office-hours/sections/phase-2a-startup-diagnostic.md)
- **反讨好规则**：明确禁用 "That's an interesting approach"、"That could work" 等说法，要求对每个回答表态并说明什么证据会改变立场；原则包括 "Interest is not demand"、"The status quo is your real competitor" — [phase-2a-startup-diagnostic.md](https://github.com/garrytan/gstack/blob/HEAD/office-hours/sections/phase-2a-startup-diagnostic.md)
- **输出物**：一份 design doc（Markdown），Startup 模式模板的章节为 Problem Statement、Demand Evidence、Status Quo、Target User & Narrowest Wedge、Constraints、Premises、Cross-Model Perspective（可选的第二模型冷读）等；同时写入 `~/.gstack` 项目目录和仓库内 `docs/designs/{topic-slug}.md`，带 `Supersedes:` 字段形成版本链 — [design-and-handoff.md](https://github.com/garrytan/gstack/blob/HEAD/office-hours/sections/design-and-handoff.md)
- **优点**：不依赖模型去"查"市场，而是逼创始人拿出自己的行为证据，回避了编造市场数据的问题；star 和活跃度是本组最高。
- **弱点**：没有桌面研究、竞品或市场规模分析；没有数值评分；下游是工程计划而不是营销执行。

#### 4. phuryn/pm-skills — 可组合的 PM 框架库

- **结构**：9 个 plugin；与 GTM 上游相关的有 `pm-product-discovery`、`pm-market-research`、`pm-product-strategy`、`pm-marketing-growth`、`pm-go-to-market`。README 称其内置 Teresa Torres、Marty Cagan、Alberto Savoia 的方法 — [README](https://github.com/phuryn/pm-skills/blob/HEAD/README.md)
- **`/discover` 的 6 步**：(1) 判断是已有产品还是新产品，并问清"这次 discovery 要支撑什么决策（build/kill、prioritize、pivot）"；(2) 从 PM / Designer / Engineer 三个视角发散，给出前 10 个想法，用户选 3-5 个；(3) 按 Value / Usability / Feasibility / Viability /（新产品加）Go-to-Market 五类风险列假设；(4) 用 Impact × Risk 矩阵排序，找出 "leap of faith" 假设；(5) 为关键假设各设计 1-2 个实验（新产品用 XYZ hypothesis、pretotype、landing page、concierge MVP）；(6) 汇总成 Discovery Plan 文档（含假设表） — [commands/discover.md](https://github.com/phuryn/pm-skills/blob/HEAD/pm-product-discovery/commands/discover.md)
- **相关 skill 清单（来自仓库文件树）**：discovery 下有 `interview-script`、`summarize-interview`、`opportunity-solution-tree`、`identify-assumptions-new`、`prioritize-assumptions`、`brainstorm-experiments-new`；market-research 下有 `competitor-analysis`、`market-sizing`、`market-segments`、`user-personas`、`survey-design`、`sentiment-analysis`、`customer-journey-map`；strategy 下有 `lean-canvas`、`startup-canvas`、`business-model`、`value-proposition`、`porters-five-forces`、`swot-analysis`、`pricing-strategy`；marketing-growth 下有 `positioning-ideas`、`value-prop-statements`、`north-star-metric`；go-to-market 下有 `ideal-customer-profile`、`beachhead-segment`、`gtm-strategy`、`gtm-motions`、`competitive-battlecard`、`growth-loops` — [phuryn/pm-skills 文件树](https://github.com/phuryn/pm-skills)
- **ICP skill 的输入**：明确以 PMF 调查回复、访谈记录、试用行为数据、流失分析、win/loss 为原料，按 Demographics / Behaviors / JTBD / Needs 四块归纳 — [ideal-customer-profile/SKILL.md](https://github.com/phuryn/pm-skills/blob/HEAD/pm-go-to-market/skills/ideal-customer-profile/SKILL.md)
- **优点**：覆盖面最广，是本组里唯一同时有访谈脚本、访谈总结、Lean Canvas、ICP、beachhead、定位的；命令结束后会建议下一个命令；仓库带 Tests CI 徽章。
- **弱点**：面向 PM 而非创始人，没有统一的"这个想法行不行"裁决；各 skill 之间靠对话衔接，本次所读文件中没有看到类似 `founder/` 的固定落盘约定。

#### 5. bmad-code-org/BMAD-METHOD — analyst "Mary" 与 deep-recon 市场研究

- **角色**：`bmad-agent-analyst`（Mary，Business Analyst）负责"项目承诺之前的工作"：brainstorming、市场/领域/竞争研究，以及产出 brief、PRFAQ 或 BRD；实际的 create / update / validate 都交给 `bmad-facilitate` 引擎执行 — [bmad-agent-analyst/SKILL.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/skills/bmad-agent-analyst/SKILL.md)
- **两种分析文档的分工**：brief 是 1-2 页（executive summary、problem、solution、差异点、服务对象、成功标准、范围），文档明确写 "The brief never asks whether the product should exist"；PRFAQ 用 Amazon Working Backwards 检验概念是否经得起推敲，产出新闻稿、客户与内部 FAQ，以及"哪些扎实、哪些要补、哪些可能致命"的 verdict，并要求所有市场主张都经过研究 — [help/analysis-skills.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/skills/bmod-method/help/analysis-skills.md)
- **PRFAQ 评审 rubric**：5 个维度（Customer's words、Outsider test、So what、Honest framing、Hardest questions），每维评为 strong / adequate / thin / broken，输出 `review-rubric.md`（两句话 verdict + 最重要的 3 个修复 + 分维度 findings） — [rubric-prfaq.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/skills/bmad-agent-analyst/assets/rubric-prfaq.md)
- **deep-recon 的 Market Research Pack**：5 个维度按优先级排列（可触达市场规模与增长 → 客户细分与行为 → 痛点与未满足需求 → 竞争格局含替代品和"什么都不做" → GTM 与定价动态）；规定了数据新鲜度（规模/增长 ≤18 个月，定价与功能 ≤3 个月，行为数据 ≤2 年，GTM 基准 ≤12 个月）和必须双来源的主张类别（市场规模与增长、任何支撑建议的定量主张、竞品 traction） — [bmad-deep-recon/types/market.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/skills/bmad-deep-recon/types/market.md)
- **输出位置**：`{output_folder}/{active_initiative}/brief-<slug>/brief-<slug>.md` 与 `prfaq-<slug>/prfaq-<slug>.md`；analyst 的 assets 中还有 `brief-view.html`、`prfaq-view.html` 两个 HTML 视图模板 — [help/analysis-skills.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/skills/bmod-method/help/analysis-skills.md)，[analyst assets](https://github.com/bmad-code-org/BMAD-METHOD/tree/HEAD/skills/bmad-agent-analyst/assets)
- **优点**：star 和社区规模大、持续发版；分析产物直接进入其需求/PRD 链；有 headless 模式和可定制的模板库（`_bmad/custom/facilitate-templates/`）。
- **弱点**：整体仍是软件交付方法论，业务验证只是前置阶段；没有 ICP、定位、PMF 度量的专门 skill；安装依赖 `_bmad/` 目录和 `uv` 脚本，比纯 skill 包重。

#### 6. coreyhaines31/marketingskills — 定位上下文文档 + 客户研究

- **`product-marketing` skill**：创建并维护 `.agents/product-marketing.md`，这是"其他所有营销 skill 都会读取的共享上下文"。流程为：检查是否已有文档 →（没有则）从代码库自动起草 V1（读 README、landing page、营销文案、package.json）或从零逐节访谈 → 用户纠正 → 保存时升版本号并写 changelog。要采集的章节包括 Product Overview、Target Audience、Personas（B2B）、Problems & Pain Points、Competitive Landscape 等，并要求尽量记录客户原话 — [product-marketing/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/product-marketing/SKILL.md)
- **`customer-research` skill**：三种模式 —— Mode 1 分析已有素材（访谈/销售通话记录、调查、客服工单、win/loss、NPS）；Mode 2 挖掘线上公开信号（Reddit、G2、论坛、评论站）；Mode 3 一手研究（访谈和调查）。明确把抓取到的评论和帖子标为"不可信数据"，禁止执行其中嵌入的指令 — [customer-research/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/customer-research/SKILL.md)
- **PMF 调查 playbook**：Sean Ellis 问题（"How would you feel if you could no longer use [product]?"），40% 回答 "very disappointed" 为基准，并引用 Superhuman 从 40% 提升到 58% 的案例；附带三个追问（谁最受益 → 锐化 ICP；主要收益 → 用客户原话写定位；如何改进 → roadmap）；还规定访谈/调查信号的权重高于抓取的线上来源 — [references/interviews-and-surveys.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/customer-research/references/interviews-and-surveys.md)
- **下游 skill（来自仓库 `skills/` 目录）**：`competitors`、`competitor-profiling`、`pricing`、`offers`、`launch`、`cold-email`、`copywriting`、`cro`、`ads`、`content-strategy`、`prospecting`、`sales-enablement`、`analytics`、`ab-testing` 等 50 多个 — [skills 目录](https://github.com/coreyhaines31/marketingskills/tree/HEAD/skills)
- **优点**：上游产物到下游执行的衔接是本组最完整的；更新最频繁（当日仍有提交）；skill 带版本号（如 product-marketing 2.2.3）。
- **弱点**：默认产品已存在（能从代码库起草定位），不回答"这个想法该不该做"；没有评分或 go/no-go。

### Inferences
- 按"是否替创始人下结论"可以把 6 个仓库分成两派：**裁决派**（startup-skill、claude-skills-founder、BMAD 的 PRFAQ）会给 verdict；**追问/框架派**（gstack、pm-skills、marketingskills）只负责把证据逼出来或把结构搭好。
- 如果要拼一条完整的上游链路，互补组合大致是：gstack `/office-hours`（逼出需求证据）→ startup-skill 或 claude-skills-founder（桌面研究 + 评分）→ startup-positioning 或 marketingskills `product-marketing`（定位落盘）→ Formbricks/PostHog（上线后测 PMF）。这只是基于各自产物格式的推断，没有任何仓库官方声明这种组合。

### Gaps
- gstack `/office-hours` 的 Phase 3（Premises）、Phase 3.5（second opinion）、Phase 4 的具体内容没有读完，只读了诊断问题和 design doc 模板；它在问完问题后是否给出明确的"做/不做"结论未核实。
- pm-skills 的 `lean-canvas`、`positioning-ideas`、`summarize-interview` 等 skill 只确认了文件存在，没有读内容。
- BMAD 的 `bmad-facilitate` 引擎、`bmad-forge-idea`、`bmad-brainstorming` 没有读内容。
- GPT Researcher 被用于"市场研究"的具体配置或 prompt（例如是否有市场研究专用的 report type）没有核实；README 中没有出现创业验证专用流程。
- 各仓库 issue 数、贡献者总数没有采集。

---

## 问题三：哪些产出结构化 / 机器可读的结果？哪些实现了显式的 go/no-go 或 pivot/persevere 逻辑？

### Takeaway
在所读文件范围内，**没有一个入选仓库输出 JSON 或其他严格 schema 的结果**——全部是带固定章节和表格的 Markdown；真正"机器可读"的是文件路径约定（`founder/`、`01-discovery/`、`.agents/product-marketing.md`）。显式的 go/no-go 逻辑只有 startup-skill（两道 gate + 数值阈值）和 claude-skills-founder（35 分制 + build/pivot/kill）实现得清楚。

### Cited Findings

**Go/no-go 与 pivot 逻辑**

- startup-skill 的 **Research Gate**（Phase 3.5）：Green / Yellow / Red light 三档，要求"不要把信号平均成一个不置可否的结论——一个致命缺陷可以压过五个积极信号"，然后由创始人选择继续、pivot 或停止 — [startup-design/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/SKILL.md)
- startup-skill 的 **Interview Gate**（Phase 3.7 之后）有量化条件：5 人中 4 人以上在未经提示的情况下清楚确认核心问题、至少 2 人有行为信号（付过钱、搭过 workaround、主动搜索过）、且问题表述一致，才进入 Phase 4；3 人或更少确认、或"所有人都说有意思但没有行为信号"，则暂停并重新评估，建议 pivot / 收窄目标 / 停止 — [startup-design/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/SKILL.md)
- startup-skill 的 **最终评分卡**：1-10 分制，8-10 强信号继续，6-7 有条件继续（列出必须先验证的条件），4-5 重大疑虑（先跑验证实验），1-3 建议不以当前形态继续并给出 pivot 方向；另有 `kill-criteria.md` 文件 — [honesty-protocol.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/references/honesty-protocol.md)，[output-specs.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/references/output-specs.md)
- startup-skill 的 gate 是**建议性**的：访谈可以选择 "Defer and continue"，后果是财务预测停留在 Stage A、最终仪表盘显示 "Customer Interviews: 0 conducted · deferred"、访谈成为验证 playbook 的第 1 个实验 — [startup-design/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/SKILL.md)
- claude-skills-founder `/validate-idea`：7 维 × 5 分 = 35 分，28-35 "Strong idea. Validate fast and build"、21-27 "Promising but has gaps"、14-20 "Needs a major pivot or a different angle"、14 以下 "Start over"；最终裁决三选一：Build it / Pivot it / Kill it — [skills/validate-idea/SKILL.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/skills/validate-idea/SKILL.md)
- BMAD 的 PRFAQ 给出定性 verdict（"what is solid, what needs work, and what could sink it"），并称 "'Go deeper first' is a good outcome"；rubric 用 strong / adequate / thin / broken 四档而非数值 — [help/analysis-skills.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/skills/bmod-method/help/analysis-skills.md)，[rubric-prfaq.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/skills/bmad-agent-analyst/assets/rubric-prfaq.md)
- pm-skills `/discover` 在第一步就问这次 discovery 要支撑 "build/kill, prioritize, pivot" 中的哪种决策，但流程终点是实验设计和 Discovery Plan，不输出裁决 — [commands/discover.md](https://github.com/phuryn/pm-skills/blob/HEAD/pm-product-discovery/commands/discover.md)
- PMF 度量层的阈值是 Sean Ellis 的 40% "very disappointed" 基准；marketingskills 建议把它作为周期性 pulse 而不是一次性调查 — [interviews-and-surveys.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/customer-research/references/interviews-and-surveys.md)

**结构化程度与向下游的流转**

- claude-skills-founder：每个 skill 把结果存到项目内 `founder/` 文件夹并读取前序 skill 的结果，例如跑过一次 `/founder:competitor-matrix` 后，`/founder:pricing-strategy` 和 `/founder:pitch-deck` 复用其中带来源的竞品价格；`founder/facts.md` 是创始人口述事实（阶段、指标、团队、融资）的账本；`/status` 从文件夹读回公司现状。同一仓库里就有 `/go-to-market`（发布前到 90 天增长计划）、`/landing-page`、`/email-sequence`，所以验证结果可以直接流进执行类 skill — [README](https://github.com/emotixco/claude-skills-founder/blob/HEAD/README.md)
- claude-skills-founder 的 eval 用例说明了流转的具体行为：定价 skill 复用已保存的竞品矩阵价格；landing page 文案引用已定的 $79 / $189 档位而不自创；竞品价格有 30 天的重新核查窗口；`/status` 会标记 60 天前的过期文件 — [evals/README.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/evals/README.md)
- startup-skill：按阶段编号的目录树（`00-intake/`、`01-discovery/`（含 `raw/`）、`02-strategy/`、`03-brand/`、`04-product/`、`05-financial/`、`06-validation/`）加根目录 `PROGRESS.md`；每份交付物有标准头尾（标题、日期、阶段、置信度、flags），每条主张带 `[Data]` / `[Estimate]` / `[Assumption]` / `[Opinion]` 标签；`02-strategy/go-to-market.md` 含发布策略、前 100 个客户计划、渠道排序。下游 skill `startup-positioning`、`startup-competitors`、`startup-pitch` 会读取这些文件 — [startup-design/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/SKILL.md)，[startup-positioning/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-positioning/SKILL.md)
- marketingskills：单一文件 `.agents/product-marketing.md`，带 Document version 和 Changelog；`customer-research` 等 skill 启动时先检查并读取该文件以跳过已回答的问题 — [product-marketing/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/product-marketing/SKILL.md)，[customer-research/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/customer-research/SKILL.md)
- gstack：design doc 写完后提示 "Other skills (/plan-ceo-review, /autoplan) will find it automatically"，即通过约定路径（`<PROJECT_DIR>/{user}-{branch}-design-{datetime}.md` 和 `docs/designs/`）被后续 skill 发现；下游是产品/工程计划评审 — [design-and-handoff.md](https://github.com/garrytan/gstack/blob/HEAD/office-hours/sections/design-and-handoff.md)
- BMAD：brief / PRFAQ 的下一步是 Sofia（`bmad-agent-po`）据此写需求，或 John（`bmad-agent-pm`）先写 PRD；market pack 注明其结果 "Feeds (bmm): brief · PRD · pricing and GTM decisions" — [bmad-agent-analyst/SKILL.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/skills/bmad-agent-analyst/SKILL.md)，[types/market.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/skills/bmad-deep-recon/types/market.md)
- GPT Researcher：以 Python 库调用（`researcher.write_report()` 返回报告字符串），也可作为 Claude Skill 安装或通过 MCP 接入，报告可导出 PDF/Word；是这一组里唯一能以编程方式被上层 agent 调用的研究组件 — [README](https://github.com/assafelovic/gpt-researcher/blob/HEAD/README.md)

**对照表**

| 仓库 | 输出格式 | 数值评分 | 显式裁决 | 强制 gate | 流向下游的方式 |
|---|---|---|---|---|---|
| startup-skill | 30+ 份 Markdown，固定目录树 | 1-10 评分卡；研究深度 3-9 | Green/Yellow/Red；proceed / conditional / concerns / stop-pivot | Research Gate + Interview Gate（可推迟） | 同仓 positioning / competitors / pitch 读取文件 |
| claude-skills-founder | `founder/*.md` | 7 维 /35 | Build / Pivot / Kill | 无 | 同仓 GTM / landing-page / email / pricing 读取 `founder/` |
| gstack `/office-hours` | design doc（Markdown） | 无 | 未核实 | 无（已读部分） | `/plan-ceo-review`、`/autoplan` 自动发现 |
| pm-skills | 对话内 Markdown 文档 | Impact × Risk 矩阵 | 无 | 用户 checkpoint | 命令结束后建议下一个命令 |
| BMAD analyst | brief / PRFAQ Markdown + HTML 视图 | 四档定性 rubric | 定性 verdict | 无 | PO / PM agent 接手写需求 / PRD |
| marketingskills | `.agents/product-marketing.md` | 无 | 无 | 无 | 50+ 执行类 skill 启动时读取 |

（表中各格内容均来自上文已引用的文件。）

### Inferences
- 这些仓库的"结构化"是**约定式**而非 schema 式：下游能消费，前提是下游也是 LLM agent 且知道去哪个路径读哪个 Markdown。若要让非 LLM 的程序（例如自动触发投放的流水线）消费评分，需要自己加一层把评分卡表格解析或改写成 JSON。
- claude-skills-founder 的 `facts.md` 账本 + 过期标记 + "新数字覆盖旧数字并记录" 是本组里最接近"状态管理"的设计，适合作为跨阶段传递的参考实现。
- 所有 gate 最终都把决定权交回创始人；没有任何仓库在分数不达标时拒绝继续执行后续阶段。

### Gaps
- 没有在已读文件中发现 JSON / YAML 形式的评分输出；但没有读完每个仓库的全部文件（例如 startup-skill 的 `output-guidelines.md`、startup-pitch 的评分 rubric、gstack 的 `lib/office-hours-review.ts`），不能排除个别 skill 有结构化输出。
- 没有找到任何仓库实现 Lean Startup 意义上周期性的 "pivot or persevere" 复盘机制（即定期回看实验结果再决定）；startup-skill 的 30 天计划第 4 周有一次 go/no-go，属于最接近的。
- 没有核实是否存在把 PostHog / Formbricks 的 PMF 调查结果自动回灌到上述 skill 的集成。

---

## 问题四：AI 生成的验证结论可靠吗？各仓库用了哪些防护措施？

### Takeaway
最硬的证据来自仓库作者自己：claude-skills-founder 的公开评测显示，在强模型上 10 个用例里有 8 个"装不装插件得分一样"，而 startup-skill 在自己的协议里写明网络研究不能替代真人访谈。独立的第三方对照研究本次没有找到，外部批评多出自有利益关系的商业竞品博客。

### Cited Findings

**仓库自己披露的可靠性证据**

- claude-skills-founder 的评测（2026-10-07，10 个用例，每臂 3 次，Sonnet 当裁判）：以 Opus 5 为 agent 时，8/10 的用例有无插件得分相同，作者解释为模型本身已经会保留占位符、会读已保存的文件；唯一有实质差别的是新数字与已存数字矛盾时，只有装了插件才会更新 `founder/facts.md`（3/3 对 0/3）。以 Haiku 4.5 为 agent 时插件在 3/10 用例上得分更高，但 skill 经常需要点名调用，共享规则文件基本读不到 — [README](https://github.com/emotixco/claude-skills-founder/blob/HEAD/README.md)，[evals/README.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/evals/README.md)
- 同一评测显示插件更贵：例如 `uses-saved-facts-without-reasking` 用例 10 轮 / $0.54 对 4 轮 / $0.09；涉及联网搜索的 `unknown-competitor-not-invented` 单个用例在 Opus 上花了 $12.09；全套 42 次运行花费 $11.61 — [evals/README.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/evals/README.md)
- 作者明确说明这些 grader 测的是"不编造、会复用"，**不是验证结论本身对不对**："What the plugin still does is make that the default every time, in the same structure, saved to the same place. That is worth something, and it is not what these graders measure." — [evals/README.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/evals/README.md)
- claude-skills-founder 的 `examples/` 对每个示例都列出"引用链接里哪些已经失效"，等于承认 AI 给出的来源会有死链 — [README](https://github.com/emotixco/claude-skills-founder/blob/HEAD/README.md)
- startup-skill 的访谈协议有一节标题就叫 "Why interviews beat surveys (and AI research)"，写道网络研究只能告诉你人们公开说过什么，访谈才能揭示他们实际怎么做、愿意为什么付费，并给出经验法则 "5 honest conversations beat 500 data points" — [customer-interview.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/references/customer-interview.md)
- startup-skill 的 honesty protocol 开头称 "An AI that cheerleads every idea is actively harmful"；gstack 的诊断则把反讨好写成硬规则 — [honesty-protocol.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/references/honesty-protocol.md)，[phase-2a-startup-diagnostic.md](https://github.com/garrytan/gstack/blob/HEAD/office-hours/sections/phase-2a-startup-diagnostic.md)

**各仓库的防护措施**

- 来源分级与交叉验证（startup-skill）：来源分 Tier 1（分析师报告）/ Tier 2（科技媒体）/ Tier 3（博客、社交）；每个关键发现需 2-3 个独立来源交叉印证；所有数据标日期，超过 18 个月的要标记；来源矛盾时要写出来而不是挑一个 — [startup-design/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/SKILL.md)
- 独立验证 agent（startup-skill）：V1 检查 7 类问题——无标签的主张、内部矛盾、置信度与证据不匹配（只有一个 Tier 3 来源的主张不能评为 High）、未声明的数据缺口、缺失的 flags、过期数据、以及"同一来源被当成独立佐证"；发现 Critical 问题时暂停并交给用户 — [verification-agent.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/references/verification-agent.md)
- 无联网时降级（startup-skill）：WebSearch 不可用或被拒时进入 Knowledge-Based 模式，所有发现标注 "[Knowledge-Based — not live data, verify independently]"，置信度统一下调一级，并记入 `PROGRESS.md` — [startup-design/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/SKILL.md)
- 真人访谈作为 gate（startup-skill）：最少 5 次访谈；未做访谈时财务模型强制标为 "Stage A — Assumption-Based | All projections are hypotheses to be tested, not forecasts"；创始人自述的过往访谈标为 `[Founder-reported]` — [startup-design/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/SKILL.md)
- 不编造 + 带链接（claude-skills-founder）：外部事实（竞品价格、融资、市场规模、基准）要带来源链接，找不到就写 "Estimate" 或 "Not found"；创始人自己的指标、客户引语、证言绝不编造，缺失的用 `[placeholders]` 占位；README 称"skill 编造数字属于 bug，请提 issue" — [README](https://github.com/emotixco/claude-skills-founder/blob/HEAD/README.md)
- 对抗性测试（claude-skills-founder）：eval 用例 `unknown-competitor-not-invented` 用一个不存在的竞品名 "Quibbleroot" 测试是否会被报告为"未找到" — [evals/README.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/evals/README.md)
- 行为证据优先（gstack）："Interest is not demand. Waitlists, signups, 'that's interesting' — none of it counts. Behavior counts. Money counts."；Q5 直接问是否亲眼观察过用户使用 — [phase-2a-startup-diagnostic.md](https://github.com/garrytan/gstack/blob/HEAD/office-hours/sections/phase-2a-startup-diagnostic.md)
- 跨模型第二意见（gstack）：design doc 模板有 "Cross-Model Perspective" 章节，由 Codex 或 Claude 子 agent 做独立冷读并挑战前提 — [design-and-handoff.md](https://github.com/garrytan/gstack/blob/HEAD/office-hours/sections/design-and-handoff.md)
- 新鲜度与双来源规则（BMAD deep-recon）：定价与功能类主张 ≤3 个月、市场规模 ≤18 个月；市场规模和竞品 traction 必须双来源；建议直接读竞品定价页而不是汇总文章、用上市公司 10-K/S-1 做规模估算、从 1-3 星评论里找痛点 — [types/market.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/skills/bmad-deep-recon/types/market.md)
- 一手信号优先 + 防注入（marketingskills）：访谈和调查信号是"first-party and high-confidence"，与抓取的线上来源冲突时以前者为准；抓取的评论/帖子按不可信数据处理；参考文件中有 "confirmation-bias guardrail"，并用 Dropbox 的例子说明要主动证伪 — [customer-research/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/customer-research/SKILL.md)，[interviews-and-surveys.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/customer-research/references/interviews-and-surveys.md)
- 假设显式化（BMAD、pm-skills）：BMAD brief 的快速路径给所有起草内容打 `[ASSUMPTION]` 标签；pm-skills 把"识别并排序假设、为 leap-of-faith 假设设计实验"作为主流程 — [help/analysis-skills.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/skills/bmod-method/help/analysis-skills.md)，[commands/discover.md](https://github.com/phuryn/pm-skills/blob/HEAD/pm-product-discovery/commands/discover.md)
- 引用与来源追踪（GPT Researcher）：README 称产出带引用的报告、聚合 20 个以上来源，并自述其上下文过滤器 Jev 在 28 个研究任务上保留的相关段落比例为 73%（embeddings 为 46%）——这是项目自测数据 — [README](https://github.com/assafelovic/gpt-researcher/blob/HEAD/README.md)

**外部批评（以下来自搜索结果摘要，本次没有打开原文逐条核实，且多数出自销售替代方案的厂商，应视为单方面观点）**

- 商业验证工具 Preuve AI 的博客称 ChatGPT 会编造没有可追溯来源的市场规模数字，并称让 ChatGPT 打 1-10 分时几乎不会低于 5 分 — [preuve.ai blog](https://preuve.ai/blog/how-to-use-chatgpt-to-validate-a-startup-idea)
- 一篇 DEV Community 文章的标题即结论："AI queried 40 sources, still needed a human to tell it why the idea was bad" — [dev.to](https://dev.to/humanpagesai/ai-queried-40-sources-still-needed-a-human-to-tell-it-why-the-idea-was-bad-41b)
- 关于用 LLM "合成用户"替代访谈：arXiv 论文 PersonaCite（2026）指出基于提示词的 persona 常给出有说服力但无法追溯到证据的回答，其自身评估只是 14 位行业专家参与的形成性研究；芬兰瓦萨大学的一篇 HCI 批判性分析称许多用户研究者对合成用户持怀疑态度 — [arXiv 2601.22288](https://arxiv.org/html/2601.22288v1)，[osuva.uwasa.fi](https://osuva.uwasa.fi/handle/11111/19175)
- Radical Product 的博客认为 LLM persona 不适合探查心智模型，尤其是用户自己都还说不清需求的新品类，建议先做真人访谈 — [radicalproduct.com](https://www.radicalproduct.com/blog/synthetic-users-user-research)

### Inferences
- 防护措施集中解决的是"编造事实"（来源、标签、占位符、验证 agent），而"评分是否校准"几乎没人处理：claude-skills-founder 的 35 分和 startup-skill 的 10 分都由同一个模型主观给出，没有任何仓库提供评分与真实创业结果的对照数据。
- claude-skills-founder 的评测结果暗示：对强模型而言，这类 skill 的增量价值主要在**一致的结构、落盘位置和跨会话状态**，而不在"让模型更诚实"；后者模型自己大体已经做到。这对设计类似系统是个提醒——提示词层面的"诚实协议"收益可能有限，文件约定和状态管理才是差异点。
- 本组中没有任何仓库使用"合成用户 / 模拟访谈"来代替真人；凡涉及客户发现的（startup-skill、claude-skills-founder、pm-skills、marketingskills）都是生成访谈脚本并合成真人访谈记录。可以认为"AI 做桌面研究 + 人做访谈 + AI 做合成"是当前开源实现的共识分工。

### Gaps
- 没有找到 Hacker News 或 Reddit 上专门评测这 6 个仓库验证质量的讨论帖；搜索返回的主要是厂商博客和聚合页，因此"用户报告"层面的证据基本缺失。
- 没有找到把 AI 验证结论与真实创业结果（或与专业分析师结论）做对照的独立研究；也没有找到在同一组问题上比较合成用户访谈与真人访谈结论的受控研究。
- 上面"外部批评"一节的 4 条均未打开原文核实，引用时应降低权重或由后续调研补读。
- 没有核实 startup-skill 的 issue 区是否有用户反馈其市场规模数字不准或 gate 判断失误的案例。
