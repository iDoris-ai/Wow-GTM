# 流程：先定一次可撤回的选择，再跑 GTM 周循环

工具装在 `tools/noi-narrative-engineering`（上游 [dont-storytell](https://github.com/noi-liuchang/dont-storytell)，调用名 `noi-narrative-engineering`，钉在 `20d8c28`）。它不生成增长，也不代替 [GTM 操作系统](series/00-operating-system.md)。它把材料收成一页：押哪条、今天做什么、出现什么结果就改路。

上游仓库目前没有 LICENSE。这里只在本仓库里调用，不把它的正文改成我们的许可证，也不把它的角色指令当成全库写作规则。

## 顺序

1. **收材料。** 产品说明、访谈、销售记录、公开案例，或一个还没成形的想法。缺的经历不补。
2. **出一页策略。** 按该目录里的 `SKILL.md` 走。事实、当事人原话、顾问推断、未来设想分开写。证据不够就交候选页，并写明未经当事人确认。
3. **只在会改变建议时查案例。** 离线检索，不把卡片当成成功概率。

   ```bash
   python3 tools/noi-narrative-engineering/scripts/find_cases.py --tag 治理 --sign 反例 --limit 3
   ```

4. **渲染。** 判断写成 `schema: 3` 的 JSON 后导出。脚本只排版，不负责判断。

   ```bash
   python3 tools/noi-narrative-engineering/scripts/render_strategy.py \
     docs/research/strategy/wow-gtm.candidate.json \
     docs/research/strategy/wow-gtm.html
   ```

5. **当事人确认押注。** 没确认之前，渠道模块不开工。确认的是选择，不是把顾问建议写成已经认领的身份。
6. **进入 GTM 周循环。** 用 [操作系统](series/00-operating-system.md) 的 M8、M2 把这一页变成指标字典和预算任务书。周循环只执行这一页已经选中的路。
7. **改路信号触发时回到第 2 步。** 新事实改的是策略页，不是在旧判断上再加一个渠道。

## 和系列模块的关系

叙事页回答「先验证哪一个选择」。操作系统回答「这个选择在本周的花费和指标上怎么执行」。

| 叙事页留下的东西 | 交给哪个模块 |
| --- | --- |
| 哪些数不能写成同一个结果 | M8 指标字典 |
| 第一笔钱要改变哪个决定 | M2 预算任务书 |
| 暂不选的市场或渠道 | M1 先不打开 |
| 谁见证第一次履约、什么结果重想 | M7 下一瓶颈 |

当前候选页是 [wow-gtm.html](strategy/wow-gtm.html)，依据是仓库 README 和 Teamily 案例。它建议先做指标字典和预算任务书，不把 32 倍写成方法。这是候选，还没有当事人确认。

## 已跑过的检查

2026-11-07，在钉住的提交上：

- `find_cases.py --tag 治理 --sign 反例 --limit 3` 返回 13 条匹配中的前 3 张，来自不同主体。
- `find_cases.py --id E018` 读出「把尚未确定的钱说成已经到位」。这张卡被候选页引用，用来约束对外措辞，不用来证明 Tesla 案例的全部细节。
- 官方示例 `examples/neighborhood-magazine.json` 能渲染，页内保留虚构标记。
- 候选页正文约 670 字，渲染为 `docs/research/strategy/wow-gtm.html`。

这些检查只说明脚本和数据能跑。没有验证策略会被市场接受，也没有做浏览器分页或打印测试。
