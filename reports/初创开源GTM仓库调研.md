# 开源 GTM 仓库各管一段，阶段裁决无人实现

截至 2026-11-10，没有任何一个开源仓库为初创者提供"全流程"的 GTM 支持：现有项目分成五种形态（营销 skill pack、上游验证流水线、outbound 自动化管线、公司 handbook / playbook、带 gate 的通用 agent 工作流），每种只管漏斗的一段。本报告选出六个方向各异的代表——`coreyhaines31/marketingskills`、`ferdinandobons/startup-skill`、`emotixco/claude-skills-founder`、`Othmane-Khadri/YALC-the-GTM-operating-system`、`ethanplusai/sellbird`、`PostHog/posthog.com`——逐个拆解后得到三个结论。第一，阶段间交接已经收敛为"约定路径上的 Markdown 文件"，而不是 API 或 schema。第二，反馈闭环全部停在单个渠道的战术变量上，**没有仓库实现"根据本阶段结果决定前进、停留还是回退"的跨阶段裁决**，唯一写出回退规则的是 PostHog 的一篇文章，而它不是可执行的工具。第三，早期创始人手里只有小样本定性信号，而现有闭环要么需要已接入的 CRM 和广告账户，要么需要统计显著性，对零起步团队基本不可用。这三处正是自建框架的切入点。Wow-GTM 已有的叙事策略页、七天周循环和 M1–M8 模块恰好覆盖了外部仓库最弱的部分（数字纪律、每笔钱的任务书、候选与确认的区分），缺的是阶段划分、量化门槛、机器可读的状态与实验日志。报告后半给出一个六阶段草案，并标明哪些门槛有出处、哪些是待定的设计假设。所有 star、license、提交日期都是调研当日的 GitHub API 读数；所有机制描述来自对仓库文本的阅读，**没有实际运行过任何一个 skill 或管线**。

## 五种形态各占一段，"全流程"仓库并不存在

这个品类在 2026 年 3 月前后集中出现，并且重心明显从 awesome-list 和多 agent demo 移到了"装进 Claude Code / Codex 的 skill 包"与"本地 CLI + SQLite + 人工审批队列"。startup-skill（03-06）、claude-skills-founder（03-10）、gstack（03-11）、pm-skills（03-01）的创建日期相差不到一个月（[startup-skill](https://github.com/ferdinandobons/startup-skill)、[claude-skills-founder](https://github.com/emotixco/claude-skills-founder)、[gstack](https://github.com/garrytan/gstack)、[pm-skills](https://github.com/phuryn/pm-skills)）；老一代的 SalesGPT 最后提交停在 2024-09-17（[SalesGPT](https://github.com/filip-michalsky/SalesGPT)），Marketing-for-Engineers 已归档（[Marketing-for-Engineers](https://github.com/goabstract/Marketing-for-Engineers)）。

按"管哪一段"划分，五种形态的覆盖范围互不重叠。下表每种形态列出调研中核验过的主要仓库，加粗的是本报告深入分析的六个。

| 形态 | 管哪一段 | 代表仓库（Stars / License / 最近提交，2026-11-10 读数） |
|---|---|---|
| 营销执行 skill pack | 定位上下文、内容、SEO、广告、邮件、发布 | **[marketingskills](https://github.com/coreyhaines31/marketingskills)**（59,454 / MIT / 11-10）；[anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins)（35,280 / Apache-2.0 / 11-09）；[goose-skills](https://github.com/gooseworks-ai/goose-skills)（1,311 / MIT / 11-06）；[aaron-marketing-skills](https://github.com/aaron-he-zhu/aaron-marketing-skills)（3,115 / Apache-2.0 / 11-10） |
| 上游验证与创始人 skill | 想法验证、访谈、ICP、竞品、定位 | **[startup-skill](https://github.com/ferdinandobons/startup-skill)**（1,279 / MIT / 07-01）；**[claude-skills-founder](https://github.com/emotixco/claude-skills-founder)**（807 / MIT / 11-03）；[gstack `/office-hours`](https://github.com/garrytan/gstack)（140,993 / MIT / 11-10）；[pm-skills](https://github.com/phuryn/pm-skills)（27,822 / MIT / 11-08） |
| GTM engineering 执行管线 | 找名单、enrichment、发送、回复分诊、CRM | **[YALC](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system)**（327 / MIT / 08-20）；**[Sellbird](https://github.com/ethanplusai/sellbird)**（5,015 / AGPL-3.0 / 11-08）；[OpenOutreach](https://github.com/eracle/OpenOutreach)（3,578 / GPL-3.0 / 11-09）；[Twenty](https://github.com/twentyhq/twenty)（60,715 / AGPLv3 为主 / 11-09） |
| Handbook / playbook | 阶段定义、门槛、模板、任务清单 | **[PostHog/posthog.com](https://github.com/PostHog/posthog.com)**（1,168 / 自定义双许可 / 11-10）；[GitLab handbook](https://gitlab.com/gitlab-com/content-sites/handbook)（156 / MIT 文件 + CC BY-SA 4.0 页脚 / 11-10）；[Gingiris](https://github.com/Gingiris/gingiris-opensource)（266 / MIT / 05-07）；[opensource.guide](https://github.com/github/opensource.guide)（15,792 / CC-BY-4.0 / 11-05） |
| 带 gate 的通用工作流（非 GTM） | 阶段、gate、状态、条件路由的引擎 | [spec-kit](https://github.com/github/spec-kit)（149,064 / MIT / 11-10）；[OpenSpec](https://github.com/Fission-AI/OpenSpec)（74,450 / MIT / 11-09）；[BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD)（55,188 / LICENSE 开头为 MIT，GitHub 识别为 NOASSERTION / 11-08） |

"端到端把 GTM 阶段、AI 引导和按结果自适应合在一起"的仓库，调研没有找到。八组关键词的 GitHub 仓库搜索（如 "gtm skills founder stage"、"lean startup agent validation"）全部零结果，"autonomous growth agent" 下 star 最高的仓库只有 3 个 star（[GitHub search](https://github.com/search?q=gtm+skills+founder+stage&type=repositories)、[TuitBot](https://github.com/aramirez087/TuitBot)）。结构上最接近目标形态的 [startup-playbook-skill](https://github.com/arturdeinis/startup-playbook-skill/blob/main/SKILL.md) 用一张表给出 10 个阶段和每阶段的 exit gate，并规定 "If the gate isn't met, the work is to meet it, not to move on"，但它只有 4 个 star，是静态知识而非状态机。这个"没有找到"的置信度是中等：检索只覆盖 GitHub 仓库的名称、描述和 topic，没有覆盖大合集内部的子目录、GitLab 或 skill 市场，而且中途有一批检索被限流。

选代表时有两类仓库必须先排除。一类是许可不允许复用的：`irinabuht12-oss/marketing-skills`（7,125 star）、`Cold-IQ/ColdIQ-s-GTM-Skills`、`slavingia/skills`（11,156 star）都没有 LICENSE 文件（[irinabuht12-oss](https://github.com/irinabuht12-oss/marketing-skills)、[ColdIQ](https://github.com/Cold-IQ/ColdIQ-s-GTM-Skills)、[slavingia/skills](https://github.com/slavingia/skills)）；`huaxialucaicaizi/ai-startup-skills` 明文禁止商用和上架第三方 skill 商店（[LICENSE](https://github.com/huaxialucaicaizi/ai-startup-skills/blob/HEAD/LICENSE)）；`deanpeters/Product-Manager-Skills` 是 CC BY-NC-SA 4.0（[repo](https://github.com/deanpeters/Product-Manager-Skills)）。另一类是 star 高但已停更的。star 数在这个品类里只能当弱信号：`Jakeschincariol/founder-skill` 有 2,960 star 但只有单日提交（[repo](https://github.com/Jakeschincariol/founder-skill)），GitHub stargazers 时间线接口返回 404，调研无法抽样检查任何仓库的 star 真实性。

## 六个代表仓库：结构、交接、闭环与许可

六个仓库的选取标准是方向和模式互不重复：一个执行层 skill pack、一个带硬 gate 的验证流水线、一个零起步创始人的事实账本、一个带实验数据模型的 GTM 工作台、一个全自动 outbound 管线、一个带回退规则的公司 handbook。下表先给出横向对比，随后逐个展开。

| 仓库 | Stars / License / 最近提交 | 覆盖阶段 | 交接机制 | 反馈闭环 | 主要弱点 |
|---|---|---|---|---|---|
| marketingskills | 59,454 / MIT / 2026-11-10 | 定位上下文到执行、分析、留存；验证薄弱 | 所有 skill 先读 `.agents/product-marketing.md` | 单渠道 loop + Learnings 表，人工批准后写入 | 无公司阶段、无阶段间 gate |
| startup-skill | 1,279 / MIT / 2026-07-01 | 想法到验证计划（8 个阶段） | 按阶段编号的目录树 + `PROGRESS.md` | 两道 gate、kill criteria、30 天计划末的 go/no-go | 四个多月无提交；token 消耗大；gate 可推迟 |
| claude-skills-founder | 807 / MIT / 2026-11-03 | 验证、策略、融资（14 个 skill） | `founder/` 文件夹 + `facts.md` + Reads/Saves 声明 | `status` 查过期与矛盾，不读运营指标 | 执行层几乎为零；评分由模型主观给出 |
| YALC | 327 / MIT / 2026-08-20 | ICP 框架、找人、qualification、多渠道 campaign | `framework.yaml` + capability registry | intelligence store：hypothesis → validated → proven | 开源版已停止迭代；依赖多个付费 provider |
| Sellbird | 5,015 / AGPL-3.0 / 2026-11-08 | 找公司到处理回复 | SQLite 状态 + 15 分钟 heartbeat | 回复分诊与报表，未见回灌 targeting | 强项在本地小商户；AGPL；依赖消费级订阅 |
| PostHog/posthog.com | 1,168 / `/contents/` 类 MIT / 2026-11-10 | 问题发现到 5 个 reference customer，再到规模化销售 | 无（文章与手册） | 文字版的"回退一级 / pivot"规则 | 不可执行；手册部分描述的是成熟公司 |

### marketingskills 用一份上下文文档串起 53 个 skill

marketingskills 是这个品类规模上断层领先的事实标准：**59,454 star、MIT、调研当天仍有提交**，最新 release 为 v2.14.9，由 Corey Haines 个人维护，贡献者 API 首页返回 60 人（[repo](https://github.com/coreyhaines31/marketingskills)、[releases](https://github.com/coreyhaines31/marketingskills/releases/latest)）。它的结构是 `skills/<name>/SKILL.md` 加 `references/` 和 `evals/`，CI 里有 validate-skill、regression-tests 等工作流（[workflows](https://github.com/coreyhaines31/marketingskills/tree/HEAD/.github/workflows)）。交接只有一条规则：README 写 "The `product-marketing` skill is the foundation — every other skill checks it first"，该 skill 维护 `.agents/product-marketing.md`，章节从 Product Overview、Target Audience 一直到 Learnings 和 Changelog，每次实质修改要递增版本号并写明 "what changed and why"（[README](https://github.com/coreyhaines31/marketingskills/blob/HEAD/README.md)、[product-marketing/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/product-marketing/SKILL.md)）。

它的闭环写在 `marketing-loops` 里，是全品类最规范的循环定义：每个 loop 必须填九项（Check cadence、Acts when、Purpose、Skills used、Loop body、Self-check、State / idempotency、Stop / bail-out、Output），状态落在 `.agents/loops/<loop-name>.json`，learning 只有在"已结束的测试或两次以上运行中出现的模式"支撑下才能晋升，并且 "added on approval, never written silently by a scheduled run"（[marketing-loops/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/marketing-loops/SKILL.md)、[loop-state.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/marketing-loops/references/loop-state.md)）。它也给自己划了边界："Loops maintain and optimize; they don't set positioning, invent campaigns, or make brand calls"。这句话精确地说明了它的缺口：**loop 只在既定定位下优化战术，不判断定位本身该不该重做**。弱点还包括默认产品已经存在（首次建文档时推荐从代码库自动起草），验证与访谈阶段只有一个 `customer-research`，53 个并列 skill 对新手有选择负担，README 里有较多商业导流。目录站 skills.sh 写 "73 skills" 而仓库当前是 53 个目录，两个数字不一致（[skills.sh](https://skills.sh/coreyhaines31/marketingskills)）。

### startup-skill 是唯一把真人访谈做成 gate 的流水线

startup-skill（**1,279 star、MIT、最近提交 2026-07-01**，v1.10.0）把想法验证写成一条线性流水线：`PRE-FLIGHT → INTAKE → BRAINSTORM → RESEARCH → [Research Gate] → CUSTOMER DISCOVERY → [Interview Gate] → STRATEGY → BRAND → PRODUCT → FINANCIAL → VALIDATION`（[startup-design/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/SKILL.md)）。产物落在按阶段编号的目录树里（`00-intake/` 到 `06-validation/`），根目录的 `PROGRESS.md` 支持断点续跑，每条主张带 `[Data]` / `[Estimate]` / `[Assumption]` / `[Opinion]` 标签。

两道 gate 是它最值得借鉴的地方。Research Gate 给出 Green / Yellow / Red，并要求不要把信号平均成不置可否的结论——一个致命缺陷可以压过五个积极信号。Interview Gate 是调研中见到的**唯一面向小样本的量化门槛**：5 人中 4 人以上在未经提示时确认核心问题、至少 2 人有行为信号（付过钱、搭过 workaround、主动搜索过）、且问题表述一致，才进入策略阶段；3 人或更少确认，或"所有人都说有意思但没有行为信号"，则暂停并建议 pivot、收窄或停止（[startup-design/SKILL.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/SKILL.md)）。它还配了一个独立的验证 agent 审计"同一来源被当成独立佐证"等七类问题（[verification-agent.md](https://github.com/ferdinandobons/startup-skill/blob/HEAD/startup-design/references/verification-agent.md)）。

弱点同样明确。gate 是建议性的：访谈可以选 "Defer and continue"，代价只是财务预测被标为 Stage A。仓库四个多月没有提交，README 自己提示 token 消耗很大，全流程产出 30 多份 Markdown 而没有机器可读的汇总（[README](https://github.com/ferdinandobons/startup-skill/blob/HEAD/README.md)）。流水线止于"验证计划"，不接任何执行和真实指标。

### claude-skills-founder 的价值在事实账本，不在评分

claude-skills-founder（**807 star、MIT、v2.4.0 于 2026-11-01 发布**，由 Emotix 公司维护）是最贴近零起步创始人的一个。14 个 skill 分三组：验证与调研、策略与增长、融资与指标（[README](https://github.com/emotixco/claude-skills-founder/blob/HEAD/README.md)）。全部跨 skill 约定集中在一份约 3KB 的 `shared/conventions.md`：`founder/facts.md` 只记创始人自己陈述的事实，一行一条并带日期和记录它的 skill；其余每个文件是某个 skill 的最新产出；每个 skill 声明 Reads / Needs / Saves to，结束时最多推荐两个后续 skill；外部数字必须带来源链接，否则写 "Estimate:" 或 "Not found"，创始人自己的指标绝不编造（[conventions.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/shared/conventions.md)）。`status` skill 只读不写，汇总已做工作的"年龄"、未解问题、过期项和两个文件对同一数字的矛盾（[status/SKILL.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/skills/status/SKILL.md)）。

`/validate-idea` 给出 7 维 35 分的评分卡和 Build / Pivot / Kill 裁决，并要求设计 3 个各限 2 周、200 美元以内的验证实验（[validate-idea/SKILL.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/skills/validate-idea/SKILL.md)）。但这个仓库最有信息量的是它公开的负面结果：以 Opus 为 agent 时，**10 个评测用例里有 8 个"装不装插件得分一样"**，唯一有实质差别的是新数字与已存数字矛盾时，只有装了插件才会更新 `facts.md`（3/3 对 0/3）；作者也明确说评测量的是"不编造、会复用"，不是验证结论对不对（[evals/README.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/evals/README.md)）。这个结果对自建框架的含义很直接：提示词层面的"诚实协议"在强模型上增量有限，**文件约定、落盘位置和跨会话状态才是差异点**。它的弱点是执行层（SEO、广告、外呼）基本没有，`status` 的输入只是文字产出而不是运营指标，评分完全由模型主观给出、没有校准数据。

### YALC 有最完整的实验数据模型，但开源版已停更

YALC（**327 star、MIT、最后提交 2026-08-20**）自称开源 Clay 替代品，CLI 优先、自托管、可在 Claude Code 内运行（[repo](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system)）。创始人用法是 `yalc-gtm start`，只问公司网址，抓站点合成一份 GTM framework，在本地页面逐节确认；之后用 `campaign:create --title … --hypothesis …` 建 campaign，`leads:qualify` 走 7-gate qualification。数据模型是 `~/.gtm-os/framework.yaml`（ICP、positioning、signals）加项目目录下的 `data/leads`、`data/intelligence`、`data/campaigns`；架构规则是 "Service → Provider → Skill. Never skip layers"，provider 通过声明式 YAML manifest 和 capability registry 扩展（[README](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system#architecture)）。

它入选是因为闭环设计：建 campaign 必须带假设，A/B variant 用 chi-squared 判胜负，结果写进 intelligence store。每条 intelligence 有 `category`、`insight`、`evidence[]`、`confidence_score`、`segment`、`supersedes` 字段，生命周期是 **Hypothesis（10–30 分，单次观察，"Do not use in prompts"）→ Validated（40–70 分，2 个以上独立证据）→ Proven（80–100 分，30 个以上数据点、跨 14 天以上、无反例）**（[data/intelligence/README.md](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system/blob/main/data/intelligence/README.md)）。在调研覆盖的执行管线里，这是唯一把"结果自动回写为后续生成可读取的知识"做成数据模型的。弱点是 README 明说此仓库是 "the first generation and the open-source one"，公司当前产品 Yalc 2.0 不在这个仓库；完整功能需要 Unipile、Crustdata、FullEnrich、Instantly 等多个付费 key。调研没有读源码确认 intelligence store 是否真的被 qualification 和内容生成的 prompt 读取，以上依据是 README 和 schema 文档的自述。

### Sellbird 把 outbound 做到回复处理，闭环止于对话

Sellbird（原名 Harvey，**5,015 star、AGPL-3.0、v0.4.0 于 2026-11-06 发布**，8 个月累计 209 个 PR）代表"确定性代码编排、模型不带工具"的执行管线（[repo](https://github.com/ethanplusai/sellbird)）。六个阶段是找公司（默认 OpenStreetMap 免费源）、从官网提取用户确认过的 buying signals、找决策人、验证邮箱、写信并发送、处理回复（[README](https://github.com/ethanplusai/sellbird#what-it-does)）。它不走模型 API key，而是调用本机已登录的 Claude Code 或 Codex 订阅，在禁用全部工具的空临时目录里隔离运行；15 分钟一次的 heartbeat 按确定性优先级行动：`handle replies > send campaigns > write campaigns > prospect > idle (analyze)`（[how-it-works.md](https://github.com/ethanplusai/sellbird/blob/main/docs/how-it-works.md)）。所有外发邮件默认停在 Outbox 等人工批准，另有一个不经模型的 pre-send check 拦截未填充的 merge tag 和不可投递地址（[README](https://github.com/ethanplusai/sellbird#nothing-sends-without-you)）。

闭环方面，它做到了回复的意图分类和起草答复，但 "scheduled re-observation so signal changes trigger outreach" 仍在 roadmap 的 Next 里（[roadmap.md](https://github.com/ethanplusai/sellbird/blob/main/docs/roadmap.md)），在其 skills 与 agents 文档中检索 learn、variant、experiment、feedback 均无命中。也就是说**转化数据不会自动改变下一轮找谁、写什么**。它的适用面也窄：文档称最强的是 5–50 人的本地小商户，对 B2B SaaS 的 ICP 未必适配；AGPL-3.0 意味着只适合作为独立进程调用；把消费级订阅用于自动化循环的合规性，文档自己提示要查服务商条款。作为对照，同类的 OpenOutreach 把找人和发送之间刻意设计成单向边界（"Leads leave; nothing comes back"），其作者对内置的 active learning 还主动声明 "it is not yet shown to beat picking at random"（[OpenOutFind](https://github.com/eracle/OpenOutFind)、[OpenOutreach](https://github.com/eracle/OpenOutreach#-how-it-works)）。

### PostHog 的 PMF game 是唯一写明回退规则的阶段模型

PostHog/posthog.com（**1,168 star、当天仍有 push**）不是工具，是公司公开的 handbook 和 founders 文章。LICENSE 分两段：`/contents/` 文件夹是 MIT 式授权，其余网站内容明确禁止复制（[LICENSE](https://github.com/PostHog/posthog.com/blob/master/LICENSE)）。它入选是因为 CEO James Hawkins 的《The Product-Market Fit Game》给出了调研中最完整的"带回退的阶段模型"：五级依次是找到重要问题、与用户交谈验证问题、让用户用上产品、让用户持续回来、拿下前 5 个 reference customer，并要求按顺序通关（[product-market-fit-game.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/product-market-fit-game.md)）。

这篇文章同时示范了三种门槛。时间盒型："If you spend two weeks at level 2, it may be time to pivot back to level 1"。结果型：一个付全价、按预期使用、愿意推荐的客户，做到五次即通关。可重复性检验加回退："Can you repeat one of the sales you made four more times? Then you've completed this level. If not, go back a level"；过不了某一级则是 "a sign you need to pivot your entire company"。同一仓库还有 ICP 四行表格模板（[who-we-build-for.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/who-we-build-for.md)）、四级发布分层（[product-announcements.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/marketing/product-announcements.md)）和 ACV 档位与成交难度的对应表（[startup-sales-strategy.md](https://github.com/PostHog/posthog.com/blob/master/contents/founders/startup-sales-strategy.md)）。弱点是内容散落在数百个文件里，没有单一的阶段索引；handbook 部分描述的是一家已有 "Over 500,000 teams" 的公司的现状（[how-we-get-users.md](https://github.com/PostHog/posthog.com/blob/master/contents/handbook/how-we-get-users.md)），不能直接套给零用户的创始人；它的经验明确偏开发者买家和 inbound；该 LICENSE 不是标准 SPDX 许可，正式复用前应由法务确认。

## 流程对比：交接靠文件约定，闭环停在单渠道战术

把六个仓库的流程并排放，覆盖的断层一目了然：上游三个（startup-skill、claude-skills-founder、PostHog 的前两级）止于"验证计划"或"定位文档"，下游三个（marketingskills、YALC、Sellbird）从"已有产品和 ICP"开始，中间"第一批真实用户的结果如何改写上游判断"这一段没有工具承接。

| 仓库 | 流程顺序 | 顺序强度 | 谁做前进决定 |
|---|---|---|---|
| startup-skill | Pre-flight → Intake → Brainstorm → Research → Research Gate → 访谈 → Interview Gate → Strategy → Brand → Product → Financial → Validation | 硬顺序，gate 可推迟 | 创始人，模型给红黄绿 |
| claude-skills-founder | 无固定顺序；每个 skill 声明 Reads，`status` 推荐下一个 | 弱 | 创始人 |
| PostHog PMF game | 问题 → 验证 → 使用 → 留存 → 5 个 reference customer | 硬顺序，带回退 | 创始人自判 |
| marketingskills | 先跑 product-marketing，其余按需；`marketing-plan` 内部 INIT → REVIEW → FINALIZE | 只有一条前置规则 | 人；loop 自动起草、人批准 |
| YALC | 合成 framework → 人工确认 → qualify → campaign（带假设）→ track → intelligence | 中，按命令推进 | 统计检验选 variant 胜者，人控制发送 |
| Sellbird | 找公司 → 信号 → 决策人 → 验证邮箱 → 写与发 → 处理回复 | 硬顺序，heartbeat 循环 | 确定性代码定优先级，人批准外发 |

### 交接机制收敛为三种文件约定

共享上下文的做法在这个品类里已经收敛。第一种是单一上下文文档，所有 skill 先读它，即 marketingskills 的 `.agents/product-marketing.md`。第二种是每个 skill 把产出写进约定文件夹、后续 skill 按声明读取，即 claude-skills-founder 的 `founder/` 和 startup-skill 的编号目录树。第三种是带所有权和权威顺序的注册表：aaron-marketing-skills 用 7 个 truth registry 加 HOT/WARM/COLD 记忆，并规定冲突时 consent 抑制优先于已接受的 registry、再优先于用户批准的决定（[memory-management/SKILL.md](https://github.com/aaron-he-zhu/aaron-marketing-skills/blob/HEAD/protocol/memory-management/SKILL.md)）。在已读文件范围内，**没有一个仓库输出 JSON 或严格 schema 的结果**，"机器可读"的只是文件路径约定；下游能消费的前提是下游也是知道去哪读的 LLM agent。

执行管线一侧有更硬的契约。OpenOutreach 的 `outfind find 50 --json | outsend` 用 JSON Lines 管道，一行一个 lead，CSV 列名对齐 Instantly 与 Smartlead 的导入器，且每个 lead 带一句 LLM 写的 `reason` 而刻意不给分数（[OpenOutreach README](https://github.com/eracle/OpenOutreach#-what-you-get-out)）。Anthropic 的 small-business 插件则专门写了一份 `chain-seams.md` 讲串联处的错误——"A chain is not its steps. It is the joins between them"——规则是总量只能作为 context 传下去，不能成为更窄口径的比率的分母，并举了全公司营收被当成广告回报分母、把 4.7× 算成 194× 的例子（[chain-seams.md](https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/small-business/shared/chain-seams.md)）。这条规则和 Wow-GTM 的"数字不准互相代替"是同一件事的两种写法。

### 现有闭环有三个共同约束，都可以直接沿用

闭环程度可以分级。单向执行的是多数 skill 包和 LangGraph 示例；回复分诊加报表的是 Sellbird、AgentSDR；用成本和结果做"是否扩量"人工决策的是 oneshot-gtm（它的 `handoff` 命令在扩量前检查回复和成交并 "say so when it is too early"，[README](https://github.com/oneshot-agent/oneshot-gtm#what-it-will-not-let-you-do)）；结果回写为后续可读知识的是 YALC。skill pack 一侧设计最完整的是 goose-skills：它每周把结束的测试判为 Win / Loss / Unclear，**对照实际发生的事给上周的建议打分**，写出本周的 kill / scale / hold，并检查是否触发 replan 阈值（[analyze-performance-call-and-learn](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/skills/marketing/analyze-performance-call-and-learn/SKILL.md)）；它的 outcomes-ledger 把交付的名单逐行记账、下次运行时询问结果，并规定 "under 50 contacted in a group → counts and what to watch only, no rates judged"（[outcomes-ledger](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/skills/marketing/outcomes-ledger/SKILL.md)）。goose-skills 没有入选六个代表，是因为它强依赖付费的 GooseWorks MCP，指令文本与专有工具耦合，且 2026-10-23 刚做过整库重写（[README](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/README.md)）；它适合借结构，不适合抄原文。

这些闭环有三个共同点：作用域是单渠道内的战术变量（素材、开场白、发帖格式）而不是 ICP、定位、定价模型；learning 写回共享记忆都要求人工批准；都设了样本量或显著性门槛来避免对噪声做反应。三点都应作为自建框架的设计约束保留。但门槛的量级对早期团队不适用：ericosiu 的 growth-engine 要求 "p < 0.05 AND ≥ 15% lift" 才把赢家写进 playbook（[growth-engine/SKILL.md](https://github.com/ericosiu/ai-marketing-skills/blob/HEAD/growth-engine/SKILL.md)），marketingskills 自己也说 "A weekly conversion-rate loop on 40 visitors/week is measuring noise"。早期需要的是基于访谈和前几十次外呼回复的定性决策规则，现成的只有 startup-skill 的 Interview Gate 和 goose 的一句读法（"many 'not relevant' → targeting, many 'wrong person' → titles"），而后者只改 playbook 自己的规则，不触发重跑上游阶段。

### 带数字的门槛只有少数几处，且适用面互不重叠

能直接写成机器可检查 gate 的量化门槛很少。First Round 的四级 PMF 表面向 B2B，从 Nascent 到 Developing 的门是客户数从 3–5 到 5–25、ARR 从 $0–$500K 到 $500K–$5M、NRR 至少 100%（[First Round: Levels of PMF](https://www.firstround.com/levels)）。Oxx 面向开源项目，用 monthly active creators 分档：20–50 为 PMF 早期信号，50–100 为 product-community fit 的强信号（[Oxx](https://www.oxx.vc/post/fastest-growing-open-source-startups)）。a16z 把开源公司分成 project-community fit、product-market fit、value-market fit 三段，并警告下载量可能是 vanity metric，但没有给阈值（[a16z](https://a16z.com/open-source-from-community-to-commercialization/)）。创始人销售的交棒点没有公认数字：BCV 的受访者都说是直觉判断，样本落在约 $0.5M–$1.5M ARR 之间（[BCV](https://baincapitalventures.com/insight/founders-dont-hire-aes-until-youve-figured-out-how-to-sell-yourselves/)）。Gingiris 给了开源发布的活动量目标（发布日 500+ star、首周 1,000+、每天 ≥100），但全是作者自述的经验值，且以 star 为核心指标（[Gingiris README](https://github.com/Gingiris/gingiris-opensource/blob/main/README.md)）。

这些门槛分三种类型——结果型、时间盒型、活动量型——框架应分别建模，否则容易像 Gingiris 那样把"努力程度"当成"验证结果"。它们也互不通用，B2B、消费品、开源项目需要先分流再套各自的表。还有一处值得警惕：Sean Ellis 的 40% "very disappointed" 被多个仓库直接采用（marketingskills 的 PMF 调查 playbook 即是，[interviews-and-surveys.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/customer-research/references/interviews-and-surveys.md)），但有文章指出过了 40% 仍没有 PMF 的假阳性案例（[Kromatic](https://kromatic.com/blog/false-positives-and-product-market-fit/)），它只适合当辅助信号。

### Gate 的工程实现要从软件工作流框架借

GTM 仓库里没有可复用的 gate 引擎，这部分要从通用工作流框架借。spec-kit 的声明式 workflow 有 14 种步骤类型，包括 `gate`（暂停等人批准，`on_reject` 可为 abort、skip、retry）、`if`、`switch`、`while`；gate 的裁决可以绑定到 workflow input，每次 run 有独立 ID 和可恢复的状态（[types.md](https://github.com/github/spec-kit/blob/main/docs/workflow-steps/types.md)、[overview.md](https://github.com/github/spec-kit/blob/main/docs/workflows/overview.md)）。OpenSpec 用 `schema.yaml` 里每个 artifact 的 `requires` 列表表达产物依赖，但完成判定只看文件是否存在（[schema-yaml.md](https://github.com/Fission-AI/OpenSpec/blob/main/docs-lab/reference/schemas/schema-yaml.md)）——这对 GTM 不够，一张任务书存在不代表它说清了"结果出来改哪个决定"。BMAD 的 reviewer gate 提供了内容级检查的写法：先跑确定性 lint，再把每个评审视角派给独立上下文的 subagent，并明确 "An inline self-check does not count"；它的 rubric 用 strong / adequate / thin / broken 四档，retrospective 把每条发现拆成"这一例怎么办"和"怎样防下一例"两个处置（[reviewer-gate.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/skills/bmad-architecture/references/reviewer-gate.md)、[acceptance-verdict.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/HEAD/skills/bmad-retrospective/references/acceptance-verdict.md)）。这些框架的路由都是"前进或中止"，按外部市场数据回退到更早阶段没有现成样例；spec-kit 的 `while` 加 `switch` 在语法上能表达，但需要自己写。

## 框架草案：六个阶段，每个 gate 给出前进、停留或回退

以下是本报告在调研基础上提出的设计草案，不是任何仓库的现成结论。它的核心只有一条：**每个阶段的 gate 必须同时写明前进条件、停留上限和回退目标**，三者缺一即视为 gate 未定义。阶段内部怎么执行可以自由组合现有开源件；框架自己只负责状态、证据核对和裁决。沿用 Wow-GTM 已有的词汇（任务书、指标字典、改路信号、候选页、履约），不另造一套。

### 阶段划分与每阶段的输入、产物、门槛

分流在最前面做一次：B2B 销售型、消费品、开源项目三条轨道在 S1–S3 共用结构，在 S5 套不同的量化表。下表中标"有出处"的门槛来自前文引用的来源；标"待定"的是本报告建议的默认形态，数值需要 Wow-GTM 自己用真实案例校准。

| 阶段 | 输入 | 产物 | 前进门槛 | 停留上限与回退 |
|---|---|---|---|---|
| S0 立账与分流 | 产品说明、已有访谈、销售记录、公开案例 | `facts.md`（只记当事人陈述，带日期）；轨道选择；指标字典初版（M8） | 当事人确认轨道与字典；缺失项写占位符而不补写（有出处：claude-skills-founder 的事实纪律） | 无回退；材料不足则停留 |
| S1 问题与需求证据 | S0 的事实账本 | 访谈记录与合成；假设表（untested / testing / validated / invalidated）；kill criteria | 5 次访谈中 4 人以上未经提示确认问题，至少 2 人有行为信号（有出处：startup-skill Interview Gate） | 时间盒两周，超时即回到问题选择（有出处：PostHog）；3 人或更少确认则不前进 |
| S2 押注与定位 | S1 的访谈证据 | 一页叙事策略（候选页 → 确认页）；ICP 与定位上下文文档；改路信号 | 当事人确认押注（Wow-GTM 已有的 gate）；内容级 rubric 无 broken 项（待定） | 证据不足只交候选页，停留；访谈证据被新事实推翻则回 S1 |
| S3 首次履约 | 确认页；ICP | 第一批手工获得的用户或客户记录；每笔花费一份任务书（M2）；实验日志 | 出现第一个付费（或团队书面说明为何此阶段用激活代替）且按预期使用的客户，并能重复（待定：重复次数；参照 PostHog 的"再重复四次"） | 回复以"不相关"为主则回 S2 重做 ICP，以"找错人"为主则留在 S3 改目标职位（参照 goose 的读法）；每组样本不足时只记数不判率（参照 goose 的 50 条规则，早期阈值待定） |
| S4 渠道学习环 | S3 的赢家（hook、受众、use case） | 七天周循环的周记录；市场表（M1）；渠道交接记录（M3）；单一瓶颈与下一笔任务书（M7） | 至少一个渠道连续数周按付费或激活口径可重复（待定：周数与量级） | 改路信号触发则回 S2；连续多周无赢家则停留并收窄，不加新渠道 |
| S5 可重复与放量 | S4 的可重复渠道 | 分轨道的阶段判定 | B2B：5 个以上客户、NRR 至少 100% 等（有出处：First Round L2）；开源：monthly active creators 20–50 起（有出处：Oxx）；消费品：**无可靠出处** | 不能重复同一种成交则回 S3（有出处：PostHog） |

S5 超出了 Wow-GTM 当前的服务对象（第一季还没有增长编制的团队），在草案里它只是出口边界，不是要建设的阶段。

### 裁决规则：三种结论，四条纪律

每次 gate 评审输出三选一：前进、停留、回退到指定阶段；过不了 S1 且无法收窄时是第四种结论，即整体 pivot。评审遵守四条从调研中提炼的纪律。其一，证据分级：当事人原话与行为证据高于模型的桌面研究，付费与激活高于注册与浏览，"Interest is not demand" 是 gstack 的写法（[phase-2a-startup-diagnostic.md](https://github.com/garrytan/gstack/blob/HEAD/office-hours/sections/phase-2a-startup-diagnostic.md)），也是 Wow-GTM 五条价值点的第一条。其二，不平均：一个致命缺陷压过多个积极信号。其三，样本门槛预先写好，不足时只记数、不判率、不改规则。其四，模型只提议，人裁决；规则与 learning 的任何修改都要人批准后才落盘。按 claude-skills-founder 的评测结论，框架不应把力气花在让模型"更诚实"的提示词上，而应花在状态和落盘上。

### 状态与实验日志的形态

状态用三类文件承载，全部放在仓库内的一个约定目录下，纯文本、可 diff、可被任意 agent 读取。以下是推断出的草图，字段取自前文引用的机制：产物依赖来自 OpenSpec 的 `requires`，gate 裁决来自 spec-kit 的 `options / on_reject`，实验字段来自 YALC 的 intelligence schema 和 goose 的 Win / Loss / Unclear，"结果改哪个决定"来自 Wow-GTM 的预算任务书。

```yaml
# gtm/state.yaml —— 当前处于哪个阶段、凭什么
track: b2b | consumer | oss
stage: S3
artifacts:
  - id: strategy-page
    path: docs/research/strategy/wow-gtm.candidate.json
    status: candidate | confirmed
    requires: [interview-synthesis]
gates:
  - stage: S2
    date: 2026-11-10
    verdict: advance | stay | back
    back_to: null
    evidence: [experiments:E-012, facts:L14]
    decided_by: <当事人>
reroute_signals:            # 改路信号，触发时回到哪个阶段
  - when: "下一笔预算仍说不清该停还是该加"
    back_to: S2
```

```json
// gtm/experiments.jsonl —— 一行一个实验，只追加
{"id":"E-012","stage":"S3","hypothesis":"…","metric":"paid",
 "decision_if_true":"加一轮同受众","decision_if_false":"回 S2 重做 ICP",
 "threshold":"预先写好","min_sample":20,"budget":200,"window_days":14,
 "result":{"contacted":23,"replied":4,"paid":1},
 "outcome":"win | loss | unclear","confidence":"hypothesis | validated | proven",
 "supersedes":null,"approved_by":"<人>"}
```

第三类文件是 `gtm/facts.md`，沿用 claude-skills-founder 的约定：一行一条事实，带日期与来源，新数字覆盖旧数字时保留记录。`metric` 字段的取值必须来自指标字典，这样"把注册写成付费"在写日志时就会被拒绝，而不是等到对外发文案时才发现。实验的三个限额（两周、200 美元、预先写明成功标准）取自 claude-skills-founder 的 `/validate-idea`；置信度的三级生命周期取自 YALC，但它的"30 个数据点、14 天"门槛是为有流量的 campaign 设的，早期阶段需要另定。

### 可复用的开源组件及许可注意事项

组合的原则是：宽松许可的文本与模板可以改编进仓库；copyleft 的程序只作为独立进程经 CLI、HTTP 或 MCP 调用；无 LICENSE 的一律不碰。这是一般性的许可判断，不是法律意见。

| 用在哪里 | 组件 | License | 用法与注意事项 |
|---|---|---|---|
| 阶段与 gate 引擎 | [spec-kit](https://github.com/github/spec-kit) workflow | MIT | 可直接用其 YAML 语法或引擎；run 状态文件的具体字段未读到 |
| 产物依赖图 | [OpenSpec](https://github.com/Fission-AI/OpenSpec) `schema.yaml` | MIT | 借 `requires` 的写法；"存在即完成"不够，需叠加内容检查 |
| gate 量表与复盘 | [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) reviewer gate、rubric、retrospective | LICENSE 开头为 MIT，GitHub 识别为 NOASSERTION | **复用前须读完整份 LICENSE**；调研只看了主分支（V7 alpha） |
| 事实账本与状态汇总 | [claude-skills-founder](https://github.com/emotixco/claude-skills-founder) `conventions.md`、`status` | MIT | 约 3KB，可直接改编 |
| S1 访谈 gate 与验证 agent | [startup-skill](https://github.com/ferdinandobons/startup-skill) | MIT | 借 gate 条件与标签体系；全流程过重，不必整体引入 |
| S1 逼问式诊断 | [gstack](https://github.com/garrytan/gstack) `/office-hours` | MIT | 六个 forcing questions 可作为 S1 入口 |
| S2 定位上下文、S4 循环规范 | [marketingskills](https://github.com/coreyhaines31/marketingskills) | MIT | 可按 skill 粒度安装或 submodule；单装一个 skill 不带依赖；赞助集成的复用要求未读 |
| 串联处的口径规则 | [knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) `shared/` | Apache-2.0 | 修改须标注改动并保留声明；与 MIT 内容混用时两类声明都要保留 |
| 结果台账的结构 | [goose-skills](https://github.com/gooseworks-ai/goose-skills) outcomes-ledger | MIT（所连 API 为付费服务） | 借结构不抄原文，文本与专有工具耦合 |
| 实验与知识的数据模型 | [YALC](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system) intelligence schema | MIT | 仓库已停止迭代，只借 schema |
| S3 找人与发送 | [OpenOutSend](https://github.com/eracle/OpenOutSend)（MIT）；[OpenOutFind](https://github.com/eracle/OpenOutFind)（GPL-3.0）；[Sellbird](https://github.com/ethanplusai/sellbird)（AGPL-3.0） | 混合 | copyleft 部分只作独立进程调用，不并入代码；JSON Lines 契约可作为通用中间格式 |
| 记录层 | [Twenty](https://github.com/twentyhq/twenty) | AGPLv3 为主，部分文件商业授权，SDK 与 CLI 为 MIT | open-core，需逐文件区分；MCP 的具体能力未核实 |
| 阶段门槛的文字来源 | [PostHog `/contents/`](https://github.com/PostHog/posthog.com/blob/master/LICENSE)（类 MIT）；[opensource.guide](https://github.com/github/opensource.guide)（CC-BY-4.0）；GitLab handbook | 混合 | PostHog 为非标准许可；GitLab 的仓库 LICENSE 是 MIT 而站点页脚是 CC BY-SA 4.0，适用边界未厘清，按 share-alike 处理更稳妥 |
| PMF 调查 | [Formbricks](https://github.com/formbricks/formbricks)（核心 AGPLv3）；[PostHog](https://github.com/PostHog/posthog)（`ee/` 外为 MIT） | 混合 | 只作外部服务使用；与 skill 的自动回灌集成未见现成实现 |

## 与 Wow-GTM 已有内容的衔接：补阶段、状态和门槛，保留数字纪律

Wow-GTM 现在是一条两层流程：一页可撤回的叙事策略，接七天 GTM 周循环（`docs/research/workflow.md`）。把它放进草案里，位置很清楚。叙事策略页和 `tools/noi-narrative-engineering` 是 S2 的执行器；workflow.md 第 5 步"没确认之前，渠道模块不开工"就是 S2 的前进 gate；第 7 步"改路信号触发时回到第 2 步"就是 S4 到 S2 的回退规则。七天周循环是 S4 的循环体，M1、M3、M4、M5、M6、M7 都在 S4 内运转。M8 指标字典和 M2 预算任务书要前移：字典在 S0 就建初版，任务书从 S3 的第一笔花费开始写，这和 `docs/research/series/00-operating-system.md` 建议的写作顺序（M8 → M2 在前）一致。

本地已有而外部仓库普遍没有的东西应当原样保留为 gate 的内容，而不是被通用框架稀释。"数字不准互相代替"对应 a16z 对 vanity metric 的警告和 Anthropic 的 chain-seams 规则，但写得更硬——方案应该拒绝生成把浏览、注册、付费混为一谈的文案。"每一笔钱有一份任务书、结果会改哪个决定"比 marketingskills loop 的 `Purpose` 和 `Acts when` 多了一个关键字段，也正是实验日志里 `decision_if_true / decision_if_false` 的来源。候选与已确认的区分、当事人原话与顾问推断的四类分写，对应 claude-skills-founder 和 startup-skill 的标签体系，本地的版本已经够用。

草案补的是五处缺口。第一是阶段：本地只有"叙事页 → 周循环"两层，S0、S1、S3 是空的，尤其是 S1 的访谈证据和 S3 的首次履约——候选页直接从案例材料跳到了渠道前的准备。第二是机器可读的状态：目前只有一份 `schema: 3` 的策略 JSON（`docs/research/strategy/wow-gtm.candidate.json`），任务书、指标字典、周漏斗和实验日志都还是散文描述。第三是 gate 的检查表：现在只有"说不清就不开支"的原则，没有逐项量表和强制暂停。第四是执行器：除叙事技能外没有任何 skill 或脚本，M1–M8 的系列文一篇都还没写。第五是客户类型分流：唯一的案例 Teamily 是 PLG 的团队产品，本地没有区分 B2B 销售型、消费品和开源项目。

有三个前提限制了这份草案的效力，需要在动手之前解决。其一，当前策略页的状态是"候选 · 材料薄 · 未经当事人确认"，按本地流程渠道模块不应开工，本报告提出的阶段设计同样处在这个未确认的前提之下。其二，整套操作系统从一个公司自报口径的案例推出，案例文件自己声明 32 倍的起点是 1 万注册、台湾排名外部无法复算（`docs/research/cases/2026-11-teamily-32x-omnichannel-gtm.md`）；外部方法论可以作为第二来源，但不能替代第二个案例。其三，`tools/noi-narrative-engineering` 的上游 `noi-liuchang/dont-storytell` 没有 LICENSE 文件，默认保留全部权利。如果 Wow-GTM 的产物要以开源形式分发，这个 submodule 不能当作可再分发的组件，只能作为可选的外部依赖，或者先取得作者授权；上游当前是否公开、作者是否打算补 LICENSE，本次没有核实。另外，本地材料没有说明 Wow-GTM 自己的商业模式、目标客户类型和交付形态（skill 包、CLI 还是文档），因此草案里"先做哪条轨道"无法由调研决定。

## 证据薄弱与未核实之处

以下几类结论的可信度低于正文其余部分，使用时应降权。

关于"不存在"的结论。"没有仓库实现跨阶段裁决"和"没有端到端的 GTM 阶段框架"依据的是 GitHub 仓库搜索和对头部仓库指令文本的阅读。检索不覆盖大合集内部的子目录、GitLab、npm 和 skill 市场；一批关键词检索（lean canvas 生成器、客户访谈合成工具等）因 API 限流没有拿到结果；`RefoundAI/lenny-skills` 和 `alirezarezvani/claude-skills` 的 GTM 相关 skill 只看了文件名。ericosiu 仓库里的 "ICP Learner" 和 `closed-loop-analytics-upgrade` 可能包含更接近"结果反哺 ICP"的逻辑，但没有打开。

关于机制是否真的生效。**没有运行任何一个 skill 或管线**，所有闭环、gate、交接的描述都来自指令文本和 README 自述。YALC 的 intelligence store 是否真被后续 prompt 读取、marketingskills 的 skill 在真实会话里是否会读 Learnings、goose 是否真会给上周建议打分，都没有验证。goose-skills 的 `run-memory`、`where-to-start`、`save-learning` 没有单独打开；gstack `/office-hours` 问完问题后是否给出明确的做或不做结论未核实；marketingskills `launch` skill 的 "Readiness Gate" 只核验了小节标题。

关于效果与数字。六个执行管线都没有找到独立第三方的实测评测，回复率、成本、数据覆盖率全部是维护者自述；Gingiris 的 star 目标和业绩是作者自述，其 "Community Success Stories" 表目前是空的。star 真实性无法验证，Franco（692 star / 389 fork）和 oneshot-gtm（585 star / 11 fork）的比例偏离常态。没有找到任何把 AI 验证结论与真实创业结果对照的独立研究，两个评分卡（35 分制和 10 分制）都没有校准数据。

关于门槛的出处。Sean Ellis 40% 的原文在付费墙后，本次引用的是二手来源；AARRR 的原始幻灯片没有打开，报告因此没有采用它；Customer Development 四步和 Bullseye 框架只有二手摘要，同样没有写进门槛表。消费品轨道没有可靠的量化门槛。"star 到活跃用户到付费客户"的转化基准、开源项目何时开始变现的数字门槛，在所有核验过的仓库里都不存在。草案表格中标"待定"的阈值是本报告的设计假设，没有外部出处。

关于许可。多数 license 取自 GitHub API 的 SPDX 识别结果，没有逐个读 LICENSE 正文；BMAD 的 LICENSE 只读了开头；PostHog `/contents/` 是非标准许可；GitLab handbook 的 MIT 与 CC BY-SA 4.0 的适用边界未厘清；draftdev checklist 的 MIT 只在 README 里声明；蒸馏自畅销书的 skill 仓库（wondelai、founder-playbook）是否涉及原书版权没有核查。

## Conclusion

这次调研改变的判断是：自建框架的工作量不在内容上，而在编排层。定位模板、循环规范、访谈 gate、事实账本、实验 schema、gate 引擎都有 MIT 或 Apache-2.0 的现成件，拼起来就能覆盖草案里八成的结构；真正要自己写的只有三样——阶段间的回退规则、适用于几十条样本的定性裁决规则、以及把指标字典嵌进实验日志的那层校验。前两样没有任何开源先例，第三样是 Wow-GTM 已有纪律的直接延伸，也是它相对所有调研对象最明确的差异点。

由此得到的下一步顺序与外部仓库的惯常路径相反：不是先接渠道和数据源，而是先让一个真实团队用纯文本的 `state.yaml` 和 `experiments.jsonl` 走完 S0 到 S3，用这一次的记录去校准表中标"待定"的阈值。claude-skills-founder 的评测已经说明，强模型下 skill 文本本身带来的增量很小；值得投入的是状态如何落盘、证据如何核对、谁在什么时候被强制停下来做一次判断。在第二个案例和当事人确认到位之前，这份草案和它所依托的候选策略页一样，是一个可撤回的选择。
