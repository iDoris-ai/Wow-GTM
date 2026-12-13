# Wow-GTM

用一周验证一次市场选择。[打开本地工作台](desk/index.html) · [泰语业务 Bot 演示](desk/bot-demo.html) · [Niran 技能与资源包](skills/gtm-market-review/SKILL.md)

## 运行

直接用浏览器打开 `desk/index.html`，或在仓库根目录运行 `python3 -m http.server 8731 --bind 127.0.0.1 --directory desk`，访问 http://127.0.0.1:8731/ 。建议固定同一地址，浏览器按来源分别保存。工作台不访问模型、第三方或生产数据库。

## 跑一个周期

[六人岗位、企业知识库与阶段交接](docs/gtm-team.md) · [网站查看六人组](https://e.idoris.ai/?lang=zh#gtm)

先在「全员入职」录入一家企业的公开资料和品牌要求，核准后用于全部产品。核准到期或修改资料时需要重新核对。工作台只存手填的摘要，不会读取链接。

1. 为业务 Bot、Pilothouse 或 Agent24 选择一个判断。第四张卡是 Pilothouse 售前 Bot 的内部案例，不能拿它替代外部商家需求。
2. **Niran / Pilothouse**。用 [Skill](skills/gtm-market-review/SKILL.md)、[对照表](skills/gtm-market-review/references/alternatives.md)和[访谈提纲](skills/gtm-market-review/references/interview.md)整理现有方案、停止条件与证据。由 Beam 定渠道、排期与稿件，Mali 复核预算。可让 Mint 用本地图片和短文预览海报布局，模板采用 CI/VI 中的第一个六位十六进制色值。原图不保存，定稿需另记版本。需要使用时把整个技能目录交给支持 SKILL.md 的工作机，未自动安装。填实验编号后由负责人确认。改动上述选择会撤销确认。
3. **Ice / Bot**。先手工录入匿名线索。例如 `B17 | Arm | 2026-12-18 | 核对课表 | 待办`。工作台按曼谷日期处理逾期。完成和拒绝不进入待办，归档后拒绝记录按产品代号保留。请保持代号一致，真实联系前仍需查客户的全局退订记录。勿输入个人资料。
4. **Pim / Pilothouse**。填同一批观察的去重人数、回执、现金支出和反馈。实际花费未知留空，免费填 0。按匿名反馈分类，检查下一步交给谁。由 Mali / Agent24 复核单位成本、累计阶段和下一步，导出 Markdown 给本地 Agent24 或 Codex 复盘。任何外发、改价和付款由人决定。
5. 归档会保存本轮文本，将未完成任务、上轮交接、反馈和负责人建议带入下一轮。新一轮重置预算、授权和观测。界面内确认只是本地标记。多人审批、机器人接入、持续执行、组织级控制和 RSI 尚未实现。

沿用 Wow-GTM 原有七日循环的指标字典、预算任务书和瓶颈诊断。先计算相邻阶段人数差，有并列时优先看最早阶段。它不证明原因。核心行为单位现金成本为实际花费除以完成第三阶段人数，不含人力。预算超出时暂停新增投入，仍可复盘失败。

## 验证

- `node --test desk/cycle.test.js` 检查阶段、花费、审核和跟进。
- `python3 desk/check_offer.py --repo /path/to/pilothouse` 核对中文官网源码、定价文档及售前 Bot 的两档支持时间。加 `--live` 同时读取公开中文页。退出码 0 代表所查字段一致，1 有冲突，2 缺依据。
- 业务 Bot 演示只跑本地模拟。工作台从 T011 原型延续，新增工作在本仓维护。外部网站 [e.idoris.ai](https://e.idoris.ai/?lang=zh) 展示产品方案，与内部运营数据隔离。
