// Helpers shared by the hand tests, which are split into hand-packets.test.mjs and hand-rereview.test.mjs.
import {mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, chmodSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {start} from '../../govkit/bin/lib/milestones.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {newEntry, SEP} from '../../govkit/bin/lib/records.mjs';
import {inRepo as inScratch, ctx as baseCtx, intentDir, seed, approveIntent, PLAN, kitRoot, built, TEST_HOST_CONFIG} from './fixtures.mjs';
import {draftsIn, buildOpenAndPlan, commitDraft, writePlanReviewHand} from './flow.mjs';

export const made = [];
export const cleanup = () => { for (const d of made) rmSync(d, {recursive: true, force: true}); };

// ---- the fake paseo: records its argv in calls.jsonl; answers from answers.json by the longest matching prefix ({out, err, code});
// an answer to `run` with `result` writes that text as result.md beside the packet the prompt names, as a worker would.
export const FAKE = `#!${process.execPath}
const fs = require('fs'), path = require('path'), dir = __dirname, argv = process.argv.slice(2);
fs.appendFileSync(path.join(dir, 'calls.jsonl'), JSON.stringify(argv) + '\\n');
const answers = JSON.parse(fs.readFileSync(path.join(dir, 'answers.json'), 'utf8'));
for (let n = argv.length; n > 0; n--) {
  const a = answers[argv.slice(0, n).join(' ')];
  if (!a) continue;
  if (a.result !== undefined) { const m = /Read the file (\\S+) in full/.exec(argv.at(-1)); fs.writeFileSync(path.join(path.dirname(m[1]), 'result.md'), a.result); }
  if (a.out !== undefined) process.stdout.write(typeof a.out === 'string' ? a.out : JSON.stringify(a.out));
  if (a.err) process.stderr.write(a.err);
  process.exit(a.code ?? 0);
}
process.stderr.write('fake paseo: no answer for ' + argv.join(' ') + '\\n'); process.exit(2);
`;
export const MODELS = ['claude-bridge/claude-haiku-5-5', 'claude-bridge/claude-sonnet-5-5', 'claude-bridge/claude-opus-5-5', 'claude-bridge/claude-fable-5-2'];
export const BASE = {'project ls': {out: []}, 'project create': {out: {projectId: 'p1'}}, 'workspace ls': {out: []}, 'workspace create': {out: {id: 'w1'}},
  'provider models pi': {out: MODELS}, run: {out: {id: 'a1'}}, 'heartbeat create': {out: {id: 'hb1'}}, 'heartbeat update': {out: {}}, 'schedule delete': {out: {}}, inspect: {out: {Status: 'idle', LastUsage: {CostUsd: 0.25}}}, logs: {out: 'the last words\n'}};
export function fake(over = {}, base = BASE) {
  const dir = mkdtempSync(join(tmpdir(), 'kit-fake-paseo-')); made.push(dir);
  const cli = join(dir, 'paseo');
  writeFileSync(cli, FAKE); chmodSync(cli, 0o755);
  const set = o => writeFileSync(join(dir, 'answers.json'), JSON.stringify({...base, ...o}));
  set(over);
  const calls = () => existsSync(join(dir, 'calls.jsonl')) ? readFileSync(join(dir, 'calls.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l)) : [];
  return {l: {kind: 'paseo', cli}, set, calls};
}

// Phase 1 verifies the listing and the started session. Overrides remain literal
// so tests can still simulate a failed or misplaced launch.
export const fakeResearch = (repo, over = {}) => fake(over, {...BASE,
  'workspace ls': {out: [{workspaceId: 'primary', name: 'govkit · primary', cwd: repo}]},
  run: {out: {...BASE.run.out, cwd: repo}},
  inspect: {out: {...BASE.inspect.out, cwd: repo}},
});

// ---- scratch repositories and the steps to a started action
// A stand-in for the watcher starter: records its calls and returns a fake reference, spawning nothing.
export const standInWatcher = () => { const calls = []; const f = a => { calls.push(a); return `fake-watcher-${calls.length}`; }; f.calls = calls; return f; };
export const inRepo = fn => inScratch(fn, 'govkit-hand-test-');
export const ctx = (repo, extra = {}) => {
  const env = extra.env && !('XDG_CONFIG_HOME' in extra.env) && !('HOME' in extra.env)
    ? {...extra.env, XDG_CONFIG_HOME: TEST_HOST_CONFIG}
    : extra.env;
  return {...baseCtx(repo), pollMs: 5, startWatcher: standInWatcher(), ...extra, ...(env ? {env} : {})};
};
// Fills each entry of a ledger text: empty header lines (not authority), and each section.
export function fillText(text, extra = {}) {
  const defaults = {approved: 'meaning', 'meaning-unchanged': 'yes', summary: 'a summary', reviewer: 'independent · model unknown', concerns: 'none'};
  return text.replace(/\n+$/, '').split(SEP).map(piece => {
    const out = []; let header = true;
    for (const line of piece.split('\n')) {
      if (header) {
        if (line === '') header = false;
        const m = /^([a-z-]+):(.*)$/.exec(line), open = m && (m[2] === '' || /<[^<>]+>/.test(m[2]) || extra[m[1]] !== undefined);
        out.push(open && m[1] !== 'authority' ? `${m[1]}: ${extra[m[1]] ?? defaults[m[1]] ?? 'x'}` : line);
      } else if (/^## /.test(line)) { out.push(line, 'Filled in.'); }
    }
    return out.join('\n');
  }).join(SEP) + '\n';
}
export const fill = (file, extra) => writeFileSync(file, fillText(readFileSync(file, 'utf8'), extra));
// The plan for alpha, with two tasks and marks to find in the packets.
export const HPLAN = () => `${PLAN()
  .replace('Where: here', 'Where: a worker')
  .replace('## Actions that need a yes\n\n- none: a fixture', '## Actions that need a yes\n\n- ACTION-TWO-MARK')
  .replace('cheapest at unit level · task 1', 'cheapest at unit level · task 1 TESTS-MARK')
  .replace('the find command is described', 'TASK-ONE-MARK')}
### 2. Do more

Realizes: Decisions
Write: \`README.md\`
Read: \`capabilities/notes.md\`
Verify: observation
Actions: ACTION-TWO-MARK
- 2.1 \`README.md\`: TASK-TWO-MARK
Proof: passes
Where: a worker
`;
// The project seeded, alpha and beta wanted (by plan p0), and planning started for p1 at the intent stage. Returns its drafts folder.
export function buildBegin(repo) {
  seed(repo);
  approveIntent(repo, {name: 'p0', items: {alpha: {}, beta: {add: 'Notes have tags'}}});
  start(ctx(repo), {action: 'planning', name: 'p1'});
  return intentDir(repo, 'p1');
}
export const begin = repo => built(repo, buildBegin);
export const question = (n, mark) => fillText(newEntry(kitRoot, 'research', 'question', {plan: 'p1', action: 'planning', route: 'pending', date: 'd', session: 's1', base: 'b'}), {summary: mark});
// Opened for alpha, the plan written and routed: plan-review is next. Returns the worktree.
function buildPlanned(repo, text) { buildBegin(repo); return buildOpenAndPlan(repo, {plan: text}); }
export function planned(repo, begun = false, text = HPLAN()) {
  if (begun) return buildOpenAndPlan(repo, {plan: text});   // the case made its own start: built fresh
  return built(repo, buildPlanned, text);
}
export const P = {name: 'p1'};
export const drafts = wt => draftsIn(wt);
export const passReview = wt => {
  start(ctx(wt), {action: 'plan-review', ...P});
  const file = join(drafts(wt), 'plan-ledger.plan-review.md');
  fill(file);
  writePlanReviewHand(wt, 'p1', readFileSync(file, 'utf8'));
  commitDraft(wt, 'p1', file, 'plan-review', 'passed', 'execute');
};
// Planned and reviewed, as a built state copied from plain-data arguments.
function buildReviewed(repo, text) { const wt = buildPlanned(repo, text); passReview(wt); return wt; }
export const reviewed = (repo, text = HPLAN()) => built(repo, buildReviewed, text);
export const packetOf = (repo, id) => readFileSync(join(repo, '.govkit', 'hand', id, 'packet.md'), 'utf8');
export const handJson = (repo, id) => JSON.parse(readFileSync(join(repo, '.govkit', 'hand', id, 'hand.json'), 'utf8'));
// The result a worker would write: the skeleton of the packet, filled.
export const skeleton = packet => /## Result to fill\n\n(?:[^\n]+\n\n)+(`{4,})markdown\n([\s\S]*?)\n\1\n/.exec(packet)[2] + '\n';
export const writeResult = (repo, id, extra) => writeFileSync(join(repo, '.govkit', 'hand', id, 'result.md'), fillText(skeleton(packetOf(repo, id)), extra));

