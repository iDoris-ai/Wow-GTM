# 阶段门控与编排：GTM 阶段模型 × 开源 agent 工作流框架 × 本地材料

调研日期：2026-11-10。仓库的 star / license / 最近推送时间均为当日 `gh api repos/<owner>/<repo>` 的返回值。标注「经搜索摘要」的条目没有打开原文全文，可信度低于直接抓取的条目。

## 关键问题 1：GTM 各阶段之间被广泛使用的量化门槛是什么，谁提出的？

### Takeaway
真正带数字的门槛只有少数几处：Sean Ellis 的 40%「very disappointed」、First Round 的四级 PMF 基准表（客户数 / ARR / NRR / 毛利率 / burn multiple / regretted churn）、Oxx 的开源「月活 creator」分档，以及创始人销售交棒时的经验值（约 $0.5M–$1.5M ARR）。Lean Startup、Customer Development、a16z 的开源三段 fit 给的是阶段定义和该看哪个指标，没有给阈值。

### Cited Findings

**First Round「Levels of PMF」（B2B，四级，数字最完整）**
- 四级为 Nascent / Developing / Strong / Extreme，页面日期印作 "4.8.2024"，未署个人作者 — [First Round: Levels of PMF](https://www.firstround.com/levels)
- 各级基准（原文数字）：

  | 指标 | L1 Nascent | L2 Developing | L3 Strong | L4 Extreme |
  | --- | --- | --- | --- | --- |
  | 典型阶段 | pre-seed / seed | Seed / Series A | Series A/B/C | Series C 及以后 |
  | 团队 | <10 人 | 至多 20 人 | 30–100 人 | 100+ 人 |
  | 客户数 | 3–5 | 5–25 | 25–100 | 100+ |
  | ARR | $0–$500K | $500K–$5M | $5–25M | $25M+ |
  | NRR | 无（尚无续约） | 至少 100% | >110% | >120% |
  | 毛利率 | N/A | 不低于 50% | 60–70%+ | 80%+ |
  | Burn multiple | N/A | 不差于 5X | 1–3X | 0–1X |
  | Regretted churn | 无 regretted churn | 10–20% | <10% | <10% churn |

  — [First Round: Levels of PMF](https://www.firstround.com/levels)
- 三个衡量维度：Satisfaction（"How happy are customers with the product?"）、Demand（"lines out the door"）、Efficiency（"Can the product grow repeatably and scale effectively?"）；四个可调杠杆 4P：Persona、Problem、Promise、Product — [First Round: Levels of PMF](https://www.firstround.com/levels)
- 该页没有给增长率基准，增长数字只出现在虚构的复合案例里（如 L3 "projecting 3x growth in ARR"） — [First Round: Levels of PMF](https://www.firstround.com/levels)
- Todd Jackson 在 Lenny's Podcast 里说大约 60% 的公司过不了 L2（经搜索摘要，未读逐字稿） — [Lenny's Newsletter: A framework for finding product-market fit](https://www.lennysnewsletter.com/p/a-framework-for-finding-product-market)

**Sean Ellis 40% 测试**
- 「The Startup Pyramid」是 Ellis 2009 年的文章，2025-02-10 重发在 Substack，他称这是自己最受欢迎的一篇；正文在付费墙后，本次没读到 — [Sean Ellis: The Startup Pyramid](https://seanellis.substack.com/p/the-startup-pyramid)
- Ellis 在 Venture Hacks 访谈中的说法：超过 40% 的人回答 "very disappointed" 他倾向于认为已找到 PMF，低于则没有（经搜索摘要） — [Venture Hacks: Sean Ellis interview](https://venturehacks.com/sean-ellis-interview)
- 失败模式：有创始人报告过了 40% 仍没有 PMF；低于 40% 大概率没有，高于不保证有 — [Kromatic: Why the 40% Test Gives False Positives](https://kromatic.com/blog/false-positives-and-product-market-fit/)

**Lean Startup（Eric Ries）**
- 核心循环：把想法做成产品、度量客户反应、再学习决定 pivot 或 persevere；pivot 的定义是 "a structural course correction to test a new fundamental hypothesis about the product, strategy and engine of growth" — [The Lean Startup: Principles](https://theleanstartup.com/principles)
- 判据是定性的：度量显示是否在 "moving the drivers of the business model"，没动就是 pivot 信号；度量必须用能说明因果的 "actionable metrics"。该页没有数字阈值 — [The Lean Startup: Principles](https://theleanstartup.com/principles)

**Customer Development（Steve Blank）**
- 四步：customer discovery → customer validation → customer creation → company building，出自 2005 年的 *The Four Steps to the Epiphany*；validation 检验商业模式是否 repeatable and scalable，不成立就退回 discovery（即 pivot）（经搜索摘要） — [Wikipedia: Customer development](https://en.wikipedia.org/wiki/Customer_development)

**Traction / Bullseye（Weinberg & Mares）**
- 19 个获客渠道；三环：外环头脑风暴、中环收窄测试、内环只押正在起作用的那一个；「50% 规则」指产品与 traction 各占一半时间（全部来自二手摘要，且各摘要对步骤数说法不一，3/4/5 步都有） — [Faster Than Normal: Bullseye Framework](https://fasterthannormal.co/mental-models/bullseye-framework)

**Lenny Rachitsky：前 1000 个用户（消费品）**
- 2020-05-12 发布；七种策略：线下去目标用户所在地、线上去目标用户所在地、邀请朋友、制造 FOMO、借助 influencer、媒体报道、上线前建社区 — [Lenny's Newsletter: How the biggest consumer apps got their first 1,000 users](https://www.lennysnewsletter.com/p/how-the-biggest-consumer-apps-got)
- 原话："Most startups found their early users from just a single strategy."、"No one found success from more than three."；选策略前要先窄定义目标用户；"The tactics that you use to get your first 1,000 users are very different from your next 10,000." — [同上](https://www.lennysnewsletter.com/p/how-the-biggest-consumer-apps-got)
- 文内自相矛盾：Product Hunt 和 Instagram 各自出现在四种策略下，与「没人超过三种」不符 — [同上](https://www.lennysnewsletter.com/p/how-the-biggest-consumer-apps-got)

**创始人销售 → 可重复销售**
- Bain Capital Ventures（Joe DiMento，2026-05-07）：没有固定指标，受访创始人都说是直觉判断，前提是创始人销售已显示可重复。Jesse Zhang（Decagon）："You should only hire if founder sales are going well and you feel like it's getting repeatable." — [BCV: Founders: Don't hire AEs until you've figured out how to sell yourselves](https://baincapitalventures.com/insight/founders-dont-hire-aes-until-youve-figured-out-how-to-sell-yourselves/)
- 同文数字：Decagon 两位创始人无其他销售资源做到 $1M ARR；Daylight 创始人以亲手卖出第一个 $1M 作为 PMF 信号；Mintlify 约 $1.5M ARR 才招第一个 AE，事后认为 $500K 就可以，并把 AE quota 定在 $500K 而非常见的 $1.2M — [同上](https://baincapitalventures.com/insight/founders-dont-hire-aes-until-youve-figured-out-how-to-sell-yourselves/)
- 同文失败模式：用招 AE 来修创始人自己卖不动的问题；等太久导致漏回复、丢单；早期 quota 定太高，AE 分不清问题在自己还是在 pipeline — [同上](https://baincapitalventures.com/insight/founders-dont-hire-aes-until-youve-figured-out-how-to-sell-yourselves/)

**开源 / COSS 三段 fit**
- a16z（Peter Levine、Jennifer Li，2019-10-04）：project-community fit（开发者社区主动贡献，看 "GitHub stars, commits, pull requests or contributor growth"）→ product-market fit（被用户采用，看 "downloads and usage"）→ value-market fit（找到客户愿意付费的价值主张，看收入） — [a16z: Open Source: From Community to Commercialization](https://a16z.com/open-source-from-community-to-commercialization/)
- 同文漏斗四段及指标：Awareness & Interest（注册与下载）→ Consideration（产品分析预测转化）→ Evaluation & Intent（SQL）→ Purchase & Expansion（自助 bottom-up 与销售 top-down 两条）；并警告下载量可能是 vanity metric — [同上](https://a16z.com/open-source-from-community-to-commercialization/)
- 同文三种失败：有 PMF 没有 value-market fit（用户不变买家）；开源增长落后于企业销售；商业版把太多东西闭源，损害开发者信誉、项目枯萎。文内唯一的转化数字是示例性的（100 个用户转 5 个就按 5% 建模），不是基准 — [同上](https://a16z.com/open-source-from-community-to-commercialization/)
- Oxx（Archit Rathi，2021-11-29）用「monthly active creators」（开 issue、评论、提 PR、commit 的人）分档：20–50 为 PMF 早期信号，50–100 为 product-community fit 的强信号，100–200 为产品/市场/社区 fit 俱佳，>200 为规模期；"50 is the minimum creator count seen to raise a >$20m growth round." — [Oxx: Open Source Software: Measuring Product-Community Fit](https://www.oxx.vc/post/fastest-growing-open-source-startups)

### Inferences
- 可以直接写成机器可检查 gate 的只有三类：Ellis 40%（需要问卷样本）、First Round 表（B2B SaaS，L1→L2 的门是 5 个以上客户、$500K ARR、NRR≥100%）、Oxx creator 分档（开源项目，GitHub API 可算）。其余方法论只能写成「必须回答的问题 + 人工裁决」式的 gate。
- 这些门槛适用面互不重叠：First Round 表是 B2B；Lenny 七策略是消费品；Oxx 和 a16z 是开源。面向「从零开始的创始人」的框架需要先分流（B2B / 消费 / 开源），再套对应的 gate，不能用一张表。
- 多个来源在同一点上一致：不要用容易统计的数代替阶段结论。a16z 警告下载量，Lean Startup 要求 actionable metrics，Kromatic 指出 40% 会假阳性。这和本地项目 M8「指标字典」的立场相同（见关键问题 4）。
- 创始人销售交棒没有公认数字，BCV 的样本落在 $0.5M–$1.5M ARR 之间且受访者自己称是直觉判断；写成 gate 时更适合用「可重复性证据」（固定的首通话脚本、合格线索稳定转入下一阶段）而不是 ARR 线。

### Gaps
- AARRR：本次没有打开 Dave McClure 2007 年「Startup Metrics for Pirates」的原始幻灯片，五段定义和任何阈值都未核对，报告里若要引用需另查原件。
- Sean Ellis 40% 的原文表述（Startup Pyramid 正文、他所说的样本基数）在付费墙后；「约 100 家创业公司对标」的说法只在 Typeform 等二手文章里出现，未核实。
- Bullseye 没读到书或作者本人的页面，"critical path" 的定义没找到任何可用来源；Customer Development 各步的明确退出条件也只有书里有，本次未取到。
- First Round 表没有增长率门槛，也没有消费品版本。Lenny 关于 PMF 留存基准的文章本次未查。
- 「project-community fit」在不同作者处用词不一致（Bill Chambers 指出 a16z 更早的文章用过 product-user fit），未逐一比对。

## 关键问题 2：哪些开源 agent 工作流框架的 gate / state / 自适应路由机制最可复用，许可证是什么？

### Takeaway
最可直接移植的是 spec-kit 的声明式 workflow 引擎（`gate` / `if` / `switch` / `while` 步骤 + 可恢复的 run 状态，MIT）和 OpenSpec 的 `schema.yaml` 产物依赖图（MIT）；BMAD 的 reviewer gate 与 retrospective 提供了评审量表和「结果回流到流程」的写法（LICENSE 正文是 MIT，GitHub 识别为 NOASSERTION）。marketingskills 是唯一在营销领域把循环、状态、停止条件写成规范的仓库（MIT）。

### Cited Findings

**仓库核对（2026-11-10）**

| 仓库 | Stars | License | 最近推送 | 备注 |
| --- | --- | --- | --- | --- |
| [github/spec-kit](https://github.com/github/spec-kit) | 149,064 | MIT | 2026-11-10 | |
| [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) | 74,450 | MIT | 2026-11-09 | |
| [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | 55,188 | GitHub 识别为 NOASSERTION；LICENSE 文件开头是 "MIT License, Copyright (c) 2025 BMad Code, LLC" | 2026-11-08 | 稳定版 v6.12，主分支是 V7 preview alpha |
| [obra/superpowers](https://github.com/obra/superpowers) | 315,255 | MIT | 2026-11-03 | |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 59,454 | MIT | 2026-11-10 | |
| [gsd-build/get-shit-done](https://github.com/gsd-build/get-shit-done) | 64,161 | MIT | 2026-05-31 | 已 archived |
| [eyaltoledano/claude-task-master](https://github.com/eyaltoledano/claude-task-master) | 28,336 | NOASSERTION | 2026-04-28 | 未深入 |

**spec-kit：声明式 workflow + 人工 gate + 条件分支**
- 内置 workflow `speckit` 的步骤是 specify → `review-spec`(gate) → plan → `review-plan`(gate) → tasks → implement；gate 写法为 `type: gate`、`options: [approve, reject]`、`on_reject: abort` — [workflows/speckit/workflow.yml](https://github.com/github/spec-kit/blob/main/workflows/speckit/workflow.yml)
- 步骤类型共 14 种，含 `gate`（暂停等人批准）、`if`、`switch`、`while`、`do-while`、`fan-out`、`fan-in`、`workflow`（调用子 workflow） — [docs/workflow-steps/types.md](https://github.com/github/spec-kit/blob/main/docs/workflow-steps/types.md)
- 自适应路由的原生写法：`prompt` 步骤设 `capture: true` 让模型只回 READY 或 BLOCKED，下一步用 `type: if` + `condition: "{{ steps.verdict.output.stdout | contains('READY') }}"` 决定是否进入 plan — [docs/workflow-steps/types.md](https://github.com/github/spec-kit/blob/main/docs/workflow-steps/types.md)
- gate 在交互终端上提问，否则暂停；`verdict_input` 可把裁决绑定到一个 workflow input，用 `specify workflow resume <run_id> --input spec_verdict=approve` 续跑；`on_reject` 可为 abort、skip、retry — [docs/workflow-steps/types.md](https://github.com/github/spec-kit/blob/main/docs/workflow-steps/types.md)
- 每次 run 有独立 ID 和状态目录，已完成的步骤重放、未完成的从持久化状态继续；`specify workflow status <run_id>` 查看 — [docs/workflows/overview.md](https://github.com/github/spec-kit/blob/main/docs/workflows/overview.md)
- 仓库 description 已改为 "Toolkit to help you get started with SDD or any other process"，并有社区 workflow / step / preset / extension 的 catalog 机制 — [github/spec-kit](https://github.com/github/spec-kit)
- 模板目录含 `checklist-template.md`、`constitution-template.md`，命令含 `clarify`、`analyze`、`checklist`、`converge` — [templates/](https://github.com/github/spec-kit/tree/main/templates)

**OpenSpec：产物依赖图即状态**
- `schema.yaml` 的顶层字段为 `name`、`version`、`artifacts`、`apply`；每个 artifact 有 `id`、`generates`（路径或 glob）、`template`、`instruction`、`requires`（必须先完成的 artifact ID 列表） — [docs-lab/reference/schemas/schema-yaml.md](https://github.com/Fission-AI/OpenSpec/blob/main/docs-lab/reference/schemas/schema-yaml.md)
- 完成判定只看文件是否存在："OpenSpec checks whether the output exists. It doesn't read the file to decide whether the artifact is complete." — [同上](https://github.com/Fission-AI/OpenSpec/blob/main/docs-lab/reference/schemas/schema-yaml.md)
- 默认 schema `spec-driven` 的产物链是 proposal → specs → design → tasks，`apply` 段为 `requires: [tasks]`、`tracks: tasks.md` — [schemas/spec-driven/schema.yaml](https://github.com/Fission-AI/OpenSpec/blob/main/schemas/spec-driven/schema.yaml)
- schema 可按项目自定义，查找顺序为项目 `openspec/schemas/<name>/` → 用户目录 → 包内置 — [同上 schema-yaml.md](https://github.com/Fission-AI/OpenSpec/blob/main/docs-lab/reference/schemas/schema-yaml.md)
- OPSX 的立场是 "Actions, not phases"：`/opsx:propose`、`explore`、`apply`、`update`、`sync`、`archive`，扩展档再加 `new`、`continue`、`ff`、`verify`、`bulk-archive`、`onboard` — [docs/opsx.md](https://github.com/Fission-AI/OpenSpec/blob/main/docs/opsx.md)
- 「workflow run 如何执行」的架构页还是空骨架，标注 WIP — [docs-lab/reference/architecture/workflow-runs.md](https://github.com/Fission-AI/OpenSpec/blob/main/docs-lab/reference/architecture/workflow-runs.md)

**BMAD-METHOD：按风险缩放的评审 gate + 回流**
- README 的交付环：Clarify → Plan → Build and verify → "Learn and adjust loops back to Plan"；"the process sizes itself to the work"，小改动直接进 build — [README](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/README.md)
- Reviewer Gate：先跑确定性 lint 脚本，再把每个评审视角作为并行 subagent 派出，各自把全文写到 `reviews/review-{lens}.md`，只回传裁决 + 2–5 条要点；明确 "An inline self-check does not count: the independent context is the point"；gate 的轻重随风险缩放，但配置里的 `finalize_reviewers` 是不可挑拣的下限 — [skills/bmad-architecture/references/reviewer-gate.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/bmad-architecture/references/reviewer-gate.md)
- 发现分级呈现（一句话裁决，然后 critical + high，其余折叠），每条四种处置：autofix、discuss、defer、ignore — [同上](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/bmad-architecture/references/reviewer-gate.md)
- Retrospective 的第 4 阶段给每条发现两个独立处置：「这一例怎么办」（fix now / defer / accept as-is）和「怎样防下一例」（改 spec 措辞、拆分粒度、补 gate，或不改）；subagent 的发现视为未核实报告，引用前要回原始来源复核；技能只提议，由人决定执行 — [skills/bmad-retrospective/references/acceptance-verdict.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/bmad-retrospective/references/acceptance-verdict.md)
- 状态载体：`_bmad/custom/config.user.toml` 的 `active_initiative` 指向 `output_folder` 下的 `initiative-<slug>/` 文件夹，文件 frontmatter 含 `type`、`title`、`parent` — [skills/bmad/references/initiative.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/bmad/references/initiative.md)
- 文档模板自带评分量表：`rubric-proposal.md` 按五个维度打 strong / adequate / thin / broken，产出两句话裁决 + 三条最重要的修正；模板 frontmatter 有 `status`、`rubric`、`facilitation_order`，正文注释里写 "done when" — [skills/bmod-founder/doc-templates/rubric-proposal.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/bmod-founder/doc-templates/rubric-proposal.md)、[template-pitch-deck.md](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/bmod-founder/doc-templates/template-pitch-deck.md)
- BMAD 有一个 Founder 模块，但安装后的提示是 "Ask bmad-facilitate for a proposal (a grant, a bid, a funding request) or a pitch deck"，只管文档，不含 GTM 阶段 — [skills/bmod-founder/bmod.toml](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/skills/bmod-founder/bmod.toml)

**superpowers：写在技能正文里的硬 gate**
- `brainstorming` 技能含 `<HARD-GATE>` 块："Nothing gets built until your human partner approves the design doc"，并附一张「常见借口 → 反驳」表（如口头说 sounds good 不等于批准了没写出来的设计文档） — [skills/brainstorming/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md)
- 该技能的 description 把适用范围写到了软件之外："in software or out of it (a talk, a business, a renovation)" — [同上](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md)
- `verification-before-completion` 有 "The Iron Law" 和 "The Gate Function" 两节，要求用逐行 checklist 核对需求而非以测试通过代替 — [skills/verification-before-completion/SKILL.md](https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md)
- 共 15 个技能，链条为 brainstorming → writing-plans → executing-plans / subagent-driven-development → requesting-code-review → finishing-a-development-branch；靠 `hooks/session-start` 注入入口技能 — [obra/superpowers](https://github.com/obra/superpowers)

**marketingskills：营销领域的循环规范**
- 共享上下文文件 `.agents/product-marketing.md` 是所有技能的前置："every other skill checks it first" — [README](https://github.com/coreyhaines31/marketingskills/blob/main/README.md)
- `marketing-loops` 规定每个循环必须填九项：Check cadence、Acts when、Purpose、Skills used、Loop body、Self-check、State / idempotency、Stop / bail-out、Output；"a loop missing a stop condition, a self-check, or its state handling is a liability" — [skills/marketing-loops/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/main/skills/marketing-loops/SKILL.md)
- 人工检查点规则：自动起草可以，自动发布或自动挪预算必须过人，除非用户明确授权并设了上限；信号太稀疏不该建循环（"A weekly conversion-rate loop on 40 visitors/week is measuring noise"）；没人据此行动的 vanity loop 应删除 — [同上](https://github.com/coreyhaines31/marketingskills/blob/main/skills/marketing-loops/SKILL.md)
- 节奏要匹配信号变化速度（排名周级、广告素材疲劳 2–3 天、激活漏斗周级、流失信号日级），过频是最常见的失败模式 — [同上](https://github.com/coreyhaines31/marketingskills/blob/main/skills/marketing-loops/SKILL.md)
- `ab-testing` 的纪律：先写假设、预先定样本量、不中途偷看提前停 — [skills/ab-testing/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/main/skills/ab-testing/SKILL.md)

### Inferences
- 四种 gate 实现可以按强度排序：OpenSpec（文件存在即通过）< superpowers（技能正文里的禁令 + 人批准）< spec-kit（引擎强制暂停，裁决可绑定输入）< BMAD（确定性 lint + 独立上下文的多视角评审 + 分级处置）。GTM 的 gate 需要的是「证据是否够」的判断，更接近 BMAD 的量表 + spec-kit 的强制暂停组合。
- 「上一阶段结果改变下一阶段」在这些框架里有三种形态：spec-kit 的 `if/switch` 读上一步输出；BMAD retrospective 把发现分成「修这一例」和「改流程」；marketingskills 的 `Acts when` 阈值。GTM 需要第四种它们都没有的：按外部市场数据（漏斗数字）回退到更早阶段，而不是只前进或中止。spec-kit 的 `while` + `switch` 在语法上能表达回退，但没有现成样例。
- 一个可行的 GTM 状态文件可以拼自现有机制（以下是推断出的草图，不是任何仓库的现成 schema）：OpenSpec 式的 `artifacts[].requires` 表达阶段产物依赖；spec-kit 式的 `gate.options / on_reject / verdict_input` 记录人工裁决；marketingskills 的九项循环字段描述每周循环；BMAD 式的 `status` frontmatter 和 `done when` 注释放在每个产物模板里；再加一个本项目已有的「改路信号」字段，指明触发时退回哪个阶段。
- 许可上，spec-kit、OpenSpec、superpowers、marketingskills 都是 MIT，可直接复用代码与模板。BMAD 的 LICENSE 正文是 MIT，但 GitHub 没识别成标准 MIT，说明文件里有附加内容（本次只读了前 400 字符），复用前应读完整份 LICENSE。
- OpenSpec 的「存在即完成」对 GTM 不够：一张预算任务书存在不代表它说清了「结果出来改哪个决定」。需要在其上叠加内容级检查。

### Gaps
- spec-kit 的 run 状态文件具体字段和落盘路径没读到（只确认了「每个 run 有独立 ID 和状态目录」）。
- BMAD v6.12 稳定分支里的 workflow 状态文件和 implementation-readiness 检查没有核对；本次只看了主分支（V7 alpha），其结构在发布前可能还会变。
- BMAD LICENSE 的后半部分（可能的商标或附加条款）没读。
- superpowers 没有持久化状态文件的证据，本次只 grep 了两个技能，没有通读全部 15 个。
- gsd（已 archived）和 claude-task-master 的状态机制没有展开。

## 关键问题 3：是否已有开源仓库端到端地把 GTM 阶段 + AI 引导 + 按结果自适应结合起来？

### Takeaway
没有找到。现有仓库分成两堆：一堆是不分阶段的营销 / GTM 技能合集，一堆是带 gate 的软件开发工作流；把「创始人当前处在哪个 GTM 阶段、过门证据是什么、数据回来后改走哪条路」做成状态机的开源项目，本次检索没有命中。

### Cited Findings
- GitHub 仓库搜索 "product-market fit skill claude"、"startup founder skills claude"、"lean startup agent validation"、"gtm skills founder stage"、"startup validation skills claude code"、"growth loop agent experiment log"、"founder os claude skills"、"pmf skills agent" 八组关键词全部零结果（2026-11-10，`gh search repos`） — [GitHub repository search](https://github.com/search?q=gtm+skills+founder+stage&type=repositories)
- "autonomous growth agent" 的结果中 star 最高的是 [aramirez087/TuitBot](https://github.com/aramirez087/TuitBot)（3 stars，MIT，2026-06-22），是针对 X 的单渠道 CLI；其余均为 0 star — [GitHub search: autonomous growth agent](https://github.com/search?q=autonomous+growth+agent&type=repositories)
- "growth experiment agent" 只返回两个 0 star 仓库 — [GitHub search: growth experiment agent](https://github.com/search?q=growth+experiment+agent&type=repositories)
- 最接近的几个：

  | 仓库 | Stars / License / 推送 | 有什么 | 缺什么 |
  | --- | --- | --- | --- |
  | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 59,454 / MIT / 2026-11-10 | 50 多个营销技能、共享上下文文件、循环规范、A/B 测试纪律 | 没有公司阶段概念，没有阶段间 gate |
  | [RefoundAI/lenny-skills](https://github.com/RefoundAI/lenny-skills) | 1,474 / MIT / 2026-07-16 | 86 个技能，含 `measuring-pmf`、`founder-sales`、`growth-experimentation`、`positioning`、`launch-planning` | 相互独立的知识型技能，未见状态或编排（只看了目录） |
  | [Infrasity-Labs/dev-gtm-claude-skills](https://github.com/Infrasity-Labs/dev-gtm-claude-skills) | 162 / MIT / 2026-06-28 | GEO、AI 可发现性、开发者 GTM | 单一环节 |
  | [shashwatgtm/gtm-claude-skills](https://github.com/shashwatgtm/gtm-claude-skills) | 1 / MIT / 2026-11-08 | 以 stage 为输入给四种 GTM motion 打分并选主导 motion，另有定位和成交技能 | 一次性打分，没有循环和结果回流；基于作者自有方法 |
  | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) | 29,550 / MIT / 2026-11-05 | 410 个技能的大合集 | 未检查其中 GTM 部分 |

- 实验平台是基础设施而非引导框架：[growthbook/growthbook](https://github.com/growthbook/growthbook)（8,577 stars，GitHub 识别为 NOASSERTION）、[PostHog/posthog](https://github.com/PostHog/posthog)（40,721 stars，NOASSERTION） — 各自仓库页

### Inferences
- 空白点很具体：（1）阶段分流（B2B / 消费 / 开源各用哪套 gate）；（2）gate 上的证据核对，尤其是拒绝把注册当付费、把下载当采用；（3）数据回来后回退到更早阶段的路由；（4）跨周持久化的实验日志。marketingskills 覆盖了执行层的循环规范，lenny-skills 覆盖了知识层，没有项目覆盖编排层。
- 最省力的构造方式是组合而非从零写：用 spec-kit 的 workflow 引擎（或其 YAML 语法）承载阶段与 gate，把 marketingskills / lenny-skills 这类 MIT 技能作为阶段内的可选执行器，把关键问题 1 的量化门槛写成 gate 的检查表。
- 「没有找到」的置信度中等。检索只用了 GitHub 仓库搜索（匹配名称、描述、topic），不覆盖藏在大合集内部的子目录，也不覆盖非 GitHub 托管的项目。

### Gaps
- 没有搜索 GitLab、Hugging Face、npm 或技能市场；也没有用代码搜索查 SKILL.md 正文。
- lenny-skills、alirezarezvani/claude-skills 里的 GTM 相关技能只看了文件名，没读正文，不能排除其中有带阶段判断的技能。
- 搜索返回的 0–5 star 仓库（如 VijayMatt/go-to-market-agent-skills、OrianRoturier/gtm-claude-skills、lucaslinares1/thresh-skills）没有逐个打开。
- growthbook 与 PostHog 的许可证只知道 GitHub 未识别为标准许可，具体条款未读；它们是否满足「仅开源」约束需要另查。

## 关键问题 4：本地项目已经覆盖了什么，相对这些模式还缺什么？

### Takeaway
本地项目已经有一条两层流程（一页可撤回的叙事策略 → 七天 GTM 周循环）、八个模块 M1–M8、五条验收价值点和一套严格的数字纪律，全部来自单一案例（Teamily），且候选策略页尚未经当事人确认。缺的是公司阶段划分、阶段间的量化门槛、机器可读的状态与实验日志，以及除叙事页之外的自动化；所依赖的叙事工具上游没有 LICENSE。

### Cited Findings

**项目定位与写法**
- 定位："给新团队用的 GTM 方案。先用叙事策略把材料收成一页可撤回的选择，再从案例里抽操作系统，不从渠道清单开始。" 目前只有一个案例（Teamily，2026-11-06 初稿） — `/Users/jason/Dev/auraai/Wow-GTM/docs/research/README.md`
- 写法三条：浏览、触达、注册、激活、付费不能互相替代；公司自报与第三方估算分开标；未复核的传播细节单列 — 同上
- 目标用户是第一季还没有增长编制的团队（创始人 + 一个营销负责人，或营销负责人 + 几个 agent）；明确不服务已有区域负责人和成熟归因团队的公司 — `/Users/jason/Dev/auraai/Wow-GTM/docs/research/series/00-operating-system.md`

**流程（workflow.md 的七步）**
- 收材料 → 出一页策略 → 只在会改变建议时查案例 → 渲染（`schema: 3` 的 JSON 经 `render_strategy.py` 出 HTML）→ 当事人确认押注 → 进入 GTM 周循环 → 改路信号触发时回到第 2 步 — `/Users/jason/Dev/auraai/Wow-GTM/docs/research/workflow.md`
- 已有一个显式的人工 gate："没确认之前，渠道模块不开工。确认的是选择，不是把顾问建议写成已经认领的身份。" — 同上
- 已有一条回退规则："新事实改的是策略页，不是在旧判断上再加一个渠道。" — 同上
- 叙事页到模块的交接表：不能写成同一结果的数 → M8；第一笔钱要改变哪个决定 → M2；暂不选的市场或渠道 → M1；谁见证第一次履约、什么结果重想 → M7 — 同上
- 2026-11-07 跑过的检查只证明脚本和数据能跑，"没有验证策略会被市场接受，也没有做浏览器分页或打印测试" — 同上

**操作系统（M1–M8 与周循环）**
- 核心命题："Distribution 是学习系统。" — `/Users/jason/Dev/auraai/Wow-GTM/docs/research/series/00-operating-system.md`
- 五条验收价值点：先证伪再重仓（证据默认是付费或激活，不是注册）；每一笔钱有一份任务书（验证什么、看哪个数、结果改哪个决定）；渠道之间要交接；人留判断、系统留上下文；数字不准互相代替 — 同上
- 八个模块：M1 市场组合、M2 预算任务书、M3 渠道学习环、M4 需求归因、M5 活动杠杆、M6 上下文层、M7 下一瓶颈、M8 指标字典；建议写作顺序 M8 → M2 → M1 → M3 → M7 → M6 → M4 → M5 — 同上
- 七天循环五步：拉齐漏斗（曝光、CPM、访问、注册、激活、付费，缺列标缺不估）→ 只标一个瓶颈 → 写任务书或停掉说不清的花费 → 把已验证的 hook 交到下一个渠道 → 人做一次判断 — 同上
- agent 的边界：只做三件事（把数送回决策处、素材过线时提醒放大、把产品更新带进素材），"不代写定位" — 同上
- 明确不做：不把 20 个市场当默认、不承诺 32 倍、不把 dogfood 当前提、不把热搜和转发写进方法 — 同上

**Teamily 案例（证据来源）**
- 四条原则：Test wide. Measure fast. Fund narrow.；No reason, no spend.；每个渠道都要让下一个更聪明；AI 接上下文和协作，不接文案产能 — `/Users/jason/Dev/auraai/Wow-GTM/docs/research/cases/2026-11-teamily-32x-omnichannel-gtm.md`
- 公司口径数字（分开记）：注册一个季度 1 万到 32 万；数千付费客户；2 万日活；20 个市场可比较测试，约一个月后收到 5–10 个；台湾投入不到 2 万美元、用户市场排名从 50 名开外到第 3；一个 UGC 项目 15 万以上评论索链；一场活动 200 人到场、线上触达约 500 万 — 同上
- 案例自己记录的转折：起初按注册量排市场，改按付费转化排后「地图变了」 — 同上
- 案例文件的边界声明：32 倍起点是 1 万注册不是 0；台湾排名依赖内部定义、外部无法复算；热搜名次与联办活动意向无独立来源 — 同上

**候选策略页**
- 状态："候选 · 材料薄 · 未经当事人确认"；押注是先交付「这周的花费改变哪个决定」（指标字典 + 预算任务书），而不是把 32 倍写成可复制打法 — `/Users/jason/Dev/auraai/Wow-GTM/docs/research/strategy/wow-gtm.candidate.json`
- JSON 字段：`schema`、`title`、`status`、`opening`、`passages[]`（`heading`、`text`）、`next`、`note`、`sources[]`（`label`、`url`） — 同上
- 下一步与改路信号：用字典和一张任务书把 Teamily 的注册、月访问、付费写成三列；若写完后下一笔虚构预算仍不知道该停还是该加，就重写这一页而不是进入渠道模块 — 同上
- 自述缺口：创始人底色没有材料，留空；商业上靠什么收费，仓库未写 — 同上
- HTML 是该 JSON 的渲染结果，内容一致，页眉为 "NOI / 系统叙事工程" — `/Users/jason/Dev/auraai/Wow-GTM/docs/research/strategy/wow-gtm.html`

**叙事工程工具（noi-narrative-engineering）**
- 以 git submodule 形式装在 `tools/noi-narrative-engineering`，上游 `https://github.com/noi-liuchang/dont-storytell.git`，钉在 `20d8c28`（2026-11-05 的提交），版本 v1.2-beta.1 — `/Users/jason/Dev/auraai/Wow-GTM/.gitmodules`、`/Users/jason/Dev/auraai/Wow-GTM/tools/noi-narrative-engineering/SKILL.md`
- 上游没有 LICENSE 文件；本地 workflow.md 写明「只在本仓库里调用，不把它的正文改成我们的许可证，也不把它的角色指令当成全库写作规则」；其 README 还提到「仓库为私有时」需要有访问权限的账号 — `/Users/jason/Dev/auraai/Wow-GTM/docs/research/workflow.md`、`/Users/jason/Dev/auraai/Wow-GTM/tools/noi-narrative-engineering/README.zh-CN.md`
- 角色："它不生成增长，也不代替 GTM 操作系统。它把材料收成一页：押哪条、今天做什么、出现什么结果就改路。" — `/Users/jason/Dev/auraai/Wow-GTM/docs/research/workflow.md`
- 方法公式："好叙事 = 好 Vision × 好剧本 × 持续履约"，Vision 是商业成功、社会正义、创始人底色的交集 — `/Users/jason/Dev/auraai/Wow-GTM/tools/noi-narrative-engineering/SKILL.md`
- 六步（编号 0–5）：接住命题 → 整理事实找真正要选的路 → 提出候选判断 → 写成值得追的未来 → 让剧本沿因果长出来 → 定第一次履约并交一页纸 — 同上
- 内置的证据纪律：当事人原话、可核对事实、顾问推断、希望发生的事四类分开；证据不足交候选页；不补写未获支持的动机、业绩、人数 — 同上
- 交付前四项自检：圈外人能否复述；互换相邻两幕是否破坏因果；只换公司名是否还成立；已发生的细节是否有依据 — 同上
- 素材规模：78 项咨询判断卡、112 张公开案例卡（70 正例、27 反例、15 得失并存），两个脚本 `find_cases.py`（离线检索）和 `render_strategy.py`（只排版） — `/Users/jason/Dev/auraai/Wow-GTM/tools/noi-narrative-engineering/README.zh-CN.md`

**仓库现状**
- 只有一个 Initial commit；`.gitmodules` 与 submodule 已暂存未提交，`docs/` 未跟踪 — 会话开始时的 git status（`/Users/jason/Dev/auraai/Wow-GTM`）

### Inferences
- 本地项目与外部模式的对应关系：叙事页的「当事人确认」对应 spec-kit 的 `gate` 步骤；「改路信号回到第 2 步」对应 Lean Startup 的 pivot 和 BMAD 的 "Learn and adjust loops back to Plan"；M2 预算任务书对应 marketingskills 的 `Purpose` + `Acts when` + `Stop`；M8 指标字典对应 a16z 对 vanity metric 的警告。这些都已在本地用自己的词写过，最终报告应沿用本地词汇（任务书、指标字典、改路信号、候选页、履约），不要另造一套。
- 本地缺而外部有的：
  1. 阶段划分。本地只有「叙事页 → 周循环」两层，没有公司处在 PMF 前、PMF 后、可重复销售前这样的阶段，也没有阶段间门槛。关键问题 1 的三张表（First Round、Oxx、Ellis）可以补这一层。
  2. 机器可读的状态。目前只有一份 `schema: 3` 的策略 JSON；任务书、指标字典、周漏斗、实验日志都还只是散文描述，没有 schema。
  3. gate 的检查表和量表。「说不清就不开支」是原则，没有 BMAD 那样的逐项评分或 spec-kit 那样的强制暂停。
  4. 执行器。除叙事技能外没有任何技能或脚本；M1–M8 的系列文一篇都还没写。
  5. 客户类型分流。案例是 PLG 的 prosumer / 团队产品，本地没有区分 B2B 销售型、消费品、开源项目。
- 本地有而外部框架普遍没有的：数字不准互相代替的硬纪律；「每笔钱要改变一个决定」的任务书；候选与已确认的区分；拒绝把单一案例写成方法。这些是差异点，应保留为 gate 内容，而不是被通用框架稀释。
- 许可风险：任务约束是「仅开源」，而叙事工具上游无 LICENSE（默认保留全部权利）且可能是私有仓库。若最终产物要以开源形式分发，这个 submodule 不能被当作可再分发的组件，只能作为可选的外部依赖，或需要取得作者授权。
- 证据基础很薄：整个操作系统从一个公司自报口径的案例推出，候选页自己也写了「没有客户、报价和创始人经历」。外部方法论（关键问题 1）可以作为第二来源，为 M1、M2、M7 的做法提供独立支撑。

### Gaps
- `tools/noi-narrative-engineering/references/` 下的九个参考文件（78 项判断卡、案例库、一页纸格式等）没有读，只按 README 和 SKILL.md 的描述转述。
- 本地材料没有说明 Wow-GTM 自己的商业模式、目标客户类型（B2B / 消费 / 开源）和交付形态（技能包、CLI 还是文档），因此无法判断该对齐哪一套阶段门槛。
- 上游 dont-storytell 仓库当前是否公开、作者是否打算补 LICENSE，本次没有访问 GitHub 核实。
- 候选策略页尚未经当事人确认，按本地流程渠道模块不应开工；最终报告提出的任何阶段设计也都处在这个未确认的前提之下。
