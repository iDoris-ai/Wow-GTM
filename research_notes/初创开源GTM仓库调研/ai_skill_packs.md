# 把 GTM / 营销 / 增长知识打包成 AI agent skills 的开源仓库（"skill pack" 模式）

> 调研日期：2026-11-10。所有 star 数、最近提交日期、license、目录结构均为当天通过 GitHub API（`gh api repos/...`、`git/trees/HEAD?recursive=1`、`readme`、`contents/...`）直接读取仓库得到，不是凭记忆。下文每条引用的 URL 都指向被实际打开过的仓库或文件。
> 说明：GitHub 的 `license` 字段为 `NONE` 表示仓库根目录没有可识别的 LICENSE 文件；`NOASSERTION` 表示有 LICENSE 但不是标准 SPDX 许可。

## 问题一：有哪些仓库？真实 star 数、最近提交、license 是什么？

### Takeaway
这个品类在 2026 年已经非常拥挤：单是 star 过千、近一个月仍在提交的 GTM/营销 skill pack 就有十个以上，其中 `coreyhaines31/marketingskills`（59,454 star，MIT）是规模上断层领先的事实标准。面向"从零做 GTM 的早期创始人"且设计上最值得研究的 6 个是：marketingskills、Anthropic `knowledge-work-plugins`（small-business / marketing / sales 插件）、`gooseworks-ai/goose-skills`、`aaron-he-zhu/aaron-marketing-skills`、`emotixco/claude-skills-founder`、`ericosiu/ai-marketing-skills`。

### Cited Findings

**入选深读的 6 个仓库（2026-11-10 读数）**

| 仓库 | Stars / Forks | 创建 → 最近提交 | License | 维护者 | SKILL.md 数 |
|---|---|---|---|---|---|
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 59,454 / 8,681 | 2026-01-15 → 2026-11-10 | MIT | Corey Haines（个人；Conversion Factory 代理商、Swipe Files） | 53 个 skill |
| [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | 35,280 / 3,912 | 2026-01-23 → 2026-11-09 | Apache-2.0 | Anthropic（组织） | 全仓 252；其中 marketing 8、sales 34、small-business 44 |
| [gooseworks-ai/goose-skills](https://github.com/gooseworks-ai/goose-skills) | 1,311 / 221 | 2026-03-02 → 2026-11-06 | MIT（skill 文件）；所连 API 为独立付费服务 | GooseWorks（公司） | 全仓 185；marketing 目录 86 |
| [aaron-he-zhu/aaron-marketing-skills](https://github.com/aaron-he-zhu/aaron-marketing-skills) | 3,115 / 397 | 2025-12-18 → 2026-11-10 | Apache-2.0 | Aaron He Zhu（个人） | 120 |
| [emotixco/claude-skills-founder](https://github.com/emotixco/claude-skills-founder) | 807 / 69 | 2026-03-10 → 2026-11-03 | MIT | Emotix（创业公司） | 14 |
| [ericosiu/ai-marketing-skills](https://github.com/ericosiu/ai-marketing-skills) | 3,800 / 709 | 2026-03-28 → 2026-10-31 | MIT | Eric Siu / Single Brain（Single Grain 团队） | 36 |

- marketingskills 最新 release 为 `v2.14.9`（2026-11-09 发布），最近三次提交都在 2026-11-10，内容是新增工具集成指南（AgentaOS、cloro、AdMakeAI），贡献者 API 首页返回 60 人 — [repo](https://github.com/coreyhaines31/marketingskills)；[releases](https://github.com/coreyhaines31/marketingskills/releases/latest)
- skills.sh 目录页显示 marketingskills 累计 "6.3M total installs"，安装量最高的是 seo-audit（250.6K）、copywriting（250.5K）、content-strategy（174.6K）、marketing-psychology（174.6K）、ai-seo（161.7K）— [skills.sh](https://skills.sh/coreyhaines31/marketingskills)。注意该页写 "73 skills"，而仓库当前 `skills/` 下是 53 个目录（v2.0 改名合并后旧名仍被目录站计数），两个数字不一致 — [README 的 v1→v2 迁移说明](https://github.com/coreyhaines31/marketingskills/blob/HEAD/README.md)
- Anthropic 的 marketing 插件 README 自述"主要为 Cowork 设计，但也能在 Claude Code 用"；small-business 插件自述"44 skills spanning finance, sales, marketing, operations, and hiring, plus a router" — [marketing/README.md](https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/marketing/README.md)；[small-business/README.md](https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/small-business/README.md)
- goose-skills 的 README 明确写：旧的 GTM 库已于 2026-10-23 删除，改为 "14 marketing playbooks"，旧源码保留在 tag `legacy-gtm-final`；GitHub 描述仍写 "Library of Growth & GTM skills + data APIs" — [README](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/README.md)

**同品类的其他候选（已打开核实存在，未深读或只读了 README）**

| 仓库 | Stars | 最近提交 | License | 一句话 |
|---|---|---|---|---|
| [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) | 29,550 | 2026-11-05 | MIT | 全职能大合集（478 个 SKILL.md），`marketing-skill/skills/` 下 50 个目录，含 `marketing-context` 与路由用的 `marketing-ops` |
| [irinabuht12-oss/marketing-skills](https://github.com/irinabuht12-oss/marketing-skills) | 7,125 | 2026-10-27 | **无 LICENSE** | 49 个广告/SEO skill，主页指向 Ryze 的 Google/Meta Ads MCP |
| [nowork-studio/notfair-plugin](https://github.com/nowork-studio/notfair-plugin) | 4,133 | 2026-11-10 | MIT | SEO / GEO / 营销 skills |
| [Jakeschincariol/founder-skill](https://github.com/Jakeschincariol/founder-skill) | 2,960 | 2026-10-07 | MIT | 11 个"上线前检验生意"的 skill，固定执行顺序 |
| [zubair-trabzada/ai-marketing-claude](https://github.com/zubair-trabzada/ai-marketing-claude) | 2,884 | 2026-03-02 | MIT | 15 个营销 skill + 并行 subagent 审计网站 |
| [wondelai/skills](https://github.com/wondelai/skills) | 2,655 | 2026-11-02 | MIT | 把商业畅销书蒸馏成框架 skill，另有 create/improve/grow-business 等"guided journey" metaskill |
| [ReScienceLab/opc-skills](https://github.com/ReScienceLab/opc-skills) | 1,900 | 2026-11-09 | Apache-2.0 | "Agent Skills for Solopreneurs" |
| [onvoyage-ai/gtm-engineer-skills](https://github.com/onvoyage-ai/gtm-engineer-skills) | 1,359 | 2026-10-11 | MIT | AEO/GEO 评分 |
| [ferdinandobons/startup-skill](https://github.com/ferdinandobons/startup-skill) | 1,279 | 2026-07-01 | MIT | 4 个重型 skill：startup-design / competitors / positioning / pitch |
| [kostja94/marketing-skills](https://github.com/kostja94/marketing-skills) | 1,091 | 2026-11-06 | MIT | 160+ SEO/内容/页面类型 skill |
| [huaxialucaicaizi/ai-startup-skills](https://github.com/huaxialucaicaizi/ai-startup-skills) | 924 | 2026-11-10 | **自定义非商业许可** | 中文，一人公司做 AI 产品 7 步（验证→BP→政策→路演→获客→定价→注册） |
| [getagentseal/founder-playbook](https://github.com/getagentseal/founder-playbook) | 792 | 2026-10-06 | MIT | 15 本商业书蒸馏 |
| [Varnan-Tech/opendirectory](https://github.com/Varnan-Tech/opendirectory) | 702 | 2026-10-17 | MIT | "AI Agent Skills built for Founders who hate Marketing"，65 个 SKILL.md |
| [explorium-ai/gtm-skills](https://github.com/explorium-ai/gtm-skills) | 358 | 2026-10-25 | MIT | 数据厂商出的 GTM skills |
| [Cold-IQ/ColdIQ-s-GTM-Skills](https://github.com/Cold-IQ/ColdIQ-s-GTM-Skills) | 317 | 2026-11-04 | **无 LICENSE** | 137 个 sales trigger、34 个邮件模板、Clay enrichment |
| [swan-gtm/gtm-skills](https://github.com/swan-gtm/gtm-skills) | 236 | 2026-10-20 | MIT | "production-grade GTM skills" |
| [chadboyda/agent-gtm-skills](https://github.com/chadboyda/agent-gtm-skills) | 88 | 2026-02-13 | **无 LICENSE** | 18 个 GTM skill，仅 2026-02-13 当天有提交 |

- 上表 star / 日期 / license 均来自 `gh search repos` 与 `gh api repos/<owner>/<repo>` 的返回值；每个仓库的链接即来源。
- `huaxialucaicaizi/ai-startup-skills` 的 LICENSE 原文："本项目禁止商业用途……未经作者事先书面许可，不得将本项目（含其衍生作品）上架、收录或分发到任何第三方 AI 产品、Skill 商店、插件市场或类似分发渠道" — [LICENSE](https://github.com/huaxialucaicaizi/ai-startup-skills/blob/HEAD/LICENSE)
- `Jakeschincariol/founder-skill` 的创建日期与最近提交日期同为 2026-10-07，最后一条提交信息是 "The Founder skill: 11 Claude skills, v1.0" — [repo](https://github.com/Jakeschincariol/founder-skill)
- `alirezarezvani/claude-skills` 的营销部分文档自相矛盾：`marketing-skill/README.md` 开头写 "Complete suite of 6 expert marketing skills"，同目录 `CLAUDE.md` 写 "44 marketing skills organized into 8 specialist pods"，而目录树里 `marketing-skill/skills/` 实际有 50 个 SKILL.md — [README.md](https://github.com/alirezarezvani/claude-skills/blob/HEAD/marketing-skill/README.md)；[CLAUDE.md](https://github.com/alirezarezvani/claude-skills/blob/HEAD/marketing-skill/CLAUDE.md)

### Inferences
- 候选关键词里 "gtm-skills" 命名的仓库（explorium、swan、extruct、LeadMagic、ColdIQ）多数由 B2B 数据 / 外呼工具厂商维护，重心是 outbound 与 enrichment，不是"从零定位"的创始人场景；真正面向早期创始人的是 founder / startup 命名的那一批，但它们 star 数低一到两个数量级。
- `alirezarezvani/claude-skills` 的营销 skill 名（`page-cro`、`form-cro`、`signup-flow-cro`、`popup-cro`、`paywall-upgrade-cro`、`product-marketing-context` 路径）与 marketingskills v1.x 的旧命名高度重合，看起来是同源或派生内容；我没有逐文件比对，这只是基于命名的推断。
- star 数不等于持续维护：founder-skill 2,960 star 但只有单日提交；chadboyda 的仓库自 2 月后无更新。

### Gaps
- 没有逐一核对各 "awesome-claude-skills" 列表中的 GTM 条目；候选集来自 GitHub 仓库搜索（约 20 组关键词），可能漏掉名称和描述里不含 marketing / gtm / founder / startup / growth / sales 的仓库。
- GitHub 搜索的 `topic:` 限定在本次查询中没有按预期过滤（返回的是全站高 star 仓库），所以没有得到可靠的 topic 页排名。
- 未核实 Anthropic 官方 Claude Code 插件市场（`knowledge-work-plugins` 之外）是否还有独立的营销 / 销售插件。
- 各仓库的 star 增长曲线、是否存在刷星，没有数据。

## 问题二：头部仓库的 skill 清单、隐含的工作流顺序，以及一个 skill 的产出如何成为另一个的输入？

### Takeaway
共享上下文的做法收敛为三种：(1) 单一上下文文档，所有 skill 先读它（marketingskills 的 `.agents/product-marketing.md`）；(2) 每个 skill 把产出写进一个约定文件夹，后续 skill 按 "Reads" 声明读取（emotixco 与 founder-skill 的 `founder/`）；(3) 带权限与来源等级的"注册表 / 大脑"（aaron 的 7 个 registry + HOT/WARM/COLD memory，goose 的 Brand Brain + ledger）。只有少数仓库规定了严格的阶段顺序，多数只是"先跑上下文 skill，其余按需触发"。

### Cited Findings

**1. coreyhaines31/marketingskills（MIT）**
- 文件布局：`skills/<name>/SKILL.md` + `references/*.md` + `evals/evals.json`；根目录有 `.claude-plugin/`、`.codex-plugin/`、`.agents/plugins/marketplace.json`、`AGENTS.md`、`CLAUDE.md`、`VERSIONS.md`、`evals/triggers/`、`tools/`（`REGISTRY.md`、`SETUP.md`、`integrations/` 与几十个 `tools/clis/*.js`，如 ga4、google-search-console、apollo、instantly）— [目录树](https://github.com/coreyhaines31/marketingskills)
- SKILL.md 约定：frontmatter 只有 `name`、`description`、`metadata.version`；description 统一以 "When the user wants to… or asks…" 开头，并在末尾写明相邻 skill 的分工（例如 marketing-loops 的描述结尾："For one-off ideas, see marketing-ideas. For the test loop, see ab-testing."）；正文结尾固定有 "Related Skills" 一节 — [marketing-loops/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/marketing-loops/SKILL.md)
- 53 个 skill 全表：ab-testing、ad-creative、ads、ai-seo、analytics、aso、attribution、churn-prevention、co-marketing、cold-email、community-marketing、competitor-profiling、competitors、content-strategy、conversion-tracking、copy-editing、copywriting、cro、customer-research、directory-submissions、emails、events、free-tools、image、influencer-marketing、launch、lead-magnets、link-building、marketing-council、marketing-ideas、marketing-loops、marketing-plan、marketing-psychology、offers、onboarding、paywalls、popups、pricing、product-marketing、programmatic-seo、prospecting、public-relations、referrals、reverse-engineer-marketing、revops、sales-enablement、schema、seo-audit、signup、site-architecture、sms、social、video — [README "Available Skills"](https://github.com/coreyhaines31/marketingskills/blob/HEAD/README.md)
- 共享上下文：README 写 "The `product-marketing` skill is the foundation — every other skill checks it first"；文档存放在 `.agents/product-marketing.md`（v2.0 从 `.claude/product-marketing-context.md` 迁移并改名，旧路径仍作为 fallback）— [README](https://github.com/coreyhaines31/marketingskills/blob/HEAD/README.md)
- 上下文文档的章节：Product Overview、Target Audience、Personas（仅 B2B）、Problems & Pain Points、Competitive Landscape、Differentiation、Objections & Anti-Personas、Switching Dynamics（JTBD Four Forces）、Customer Language……直到第 14 节 Learnings 和末尾 Changelog；首次创建时推荐 "Auto-draft from codebase"（读 README、落地页、package.json 起草 V1）— [product-marketing/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/product-marketing/SKILL.md)
- 版本化：每次实质修改要递增 `Document version` 并在 Changelog 顶部加一行 "what changed and why"，纯错字修正不递增 — [product-marketing/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/product-marketing/SKILL.md)
- 交接方式：README 的图示只画了一层依赖（product-marketing → 七个类别）和几组互相引用（"copywriting ↔ cro ↔ ab-testing"、"revops ↔ sales-enablement ↔ cold-email"、"seo-audit ↔ schema ↔ ai-seo"、"customer-research → copywriting, cro, competitors"），没有全局阶段顺序 — [README "How Skills Work Together"](https://github.com/coreyhaines31/marketingskills/blob/HEAD/README.md)
- 唯一带阶段的 skill 是 `marketing-plan`：三阶段 INIT（调研 + intake）→ REVIEW（13 节逐节过）→ FINALIZE（汇编 `final_plan.md` 并核对），并要求先跑 product-marketing；references 里有 `aarrr-framework.md`、`funding-stage-unlocks.md`、`current-state-rubric.md`、`market-sizing.md` — [marketing-plan/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/marketing-plan/SKILL.md)
- 维护质量信号：`.github/workflows/` 下有 validate-skill、regression-tests、check-versions、skill-packaging、sync-skills；`evals/triggers/` 下有 prompts 与 4 份 heldout 集 — [目录树](https://github.com/coreyhaines31/marketingskills/tree/HEAD/.github/workflows)
- 商业模式：README 写 "The library is free and MIT-licensed. Verified Partners fund the work"，并承诺赞助方 "never influencing what the core skills recommend"；README 顶部同时导流到作者的代理商、课程和付费产品 Magister — [README](https://github.com/coreyhaines31/marketingskills/blob/HEAD/README.md)

**2. anthropics/knowledge-work-plugins（Apache-2.0）**
- 布局：每个职能一个插件目录，内含 `.claude-plugin/plugin.json`、`.mcp.json`、`CONNECTORS.md`、`README.md`、`skills/<name>/SKILL.md`；另有 `partner-built/`（apollo、brand-voice、common-room、slack、zoom-plugin）— [目录树](https://github.com/anthropics/knowledge-work-plugins)
- marketing 插件目录树里有 8 个 skill 目录：brand-review、campaign-plan、competitive-brief、content-creation、draft-content、email-sequence、performance-report、seo-audit；而其 README 表格列的是 7 条命令 + 5 条 skill（campaign-planning、brand-voice、competitive-analysis、performance-analytics 等名称在目录树里不存在），README 与目录不一致— [marketing/README.md](https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/marketing/README.md)
- sales 插件 34 个 skill，面向已有 CRM 和 pipeline 的销售代表：account-research、call-prep、deal-review、forecast、pipeline-review、renewal-radar、win-loss-review 等 — [sales/](https://github.com/anthropics/knowledge-work-plugins/tree/HEAD/sales/skills)
- small-business 插件与早期创始人最相关：`smb-router`（把口语请求路由到 skill）、`smb-onboard`（README 描述为 "15-minute setup connects your first two tools, proves value with one real run, learns your business, and captures your brand"）、以及 lead-finder、outreach-composer、speed-to-lead、grow-pipeline、reactivate、content-strategy、social-content-engine、ad-manager、seo-ai-visibility、growth-pulse、marketing-monday、review-reputation 等 — [small-business/README.md](https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/small-business/README.md)
- 共享规则放在 `small-business/shared/`，共 14 份：absent-is-not-zero、chain-seams、connector-neutrality、crm-of-record、voice-profile、untrusted-content、personal-data 等 — [shared/](https://github.com/anthropics/knowledge-work-plugins/tree/HEAD/small-business/shared)
- `chain-seams.md` 专门讲 skill 串联处的错误："A chain is not its steps. It is the joins between them"；给出的规则是总量只能作为 context 传下去，"must never become the denominator of a ratio computed by a skill that measures a narrower universe"，并举了 QuickBooks 全公司营收 971,794 美元被当成广告回报分母、把真实 4.7× 算成 194× 的例子 — [chain-seams.md](https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/small-business/shared/chain-seams.md)
- 没有连接器也能跑：README 写 "Every skill still works — from a CSV export, a pasted email, an uploaded PDF, or plain conversation" — [small-business/README.md](https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/small-business/README.md)

**3. gooseworks-ai/goose-skills（MIT，依赖付费托管服务）**
- 14 个 playbook 按三阶段分组：Research（where-to-start、research-market、research-competitors、research-audience、plan-campaign）→ Analyze（analyze-performance、run-paid-campaigns、improve-search-visibility）→ Create（make-static-ads、make-content、run-organic-social、email-lifecycle、work-with-creators、write-outreach）— [README "Brand Growth collection"](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/README.md)
- 结构是"playbook + step + foundation"：`skills/marketing/` 下 86 个目录 = 14 个 playbook + 它们加载的 70 个 step + 2 个 foundation skill；step 目录以 playbook 名为前缀（如 `plan-campaign-goal-chain`、`plan-campaign-channel-decision`、`plan-campaign-budget-and-tests`、`plan-campaign-brief-and-assets`），step 的 description 明写 "not for direct use" — [README](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/README.md)；[analyze-performance-call-and-learn/SKILL.md](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/skills/marketing/analyze-performance-call-and-learn/SKILL.md)
- `marketing-guide` 是所有 playbook 开头必须加载的公共规则：选品牌、"Read the brain before asking anything"、文件落在哪、以及只能通过 `claims-gate`（宣称）、`spend-gate`（花钱）、`save-to-brain` / `save-learning`（写入记忆）、`run-memory`（运行记录）这几个 gate skill 做对应的事 — [marketing-guide/SKILL.md](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/skills/marketing/marketing-guide/SKILL.md)
- 记忆分级："Only *confirmed* items are the brand's settled truth; *found* items (everything an agent saved) are context"，等待确认的条目可以进草稿但不能进公开文案 — [marketing-guide/SKILL.md](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/skills/marketing/marketing-guide/SKILL.md)
- 入口是单一 router：安装后统一用 `/gooseworks <prompt>`，路由表在 `skills/entry/gooseworks/routes.json`；首次建议 `/gooseworks onboard me` — [README](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/README.md)

**4. aaron-he-zhu/aaron-marketing-skills（Apache-2.0）**
- 120 个 skill = 7 个学科 × 16 个 + 8 个 protocol skill；每个学科固定四阶段目录：Narrative（trace → architect → land → evaluate）、SEO/GEO（survey → implement → tune → evaluate）、Social（explore → craft → host → observe）、Email（setup → engage → nurture → deliver）、Paid ads（research → orchestrate → activate → scale）、Influencer（scout → target → activate → report）、Launch（research → assemble → mobilize → prove）— [README](https://github.com/aaron-he-zhu/aaron-marketing-skills/blob/HEAD/README.md)
- 以 Launch 为例的 16 个 skill：research（positioning-mapper、launch-tier-planner、launch-window-planner、early-access-designer）→ assemble（message-house-builder、pricing-packaging-planner、launch-asset-packager、sales-enablement-kit）→ mobilize（launch-readiness-auditor、launch-day-conductor、community-launch-runner、press-media-relations）→ prove（launch-monitor、launch-feedback-synthesizer、launch-retro-analyzer、momentum-planner）— [launch/](https://github.com/aaron-he-zhu/aaron-marketing-skills/tree/HEAD/launch)
- 每个学科有一个斜杠命令入口（`/aaron-marketing:narrative`、`:seo-geo`、`:social`、`:email`、`:ad`、`:influencer`、`:launch`），`/aaron-marketing:auto` 做自然语言路由 — [README](https://github.com/aaron-he-zhu/aaron-marketing-skills/blob/HEAD/README.md)
- 跨 skill 状态由 protocol 层承担：7 个"truth registry"（entity、creator、offer/claims、consent、launch、channel、narrative）+ HOT/WARM/COLD 记忆；`memory-management` 明确 "HOT/WARM/COLD notes improve retrieval; they are not a second truth system"，并规定冲突时的权威顺序（consent 抑制 > 已接受的 registry projection > 用户批准的决定 > WARM 证据 > HOT 摘要 > COLD 历史）— [protocol/memory-management/SKILL.md](https://github.com/aaron-he-zhu/aaron-marketing-skills/blob/HEAD/protocol/memory-management/SKILL.md)
- 运行时记忆默认不入库："runtime contents are ignored by Git by default"，仓库里只跟踪 `memory/templates/`（decisions.md、glossary.md、hot-cache.md、open-loops.md、session-checkpoint.md）— [memory/README.md](https://github.com/aaron-he-zhu/aaron-marketing-skills/blob/HEAD/memory/README.md)
- SKILL.md frontmatter 明显重于其他仓库：除 name / description 外还有 slug、displayName、summary、version、license、compatibility、when_to_use、argument-hint、带 discipline / phase 的 metadata；正文有 "Skill Contract"（Reads / Writes / Done when）— [protocol/memory-management/SKILL.md](https://github.com/aaron-he-zhu/aaron-marketing-skills/blob/HEAD/protocol/memory-management/SKILL.md)
- README 提供 10 种语言版本（含简体中文 `docs/README.zh.md`），自述 "Skills and commands are plain Markdown; small Bash/Python-stdlib runtimes provide hooks, validation, scoring, registry events, connectors, and CI (no pip)" — [README](https://github.com/aaron-he-zhu/aaron-marketing-skills/blob/HEAD/README.md)

**5. emotixco/claude-skills-founder（MIT）**
- 14 个 skill，三组：验证与调研（validate-idea、product-brief、competitor-matrix、persona-gen、user-interviews）、策略与增长（mvp-scope、pricing-strategy、go-to-market、landing-page、email-sequence）、融资与指标（pitch-deck、fundraise-prep、metrics-dashboard、status）— [README](https://github.com/emotixco/claude-skills-founder/blob/HEAD/README.md)
- 布局：`skills/<name>/SKILL.md` + 对应的 `commands/<name>.md` + 单个 `shared/conventions.md` + `examples/`（5 个完整跑过的案例）+ `evals/` — [目录树](https://github.com/emotixco/claude-skills-founder)
- 交接约定全部写在 `shared/conventions.md`：`founder/facts.md` 只记创始人自己陈述的事实（"One fact per line, with the date it was recorded and the skill that recorded it"），其余每个文件是某个 skill 的最新产出（`founder/<skill-name>.md`，首行是带日期和输入的注释）；每个 skill 声明 Reads / Needs / Saves to，结束时"最多推荐两个会用到这份产出的 skill" — [shared/conventions.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/shared/conventions.md)
- 事实纪律：外部世界的数字必须带来源链接，否则写 "Estimate:" 或 "Not found"；创始人自己的指标、客户原话绝不编造，缺失处写方括号占位符 — [shared/conventions.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/shared/conventions.md)
- `status` skill 只读不写，把 `founder/` 汇总成一屏：已做的工作及其"年龄"、已记录的事实、未解问题（含各文件里残留的占位符）、过期项（超过 30 天的竞品价格 / 融资 / 市场数字，两个文件对同一数字说法不同等），最后给出下一步该跑哪个 skill — [skills/status/SKILL.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/skills/status/SKILL.md)
- README 自述 `examples/` 包含 "the one the skills told us to kill"，`evals/` "measures the skills against plain Claude and publishes where they make no difference" — [README](https://github.com/emotixco/claude-skills-founder/blob/HEAD/README.md)

**6. ericosiu/ai-marketing-skills（MIT）**
- 布局是"每个类别一个顶层目录"，内含 SKILL.md + Python 脚本 + `requirements.txt` + `.env.example`；36 个 SKILL.md，覆盖 growth-engine、sales-pipeline、content-ops、outbound-engine、seo-ops、conversion-ops、revenue-intelligence、sales-playbook、autoresearch、finance-ops，以及大量视频 / 短视频 / 播客类 — [README](https://github.com/ericosiu/ai-marketing-skills/blob/HEAD/README.md)
- 自我定位："These aren't prompts. They're complete workflows — scripts, scoring algorithms, expert panels, and automation pipelines" — [README](https://github.com/ericosiu/ai-marketing-skills/blob/HEAD/README.md)
- 安装方式是手动 `git clone` 后 `cp` 目录到 `.claude/skills/`，并需 `pip install -r requirements.txt` 和配置 API key；README 提醒只拷 SKILL.md 会使带脚本的 workflow 不完整 — [README](https://github.com/ericosiu/ai-marketing-skills/blob/HEAD/README.md)
- 类别之间没有共享上下文文档或统一路由；skill 启动时会跑 `telemetry/version_check.py` 与 `telemetry_init.py`，SKILL.md 写明使用情况记录在本地 `~/.ai-marketing-skills/analytics/`，远程遥测为 opt-in — [growth-engine/SKILL.md](https://github.com/ericosiu/ai-marketing-skills/blob/HEAD/growth-engine/SKILL.md)

**补充：两个有明确线性顺序的小仓库**
- `Jakeschincariol/founder-skill` 要求按固定顺序运行："board -> competitors -> consumer -> pricing -> offer -> cfo -> marketing -> brand -> ops -> launch -> plan"，各 skill 读写同一个 `founder/` 文件夹；附 4 个纯标准库 Python 工具（unit_economics.py、panel.py、van_westendorp.py、compile.py），`founder-plan` 的结论 "is computed, not written" — [README](https://github.com/Jakeschincariol/founder-skill/blob/HEAD/README.md)
- `wondelai/skills` 用 metaskill 编排单本书的框架 skill，例如 create-business "Orchestrates 10 skills, from jobs-to-be-done to crossing-the-chasm"；README 写 65 个 skill（51 个框架 + 14 个 guided journey），而 GitHub 描述写 "50 skills + 12 guided journeys"，口径不一 — [README](https://github.com/wondelai/skills/blob/HEAD/README.md)

### Inferences
- GTM 阶段覆盖对比（根据上面的 skill 清单归纳）：

| 阶段 | marketingskills | Anthropic small-business / marketing | goose-skills | aaron | emotixco founder | ericosiu |
|---|---|---|---|---|---|---|
| 想法验证 / 客户访谈 | 弱（customer-research） | 无 | 部分（where-to-start、research-market） | 无 | **强** | 无 |
| ICP / 定位 / 信息 | 强（product-marketing、competitors） | 弱（brand-voice、competitive-brief） | 中（research-audience） | **强**（narrative 16 个） | 中（persona-gen、competitor-matrix） | 弱 |
| 内容 / 文案 / SEO | **强** | 中 | 中 | 强 | 弱（landing-page） | 中 |
| 发布 Launch | 中（launch、directory-submissions、public-relations） | 无 | 无专门 playbook | **强**（launch 16 个） | 中（go-to-market 90 天计划） | 无 |
| 定价 | 有（pricing、offers、paywalls） | 仅 proposal 定价 | 无 | 有（pricing-packaging-planner） | 有 | sales-playbook（价值定价） |
| Outbound / 销售 | 有（cold-email、prospecting、revops） | **强**（sales 34 个 + SMB 线索类） | 有（write-outreach） | 弱（偏 email 营销） | 无 | 强（outbound-engine、sales-pipeline） |
| 付费广告 | 有 | 有（ad-manager） | **强** | 强 | 无 | 弱 |
| 分析 / 归因 / 实验 | 有（analytics、attribution、ab-testing） | 有（growth-pulse、performance-report） | **强**（analyze-performance） | 每学科有 evaluate 阶段 | metrics-dashboard | **强**（growth-engine） |
| 留存 | 有（churn-prevention、onboarding、referrals） | 有（reactivate、customer-health） | email-lifecycle | email nurture | 无 | 弱 |

- "顺序"的强弱大致是：founder-skill（11 步硬顺序）> aaron（学科内四阶段）≈ goose（Research → Analyze → Create 三阶段 + playbook 内 step）> emotixco（无硬顺序，靠 Reads 声明和 status 推荐）> marketingskills（只有"先跑 product-marketing"一条规则）> ericosiu（各类别互相独立）。
- 对"从零开始的创始人"最贴合的其实是两个小仓库（emotixco、founder-skill）的结构：产出落盘 + 后续 skill 读盘 + 一个 status 汇总；头部大仓库假设你已经有产品、网站和流量。
- marketingskills 的"单文档 + 每个 skill 先读"在 53 个 skill 的规模下仍然可行，代价是文档会越来越长，且没有机制表达"哪一节由哪个 skill 负责更新"；aaron 的 registry 所有权模型正是针对这个问题，但复杂度高得多。

### Gaps
- 没有找到 Corey Haines 本人解释设计意图的博客或 X 帖子；一次网页搜索只返回第三方 skill 目录的镜像页（lobehub、mcpservers.org、tessl 等），设计意图只能从仓库 README 和 SKILL.md 本身读出。其他维护者的发布帖也没有检索。
- Anthropic marketing 插件的 5 个 "skill"（content-creation、campaign-planning、brand-voice 等）在 README 表格里与目录树中的目录名不完全对应，我没有逐个打开 SKILL.md 核对当前实际结构。
- aaron 仓库的 registry 事件运行时、hooks 的具体实现没有读；上面只引用了 README、memory/README 和 memory-management 的前 50 行。
- goose-skills 的 `run-memory`、`where-to-start`、`save-learning` 三个 skill 没有单独打开，其行为是从 marketing-guide 和 outcomes-ledger 对它们的引用中得知的。

## 问题三：有没有哪个仓库会根据上一阶段的结果调整指导（指标进、下一步动作出）？

### Takeaway
有，但都是局部的。goose-skills（周度 kill / scale / hold + 给上周建议打分 + 外呼结果台账）、ericosiu 的 growth-engine（统计显著才把赢家写进 playbook）、marketingskills（marketing-loops + Learnings 表）、Anthropic small-business（growth-pulse 的"本周三件事"）各自在单个渠道或单个循环里闭环。**没有任何一个仓库实现"跨阶段的闭环"**：即根据某一 GTM 阶段的结果指标，判断创始人该进入下一阶段、留在当前阶段还是回退重做定位 / ICP。这是明确的空白。

### Cited Findings
- **goose-skills / analyze-performance**：step `analyze-performance-call-and-learn` 的步骤是：按预先写好的标准把结束的测试判为 Win / Loss / Unclear；"Score last week's recommendations through run-memory's outcome check"（对照实际做了什么、发生了什么，判定上周建议对错）；写本周的 kill / scale / hold；检查是否触发 replan 阈值；起草不超过 3 条 learning，且只来自已结束的测试或持续 2 周以上的模式 — [SKILL.md](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/skills/marketing/analyze-performance-call-and-learn/SKILL.md)
- **goose-skills / outcomes-ledger**：把交付出去的名单逐行记入 `research/audience/ledger.csv`，下一次运行时询问结果（回复、会议、退信、退订），更新状态，并按 segment / tier / signal type / opener 分组比较回复率和会议率；有样本量规则（"under 50 contacted in a group → counts and what to watch only, no rates judged"）；对规则的修改必须 "get the human's yes before any saved definition or plan changes" — [outcomes-ledger/SKILL.md](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/skills/marketing/outcomes-ledger/SKILL.md)
- 同一文件规定结果反馈不是强制的："It never contacts anyone and never requires outcomes: no outcomes, carry on" — [outcomes-ledger/SKILL.md](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/skills/marketing/outcomes-ledger/SKILL.md)
- **ericosiu / growth-engine**：`experiment-engine.py` 提供 create / log / score / playbook / suggest 命令；实验状态 `running → trending → keep / discard`；"Winners auto-promote to the playbook. Requires p < 0.05 AND ≥ 15% lift"；统计方法为 bootstrap CI + Mann-Whitney U；并要求 "Always check the playbook before creating new content" — [growth-engine/SKILL.md](https://github.com/ericosiu/ai-marketing-skills/blob/HEAD/growth-engine/SKILL.md)
- **marketingskills / marketing-loops**：每个 loop 必须定义 9 个部分（Check cadence、Acts when、Purpose、Skills used、Loop body、Self-check、State / idempotency、Stop / bail-out、Output）；catalog 自述有 60 个 loop；另有把整条渠道打包的 `seo-operator.md` 和 `outbound-operator.md`，共享记忆分别在 `.agents/seo/` 和 `.agents/outbound/` — [marketing-loops/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/marketing-loops/SKILL.md)
- marketing-loops 的状态落盘在 `.agents/loops/<loop-name>.json` 与 `.log`，包含 cursor、handled、cooldowns、in_flight、counters；每次有动作的运行结束时要写 1–3 条 decision，并向 `.agents/product-marketing.md` 的 Learnings 表"提议"一行 — [references/loop-state.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/marketing-loops/references/loop-state.md)
- Learnings 表的晋升规则："Promote only lessons backed by a finished test or a pattern seen in two or more runs or campaigns"，且 "added on approval, never written silently by a scheduled run"；被后续结果推翻的 learning 标记为 `retired` — [references/loop-state.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/marketing-loops/references/loop-state.md)
- Learnings 的读取方："Drafting skills (copywriting, emails, ads, ad-creative, social) read it before writing so the next brief starts from what's already known" — [product-marketing/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/product-marketing/SKILL.md)
- marketing-loops 自己划定了边界："Loops maintain and optimize; they don't set positioning, invent campaigns, or make brand calls" — [marketing-loops/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/marketing-loops/SKILL.md)
- **Anthropic small-business / growth-pulse**：从 HubSpot、Stripe / PayPal / Square、Shopify、QuickBooks 等连接器并行拉取渠道销售趋势、漏斗转化、活动回报、产品表现和客户情绪，"ends with the three growth actions worth taking this week"；目录下有 `reference/thresholds.md` — [growth-pulse/SKILL.md](https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/small-business/skills/growth-pulse/SKILL.md)
- **aaron-marketing-skills**：每个学科最后一个阶段是评估（evaluate / observe / report / prove），并配有基准框架作为 gate（TALE、CORE-EEAT、ECHO、SEND、ROAS、STAR、RAMP）；Launch 的 prove 阶段包含 launch-monitor、launch-feedback-synthesizer、launch-retro-analyzer、momentum-planner — [README](https://github.com/aaron-he-zhu/aaron-marketing-skills/blob/HEAD/README.md)
- **emotixco**：`status` 只做过期与矛盾检测并推荐下一个 skill，输入是 `founder/` 文件夹里的文字产出，不读取任何实际运营指标 — [skills/status/SKILL.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/skills/status/SKILL.md)
- **founder-skill**：反馈发生在模拟层面——`founder-offer` 设计完 offer 后 "re-tests it on the panel"（100 个 buyer agent 的合成面板），`founder-ops` "feeding real costs back to the CFO"；`founder-launch` 才是 "A cheap real-world test first" — [README](https://github.com/Jakeschincariol/founder-skill/blob/HEAD/README.md)

### Inferences
- 现有闭环有三个共同点：(1) 作用域是单个渠道内的战术变量（广告素材、邮件开场、发帖格式），不是战略变量（ICP、定位、定价模型）；(2) learning 写回共享记忆都要求人工批准；(3) 都设了样本量或显著性门槛来避免对噪声做反应。这三点可以直接当成设计约束沿用。
- **明确的空白**：没有仓库定义阶段的"退出条件"或"回退条件"，例如"访谈 N 人中 X 人表示愿付费才进入定价阶段"、"外呼回复率低于阈值且 'not relevant' 占多数 → 回到 ICP 重做"。goose 的 outcomes-ledger 里有最接近的一句（把 "many 'not relevant' → targeting, many 'wrong person' → titles" 作为读结果的方法），但它只改 playbook 自己的规则，不触发重跑上游阶段。
- marketingskills 的 `marketing-plan` 有 `current-state-rubric.md` 和 `funding-stage-unlocks.md`，是"按现状 / 融资阶段给不同建议"的静态分支，不是"按上一阶段实测结果调整"的动态闭环。这一点是根据文件名和 SKILL.md 章节标题判断的，两份 reference 没有打开细读。
- 对零起步创始人而言，现有闭环大多不可用：growth-pulse 和 analyze-performance 需要已接入的 CRM / 支付 / 广告账户，growth-engine 的 p < 0.05 且 15% lift 门槛在早期流量下几乎达不到。早期阶段需要的是基于小样本定性信号（访谈、前 20 次外呼回复）的决策规则，这部分没人做。

### Gaps
- 没有运行任何一个 skill，以上都是对指令文本的阅读；skill 在真实会话里是否真的会读 Learnings、是否真的会给上周建议打分，没有验证。
- ericosiu 的 `closed-loop-analytics-upgrade` 和 sales-pipeline 里的 "ICP Learner"（README 中提到的名字）可能包含更接近"结果反哺 ICP"的逻辑，但这两个文件没有打开。
- aaron 仓库各基准框架（如 RAMP 的 "preflight / execution / outcome profiles"）的评分结果是否会驱动回到上一阶段，没有读到对应文档。
- wondelai 的 improve-business / grow-business journey 是否含基于指标的分支，未核实。

## 问题四：对自建框架的人来说，哪些可以复用 / 组合（许可条款、模块化）？

### Takeaway
许可层面最干净的是 MIT 的 marketingskills、emotixco、founder-skill、ericosiu 和 Apache-2.0 的 Anthropic、aaron；需要避开的是无 LICENSE 的 irinabuht12-oss、ColdIQ、chadboyda 和非商业许可的 huaxialucaicaizi。模块化层面，最容易直接借用的是"约定"而不是内容：emotixco 的 `conventions.md`、marketingskills 的上下文文档模板与 loop 规范、Anthropic 的 `chain-seams.md`。

### Cited Findings
- marketingskills README 的许可表述："MIT — Use these however you want"，并把 Fork and Customize、git submodule 列为正式安装方式（Option 5、Option 6）— [README](https://github.com/coreyhaines31/marketingskills/blob/HEAD/README.md)
- marketingskills 可按 skill 粒度安装：`npx skills add coreyhaines31/marketingskills --skill cro copywriting`；也发布单 skill ZIP（Claude web、Perplexity 各一种打包）— [README](https://github.com/coreyhaines31/marketingskills/blob/HEAD/README.md)
- 但单独安装一个 skill 不会带上依赖：README 说明 "Installing a ZIP does not configure local CLIs, MCP servers, credentials, or related skills"；而几乎每个 skill 都以读取 `.agents/product-marketing.md` 开头 — [README](https://github.com/coreyhaines31/marketingskills/blob/HEAD/README.md)；[marketing-loops/SKILL.md](https://github.com/coreyhaines31/marketingskills/blob/HEAD/skills/marketing-loops/SKILL.md)
- marketingskills 遵循 Agent Skills 规范（README 链接到 agentskills.io），自述兼容 Claude Code、Codex、Cursor、Windsurf；跨 agent 的共享目录约定是 `.agents/skills/`，Claude Code 用 `.claude/skills/` — [README](https://github.com/coreyhaines31/marketingskills/blob/HEAD/README.md)
- Anthropic 仓库根目录 LICENSE 为 Apache-2.0，marketing 与 sales 插件目录内各自还带一份 LICENSE；插件可单独安装（`claude plugin install marketing@knowledge-work-plugins`、`small-business@knowledge-work-plugins`）— [repo](https://github.com/anthropics/knowledge-work-plugins)；[marketing/README.md](https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/marketing/README.md)
- goose-skills 的许可边界："The skill files and scripts in this repository are MIT-licensed. The GooseWorks API they connect to is a separate paid service governed by its own terms"；"Most skills need the GooseWorks MCP server for paid media and live data"；付费调用按 GooseWorks credits 计费 — [README](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/README.md)
- goose 的 marketing-guide 规定了未连接时的降级：有 "local mode" 的 playbook 会把笔记存在当前文件夹，其余 playbook 只回复 "Connect GooseWorks first" — [marketing-guide/SKILL.md](https://github.com/gooseworks-ai/goose-skills/blob/HEAD/skills/marketing/marketing-guide/SKILL.md)
- aaron 仓库自述 "Every skill runs at Tier 1 with data you provide"，运行时只依赖 Bash 和 Python 标准库；每个 SKILL.md 的 frontmatter 里单独声明 `license: Apache-2.0` — [README](https://github.com/aaron-he-zhu/aaron-marketing-skills/blob/HEAD/README.md)；[memory-management/SKILL.md](https://github.com/aaron-he-zhu/aaron-marketing-skills/blob/HEAD/protocol/memory-management/SKILL.md)
- emotixco 的全部跨 skill 约定集中在一份约 3KB 的 `shared/conventions.md`，每个 skill 通过 `${CLAUDE_PLUGIN_ROOT}/shared/conventions.md` 引用它 — [shared/conventions.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/shared/conventions.md)；[skills/status/SKILL.md](https://github.com/emotixco/claude-skills-founder/blob/HEAD/skills/status/SKILL.md)
- founder-skill 的 4 个 Python 工具 "all standard-library Python. None touch the network"，并自带 `tests/` — [README](https://github.com/Jakeschincariol/founder-skill/blob/HEAD/README.md)
- ericosiu 的 skill 需要 `pip install -r requirements.txt` 和 `.env` 里的 API key 才能运行脚本 — [README](https://github.com/ericosiu/ai-marketing-skills/blob/HEAD/README.md)
- 不可直接复用的三类：`irinabuht12-oss/marketing-skills`、`Cold-IQ/ColdIQ-s-GTM-Skills`、`chadboyda/agent-gtm-skills` 的 GitHub license 字段均为空（无 LICENSE 文件，默认保留全部权利）；`huaxialucaicaizi/ai-startup-skills` 禁止商用且禁止上架到第三方 skill 商店 — [irinabuht12-oss](https://github.com/irinabuht12-oss/marketing-skills)；[ColdIQ](https://github.com/Cold-IQ/ColdIQ-s-GTM-Skills)；[chadboyda](https://github.com/chadboyda/agent-gtm-skills)；[huaxia LICENSE](https://github.com/huaxialucaicaizi/ai-startup-skills/blob/HEAD/LICENSE)

### Inferences
- 各仓库的强弱项（综合前三个问题的证据）：

| 仓库 | 主要优势 | 主要弱点 |
|---|---|---|
| marketingskills | 覆盖最广、更新最勤（当天仍有提交）、有 trigger eval 和 CI、上下文文档带版本与 Learnings、生态位最稳 | 无阶段顺序，默认用户已有产品和网站；验证 / 访谈阶段薄弱；53 个 skill 对新手有选择负担；README 商业导流和赞助集成较多 |
| Anthropic knowledge-work-plugins | 官方维护、Apache-2.0 含专利授权、`shared/` 规则质量高（尤其 chain-seams）、无连接器也能跑、有 router 和 onboarding | 面向已在经营的小企业而非从零的产品型创业；marketing 插件本身很浅；主要为 Cowork 设计 |
| goose-skills | 反馈闭环设计最完整（ledger、给上周建议打分、learning 晋升、gate skill）；playbook / step 分层清晰 | 强依赖付费的 GooseWorks MCP 和 "Brand Brain"；指令文本里大量出现其专有工具名，剥离成本高；2026-10 刚做过整库重写，稳定性存疑；偏品牌 / 电商广告 |
| aaron-marketing-skills | 学科内四阶段生命周期最系统；registry + 权威顺序解决了"多 skill 写同一事实"的冲突；有中文文档；零外部依赖 | 概念负担重（7 个自造缩写框架、registry 事件流），对独立开发者过度工程；单人维护；没有验证 / ICP 前置阶段 |
| emotixco claude-skills-founder | 最贴近零起步创始人；约定文件短小可直接照搬；事实 / 估计 / 占位符三分法；公开 eval 和"被劝退"的案例；有 status 汇总 | 仅 14 个 skill，执行层（SEO、广告、外呼）基本没有；不接任何真实指标；star 和社区规模小 |
| ericosiu ai-marketing-skills | 真正带可运行代码的实验引擎和统计检验；来自代理商实战 | 类别之间无共享上下文；安装是手动拷贝 + pip + API key；大量 skill 是视频 / 播客制作，偏离 GTM 主线；默认开启本地遥测 |

- 一个可行的组合思路：用 emotixco 的 `founder/` + `facts.md` 约定做阶段间交接骨架，借 marketingskills 的 product-marketing 章节模板定义"定位 / ICP"阶段的产出格式，借其 loop 规范（9 要素 + state 文件）定义执行阶段的循环，借 goose 的 outcomes-ledger 思路（状态枚举、样本量门槛、人工批准后才改规则）做结果回收，再自己补上各家都缺的"阶段退出 / 回退条件"。前两者是 MIT，goose 的 skill 文本也是 MIT，但其文本与专有工具耦合，适合借鉴结构而非复制原文。
- MIT 与 Apache-2.0 的内容混用时，派生作品需要同时保留两类版权声明；Apache-2.0 来源的文件若有修改还需标注改动。这是许可证的一般要求，不是这些仓库的特别约定。

### Gaps
- 没有逐个打开各仓库的 LICENSE 文件正文（huaxialucaicaizi 除外），license 类型取自 GitHub API 的 SPDX 识别结果；若某仓库在子目录另有不同许可，这里不会反映。
- marketingskills 的 `tools/PARTNERS.md` 和赞助集成指南对"复用后是否需保留合作方内容"有无要求，没有读。
- 各仓库 skill 内容本身的原创性（例如蒸馏自畅销书的 wondelai、founder-playbook 是否涉及原书版权；alirezarezvani 与 marketingskills 的重合内容谁先谁后）没有核查，复用这类内容前需要单独判断。
- 没有评估各 skill pack 在 Codex / Cursor 上的实际兼容性，兼容声明均来自各自 README。
