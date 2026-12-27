import {sep} from 'node:path';
// The one place that names the kit's branches and record folders.
export const RECORDS_BRANCH = 'records';
export const CHANGE_PREFIX = 'change/';
export const WORKTREES = '.govkit/worktrees';
const DRAFTS = '.govkit/drafts';
export const HAND = '.govkit/hand';
export const NAME = /^[a-z0-9][a-z0-9-]*$/;
// The actions the command starts. planning runs at both stages; the others only once the change is open.
export const ACTIONS = ['planning', 'plan-review', 'execute', 'delivery-review', 'completion'];

const named = (name, make) => {
  if (typeof name !== 'string' || !NAME.test(name)) throw new Error(`"${name}" is not a valid name (lower-case letters, digits and hyphens, starting with a letter or digit)`);
  return make(name);
};
// On the records branch.
export const RESEARCH_DIR = 'research';
// One research entry's file: `research/<n>-<slug>.md`, the slug from the summary as a follow-up's is (`entry` when it has no letter or digit).
export const researchFile = (n, summary) => `${RESEARCH_DIR}/${n}-${String(summary ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '') || 'entry'}.md`;
export const followUpFile = id => named(id, n => `follow-ups/${n}.md`);
// A change's model choices (not a ledger: rewritten whole by `govkit models set`).
// On the default branch and the change's branch (a queued change's folder is on the records branch).
export const requirementsFile = name => named(name, n => `capabilities/${n}.md`);
export const changeFile = plan => named(plan, n => `plans/${n}/change.md`);
export const planLedger = plan => named(plan, n => `plans/${n}/ledger.md`);
export const worktreeDir = plan => named(plan, n => `${WORKTREES}/${n}`);
// The drafts folder of a plan's planning session (both stages), under a checkout's top folder.
export const draftsDir = plan => named(plan, n => `${DRAFTS}/plan-${n}`);

// The ledgers: append-only files. A change.md is an artifact, rewritten whole, so it is not here.
const KINDS = [
  [/^research\/\d+-[a-z0-9][a-z0-9-]*\.md$/, 'research', null],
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
export const REQUIREMENTS_PATH = /^capabilities\/[^/]+\.md$/;
// Whether `path` is the folder `dir` or lies under it.
export const within = (path, dir) => !!path && !!dir && (path === dir || path.startsWith(dir.endsWith(sep) ? dir : dir + sep));
// Whether `path` is the change records' folder or lies under it, in any case: no worker writes there.
export const isPlansPath = p => /^plans(?:\/|$)/i.test(p);
// Whether `path` is under .git or .govkit at any depth, or items/ or plans/ at the top, in any case.
export const isUnwritable = p => /(?:^|\/)\.(?:git|govkit)(?:\/|$)|^items(?:\/|$)/i.test(p) || isPlansPath(p);
