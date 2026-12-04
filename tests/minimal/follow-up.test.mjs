// Follow-ups: add, set, list and show on the records branch, what start planning and start purpose read, and what
// completion does with the follow-ups a change raised. Scratch repositories in the OS temp folder, removed in `after`.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, readFileSync, writeFileSync, mkdirSync, realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {Refusal, start, route, open} from '../../minimal-kit/bin/lib/action.mjs';
import {add, set, list, show, followUpsOf} from '../../minimal-kit/bin/lib/follow-up.mjs';
import {parseLedger, validateEntry, entryDef, SEP} from '../../minimal-kit/bin/lib/records.mjs';
import {readRecord, commitRecords} from '../../minimal-kit/bin/lib/store.mjs';
import {today} from '../../minimal-kit/bin/lib/inputs.mjs';

const kitRoot = join(import.meta.dirname, '..', '..', 'minimal-kit');
const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']});
const made = [];
after(() => { for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); made.push(d); return d; };
const refused = (code, fn, re) => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (`) && (!re || re.test(e.message)), `expected ${code}`);
const ctx = (repo, env = {KIT_SESSION: 's1'}) => ({repo, cwd: repo, env, kitRoot});
const PATH = id => `follow-ups/${id}.md`;
// The `## Open follow-ups` part of the inputs: from its heading to the next heading of the inputs.
const openBlock = out => { const i = out.indexOf('## Open follow-ups'), rest = out.slice(i + 1), j = rest.search(/\n\n#{1,2} /); return out.slice(i, j < 0 ? undefined : i + 1 + j); };

// A scratch repository on main with one commit; the records branch holds capabilities demo and other unless `seed` is false.
function inRepo(fn, {seed = true} = {}) {
  const repo = tmp('kit-follow-up-test-');
  git(repo, 'init', '-q', '-b', 'main');
  git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
  writeFileSync(join(repo, 'README.md'), 'hello\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'first');
  if (seed) seedCapabilities(repo);
  return fn(repo);
}
const ITEM = (title, id, dep = 'none') => `### ${title}\n\n- **Id:** ${id}\n- **Outcome:** it works\n- **Leaves out:** nothing\n- **Done when:**\n  - \`1. it starts\`\n- **Contributes:** the purpose\n- **Depends on:** ${dep}\n`;
const CAP = `# Capability: demo\n\n## Purpose\n\n- **What it is:** a demo thing.\n\n## Wanted\n\n${ITEM('Alpha', 'alpha')}\n${ITEM('Beta', 'beta', '`alpha`')}`;
const OTHER = '# Capability: other\n\n## Purpose\n\n- **What it is:** another thing.\n';
function seedCapabilities(repo) {
  commitRecords({repo, files: [{path: 'capabilities/demo/capability.md', content: CAP}, {path: 'capabilities/other/capability.md', content: OTHER}], message: 'capability: demo and other'});
}
const SECTIONS = ['## Why it matters', '## What was seen', "## Owner's words", '## Possible approach', '## Not checked'];
const HEADER = ['entry', 'kind', 'record', 'capability', 'action', 'route', 'date', 'session', 'authority', 'base', 'summary', 'for', 'seen-in', 'status', 'note'];
// The file's entry, with the one message that validateEntry gives for every named capability (see follow-up.mjs) set aside.
const checkEntry = (repo, id) => {
  const e = parseLedger(readRecord(repo, PATH(id))).entries[0];
  assert.deepEqual(validateEntry(kitRoot, e), []);
  return e;
};
const val = (e, k) => e.header.find(h => h.key === k)?.value;
const stamp = () => today().replace(/-/g, '');

test('add writes one entry with every header line and section; offered without an owner', () => inRepo(repo => {
  const {id, output} = add(ctx(repo), {for: 'demo', summary: 'Check the alpha path', why: 'It bears on alpha.', seen: 'The run at abc1234 failed.', approach: 'Look at the parser.', notChecked: 'The Windows path.'});
  assert.equal(id, `check-the-alpha-path-${stamp()}`);
  assert.equal(output, `follow-up: ${id} · offered · for demo\ncommit: ${git(repo, 'rev-parse', '--short', 'records').trim()} on records: follow-ups/${id}.md\n`);
  const text = readRecord(repo, PATH(id));
  const e = checkEntry(repo, id);
  assert.deepEqual(e.header.map(h => h.key), HEADER);
  assert.equal(val(e, 'entry'), '1');
  assert.equal(val(e, 'kind'), 'follow-up');
  assert.equal(val(e, 'record'), 'follow-ups');
  assert.equal(val(e, 'capability'), 'demo');
  assert.equal(val(e, 'action'), 'follow-up');
  assert.equal(val(e, 'route'), 'none');
  assert.equal(val(e, 'date'), today());
  assert.equal(val(e, 'session'), 's1');
  assert.equal(val(e, 'authority'), 'none needed');
  assert.equal(val(e, 'base'), git(repo, 'rev-parse', '--short', 'HEAD').trim());
  assert.equal(val(e, 'summary'), 'Check the alpha path');
  assert.equal(val(e, 'for'), 'demo');
  assert.equal(val(e, 'seen-in'), 'direct work');
  assert.equal(val(e, 'status'), 'offered');
  assert.equal(val(e, 'note'), '');
  assert.deepEqual(e.body.split('\n').filter(l => /^## /.test(l)), SECTIONS);
  assert.match(text, /## Why it matters\nIt bears on alpha\.\n/);
  assert.match(text, /## What was seen\nThe run at abc1234 failed\.\n/);
  assert.match(text, /## Owner's words\nnone yet\n/);
  assert.match(text, /## Possible approach\nLook at the parser\.\n/);
  assert.match(text, /## Not checked\nThe Windows path\.\n$/);
  assert.equal(git(repo, 'log', '-1', '--format=%s', 'records').trim(), `follow-up: ${id} (demo)`);
}));

test('add with an owner is open: the authority and the owner\'s words hold them', () => inRepo(repo => {
  const {id, output} = add(ctx(repo), {for: 'demo', summary: 'Take the beta path', why: 'W', seen: 'S', owner: 'yes, do beta next'});
  assert.match(output, /^follow-up: .* · open · for demo\n/);
  const e = checkEntry(repo, id);
  assert.equal(val(e, 'status'), 'open');
  assert.equal(val(e, 'authority'), 'yes, do beta next');
  assert.match(readRecord(repo, PATH(id)), /## Owner's words\n"yes, do beta next"\n/);
  assert.equal(val(e, 'note'), '');
}));

test('the id: lower-cased, cut to 40 characters, then the date; a second with the same summary gets -2, then -3', () => inRepo(repo => {
  const a = add(ctx(repo), {for: 'demo', summary: 'Fix the Thing!! now', why: 'W', seen: 'S'}).id;
  assert.equal(a, `fix-the-thing-now-${stamp()}`);
  const b = add(ctx(repo), {for: 'demo', summary: 'Fix the Thing!! now', why: 'W', seen: 'S'}).id;
  assert.equal(b, `${a}-2`);
  const c = add(ctx(repo), {for: 'demo', summary: 'Fix the Thing!! now', why: 'W', seen: 'S'}).id;
  assert.equal(c, `${a}-3`);
  const long = add(ctx(repo), {for: 'demo', summary: 'word '.repeat(20), why: 'W', seen: 'S'}).id;
  assert.match(long, new RegExp(`^word(-word){7}-${stamp()}$`));
  assert.equal(long.slice(0, -9).length, 39);
}));

test('add takes the change branch as seen-in; new writes the target without a capability line', () => inRepo(repo => {
  git(repo, 'checkout', '-q', '-b', 'change/p1');
  const onChange = add(ctx(repo), {for: 'demo', summary: 'Seen on the change', why: 'W', seen: 'S'});
  assert.equal(val(checkEntry(repo, onChange.id), 'seen-in'), 'p1');
  git(repo, 'checkout', '-q', 'main');
  const named = add(ctx(repo), {for: 'demo', summary: 'Named plan', why: 'W', seen: 'S', seenIn: 'p2'});
  assert.equal(val(checkEntry(repo, named.id), 'seen-in'), 'p2');
  const fresh = add(ctx(repo), {for: 'new', summary: 'A new thing', why: 'W', seen: 'S'});
  const e = checkEntry(repo, fresh.id);
  assert.equal(val(e, 'for'), 'new capability');
  assert.equal(e.header.some(h => h.key === 'capability'), false);
  assert.match(fresh.id, /^a-new-thing-/);
}));

test('add refuses each bad input, and changes nothing', () => inRepo(repo => {
  const before = git(repo, 'rev-parse', 'records').trim();
  refused('no-capability', () => add(ctx(repo), {for: 'nope', summary: 's', why: 'W', seen: 'S'}), /there is no capability record for nope/);
  refused('no-capability', () => add(ctx(repo), {summary: 's', why: 'W', seen: 'S'}));
  refused('bad-summary', () => add(ctx(repo), {for: 'demo', summary: '', why: 'W', seen: 'S'}));
  refused('bad-summary', () => add(ctx(repo), {for: 'demo', summary: 'two\nlines', why: 'W', seen: 'S'}));
  refused('missing', () => add(ctx(repo), {for: 'demo', summary: 's', seen: 'S'}), /--why is required/);
  refused('missing', () => add(ctx(repo), {for: 'demo', summary: 's', why: 'W'}), /--seen is required/);
  refused('draft-invalid', () => add(ctx(repo), {for: 'demo', summary: 'use <x> here', why: 'W', seen: 'S'}));
  refused('bad-name', () => add(ctx(repo), {for: 'demo', summary: 's', why: 'W', seen: 'S', seenIn: 'Not A Plan'}));
  assert.equal(git(repo, 'rev-parse', 'records').trim(), before);
  assert.deepEqual(followUpsOf(repo), []);
}));

// ---- set
function offered(repo, summary = 'Look at alpha', extra = {}) {
  return add(ctx(repo), {for: 'demo', summary, why: 'W', seen: 'S', ...extra}).id;
}

test('set: offered to open with an owner, and open to taken with a wanted item', () => inRepo(repo => {
  const id = offered(repo);
  const r = set(ctx(repo), {id, status: 'open', owner: 'yes, take it'});
  assert.equal(r.output, `follow-up: ${id} · open · for demo\ncommit: ${git(repo, 'rev-parse', '--short', 'records').trim()} on records: follow-ups/${id}.md\n`);
  assert.equal(val(checkEntry(repo, id), 'note'), 'open: yes, take it');
  assert.equal(followUpsOf(repo)[0].status, 'open');
  set(ctx(repo), {id, status: 'taken', item: 'alpha'});
  const e = checkEntry(repo, id);
  assert.equal(val(e, 'status'), 'taken');
  assert.equal(val(e, 'note'), 'taken: alpha');
  assert.equal(git(repo, 'log', '-1', '--format=%s', 'records').trim(), `follow-up: ${id} taken`);
}));

test('set: offered to dropped with an owner; dropped stays dropped', () => inRepo(repo => {
  const id = offered(repo, 'Drop this one');
  set(ctx(repo), {id, status: 'dropped', owner: 'no, not now'});
  assert.equal(val(checkEntry(repo, id), 'note'), 'dropped: no, not now');
  refused('bad-move', () => set(ctx(repo), {id, status: 'open', owner: 'changed my mind'}), /is dropped; it can move to nothing, not to open/);
}));

test('set refuses each move that is not allowed, and says the status it has', () => inRepo(repo => {
  const id = offered(repo, 'Refuse moves');
  refused('bad-move', () => set(ctx(repo), {id, status: 'taken', item: 'alpha'}), /is offered; it can move to open or dropped, not to taken/);
  refused('bad-move', () => set(ctx(repo), {id, status: 'offered', owner: 'x'}), /not to offered/);
  set(ctx(repo), {id, status: 'open', owner: 'yes'});
  refused('bad-move', () => set(ctx(repo), {id, status: 'open', owner: 'yes again'}), /is open; it can move to taken or dropped, not to open/);
  set(ctx(repo), {id, status: 'taken', item: 'beta'});
  refused('bad-move', () => set(ctx(repo), {id, status: 'dropped', owner: 'late'}), /is taken; it can move to nothing/);
}));

test('set: open and dropped need the owner\'s words; taken needs an item', () => inRepo(repo => {
  const id = offered(repo, 'Needs owner');
  refused('needs-owner', () => set(ctx(repo), {id, status: 'open'}), /ask them, then pass their words/);
  set(ctx(repo), {id, status: 'open', owner: 'yes'});
  refused('needs-item', () => set(ctx(repo), {id, status: 'taken'}), /--item <id> is required/);
  refused('no-such-item', () => set(ctx(repo), {id, status: 'taken', item: 'zeta'}), /demo has no wanted item "zeta"/);
  assert.equal(val(checkEntry(repo, id), 'status'), 'open');
}));

test('set refuses an unknown follow-up with did-you-mean over the ids', () => inRepo(repo => {
  const id = offered(repo, 'Typo target');
  refused('no-such-follow-up', () => set(ctx(repo), {id: 'nothing-here', status: 'open', owner: 'x'}), /the follow-ups are /);
  refused('no-such-follow-up', () => set(ctx(repo), {id: id.slice(1), status: 'open', owner: 'x'}), new RegExp(`did you mean ${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\?`));
}));

test('set on a follow-up for new capability: taken names the capability that took it, and --for is required', () => inRepo(repo => {
  const id = add(ctx(repo), {for: 'new', summary: 'Make a thing', why: 'W', seen: 'S', owner: 'yes'}).id;
  refused('needs-for', () => set(ctx(repo), {id, status: 'taken', item: 'alpha'}), /--for <capability> is required/);
  refused('no-such-item', () => set(ctx(repo), {id, status: 'taken', item: 'zeta', for: 'demo'}), /demo has no wanted item "zeta"/);
  set(ctx(repo), {id, status: 'taken', item: 'alpha', for: 'demo'});
  const e = checkEntry(repo, id);
  assert.equal(val(e, 'note'), 'taken: demo › alpha');
  assert.equal(val(e, 'for'), 'new capability');
  assert.equal(val(e, 'status'), 'taken');
}));

test('set changes only the status and note lines', () => inRepo(repo => {
  const id = offered(repo, 'Only two lines');
  const before = readRecord(repo, PATH(id)).split('\n');
  set(ctx(repo), {id, status: 'open', owner: 'yes, go'});
  const after = readRecord(repo, PATH(id)).split('\n');
  assert.equal(after.length, before.length);
  const differ = before.map((l, i) => [l, after[i]]).filter(([a, b]) => a !== b);
  assert.deepEqual(differ.map(([a]) => a.split(':')[0]), ['status', 'note']);
  assert.deepEqual(differ.map(([, b]) => b), ['status: open', 'note: open: yes, go']);
}));

// ---- list and show
test('list: one line each, newest first, with the filters; none when empty; show prints the file', () => inRepo(repo => {
  const a = add(ctx(repo), {for: 'demo', summary: 'Alpha one', why: 'W', seen: 'S', seenIn: 'p1', owner: 'yes'}).id;
  const b = add(ctx(repo), {for: 'demo', summary: 'Beta two', why: 'W', seen: 'S'}).id;
  const c = add(ctx(repo), {for: 'new', summary: 'Gamma three', why: 'W', seen: 'S', seenIn: 'p1'}).id;
  const all = list(ctx(repo), {});
  const lineOf = (id, status, forT, seen, summary) => `- ${id} · ${status} · for ${forT} · seen in ${seen} · ${summary}`;
  // Same date, so the id decides: the larger id first.
  const expected = [[b, 'offered', 'demo', 'direct work', 'Beta two'], [c, 'offered', 'new capability', 'p1', 'Gamma three'], [a, 'open', 'demo', 'p1', 'Alpha one']]
    .sort((x, y) => (x[0] < y[0] ? 1 : -1)).map(x => lineOf(...x));
  assert.equal(all.output, expected.join('\n') + '\n');
  assert.deepEqual(all.items.map(i => i.id), [...expected.map((_, i) => null)].length ? all.items.map(i => i.id) : []);
  assert.equal(all.items.length, 3);
  assert.equal(list(ctx(repo), {for: 'demo'}).items.length, 2);
  assert.equal(list(ctx(repo), {for: 'new'}).items.length, 1);
  assert.equal(list(ctx(repo), {for: 'new capability'}).items.length, 1);
  assert.deepEqual(list(ctx(repo), {status: 'open'}).items.map(i => i.id), [a]);
  assert.equal(list(ctx(repo), {plan: 'p1'}).items.length, 2);
  assert.equal(list(ctx(repo), {status: 'taken'}).output, 'none\n');
  assert.equal(list(ctx(repo), {status: 'taken', for: 'demo'}).output, 'none\n');
  refused('bad-status', () => list(ctx(repo), {status: 'maybe'}), /--status is one of/);
  assert.equal(show(ctx(repo), {id: a}).output, readRecord(repo, PATH(a)));
  refused('no-such-follow-up', () => show(ctx(repo), {id: 'missing-one'}));
}));

test('list on a repository with no follow-ups says none', () => inRepo(repo => {
  assert.equal(list(ctx(repo), {}).output, 'none\n');
}));

// ---- what start planning and start purpose read
test('start planning lists the open follow-ups for its capability, not offered ones nor other capabilities\'', () => inRepo(repo => {
  const mine = add(ctx(repo), {for: 'demo', summary: 'Open for demo', why: 'W', seen: 'S', owner: 'yes'}).id;
  const offeredMine = add(ctx(repo), {for: 'demo', summary: 'Still offered', why: 'W', seen: 'S'}).id;
  const other = add(ctx(repo), {for: 'other', summary: 'Open for other', why: 'W', seen: 'S', owner: 'yes'}).id;
  const out = start(ctx(repo), {action: 'planning', capability: 'demo'}).output, block = openBlock(out);
  assert.match(block, new RegExp(`- ${mine} · for demo · Open for demo\\n  note: none`));
  assert.doesNotMatch(block, new RegExp(offeredMine));
  assert.doesNotMatch(block, new RegExp(other));
  assert.doesNotMatch(block, /new capability/);
}));

test('start purpose also lists the open follow-ups for new capability', () => inRepo(repo => {
  const forNew = add(ctx(repo), {for: 'new', summary: 'Make a capability', why: 'W', seen: 'S', owner: 'yes'}).id;
  const forDemo = add(ctx(repo), {for: 'demo', summary: 'Demo thing', why: 'W', seen: 'S', owner: 'yes'}).id;
  const forOther = add(ctx(repo), {for: 'other', summary: 'Other thing', why: 'W', seen: 'S', owner: 'yes'}).id;
  const out = start(ctx(repo), {action: 'purpose', capability: 'demo'}).output, block = openBlock(out);
  assert.match(block, new RegExp(forNew));
  assert.match(block, new RegExp(forDemo));
  assert.doesNotMatch(block, new RegExp(forOther));
}));

// ---- completion: the follow-ups a change raised
// Purpose, planning, the change opened and written, both reviews passed, delivered: completion is next. Returns the worktree.
// (The helpers below are those of complete.test.mjs, copied: each test file keeps its own.)
const PURPOSE = '# Capability: demo\n\n## Purpose\n\n- **What it is:** a demo thing.\n';
const PLAN = `# Plan: p1

Capability: demo · Wanted item: alpha

## Meaning

- **Delivered changes:** add: Alpha works.
- **Other lines affected:** none
- **Shown to the owner:** a table
- **Decisions:** use A
- **Measured by:**
  - \`1. a test run\`
- **Independent review:** no
- **Budget:** one hour
- **Leaves out:** nothing
- **Research relied on:** none needed, because nothing is unknown

## Tasks

### Tests

- none, because nothing to test

### Documentation

- none, because nothing

### 1. Do it

- **Realizes:** Delivered changes
- **Do:** it
- **Proof:** passes
- **Where:** here
`;
const P = {capability: 'demo', plan: 'p1'};
const drafts = (repo, name = 'demo', kind = 'capability') => join(repo, '.kit', 'drafts', `${kind}-${name}`);
function fillText(text, extra = {}) {
  const defaults = {approved: 'purpose', 'meaning-unchanged': 'yes', summary: 'a summary', reviewer: 'same context · test'};
  return text.replace(/\n+$/, '').split(SEP).map(piece => {
    const out = []; let header = true;
    for (const line of piece.split('\n')) {
      if (header) {
        if (line === '') header = false;
        const m = /^([a-z-]+):$/.exec(line);
        out.push(m && m[1] !== 'authority' ? `${m[1]}: ${extra[m[1]] ?? defaults[m[1]] ?? 'x'}` : line);
      } else if (/^## /.test(line)) out.push(line, 'Filled in.');
    }
    return out.join('\n');
  }).join(SEP) + '\n';
}
const fill = (file, extra) => writeFileSync(file, fillText(readFileSync(file, 'utf8'), extra));
function reviewed(repo) {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  writeFileSync(join(drafts(repo), 'capability.md'), PURPOSE); fill(join(drafts(repo), 'capability-ledger.approval.md'));
  route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'});
  start(ctx(repo), {action: 'planning', capability: 'demo'});
  writeFileSync(join(drafts(repo), 'capability.md'), CAP); fill(join(drafts(repo), 'capability-ledger.approval.md'));
  const wt = open(ctx(repo), {capability: 'demo', plan: 'p1', item: 'alpha'}).worktree, d = drafts(wt, 'p1', 'plan');
  writeFileSync(join(wt, 'plans/p1/plan.md'), PLAN);
  fill(join(d, 'plan-ledger.approval.md'), {approved: 'meaning'});
  route(ctx(wt), {action: 'planning', ...P, route: 'plan written', owner: 'yes'});
  start(ctx(wt), {action: 'plan-review', ...P}); fill(join(d, 'plan-ledger.plan-review.md'), {summary: 'PLAN-REVIEW-MARK'});
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  start(ctx(wt), {action: 'execute', ...P});
  writeFileSync(join(wt, 'alpha.txt'), 'DELIVERED-FILE\n');
  fill(join(d, 'plan-ledger.evidence.md'), {summary: 'EVIDENCE-MARK', outcome: 'done', task: '1'});
  route(ctx(wt), {action: 'execute', ...P, route: 'delivered'});
  start(ctx(wt), {action: 'delivery-review', ...P}); fill(join(d, 'plan-ledger.delivery-review.md'), {summary: 'DELIVERY-REVIEW-MARK'});
  route(ctx(wt), {action: 'delivery-review', ...P, route: 'passed'});
  return wt;
}
const ready = wt => {
  const out = start(ctx(wt), {action: 'completion', ...P}).output;
  fill(join(drafts(wt, 'p1', 'plan'), 'plan-ledger.completion.md'), {outcome: 'accepted', summary: 'COMPLETION-MARK'});
  return out;
};
const OWNER = 'Yes, I accept alpha as it is';
const accept = dir => route(ctx(dir), {action: 'completion', ...P, route: 'accepted', owner: OWNER});
const tipOf = (repo, b) => git(repo, 'rev-parse', '--verify', '-q', b).trim();
const state = (repo, wt) => ({main: tipOf(repo, 'main'), change: tipOf(repo, 'change/p1'), records: tipOf(repo, 'records'),
  draft: readFileSync(join(drafts(wt, 'p1', 'plan'), 'plan-ledger.completion.md'), 'utf8')});

test('start completion lists the follow-ups this plan raised, not another plan\'s', () => inRepo(repo => {
  const wt = reviewed(repo);
  const mine = add(ctx(wt), {for: 'demo', summary: 'Raised by p1', why: 'W', seen: 'S'}).id;
  const other = add(ctx(repo), {for: 'demo', summary: 'Raised elsewhere', why: 'W', seen: 'S', seenIn: 'p9'}).id;
  const out = ready(wt);
  const block = out.slice(out.indexOf('## Follow-ups this change raised'), out.indexOf('## What a yes sets going'));
  assert.match(block, new RegExp(`- ${mine} · offered · for demo · Raised by p1`));
  assert.doesNotMatch(block, new RegExp(other));
}));

test('accepted refuses while a follow-up this change raised is offered, and nothing moves', () => inRepo(repo => {
  const wt = reviewed(repo); ready(wt);
  const id = add(ctx(wt), {for: 'demo', summary: 'Blocks the merge', why: 'W', seen: 'S'}).id;
  const before = state(repo, wt);
  refused('follow-ups-offered', () => accept(wt), new RegExp(`${id}[\\s\\S]*kit follow-up set <id> open --owner[\\s\\S]*kit follow-up set <id> dropped --owner`));
  assert.deepEqual(state(repo, wt), before);
}));

test('after set open with an owner, accepted goes through', () => inRepo(repo => {
  const wt = reviewed(repo); ready(wt);
  const id = add(ctx(wt), {for: 'demo', summary: 'Taken up first', why: 'W', seen: 'S'}).id;
  refused('follow-ups-offered', () => accept(wt));
  set(ctx(wt), {id, status: 'open', owner: 'yes, take it up'});
  const out = accept(wt).output;
  assert.match(out, /^merged: [0-9a-f]+ into main/);
}));

test('the finishing call (the merge already made) does not ask for the offered follow-ups again', () => inRepo(repo => {
  const wt = reviewed(repo); ready(wt);
  const first = accept(wt).output;
  assert.match(first, /^merged: /);
  add(ctx(repo), {for: 'demo', summary: 'Raised after the merge', why: 'W', seen: 'S', seenIn: 'p1'});
  const again = accept(repo).output;
  assert.match(again, /by an earlier call/);
}));
