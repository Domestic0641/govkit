// Fast in-memory tests of the pure start inputs renderer: stage filtering, capability scoping, one-line collapses
// with preserved headings, `--full`, and matching live capability names in a request. Start lifecycle checks use a temporary repository.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {renderInputs, capabilitiesFromRequest} from '../../govkit/bin/lib/start-inputs.mjs';
import {splitInputs, changedInputs, NAMED_INPUTS, deliveredIds, openPlans, planText, inputsBlock} from '../../govkit/bin/lib/inputs.mjs';
import {start, draftPlan} from '../../govkit/bin/lib/action.mjs';
import {add as addFollowUp} from '../../govkit/bin/lib/follow-up.mjs';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {inRepo, foot, itemRecord, seed, ctx, approveIntent, rateStartingItems, git, CHANGE_PLAN} from './fixtures.mjs';

const PLAN = `# Plan: p1

Items: alpha

## Executive summary
- one line

## Tasks

### 1. Do the thing
- Body
`;
const ITEM = `# Alpha

## Capability: notes
### No requirement changes
It serves notes.
`;

function fixture(over = {}) {
  return {
    action: 'planning', name: 'p1', stage: 'intent', full: false,
    target: 'plan p1', date: '2026-12-14', session: 's1',
    next: {action: 'planning', why: 'intent approved'},
    request: null, touched: ['notes'],
    capabilities: [
      {name: 'notes', whatItIs: 'keeps notes.', requirements: [{n: 1, name: 'Notes survive'}]},
      {name: 'other', whatItIs: 'does other work.', requirements: [{n: 1, name: 'Other survives'}]},
    ],
    wantedItems: ['- alpha: outcome of alpha — ready · touches notes · depends on nothing'],
    followUps: [
      {id: 'f-notes', status: 'open', for: 'notes', raisedBy: 'owner', summary: 'Notes follow-up', note: 'n1', seenIn: 'direct work', project: 'none'},
      {id: 'f-other', status: 'open', for: 'other', raisedBy: 'agent', summary: 'Other follow-up', note: '', seenIn: 'direct work', project: 'none'},
      {id: 'f-offer', status: 'offered', for: 'notes', raisedBy: 'agent', summary: 'Offered follow-up', note: '', seenIn: 'direct work', project: 'none'},
    ],
    offeredFollowUps: [{id: 'f-offer', for: 'notes', seenIn: 'direct work', project: 'none', summary: 'Offered follow-up'}],
    research: {
      readable: true, total: 2, names: ['p1'],
      entries: [
        {number: 1, kind: 'report', date: '2026-12-01', summary: 'Notes report', status: 'answered', outcome: 'kept', concerns: 'notes', flag: false},
        {number: 2, kind: 'note', date: '2026-12-02', summary: 'Other note', status: 'answered', outcome: 'kept', concerns: 'other', flag: false},
      ],
    },
    openPlans: [{plan: 'p0', items: ['beta'], files: ['a.txt']}],
    projectRules: {rules: ['rule one'], read: [{path: 'docs/a.md', missing: false}]},
    plan: {path: '/repo/plans/p1/plan.md', text: PLAN},
    planItems: {ids: ['alpha'], items: [{id: 'alpha', text: ITEM, drafted: false}], scenarios: ['| alpha | shown |']},
    kitText: null, findings: [], rounds: "Rounds since the owner's last answer: 0.",
    changedFiles: ['- a.txt · task 1'],
    requirements: [{cap: 'notes', text: '# notes\n'}],
    cited: [1],
    ...over,
  };
}
const section = (out, title) => {
  const x = splitInputs(out).sections.find(s => s.title === title);
  assert.ok(x, `missing section ${title}`);
  return x.text;
};
const bodyLines = (out, title) => section(out, title).split('\n').slice(1).map(l => l.trim()).filter(Boolean);

test('capabilitiesFromRequest matches live capability names as whole tokens only', () => {
  assert.deepEqual(capabilitiesFromRequest('Please fix notes and other.', ['notes', 'other', 'notes-extra']), ['notes', 'other']);
  assert.deepEqual(capabilitiesFromRequest('The NOTES_extra path', ['notes', 'notes-extra', 'notes_extra']), ['notes_extra']);
  assert.deepEqual(capabilitiesFromRequest('the note display extras', ['notes', 'notes-extra']), []);
  assert.deepEqual(capabilitiesFromRequest('see notes-extra, then notes', ['notes', 'notes-extra']), ['notes', 'notes-extra']);
  assert.deepEqual(capabilitiesFromRequest('', ['notes']), []);
  assert.deepEqual(capabilitiesFromRequest(null, ['notes']), []);
});

test('planning intent keeps its sections and scopes follow-ups and research to touched capabilities', () => {
  const out = renderInputs(fixture());
  // Capabilities, wanted items, open plans, standards and drafting are full at intent.
  assert.match(section(out, 'Capabilities'), /- notes: keeps notes\.\n  - R1 · Notes survive/);
  assert.match(section(out, 'Wanted items'), /- alpha: outcome of alpha/);
  assert.ok(!out.includes('f-offer'));
  assert.match(section(out, 'Open plans'), /- p0: items beta\n  - Files: a\.txt/);
  assert.match(section(out, 'Standards'), /govkit standard code-design/);
  assert.match(section(out, 'Standards'), /govkit standard testing/);
  assert.match(section(out, 'Standards'), /govkit standard test-operations/);
  assert.match(section(out, 'Standards'), /govkit hotspots/);
  assert.match(section(out, 'Standards'), /govkit standard refactoring/);
  assert.match(section(out, 'Drafting'), /- govkit draft p1 item <id>/);
  // Open follow-ups: only notes shown, with the count and fetch command for the rest.
  const fu = section(out, 'Open follow-ups');
  assert.match(fu, /- f-notes \[owner\] · for notes · Notes follow-up\n  note: n1/);
  assert.doesNotMatch(fu, /f-other · for other · Other follow-up/);
  assert.match(fu, /Other open follow-ups: 1 — list them: govkit follow-up list --status open/);
  // Research: only notes shown, with the count and fetch commands for the rest.
  const re = section(out, 'Research entries');
  assert.match(re, /- 1  report  2026-12-01  Notes report \[answered\]/);
  assert.doesNotMatch(re, /Other note/);
  assert.match(re, /Other research entries: 1 — list them: govkit research list; show one: govkit research show <n>/);
  assert.match(re, /The next research entry will be number 3\./);
});

test('planning meaning collapses unread sections to one line while keeping headings and scopes follow-ups and research', () => {
  const out = renderInputs(fixture({stage: 'meaning', drafted: true}));
  assert.match(out, /- Stage: meaning, drafted and not approved \(no change is open yet; only the drafts folder exists\)/);
  for (const title of ['Capabilities', 'Wanted items', 'Offered follow-ups to put to the owner', 'Drafting']) {
    const lines = bodyLines(out, title);
    assert.equal(lines.length, 1, `${title} should be one line`);
    assert.match(lines[0], /collapsed at this stage; to print it: govkit start planning p1 --full/);
  }
  assert.doesNotMatch(section(out, 'Capabilities'), /keeps notes\./);
  assert.doesNotMatch(section(out, 'Drafting'), /govkit draft p1 item/);
  // Sections the meaning stage reads stay, and follow-ups/research remain scoped.
  assert.match(section(out, 'The plan as it stands'), /Path: \/repo\/plans\/p1\/plan\.md/);
  assert.match(section(out, 'Items of this plan'), /### alpha/);
  assert.match(section(out, 'Open plans'), /- p0: items beta/);
  assert.match(section(out, 'Standards'), /govkit standard code-design/);
  assert.match(section(out, 'Standards'), /govkit standard testing/);
  assert.match(section(out, 'Standards'), /govkit standard test-operations/);
  assert.match(section(out, 'Standards'), /govkit hotspots/);
  assert.match(section(out, 'Standards'), /govkit standard refactoring/);
  const fu = section(out, 'Open follow-ups');
  assert.match(fu, /- f-notes \[owner\] · for notes · Notes follow-up/);
  assert.match(fu, /Other open follow-ups: 1 — list them: govkit follow-up list --status open/);
  const re = section(out, 'Research entries');
  assert.match(re, /Notes report/);
  assert.doesNotMatch(re, /Other note/);
  assert.match(re, /Other research entries: 1/);
});

test('planning open also collapses Open follow-ups to one line with its fetch command', () => {
  const out = renderInputs(fixture({stage: 'open'}));
  const fu = bodyLines(out, 'Open follow-ups');
  assert.equal(fu.length, 1);
  assert.match(fu[0], /collapsed at this stage; 2 open follow-ups; fetch them with: govkit follow-up list --status open/);
  assert.doesNotMatch(section(out, 'Open follow-ups'), /f-notes/);
  // Items of this plan remain full within planning; open findings and rounds are present.
  assert.match(section(out, 'Items of this plan'), /### alpha/);
  assert.match(section(out, 'Open findings'), /none\nRounds since the owner's last answer: 0\./);
  const re = section(out, 'Research entries');
  assert.match(re, /Notes report/);
  assert.doesNotMatch(re, /Other note/);
});

test('planning full: true prints every section and entry without collapsing or scoping', () => {
  const out = renderInputs(fixture({stage: 'open', full: true}));
  assert.match(section(out, 'Capabilities'), /keeps notes\./);
  assert.match(section(out, 'Wanted items'), /- alpha: outcome of alpha/);
  assert.match(section(out, 'Offered follow-ups to put to the owner'), /- f-offer · for notes/);
  assert.match(section(out, 'Drafting'), /- govkit draft p1 item <id>/);
  const fu = section(out, 'Open follow-ups');
  assert.match(fu, /- f-notes \[owner\] · for notes/);
  assert.match(fu, /- f-other · for other · Other follow-up/);
  assert.doesNotMatch(fu, /Other open follow-ups/);
  const re = section(out, 'Research entries');
  assert.match(re, /Notes report/);
  assert.match(re, /Other note/);
  assert.doesNotMatch(re, /Other research entries/);
});

test('plan-review keeps every input section uncollapsed', () => {
  const out = renderInputs(fixture({action: 'plan-review', stage: 'open'}));
  assert.match(section(out, 'Open findings'), /none/);
  assert.match(section(out, 'The plan as it stands'), /The whole plan as it stands\./);
  assert.match(section(out, 'Items of this plan'), /### alpha[\s\S]*# Alpha/);
  assert.match(section(out, 'Requirements now'), /### notes[\s\S]*# notes/);
  assert.match(section(out, 'Research the plan relies on'), /- #1 report · outcome: kept · Notes report/);
  assert.doesNotMatch(section(out, 'Items of this plan'), /collapsed at this stage/);
  assert.doesNotMatch(section(out, 'Requirements now'), /collapsed at this stage/);
});

test('execute collapses its items, requirements and empty findings unless full', () => {
  const out = renderInputs(fixture({action: 'execute', stage: 'open'}));
  assert.match(section(out, 'The plan as it stands'), /The Tasks part as it stands/);
  for (const title of ['Items of this plan', 'Requirements now']) {
    const lines = bodyLines(out, title);
    assert.equal(lines.length, 1, `${title} should be one line`);
    assert.match(lines[0], /collapsed at this stage; .*govkit start execute p1 --full/);
  }
  assert.doesNotMatch(section(out, 'Items of this plan'), /### alpha/);
  assert.doesNotMatch(section(out, 'Requirements now'), /### notes/);
  assert.equal(bodyLines(out, 'Open findings').join(' '), 'none');

  const full = renderInputs(fixture({action: 'execute', stage: 'open', full: true}));
  assert.match(section(full, 'Items of this plan'), /### alpha[\s\S]*# Alpha/);
  assert.match(section(full, 'Requirements now'), /### notes[\s\S]*# notes/);

  const withFinding = renderInputs(fixture({action: 'execute', stage: 'open', findings: ['- entry 2: - [open] fix it · touches: tasks']}));
  assert.match(section(withFinding, 'Open findings'), /- entry 2: - \[open\] fix it/);
});

test('delivery-review collapses only requirements now unless full', () => {
  const out = renderInputs(fixture({action: 'delivery-review', stage: 'open'}));
  assert.equal(bodyLines(out, 'Requirements now').length, 1);
  assert.match(section(out, 'Requirements now'), /collapsed at this stage; .*govkit start delivery-review p1 --full/);
  assert.match(section(out, 'The plan as it stands'), /The whole plan as it stands\./);
  assert.match(section(out, 'Items of this plan'), /### alpha/);
  assert.match(section(out, 'Changed files'), /- a\.txt · task 1/);
  assert.match(section(out, 'Open findings'), /none/);

  const full = renderInputs(fixture({action: 'delivery-review', stage: 'open', full: true}));
  assert.match(section(full, 'Requirements now'), /### notes[\s\S]*# notes/);
});

test('completion collapses its items and requirements now unless full', () => {
  const out = renderInputs(fixture({action: 'completion', stage: 'open'}));
  for (const title of ['Items of this plan', 'Requirements now']) {
    assert.equal(bodyLines(out, title).length, 1, `${title} should be one line`);
    assert.match(section(out, title), /collapsed at this stage; .*govkit start completion p1 --full/);
  }
  assert.match(section(out, 'The plan as it stands'), /The Meaning part as it stands/);
  assert.match(section(out, 'Open findings'), /none/);

  const full = renderInputs(fixture({action: 'completion', stage: 'open', full: true}));
  assert.match(section(full, 'Items of this plan'), /### alpha/);
  assert.match(section(full, 'Requirements now'), /### notes/);
});

test('collapsed headings stay compatible with splitInputs, NAMED_INPUTS and changedInputs', () => {
  const out = renderInputs(fixture({stage: 'meaning', drafted: true}));
  const parts = splitInputs(out);
  for (const title of ['Capabilities', 'Open follow-ups', 'Items of this plan', 'Requirements now']) assert.ok(NAMED_INPUTS.includes(title) || title === 'Items of this plan' || title === 'Requirements now');
  const known = (title) => title === 'Capabilities';
  const changed = changedInputs(parts, known, () => 'h', {action: 'planning', name: 'p1'});
  assert.match(changed, /- Capabilities: unchanged since you were given it/);
  assert.doesNotMatch(changed, /^## Capabilities$/m);
});

test('startRun threads --capability, --request capability tokens and the Phase 2 drafted-meaning stage into start planning output', () => {
  inRepo(repo => {
    seed(repo);
    const f = addFollowUp(ctx(repo), {for: 'notes', summary: 'Scope the notes follow-up', why: 'it matters', seen: 'seen in test', owner: 'yes'});
    const byCap = start(ctx(repo, {GOVKIT_SESSION: 's1'}), {action: 'planning', name: 'p1', capability: 'notes'}).output;
    assert.match(section(byCap, 'Open follow-ups'), new RegExp(`- ${f.id} \\[owner\\] · for notes · Scope the notes follow-up`));
    const noCap = start(ctx(repo, {GOVKIT_SESSION: 's2'}), {action: 'planning', name: 'p1', fresh: true}).output;
    assert.doesNotMatch(section(noCap, 'Open follow-ups'), new RegExp(`- ${f.id} \\[owner\\]`));
    const byRequest = start(ctx(repo, {GOVKIT_SESSION: 's3'}), {action: 'planning', name: 'p1', fresh: true, request: 'Please tidy notes.'}).output;
    assert.match(section(byRequest, 'Open follow-ups'), new RegExp(`- ${f.id} \\[owner\\] · for notes · Scope the notes follow-up`));
  });
  inRepo(repo => {
    seed(repo);
    approveIntent(repo, {items: {alpha: {}}});
    const c = ctx(repo, {GOVKIT_SESSION: 's4'});
    start(c, {action: 'planning', name: 'p1'});
    rateStartingItems(c, 'p1');
    draftPlan(c, {name: 'p1', items: 'alpha'});
    const out = start(ctx(repo, {GOVKIT_SESSION: 's5'}), {action: 'planning', name: 'p1'}).output;
    assert.match(out, /- Stage: meaning/);
    assert.match(section(out, 'Capabilities'), /collapsed at this stage/);
  });
});

// The records branch and saved start determine both the reads and what a second session sees.
test('Phase 1 shortlists open follow-ups: capped ad-hoc matches vs wanted item and explicit IDs', () => inRepo(repo => {
  const base = seed(repo);
  const row = (id, {summary = 'unrelated', seen = '', cap = 'new', status = 'open', by = 'agent', date = '2026-01-01'} = {}) => ({
    path: `follow-ups/${id}.md`, content: `# ${summary}\n\n## What was seen\n${seen}\n\n${foot('follow-up', 'follow-ups', {summary, status}).replace('- date: 2026-01-01', `- date: ${date}`)}- for: ${cap}\n- raised-by: ${by}\n`,
  });
  commitRecords({repo, message: 'scope', files: [
    row('a-cap', {cap: 'notes'}), row('b-path', {seen: 'See `lib/cache.mjs`.'}),
    row('c-terms', {summary: 'Broker', seen: 'RETRY'}), row('d-agent', {cap: 'notes'}),
    row('e-overflow', {cap: 'notes'}), row('z-owner', {cap: 'notes', by: 'owner'}),
    row('aa-near', {seen: 'the broker in lib/cache.mjs.bak', by: 'owner'}),
    row('ab-closed', {cap: 'notes', status: 'done'}), row('ac-offer', {cap: 'notes', status: 'offered'}),
    row('z-path-owner', {summary: 'lib/cache.mjs', by: 'owner'}),
    row('z-terms-owner', {summary: 'Broker retry', by: 'owner'}),
    row('cap-z-new', {cap: 'notes', date: '2026-12-03'}),
    row('cap-tie-b', {cap: 'notes', date: '2026-12-02'}), row('cap-tie-a', {cap: 'notes', date: '2026-12-02'}),
    row('u-unrelated', {cap: 'other', summary: 'Garden notes'}),
    {path: 'items/alpha.md', content: itemRecord('alpha', {base}).replace('## Follow-ups taken up\nnone', '## Follow-ups taken up\n- aa-near\n- d-agent (answered elsewhere)')},
  ]});
  let session = 0;
  const run = (name, request, full = false) => start(ctx(repo, {GOVKIT_SESSION: `session-${++session}`}), {action: 'planning', name, request, full, capability: 'notes'});
  const check = ({output}, ids, omitted) => {
    const block = section(output, 'Open follow-ups');
    assert.deepEqual([...block.matchAll(/^- ([\w-]+)/gm)].map(m => m[1]), ids);
    assert.match(block, new RegExp(`\\b${omitted}\\b.*govkit follow-up list --status open`));
    assert.ok(!output.includes('ac-offer'));
  };
  const trace = join(repo, '.git', 'reads.log'), old = process.env.GIT_TRACE;
  try {
    process.env.GIT_TRACE = trace;
    for (const [name, request, ids] of [['p1', 'Item: alpha', ['aa-near']], ['p2', 'Follow-ups: aa-near, b-path', ['aa-near', 'b-path']], ['p3', 'aa-near b-path', ['aa-near', 'b-path']]]) {
      const first = run(name, request);
      check(first, ids, 13 - ids.length);
      assert.ok(!readFileSync(join(first.dir, '.start.json'), 'utf8').includes(request));
      check(run(name, undefined, true), ids, 13 - ids.length);
    }
    assert.doesNotMatch(readFileSync(trace, 'utf8'), /:follow-ups\/a-cap\.md/);
  } finally {
    if (old === undefined) delete process.env.GIT_TRACE; else process.env.GIT_TRACE = old;
  }
  for (const request of ['Item: missing', 'Follow-ups: aa-near, missing', 'aa-near, missing']) assert.throws(() => run('bad', request), /missing/);
  for (const full of [false, true]) check(run('discover', 'The BROKER-retry in lib/cache.mjs', full), ['z-path-owner', 'z-terms-owner', 'z-owner', 'b-path', 'c-terms', 'cap-z-new', 'cap-tie-a', 'cap-tie-b'], 5);
}));

test('ref-aware start inputs resolve both change.md and legacy plan.md for completed, open, and active plans', () => inRepo(repo => {
  seed(repo);
  // Completed plans on default branch: one change.md and one legacy plan.md.
  for (const [name, rel, item, text] of [
    ['done-change', 'plans/done-change/change.md', 'alpha', CHANGE_PLAN('done-change', ['alpha'], 'Items: alpha')],
    ['done-legacy', 'plans/done-legacy/plan.md', 'beta', PLAN.replace('Items: alpha', 'Items: beta')],
  ]) {
    mkdirSync(join(repo, 'plans', name), {recursive: true});
    writeFileSync(join(repo, rel), text);
    writeFileSync(join(repo, 'plans', name, 'ledger.md'), `entry: 1\nkind: completion\nrecord: plan-ledger\nplan: ${name}\naction: completion\nroute: accepted\ndate: 2026-12-14\nsession: s1\nauthority: yes\nbase: abc\nsummary: done\noutcome: accepted\n\n## Scenarios\nnone\n`);
  }
  git(repo, 'add', 'plans');
  git(repo, 'commit', '-q', '-m', 'completed plans');
  assert.deepEqual(deliveredIds(repo, 'HEAD').sort(), ['alpha', 'beta']);

  // Open plans on change/<name> branches: one change.md and one legacy plan.md.
  for (const [name, rel, text] of [
    ['open-change', 'plans/open-change/change.md', CHANGE_PLAN('open-change', ['gamma'], 'Items: gamma')],
    ['open-legacy', 'plans/open-legacy/plan.md', PLAN.replace('Items: alpha', 'Items: delta')],
  ]) {
    const wt = join(repo, '.govkit', 'worktrees', name);
    git(repo, 'worktree', 'add', '-q', '-b', `change/${name}`, wt);
    mkdirSync(join(wt, 'plans', name), {recursive: true});
    writeFileSync(join(wt, rel), text);
    git(wt, 'add', rel);
    git(wt, 'commit', '-q', '-m', `open ${name}`);
  }
  const open = openPlans(repo);
  assert.deepEqual(open.find(p => p.plan === 'open-change')?.items, ['gamma']);
  assert.deepEqual(open.find(p => p.plan === 'open-legacy')?.items, ['delta']);

  const wtChange = join(repo, '.govkit', 'worktrees', 'open-change');
  const wtLegacy = join(repo, '.govkit', 'worktrees', 'open-legacy');
  assert.match(planText(wtChange, 'open-change'), /^# Intent/m);
  assert.match(planText(wtLegacy, 'open-legacy'), /^# Plan: p1/m);
  assert.match(inputsBlock(ctx(wtChange), {name: 'open-change', label: 'plan open-change'}, 'execute', {action: 'execute', why: 'open'}, null, {items: ['gamma']}), /Path: .*plans\/open-change\/change\.md/);
  assert.match(inputsBlock(ctx(wtLegacy), {name: 'open-legacy', label: 'plan open-legacy'}, 'execute', {action: 'execute', why: 'open'}, null, {items: ['delta']}), /Path: .*plans\/open-legacy\/plan\.md/);
}));
