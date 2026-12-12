# GTM Engineering / 自动化执行管线类开源仓库调研

> 数据口径：所有 star / fork / 最后提交 / license / 贡献者数字均为 2026-11-10 通过 GitHub API（`gh api repos/<owner>/<repo>`）实时读取，README 与 docs 文件也是当天从仓库直接拉取的原文。未读到原文的内容一律放在 Gaps。

## 关键问题 1：这个方向有哪些开源仓库？（候选全景与入选的 6 个）

### Takeaway
截至 2026-11，"代码优先、可自托管、真正执行 GTM 动作"的开源仓库已经形成四个明显的形态：(a) 端到端 AI SDR/outbound agent（OpenOutreach、Sellbird、AgentSDR、oneshot-gtm、Franco、Warmbly），(b) 开源 Clay 替代/enrichment 工作台（OpenGTM、YALC），(c) 作为 system of record 的开源 CRM（Twenty），(d) 给 Claude Code/Codex 用的 GTM skills 与 MCP 集合。最强且互不重叠的 6 个是：OpenOutreach、Sellbird、OpenGTM、YALC、Twenty、AgentSDR。老牌候选 SalesGPT 与 LangGraph/CrewAI 示例已经停更，只适合当参考实现。

### Cited Findings

**入选的 6 个（详情见问题 2）**
- `eracle/OpenOutreach`：3,578 stars，GPL-3.0，描述为 "Open-source AI agent for B2B lead generation — describe your product, it finds the people who fit, explains why each one does, and emails them from your mailbox. Self-hosted CLI, one install." — [GitHub](https://github.com/eracle/OpenOutreach)
- `ethanplusai/sellbird`（原名 Harvey）：5,015 stars，AGPL-3.0，"the open-source outreach platform that runs on your Claude or ChatGPT plan" — [GitHub](https://github.com/ethanplusai/sellbird)
- `debpalash/OpenGTM`：105 stars，AGPL-3.0，"Open-source, self-hosted alternative to Clay.com for lead sourcing, enrichment waterfalls, AI research, buying signals, and outbound automation" — [GitHub](https://github.com/debpalash/OpenGTM)
- `Othmane-Khadri/YALC-the-GTM-operating-system`：327 stars，MIT，"YALC 1.0, the open-source Clay alternative. MIT, CLI-first, self-hosted, runs in Claude Code" — [GitHub](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system)
- `twentyhq/twenty`：60,715 stars，AGPLv3 为主（含商业授权文件），"The open alternative to Salesforce, designed for AI" — [GitHub](https://github.com/twentyhq/twenty)
- `Kandid-ai/AgentSDR`：76 stars，MIT，"Open-source AI SDR: email sequences, LinkedIn and WhatsApp outreach, enrichment tables, and an AI CRM that classifies every reply and drafts the answer" — [GitHub](https://github.com/Kandid-ai/AgentSDR)

**同形态的次选（已打开仓库核实元数据，未入选前 6 的原因见 Inferences）**
- `oneshot-agent/oneshot-gtm`：585 stars / 11 forks，MIT，TypeScript(Bun)，最后提交 2026-11-09，latest release v0.13.0（2026-11-03）。"GTM agent for technical founders. Pay-per-result." CLI + 本地 dashboard，单一 SQLite ledger；动作（research、enrichment、email、LinkedIn、SMS、voice、letters）由 OneShot 的付费 API 提供并按调用计费 — [GitHub](https://github.com/oneshot-agent/oneshot-gtm)
- `warmbly/warmbly`：1,010 stars / 174 forks，Apache-2.0，Go，最后提交 2026-11-10，release v0.7.2（2026-11-08）。冷邮件 campaign + mailbox warmup + unified inbox + CRM + deliverability + "visual reply playbooks with AI steps"，集成 HubSpot、Slack、Zapier、REST API、webhooks；控制面（API/Postgres/Redis/event bus）与执行面（Go workers）分离 — [GitHub](https://github.com/warmbly/warmbly)
- `GortexAI/franco`：692 stars / 389 forks，MIT，Python，创建于 2026-10-15，最后提交 2026-10-18，release v0.5.1。"an outbound sales agent that runs on your Claude Code or Codex subscription"，三种模式 `generated` / `templates` / `raad`，CSV 导入名单，默认 preview + 人工签发 — [GitHub](https://github.com/GortexAI/franco)
- `filip-michalsky/SalesGPT`：2,813 stars / 615 forks，MIT，最后提交 2024-09-17（"Update README.md"），60 个 open issues。定位是 "Context-aware AI Sales Agent"：按销售对话阶段行动的对话型 agent，支持 voice/email/SMS，工具含产品知识库、Stripe 付款链接、Calendly，经 LiteLLM 接任意模型 — [GitHub](https://github.com/filip-michalsky/SalesGPT)
- `kaymen99/sales-outreach-automation-langgraph`：411 stars / 95 forks，**无 LICENSE（GitHub API 返回 license=null）**，最后提交 2025-01-15，单人 30 次提交。LangGraph 流程：LinkedIn/官网/新闻研究 → 分析报告 → 按标准 qualification → 个性化邮件 + outreach 报告（RAG 取案例）+ SPIN 面谈脚本 → 回写 HubSpot/Airtable/Google Sheets — [GitHub](https://github.com/kaymen99/sales-outreach-automation-langgraph)
- `n8n-io/n8n`：209,960 stars，GitHub 识别 license 为 NOASSERTION，仓库自述为 "Fair-code workflow automation platform with native AI capabilities … 400+ integrations" — [GitHub](https://github.com/n8n-io/n8n)
- pipe0 的审计文章（厂商博客，带立场）认为多数自称 "open source Clay alternative" 的仓库只是 provider API 外面的一层薄壳，并称 n8n 可能是最接近完整开源 Clay 的选手 — [pipe0 blog](https://pipe0.com/blog/open-source-clay-alternative)

**Skills / MCP / 列表类（GitHub 搜索结果，未逐一读 README，仅记录元数据）**
- `explorium-ai/gtm-skills`：358 stars，MIT，"GTM Skills for Claude & Codex"，最后提交 2026-10-25（依赖 Explorium 自家数据）— [GitHub](https://github.com/explorium-ai/gtm-skills)
- `GetBrew/growth-engineer`：218 stars，MIT，"Open-source catalog of go-to-market tools and workflows, written as markdown files any agent can run. Includes a read-only MCP server" — [GitHub](https://github.com/GetBrew/growth-engineer)
- `marketinguys/awesome-gtm-engineering`：179 stars，MIT，最后推送 2025-06-08（已一年多未更新）— [GitHub](https://github.com/marketinguys/awesome-gtm-engineering)
- `keinsaasforever/gtm-pipeline-skills`（75 stars，MIT）、`getaero-io/gtm-eng-skills`（74 stars，MIT）、`Othmane-Khadri/gtm-engineer-playbook`（60 stars，MIT）、`getcargohq/cargo-skills`（22 stars，MIT）— [topic: gtm-engineering](https://github.com/topics/gtm-engineering)
- `impecablemee/gtm-mcp`：70 stars，**无 LICENSE**，最后提交 2026-04-20。"One /launch command: find companies (Apollo), classify with AI, extract contacts, write deeply personalized sequences, push to SmartLead. Zero LLM calls inside the server" — [GitHub](https://github.com/impecablemee/gtm-mcp)
- `kkrlstrm/gtm-pipeline`：19 stars，Apache-2.0，"a plain-English campaign brief becomes a deduped, qualified, enriched, sequencer-ready contact list in seven stages, with swappable data providers" — [GitHub](https://github.com/kkrlstrm/gtm-pipeline)
- `getcargohq/cargo-manifest`：11 stars，MIT，"An open-source monorepo holding your company context (ICP, personas, plays, proof, cadence) so AI agents can build and run a self-driving GTM engine"（topic `gtm-as-code`）— [GitHub](https://github.com/getcargohq/cargo-manifest)
- 其他 Clay 替代小仓库：`buildingopen/opengtm`（63，MIT，最后推送 2026-04-09）、`VecterAI/reacher-x`（47，AGPL-3.0）、`masteranime/enrichment-kit`（43，MIT）、`clawnify/OpenProspector`（32，MIT）、`openenrich/openenrich`（12，AGPL-3.0）— [topic: clay-alternative](https://github.com/topics/clay-alternative)

**没找到的东西**
- GitHub 搜索 `crewai sales`：最高的仓库只有 13 stars（`hollaugo/crewai-sales-report-generator`，2024-03 后未更新），其余为课程作业级别 — [GitHub search](https://github.com/search?q=crewai+sales&type=repositories&s=stars)
- GitHub 搜索 n8n + GTM / lead generation 的模板合集：最高约 20 stars，没有成规模、有维护的 "n8n GTM workflow template collection" 仓库 — [GitHub search](https://github.com/search?q=n8n+gtm&type=repositories&s=stars)

### Inferences
- 这个赛道在 2026 年明显从 "LangChain/CrewAI 多 agent demo" 迁移到了 "跑在 Claude Code / Codex 订阅上的本地 CLI + SQLite + 人工审批队列"：Sellbird、Franco、YALC、OpenOutreach、oneshot-gtm 都是这个形态，而 SalesGPT（2024-09 停更）和 kaymen99 的 LangGraph 示例（2025-01 停更）没有后继提交。
- 未入选前 6 的理由：oneshot-gtm 的动作层绑定 OneShot 自家付费 API（代码 MIT，但不能脱离该厂商运行）；Warmbly 是发送/预热基础设施，漏斗覆盖窄于 Sellbird/AgentSDR；Franco 上线不足一个月且 star/fork 比例异常（见问题 2 的 Gaps）；SalesGPT 与 LangGraph 示例停更，后者无 license，法律上不能算开源。
- n8n 是 fair-code（Sustainable Use License），应归类为 source-available 而非开源；它适合做胶水层，但本次没有找到值得推荐的 GTM 模板仓库。

### Gaps
- 没有逐个打开 skills 类仓库（explorium、getaero、cargo-skills 等）的 README，上面只有 GitHub API 返回的描述与元数据，具体包含哪些 skill、是否强依赖厂商付费 API 未核实。
- Web 搜索提到的 "BlackMagic AI 开源 GTM engineering 平台"（[新闻稿](https://www.barchart.com/story/news/1567650/blackmagic-ai-launches-open-source-alternative-to-clay-ai-for-gtm-engineering)）在 GitHub 上只找到 0 star 的 `furudo-erika/blackmagic-desktop`，无法确认是否同一项目；"blivz" 只找到 5 stars 的 `reduce/blivz`（AGPL-3.0，无描述）。两者都未纳入。
- n8n 官方模板库（n8n.io/workflows）里的 GTM 模板没有调研，只查了 GitHub 仓库。

## 关键问题 2：六个入选仓库逐个拆解（stars、最后提交、license、管线阶段、架构、创始人怎么用、优劣）

### Takeaway
六个仓库覆盖的漏斗段各不相同：OpenOutreach 与 Sellbird 是"从一句产品描述到发出邮件并处理回复"的全自动 outbound；OpenGTM 与 YALC 是 enrichment/编排工作台；AgentSDR 是多渠道发送 + 回复分诊的工作区；Twenty 是 CRM 底座。对没有销售团队的创始人，Sellbird 和 OpenOutreach 的上手成本最低（一条命令、无需自带名单），OpenGTM 和 Twenty 需要 Docker 运维。

### Cited Findings

#### 2.1 eracle/OpenOutreach（+ OpenOutFind + OpenOutSend）
- 元数据：3,578 stars / 645 forks / 0 open issues；GPL-3.0；Python；仓库创建于 2016-10-07；最后提交 2026-11-09；无 GitHub Release（经 `uv tool install openoutreach` 分发）；贡献者 eracle 1,021 次提交，其次 pyup-bot 42、josephlimtech 9 — [GitHub](https://github.com/eracle/OpenOutreach)
- 拆成三个包：OpenOutFind（discovery、qualification、enrichment、CRM；36 stars，GPL-3.0，最后提交 2026-11-09）、OpenOutSend（outreach agent、mailbox、send guards；17 stars，**MIT**，最后提交 2026-11-07）、OpenOutreach（orchestrator：一次安装、一个向导、一条命令）— [README](https://github.com/eracle/OpenOutreach#-three-packages-one-product)、[OpenOutFind](https://github.com/eracle/OpenOutFind)、[OpenOutSend](https://github.com/eracle/OpenOutSend)
- 管线阶段原文："Discover → qualify → gate → resolve → write → send"：(1) 用户给产品描述和 campaign 目标；(2) LLM 生成搜索关键词，从 BetterContact Lead Finder（licensed 数据源）翻页取 firmographic profile，此步不计费；(3) 按已接受 lead 的计数决定下一个查询；(4) LLM 逐个对照 ICP 判定并写出理由，Gaussian Process over profile embeddings 从判定中学习并挑选下一个要判定的人；(5) confidence gate 只给最匹配的 lead 购买 verified work email（每命中一个 1 credit）；(6) outreach agent 写 opener，send guards（发送窗口、日上限、节奏）决定何时从自己的邮箱发出 — [README: How It Works](https://github.com/eracle/OpenOutreach#-how-it-works)
- 创始人用法：`uv tool install openoutreach && openoutreach`；需要 4 样东西：LLM API key（OpenAI/Anthropic/任意 OpenAI 兼容端点）、BetterContact key（免费账户 40 credits）、产品描述 + 目标市场、带 app password 的发件邮箱（Google Workspace 开箱即用）。命令有 `init` / `find N` / `find N emails` / `send` / `run N` / `status`，状态全部存在 `~/.openoutreach` — [README: Quick Start](https://github.com/eracle/OpenOutreach#-quick-start)
- 输出：CSV 列为 `email, first_name, last_name, company, title, website, linkedin_url, reason, lead_id, qualified_at`，列名刻意对齐 Instantly 与 Smartlead 的导入器；"There is no score column, on purpose"，fit 判定是 LLM 写的一句话理由 — [README: What You Get Out](https://github.com/eracle/OpenOutreach#-what-you-get-out)
- 合规定位："zero platform-ToS surface: browserless, no social-network account, no scraping" — [README](https://github.com/eracle/OpenOutreach#-what-is-openoutreach)
- 回复处理（OpenOutSend）：`outsend send` 一次 pass 会读邮件、回复所有 lead 已回信的线程、发后续步骤和 follow-up；回复经 IMAP 读取；bounce/complaint 从收件箱读取；opt-out 支持回复 "stop" 与 `List-Unsubscribe`；`OUTSEND_REPLIES=hold` 可让无人值守的 pass 不自动回复 — [OpenOutSend README](https://github.com/eracle/OpenOutSend)
- 商业模式：维护者声明收入来自 BetterContact 的 affiliate 链接；另提供代跑服务（前 10 个 lead 免费，之后 $2/lead）— [README: How OpenOutreach Stays Free](https://github.com/eracle/OpenOutreach#-how-openoutreach-stays-free)
- 法律提示：README 的 Legal Notice 摘要提到 "automatic newsletter subscription for non-opt-in jurisdictions" 与 "the central contacts store" — [README: Legal Notice](https://github.com/eracle/OpenOutreach#-legal-notice)

#### 2.2 ethanplusai/sellbird（原 Harvey）
- 元数据：5,015 stars / 1,068 forks / 42 open issues；AGPL-3.0（0.3.x 及之前的 Harvey 版本为 MIT，保留在 NOTICE）；Python 3.11+；创建于 2026-03-12；最后提交 2026-11-08；latest release v0.4.0（2026-11-06）；贡献者 ethanplusai 372、gabrielaoimevbore-beep 59、thekasyap 12；仓库累计 23 个 issue、209 个 PR — [GitHub](https://github.com/ethanplusai/sellbird)、[README: License](https://github.com/ethanplusai/sellbird#license)
- 管线阶段（README 表格）：Find companies（默认 OpenStreetMap 免费，或付费源，付费搜索先显示成本）→ Learn why they'd buy（读公司官网提取用户确认过的 buying signals，"No model calls, no cost"）→ Find who decides（官网上的 owner/manager，每家公司最多 2 人）→ Check the address（学邮箱 pattern 并验证，标记 verified/risky/guess/invalid）→ Write and send（Gmail、Microsoft 365 或 SMTP，受日上限与对方办公时间约束）→ Handle replies（读回复、起草答复、处理自动回复和 opt-out）— [README: What it does](https://github.com/ethanplusai/sellbird#what-it-does)
- LLM 用法：不走 API key，而是调用本机已登录的 Claude Code CLI（Claude Pro/Max）或 Codex（ChatGPT 套餐），模型工具全部禁用、在空临时目录里隔离运行；会读取订阅配额并自我限流（`max_daily_claude_percent: 80`）— [docs/how-it-works.md](https://github.com/ethanplusai/sellbird/blob/main/docs/how-it-works.md)
- 架构：15 分钟一次的 heartbeat 循环（Wake → Quiet hours? → Budget OK? → Decide → Act → Log → Sleep），优先级由确定性代码决定：`handle replies > send campaigns > write campaigns > prospect > idle (analyze)`；agents 目录含 scout、writer、sender、handler、analyst；状态存 SQLite（`state.py`：schema、observations、cohorts）；dashboard 是 FastAPI JSON API + 无构建步骤的前端；销售知识在可编辑 Markdown 的 `skills/` 与 `prompts/` — [docs/how-it-works.md](https://github.com/ethanplusai/sellbird/blob/main/docs/how-it-works.md)
- 创始人用法：`git clone` 后在仓库里启动 `claude` 并说 "set up Sellbird for me"（仓库的 CLAUDE.md 充当安装向导）；或手动 `sellbird train https://your-company.com` → `sellbird signals --confirm free` → `sellbird discover` → `sellbird dashboard` → `sellbird run`；只要名单可以在 verify 后 `sellbird export` 出 sequencer-ready CSV — [README: Quick start](https://github.com/ethanplusai/sellbird#quick-start)
- 安全闸：所有外发邮件默认停在 Outbox 等人工批准，直到用户自己开 autopilot；无模型参与的 pre-send check 会拦截未填充的 merge tag、禁用短语、超长邮件、多余链接、不可投递地址；`sellbird sending pause` 是总开关 — [README: Nothing sends without you](https://github.com/ethanplusai/sellbird#nothing-sends-without-you)
- 成本声明：默认数据源 $0，最便宜的付费源约 $0.37/1,000 条；"No Apollo, ZoomInfo, Clearbit or Clay"；需要一个约 $7/月的 Google Workspace 邮箱 — [README: No model API bill](https://github.com/ethanplusai/sellbird#no-model-api-bill)
- 目标客群：文档称它最强的是 "small local businesses with 5–50 people"，演示数据是向屋顶工、牙科诊所、HVAC 店卖在线预约 — [docs/how-it-works.md](https://github.com/ethanplusai/sellbird/blob/main/docs/how-it-works.md)
- Roadmap 已完成项含 "reply handling with intent classification"、"bounce detection and kill switch"；Next 含 "scheduled re-observation so signal changes trigger outreach"、calendar 自动约会；明确不做全自动 AI cold dialer（引用 FCC 24-17 / TCPA）— [docs/roadmap.md](https://github.com/ethanplusai/sellbird/blob/main/docs/roadmap.md)
- 文档内部不一致：README 的文档表写 "The 29 signals"，how-it-works.md 的项目结构注释写 "the 23-signal catalog" — [README](https://github.com/ethanplusai/sellbird#documentation)；[docs/how-it-works.md](https://github.com/ethanplusai/sellbird/blob/main/docs/how-it-works.md)
- 有托管版 sellbird.ai（early access），代替用户配置发信域名、收件箱和 warmup — [README](https://github.com/ethanplusai/sellbird)

#### 2.3 debpalash/OpenGTM
- 元数据：105 stars / 35 forks / 15 open issues；AGPL-3.0（仓库含 CLA.md、CLA-CORPORATE.md、DCO）；主语言 Go；创建于 2026-08-24；最后提交 2026-11-08；latest release v3.0.0（2026-09-24）；贡献者 velixio 1,879、debpalash 589、rudycelekli 60 — [GitHub](https://github.com/debpalash/OpenGTM)
- 功能面：Workbooks（导入 leads、公式列、HTTP 列、enrichment waterfall、AI research、输出列，运行前显示预估花费）；Live audiences（分群、监控 hiring 与 buying signals、定时刷新与 automation）；Activation（HubSpot、Salesforce、Slack、Sheets、Airtable、Instantly、Smartlead、webhooks、数据仓库、consent-gated 广告受众）；Agent access（REST、webhooks、带 scoped read/write 的可审计 MCP server）— [README: What you can build](https://github.com/debpalash/OpenGTM#what-you-can-build)
- 架构：nginx → Go API（内嵌 React UI）→ PostgreSQL（强制 workspace RLS）+ 持久化 job queue；Redis 做进度；Go worker + Go scheduler；独立的内部 browser service（Playwright，唯一的 Python，无 DB 访问、无 secrets）— [README: How it fits together](https://github.com/debpalash/OpenGTM#how-it-fits-together)
- 安装：需要 Git、Docker Compose v2、约 4 GB RAM；`./scripts/install.sh`；"No provider key is required to try the demo"；首次访问用一次性 setup token 建管理员 — [README: Run it](https://github.com/debpalash/OpenGTM#run-it)
- 支持从 Clay 表 / CSV 导入并做列映射 — [README: See the workbench](https://github.com/debpalash/OpenGTM#see-the-workbench)
- 自述范围："OpenGTM covers the discover → enrich → segment → act → learn loop. It is not a pixel-for-pixel Clay clone, and the provider catalog is still growing"；公开多租户托管还需额外的安全工作 — [README: Scope and contribution](https://github.com/debpalash/OpenGTM#scope-and-contribution)
- 项目状态信号：README 写明 dashboard 需从 `main` 构建，"published release tags may contain an earlier UI"；正在公开招募 co-maintainer；后端刚从 Python 迁到 Go — [README](https://github.com/debpalash/OpenGTM#co-maintainer-wanted)
- 文档滞后：`docs/architecture.md` 自称 "describes the deployed architecture"，但内容仍是 FastAPI + Alembic + Python worker，与 README 的 Go 后端描述不一致 — [docs/architecture.md](https://github.com/debpalash/OpenGTM/blob/main/docs/architecture.md)

#### 2.4 Othmane-Khadri/YALC-the-GTM-operating-system
- 元数据：327 stars / 91 forks / 9 open issues；MIT；TypeScript（Node ≥ 20，npm 包 `yalc-gtm-os`）；创建于 2026-01-04；**最后提交 2026-08-20**；latest release v0.13.2（2026-05-01）；贡献者 Othmane-Khadri 289、ifarahi 32 — [GitHub](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system)
- 定位变化：README 明说此仓库是 "YALC 1.0, the first generation and the open-source one"，状态 "Available, feature complete"；公司当前产品是 Yalc 2.0（在客户现有 CRM、sequencer、call recorder 上编排预置 agent，对标 "8k/mo agency retainer"），不在此仓库 — [README](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system#yalc-10-the-open-source-clay-alternative)
- 功能：20 个内置 skills；7 个 provider（Unipile、Crustdata、Firecrawl、Notion、FullEnrich、Instantly、Anthropic）；LinkedIn + Email 多渠道 campaign 并带 A/B variant testing；intelligence store；chi-squared 显著性检验；campaign dashboard；DB-backed token bucket 限流；outbound validation；launchd 后台 agent；自然语言编排 — [README: Features at a Glance](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system#features-at-a-glance)
- 架构五层：CLI → Skills → Providers → Services（API wrapper、rate limiter、outbound validator）→ Data（Drizzle ORM、SQLite/Turso、Intelligence Store）；规则是 "Service → Provider → Skill. Never skip layers" — [README: Architecture](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system#architecture)
- 数据模型：`~/.gtm-os/` 下的 `framework.yaml`（ICP、positioning、signals）、`qualification_rules.md`、`campaign_templates.yaml`、`search_queries.txt`；项目目录下 `data/leads`、`data/intelligence`、`data/campaigns` — [README](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system#using-yalc-from-claude-code-ide-or-terminal)
- 创始人用法：`npm i -g yalc-gtm-os && yalc-gtm start`，只问公司网址，抓站点合成 GTM framework，在 `http://localhost:3847/setup/review` 逐节确认；之后 `yalc-gtm orchestrate "find 10 SaaS CTOs matching my ICP and qualify them"`、`campaign:create --title … --hypothesis …`、`campaign:track`、`leads:qualify`（7-gate qualification） — [README: Quick start](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system#quick-start)
- 在 Claude Code 会话里运行时 Anthropic 与 Firecrawl key 变为可选（由父会话提供 LLM 与 WebFetch）；无人值守（cron/launchd/CI）时仍需 `ANTHROPIC_API_KEY` — [README](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system#running-yalc-inside-claude-code-no-extra-keys-required)
- 打包了 24 个来自 lemlist 开源库的 Claude Code skills 加旗舰编排 skill `lemlist-campaign-from-icp`，配合 `.mcp.json` 里的 lemlist MCP server，把一句 ICP 描述变成 lemlist 里一个 paused 的 campaign（50 个 enriched leads + 3 封邮件序列）— [README: Lemlist Claude Code skills](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system#lemlist-claude-code-skills-claudeskillslemlist--claudeskillslemlist-campaign-from-icp)
- 扩展机制：声明式 YAML adapter manifest（`configs/adapters/`，已带 peopledatalabs、hubspot、brevo、vercel），`provider-builder` skill 可从厂商文档 URL 生成 manifest — [README: Providers](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system#providers)

#### 2.5 twentyhq/twenty
- 元数据：60,715 stars / 10,035 forks / 99 open issues；TypeScript（NestJS、React、PostgreSQL、GraphQL，见 topics）；创建于 2022-12-01；最后提交 2026-11-09；latest release twenty/v2.57.1（2026-11-09）；核心贡献者 charlesBochet 2,038、FelixMalfait 1,596、bosiraphael 1,231、martmull 984 — [GitHub](https://github.com/twentyhq/twenty)
- License（open-core，需明确标注）：LICENSE 写明 "mostly licensed under the GNU Affero General Public License v3.0"，但带 `/* @license Enterprise */` 注释的文件适用商业授权；CLI、twenty-sdk、twenty-client-sdk、create-twenty-app、twenty-shared、twenty-ui 及 `packages/twenty-apps` 下的应用为 MIT；并附 AGPLv3 第 7 条的 "Twenty Application Exception" — [LICENSE](https://github.com/twentyhq/twenty/blob/main/LICENSE)
- 定位："Twenty gives you the building blocks of a modern CRM (objects, views, workflows, and agents) and lets you extend them as code"；用 `twenty-sdk/define` 的 `defineObject` 把对象、字段、视图写成代码，`twenty app publish` 发布到 workspace — [README](https://github.com/twentyhq/twenty#installation)
- 自托管：官方提供 Docker Compose 部署 — [docs](https://docs.twenty.com/developers/self-host/capabilities/docker-compose)
- Agent 接入：仓库提供官方 agent skills（`packages/twenty-agent-skills`，适用于 Claude Code、Codex、Cursor、Pi），文档目录中有 `user-guide/ai/capabilities/mcp.mdx` — [README](https://github.com/twentyhq/twenty#installation)、[MCP 文档源文件](https://github.com/twentyhq/twenty/blob/main/packages/twenty-docs/user-guide/ai/capabilities/mcp.mdx)

#### 2.6 Kandid-ai/AgentSDR
- 元数据：76 stars / 29 forks / 5 open issues；MIT；TypeScript（Next.js 16、React 19、Drizzle、Better Auth、Bun）；创建于 2026-10-02；最后提交 2026-11-05；latest release v0.3.1（2026-10-08）；贡献者 youseai 158 次提交（基本单人），出品方 Kandid — [GitHub](https://github.com/Kandid-ai/AgentSDR)
- 管线（README mermaid 图）：Leads（导入或建名单）→ Tables（15 个 provider + AI 列 + HTTP 调用逐行 enrichment，含 Apollo、Hunter、Lusha、Findymail、ZeroBounce）→ Reach out（Email 自有邮箱 / LinkedIn 邀请与消息 / WhatsApp 消息与通话）→ 所有回复进一个队列 → AI CRM 分类并起草 → 人工一键批准 → Pipeline 与 analytics — [README: How it works](https://github.com/Kandid-ai/AgentSDR#how-it-works)
- 架构：单个 Next.js 应用 + 单个 PostgreSQL 16+，页面、API、后台 worker、定时任务同进程，"no queue server or Redis"；Unipile 提供 LinkedIn 与 WhatsApp（webhook 回推），Gmail 经 Pub/Sub push，Cloudflare R2 存通话录音，OpenRouter 提供全部 AI 能力；凭据 AES-256-GCM 加密；多 organization 隔离有端到端测试 — [README: Architecture diagram](https://github.com/Kandid-ai/AgentSDR#how-it-works)
- 创始人用法：`curl -O …/docker-compose.yml && docker compose up -d`，打开 `localhost:3000` 建管理员与 organization，在 Settings 里连接各服务 — [README: Get started](https://github.com/Kandid-ai/AgentSDR#get-started)
- 回复处理：分类为 interested / meeting requested / not now / out of office 并显示理由；草稿（含 follow-up 步骤）停在 "Action required" 等人发送；AI 有把握时可自行推进 pipeline 阶段 — [README: FAQ](https://github.com/Kandid-ai/AgentSDR#faq)
- 限制：邮件只支持 Google Workspace（service account + domain-wide delegation），Microsoft 365 尚不支持；每邮箱默认日上限 30；LinkedIn 付费账号 30 邀请/天、免费 5/天；WhatsApp 通话依赖 Chrome 扩展和 WhatsApp Web 英文界面 — [README: FAQ](https://github.com/Kandid-ai/AgentSDR#faq)
- 风险自述："LinkedIn's terms do not allow automation and accounts can be restricted; WhatsApp bans numbers that send unsolicited bulk messages" — [README: Responsible use](https://github.com/Kandid-ai/AgentSDR#responsible-use)
- Analytics："Replies, positive replies, meetings and customers, by channel and over time" — [README](https://github.com/Kandid-ai/AgentSDR#everything-in-one-workspace)

### Inferences
- **对无销售团队创始人的优劣（基于以上事实的判断）**
  - OpenOutreach：优势是输入只有一句产品描述、每个 lead 带可读理由、无 LinkedIn 账号封禁面、CLI 可管道组合；劣势是 discovery 与邮箱查找都压在 BetterContact 一个供应商上，GPL-3.0，基本是单人维护（eracle 占绝大多数提交），只有邮件一个渠道。
  - Sellbird：优势是不产生模型 API 账单、默认数据源免费、默认人工审批、闭环到回复处理，活跃度在同类里最高（8 个月 209 个 PR）；劣势是强项在本地小商户（OpenStreetMap + 官网信号），对 B2B SaaS/企业客户的 ICP 未必适配；依赖把消费级 Claude/ChatGPT 订阅用于自动化循环，文档自己提示 "Check the terms and usage limits of the provider you choose"；AGPL-3.0。
  - OpenGTM：优势是功能面最接近 Clay（workbook、waterfall、signals、activation、MCP），零 key 可试；劣势是只有 105 stars、上线不到三个月、刚做完 Python→Go 重写且文档与代码脱节、在招 co-maintainer，运维要 Docker + Postgres + Redis，对单人创始人偏重；AGPL-3.0 + CLA。
  - YALC：优势是 MIT、有明确的实验数据模型（hypothesis、A/B、显著性检验）、Claude Code 内零 key 可跑；劣势是公司重心已转向闭源的 Yalc 2.0，开源仓库自 2026-08-20 起无提交，且完整功能需要 Unipile、Crustdata、FullEnrich、Instantly、Notion 等多个付费 key。
  - Twenty：优势是社区与维护强度远超其他五个，适合作为所有管线的 system of record；劣势是它本身不做 sourcing、enrichment、发送，创始人拿到的是 CRM 底座而非现成管线；open-core，部分文件商业授权。
  - AgentSDR：优势是 MIT、部署最简单（单 app + 单 Postgres）、多渠道回复统一分诊；劣势是上线仅一个多月、76 stars、单人提交，没有 lead discovery（需自带名单），LinkedIn/WhatsApp 自动化有封号风险。
- OpenOutreach 仓库创建于 2016 年，而当前 README 描述的是 2026 年重写后的 browserless 产品，因此 3,578 stars 中有相当部分应是该仓库早期形态积累的，不能等同于对当前架构的认可度。
- OpenGTM 的最大贡献者是 `velixio`（1,879 次提交）而非仓库所有者 `debpalash`（589），结合 `.mailmap` 文件的存在，可能是同一人的多个身份或 AI 代理提交，无法从元数据判定。

### Gaps
- Star 真实性无法验证：GitHub stargazers 时间线接口返回 404，未能抽样检查。Franco（692 stars / 389 forks，仅约 15 次人工提交、上线 3 天后即无提交）与 oneshot-gtm（585 stars / 11 forks）的 star/fork 比例都偏离常态，Sellbird 8 个月 5,015 stars 也未独立核实；建议报告里把 star 数当作弱信号。
- Twenty 的 workflow 引擎、AI agent、MCP server 的具体能力（触发器类型、能否驱动外发、MCP 暴露哪些工具）没有读到原文，只确认了 README 的一句概述和 MCP 文档文件存在。
- OpenGTM 的 provider 目录（具体支持哪些 enrichment 供应商、waterfall 如何排序）、"buying signals" 的数据来源没有读到原文。
- 六个仓库都没有找到独立第三方的实测评测（回复率、送达率、数据覆盖率）；所有效果与成本数字均为维护者自述。
- 各项目的维护者背景（公司、融资、全职与否）未调研；仅知 AgentSDR 出自 Kandid、YALC 背后有 yalc.ai 商业产品、Sellbird 有托管版 sellbird.ai、OpenOutreach 有代跑服务 openoutreach.app。

## 关键问题 3：哪些带测量与反馈闭环，哪些是单向执行？

### Takeaway
真正把结果数据回灌到 targeting 或 messaging 的只有 YALC（A/B variant + chi-squared + 带置信度生命周期的 intelligence store）；OpenOutFind 有 active learning，但学的是 LLM 的 qualification 判定而非回复/成交，且作者自己声明尚未证明优于随机。其余仓库的"闭环"止于回复分类、起草答复和报表，转化数据不会自动改变下一轮找谁、写什么。

### Cited Findings
- **YALC（有闭环，设计最完整）**："Intelligence store — learns from every campaign outcome (hypothesis → validated → proven)"；"Statistical significance — chi-squared testing to pick variant winners"；`campaign:create` 需要 `--hypothesis`；贡献规范要求 "Wire campaign outcomes to the intelligence store" — [README](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system#features-at-a-glance)
- YALC intelligence 条目 schema：`category`（icp / channel / content / timing / provider / qualification / campaign / competitive）、`insight`、`evidence[]`、`confidence`、`confidence_score`、`segment`、`supersedes`；生命周期为 Hypothesis（10-30 分，单次观察，"Do not use in prompts"）→ Validated（40-70 分，2 个以上独立证据，可用于 qualification 与内容生成）→ Proven（80-100 分，30+ 数据点、跨 14+ 天、无反例）— [data/intelligence/README.md](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system/blob/main/data/intelligence/README.md)
- YALC 捆绑的 lemlist skills 里有 "Loop (companion)" 层：`reply-handler`、`outbound-analyst` — [README](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system#lemlist-claude-code-skills-claudeskillslemlist--claudeskillslemlist-campaign-from-icp)
- **OpenOutreach / OpenOutFind（targeting 侧有学习，但不吃回复数据）**：Gaussian Process over profile embeddings 从 LLM 判定中学习并挑选下一个判定对象；探索策略用 BALD（Bayesian Active Learning by Disagreement）；大池子先按 √N 随机抽样校准；冷启动用合成的理想 profile 作为正样本 — [OpenOutFind README](https://github.com/eracle/OpenOutFind)
- 作者的保留声明："The learning loop is an active experiment — it is not yet shown to beat picking at random, and no claim is made that it does." — [OpenOutreach README](https://github.com/eracle/OpenOutreach#-how-it-works)
- Find 与 Send 之间被刻意设计为单向："The export is a one-way boundary. Leads leave; nothing comes back. There is no inbound endpoint, no reply vocabulary and no callback to register" — [OpenOutFind README](https://github.com/eracle/OpenOutFind)
- OpenOutreach 明确不输出分数："The model's confidence is a spend gate for the paid lookup, not a quality signal" — [README](https://github.com/eracle/OpenOutreach#-what-you-get-out)
- **Sellbird（回复闭环到对话，未见回灌 targeting）**：heartbeat 优先级里 `handle replies` 最高，空闲时执行 `idle (analyze)`，有 `analyst` agent；roadmap 已完成 "reply handling with intent classification"，"scheduled re-observation so signal changes trigger outreach" 仍在 Next — [docs/how-it-works.md](https://github.com/ethanplusai/sellbird/blob/main/docs/how-it-works.md)、[docs/roadmap.md](https://github.com/ethanplusai/sellbird/blob/main/docs/roadmap.md)
- Sellbird 的设计理念把数据库当作长期资产："The same signals observed over quarters — who changed agencies, who started spending on ads … is worth a great deal"，并强调 signals 由用户确认："Sellbird proposes signals; you confirm them" — [docs/how-it-works.md](https://github.com/ethanplusai/sellbird/blob/main/docs/how-it-works.md)
- **AgentSDR（测量有，自动反馈无）**：每条回复被分类并附草稿；analytics 按渠道与时间展示 replies、positive replies、meetings、customers；AI 只在有把握时推进 pipeline 阶段，其余等人处理 — [README](https://github.com/Kandid-ai/AgentSDR#everything-in-one-workspace)
- **OpenGTM（声称有 learn，未见实现细节）**：README 自述覆盖 "discover → enrich → segment → act → learn loop"；仓库内搜索到一份规格文档 `docs/specs/sourcing-source-reliability-scoring-spec.md`（数据源可靠性评分）— [README](https://github.com/debpalash/OpenGTM#scope-and-contribution)、[spec 文件](https://github.com/debpalash/OpenGTM/blob/main/docs/specs/sourcing-source-reliability-scoring-spec.md)
- **oneshot-gtm（成本归因 + 扩张前检查）**："Every paid call leaves a signed receipt, so spend per reply is a record and not an estimate"；`handoff` 命令在扩量前检查回复和成交，"say so when it is too early"；ledger 中有 `deal_outcomes`、`meetings` 表 — [README](https://github.com/oneshot-agent/oneshot-gtm#what-it-will-not-let-you-do)、[ROADMAP.md](https://github.com/oneshot-agent/oneshot-gtm/blob/main/ROADMAP.md)
- **Warmbly（事件测量）**：opens、clicks、replies 实时进入 dashboard；deliverability 模块跟踪 bounces、complaints、suppression、inbox placement — [README](https://github.com/warmbly/warmbly#features)
- **单向执行（无反馈）**：kaymen99 的 LangGraph 流程止于生成邮件、报告并回写 CRM 状态 — [README](https://github.com/kaymen99/sales-outreach-automation-langgraph)；SalesGPT 的 "context-aware" 指单次对话内的阶段判断，不是跨 campaign 学习 — [README](https://github.com/filip-michalsky/SalesGPT)

### Inferences
- 可以把闭环程度分成四级：L0 单向执行（LangGraph 示例、gtm-mcp、多数 skills 包）；L1 回复分诊 + 报表（Sellbird、AgentSDR、Warmbly、OpenOutSend）；L2 有成本/结果归因并用于"是否扩量"的人工决策（oneshot-gtm）；L3 结果自动回写为可被后续生成与 qualification 读取的知识（YALC）。OpenOutFind 属于另一条轴：它在 qualification 内部做在线学习，但标签来源是 LLM 而非市场反馈。
- 当前开源生态的空白正是"回复/会议/成交 → 自动更新 ICP 权重与文案"这一段：除 YALC 外没有仓库提供实验对象（hypothesis、variant、显著性判定）的数据模型，而 YALC 的开源版又已停止迭代。一个 stage-based 框架如果要差异化，这里是最明确的切入点。
- OpenOutreach 把 Find/Send 之间设计成单向边界是出于可组合性（任何 sender 平等接入），这也意味着要做反馈闭环必须在它外面另建一层，把 outsend 的回复结果映射回 lead_id 再喂给 finder。

### Gaps
- 没有读 YALC 的 `src` 代码确认 intelligence store 是否真的被 qualification/personalize 的 prompt 读取，以及 chi-squared 的实现细节；以上依据是 README 与 schema 文档的自述。
- Sellbird 的 `analyst` agent 具体产出什么、是否影响 writer 的后续文案，未读到说明（在 `docs/skills-and-agents.md` 中 grep "learn / variant / experiment / feedback" 无命中）。
- OpenGTM 的 "learn" 环节在 README 之外没有找到功能说明；`docs/architecture.md` 中 grep "learn / feedback / outcome / score" 无命中。
- 没有找到任何仓库公开的真实 A/B 结果或回复率数据。

## 关键问题 4：哪些组件可组合（API、MCP server、CLI、workflow JSON），能插进更大的分阶段框架？

### Takeaway
可组合性最好的是 OpenOutreach 三件套（stdin/stdout 的 JSON Lines 管道 + 对齐 sequencer 的 CSV + Claude Code plugin）和 OpenGTM（REST + webhooks + 带权限范围的 MCP server）；Twenty 提供 SDK/CLI 与 MCP，适合做记录层；YALC 的三层 provider 抽象与声明式 adapter manifest 适合借鉴而非直接依赖。没有找到以 workflow JSON（n8n 式）为交付物的成熟 GTM 仓库。

### Cited Findings
- **OpenOutreach：CLI 管道契约**。`outfind find 50 --json | outsend`，"anybody's producer, anybody's receiver"；`openoutreach run` 在同一进程内走的仍是同一条 JSON Lines 管道，"There is no privileged in-memory hand-off"；两个子包从 `OPENOUTFIND_*` / `OUTSEND_*` 环境变量读配置、不保留状态，适合脚本或 agent 驱动 — [README](https://github.com/eracle/OpenOutreach#-three-packages-one-product)
- OpenOutreach 自带 Claude Code plugin（`/plugin marketplace add eracle/OpenOutreach`）和 `skills/find-leads/SKILL.md`；该 skill 只是 CLI 契约的 Markdown 描述，Codex、Cursor 等可直接复用 — [README: Use it from Claude Code](https://github.com/eracle/OpenOutreach#-use-it-from-claude-code)
- OpenOutreach 的 CSV 可免列映射导入 Instantly 与 Smartlead；`find` 的退出码 0 表示达成目标，否则仍输出已有行并说明停止原因 — [README: What You Get Out](https://github.com/eracle/OpenOutreach#-what-you-get-out)
- OpenOutSend 支持 `--agent-draft` 模式（由外部 agent 会话起草）以及 `outsend reply --body "…"` 在原线程内回信 — [OpenOutSend README](https://github.com/eracle/OpenOutSend)
- **OpenGTM：REST + webhooks + MCP**。MCP server 为 Go 实现，经 stdio 在一次性容器里运行，用 workspace token 鉴权，README 建议先给只读 token；文档称支持 Codex/Claude/Pi/OpenCode、HTTP transport 与 safe write scopes，并有 MCP 审计记录 — [README: Connect an AI agent](https://github.com/debpalash/OpenGTM#connect-an-ai-agent)
- OpenGTM 构建产物为独立二进制 `opengtm-{api,worker,mcp,scheduler,seed,migrate}`；workbook 支持 HTTP 列；activation 端可推 HubSpot、Salesforce、Instantly、Smartlead、webhooks、数据仓库 — [README](https://github.com/debpalash/OpenGTM#build-from-source)
- **Sellbird：CLI + 可编辑 Markdown + 扩展点**。命令 `train / signals / discover / dashboard / run / export / sending pause`；`skills/` 与 `prompts/` 为纯文本；docs 中有 Extensions 指南："Adding routes, heartbeat steps and commands from a separate package"；dashboard 后端是 FastAPI JSON API — [README: Documentation](https://github.com/ethanplusai/sellbird#documentation)、[docs/how-it-works.md](https://github.com/ethanplusai/sellbird/blob/main/docs/how-it-works.md)
- Sellbird 调用 Claude 时显式禁用 MCP servers、hooks、skills、plugins 和工具（隔离运行），本身不是 MCP server — [docs/how-it-works.md](https://github.com/ethanplusai/sellbird/blob/main/docs/how-it-works.md)
- **YALC：CLI + capability registry + MCP provider 模板**。"YALC is a CLI; there's no public Node API to import"；provider 分内置 TypeScript adapter 与 YAML 声明式 manifest，统一经 capability registry 暴露（如 `people-enrich`、`crm-contact-upsert`、`email-campaign-create`、`landing-page-deploy`）；`provider:add --mcp <name>` 可挂 Brevo、Mailgun、SendGrid 的 MCP 模板；所有会发送或写入的命令支持 `--dry-run` — [README](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system#providers)
- YALC 的 MCP 现状："GTM-OS has MCP infrastructure in place but does not ship pre-built MCP servers yet"，同时文档提到存在 `/api/mcp-serve…` 端点和 `mcpServers` 表 — [docs/mcp.md](https://github.com/Othmane-Khadri/YALC-the-GTM-operating-system/blob/main/docs/mcp.md)
- **Twenty：SDK/CLI + GraphQL + MCP + agent skills**。`npm install -g twenty`、`twenty app init`、`defineObject` 把数据模型写成代码并 `twenty app publish`；topics 标明 graphql；文档目录含 MCP 页面；官方 agent skills 经 `npx skills add` 安装；SDK 与 CLI 是 MIT — [README](https://github.com/twentyhq/twenty#installation)、[LICENSE](https://github.com/twentyhq/twenty/blob/main/LICENSE)
- **AgentSDR**：README 列出的对外接口只有供外部 cron 调用的 job 端点（`CRON_SECRET`、`OUTREACH_TICK_SECRET`）和入站 webhooks（Unipile、Gmail Pub/Sub）；Tables 支持 HTTP 调用列 — [README: Environment variables](https://github.com/Kandid-ai/AgentSDR#get-started)
- **Warmbly**：集成列表含 REST API、webhooks、Zapier、HubSpot、Slack — [README: Features](https://github.com/warmbly/warmbly#features)
- **oneshot-gtm**：CLI（commander）+ 本地 server（Bun.serve + SSE，仅绑定 127.0.0.1，对外只有两个 webhook）+ `~/.oneshot-gtm/events.jsonl` 事件日志（每次 LLM 调用、gate 决策、finder 事件一行）— [README: Architecture](https://github.com/oneshot-agent/oneshot-gtm#architecture)
- **GetBrew/growth-engineer**：GTM 工具与 workflow 的 Markdown 目录，带只读 MCP server 与 llms.txt — [GitHub](https://github.com/GetBrew/growth-engineer)

### Inferences
- 按"分阶段框架"的接缝来对应，可直接拼装的开源件大致是：ICP/定位 → YALC 的 `framework.yaml` 思路或 cargo-manifest 的 company-context 仓库；Sourcing + Qualification → `outfind`（JSON Lines 输出）或 Sellbird `discover/export`；Enrichment/Signals → OpenGTM（MCP/REST）；Sequencing/Sending → `outsend`、Warmbly 或直接导入 Instantly/Smartlead；Reply 分诊 → Sellbird handler 或 AgentSDR；Record → Twenty；Measurement/Experiment → 目前只有 YALC 的 intelligence schema 可借鉴，需要自建。
- 最干净的阶段间契约是 OpenOutreach 的"一行一个 lead 的 JSON Lines + 固定 CSV 列"，比 MCP 更容易做成 stage-based 框架的通用中间格式；`reason` 字段（为什么选这个 lead）值得在框架里保留为一等字段。
- License 会约束拼装方式：OpenOutFind（GPL-3.0）、Sellbird 与 OpenGTM（AGPL-3.0）、Twenty 核心（AGPLv3）作为独立进程经 CLI/HTTP/MCP 调用通常不触发衍生作品义务，但若把它们的代码并入自己的框架或以网络服务形式分发修改版，就要承担相应的开源义务；MIT 的 AgentSDR、YALC、OpenOutSend、oneshot-gtm、Franco 与 Apache-2.0 的 Warmbly 没有这层限制。这是一般性的许可判断，不是法律意见。
- Sellbird 和 Franco 都选择"模型不带工具、编排用确定性代码"的做法，这与"让 agent 通过 MCP 自主调用工具"的路线相反；框架设计时两种模式都要能容纳。

### Gaps
- 没有读 OpenGTM MCP guide 与 Twenty MCP 文档的正文，因此两者 MCP 暴露的具体工具列表、是否支持写操作的细粒度权限未确认。
- Sellbird 的 dashboard JSON API 是否稳定、是否打算给第三方调用，文档里未见说明。
- 没有找到任何仓库提供 n8n/Make 可导入的 workflow JSON 作为主要交付物；也未调研 n8n 官方模板市场。
- GTM 向 MCP server（如 `gtm-api/linkedin-mcp`，67 stars，描述为 "Managed LinkedIn MCP server"；`needle-ai/needle-mcp`，104 stars，无 license）多为厂商托管服务的客户端，未逐个核实其开源范围 — [topic: ai-sdr](https://github.com/topics/ai-sdr)
