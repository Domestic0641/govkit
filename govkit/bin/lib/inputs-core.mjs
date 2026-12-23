// Pure text/block composition and the lines of the queued changes, for inputs.mjs. No I/O imports.
import {parsePlan, follows} from './plan.mjs';
import {PATH} from './proof-results.mjs';
import {hv, collapse} from './target-core.mjs';


// The line that tells a review worker which review it does and, for a plan review, at which level. '' for any other action.
export function levelText(plan, action) {
  if (action === 'delivery-review') return 'This is the delivery review. Write what you find in the entry.';
  if (action !== 'plan-review') return '';
  return `This is the plan review, at the level ${follows(plan).planReview.level ?? 'review'}. Write what you find in the entry.`;
}

// The queued changes `wanted` (id → {plan}) in dependency order: each after the queued ones it depends on, ties by id.
export function orderOf(wanted) {
  const deps = id => (wanted[id].plan.intent?.dependsOn ?? []).filter(d => d !== id && d in wanted), remaining = new Set(Object.keys(wanted).sort()), out = [];
  while (remaining.size) {
    const next = [...remaining].find(id => deps(id).every(d => !remaining.has(d))) ?? [...remaining][0];
    remaining.delete(next); out.push(next);
  }
  return out;
}
const touches = plan => (plan.capabilities ?? []).map(c => c.name);
const summaryOf = plan => collapse(/^- (.*)$/m.exec(plan.intent?.whatChanges ?? '')?.[1] ?? plan.intent?.purpose ?? '') || '(no summary)';
const itemLine = (id, plan, state) => `- ${id}: ${summaryOf(plan)} — ${state} · touches ${touches(plan).join(', ') || 'nothing'} · depends on ${(plan.intent?.dependsOn ?? []).join(', ') || 'nothing'}`;
// The lines of `govkit items`, `next` and the "Now ready" of a completion, from queuedItems: `all` adds the delivered and the not wanted.
export function itemLines(view, {capability = null, ready = false, all = false} = {}) {
  const pick = q => !capability || touches(q.plan).includes(capability), out = [];
  for (const id of view.order) {
    const q = view.wanted[id], state = view.states[id], why = view.stale[id];
    if (!pick(q) || (ready && (state !== 'ready' || why))) continue;
    out.push(itemLine(id, q.plan, why ? `stale: ${why.join('; ')}` : state));
  }
  if (all && !ready) for (const id of Object.keys(view.all).sort()) {
    const q = view.all[id];
    if (!(id in view.wanted) && pick(q)) out.push(itemLine(id, q.plan, view.delivered.includes(id) ? 'delivered' : q.status || 'no status'));
  }
  return out;
}

// The standards that go with a plan: code-design when it changes code or tests, testing when its Tests section is not none,
// test-operations when it touches test sets, budgets, broad runs or the project's check, documentation likewise.
const DOC_FOLDERS = ['docs', 'capabilities', 'govkit/standards', 'govkit/cards', 'govkit/rules', 'govkit/records'];
const FOLDER_PATH = /^[\w.@-]+(?:\/[\w.@-]+)*$/;
function isCodePath(raw) {
  let p = String(raw ?? '').trim().replace(/^new:\s*/i, '').replace(/^\.\//, '');
  if (!p) return false;
  const folder = p.endsWith('/'), core = folder ? p.replace(/\/+$/, '') : p;
  if (folder) return FOLDER_PATH.test(core) && !DOC_FOLDERS.some(d => core === d || core.startsWith(`${d}/`));
  return PATH.test(core) && !/\.(md|txt)$/i.test(core);
}
function planPaths(p) {
  const paths = (p.affected?.parts ?? []).map(x => x.folder ? `${x.path}/` : x.path);
  for (const t of p.tasks ?? []) {
    const write = t.write ?? t.steps?.map(s => s.file).filter(Boolean) ?? [];
    for (const w of write) paths.push(typeof w === 'object' ? w.path : w);
  }
  return paths;
}
function planChangesCode(p) {
  return planPaths(p).some(isCodePath);
}
const TEST_OPS_PATH = /(?:^|\/)(?:govkit\.yaml|project-guide\.md|TESTING\.md)$/;
const TEST_OPS_TERMS = /\b((everyday|feature|live) sets?|everyday run|time budget|check\.(feature|timeout)|broad runs?|quarantined?|project guide)\b/i;
function planTouchesTestOps(p) {
  const paths = planPaths(p);
  if (paths.some(path => TEST_OPS_PATH.test(String(path ?? '').trim().replace(/^new:\s*/i, '').replace(/^\.\//, '')))) return true;
  if (p.tests?.none) return false;
  const tests = String(p.tests?.text ?? '');
  return TEST_OPS_TERMS.test(tests);
}
export function standardsFor(text) {
  if (text === null) return [];
  const p = parsePlan(text), out = [];
  const tests = p.tests.text.trim() && !p.tests.none;
  if (tests || planChangesCode(p)) out.push('code-design');
  if (tests) out.push('testing');
  if (planTouchesTestOps(p)) out.push('test-operations');
  if (p.documentation.text.trim() && !p.documentation.none) out.push('documentation');
  return [...new Set(out)];
}
