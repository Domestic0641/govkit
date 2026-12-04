// The route `completion … accepted` and what `start completion` shows (docs/completion.md), on scratch repositories in the OS
// temp folder. No launcher: the real `paseo` and `pi` are never called.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, writeFileSync, existsSync, realpathSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {start, route, next} from '../../govkit/bin/lib/action.mjs';
import {defaultOrHead} from '../../govkit/bin/lib/inputs.mjs';
import {items as itemsView} from '../../govkit/bin/lib/items.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {commitRecords, readRecord} from '../../govkit/bin/lib/store.mjs';
import {git, inRepo, ctx, refused, intentDir, read, fill, seed, itemBody, writeItem, approveIntent, REQS, PURPOSE} from './fixtures.mjs';
import {draftsIn, body, add, change, remove, planFor, toCompletion, readyCompletion, accept, OWNER, tipOf} from './flow.mjs';

const made = [];
after(() => { for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); made.push(d); return d; };
const commitOnMain = (repo, files, msg = 'main work') => {
  for (const [p, t] of Object.entries(files)) { mkdirSync(join(repo, p, '..'), {recursive: true}); writeFileSync(join(repo, p), t); }
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', msg);
};
const ITEMS = {alpha: {}, beta: {deps: ['alpha'], add: 'Notes have tags'}};
// The project seeded (notes R1 on main), the items approved by plan p0, then p1 for alpha carried to where completion is next.
function reviewed(repo, o = {}) {
  seed(repo);
  if (o.config) commitOnMain(repo, {'govkit.yaml': o.config}, 'config');
  o.origin?.(repo);
  approveIntent(repo, {name: 'p0', items: o.approve ?? ITEMS});
  return toCompletion(repo, o);
}
const state = (repo, wt) => ({main: tipOf(repo, 'main'), change: tipOf(repo, 'change/p1'), records: tipOf(repo, 'records'),
  draft: read(join(draftsIn(wt), 'plan-ledger.completion.md')), scratch: git(repo, 'worktree', 'list').split('\n').filter(l => l.includes('kit-merge-')).length});
const throwsWith = (fn, re) => assert.throws(fn, e => re.test(e.message), String(re));
const hv = (e, k) => e.header.find(h => h.key === k)?.value;
const BALANCED = 'publication: balanced\n';
const bareOrigin = repo => {
  const bare = tmp('kit-complete-origin-');
  git(bare, 'init', '-q', '--bare');
  git(repo, 'remote', 'add', 'origin', bare);
  git(repo, 'push', '-q', 'origin', 'main');
  return bare;
};

test('accepted, no remote: the merge with the requirement added and the completion entry; nothing on records; worktree and branch gone', () => inRepo(repo => {
  const wt = reviewed(repo); readyCompletion(wt);
  const records = tipOf(repo, 'records');
  const out = accept(wt).output;
  const parents = git(repo, 'rev-list', '--parents', '-n', '1', 'main').trim().split(' ');
  assert.equal(parents.length, 3, 'a two-parent merge');
  assert.match(out, new RegExp(`^merged: ${git(repo, 'rev-parse', '--short', 'main').trim()} into main \\((fast-forward|ref)\\)\\n`));
  assert.match(git(repo, 'show', 'main:capabilities/notes.md'), /\n### R2 · Notes can be searched\nSearching finds notes by a word\.\n\n- When a note holds "milk" and `find milk` runs, then the note is printed\.\n\n\(plan `p1`\)\n$/);
  const c = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries.at(-1);
  assert.equal(hv(c, 'kind'), 'completion'); assert.equal(hv(c, 'authority'), OWNER); assert.equal(hv(c, 'outcome'), 'accepted');
  assert.match(c.body, /## Integrated\n- Merged: [0-9a-f]+ \(change\/p1\) into main\n- notes: added R2 · Notes can be searched\n- Items delivered: alpha\n*$/);
  assert.match(git(repo, 'log', '-1', '--format=%B', 'main'), /Govkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan p1\nGovkit-To: integrated\n/);
  assert.equal(tipOf(repo, 'records'), records, 'completion writes nothing on the records branch');
  assert.equal(existsSync(wt), false);
  assert.equal(git(repo, 'branch', '--list', 'change/p1').trim(), '');
  assert.match(next(ctx(repo), {name: 'p1'}).output, /^nothing: the plan ended with accepted/);
  assert.match(out, /\nnot pushed: the policy is manual\n/);
  assert.match(out, /\ncheck: none\nrequirement: notes: added R2 · Notes can be searched\nitems delivered: alpha\n/);
  assert.match(out, /## Now ready\n\n- beta: outcome of beta — ready · touches notes · depends on alpha\n/);
  assert.match(out, /\ncost so far: not recorded · budget: one hour\nnext: integrated for plan p1\n$/);
  // Delivery is derived: alpha is delivered, beta is ready.
  assert.equal(itemsView(ctx(repo)).output, '- beta: outcome of beta — ready · touches notes · depends on alpha\n');
  assert.match(itemsView(ctx(repo), {all: true}).output, /\n- alpha: outcome of alpha — delivered · touches notes · depends on nothing\n$/);
  assert.match(next(ctx(repo)).output, /^- beta: outcome of beta — ready/);
  // A second call, from the primary checkout, changes nothing and says so.
  const before = [tipOf(repo, 'main'), tipOf(repo, 'records')];
  const again = accept(repo).output;
  assert.deepEqual([tipOf(repo, 'main'), tipOf(repo, 'records')], before);
  assert.match(again, /by an earlier call/);
  assert.match(again, /Nothing was changed: the completion was already finished\./);
}));

test('two items touching two capabilities: add, change and remove applied, numbers never reused, a new requirements file', () => inRepo(repo => {
  seed(repo);
  commitOnMain(repo, {'capabilities/notes.md': `${REQS}\n### R2 · Notes can be listed\nA list shows every note.\n\n- When two notes exist and \`list\` runs, then both are printed.\n\n(plan \`seed\`)\n`});
  const c = ctx(repo);
  start(c, {action: 'planning', name: 'p0'});
  draft(c, {name: 'p0', kind: 'purpose', id: 'tags'}); writeFileSync(join(intentDir(repo, 'p0'), 'purpose.tags.md'), PURPOSE('tags'));
  draft(c, {name: 'p0', kind: 'item', id: 'alpha'});
  writeItem(join(intentDir(repo, 'p0'), 'item.alpha.md'), body({notes: [change(1, 'Notes survive a restart'), remove(2, 'Notes can be listed')]}));
  draft(c, {name: 'p0', kind: 'item', id: 'beta'});
  writeItem(join(intentDir(repo, 'p0'), 'item.beta.md'), body({notes: [add('Notes have tags')], tags: [add('Tags are listed')]}));
  fill(join(intentDir(repo, 'p0'), 'governance-ledger.approval.md'));
  route(c, {action: 'planning', name: 'p0', route: 'intent approved', owner: 'both'});
  const plan = planFor('p1', ['alpha', 'beta'], [['alpha', 'Notes survive a restart'], ['beta', 'Notes have tags'], ['beta', 'Tags are listed']]);
  const wt = toCompletion(repo, {items: ['alpha', 'beta'], plan});
  const shown = readyCompletion(wt);
  assert.match(shown, /## Requirement changes\n\n### notes\n\n- added R3 · Notes have tags\n- changed R1 · Notes survive a restart\n- removed R2 · Notes can be listed\n\n### tags\n\n- added R1 · Tags are listed\n\nItems delivered by a yes: alpha, beta\n/);
  assert.match(shown, /## Scenarios\n\n- alpha · Notes survive a restart · 1: When notes survive a restart is tried again, then it still works\.\n {2}- Measured by: a test shows it\n- beta · Notes have tags · 1: /);
  const out = accept(wt).output;
  assert.match(out, /\nrequirement: notes: added R3 · Notes have tags\nrequirement: notes: changed R1 · Notes survive a restart\nrequirement: notes: removed R2 · Notes can be listed\nrequirement: tags: added R1 · Tags are listed\nitems delivered: alpha, beta\n/);
  const notes = git(repo, 'show', 'main:capabilities/notes.md');
  assert.match(notes, /### R1 · Notes survive a restart\nNotes survive a restart holds, now better\.\n\n- When notes survive a restart is tried again, then it still works\.\n\n\(plan `p1`\)\n/);
  assert.match(notes, /### R2 · Notes can be listed \(removed\)\n\(plan `p1`\)\n/);
  assert.match(notes, /### R3 · Notes have tags\n/);
  assert.doesNotMatch(notes, /### R2 · Notes have tags/);
  assert.match(git(repo, 'show', 'main:capabilities/tags.md'), /^# tags\n\n### R1 · Tags are listed\nTags are listed holds\.\n/);
  const e = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries.at(-1);
  assert.match(e.body, /## Integrated\n- Merged: [0-9a-f]+ \(change\/p1\) into main\n- notes: added R3 · Notes have tags\n- notes: changed R1 · Notes survive a restart\n- notes: removed R2 · Notes can be listed\n- tags: added R1 · Tags are listed\n- Items delivered: alpha, beta\n*$/);
  assert.match(itemsView(ctx(repo), {all: true}).output, /^- alpha: outcome of alpha — delivered · touches notes · depends on nothing\n- beta: outcome of beta — delivered · touches notes, tags · depends on nothing\n$/);
}));

test('merge-conflict, check-failed and change-failed refuse and change nothing', () => {
  inRepo(repo => {
    const wt = reviewed(repo); readyCompletion(wt);
    commitOnMain(repo, {'search.txt': 'MAIN SIDE\n'});
    const s = state(repo, wt);
    refused('merge-conflict', () => accept(wt), 'blocked');
    assert.throws(() => accept(wt), /search\.txt.*Nothing was changed\. Merge the default branch into the change and correct it, or take the route blocked\.$/s);
    assert.deepEqual(state(repo, wt), s);
  });
  inRepo(repo => {
    const wt = reviewed(repo); readyCompletion(wt);
    commitOnMain(repo, {'govkit.yaml': 'check:\n  command: ["node", "-e", "process.exit(1)"]\n'});
    const s = state(repo, wt);
    refused('check-failed', () => accept(wt), 'blocked');
    assert.deepEqual(state(repo, wt), s);
  });
  // The requirement changes cannot be applied: main gained a requirement of the name alpha adds.
  inRepo(repo => {
    const wt = reviewed(repo);
    commitOnMain(repo, {'capabilities/notes.md': `${REQS}\n### R2 · Notes can be searched\nBy hand.\n\n- When a word is given, then notes are found.\n\n(plan \`other\`)\n`});
    const shown = readyCompletion(wt);
    assert.match(shown, /## Requirement changes\n\n### notes\n\n- cannot be applied: add "Notes can be searched": a requirement of that name already exists in notes\n/);
    assert.match(shown, /The route accepted will refuse:\n- the changes to notes cannot be applied\n/);
    const s = state(repo, wt);
    refused('change-failed', () => accept(wt), 'blocked');
    assert.throws(() => accept(wt), /the requirement changes cannot be applied: notes: add "Notes can be searched": a requirement of that name already exists in notes/);
    assert.deepEqual(state(repo, wt), s);
  });
});

test('change-failed: the change branch edits a requirements file directly', () => inRepo(repo => {
  const wt = reviewed(repo);
  writeFileSync(join(wt, 'capabilities/notes.md'), `${REQS}\n### R2 · By hand\nEdited.\n`);
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'edit requirements');
  const shown = readyCompletion(wt);
  assert.match(shown, /The route accepted will refuse:\n- the branch edits capabilities\/notes\.md directly\n/);
  const s = state(repo, wt);
  throwsWith(() => accept(wt), /^change-failed \(blocked\): the change's branch edits capabilities\/notes\.md directly; requirements change only through the blocks of the plan's items\./);
  assert.deepEqual(state(repo, wt), s);
}));

test('item-stale: a requirement the item changes moved on main since the item was approved; nothing changes', () => inRepo(repo => {
  const wt = reviewed(repo, {approve: {alpha: {change: true}}, plan: planFor('p1', ['alpha'], [['alpha', 'Notes survive a restart']])});
  commitOnMain(repo, {'capabilities/notes.md': REQS.replace('Notes are kept in a file.', 'Notes are kept in two files.')}, 'direct work on R1');
  const shown = readyCompletion(wt);
  assert.match(shown, /The route accepted will refuse:\n- the item alpha is stale: notes R1 changed since its base [0-9a-f]+\n/);
  const s = state(repo, wt);
  refused('item-stale', () => accept(wt), 'owner-action');
  refused('item-stale', () => route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}), 'owner-action');
  assert.deepEqual(state(repo, wt), s);
}));

test('an item no longer wanted (dropped on the records branch) refuses item-not-wanted; nothing changes', () => inRepo(repo => {
  const wt = reviewed(repo); readyCompletion(wt);
  commitRecords({repo, files: [{path: 'items/alpha.md', content: readRecord(repo, 'items/alpha.md').replace('status: wanted', 'status: dropped').replace(/^note:.*$/m, 'note: dropped: not now')}], message: 'drop\n'});
  const s = state(repo, wt);
  throwsWith(() => accept(wt), /^item-not-wanted \(stop\): the item alpha is dropped \(dropped: not now\); a plan delivers only wanted items\./);
  assert.deepEqual(state(repo, wt), s);
}));

test('--check: what the route would do, and nothing changes; after a cut call it says the merge is already on main', () => inRepo(repo => {
  const wt = reviewed(repo); readyCompletion(wt);
  const s = state(repo, wt);
  const out = route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}).output;
  assert.equal(out, 'check passed: completion for plan p1: accepted can be taken.\nwould commit on main: the merge of change/p1\nmerge: clean\ncheck: none\nrequirement: notes: added R2 · Notes can be searched\nitems delivered: alpha\nAsk the owner, then: govkit route completion p1 "accepted" --owner "<their words>"\n');
  assert.deepEqual(state(repo, wt), s);
  refused('needs-owner', () => route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted'}), 'owner-action');
  assert.throws(() => accept(wt, 'p1', {afterAdvance: () => { throw new Error('cut'); }}), /cut/);
  assert.match(route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}).output, /\nmerge: already on main\n/);
}));

test('default-moved: the default branch moved while the merge was built', () => inRepo(repo => {
  const wt = reviewed(repo, {config: `check:\n  command: ["git", "-C", ${JSON.stringify(repo)}, "commit", "-q", "--allow-empty", "-m", "moved"]\n`}); readyCompletion(wt);
  const change = tipOf(repo, 'change/p1'), records = tipOf(repo, 'records');
  refused('default-moved', () => accept(wt), 'retry-safe');
  assert.equal(git(repo, 'log', '-1', '--format=%s', 'main').trim(), 'moved');
  assert.equal(tipOf(repo, 'change/p1'), change); assert.equal(tipOf(repo, 'records'), records);
  assert.ok(existsSync(wt));
}));

test('a call cut after the default branch moved is finished by a second call from the primary checkout: publication and cleanup', () => inRepo(repo => {
  const wt = reviewed(repo); readyCompletion(wt);
  const records = tipOf(repo, 'records');
  assert.throws(() => accept(wt, 'p1', {afterAdvance: () => { throw new Error('cut'); }}), /cut/);
  assert.equal(git(repo, 'rev-list', '--parents', '-n', '1', 'main').trim().split(' ').length, 3);
  assert.ok(existsSync(wt));
  assert.match(itemsView(ctx(repo), {all: true}).output, /- alpha: outcome of alpha — delivered/, 'delivered as soon as the merge is on main');
  const out = accept(repo).output;
  assert.match(out, /^merged: [0-9a-f]+ into main \(by an earlier call\)\nnot pushed: the policy is manual\nremoved: .*p1, change\/p1\n/);
  assert.equal(existsSync(wt), false);
  assert.equal(git(repo, 'branch', '--list', 'change/p1').trim(), '');
  assert.equal(tipOf(repo, 'records'), records);
}));

test('start completion prints the scenarios, evidence, reviews, requirement changes, what a yes sets going, and the cost', () => inRepo(repo => {
  const wt = reviewed(repo), out = readyCompletion(wt);
  assert.match(out, /## Scenarios\n\n- alpha · Notes can be searched · 1: When a note holds "milk" and `find milk` runs, then the note is printed\.\n {2}- Measured by: a test finds milk\n/);
  assert.match(out, /## Evidence\n\nentry: \d+\nkind: evidence\n[\s\S]*summary: EVIDENCE-MARK/);
  assert.match(out, /## Reviews\n\n- plan-review: route passed · reviewer same context · test · PLAN-REVIEW-MARK\n- delivery-review: route passed · reviewer same context · test · DELIVERY-REVIEW-MARK\n/);
  assert.match(out, /## Requirement changes\n\n### notes\n\n- added R2 · Notes can be searched\n\nItems delivered by a yes: alpha\n\n## Follow-ups this change raised\n\nnone\n/);
  assert.match(out, /## What a yes sets going\n\n- merge change\/p1 into main, with the requirement changes above and the completion entry\n- check: no check declared\n- publication: policy manual: nothing is pushed \(no remote origin\)\n- cleanup: the worktree .*p1, the branch change\/p1\n/);
  assert.match(out, /## Cost\n\ncost so far: not recorded · budget: one hour\n/);
  assert.doesNotMatch(out, /will refuse/);
}));

test('accepted with a bare origin under balanced: default and records pushed, the remote change branch deleted', () => inRepo(repo => {
  let bare;
  const wt = reviewed(repo, {config: BALANCED, origin: r => { bare = bareOrigin(r); }});
  git(repo, 'push', '-q', 'origin', 'change/p1');
  readyCompletion(wt);
  const out = accept(wt).output;
  assert.match(out, /\npushed: main, records; deleted on origin: change\/p1\n/);
  assert.equal(git(bare, 'rev-parse', 'main').trim(), tipOf(repo, 'main'));
  assert.equal(git(bare, 'rev-parse', 'records').trim(), tipOf(repo, 'records'));
  assert.equal(git(bare, 'branch', '--list', 'change/p1').trim(), '');
}));

test('the policy always: a route pushes the branches it committed to; balanced does not', () => {
  for (const policy of ['always', 'balanced']) inRepo(repo => {
    seed(repo);
    commitOnMain(repo, {'govkit.yaml': `publication: ${policy}\n`}, 'config');
    const bare = bareOrigin(repo);
    const out = approveIntent(repo, {name: 'p0'}).output;
    if (policy === 'always') {
      assert.match(out, /\npushed: records\n/);
      assert.equal(git(bare, 'rev-parse', 'records').trim(), tipOf(repo, 'records'));
    } else {
      assert.doesNotMatch(out, /pushed/);
      assert.equal(git(bare, 'branch', '--list', 'records').trim(), '');
    }
  });
});

test('default-behind: origin has commits the local default lacks; after a fast-forward pull the route succeeds', () => inRepo(repo => {
  let bare;
  const wt = reviewed(repo, {config: BALANCED, origin: r => { bare = bareOrigin(r); }}); readyCompletion(wt);
  const other = tmp('kit-complete-other-');
  execFileSync('git', ['clone', '-q', '-b', 'main', bare, other]);
  git(other, 'config', 'user.name', 'O'); git(other, 'config', 'user.email', 'o@example.com');
  writeFileSync(join(other, 'other.txt'), 'other\n'); git(other, 'add', '-A'); git(other, 'commit', '-q', '-m', 'other work'); git(other, 'push', '-q', 'origin', 'main');
  const s = state(repo, wt);
  throwsWith(() => accept(wt), /^default-behind \(owner-action\): origin\/main has commits the local main does not; bring the local main up to date \(git pull --ff-only in .+\), then take the route again\. Nothing was changed\.$/);
  assert.deepEqual(state(repo, wt), s);
  git(repo, 'pull', '-q', '--ff-only', 'origin', 'main');
  const out = accept(wt).output;
  assert.match(out, /\npushed: main, records\n/);
  assert.equal(git(bare, 'rev-parse', 'main').trim(), tipOf(repo, 'main'));
  assert.ok(existsSync(join(repo, 'other.txt')));
}));

test('remote-unreachable: the policy publishes and origin cannot be reached', () => inRepo(repo => {
  const wt = reviewed(repo, {config: BALANCED, origin: bareOrigin}); readyCompletion(wt);
  git(repo, 'remote', 'set-url', 'origin', join(tmpdir(), 'kit-no-such-origin-' + process.pid));
  const s = state(repo, wt);
  throwsWith(() => accept(wt), /^remote-unreachable \(owner-action\): the policy publishes at completion and origin cannot be reached; nothing was changed\.$/);
  assert.deepEqual(state(repo, wt), s);
}));

test('a remote change branch not merged into the pushed default is kept on origin, with no delete command', () => inRepo(repo => {
  let bare;
  const wt = reviewed(repo, {config: BALANCED, origin: r => { bare = bareOrigin(r); }});
  const extra = git(repo, 'commit-tree', 'change/p1^{tree}', '-p', 'change/p1', '-m', 'remote only').trim();
  git(repo, 'push', '-q', 'origin', `${extra}:refs/heads/change/p1`);
  readyCompletion(wt);
  const out = accept(wt).output;
  assert.match(out, /\nkept on origin: change\/p1 \(not merged into the pushed default branch\)\n/);
  assert.doesNotMatch(out, /--delete/);
  assert.equal(git(bare, 'rev-parse', 'change/p1').trim(), extra);
}));

test('a cut call in a clone (default through origin/HEAD, policy manual) is finished from the primary checkout', () => {
  const up = tmp('kit-complete-up-');
  git(up, 'init', '-q', '-b', 'main');
  git(up, 'config', 'user.name', 'U'); git(up, 'config', 'user.email', 'u@example.com');
  writeFileSync(join(up, 'README.md'), 'hello\n'); git(up, 'add', '-A'); git(up, 'commit', '-q', '-m', 'first');
  const repo = tmp('kit-complete-clone-');
  execFileSync('git', ['clone', '-q', up, repo]);
  git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
  assert.equal(git(repo, 'symbolic-ref', 'refs/remotes/origin/HEAD').trim(), 'refs/remotes/origin/main');
  const wt = reviewed(repo); readyCompletion(wt);
  assert.throws(() => accept(wt, 'p1', {afterAdvance: () => { throw new Error('cut'); }}), /cut/);
  const out = accept(repo).output;
  assert.match(out, /by an earlier call/);
  assert.match(out, /\nnot pushed: the policy is manual\n {2}to publish: git push origin main records && git push origin --delete change\/p1\n/);
  assert.equal(existsSync(wt), false);
  // The local main holds everything origin/main does, so it is the one read: delivery shows at once (beta, which depends on the delivered alpha, is ready), before any publishing.
  assert.match(itemsView(ctx(repo)).output, /^- beta: .* — ready/);
});

test('in a clone whose local default branch is behind the remote one, the remote ref is the one read', () => {
  const up = tmp('kit-complete-up-');
  git(up, 'init', '-q', '-b', 'main');
  git(up, 'config', 'user.name', 'U'); git(up, 'config', 'user.email', 'u@example.com');
  writeFileSync(join(up, 'README.md'), 'hello\n'); git(up, 'add', '-A'); git(up, 'commit', '-q', '-m', 'first');
  const repo = tmp('kit-complete-clone-');
  execFileSync('git', ['clone', '-q', up, repo]);
  assert.equal(git(repo, 'rev-parse', 'main').trim(), git(repo, 'rev-parse', 'origin/main').trim());
  assert.equal(defaultOrHead(repo), 'main', 'level with the remote: the local branch');
  writeFileSync(join(up, 'more.txt'), 'more\n'); git(up, 'add', '-A'); git(up, 'commit', '-q', '-m', 'second');
  git(repo, 'fetch', '-q', 'origin');
  const ref = defaultOrHead(repo);
  assert.match(ref, /^(refs\/remotes\/)?origin\/main$/);
  assert.equal(git(repo, 'rev-parse', ref).trim(), git(up, 'rev-parse', 'main').trim());
  assert.notEqual(git(repo, 'rev-parse', 'main').trim(), git(repo, 'rev-parse', ref).trim());
});
