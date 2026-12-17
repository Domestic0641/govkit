// Follow-ups: add, set, list and show on the records branch, what start planning and start purpose read, and what
// completion does with the follow-ups a change raised. Scratch repositories in the OS temp folder, removed in `after`.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, writeFileSync, realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {Refusal, start} from '../../govkit/bin/lib/action.mjs';
import {add, set, merge, list, show, followUpsOf, fileImprovements} from '../../govkit/bin/lib/follow-up.mjs';
import {countsLine, similarOf, similarWarning, sortFollowUps, listedFollowUps, followUpListLine, followUpIdsOf, targetOf, movesText, followUpOf, mergedLines, improvementsOf} from '../../govkit/bin/lib/follow-up-core.mjs';
import {validateEntry} from '../../govkit/bin/lib/records.mjs';
import {footEntry} from '../../govkit/bin/lib/foot.mjs';
import {readRecord, commitRecords} from '../../govkit/bin/lib/store.mjs';
import {today, splitInputs} from '../../govkit/bin/lib/inputs.mjs';
import {seed, PURPOSE, approveIntent, read, route, inRepo as freshInRepo, built} from './fixtures.mjs';
import {draftsIn, toCompletion, readyCompletion, accept, finish, tipOf} from './flow.mjs';

const kitRoot = join(import.meta.dirname, '..', '..', 'govkit');
const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']});
const made = [];
after(() => { for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); made.push(d); return d; };
const refused = (code, fn, re) => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (`) && (!re || re.test(e.message)), `expected ${code}`);
const ctx = (repo, env = {GOVKIT_SESSION: 's1'}) => ({repo, cwd: repo, env, kitRoot});
const PATH = id => `follow-ups/${id}.md`;
// The `## Open follow-ups` part of the inputs: its heading and body, without the next section.
const openBlock = out => splitInputs(out).sections.find(s => s.title === 'Open follow-ups')?.text ?? '';

// A scratch repository on main; unless `seeded` is false: capabilities notes (requirements on main) and other (a purpose only),
// and the items alpha and beta on the records branch, copied from a per-process built snapshot.
function buildSeededFollowUp(repo) {
  seed(repo, {items: {alpha: {}, beta: {deps: ['alpha'], add: 'Notes have tags'}}});
  commitRecords({repo, files: [{path: 'capabilities/other/purpose.md', content: PURPOSE('other')}], message: 'other'});
  return repo;
}
const seededRepo = repo => built(repo, buildSeededFollowUp);
function inRepo(fn, {seeded = true} = {}) {
  return freshInRepo(repo => { if (seeded) seededRepo(repo); return fn(repo); });
}
const SECTIONS = ['## Why it matters', '## What was seen', "## Owner's words", '## Possible approach', '## Not checked'];
const HEADER = ['entry', 'kind', 'record', 'action', 'route', 'date', 'session', 'authority', 'base', 'summary', 'for', 'seen-in', 'project', 'raised-by', 'status', 'note'];
// The file's entry; it passes validateEntry.
const checkEntry = (repo, id) => {
  const e = footEntry(readRecord(repo, PATH(id)));
  assert.deepEqual(validateEntry(kitRoot, e), []);
  return e;
};
const val = (e, k) => e.header.find(h => h.key === k)?.value;
const stamp = () => today().replace(/-/g, '');

test('add writes one entry with every header line and section; offered without an owner', () => inRepo(repo => {
  const {id, output} = add(ctx(repo), {for: 'notes', summary: 'Check the alpha path', why: 'It bears on alpha.', seen: 'The run at abc1234 failed.', approach: 'Look at the parser.', notChecked: 'The Windows path.'});
  assert.equal(id, `check-the-alpha-path-${stamp()}`);
  assert.equal(output, `follow-up: ${id} · offered · for notes\ncommit: ${git(repo, 'rev-parse', '--short', 'records').trim()} on records: follow-ups/${id}.md\nIt is offered: it was seen outside a plan, so the owner is asked about it at the next planning intent stop, unless a plan asks first.\nThis is the short form, for a follow-up of a line or two; for more text: govkit record new <plan|-> follow-up.\n`);
  const text = readRecord(repo, PATH(id));
  const e = checkEntry(repo, id);
  assert.deepEqual(e.header.map(h => h.key), HEADER);
  assert.equal(val(e, 'entry'), '1');
  assert.equal(val(e, 'kind'), 'follow-up');
  assert.equal(val(e, 'record'), 'follow-ups');
  assert.equal(e.header.some(h => h.key === 'capability'), false);
  assert.equal(val(e, 'action'), 'follow-up');
  assert.equal(val(e, 'route'), 'none');
  assert.equal(val(e, 'date'), today());
  assert.equal(val(e, 'session'), 's1');
  assert.equal(val(e, 'authority'), 'none needed');
  assert.equal(val(e, 'base'), git(repo, 'rev-parse', '--short', 'HEAD').trim());
  assert.equal(val(e, 'summary'), 'Check the alpha path');
  assert.equal(val(e, 'for'), 'notes');
  assert.equal(val(e, 'seen-in'), 'direct work');
  assert.equal(val(e, 'raised-by'), 'agent');
  assert.equal(val(e, 'status'), 'offered');
  assert.equal(val(e, 'note'), '');
  assert.deepEqual(e.body.split('\n').filter(l => /^## /.test(l)), SECTIONS);
  assert.match(text, /## Why it matters\nIt bears on alpha\.\n/);
  assert.match(text, /## What was seen\nThe run at abc1234 failed\.\n/);
  assert.match(text, /## Owner's words\nnone yet\n/);
  assert.match(text, /## Possible approach\nLook at the parser\.\n/);
  assert.match(text, /## Not checked\nThe Windows path\.\n\n## Record\n- entry: 1\n/);
  assert.ok(text.startsWith('# Check the alpha path\n\n## Why it matters\n'), 'the title is the summary, first');
  assert.equal(git(repo, 'log', '-1', '--format=%s', 'records').trim(), `follow-up: ${id} (notes)`);
}));

test('add with an owner is open: the authority and the owner\'s words hold them', () => inRepo(repo => {
  const {id, output} = add(ctx(repo), {for: 'notes', summary: 'Take the beta path', why: 'W', seen: 'S', owner: 'yes, do beta next'});
  assert.match(output, /^follow-up: .* · open · for notes\n/);
  const e = checkEntry(repo, id);
  assert.equal(val(e, 'status'), 'open');
  assert.equal(val(e, 'authority'), 'yes, do beta next');
  assert.match(readRecord(repo, PATH(id)), /## Owner's words\n"yes, do beta next"\n/);
  assert.equal(val(e, 'note'), '');
}));

test('the id: lower-cased, cut to 40 characters, then the date; a second with the same summary gets -2, then -3', () => inRepo(repo => {
  const a = add(ctx(repo), {for: 'notes', summary: 'Fix the Thing!! now', why: 'W', seen: 'S'}).id;
  assert.equal(a, `fix-the-thing-now-${stamp()}`);
  const b = add(ctx(repo), {for: 'notes', summary: 'Fix the Thing!! now', why: 'W', seen: 'S'}).id;
  assert.equal(b, `${a}-2`);
  const c = add(ctx(repo), {for: 'notes', summary: 'Fix the Thing!! now', why: 'W', seen: 'S'}).id;
  assert.equal(c, `${a}-3`);
  const long = add(ctx(repo), {for: 'notes', summary: 'word '.repeat(20), why: 'W', seen: 'S'}).id;
  assert.match(long, new RegExp(`^word(-word){7}-${stamp()}$`));
  assert.equal(long.slice(0, -9).length, 39);
}));

test('add takes the change branch as seen-in; new writes the target without a capability line', () => inRepo(repo => {
  git(repo, 'checkout', '-q', '-b', 'change/p1');
  const onChange = add(ctx(repo), {for: 'notes', summary: 'Seen on the change', why: 'W', seen: 'S'});
  assert.equal(val(checkEntry(repo, onChange.id), 'seen-in'), 'p1');
  git(repo, 'checkout', '-q', 'main');
  const named = add(ctx(repo), {for: 'notes', summary: 'Named plan', why: 'W', seen: 'S', seenIn: 'p2'});
  assert.equal(val(checkEntry(repo, named.id), 'seen-in'), 'p2');
  const fresh = add(ctx(repo), {for: 'new', summary: 'A new thing', why: 'W', seen: 'S'});
  const e = checkEntry(repo, fresh.id);
  assert.equal(val(e, 'for'), 'new capability');
  assert.match(fresh.id, /^a-new-thing-/);
}));

test('add refuses each bad input, and changes nothing', () => inRepo(repo => {
  const before = git(repo, 'rev-parse', 'records').trim();
  refused('no-capability', () => add(ctx(repo), {for: 'nope', summary: 's', why: 'W', seen: 'S'}), /there is no purpose for nope on the records branch \(capabilities\/nope\/purpose\.md\)/);
  refused('no-capability', () => add(ctx(repo), {summary: 's', why: 'W', seen: 'S'}));
  refused('bad-summary', () => add(ctx(repo), {for: 'notes', summary: '', why: 'W', seen: 'S'}));
  refused('bad-summary', () => add(ctx(repo), {for: 'notes', summary: 'two\nlines', why: 'W', seen: 'S'}));
  refused('missing', () => add(ctx(repo), {for: 'notes', summary: 's', seen: 'S'}), /--why is required/);
  refused('missing', () => add(ctx(repo), {for: 'notes', summary: 's', why: 'W'}), /--seen is required/);
  refused('draft-invalid', () => add(ctx(repo), {for: 'notes', summary: 'use <x> here', why: 'W', seen: 'S'}));
  refused('bad-name', () => add(ctx(repo), {for: 'notes', summary: 's', why: 'W', seen: 'S', seenIn: 'Not A Plan'}));
  assert.equal(git(repo, 'rev-parse', 'records').trim(), before);
  assert.deepEqual(followUpsOf(repo), []);
}));

// ---- set
function offered(repo, summary = 'Look at alpha', extra = {}) {
  return add(ctx(repo), {for: 'notes', summary, why: 'W', seen: 'S', ...extra}).id;
}

// ---- similar follow-ups
test('pure: similarOf compares summaries over open and offered follow-ups, same target first; similarWarning names each and files nothing', () => {
  const followUp = (id, status, target, summary) => ({id, status, for: target, seenIn: 'direct work', date: '2026-12-15', summary, note: ''});
  const list = [
    followUp('notes-one', 'offered', 'notes', 'Check the alpha parser'),
    followUp('other-one', 'open', 'other', 'Check the alpha parser twice'),
    followUp('unrelated', 'offered', 'notes', 'The unrelated beta sweep'),
    followUp('dropped-one', 'dropped', 'notes', 'Check the alpha parser'),
  ];
  const hits = similarOf('Check the alpha parser', list, 'notes');
  assert.deepEqual(hits.map(h => h.id), ['notes-one', 'other-one'], 'open and offered only, same target first');
  assert.deepEqual(hits.map(h => h.same), [true, false]);
  assert.deepEqual(similarOf('Alpha parser', list, 'notes').map(h => h.id), ['notes-one', 'other-one'], 'containment is enough');
  assert.deepEqual(similarOf('the of', list, 'notes'), [], 'no significant words matches nothing');
  const warning = similarWarning(hits);
  assert.match(warning, /^warning: 2 follow-ups are already open or offered and may be the same:\n/);
  assert.match(warning, /- notes-one · offered · for notes · Check the alpha parser/);
  assert.match(warning, /- other-one · open · for other · Check the alpha parser twice/);
  assert.match(warning, /It is filed anyway\./);
  assert.equal(similarWarning([]), '');
});

test('add prints the similarity warning from the records branch before the commit line and still files it', () => inRepo(repo => {
  const first = offered(repo, 'Check the alpha parser');
  const r = add(ctx(repo), {for: 'notes', summary: 'Check the alpha parser', why: 'W', seen: 'S'});
  assert.match(r.output, /^warning: a follow-up is already open or offered and may be the same:\n/);
  assert.match(r.output, new RegExp(`- ${first} · offered · for notes · Check the alpha parser`));
  assert.ok(r.output.indexOf('warning:') < r.output.indexOf(`follow-up: ${r.id}`));
  assert.equal(val(checkEntry(repo, r.id), 'status'), 'offered');
}));

// ---- raised-by
test('raised-by is written at filing: owner for the owner\'s words, agent otherwise, and kept through every status change', () => inRepo(repo => {
  const ownerId = add(ctx(repo), {for: 'notes', summary: 'The owner asked for this', why: 'W', seen: 'S', owner: 'yes, do this'}).id;
  const agentId = offered(repo, 'The agent noticed this');
  assert.deepEqual([val(checkEntry(repo, ownerId), 'raised-by'), val(checkEntry(repo, agentId), 'raised-by')], ['owner', 'agent']);
  set(ctx(repo), {id: ownerId, status: 'taken', item: 'alpha'});
  set(ctx(repo), {id: agentId, status: 'open', owner: 'yes, take it up'});
  assert.deepEqual([val(checkEntry(repo, ownerId), 'raised-by'), val(checkEntry(repo, agentId), 'raised-by')], ['owner', 'agent'], "the owner's words at set do not make an agent-raised one owner-raised");
  set(ctx(repo), {id: agentId, status: 'dropped', owner: 'no, not now'});
  assert.equal(val(checkEntry(repo, agentId), 'raised-by'), 'agent');
  assert.equal(followUpsOf(repo).find(f => f.id === ownerId).raisedBy, 'owner');
}));

test('set: offered to open with an owner, and open to taken with a wanted item', () => inRepo(repo => {
  const id = offered(repo);
  const r = set(ctx(repo), {id, status: 'open', owner: 'yes, take it'});
  assert.equal(r.output, `follow-up: ${id} · open · for notes\ncommit: ${git(repo, 'rev-parse', '--short', 'records').trim()} on records: follow-ups/${id}.md\n`);
  assert.equal(val(checkEntry(repo, id), 'note'), 'open: yes, take it');
  assert.equal(followUpsOf(repo)[0].status, 'open');
  set(ctx(repo), {id, status: 'taken', item: 'alpha'});
  const e = checkEntry(repo, id);
  assert.equal(val(e, 'status'), 'taken');
  assert.equal(val(e, 'note'), 'taken: alpha');
  assert.equal(git(repo, 'log', '-1', '--format=%s', 'records').trim(), `follow-up: ${id} taken`);
}));

test('set: offered to dropped with an owner; dropped can only be re-marked done', () => inRepo(repo => {
  const id = offered(repo, 'Drop this one');
  set(ctx(repo), {id, status: 'dropped', owner: 'no, not now'});
  assert.equal(val(checkEntry(repo, id), 'note'), 'dropped: no, not now');
  refused('bad-move', () => set(ctx(repo), {id, status: 'open', owner: 'changed my mind'}), /is dropped; it can move to done or merged, not to open/);
  set(ctx(repo), {id, status: 'done', owner: 'yes, it was done by direct work'});
  assert.equal(val(checkEntry(repo, id), 'note'), 'done: yes, it was done by direct work');
  refused('bad-move', () => set(ctx(repo), {id, status: 'open', owner: 'again'}), /is done; it can move to nothing, not to open/);
}));

test('set: done from offered and from open takes the owner\'s words as the how, and is not a no', () => inRepo(repo => {
  const a = offered(repo, 'Done at once'), b = offered(repo, 'Done later');
  refused('needs-owner', () => set(ctx(repo), {id: a, status: 'done'}));
  set(ctx(repo), {id: b, status: 'open', owner: 'yes'});
  const r = set(ctx(repo), {ids: [a, b], status: 'done', owner: 'done by the change that raised it'});
  assert.deepEqual([val(checkEntry(repo, a), 'status'), val(checkEntry(repo, b), 'note')], ['done', 'done: done by the change that raised it']);
  assert.match(r.output, /· done · for/);
}));

test('set refuses each move that is not allowed, and says the status it has', () => inRepo(repo => {
  const id = offered(repo, 'Refuse moves');
  refused('bad-move', () => set(ctx(repo), {id, status: 'taken', item: 'alpha'}), /is offered; it can move to open, dropped, done or merged, not to taken/);
  refused('bad-move', () => set(ctx(repo), {id, status: 'offered', owner: 'x'}), /not to offered/);
  set(ctx(repo), {id, status: 'open', owner: 'yes'});
  refused('bad-move', () => set(ctx(repo), {id, status: 'open', owner: 'yes again'}), /is open; it can move to taken, dropped, done or merged, not to open/);
  set(ctx(repo), {id, status: 'taken', item: 'beta'});
  refused('bad-move', () => set(ctx(repo), {id, status: 'dropped', owner: 'late'}), /is taken; it can move to nothing/);
}));

test('set: open and dropped need the owner\'s words; taken needs an item', () => inRepo(repo => {
  const id = offered(repo, 'Needs owner');
  refused('needs-owner', () => set(ctx(repo), {id, status: 'open'}), /ask them, then pass their words/);
  set(ctx(repo), {id, status: 'open', owner: 'yes'});
  refused('needs-item', () => set(ctx(repo), {id, status: 'taken'}), /--item <id> is required/);
  refused('no-such-item', () => set(ctx(repo), {id, status: 'taken', item: 'zeta'}), /there is no item "zeta" on the records branch; the items are alpha, beta/);
  assert.equal(val(checkEntry(repo, id), 'status'), 'open');
}));

test('set refuses an unknown follow-up with did-you-mean over the ids', () => inRepo(repo => {
  const id = offered(repo, 'Typo target');
  refused('no-such-follow-up', () => set(ctx(repo), {id: 'nothing-here', status: 'open', owner: 'x'}), /the follow-ups are /);
  refused('no-such-follow-up', () => set(ctx(repo), {id: id.slice(1), status: 'open', owner: 'x'}), new RegExp(`did you mean ${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\?`));
}));

test('set on a follow-up for new capability: taken names the item that took it; --for is not needed', () => inRepo(repo => {
  const id = add(ctx(repo), {for: 'new', summary: 'Make a thing', why: 'W', seen: 'S', owner: 'yes'}).id;
  refused('no-such-item', () => set(ctx(repo), {id, status: 'taken', item: 'zeta'}), /there is no item "zeta"/);
  set(ctx(repo), {id, status: 'taken', item: 'alpha'});
  const e = checkEntry(repo, id);
  assert.equal(val(e, 'note'), 'taken: alpha');
  assert.equal(val(e, 'for'), 'new capability');
  assert.equal(val(e, 'status'), 'taken');
}));

test('set: --item on a move other than taken is refused as bad-option', () => inRepo(repo => {
  const id = add(ctx(repo), {for: 'notes', summary: 'Wrong option', why: 'W', seen: 'S'}).id;
  refused('bad-option', () => set(ctx(repo), {id, status: 'open', owner: 'yes', item: 'alpha'}), /--item is for taken only/);
  refused('bad-option', () => set(ctx(repo), {id, status: 'dropped', owner: 'no', item: 'alpha'}));
  assert.equal(val(checkEntry(repo, id), 'status'), 'offered');
}));

test('set changes only the status and note lines', () => inRepo(repo => {
  const id = offered(repo, 'Only two lines');
  const before = readRecord(repo, PATH(id)).split('\n');
  set(ctx(repo), {id, status: 'open', owner: 'yes, go'});
  const after = readRecord(repo, PATH(id)).split('\n');
  assert.equal(after.length, before.length);
  const differ = before.map((l, i) => [l, after[i]]).filter(([a, b]) => a !== b);
  assert.deepEqual(differ.map(([a]) => a.split(':')[0]), ['- status', '- note']);
  assert.deepEqual(differ.map(([, b]) => b), ['- status: open', '- note: open: yes, go']);
}));

// ---- merge
test('pure: followUpOf parses a follow-up, mergedLines carries its sections demoted and improvementsOf reads plain bullets', () => {
  const raw = `# Check the alpha path

## Why it matters
It bears on alpha.

## What was seen
The run failed.

## Owner's words
none yet

## Possible approach
Look at the parser.

## Not checked
The Windows path.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-15
- session: s1
- authority: none needed
- base: abc
- summary: Check the alpha path
- for: notes
- seen-in: direct work
- project:
- raised-by: owner
- status: open
- note: open: yes
`;
  const f = followUpOf('check-the-alpha-path-20261215', raw);
  assert.deepEqual([f.id, f.status, f.for, f.seenIn, f.project, f.date, f.summary, f.raisedBy, f.note],
    ['check-the-alpha-path-20261215', 'open', 'notes', 'direct work', 'none', '2026-12-15', 'Check the alpha path', 'owner', 'open: yes']);
  assert.equal(followUpOf('bad', 'not a follow-up'), null);
  assert.deepEqual(mergedLines(raw), ['Check the alpha path', '### Why it matters', 'It bears on alpha.', '', '### What was seen', 'The run failed.', '',
    '### Owner\'s words', 'none yet', '', '### Possible approach', 'Look at the parser.', '', '### Not checked', 'The Windows path.']);
  const body = `## What could be improved
- Retry the parser · why: it fails on pages · seen: run abc · for: notes
- none
- Already filed: check-the-alpha-path-20261215
- No target bullet
`;
  assert.deepEqual(improvementsOf(body, ['check-the-alpha-path-20261215']).map(x => [x.summary, x.why, x.seen, x.target]),
    [['Retry the parser', 'it fails on pages', 'run abc', 'notes'], ['No target bullet', '', '', '']]);
});

test('merge marks each duplicate merged with its redirect, and carries what it added into the kept follow-up', () => inRepo(repo => {
  const kept = add(ctx(repo), {for: 'notes', summary: 'Keep this one', why: 'It bears on notes.', seen: 'The first run.'}).id;
  const dup = add(ctx(repo), {for: 'notes', summary: 'Duplicate one', why: 'It adds the beta path.', seen: 'The beta run failed at abc1234.', approach: 'Read the beta parser.'}).id;
  const other = add(ctx(repo), {for: 'notes', summary: 'Merge that too', why: 'It adds gamma.', seen: 'The gamma run.'}).id;
  const commits = Number(git(repo, 'rev-list', '--count', 'records').trim());
  const r = merge(ctx(repo), {ids: [dup, other], into: kept, owner: 'yes, keep the first one'});
  assert.deepEqual(r.ids, [dup, other]);
  assert.match(r.output, new RegExp(`^follow-up: ${dup} · merged · into ${kept}\\n`));
  assert.equal(Number(git(repo, 'rev-list', '--count', 'records').trim()), commits + 1, 'one commit');
  const gone = checkEntry(repo, dup);
  assert.equal(val(gone, 'status'), 'merged');
  assert.equal(val(gone, 'note'), `merged: ${kept} (the owner said: yes, keep the first one)`);
  assert.deepEqual(footEntry(readRecord(repo, PATH(dup))).body.split('\n').filter(l => /^## /.test(l)), SECTIONS, 'its own sections are untouched');
  assert.equal(val(checkEntry(repo, kept), 'status'), 'offered');
  const text = readRecord(repo, PATH(kept));
  assert.match(text, new RegExp(`\\n## Merged from ${dup}\\n`));
  assert.match(text, new RegExp(`\\n## Merged from ${other}\\n`));
  assert.ok(text.indexOf(`## Merged from ${dup}`) < text.indexOf(`## Merged from ${other}`), 'in the order given');
  assert.match(text, /\n## Record\n- entry: 1\n/, 'the foot stays at the foot');
  assert.equal(git(repo, 'log', '-1', '--format=%s', 'records').trim(), `follow-up: ${dup}, ${other} merged into ${kept}`);
  assert.equal(list(ctx(repo), {}).items.length, 1, 'a merged follow-up is not listed by default');
  assert.match(show(ctx(repo), {id: dup}).output, new RegExp(`merged: ${kept} \\(see follow-ups/${kept}\\.md\\)\\n$`));
  assert.equal(show(ctx(repo), {id: kept}).output, readRecord(repo, PATH(kept)), 'an unmerged follow-up prints as it is');
}));

test('merge refuses a self-merge, a target that is not open or offered, a source that cannot move, and no owner', () => inRepo(repo => {
  const kept = offered(repo, 'Keep this'), dup = offered(repo, 'Merge this'), third = offered(repo, 'Third one'), last = offered(repo, 'Last one');
  const before = git(repo, 'rev-parse', 'records').trim();
  refused('needs-owner', () => merge(ctx(repo), {ids: [dup], into: kept}), /ask them, then pass their words/);
  refused('missing', () => merge(ctx(repo), {ids: [dup], owner: 'yes'}), /--into <kept-id> is required/);
  refused('no-such-follow-up', () => merge(ctx(repo), {ids: [dup, 'nope'], into: kept, owner: 'yes'}), /there is no follow-up "nope"/);
  refused('bad-target', () => merge(ctx(repo), {ids: [kept], into: kept, owner: 'yes'}), /cannot be merged into itself/);
  set(ctx(repo), {id: kept, status: 'open', owner: 'yes'});
  set(ctx(repo), {id: kept, status: 'taken', item: 'alpha'});
  refused('bad-target', () => merge(ctx(repo), {ids: [dup], into: kept, owner: 'yes'}), new RegExp(`follow-up ${kept} is taken; the one kept is open or offered`));
  assert.equal(git(repo, 'rev-parse', 'records').trim().length > 0, true);
  merge(ctx(repo), {ids: [last], into: third, owner: 'yes, keep the third'});
  refused('bad-move', () => merge(ctx(repo), {ids: [last], into: third, owner: 'again'}), /is merged; it can move to nothing, not to merged/);
  assert.equal(val(checkEntry(repo, third), 'status'), 'offered');
  assert.equal(val(checkEntry(repo, dup), 'status'), 'offered', 'nothing moved on a refusal');
  assert.notEqual(git(repo, 'rev-parse', 'records').trim(), before);
}));

test('taken target or incomplete worker follow-up: a taken target can be kept, keeping its status, item link, authority and one commit', () => inRepo(repo => {
  const kept = add(ctx(repo), {for: 'notes', summary: 'Already taken', why: 'W', seen: 'S', owner: 'yes, take it'}).id;
  const dup = offered(repo, 'Duplicate of the taken one');
  set(ctx(repo), {id: kept, status: 'taken', item: 'alpha'});
  const before = git(repo, 'rev-parse', 'records').trim();
  refused('needs-owner', () => merge(ctx(repo), {ids: [dup], into: kept}), /ask them, then pass their words/);
  assert.equal(git(repo, 'rev-parse', 'records').trim(), before, 'a refusal writes nothing');
  const commits = Number(git(repo, 'rev-list', '--count', 'records').trim());
  merge(ctx(repo), {ids: [dup], into: kept, owner: 'yes, keep the taken one'});
  assert.equal(Number(git(repo, 'rev-list', '--count', 'records').trim()), commits + 1, 'one atomic commit');
  const target = checkEntry(repo, kept);
  assert.equal(val(target, 'status'), 'taken');
  assert.equal(val(target, 'note'), 'taken: alpha');
  assert.equal(val(target, 'authority'), 'yes, take it');
  assert.match(readRecord(repo, PATH(kept)), new RegExp(`\\n## Merged from ${dup}\\n`));
  const gone = checkEntry(repo, dup);
  assert.equal(val(gone, 'status'), 'merged');
  assert.equal(val(gone, 'note'), `merged: ${kept} (the owner said: yes, keep the taken one)`);
}));

test('taken target or incomplete worker follow-up: worker filing refuses missing or blank why and seen, reports each and files valid siblings', () => inRepo(repo => {
  const entries = [{body: [
    '## What could be improved',
    '- First valid one · why: it bears on notes · seen: task one · for: notes',
    '- Missing why · seen: task two · for: notes',
    '- Blank why · why:    · seen: task three · for: notes',
    '- Missing seen · why: it bears on notes · for: notes',
    '- Second valid one · why: it also bears on notes · seen: task four · for: notes',
  ].join('\n')}];
  const lines = fileImprovements(ctx(repo), {entries, plan: 'p1'});
  assert.equal(lines.length, 5);
  assert.match(lines[0], /^filed follow-up: .* · offered · for notes: First valid one$/);
  assert.match(lines[1], /^could not file "Missing why": .*why/);
  assert.match(lines[2], /^could not file "Blank why": .*why/);
  assert.match(lines[3], /^could not file "Missing seen": .*seen/);
  assert.match(lines[4], /^filed follow-up: .* · offered · for notes: Second valid one$/);
  const filed = followUpsOf(repo);
  assert.deepEqual(filed.map(f => f.summary).sort(), ['First valid one', 'Second valid one']);
  for (const f of filed) {
    const raw = readRecord(repo, PATH(f.id));
    assert.doesNotMatch(raw, /the worker gave no/);
    assert.match(raw, /the worker gave no|## Why it matters\n.*\S/);
  }
  assert.match(readRecord(repo, PATH(filed.find(f => f.summary === 'First valid one').id)), /## Why it matters\nit bears on notes\n/);
  assert.match(readRecord(repo, PATH(filed.find(f => f.summary === 'First valid one').id)), /## What was seen\ntask one\n/);
  assert.equal(entries.length, 1, 'the task evidence is untouched');
}));

test('pure: countsLine, listedFollowUps, followUpListLine and sortFollowUps format, filter and order follow-ups', () => {
  const followUp = (id, status, target, summary, seenIn = 'direct work', date = '2026-12-15', raisedBy = 'agent') =>
    ({id, status, for: target, seenIn, date, summary, note: '', raisedBy});
  const list = [
    followUp('keep', 'offered', 'notes', 'Keep me'),
    followUp('dup', 'merged', 'notes', 'Merge me', 'p1'),
    followUp('open-one', 'open', 'new capability', 'Open one', 'p1', '2026-12-16', 'owner'),
  ];
  assert.equal(countsLine(list), '1 offered, 1 open, 0 taken, 0 dropped, 0 done, 1 merged');
  assert.deepEqual(listedFollowUps(list, {}).map(f => f.id), ['keep', 'open-one'], 'merged is hidden unless asked for');
  assert.deepEqual(listedFollowUps(list, {status: 'merged'}).map(f => f.id), ['dup']);
  assert.deepEqual(listedFollowUps(list, {for: 'notes'}).map(f => f.id), ['keep']);
  assert.deepEqual(listedFollowUps(list, {plan: 'p1'}).map(f => f.id), ['open-one']);
  assert.deepEqual(listedFollowUps(list, {status: 'taken'}), []);
  assert.equal(followUpListLine(list[0]), '- keep · offered · for notes · seen in direct work · Keep me');
  assert.equal(followUpListLine(list[2]), '- open-one [owner] · open · for new capability · seen in p1 · Open one');
  assert.deepEqual(sortFollowUps([...list]).map(f => f.id), ['open-one', 'keep', 'dup'], 'newest by date, then id descending');
  assert.deepEqual(followUpIdsOf(['follow-ups/keep.md', 'follow-ups/Bad.md', 'follow-ups/dup.md']), ['keep', 'dup']);
  assert.equal(targetOf('new capability'), 'new capability');
  assert.equal(targetOf('new'), 'new capability');
  assert.equal(movesText(['open', 'dropped', 'done', 'merged']), 'open, dropped, done or merged');
});

test('list and show wrap the core listing over records, refuse a bad status, and print none when empty', () => inRepo(repo => {
  const a = add(ctx(repo), {for: 'notes', summary: 'Alpha one', why: 'W', seen: 'S', seenIn: 'p1', owner: 'yes'}).id;
  const b = add(ctx(repo), {for: 'notes', summary: 'Beta two', why: 'W', seen: 'S'}).id;
  const all = list(ctx(repo), {});
  assert.equal(all.output, [b, a].map(id => followUpListLine(followUpsOf(repo).find(f => f.id === id))).join('\n') + '\n');
  assert.equal(all.items.length, 2);
  assert.deepEqual(list(ctx(repo), {for: 'notes'}).items.map(i => i.id), all.items.map(i => i.id));
  assert.equal(list(ctx(repo), {for: 'new'}).output, 'none\n');
  assert.deepEqual(list(ctx(repo), {status: 'open'}).items.map(i => i.id), [a]);
  assert.equal(list(ctx(repo), {plan: 'p1'}).items.length, 1);
  assert.equal(list(ctx(repo), {status: 'taken'}).output, 'none\n');
  refused('bad-status', () => list(ctx(repo), {status: 'maybe'}), /--status is one of/);
  assert.equal(show(ctx(repo), {id: a}).output, readRecord(repo, PATH(a)));
  refused('no-such-follow-up', () => show(ctx(repo), {id: 'missing-one'}));
}));

test('list on a repository with no follow-ups says none', () => inRepo(repo => {
  assert.equal(list(ctx(repo), {}).output, 'none\n');
}));

// ---- what start planning reads
test('start planning lists open follow-ups for the touched capabilities, and the count and fetch command for the others, not the offered ones', () => inRepo(repo => {
  const mine = add(ctx(repo), {for: 'notes', summary: 'Open for notes', why: 'W', seen: 'S', owner: 'yes'}).id;
  const offeredMine = add(ctx(repo), {for: 'notes', summary: 'Still offered', why: 'W', seen: 'S'}).id;
  const other = add(ctx(repo), {for: 'other', summary: 'Open for other', why: 'W', seen: 'S', owner: 'yes'}).id;
  const forNew = add(ctx(repo), {for: 'new', summary: 'Make a capability', why: 'W', seen: 'S', owner: 'yes'}).id;
  const out = start(ctx(repo), {action: 'planning', name: 'p1', capability: 'notes'}).output, block = openBlock(out);
  assert.match(block, new RegExp(`- ${mine} \\[owner\\] · for notes · Open for notes\\n  note: none`));
  assert.doesNotMatch(block, new RegExp(`- ${other} \\[owner\\]`));
  assert.doesNotMatch(block, new RegExp(`- ${forNew} \\[owner\\]`));
  assert.doesNotMatch(block, new RegExp(offeredMine));
  assert.match(block, /\nFollow-ups: 1 offered, 3 open, 0 taken, 0 dropped, 0 done, 0 merged\n/);
  assert.match(block, /\nOther open follow-ups: 2 — list them: govkit follow-up list --status open/);
}));

// ---- completion: the follow-ups a change raised
// p1 for alpha carried to where completion is next (flow.mjs). Returns the worktree.
const reviewed = repo => toCompletion(repo);
const ready = wt => readyCompletion(wt);
const state = (repo, wt) => ({main: tipOf(repo, 'main'), change: tipOf(repo, 'change/p1'), records: tipOf(repo, 'records'),
  draft: read(join(draftsIn(wt), 'plan-ledger.completion.md'))});

test('start completion lists the follow-ups this plan raised, not another plan\'s', () => inRepo(repo => {
  const wt = reviewed(repo);
  const mine = add(ctx(wt), {for: 'notes', summary: 'Raised by p1', why: 'W', seen: 'S'}).id;
  const other = add(ctx(repo), {for: 'notes', summary: 'Raised elsewhere', why: 'W', seen: 'S', seenIn: 'p9'}).id;
  const out = ready(wt);
  const block = out.slice(out.indexOf('## Follow-ups this change raised'), out.indexOf('## What a yes sets going'));
  assert.match(block, new RegExp(`- ${mine} · offered · for notes · Raised by p1`));
  assert.doesNotMatch(block, new RegExp(other));
  assert.match(block, /\nFollow-ups this change raised: 1 offered, 0 open, 0 taken, 0 dropped, 0 done, 0 merged\n/);
}));

test('accepted refuses while a follow-up this change raised is offered, and nothing moves', () => inRepo(repo => {
  const wt = reviewed(repo); ready(wt);
  const id = add(ctx(wt), {for: 'notes', summary: 'Blocks the merge', why: 'W', seen: 'S'}).id;
  const before = state(repo, wt);
  refused('follow-ups-offered', () => accept(wt), new RegExp(`${id}[\\s\\S]*govkit follow-up set <id> open --owner[\\s\\S]*govkit follow-up set <id> dropped --owner`));
  assert.deepEqual(state(repo, wt), before);
}));

test('after set open with an owner, accepted goes through; the follow-up can then be taken by a wanted item', () => inRepo(repo => {
  const wt = reviewed(repo); ready(wt);
  const id = add(ctx(wt), {for: 'notes', summary: 'Taken up first', why: 'W', seen: 'S'}).id;
  refused('follow-ups-offered', () => accept(wt));
  set(ctx(wt), {id, status: 'open', owner: 'yes, take it up'});
  const out = accept(wt).output;
  assert.match(out, /^merged: [0-9a-f]+ into main/);
  set(ctx(repo), {id, status: 'taken', item: 'beta'});
  assert.equal(val(checkEntry(repo, id), 'note'), 'taken: beta');
}));

test('the finishing call (the merge already made) does not ask for the offered follow-ups again', () => inRepo(repo => {
  const wt = reviewed(repo); ready(wt);
  assert.throws(() => accept(wt, 'p1', {afterAdvance: () => { throw new Error('cut'); }}), /cut/);
  add(ctx(repo), {for: 'notes', summary: 'Raised after the merge', why: 'W', seen: 'S', seenIn: 'p1'});
  const again = finish(repo).output;
  assert.match(again, /by an earlier call/);
}));

// ---- `add --kit`: a follow-up for the kit, filed from a project. A scratch kit (a copy of govkit/, with its records branch) and a scratch project installed from it, both
// under a scratch ~/Dev (HOME); the stub Paseo lists no projects. Nothing outside the scratch folders is read or written.
import {cpSync, mkdirSync, readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';

const kitCli = repo => join(repo, 'govkit', 'bin', 'govkit.mjs');
function withKitAndProject(fn, {kit = true} = {}) {
  const home = tmp('govkit-home-'), dev = join(home, 'Dev'), stubDir = tmp('govkit-paseo-'), stub = join(stubDir, 'paseo');
  writeFileSync(stub, '#!/bin/sh\necho "[]"\n', {mode: 0o755});
  const env = {...process.env, HOME: home, GOVKIT_PASEO_CLI: stub, GIT_AUTHOR_NAME: 'T', GIT_AUTHOR_EMAIL: 't@example.com', GIT_COMMITTER_NAME: 'T', GIT_COMMITTER_EMAIL: 't@example.com', GOVKIT_SESSION: 's1'};
  const mkRepo = d => { mkdirSync(d, {recursive: true}); git(d, 'init', '-q', '-b', 'main'); git(d, 'config', 'user.name', 'T'); git(d, 'config', 'user.email', 't@example.com'); return d; };
  const proj = mkRepo(join(dev, 'myproject')); writeFileSync(join(proj, 'README.md'), 'x\n'); git(proj, 'add', '-A'); git(proj, 'commit', '-q', '-m', 'first');
  const theKit = kit ? mkRepo(join(dev, 'thekit')) : mkRepo(tmp('govkit-kit-'));
  cpSync(kitRoot, join(theKit, 'govkit'), {recursive: true}); git(theKit, 'add', '-A'); git(theKit, 'commit', '-q', '-m', 'kit'); git(theKit, 'tag', '-a', 'govkit-v0.1.0', '-m', 'one');
  seed(theKit, {items: {alpha: {}}});
  const r = spawnSync(process.execPath, [kitCli(theKit), 'install', proj, '--version', 'govkit-v0.1.0'], {cwd: theKit, encoding: 'utf8', env}); assert.equal(r.status, 0, r.stderr);
  git(proj, 'add', '-A'); git(proj, 'commit', '-q', '-m', 'install');
  return fn({proj, theKit, env});
}
const addKit = (cwd, env, ...extra) => spawnSync(process.execPath, [kitCli(cwd), 'follow-up', 'add', '--for', 'new', '--summary', 'The kit misses a thing', '--why', 'It bears on updates.', '--seen', 'Run abc failed.', ...extra], {cwd, encoding: 'utf8', env});

test('add --kit in a project files an offered follow-up on the kit\'s records branch, seen in direct work, naming the project, and writes nothing in the project', () => withKitAndProject(({proj, theKit, env}) => {
  const before = git(proj, 'status', '--porcelain') + git(proj, 'rev-parse', 'HEAD') + git(proj, 'branch', '--list');
  const r = addKit(proj, env, '--kit'); assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /Filed in the kit at .*thekit/);
  const [f] = followUpsOf(theKit); assert.ok(f, 'the kit holds the follow-up');
  assert.equal(f.status, 'offered'); assert.equal(f.seenIn, 'direct work'); assert.equal(f.project, 'myproject'); assert.equal(f.for, 'new capability');
  assert.equal(git(proj, 'status', '--porcelain') + git(proj, 'rev-parse', 'HEAD') + git(proj, 'branch', '--list'), before, 'nothing written in the project');
  assert.equal(followUpsOf(proj).length, 0);
}));

test('in the kit, add --project writes the project into the follow-up and sees it in direct work whatever the branch', () => withKitAndProject(({theKit, env}) => {
  git(theKit, 'checkout', '-q', '-b', 'change/some-plan');
  const r = addKit(theKit, env, '--project', 'other'); assert.equal(r.status, 0, r.stderr);
  const [f] = followUpsOf(theKit); assert.equal(f.project, 'other'); assert.equal(f.seenIn, 'direct work');
}));

test('add --kit with no kit found refuses, names where it looked, and writes nothing', () => withKitAndProject(({proj, theKit, env}) => {
  const r = addKit(proj, env, '--kit'); assert.notEqual(r.status, 0);
  assert.match(r.stderr, /no-kit/); assert.match(r.stderr, /Dev \(two levels\) and Paseo's projects/);
  assert.equal(followUpsOf(theKit).length, 0); assert.equal(git(proj, 'status', '--porcelain'), '');
}, {kit: false}));
