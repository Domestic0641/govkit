// The one place that names the kit's branches and record folders.
export const RECORDS_BRANCH = 'records';
export const CHANGE_PREFIX = 'change/';
export const WORKTREES = '.govkit/worktrees';
export const DRAFTS = '.govkit/drafts';
export const HAND = '.govkit/hand';
export const NAME = /^[a-z0-9][a-z0-9-]*$/;
// The actions the command starts. planning runs at both stages; the others only once the change is open.
export const ACTIONS = ['planning', 'plan-review', 'execute', 'delivery-review', 'completion'];

const named = (name, make) => {
  if (typeof name !== 'string' || !NAME.test(name)) throw new Error(`"${name}" is not a valid name (lower-case letters, digits and hyphens, starting with a letter or digit)`);
  return make(name);
};
// On the records branch.
export const purposeFile = name => named(name, n => `capabilities/${n}/purpose.md`);
export const itemFile = id => named(id, n => `items/${n}.md`);
export const GOVERNANCE_LEDGER = 'ledger.md';
export const RESEARCH_FILE = 'research.md';
export const followUpFile = id => named(id, n => `follow-ups/${n}.md`);
// A change's model choices (not a ledger: rewritten whole by `govkit models set`).
export const modelsFile = plan => named(plan, n => `models/${n}.yaml`);
// On the default branch and the change's branch.
export const requirementsFile = name => named(name, n => `capabilities/${n}.md`);
export const changeFile = plan => named(plan, n => `plans/${n}/change.md`);
export const planFile = plan => named(plan, n => `plans/${n}/plan.md`);
export const planLedger = plan => named(plan, n => `plans/${n}/ledger.md`);
export const worktreeDir = plan => named(plan, n => `${WORKTREES}/${n}`);
// The drafts folder of a plan's planning session (both stages), under a checkout's top folder.
export const draftsDir = plan => named(plan, n => `${DRAFTS}/plan-${n}`);

// The ledgers: append-only files. Items and purposes are artifacts, rewritten whole, so they are not here.
const KINDS = [
  [/^ledger\.md$/, 'governance-ledger', null],
  [/^research\.md$/, 'research', null],
  [/^plans\/([^/]+)\/ledger\.md$/, 'plan-ledger', 'plan'],
  [/^follow-ups\/([^/]+)\.md$/, 'follow-ups', null],
];
// The ledger kind of a path, or null for any other path.
export function recordOf(path) {
  for (const [re, record, key] of KINDS) {
    const m = re.exec(String(path));
    if (m && (m[1] === undefined || NAME.test(m[1]))) return key ? {record, [key]: m[1]} : {record};
  }
  return null;
}
