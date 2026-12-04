// The one place that names the kit's branches and record folders.
export const RECORDS_BRANCH = 'records';
export const CHANGE_PREFIX = 'change/';
export const WORKTREES = '.govkit/worktrees';
export const HAND = '.govkit/hand';
export const NAME = /^[a-z0-9][a-z0-9-]*$/;

const named = (name, make) => {
  if (typeof name !== 'string' || !NAME.test(name)) throw new Error(`"${name}" is not a valid name (lower-case letters, digits and hyphens, starting with a letter or digit)`);
  return make(name);
};
// On the records branch.
export const capabilityFile = name => named(name, n => `capabilities/${n}/capability.md`);
export const capabilityLedger = name => named(name, n => `capabilities/${n}/ledger.md`);
export const researchFile = name => named(name, n => `capabilities/${n}/research.md`);
export const followUpFile = id => named(id, n => `follow-ups/${n}.md`);
// On the default branch and the change's branch.
export const deliveredFile = name => named(name, n => `capabilities/${n}.md`);
export const planFile = plan => named(plan, n => `plans/${n}/plan.md`);
export const worktreeDir = plan => named(plan, n => `${WORKTREES}/${n}`);
export const planLedger = plan => named(plan, n => `plans/${n}/ledger.md`);

const KINDS = [
  [/^capabilities\/([^/]+)\/ledger\.md$/, 'capability-ledger', 'capability'],
  [/^capabilities\/([^/]+)\/research\.md$/, 'research', 'capability'],
  [/^plans\/([^/]+)\/ledger\.md$/, 'plan-ledger', 'plan'],
  [/^follow-ups\/([^/]+)\.md$/, 'follow-ups', null],
];
// The ledger kind of a path, or null for any other path.
export function recordOf(path) {
  for (const [re, record, key] of KINDS) {
    const m = re.exec(String(path));
    if (m && NAME.test(m[1])) return key ? {record, [key]: m[1]} : {record};
  }
  return null;
}
