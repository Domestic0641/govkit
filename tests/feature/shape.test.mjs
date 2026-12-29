// V3: in a real repository, when a cleanup is asked for its target shape. V6: the route of a delivery review that answers for it.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, existsSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {advance, start} from '../../govkit/bin/lib/milestones.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {handWait} from '../../govkit/bin/lib/hand-takein.mjs';
import {settle} from '../../govkit/bin/lib/finding.mjs';
import {initiateCheck, deliverCheck} from '../../govkit/bin/lib/deliver.mjs';
import {readRun} from '../../govkit/bin/lib/verification-run.mjs';
import {reviewedPlan} from '../../govkit/bin/lib/plan-state.mjs';
import {lengthAt} from '../../govkit/bin/lib/change-report.mjs';
import {parsePlan, planShown} from '../../govkit/bin/lib/plan.mjs';
import {targetOf} from '../../govkit/bin/lib/target.mjs';
import {RULES, parseShape, shapeShown} from '../../govkit/bin/lib/shape-core.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {reviewForm} from '../../govkit/bin/lib/shape.mjs';
import {inRepo, ctx, seed, PLAN, INTENT, intentLedger, git, fill, refused} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute, draftsIn, seededExecuted} from './flow.mjs';
import {fake, fillText, ctx as handCtx, cleanup} from './hand-shared.mjs';

const BARE = INTENT().replace('Kind: fix', 'Kind: simplify');
const NO_TESTS = '## Tests\n- none: no tests cover this fixture';
const SHAPED = BARE.replace('## Capability deltas', `${NO_TESTS}\n\n## Target shape\n- \`search.mjs\` · I/O · searches the notes\n\n## Capability deltas`);
const queue = (repo, name, text) => commitRecords({repo, files: [{path: `plans/${name}/change.md`, content: text}, {path: `plans/${name}/ledger.md`, content: intentLedger(name, text, undefined, git(repo, 'rev-parse', '--short', 'HEAD').trim())}], message: `intent approved: ${name}`});
const open = (repo, name, text) => {
  queue(repo, name, text);
  start(ctx(repo), {action: 'planning', name});
  return advance(ctx(repo), name);
};

test('V3: a queued cleanup with the owner\'s yes is refused without a shape and opens with one', () => inRepo(repo => {
  seed(repo);
  assert.throws(() => open(repo, 'bare', BARE), /needs `## Target shape`[\s\S]*put this under "## Target shape" in # Intent/);
  assert.throws(() => git(repo, 'rev-parse', '--verify', '-q', 'change/bare'));
  assert.equal(open(repo, 'shaped', SHAPED).transition, 'intent approved');
}));

test('V3: an open cleanup with no shape goes on while its Intent is not edited', () => inRepo(repo => {
  seed(repo);
  const wt = open(repo, 'old', SHAPED).worktree, file = join(wt, 'plans', 'old', 'change.md');
  // As a change opened before this rule stands: no shape, and an approval that binds that text.
  writeFileSync(file, BARE);
  writeFileSync(join(wt, 'plans', 'old', 'ledger.md'), intentLedger('old', BARE, undefined, git(repo, 'rev-parse', '--short', 'HEAD').trim()));
  git(wt, 'commit', '-q', '-a', '--amend', '--no-edit');
  writeFileSync(file, `${BARE.trimEnd()}\n\n${PLAN().slice(PLAN().indexOf('# Plan'))}`);
  const said = () => { try { return advance(ctx(wt), 'old', {check: true}).output; } catch (e) { return e.message; } };
  assert.doesNotMatch(said(), /Target shape/);
  writeFileSync(file, readFileSync(file, 'utf8').replace('It works.', 'It works, edited.'));
  assert.match(said(), /needs `## Target shape`/);
}));

after(cleanup);

const answers = (over = '') => RULES.map((rule, i) => `- ${i ? '' : over}\`search.txt\` · ${rule}: ${i || !over ? 'met' : 'not met'} · \`search.txt:1\` · the only line`);
// Hands a delivery review, has its worker return the form with `lines` as its answers, and takes it in.
function returned(wt, lines) {
  const {l} = fake(), c = handCtx(wt, {launcher: l});
  start(c, {action: 'delivery-review', name: 'p1'});
  initiateCheck(wt, targetOf('p1'), {stored: true});
  const id = hand(c, {name: 'p1', unit: 'delivery-review'}).id, dir = join(wt, '.govkit', 'hand', id);
  const form = /## Result to fill[\s\S]*?\n(`{3,})[a-z]*\n([\s\S]*?)\n\1/.exec(readFileSync(join(dir, 'packet.md'), 'utf8'))[2];
  assert.equal(/^## Shape$/m.test(form), lines !== null, 'the form asks for the shape only where one was agreed');
  const part = (text, head, body) => text.replace(new RegExp(`(^## ${head}\\n)[\\s\\S]*?(?=\\n## |(?![\\s\\S]))`, 'm'), (_, h) => `${h}${body}\n`);
  const kept = head => (new RegExp(`^## ${head}\\n([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm').exec(form)?.[1] ?? '').split('\n').filter(x => !x.startsWith('>')).join('\n').trim();
  let text = fillText(form, {summary: 'reviewed'});
  for (const head of ['Proofs run', 'Mechanical check']) text = part(text, head, kept(head) || 'passed');
  text = text.replace(/## Findings\nFilled in\./, '## Findings\nnone');
  writeFileSync(join(dir, 'result.md'), lines ? part(text, 'Shape', lines.join('\n')) : text);
  return {out: handWait(c, {id, timeout: 1}), c};
}
const toReview = (repo, plan) => seededExecuted(repo, plan ? {plan} : {});
const shaped = () => PLAN()
  .replace('## Capability deltas', '## Target shape\n- `search.txt` · I/O · holds the search\n\n## Capability deltas')
  .replace('## Tasks', '## Expected lengths\n- `search.txt` · 0 → 1\n\n## Tasks');
const draftOf = wt => join(draftsIn(wt), 'plan-ledger.delivery-review.md');

test('V6: an incomplete review is not filed; a returned one cannot be changed; a "not met" is left only with the owner\'s words', () => inRepo(repo => {
  const wt = toReview(repo, shaped()), draft = draftOf(wt);
  const short = returned(wt, answers().slice(1)).out;
  assert.equal(short.state, 'failed');
  assert.match(short.output, /`search\.txt` · one owner: no answer/);
  assert.ok(!existsSync(draft) || /^summary:\s*$/m.test(readFileSync(draft, 'utf8')), 'nothing is put in the drafts');

  const {out, c} = returned(wt, answers('[open] '));
  assert.equal(out.state, 'returned', out.output);
  const taken = readFileSync(draft, 'utf8');
  for (const [from, to] of [['deep modules: met', 'deep modules: not met'], ['`search.txt:1` · the only line\n- `search.txt` · pure', '`search.txt:1` · another\n- `search.txt` · pure'], [/^base: .*$/m, 'base: HEAD~1']]) {
    writeFileSync(draft, taken.replace(from, to));
    assert.notEqual(readFileSync(draft, 'utf8'), taken);
    refused('review-tampered', () => advance(c, 'p1', {check: true}));
  }
  writeFileSync(draft, taken);
  assert.match(advance(c, 'p1', {check: true}).output, /Ready to record delivery-review \(findings\)/);
  assert.match(advance(c, 'p1').output, /Recorded delivery-review \(findings\)/);

  const ledger = () => readFileSync(join(wt, 'plans', 'p1', 'ledger.md'), 'utf8');
  const ref = `${ledger().match(/^entry: \d+$/gm).length}.1`, how = {name: 'p1', refs: [ref], status: 'accepted', touches: 'delivery', why: 'small'};
  refused('needs-owner', () => settle(ctx(wt), how), 'owner-action');
  for (const owner of [' ', 'a\nb', '<yes>']) refused('needs-owner', () => settle(ctx(wt), {...how, owner}), 'owner-action');
  settle(ctx(wt), {...how, owner: 'yes, leave it'});
  assert.match(ledger(), /- \[accepted\] `search\.txt` · one owner: not met .*· owner: "yes, leave it"/);
  const ask = advance(ctx(wt), 'p1', {check: true}).output;
  assert.match(ask, /- `search\.txt`: 3 of 4 rules met/);
  assert.match(ask, /not met: one owner .*left with the owner's yes: "yes, leave it"/);
}));

test('V6: a draft with no reviewer behind it is refused where a shape was agreed', () => inRepo(repo => {
  const wt = toReview(repo, shaped()), draft = draftOf(wt), c = ctx(wt);
  start(c, {action: 'delivery-review', name: 'p1'});
  fill(draft, {extra: {summary: 'mine'}});
  initiateCheck(wt, targetOf('p1'), {stored: true});
  writeFileSync(draft, readFileSync(draft, 'utf8').replace('## Shape\nFilled in.', `## Shape\n${answers().join('\n')}`));
  refused('review-tampered', () => advance(c, 'p1', {check: true}));
}));

test('V6: the review of a change with no shape is asked for no section', () => inRepo(repo => {
  const wt = toReview(repo);
  const {out} = returned(wt, null);
  assert.equal(out.state, 'returned', out.output);
}));

test('V8: a returned review with a joined shape line is accepted once with the owner\'s words and shown once', () => inRepo(repo => {
  seed(repo);
  writeFileSync(join(repo, 'other.txt'), 'other\n');
  git(repo, 'add', 'other.txt');
  git(repo, 'commit', '-q', '-m', 'seed other');
  const two = PLAN()
    .replace('## Capability deltas', '## Target shape\n- `search.txt` · I/O · holds the search\n- `other.txt` · I/O · holds other\n\n## Capability deltas')
    .replace('## Tasks', '## Expected lengths\n- `search.txt` · 0 → 1\n- `other.txt` · 1 → 1\n\n## Tasks');
  const wt = openAndPlan(repo, {plan: two});
  passPlanReview(wt);
  execute(wt);
  const lines = [
    `- [open] \`search.txt\`, \`other.txt\` · ${RULES[0]}; ${RULES[2]}: not met · \`search.txt:1\` · shared fault`,
    ...['search.txt', 'other.txt'].flatMap(p => [RULES[1], RULES[3]].map(r => `- \`${p}\` · ${r}: met · \`${p}:1\` · ok`)),
  ];
  const {out, c} = returned(wt, lines);
  assert.equal(out.state, 'returned', out.output);
  assert.match(advance(c, 'p1').output, /Recorded delivery-review \(findings\)/);
  const ledger = () => readFileSync(join(wt, 'plans', 'p1', 'ledger.md'), 'utf8');
  const ref = `${ledger().match(/^entry: \d+$/gm).length}.1`;
  settle(ctx(wt), {name: 'p1', refs: [ref], status: 'accepted', touches: 'delivery', why: 'small', owner: 'yes, leave both'});
  const ask = advance(ctx(wt), 'p1', {check: true}).output;
  assert.equal((ask.match(/shared fault/g) ?? []).length, 1);
  assert.match(ask, /- `search\.txt`: 2 of 4 rules met/);
  assert.match(ask, /not met: one owner; deep modules · `search\.txt:1` · shared fault · left with the owner's yes: "yes, leave both"/);
  assert.match(ask, /- `other\.txt`: 2 of 4 rules met/);
  assert.match(ask, /not met: one owner; deep modules · see `search\.txt`/);
}));

const PURE_PLAN = (modulePath = 'search.txt', checkFile = 'tools/purity.mjs') => PLAN()
  .replace('## Capability deltas', `## Target shape\n- \`${modulePath}\` · pure · holds the search\n\n## Capability deltas`)
  .replace('## Tasks', `## Purity rules\n- \`${modulePath}\` · \`${checkFile}\` · no fs import\n\n## Expected lengths\n- \`${modulePath}\` · 0 → 1\n\n## Tasks`)
  .replace('Write: `search.txt`', `Write: \`search.txt\`, \`${checkFile}\``);

function setCheckScript(wt, scriptLines, checkFile = 'tools/purity.mjs') {
  mkdirSync(join(wt, 'tools'), {recursive: true});
  writeFileSync(join(wt, 'tools', 'output.txt'), scriptLines.join('\n') + '\n');
  if (checkFile) writeFileSync(join(wt, checkFile), '// purity check\n');
  git(wt, 'add', '-A');
  git(wt, 'commit', '-q', '-m', 'update check');
}

function handPure(wt, {extraLines = [], pureLine = null, findings = null, mechOverride = null, mutateForm = null, limit = undefined} = {}) {
  const {l} = fake(), c = handCtx(wt, {launcher: l});
  start(c, {action: 'delivery-review', name: 'p1'});
  const checked = initiateCheck(wt, targetOf('p1'), {stored: true, limit});
  const id = hand(c, {name: 'p1', unit: 'delivery-review'}).id, dir = join(wt, '.govkit', 'hand', id);
  const form = /## Result to fill[\s\S]*?\n(`{3,})[a-z]*\n([\s\S]*?)\n\1/.exec(readFileSync(join(dir, 'packet.md'), 'utf8'))[2];
  const part = (text, head, body) => text.replace(new RegExp(`(^## ${head}\\n)[\\s\\S]*?(?=\\n## |(?![\\s\\S]))`, 'm'), (_, h) => `${h}${body}\n`);
  const kept = head => (new RegExp(`^## ${head}\\n([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm').exec(form)?.[1] ?? '').split('\n').filter(x => !x.startsWith('>')).join('\n').trim();
  let text = fillText(form, {summary: 'reviewed'});
  text = part(text, 'Proofs run', kept('Proofs run') || 'passed');
  text = part(text, 'Mechanical check', mechOverride ?? (kept('Mechanical check') || 'passed'));
  const shapeBody = [
    pureLine ?? (/^Pure list:.*$/m.exec(form)?.[0] ?? ''),
    ...extraLines,
    ...RULES.map(rule => `- \`search.txt\` · ${rule}: met · \`search.txt:1\` · the only line`),
  ].filter(Boolean).join('\n');
  text = part(text, 'Shape', mutateForm ? mutateForm(shapeBody, form) : shapeBody);
  const keptFindings = kept('Findings');
  text = part(text, 'Findings', findings ?? (keptFindings && keptFindings !== 'none' ? keptFindings : 'none'));
  writeFileSync(join(dir, 'result.md'), text);
  return {out: handWait(c, {id, timeout: 1}), c, form, checked};
}

test('V4: delivery review reconciles pure list, handles overflow, extras, source mismatch, missing check file, tampering, and acceptance display', () => inRepo(repo => {
  seed(repo);
  mkdirSync(join(repo, 'tools'), {recursive: true});
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["node", "tools/check.mjs"]\n  timeout: 60\n');
  writeFileSync(join(repo, 'tools', 'check.mjs'), "import {readFileSync} from 'node:fs'; process.stdout.write(readFileSync('tools/output.txt', 'utf8'));\n");
  writeFileSync(join(repo, 'tools', 'output.txt'), 'ok\n');
  writeFileSync(join(repo, 'tools', 'purity.mjs'), '// purity check\n');
  git(repo, 'add', '-A');
  git(repo, 'commit', '-q', '-m', 'seed check');
  const wt = openAndPlan(repo, {plan: PURE_PLAN()});
  passPlanReview(wt);
  execute(wt);

  // 1) Set check with extra pure module for swapped-check & tampering cases below
  setCheckScript(wt, ['review: pure modules (tools/purity.mjs): search, extra.mod']);

  // 2) Substituted first return rewriting Mechanical check and Pure list is refused against stored deliver-check output
  const sub = handPure(wt, {
    pureLine: 'Pure list: tools/purity.mjs: search',
    mechOverride: 'For review: pure modules (tools/purity.mjs): search',
  });
  assert.equal(sub.out.state, 'failed');
  assert.match(sub.out.output, /Pure list: must match the stored delivery check/);

  // 3) Valid pass with filled Extra pure disposition succeeds, later draft edit of Pure list or Extra pure is refused as review-tampered
  const good = handPure(wt, {extraLines: ['- Extra pure: `extra.mod` · pure helper']});
  assert.equal(good.out.state, 'returned', good.out.output);
  const draft = draftOf(wt), taken = readFileSync(draft, 'utf8');
  writeFileSync(draft, taken.replace('Pure list: tools/purity.mjs: search, extra.mod', 'Pure list: tools/purity.mjs: search'));
  refused('review-tampered', () => advance(good.c, 'p1', {check: true}));
  writeFileSync(draft, taken.replace('- Extra pure: `extra.mod` · pure helper', '- Extra pure: `extra.mod` · rewritten'));
  refused('review-tampered', () => advance(good.c, 'p1', {check: true}));
  writeFileSync(draft, taken);
  assert.match(advance(good.c, 'p1').output, /Recorded delivery-review \(passed\)/);
  assert.match(advance(ctx(wt), 'p1', {check: true}).output, /- Pure list: tools\/purity\.mjs: search, extra\.mod/);

  // 4) Source with trailing section label (e.g. Python [tool.structure].pure) matches its check file cleanly, also when the check ran with another time limit
  setCheckScript(wt, ['review: pure modules (tools/purity.mjs [tool.structure].pure): search']);
  const labeled = handPure(wt, {limit: 60});
  assert.match(labeled.form, /^Pure list: tools\/purity\.mjs \[tool\.structure\]\.pure: search$/m);
  assert.doesNotMatch(labeled.form, /source mismatches/);
  assert.equal(labeled.out.state, 'returned', labeled.out.output);

  // 6) Source mismatch pre-fills [open] finding and routes cleanly as findings
  setCheckScript(wt, ['review: pure modules (other.mjs): search']);
  const mis = handPure(wt);
  assert.match(mis.form, /^- \[open\] agreed: reported pure-list source mismatches .* · in use: a pure module could read files or the network and the check would not see it · instead:/m);
  assert.equal(mis.out.state, 'returned', mis.out.output);
  assert.match(advance(mis.c, 'p1', {check: true}).output, /Ready to record delivery-review \(findings\)/);

  // 7) The form is filled from the reviewed tree: a module the check report lacks, then a check file that is gone, each give an [open] finding
  const formWith = items => reviewForm(wt, 'p1', `## Mechanical check\n    For review: pure modules (tools/purity.mjs): ${items}\n\n## Findings\n\n## Shape\n`);
  const gap = 'in use: a pure module could read files or the network and the check would not see it · instead:';
  assert.doesNotMatch(formWith('search'), /^- \[open\]/m);
  assert.ok(formWith('other.mod').includes(`## Findings\n- [open] agreed: pure module uncovered by check report (search.txt) · ${gap}`));
  git(wt, 'rm', '-q', 'tools/purity.mjs'); git(wt, 'commit', '-q', '-m', 'the check file goes');
  assert.ok(formWith('search').includes(`## Findings\n- [open] agreed: purity check file missing (tools/purity.mjs) · ${gap}`));
}));

const linesOf = n => Array.from({length: n}, (_, i) => `line ${i + 1}`).join('\n') + '\n';
function reviewAndCheck(wt, shapeAnswers = answers()) {
  const checked = initiateCheck(wt, targetOf('p1'), {stored: true});
  const {out, c} = returned(wt, shapeAnswers);
  assert.equal(out.state, 'returned', out.output);
  assert.match(advance(c, 'p1').output, /Recorded delivery-review \(passed\)/);
  return checked;
}

test('V4, V9: a missed length and a true overrun of the govkit/bin/ allowance stop acceptance until each is waived for that exact figure, and stop again on growth', () => inRepo(repo => {
  seed(repo);
  mkdirSync(join(repo, 'govkit/bin'), {recursive: true});
  writeFileSync(join(repo, 'govkit/install-manifest.txt'), 'govkit/bin/a.mjs\n');
  writeFileSync(join(repo, 'govkit/bin/a.mjs'), linesOf(10));
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'seed kit source');
  const plan = shaped()
    .replace('## Expected lengths\n- `search.txt` · 0 → 1', '## Executive summary\n- Code size: govkit/bin/ +20 lines: test allowance\n\n## Expected lengths\n- `search.txt` · 0 → 100')
    .replace('Write: `search.txt`', 'Write: `search.txt`, `govkit/bin/a.mjs`')
    .replace(/^Where:.*$/m, 'Where: a worker');
  const wt = openAndPlan(repo, {plan});
  assert.match(planShown(parsePlan(plan)), /### Expected lengths[\s\S]*`search\.txt` · 0 → 100/);
  passPlanReview(wt);
  execute(wt, 'p1', {'search.txt': linesOf(200), 'govkit/bin/a.mjs': linesOf(150)});
  const checked = reviewAndCheck(wt);
  assert.match(checked.dc.text, /- Expected lengths: `search\.txt` 0 → 100, now 200 \(miss\)/);
  assert.match(checked.dc.text, /- Code size: govkit\/bin\/ has 150 lines; growth \+140, allowance \+20 lines \(test allowance\) \(miss\)/);

  const ask = advance(ctx(wt), 'p1', {check: true}).output;
  assert.match(ask, /`search\.txt` was expected to end at about 100 lines and has 200 \(100 over\)/);
  assert.match(ask, /govkit advance p1 --waive "search\.txt at 200 lines" --owner "<their words>"/);
  assert.match(ask, /`govkit\/bin\/` was expected to end at about 30 lines and has 150 \(120 over\)/);
  assert.match(ask, /govkit advance p1 --waive "govkit\/bin\/ at 150 lines" --owner "<their words>"/);

  refused('gate-failed', () => advance(ctx(wt), 'p1', {owner: 'yes accept it'}));
  refused('bad-waiver', () => advance(ctx(wt), 'p1', {waive: 'search.txt at 150 lines', owner: 'yes accept it'}));
  refused('bad-waiver', () => advance(ctx(wt), 'p1', {waive: 'govkit/bin/ at 120 lines', owner: 'yes accept it'}));
  assert.match(advance(ctx(wt), 'p1', {waive: 'search.txt at 200 lines', owner: 'accept 200 lines'}).output, /Waived "search\.txt at 200 lines"/);
  refused('gate-failed', () => advance(ctx(wt), 'p1', {owner: 'yes accept it'}));   // the overrun alone still stops
  assert.match(advance(ctx(wt), 'p1', {waive: 'govkit/bin/ at 150 lines', owner: 'accept 150 lines'}).output, /Waived "govkit\/bin\/ at 150 lines"/);

  // Growth after the waivers stops acceptance again, for each of the two.
  writeFileSync(join(wt, 'search.txt'), linesOf(260)); writeFileSync(join(wt, 'govkit/bin/a.mjs'), linesOf(200));
  git(wt, 'commit', '-q', '-am', 'grew both');
  const {out, c} = returned(wt, answers());
  assert.equal(out.state, 'returned', out.output);
  advance(c, 'p1');
  advance(ctx(wt), 'p1', {waive: 'search.txt at 260 lines', owner: 'accept 260 lines'});
  refused('gate-failed', () => advance(ctx(wt), 'p1', {owner: 'yes accept it'}));
  advance(ctx(wt), 'p1', {waive: 'govkit/bin/ at 200 lines', owner: 'accept the overrun'});

  const merged = advance(ctx(wt), 'p1', {owner: 'yes, merge it'});
  assert.match(merged.output, /merged: /);
  const ledger = readFileSync(join(repo, 'plans', 'p1', 'ledger.md'), 'utf8');
  assert.match(ledger, /## Waived[\s\S]*- search\.txt at 260 lines: accept 260 lines/);
  assert.match(ledger, /- govkit\/bin\/ at 200 lines: accept the overrun/);
}));

test('V4: a folder module is measured by the lines of all its files while lengthAt still treats the tree as 0', () => inRepo(repo => {
  seed(repo);
  mkdirSync(join(repo, 'pkg'), {recursive: true});
  writeFileSync(join(repo, 'pkg', 'a.mjs'), linesOf(10));
  git(repo, 'add', '-A');
  git(repo, 'commit', '-q', '-m', 'seed pkg');
  const plan = PLAN()
    .replace('## Capability deltas', '## Target shape\n- `pkg` · I/O · holds the files\n\n## Capability deltas')
    .replace('## Tasks', '## Expected lengths\n- `pkg` · 10 → 20\n\n## Tasks')
    .replace('Write: `search.txt`', 'Write: `pkg/a.mjs`, `pkg/b.mjs`');
  const wt = openAndPlan(repo, {plan});
  passPlanReview(wt);
  execute(wt, 'p1', {'pkg/a.mjs': linesOf(40), 'pkg/b.mjs': linesOf(50)});
  assert.equal(lengthAt(wt, 'HEAD', 'pkg'), 0);
  const checked = initiateCheck(wt, targetOf('p1'), {stored: true});
  assert.match(checked.dc.text, /- Expected lengths: `pkg` 10 → 20, now 90 \(miss\)/);
  assert.match(advance(ctx(wt), 'p1', {waive: 'pkg at 90 lines', owner: 'accept folder'}).output, /Waived "pkg at 90 lines"/);
}));

test('V4: a change approved with a shape and no lengths is accepted with no extra stop', () => inRepo(repo => {
  seed(repo);
  const noLen = PLAN().replace('## Capability deltas', '## Target shape\n- `search.txt` · I/O · holds the search\n\n## Capability deltas');
  const wt = openAndPlan(repo, {plan: noLen});
  passPlanReview(wt);
  execute(wt, 'p1', {'search.txt': linesOf(200)});
  const checked = reviewAndCheck(wt);
  assert.doesNotMatch(checked.dc.text, /- Expected lengths:/);
  assert.match(advance(ctx(wt), 'p1', {owner: 'yes, merge it'}).output, /merged: /);
}));

const REMOVALS = `## Removals
- Searched: \`knip\` · \`.\` · 1 named, 1 unused, 0 in use
- By name: rg for dead.mjs across repo; no hits
- Unused: \`dead.mjs\` · old helper · 0 imports · remove`;

test('V4: advance --check enforces removals order and shows them before shape; queued yes opens; task 1 must write remove items', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), draft = start(c, {action: 'planning', name: 'r1'}).drafts[0];
  const check = () => { try { return advance(c, 'r1', {check: true}).output; } catch (e) { return e.message; } };

  // 1) Refactor with target shape and no removals is refused
  writeFileSync(draft, SHAPED);
  assert.match(check(), /needs `## Removals` before its shape/);

  // 2) Removals after target shape is refused
  writeFileSync(draft, SHAPED.replace('## Capability deltas', `${REMOVALS}\n\n## Capability deltas`));
  assert.match(check(), /put `## Removals` before `## Target shape`/);

  // 3) Removals before target shape passes and ask shows removals before shape
  const good = BARE.replace('## Capability deltas', `${NO_TESTS}\n\n${REMOVALS}\n\n## Target shape\n- \`search.mjs\` · I/O · searches the notes\n\n## Capability deltas`);
  writeFileSync(draft, good);
  const ask = advance(c, 'r1', {check: true}).output, at = heading => ask.indexOf(`\n${heading}\n`);
  assert.ok(at('## Removals') > 0 && at('## Removals') < at('## Target shape'), 'the ask shows the removals first');

  // 4) Queued refactor approved without removals opens (bound yes)
  assert.equal(open(repo, 'q1', SHAPED).transition, 'intent approved');

  // 5) Plan whose task 1 Write omits a piece marked remove is refused by advance --check
  const wt = open(repo, 'p2', good).worktree;
  const withPlan = `${good.trimEnd()}\n\n${PLAN().slice(PLAN().indexOf('# Plan'))}`;
  writeFileSync(join(wt, 'plans', 'p2', 'change.md'), withPlan);
  assert.match((() => { try { return advance(ctx(wt), 'p2', {check: true}).output; } catch (e) { return e.message; } })(), /`dead\.mjs`.*add it to the Write of the first task/);
}));

test('V4: an open refactor whose Intent was edited shows its removals before the shape again', () => inRepo(repo => {
  seed(repo);
  const wt = open(repo, 'p1', SHAPED).worktree;
  writeFileSync(join(wt, 'plans', 'p1', 'change.md'), SHAPED.replace('## Target shape', `${REMOVALS}\n\n## Target shape`));
  const said = advance(ctx(wt), 'p1', {check: true}).output;
  assert.match(said, /a yes approves the revised Intent only\.\n\n### Removals to decide first\n[\s\S]*`dead\.mjs` · old helper[\s\S]*\n### Target shape\n[\s\S]*`search\.mjs`/);
}));

test('V4: the saved approval of a revised Intent keeps what was shown, whatever signs the search holds', () => inRepo(repo => {
  seed(repo);
  const wt = open(repo, 'p1', SHAPED).worktree, search = "`rg 'dead$' lib | sed 's/$&/$1$$/'`";
  writeFileSync(join(wt, 'plans', 'p1', 'change.md'), SHAPED.replace('## Target shape', () => `${REMOVALS.replace('`knip`', () => search)}\n\n## Target shape`));
  advance(ctx(wt), 'p1', {owner: 'yes, remove it'});
  const saved = readFileSync(join(wt, 'plans', 'p1', 'ledger.md'), 'utf8').split('\n---\n').at(-1);
  assert.match(saved, /authority: yes, remove it/);
  assert.ok(saved.includes(`- Searched: ${search} · `), 'the search is saved as it was written');
  assert.match(saved, /## Shown to the owner\n[\s\S]*### Removals to decide first\n[\s\S]*`dead\.mjs` · old helper[\s\S]*### Target shape\n[\s\S]*`search\.mjs`[\s\S]*\n## What changed\nintent\n/);
  assert.equal(saved.match(/^## What changed$/gm).length, 1);
}));

test('V5: a pre-rule cleanup opens, is refused until ## Tests is added, asks with ## Tests even at all-low, and skips asking once a plan review exists', () => inRepo(repo => {
  seed(repo);
  const unprotected = BARE.replace(/#### Added requirements[\s\S]*?(?=\n## Actions)/, 'No requirement changes: fixture\n');
  const preRule = unprotected.replace('## Capability deltas', '## Target shape\n- none: only tests change\n\n## Capability deltas');
  const withTests = preRule.replace('## Target shape', `${NO_TESTS}\n\n## Target shape`);
  const wt = open(repo, 't1', preRule).worktree, file = join(wt, 'plans', 't1', 'change.md'), c = ctx(wt);
  const body = PLAN().slice(PLAN().indexOf('# Plan')).replace(/^Where:.*$/m, 'Where: a worker');
  // Plan check refuses until ## Tests is added.
  writeFileSync(file, `${preRule.trimEnd()}\n\n${body}`);
  const runCheck = () => { try { return advance(c, 't1', {check: true}).output; } catch (e) { return e.message; } };
  assert.match(runCheck(), /needs `## Tests`/);

  // Once ## Tests is added, even an all-low unprotected cleanup is not auto-approved; the ask prints ### Tests and one yes covers both.
  writeFileSync(file, `${withTests.trimEnd()}\n\n${body}`);
  const ask = advance(c, 't1', {check: true}).output;
  assert.match(ask, /### Tests\n\n- none: no tests cover this fixture/);
  assert.match(ask, /Your yes covers both the revised Intent and the Plan/);
  refused('owner-action', () => advance(c, 't1'));
  assert.equal(advance(c, 't1', {owner: 'yes, both'}).transition, 'plan approved');

  // A pre-rule cleanup that already has a plan review is not asked for ## Tests.
  const reviewed = BARE.replace('## Capability deltas', '## Target shape\n- none: only tests change\n\n## Capability deltas');
  const wt2 = open(repo, 't2', reviewed).worktree, file2 = join(wt2, 'plans', 't2', 'change.md');
  writeFileSync(file2, `${reviewed.trimEnd()}\n\n${body}`);
  passPlanReview(wt2, 't2');
  assert.doesNotMatch((() => { try { return advance(ctx(wt2), 't2', {check: true}).output; } catch (e) { return e.message; } })(), /needs `## Tests`/);
}));

test('V6: delivery refuses a kept listed test before recording a run, and passes with over-the-limit time once removed', () => inRepo(repo => {
  seed(repo);
  mkdirSync(join(repo, 'tests'), {recursive: true});
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["node", "-e", "process.exit(0)"]\n  timeout: 30\n');
  writeFileSync(join(repo, 'tests/old.test.mjs'), "test('keep', () => { assert.ok(1); });\ntest('drop', () => { assert.ok(2); });\n");
  git(repo, 'add', '-A');
  git(repo, 'commit', '-q', '-m', 'seed tests and check');
  const intent = INTENT()
    .replace('Kind: fix', 'Kind: simplify')
    .replace('## Capability deltas', '## Tests\n- `tests/old.test.mjs` · with the code · covers old\n- Time: `everyday` · 1 s → 0 s · fixture\n\n## Target shape\n- none: only tests change\n\n## Capability deltas');
  const plan = `${intent.trimEnd()}\n\n${PLAN().slice(PLAN().indexOf('# Plan'))}`
    .replace('## Tasks', '## Tests that go\n- `tests/old.test.mjs` › drop · checks: old · gone: removed\n\n## Tasks')
    .replace('Write: `search.txt`', 'Write: `search.txt`, `tests/old.test.mjs`');
  queue(repo, 'p1', intent);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const wt = advance(ctx(repo), 'p1').worktree;
  writeFileSync(join(wt, 'plans/p1/change.md'), plan);
  passPlanReview(wt);
  const base = reviewedPlan(wt, {name: 'p1', label: 'plan p1'}).commit;
  execute(wt);
  // Listed test still present in committed file: refused before recording a run.
  assert.throws(() => deliverCheck(wt, {name: 'p1', base}), /Tests that go: `tests\/old\.test\.mjs` › drop is still in `tests\/old\.test\.mjs`/);
  assert.equal(readRun(wt, 'p1'), null);
  // Once removed (no Delivery answer needed), check passes and reports the overrun time line.
  writeFileSync(join(wt, 'tests/old.test.mjs'), "test('keep', () => { assert.ok(1); });\n");
  git(wt, 'add', 'tests/old.test.mjs');
  git(wt, 'commit', '-q', '-m', 'remove listed test');
  const dc = deliverCheck(wt, {name: 'p1', base});
  assert.equal(dc.state, 'passed');
  assert.match(dc.mech, /^- Test time: `everyday` 1 s → 0 s, now \d+(?:\.\d+)? s(?: \(over the limit\))?$/m);
}));

test('V6: cross-file replacement into a non-TEST path is read at delivery', () => inRepo(repo => {
  seed(repo);
  mkdirSync(join(repo, 'tests'), {recursive: true});
  mkdirSync(join(repo, 'src'), {recursive: true});
  writeFileSync(join(repo, 'govkit.yaml'), 'check:\n  command: ["node", "-e", "process.exit(0)"]\n  timeout: 30\n');
  writeFileSync(join(repo, 'tests/old.test.mjs'), "test('drop', () => { assert.ok(1); });\n");
  writeFileSync(join(repo, 'src/lib.rs'), '#[test]\nfn new_case() {}\n');
  git(repo, 'add', '-A');
  git(repo, 'commit', '-q', '-m', 'seed tests and non-TEST replacement');
  const intent = INTENT()
    .replace('Kind: fix', 'Kind: simplify')
    .replace('## Capability deltas', '## Tests\n- `tests/old.test.mjs` · with the code · covers old\n- Time: `everyday` · 1 s → 2 s · fixture\n\n## Target shape\n- none: only tests change\n\n## Capability deltas');
  const plan = `${intent.trimEnd()}\n\n${PLAN().slice(PLAN().indexOf('# Plan'))}`
    .replace('## Tasks', '## Tests that go\n- `tests/old.test.mjs` › drop · checks: old · replaced by `src/lib.rs` › new_case · broken once: dropped check\n\n## Tasks')
    .replace('Write: `search.txt`', 'Write: `search.txt`, `tests/old.test.mjs`, `src/lib.rs`');
  queue(repo, 'p1', intent);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const wt = advance(ctx(repo), 'p1').worktree;
  writeFileSync(join(wt, 'plans/p1/change.md'), plan);
  passPlanReview(wt);
  const base = reviewedPlan(wt, {name: 'p1', label: 'plan p1'}).commit;
  execute(wt);
  writeFileSync(join(wt, 'tests/old.test.mjs'), '');
  git(wt, 'add', 'tests/old.test.mjs');
  git(wt, 'commit', '-q', '-m', 'remove old test');
  const dc = deliverCheck(wt, {name: 'p1', base});
  assert.equal(dc.state, 'passed');
  assert.match(dc.mech, /^- Tests replaced or gone: `tests\/old\.test\.mjs` › drop: replaced by `src\/lib\.rs` › new_case$/m);
  // Without the replacement in the non-TEST file, delivery refuses.
  writeFileSync(join(wt, 'src/lib.rs'), '');
  git(wt, 'add', 'src/lib.rs');
  git(wt, 'commit', '-q', '-m', 'remove replacement');
  assert.throws(() => deliverCheck(wt, {name: 'p1', base}), /replacement `src\/lib\.rs` › new_case, which is not there/);
}));

test('V4: delivery-fix check scopes ## Shape to touched modules and untouched not-met ([corrected]) modules while preserving earlier met answers in shapeShown', () => inRepo(repo => {
  seed(repo);
  writeFileSync(join(repo, 'other.txt'), 'other\n');
  writeFileSync(join(repo, 'third.txt'), 'third\n');
  git(repo, 'add', 'other.txt', 'third.txt');
  git(repo, 'commit', '-q', '-m', 'seed other and third');
  const three = PLAN()
    .replace('## Capability deltas', '## Target shape\n- `search.txt` · I/O · holds the search\n- `other.txt` · I/O · holds other\n- `third.txt` · I/O · holds third\n\n## Capability deltas')
    .replace('## Tasks', '## Expected lengths\n- `search.txt` · 0 → 1\n- `other.txt` · 1 → 2\n- `third.txt` · 1 → 1\n\n## Tasks')
    .replace('Write: `search.txt`', 'Write: `search.txt`, `other.txt`');
  const wt = openAndPlan(repo, {plan: three});
  passPlanReview(wt);
  execute(wt);

  const firstLines = [
    ...RULES.map((r, i) => `- ${i === 0 ? '[open] ' : ''}\`search.txt\` · ${r}: ${i === 0 ? 'not met' : 'met'} · \`search.txt:1\` · ${i === 0 ? 'needs split' : 'ok'}`),
    ...['other.txt', 'third.txt'].flatMap(p => RULES.map(r => `- \`${p}\` · ${r}: met · \`${p}:1\` · ok`)),
  ];
  const r1 = returned(wt, firstLines);
  assert.equal(r1.out.state, 'returned', r1.out.output);
  assert.match(advance(r1.c, 'p1').output, /Recorded delivery-review \(findings\)/);

  const ledger = () => readFileSync(join(wt, 'plans', 'p1', 'ledger.md'), 'utf8');
  const entryNum = ledger().match(/^entry: \d+$/gm).length;
  settle(ctx(wt), {name: 'p1', refs: [`${entryNum}.1`], status: 'corrected', touches: 'delivery', why: 'fixed in other.txt · elsewhere: checked third.txt, none found'});

  // Fix touches only other.txt; search.txt (prior not met, now [corrected]) and third.txt (all met) are untouched.
  const changeFile = join(wt, 'plans', 'p1', 'change.md');
  writeFileSync(changeFile, `${readFileSync(changeFile, 'utf8').trimEnd()}\n\n# Delivery\n\n## Proof of fixes\n- ${entryNum}.1: no test: shape judgement only\n`);
  git(wt, 'add', 'plans/p1/ledger.md', 'plans/p1/change.md');
  git(wt, 'commit', '-q', '-m', 'settle 4.1 and record proof of fix');
  execute(wt, 'p1', {'other.txt': 'other\nfixed\n'});

  // Hand the delivery-fix check and inspect the form and bounded note.
  const {l} = fake(), c = handCtx(wt, {launcher: l});
  start(c, {action: 'delivery-review', name: 'p1'});
  initiateCheck(wt, targetOf('p1'), {stored: true});
  const checkHand = (linesToWrite) => {
    const id = hand(c, {name: 'p1', unit: 'delivery-review'}).id, dir = join(wt, '.govkit', 'hand', id);
    const packet = readFileSync(join(dir, 'packet.md'), 'utf8');
    const form = /## Result to fill[\s\S]*?\n(`{3,})[a-z]*\n([\s\S]*?)\n\1/.exec(packet)[2];
    assert.match(packet, /Answer only the listed `## Shape` modules\./);
    assert.doesNotMatch(packet, /`## Shape` is always answered whole\./);
    const shapeSec = /^## Shape\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(form)?.[1] ?? '';
    assert.match(shapeSec, /`search\.txt` · one owner/);
    assert.match(shapeSec, /`other\.txt` · one owner/);
    assert.doesNotMatch(shapeSec, /`third\.txt`/);
    const part = (text, head, body) => text.replace(new RegExp(`(^## ${head}\\n)[\\s\\S]*?(?=\\n## |(?![\\s\\S]))`, 'm'), (_, h) => `${h}${body}\n`);
    const kept = head => (new RegExp(`^## ${head}\\n([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm').exec(form)?.[1] ?? '').split('\n').filter(x => !x.startsWith('>')).join('\n').trim();
    let text = fillText(form, {summary: 're-checked'});
    for (const head of ['Proofs run', 'Mechanical check']) text = part(text, head, kept(head) || 'passed');
    text = text.replace(/## Findings\nFilled in\./, '## Findings\nnone');
    writeFileSync(join(dir, 'result.md'), part(text, 'Shape', linesToWrite.join('\n')));
    return handWait(c, {id, timeout: 1});
  };

  // Omitting untouched search.txt (whose prior answer was [corrected] not met) is refused.
  const missingSearch = checkHand(RULES.map(r => `- \`other.txt\` · ${r}: met · \`other.txt:1\` · ok`));
  assert.equal(missingSearch.state, 'failed');
  assert.match(missingSearch.output, /`search\.txt` · one owner: no answer/);

  // Answering search.txt and other.txt (without untouched met third.txt) passes and preserves third.txt in shapeShown.
  const scopedLines = ['search.txt', 'other.txt'].flatMap(p => RULES.map(r => `- \`${p}\` · ${r}: met · \`${p}:1\` · ok`));
  const ok = checkHand(scopedLines);
  assert.equal(ok.state, 'returned', ok.output);
  assert.match(advance(c, 'p1').output, /Recorded delivery-review \(passed\)/);

  const shown = shapeShown(parseShape(parsePlan(readFileSync(changeFile, 'utf8')).intent.targetShape), parseLedger(ledger()).entries);
  assert.match(shown, /- `search\.txt`: 4 of 4 rules met/);
  assert.match(shown, /- `other\.txt`: 4 of 4 rules met/);
  assert.match(shown, /- `third\.txt`: 4 of 4 rules met/);
}));
