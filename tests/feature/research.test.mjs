// Research entries: repository tests for listing, showing, finding by number, CLI dispatch, dispatchResearch, profile selection, addResearch and splitResearch.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync, readFileSync, mkdtempSync, rmSync, writeFileSync, realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {listResearch, showResearch, addResearch, dispatchResearch} from '../../govkit/bin/lib/research.mjs';
import {Refusal} from '../../govkit/bin/lib/refusal.mjs';
import {commitRecords, researchIndex, splitResearch, readRecord, readResearch} from '../../govkit/bin/lib/store.mjs';
import {researchFile} from '../../govkit/bin/lib/paths.mjs';
import {parseLedger, SEP} from '../../govkit/bin/lib/records.mjs';
import {researchDraft, submitDraft, NOLAUNCH, newRepo} from './fixtures.mjs';
import {readStart, updateStart} from '../../govkit/bin/lib/target.mjs';
import {start} from '../../govkit/bin/lib/milestones.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {inRepo as inHandRepo, ctx as handCtx, begin, drafts, handJson, fakeResearch, question, reviewed, packetOf, writeResult, cleanup as handCleanup} from './hand-shared.mjs';
import {handWait} from '../../govkit/bin/lib/hand-takein.mjs';
import {hv} from '../../govkit/bin/lib/target-core.mjs';

const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']});
const KIT = fileURLToPath(new URL('../../govkit/bin/govkit.mjs', import.meta.url));
const made = [];
after(() => { handCleanup(); for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); made.push(d); return d; };
const refused = (fn, code = 'no-such-research') => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (retry-safe):`) && e.exit === 1, `expected ${code}`);

function inRepo(fn) {
  const repo = tmp('kit-research-test-');
  newRepo(repo);
  writeFileSync(join(repo, 'README.md'), 'hello\n');
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'first');
  return fn(repo);
}

const entry = (n, kind, date, summary, concerns) => `entry: ${n}\nkind: ${kind}\nrecord: research\naction: planning\nroute: pending\ndate: ${date}\nsession: s1\nauthority: none needed\nbase: abc1234\nsummary: ${summary}\nconcerns: ${concerns}\n\n## Answer\nAnswer for entry ${n}.\n`;
const ENTRIES = [[1, 'report', '2026-01-02', 'Notes survive', 'notes, review'], [2, 'note', '2026-01-03', 'Other extension', 'notes-extra'], [3, 'report', '2026-01-04', 'Plan research', 'kit-text; starts-show-only-what-is-needed']];
const put = (repo, entries = ENTRIES) => commitRecords({repo, files: entries.map(e => ({path: researchFile(e[0], e[3]), content: `# Research${SEP}${entry(...e)}`})), message: 'research'});
const note = (summary, extra = '') => `entry: ?\nkind: note\nrecord: research\naction: planning\nroute: pending\ndate: 2026-01-05\nsession: s1\nauthority: none needed\nbase: abc1234\nsummary: ${summary}\nconcerns: x\n${extra}\n## Question\nQ?\n\n## What was read\nFiles.\n\n## Answer\nA.\n`;
const addCtx = repo => ({repo, kitRoot: join(dirname(KIT), '..'), env: {}});
const draftFile = (repo, name, body) => { const f = join(repo, name); writeFileSync(f, body); return f; };

test('listResearch, showResearch and researchIndex find entries by capability token or file number and ignore stray files', () => inRepo(repo => {
  refused(() => showResearch(repo, ['1']));
  assert.equal(listResearch(repo).output, 'none\n');
  put(repo);
  assert.equal(listResearch(repo).output, '#1  report  2026-01-02  Notes survive\n#2  note  2026-01-03  Other extension\n#3  report  2026-01-04  Plan research\n');
  assert.equal(listResearch(repo, {for: 'notes'}).output, '#1  report  2026-01-02  Notes survive\n');
  assert.equal(listResearch(repo, {for: 'missing'}).output, 'none\n');
  assert.match(showResearch(repo, ['1']).output, /^entry: 1\n[\s\S]*## Answer\nAnswer for entry 1\.\n+$/);
  assert.match(showResearch(repo, ['001', '3']).output, /entry: 1[\s\S]*\n---\n\nentry: 3[\s\S]*Answer for entry 3\.\n/);
  refused(() => showResearch(repo, ['1', '9']));
  refused(() => showResearch(repo, ['abc']));
  refused(() => showResearch(repo, []));
  refused(() => showResearch(repo, ['-1']));
  commitRecords({repo, files: [{path: 'research/readme.md', content: 'not an entry\n'}], message: 'stray'});
  assert.deepEqual(researchIndex(repo).map(x => [x.n, x.path]), [[1, 'research/1-notes-survive.md'], [2, 'research/2-other-extension.md'], [3, 'research/3-plan-research.md']]);
  assert.deepEqual(readResearch(repo, [2, 99]).map(x => x.n), [2]);
}));

test('CLI research dispatches list, show, add, help and enforces options and planner ownership', () => inHandRepo(repo => {
  put(repo);
  const cli = (args, env = NOLAUNCH) => spawnSync(process.execPath, [KIT, ...args], {cwd: repo, encoding: 'utf8', env});
  assert.equal(cli(['research', 'list', '--for', 'notes']).stdout, '#1  report  2026-01-02  Notes survive\n');
  assert.match(cli(['research', 'show', '1', '3']).stdout, /entry: 1[\s\S]*\n---\n\nentry: 3\n/);
  assert.equal(cli(['research', 'add', draftFile(repo, 'in.md', `# Research${SEP}${note('From the CLI')}`), '--concerns', 'records']).stdout, '#4\n');
  const bad = cli(['research', 'list', 'extra']);
  assert.equal(bad.status, 2);
  assert.match(bad.stderr, /usage: govkit research/);
  const badTimeout = cli(['research', 'p1', 'What?', '--timeout', '10']);
  assert.equal(badTimeout.status, 2);
  assert.match(badTimeout.stderr, /--timeout goes with --wait/);
  assert.match(cli(['research', 'p1', 'What?', '--where', 'govkit/']).stderr, /^not-started \(retry-safe\):/);
  begin(repo);
  const {l} = fakeResearch(repo);
  mkdirSync(join(repo, '.govkit', 'hand', 'planning-20261204120000'), {recursive: true});
  writeFileSync(join(repo, '.govkit', 'hand', 'planning-20261204120000', 'hand.json'), JSON.stringify({id: 'planning-20261204120000', unit: 'planning', target: 'plan p1', plan: 'p1', state: 'handed-on', handedBy: 'other-session', ref: 'planner-1', title: 'planning · p1', folder: repo}));
  const held = cli(['research', 'p1', 'What?'], {...NOLAUNCH, GOVKIT_LAUNCHER: 'paseo', GOVKIT_PASEO_CLI: l.cli, PATH: `${dirname(l.cli)}:${process.env.PATH}`, PASEO_AGENT_ID: 'other-session'});
  assert.equal(held.status, 1, held.stderr);
  assert.match(held.stderr, /^planner-holds \(stop\):/);
  assert.match(cli(['help', 'research']).stdout, /govkit research <name> "<question>"/);
}));

test('dispatchResearch initializes, appends, preserves receipts and prints a retry command on launch failure without duplicating entries', () => inHandRepo(repo => {
  begin(repo);
  const dir = drafts(repo);
  updateStart(dir, cur => ({...cur, receipts: {...(cur.receipts ?? {}), 'governance-ledger.approval.md': {kind: 'approval', complete: true, sha1: 'keep-me'}}}));
  const {l} = fakeResearch(repo);
  const x = handCtx(repo, {launcher: l, env: {}});
  const r1 = dispatchResearch(x, {name: 'p1', question: 'Which modules own routing?', where: 'govkit/bin/lib/', concerns: 'routing', budget: 'read routing files and stop'});
  assert.equal(r1.pos, 1);
  assert.deepEqual(handJson(repo, r1.id).numbers, [1]);
  assert.equal(readStart(dir).receipts['governance-ledger.approval.md']?.sha1, 'keep-me');
  assert.deepEqual(stReceipts(dir, 'research.question.md'), {kind: 'question', complete: true});
  writeFileSync(join(repo, '.govkit', 'hand', r1.id, 'hand.json'), JSON.stringify({...handJson(repo, r1.id), state: 'returned'}));
  const r2 = dispatchResearch(x, {name: 'p1', question: 'Second question?', where: 'b.mjs'});
  assert.equal(r2.pos, 2);
  assert.deepEqual(handJson(repo, r2.id).numbers, [2]);
  assert.match(parseLedger(readFileSync(join(dir, 'research.question.md'), 'utf8')).entries[1].raw, /^concerns: research$/m);
  const failX = handCtx(repo, {launcher: fakeResearch(repo, {run: {code: 1, err: 'launcher boom'}}).l, env: {}});
  assert.throws(
    () => dispatchResearch(failX, {name: 'p1', question: 'Will launch fail?', where: 'govkit/'}),
    e => e instanceof Refusal && e.message.includes('question 3 recorded in research.question.md; retry with: govkit hand p1 --unit research --questions 3'),
  );
  assert.equal(parseLedger(readFileSync(join(dir, 'research.question.md'), 'utf8')).entries.length, 3);
}));
const stReceipts = (dir, key) => readStart(dir).receipts[key];

test('research --profile strong-executor writes Profile only to handed questions, and launches on strong-executor', () => inHandRepo(repo => {
  begin(repo);
  const {l, calls} = fakeResearch(repo);
  const x = handCtx(repo, {launcher: l, env: {}});
  const r = dispatchResearch(x, {name: 'p1', question: 'Why does routing fail?', where: 'govkit/bin/lib/', profile: 'strong-executor', why: 'cross-module trace'});
  assert.equal(handJson(repo, r.id).profile, 'strong-executor');
  assert.equal(handJson(repo, r.id).model, 'claude-bridge/claude-sonnet-5-5');
  assert.ok(calls().some(argv => argv[0] === 'run' && argv.some(a => String(a).includes('claude-bridge/claude-sonnet-5-5'))));
  const qPath = researchDraft(repo, 'question', 'p1');
  writeFileSync(qPath, `${question(1, 'First question?')}${SEP}${question(2, 'Second question?')}`);
  assert.equal(submitDraft(qPath).complete, true);
  writeFileSync(join(repo, '.govkit', 'hand', r.id, 'hand.json'), JSON.stringify({...handJson(repo, r.id), state: 'returned'}));
  const r2 = hand(x, {name: 'p1', unit: 'research', questions: '1', profile: 'strong-executor', why: 'multi-file synthesis'});
  const ledger = parseLedger(readFileSync(qPath, 'utf8'));
  assert.match(/## Handed to\n([\s\S]*?)(?=\n## |$)/.exec(ledger.entries[0].raw)?.[1] ?? '', /^Profile: strong-executor: multi-file synthesis$/m);
  assert.doesNotMatch(/## Handed to\n([\s\S]*?)(?=\n## |$)/.exec(ledger.entries[1].raw)?.[1] ?? '', /^Profile:/m);
  assert.match(packetOf(repo, r2.id), /Profile: strong-executor: multi-file synthesis/);
}));

test('hand refuses --profile on a non-research unit with no-profile-here', () => inHandRepo(repo => {
  const wt = reviewed(repo);
  const {l} = fakeResearch(wt);
  const x = handCtx(wt, {launcher: l, env: {}});
  start(x, {action: 'execute', name: 'p1'});
  refused(() => hand(x, {name: 'p1', unit: 'tasks', tasks: '1', profile: 'strong-executor', why: 'wrong unit'}), 'no-profile-here');
}));

test("a change's returned research is committed on the records branch, numbered, so its plan can cite the report", () => inHandRepo(repo => {
  begin(repo);
  const {l} = fakeResearch(repo);
  const x = handCtx(repo, {launcher: l, env: {}});
  const r = dispatchResearch(x, {name: 'p1', question: 'Which modules own routing?', where: 'govkit/bin/lib/', concerns: 'routing', budget: 'read and stop'});
  assert.match(packetOf(repo, r.id), /^concerns: routing$/m, "the report's template carries the question's concerns");
  writeResult(repo, r.id, {outcome: 'answered', summary: 'Routing is owned by action.mjs.'});
  const w = handWait(x, {id: r.id});
  assert.match(w.output, /^committed: #1, #2 /m);
  const entries = readResearch(repo, [1, 2]).map(x => parseLedger(x.text).entries[0]);
  assert.deepEqual(entries.map(e => [e.number, hv(e, 'kind')]), [[1, 'question'], [2, 'report']]);
  assert.equal(hv(entries[1], 'answers'), '1');
  assert.equal(hv(entries[0], 'concerns'), 'routing');
}));

test('research add files notes and reports, keeps concerns fallback, and commits nothing when one entry is invalid', () => inRepo(repo => {
  const plain = draftFile(repo, 'plain.md', `# Research${SEP}${note('Tagged').replace('concerns: x', 'concerns: records, intake')}${SEP}${note('Untagged').replace('concerns: x', 'concerns:')}`);
  assert.equal(addResearch(addCtx(repo), {file: plain}).output, '#1\n#2\n');
  assert.match(showResearch(repo, ['1']).output, /^concerns: records, intake$/m);
  assert.match(showResearch(repo, ['2']).output, /^concerns: research$/m);
  const report = entry(9, 'report', '2026-01-05', 'Own answers', 'x').replace('base: abc1234\n', 'base: abc1234\nanswers: 2\noutcome: answered\n').replace('## Answer\nAnswer for entry 9.\n', '## Answer\nA.\n\n## Repository surfaces\nnone\n\n## External sources\nnone\n\n## What this changes\nnothing\n\n## Not checked\nnothing\n\n## Supersedes\nnone\n');
  const file = draftFile(repo, 'in.md', `# Research${SEP}${note('A plain note')}${SEP}${report}`);
  assert.equal(addResearch(addCtx(repo), {file, concerns: 'records, notes'}).output, '#3\n#4\n');
  assert.match(showResearch(repo, ['3']).output, /concerns: records, notes/);
  assert.match(showResearch(repo, ['4']).output, /^answers: 2$/m);
  const before = researchIndex(repo).length;
  const shape = /```markdown\nentry: 1\nkind: note\nrecord: research\n[\s\S]*## Question[\s\S]*## What was read[\s\S]*## Answer[\s\S]*```\n\s*Nothing was committed\./;
  const bad = draftFile(repo, 'bad.md', `# Research${SEP}${note('Fine')}${SEP}${note('Wrong kind').replace('kind: note', 'kind: question')}`);
  assert.throws(() => addResearch(addCtx(repo), {file: bad}), e => e instanceof Refusal && /draft-invalid/.test(e.message) && shape.test(e.message));
  const plainFile = draftFile(repo, 'plain-text.md', 'Just a paragraph with no entry header.\n');
  assert.throws(() => addResearch(addCtx(repo), {file: plainFile}), e => e instanceof Refusal && /draft-invalid/.test(e.message) && shape.test(e.message));
  assert.equal(researchIndex(repo).length, before, 'nothing committed');
}));

test('splitResearch writes each legacy entry as its own file, is idempotent, and refuses duplicates, unnumbered entries or existing research/', () => inRepo(repo => {
  const one = entry(...ENTRIES[0]);
  for (const other of [entry(1, 'note', '2026-01-09', 'Same number, other summary', 'x'), note('No number')]) {
    commitRecords({repo, files: [{path: 'research.md', content: `# Research${SEP}${one}${SEP}${other}`}], message: 'legacy bad'});
    assert.throws(() => splitResearch(repo), e => e instanceof Refusal && /research-split-refused/.test(e.message));
    assert.ok(readRecord(repo, 'research.md')); assert.deepEqual(researchIndex(repo), []);
  }
  const legacy = `# Research${SEP}${ENTRIES.map(e => entry(...e)).join(SEP)}${SEP}${entry(7, 'note', '2026-01-09', '!!!', 'x')}`;
  commitRecords({repo, files: [{path: 'research.md', content: legacy}], message: 'legacy'});
  assert.deepEqual(splitResearch(repo), {count: 4});
  assert.equal(readRecord(repo, 'research.md'), null);
  assert.deepEqual(researchIndex(repo).map(x => x.n), [1, 2, 3, 7]);
  assert.ok(researchIndex(repo).some(x => x.path === 'research/7-entry.md'), 'a summary without letters is named entry');
  assert.equal(showResearch(repo, ['2']).output.trimEnd(), entry(...ENTRIES[1]).trimEnd());
  assert.deepEqual(splitResearch(repo), {count: 0});
  commitRecords({repo, files: [{path: 'research.md', content: `# Research${SEP}${entry(...ENTRIES[0])}`}], message: 'legacy again'});
  assert.throws(() => splitResearch(repo), e => e instanceof Refusal && /research-split-refused/.test(e.message));
  assert.ok(readRecord(repo, 'research.md'));
}));
