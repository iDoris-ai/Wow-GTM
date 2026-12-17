# GTM 工作组

事实来源是 [gtm/roles.json](../gtm/roles.json)。面板只服务创始人一个人，数据只留在本机 `data/`。

## 三段循环

GTM 是一个循环：把信息整理好，传递给客户，收反馈。能成就成交，不成就找出卡在哪，改了再来。一次只改一处，每次发出去的是哪一版信息要记下来。

| 阶段 | 角色 | 动作与技能 | 做到位的标准 |
|---|---|---|---|
| 信息 | Mint | `icp`、`offer`（[gtm-research](../skills/gtm-research/SKILL.md)）；`site`、`about`（[gtm-site](../skills/gtm-site/SKILL.md)）；`poster`（[gtm-poster](../skills/gtm-poster/SKILL.md)） | 有一页客户画像、一页报价，`data/site/` 里有能打开的官网和自我介绍页，文案和报价一致 |
| 传递 | Beam | `find`（[gtm-leads](../skills/gtm-leads/SKILL.md)）；`draft`、`send`（[gtm-outreach](../skills/gtm-outreach/SKILL.md)）；`topic`、`note`（[gtm-xhs](../skills/gtm-xhs/SKILL.md)） | 每个客户都有联系方式和来源；每封信有草稿并经过批准；发出后客户 `stage` 为 `sent` |
| 反馈 | Mali | `triage`、`reply`（[gtm-inbox](../skills/gtm-inbox/SKILL.md)）；`nudge`、`weekly`（[gtm-review](../skills/gtm-review/SKILL.md)） | 每个客户都有一句原话和「卡在哪」；有意向的已通知创始人；没回音的有下一步 |

## 反馈归类

每条反馈都要回答「卡在哪一段」，写进客户的 `blocker` 字段，原话写进 `quote`。

| `blocker` | 含义 | 回去改哪 |
|---|---|---|
| `no-reply` | 没回音 | 传递：换渠道、换联系人、换标题 |
| `unclear` | 回了但没看懂 | 信息：改说法和展示 |
| `no-need` | 看懂了但不需要 | 传递：换客户 |
| `price-timing` | 需要，但嫌贵或时机不对 | 信息：改报价，或记下时间再跟进 |
| `interested` | 有兴趣 | 创始人亲自接手 |

`send` 与 `reply` 在注册表里标了 `needsApproval`。其余动作只写本地文件。

## 审批流

对外动作不直接执行。

1. 技能把草稿写入 `data/outbox/` 或回复草稿，并往 `data/approvals.json` 追加一条 `status: "pending"`。
2. 创始人在面板的待批准箱里批准或拒绝。拒绝只改状态，不发送。
3. 批准后才跑对应的 `send` 或 `reply`。成功后把该条标为 `done`，并更新线索阶段。
4. 有意向的来信：Mali 把客户标为 `interested` 并推到创始人的 Telegram。这封由创始人亲自回，不走代发。

线索 `stage`：`new`（Beam 找到）→ `drafted`（Beam 起草）→ `sent`（批准后发出）→ `replied`（收到回复）→ `interested` / `closed` / `dropped`。

## 本地服务

`node server/index.mjs`，只绑定 `127.0.0.1:8731`。

- 校验 `Host` 为 `127.0.0.1:8731`。改变数据的请求还要校验 `Origin` 为 `http://127.0.0.1:8731`。对不上就拒绝。
- 动作白名单只读 `gtm/roles.json`：`role` 必须存在，`action` 必须是该角色的动作。`needsApproval` 的动作在没有对应 `approved` 记录时拒绝执行。
- 不把用户输入拼进 shell。调外部程序用参数数组，不用 shell 字符串。
- 读写限于 `data/` 与注册表。密钥不进仓库、不进这些 JSON。

面板用到的接口：

| 方法 | 路径 | 作用 |
|---|---|---|
| GET | `/api/roles` | 返回 `roles.json` |
| GET | `/api/leads` | 线索名单 |
| GET | `/api/approvals` | 待批准箱 |
| GET | `/api/runs` | 运行记录 |
| POST | `/api/run` | `{role, action, input}`，跑一个白名单动作 |
| POST | `/api/chat` | `{role, text}`，和该角色聊天 |
| POST | `/api/approvals` | `{id, decision}`，`approved` 或 `rejected` |

## 数据文件

都是 JSON，时间用 ISO 8601。

`data/leads.json`：`[{id, company, url, emails:[{address, sourceUrl}], note, stage, updatedAt}]`。`stage` 为 `new`、`drafted`、`sent`、`replied`、`interested`、`closed`、`dropped` 之一。

`data/approvals.json`：`[{id, role, action, title, body, payload, status, createdAt, decidedAt}]`。`status` 为 `pending`、`approved`、`rejected`、`done`。

`data/runs.json`：`[{id, role, action, input, status, startedAt, endedAt, output}]`。`status` 为 `running`、`ok`、`error`。

产出目录：`data/outbox/` 待发邮件，`data/inbox/` 来信，`data/posters/` 海报，`data/xhs/` 小红书，`data/site/` 官网与自我介绍页。
