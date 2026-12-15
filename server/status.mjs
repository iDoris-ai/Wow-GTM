// 从 data/ 的内容推出三个阶段的状态：todo | doing | done。纯函数，无 IO。
//
// 规则：
// - message：data/icp.md 和 data/offer.md 都没有 → todo；有其一 → doing；
//            icp.md、offer.md、site/index.html 三者都有 → done。
// - deliver：没有线索 → todo；有线索 → doing；所有线索的 stage 都不是 new/drafted → done。
// - feedback：没有任何线索的 stage 是 replied/interested/closed/dropped → todo；有 → doing；
//             所有线索都是 closed 或 dropped → done。

const RESPONDED = new Set(['replied', 'interested', 'closed', 'dropped']);
const FINISHED = new Set(['closed', 'dropped']);
const UNSENT = new Set(['new', 'drafted']);

export function computeStepStatus({ steps = [], leads = [], files = {} } = {}) {
  const rules = {
    message: () => {
      const { icp = false, offer = false, siteIndex = false } = files;
      if (icp && offer && siteIndex) return 'done';
      return icp || offer ? 'doing' : 'todo';
    },
    deliver: () => {
      if (leads.length === 0) return 'todo';
      return leads.every((l) => !UNSENT.has(l.stage ?? 'new')) ? 'done' : 'doing';
    },
    feedback: () => {
      if (!leads.some((l) => RESPONDED.has(l.stage))) return 'todo';
      return leads.every((l) => FINISHED.has(l.stage)) ? 'done' : 'doing';
    },
  };
  const out = {};
  for (const step of steps) out[step.id] = rules[step.id] ? rules[step.id]() : 'todo';
  return out;
}
