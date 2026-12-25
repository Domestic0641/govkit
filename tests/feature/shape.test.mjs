// V3: in a real repository, when a cleanup is asked for its target shape. V6: the route of a delivery review that answers for it.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {advance, start} from '../../govkit/bin/lib/milestones.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {handWait} from '../../govkit/bin/lib/hand-takein.mjs';
import {settle} from '../../govkit/bin/lib/finding.mjs';
import {initiateCheck} from '../../govkit/bin/lib/deliver.mjs';
import {targetOf} from '../../govkit/bin/lib/target.mjs';
import {RULES} from '../../govkit/bin/lib/shape-core.mjs';
import {inRepo, ctx, seed, PLAN, INTENT, intentLedger, git, fill, refused} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute, draftsIn} from './flow.mjs';
import {fake, fillText, ctx as handCtx, cleanup} from './hand-shared.mjs';

const BARE = INTENT().replace('Kind: fix', 'Kind: simplify');
const SHAPED = BARE.replace('## Capability deltas', '## Target shape\n- `search.mjs` · I/O · searches the notes\n\n## Capability deltas');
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
  const part = (text, head, body) => text.replace(new RegExp(`(^## ${head}\\n)[\\s\\S]*?(?=\\n## )`, 'm'), (_, h) => `${h}${body}\n`);
  const kept = head => new RegExp(`^## ${head}\\n([\\s\\S]*?)(?=\\n## )`, 'm').exec(form)[1].split('\n').filter(x => !x.startsWith('>')).join('\n').trim();
  let text = fillText(form, {summary: 'reviewed'});
  for (const head of ['Proofs run', 'Mechanical check']) text = part(text, head, kept(head) || 'passed');
  text = text.replace(/## Findings\nFilled in\./, '## Findings\nnone');
  writeFileSync(join(dir, 'result.md'), lines ? part(text, 'Shape', lines.join('\n')) : text);
  return {out: handWait(c, {id, timeout: 1}), c};
}
const toReview = (repo, plan) => {
  seed(repo);
  const wt = openAndPlan(repo, plan ? {plan} : {});
  passPlanReview(wt);
  execute(wt);
  return wt;
};
const shaped = () => PLAN().replace('## Capability deltas', '## Target shape\n- `search.txt` · I/O · holds the search\n\n## Capability deltas');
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
  git(wt, 'commit', '-q', '-am', 'settled');

  const noted = returned(wt, answers('[note] '));
  assert.equal(noted.out.state, 'returned', noted.out.output);
  assert.match(advance(noted.c, 'p1').output, /Recorded delivery-review \(passed\)/);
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
