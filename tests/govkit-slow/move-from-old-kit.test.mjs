// The move from the old kit (.agents/skills/move-from-old-kit/move.mjs): survey, check, apply and finish, on scratch old-kit projects
// built inline, and a scratch kit repository (a tagged copy of this checkout's govkit/). Every scratch folder and worktree is removed
// at the end, failure included, and a guard fails the run naming any entry left behind. Retire with the skill, after the fifth project.
import {test, describe, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, cpSync, writeFileSync, readFileSync, existsSync, mkdirSync, readdirSync, statSync, chmodSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {survey, surveyText, check, apply, finish, worker, readSpec, policySection, withoutPolicySection, rewritePatterns, OLD_BEGIN, OLD_END, BRANCH} from '../../.agents/skills/move-from-old-kit/move.mjs';
import {parseRequirements} from '../../govkit/bin/lib/plan.mjs';
import {listRecords, readRecord} from '../../govkit/bin/lib/store.mjs';
import {followUpsOf} from '../../govkit/bin/lib/follow-up.mjs';

const here = join(import.meta.dirname, '..', '..'), MOVE = join(here, '.agents', 'skills', 'move-from-old-kit', 'move.mjs');
const PREFIX = `mfok-${process.pid}-`;
const git = (cwd, ...a) => execFileSync('git', ['-C', cwd, ...a], {encoding: 'utf8'});
const scratch = [];
const mk = () => { const d = mkdtempSync(join(tmpdir(), PREFIX)); scratch.push(d); return d; };
const put = (root, rel, text, mode) => { const f = join(root, rel); mkdirSync(dirname(f), {recursive: true}); writeFileSync(f, text); if (mode) chmodSync(f, mode); };
const tree = (dir, skip = ['.git', '.govkit']) => { const out = {}; const walk = (d, rel) => { for (const n of readdirSync(d).sort()) { if (!rel && skip.includes(n)) continue; const f = join(d, n), r = rel ? `${rel}/${n}` : n; if (statSync(f).isDirectory()) walk(f, r); else out[r] = readFileSync(f, 'utf8'); } }; walk(dir, ''); return out; };
const refuses = (fn, re) => assert.throws(fn, e => re.test(e.message) && /\((stop|retry-safe)\)|failed \(stop\)/.test(e.message), `expected a refusal matching ${re}`);

const SPEC_RUNNER = `# runner Specification

## Purpose
Runs commands on the laptop.

## Requirements

### Requirement: Run location
The runner SHALL run a command on the laptop unless local is forced.

#### Scenario: Short command
- **GIVEN** the laptop is up
- **WHEN** a short command runs
- **THEN** it runs on the laptop
- **AND** the last line says so

#### Scenario: Forced local
- **WHEN** REMOTE_TEST_LOCAL=1 is set
- **AND** nothing else is set
- **THEN** the command runs locally

### Requirement: Run location line
The last line SHALL say where the command ran.

#### Scenario: Line
- **WHEN** a command ran
- **THEN** the last line names the place

### Requirement: Exit codes
The runner SHALL exit with the command's code.

#### Scenario: Code
- **WHEN** the command exits 3
- **THEN** the runner exits 3
`;
const SPEC_REPORTING = `# reporting Specification

## Purpose
Reports what ran.

## Requirements

### Requirement: Report line
The report SHALL name the place the command ran.

#### Scenario: Report
- **WHEN** a report is printed
- **THEN** it names the place

### Requirement: Old thing
The report SHALL mention the retired laptop.

#### Scenario: Old
- **WHEN** the retired laptop ran
- **THEN** it is mentioned
`;
const OLD_AGENTS = `${OLD_BEGIN}\nOld rules that mention osgk.\nMore old rules.\n${OLD_END}\n\n# My project\n\nOur own text, kept as written.\n`;
const KIT_LIST = '.openspec-kit/\n.agents/skills/osgk-*/\nosgk\nosgk.cmd\n.pi/extensions/osgk.ts\n';
const MANAGED = ['.openspec-kit/framework.md', '.openspec-kit/distribution.txt', '.agents/skills/osgk-plan/SKILL.md', 'osgk', 'osgk.cmd', '.pi/extensions/osgk.ts'];

// An old-kit project: the old kit's listed files, its extras, a settings file, its block, two overlapping specs, an archived change, a change folder,
// a merged and an unmerged change/ branch, a live roadmap, two open proposals and the project's own files.
function oldProject() {
  const d = mk();
  git(d, 'init', '-q', '-b', 'main'); git(d, 'config', 'user.name', 'T'); git(d, 'config', 'user.email', 't@example.com');
  put(d, '.openspec-kit/distribution.txt', KIT_LIST);
  put(d, '.openspec-kit/install-state.json', JSON.stringify({release: {tag: 'v2.5.8'}, managedFiles: MANAGED.map(path => ({path}))}));
  put(d, '.openspec-kit/framework.md', 'the old framework\n'); put(d, '.openspec-kit/local-note.txt', 'a file of the project, inside the old kit folder\n');
  put(d, '.agents/skills/osgk-plan/SKILL.md', 'plan skill\n'); put(d, 'osgk', '#!/bin/sh\n', 0o755); put(d, 'osgk.cmd', '@echo off\n'); put(d, '.pi/extensions/osgk.ts', '// ext\n');
  put(d, '.agents/skills/openspec-explore/SKILL.md', 'explore\n'); put(d, '.agents/skills/.openspec-target', 'codex\n');
  put(d, '.osgk/integration-check.yaml', 'version: 1\ncommand: [uv, run, release]\ntimeout: 600\n');
  put(d, 'AGENTS.md', OLD_AGENTS); put(d, 'README.md', 'Run it with osgk when needed.\n'); put(d, 'src/app.py', 'print(1)\n');
  put(d, 'openspec/config.yaml', 'schema: x\n'); put(d, 'openspec/specs/runner/spec.md', SPEC_RUNNER); put(d, 'openspec/specs/reporting/spec.md', SPEC_REPORTING);
  put(d, 'openspec/changes/archive/2026-01-01-first/proposal.md', 'done\n'); put(d, 'openspec/changes/live-one/proposal.md', 'in progress\n');
  put(d, 'roadmaps/plan-a/roadmap.md', '# plan a\n'); put(d, 'roadmaps/archive/old/roadmap.md', '# old\n');
  put(d, 'improvements/features/idea/improvement.md', '# idea\n'); put(d, 'improvements/features/idea-b/improvement.md', '# idea b\n');
  git(d, 'add', '-A'); git(d, 'commit', '-q', '-m', 'first');
  git(d, 'branch', 'change/merged-one');
  git(d, 'checkout', '-q', '-b', 'change/open-one'); put(d, 'src/more.py', 'print(2)\n'); git(d, 'add', '-A'); git(d, 'commit', '-q', '-m', 'work'); git(d, 'checkout', '-q', 'main');
  return d;
}
const CAP = (name, what) => `### ${name}
- **What it is:** ${what}
- **Why it exists:** So that agents can rely on it.
- **Who uses it, and for what:** Agents, to run tests.
- **Scope:** Running and reporting / everything else
- **Success:** Nobody asks where a command ran.
`;
const GOOD = `# Proposal

## Capabilities

${CAP('remote-runner', 'Runs a command on the laptop and says where it ran.')}
${CAP('exit-codes', 'Gives the command\'s exit code back.')}
## Requirements
- \`runner/Run location\` → remote-runner
- \`runner/Run location line\` → remote-runner
- \`reporting/Report line\` → remote-runner
- \`runner/Exit codes\` → exit-codes
- \`reporting/Old thing\` → dropped: the retired laptop no longer exists

## Out of date
- \`reporting/Old thing\` · drop: the retired laptop no longer exists
- \`runner/Exit codes\` · correct: The runner SHALL exit with the command's code, or 1 when it cannot run it.

## Wants
- \`roadmaps/plan-a\` · keep · for: remote-runner · Add the retry step
- \`improvements/features/idea\` · keep · for: new · Idea of faster sync
- \`improvements/features/idea-b\` · drop · Second idea · why: overtaken by the first

## Changes in flight
- \`live-one\` · parked · for: remote-runner · owner: "park it, I will come back"
- \`open-one\` · parked · for: new · owner: "park this too"

## Architect review
- by: claude-bridge/claude-fable-5-2 · high
- Joined runner and reporting into remote-runner: both answer where a command ran.

## Settings
- check: ["uv","run","release"] · timeout 600
`;
const withProposal = (p, text = GOOD) => { put(p, '.govkit/move/proposal.md', text); return p; };
const variant = (from, to) => { assert.ok(GOOD.includes(from), `the good proposal has "${from}"`); return GOOD.replace(from, to); };

// A fake Paseo: logs each call to FAKE_PASEO_LOG and reports the folders in FAKE_PASEO_RUNNING (JSON) as running agents.
const FAKE = `#!${process.execPath}
const fs = require('fs'), a = process.argv.slice(2), at = k => a[a.indexOf(k) + 1];
if (process.env.FAKE_PASEO_LOG) fs.appendFileSync(process.env.FAKE_PASEO_LOG, JSON.stringify(a) + '\\n');
const out = a[0] === 'ls' ? JSON.parse(process.env.FAKE_PASEO_RUNNING || '[]').map(cwd => ({status: 'running', cwd}))
  : a[0] === 'project' && a[1] === 'ls' ? [] : a[0] === 'project' ? {projectId: 'p1'}
  : a[0] === 'workspace' && a[1] === 'ls' ? [] : a[0] === 'workspace' ? {workspaceId: 'w1'}
  : a[0] === 'run' ? {id: 'a1', cwd: at('--cwd')} : a[0] === 'agent' ? null : {};
if (out !== null) process.stdout.write(JSON.stringify(out));
`;
let kit, fakePaseo;
// Govkit's launcher runs Paseo with this process's environment, so the fake's settings go there for the length of one call.
const withEnv = (vars, fn) => { Object.assign(process.env, vars); try { return fn(); } finally { for (const k of Object.keys(vars)) delete process.env[k]; } };
before(() => {
  fakePaseo = join(mk(), 'paseo'); put(dirname(fakePaseo), 'paseo', FAKE, 0o755); process.env.GOVKIT_PASEO_CLI = fakePaseo; delete process.env.FAKE_PASEO_RUNNING;
  kit = mk(); git(kit, 'init', '-q', '-b', 'main'); git(kit, 'config', 'user.name', 'T'); git(kit, 'config', 'user.email', 't@example.com');
  cpSync(join(here, 'govkit'), join(kit, 'govkit'), {recursive: true});
  git(kit, 'add', '-A'); git(kit, 'commit', '-q', '-m', 'kit'); git(kit, 'tag', '-a', 'govkit-v0.1.0', '-m', 'one');
});
after(() => {
  for (const d of scratch) {
    if (existsSync(join(d, '.git'))) spawnSync('git', ['-C', d, 'worktree', 'prune']);
    rmSync(d, {recursive: true, force: true});
  }
  const left = readdirSync(tmpdir()).filter(n => n.startsWith(PREFIX));
  assert.deepEqual(left, [], `scratch entries left behind: ${left.join(', ')}`);
});

describe('survey', () => {
  test('lists what an old-kit project holds, writes nothing, and refuses what is not one', () => {
    const p = oldProject();
    const before = {tree: tree(p), status: git(p, 'status', '--porcelain'), branches: git(p, 'branch', '--list'), worktrees: git(p, 'worktree', 'list'), refs: git(p, 'for-each-ref')};
    const S = survey(p), out = surveyText(S);
    assert.deepEqual({tree: tree(p), status: git(p, 'status', '--porcelain'), branches: git(p, 'branch', '--list'), worktrees: git(p, 'worktree', 'list'), refs: git(p, 'for-each-ref')}, before, 'the project is as it was');
    assert.ok(!existsSync(join(p, '.govkit')), 'nothing was written in the project');
    assert.match(out, /Old kit: version v2\.5\.8/);
    for (const f of ['.openspec-kit/framework.md', '.agents/skills/osgk-plan/SKILL.md', 'osgk.cmd', '.pi/extensions/osgk.ts']) assert.ok(S.listed.files.includes(f), f);
    assert.deepEqual(S.listed.unrecorded, ['.openspec-kit/local-note.txt'], 'a tracked file the install record does not hold is named apart');
    assert.deepEqual(S.extras, ['.agents/skills/.openspec-target', '.agents/skills/openspec-explore/SKILL.md']);
    assert.match(out, /\.osgk\/integration-check\.yaml: sets .*command = \[uv, run, release\].*timeout = 600/);
    assert.ok(S.block && !S.block.problem && /holds the old block: yes, lines 1 to 4/.test(out));
    assert.deepEqual(S.specs.map(s => [s.name, s.requirements.length]), [['reporting', 2], ['runner', 3]]);
    assert.ok(S.specs[1].requirements.some(r => r.key === 'runner/Run location' && r.scenarios.length === 2));
    const loc = S.specs[1].requirements[0].scenarios;
    assert.deepEqual(loc[0].when, ['given the laptop is up', 'a short command runs'], 'a GIVEN line is carried into the WHEN');
    assert.deepEqual(loc[0].then, ['it runs on the laptop', 'and the last line says so'], 'an AND line follows the THEN it follows');
    assert.deepEqual(loc[1].when, ['REMOTE_TEST_LOCAL=1 is set', 'and nothing else is set'], 'an AND line follows the WHEN it follows');
    assert.deepEqual(S.history, {changes: ['2026-01-01-first'], roadmaps: ['old'], improvements: []}, 'the archives, counted from their own folders');
    assert.deepEqual(S.inFlight.map(c => [c.name, c.folder, c.branch]), [['live-one', 'openspec/changes/live-one', null], ['open-one', null, 'change/open-one']]);
    assert.deepEqual(S.branches.map(b => [b.name, b.ahead, b.worktree]), [['change/merged-one', 0, null], ['change/open-one', 1, null]], 'every change/ branch, merged or not');
    assert.deepEqual(S.roadmaps.map(u => u.key), ['roadmaps/plan-a']); assert.deepEqual(S.proposals.map(u => u.key), ['improvements/features/idea', 'improvements/features/idea-b']);
    assert.deepEqual(S.names.map(n => n.file), ['README.md'], 'a place that names the old kit; the block\'s own lines and the old kit\'s files are not listed');
    assert.match(out, /README\.md\n\s+1: Run it with osgk when needed\./);
    // a change/ branch held by a worktree is named with it
    const wt = join(mk(), 'held'); git(p, 'worktree', 'add', '-q', wt, 'change/open-one');
    try { assert.equal(survey(p).branches[1].worktree, wt); } finally { git(p, 'worktree', 'remove', '--force', wt); }
    // refusals
    refuses(() => survey(mk()), /not-a-checkout-top/);
    const inner = join(p, 'src'); refuses(() => survey(inner), /not-a-checkout-top/);
    const plain = mk(); git(plain, 'init', '-q', '-b', 'main'); refuses(() => survey(plain), /no-old-kit/);
  });

  test('a divider line after a scenario is skipped, and the spec reads equal to the same spec without it', () => {
    const base = '## Purpose\nx\n\n## Requirements\n\n### Requirement: A\nsentence\n\n#### Scenario: s\n- **WHEN** a\n- **THEN** c\n\n';
    const plain = readSpec('d', base + '#### Scenario: t\n- **WHEN** b\n- **THEN** d\n');
    const dived = readSpec('d', base + '---  \n\n#### Scenario: t\n- **WHEN** b\n- **THEN** d\n\n---\n');
    assert.deepEqual(dived.problems, []); assert.deepEqual(dived, plain);
  });
  test('a divider does not hide an OR line or prose after a blank line', () => {
    const r = readSpec('d', '## Purpose\nx\n\n### Requirement: A\ns\n\n#### Scenario: s\n- **WHEN** a\n- **OR** b\n- **THEN** c\n\n---\n\nloose prose\n');
    assert.equal(r.problems.length, 2); assert.match(r.problems[0], /not a bold WHEN, THEN, AND or GIVEN/); assert.match(r.problems[1], /text in a scenario/);
  });
  test('each change/ branch holds work or not by a trial merge into main, and the survey writes nothing into the git store', () => {
    const p = oldProject(), c = (msg, files) => { for (const [f, t] of Object.entries(files)) put(p, f, t); git(p, 'add', '-A'); git(p, 'commit', '-q', '-m', msg); };
    const on = (b, fn) => { git(p, 'checkout', '-q', b); fn(); git(p, 'checkout', '-q', 'main'); };
    for (const b of ['merge-only', 'squashed', 'moved-on', 'real', 'evil', 'conflict']) git(p, 'branch', `change/${b}`);
    on('change/squashed', () => c('sq', {'src/sq.py': 'sq\n'})); on('change/moved-on', () => c('mo', {'src/mo.py': 'mo\n'}));
    on('change/real', () => c('real', {'src/real.py': 'real\n'})); on('change/conflict', () => c('theirs', {'src/app.py': 'print(\'theirs\')\n'}));
    c('main moves', {'src/app.py': 'print(\'main\')\n', 'src/sq.py': 'sq\n'}); c('main squashed mo', {'src/mo.py': 'mo\n'}); c('main moves on', {'src/later.py': 'later\n'});
    on('change/merge-only', () => git(p, 'merge', '-q', '--no-ff', '-m', 'merge main', 'main'));
    on('change/evil', () => { git(p, 'merge', '-q', '--no-ff', '--no-commit', 'main'); put(p, 'src/hand.py', 'hand\n'); git(p, 'add', '-A'); git(p, 'commit', '-q', '-m', 'merge with a hand-made file'); });
    git(p, 'checkout', '-q', '--orphan', 'change/unrelated'); git(p, 'rm', '-rq', '--cached', '.'); put(p, 'other.txt', 'x\n'); git(p, 'add', 'other.txt'); git(p, 'commit', '-q', '-m', 'unrelated');
    git(p, 'checkout', '-q', '-f', 'main'); git(p, 'clean', '-fdq');
    const objects = () => execFileSync('find', [join(p, '.git', 'objects'), '-type', 'f'], {encoding: 'utf8'}).split('\n').sort().join('\n'), before = objects();
    const S = survey(p), v = Object.fromEntries(S.branches.map(b => [b.name.slice(7), b.work]));
    assert.equal(objects(), before, 'the trial merges wrote nothing into the project\'s store');
    assert.deepEqual(v, {'merge-only': false, squashed: false, 'moved-on': false, 'merged-one': false, 'open-one': true, real: true, evil: true, conflict: true, unrelated: true});
    const by = n => S.branches.find(b => b.name === `change/${n}`);
    assert.equal(by('unrelated').files, null, 'unrelated history: the file count is unknown'); assert.equal(by('real').files, 1);
    assert.deepEqual(S.inFlight.map(x => x.name), ['conflict', 'evil', 'live-one', 'open-one', 'real', 'unrelated'], 'a branch that holds nothing is not in flight');
    const out = surveyText(S);
    assert.match(out, /change\/merge-only · 1 commit\(s\), and a merge into main would change nothing/); assert.match(out, /change\/merged-one · merged into main/);
    assert.match(out, /change\/real · 1 commit\(s\) and 1 file\(s\) not on main/); assert.match(out, /change\/unrelated · 1 commit\(s\) and an unknown number of file\(s\) not on main/);
  });
  test('a spec the move cannot rewrite is named, and every later step refuses the project', () => {
    const r = readSpec('odd', '## Purpose\nx\n\n## Requirements\n\n### Requirement: A\nsentence\n\n#### Scenario: s\n- **WHEN** a\n- **MAYBE** b\n- **THEN** c\n\n#### Scenario: t\n- **WHEN** only a when\n');
    assert.equal(r.problems.length, 2); assert.match(r.problems[0], /not a bold WHEN, THEN, AND or GIVEN/); assert.match(r.problems[1], /no THEN/);
    const p = oldProject(); put(p, 'openspec/specs/odd/spec.md', '## Purpose\nx\n\n### Requirement: A\ns\n\n#### Scenario: s\n- **AND** first\n- **THEN** c\n'); git(p, 'add', '-A'); git(p, 'commit', '-q', '-m', 'odd');
    const S = survey(p);
    assert.equal(S.unreadable.length, 1); assert.match(surveyText(S), /THE MOVE CANNOT REWRITE[\s\S]*openspec\/specs\/odd\/spec\.md[\s\S]*an AND line comes before/);
    withProposal(p);
    for (const step of [() => check(p), () => apply(p, {kit}), () => finish(p, {owner: 'yes'})]) refuses(step, /unreadable-spec/);
  });
});

describe('check', () => {
  test('accepts a proposal that merges the two overlapping specs and drops one requirement, and prints the one ask', () => {
    const p = withProposal(oldProject()), r = check(p);
    for (const re of [/remote-runner\n\s+What it is: Runs a command on the laptop/, /Why it exists: So that agents can rely on it\./, /Success: Nobody asks where a command ran\./, /Requirements \(3\):\n\s+- from reporting: 1 of 2: Report line\n\s+- from runner: 2 of 3: Run location; Run location line/, /The architect review \(claude-bridge\/claude-fable-5-2 · high\) changed and checked:\n\s+- Joined runner and reporting/, /No agent is running in the project/,
      /Old specs merged or split: reporting → remote-runner \+ \(dropped\); runner → remote-runner \+ exit-codes\./, /- reporting\/Old thing: the retired laptop no longer exists/, /- reporting\/Old thing: drop \(the retired laptop no longer exists\)/,
      /runner\/Exit codes: correct \(The runner SHALL exit/, /roadmaps\/plan-a → keep, for remote-runner: Add the retry step \[history\/roadmaps\/plan-a\/roadmap\.md\]/, /improvements\/features\/idea-b → drop \(overtaken by the first\)/,
      /live-one \(for remote-runner\): "park it, I will come back"/, /\.openspec-kit\/local-note\.txt/, /\.agents\/skills\/openspec-explore\/SKILL\.md/, /\.osgk\/ is kept whole under history/, /check before a merge, \["uv","run","release"\]/,
      /Branches to be deleted \(1\)[\s\S]*change\/merged-one \(last commit [0-9a-f]{40} /, /Branches to be renamed \(1\)[\s\S]*change\/open-one → old-kit\/open-one/, /README\.md \(1 line\)/, /\nSay yes to the move exactly as proposed above/]) assert.match(r.output, re);
    assert.ok(!existsSync(join(p, 'capabilities')), 'check writes nothing');
  });

  test('refuses each broken rule, naming what is wrong', () => {
    const p = withProposal(oldProject()), cases = [
      ['a requirement placed twice', variant('- `runner/Exit codes` → exit-codes\n', '- `runner/Exit codes` → exit-codes\n- `runner/Exit codes` → remote-runner\n'), /runner\/Exit codes is placed 2 times/],
      ['a requirement placed nowhere', variant('- `runner/Run location line` → remote-runner\n', ''), /runner\/Run location line is placed nowhere and not dropped/],
      ['a requirement dropped with no reason', variant('dropped: the retired laptop no longer exists', 'dropped'), /reporting\/Old thing is dropped with no reason/],
      ['a purpose part missing', variant('- **Success:** Nobody asks where a command ran.\n', ''), /remote-runner has no purpose text for: Success/],
      ['a name the kit does not accept', variant('### exit-codes', '### Exit Codes').replace('→ exit-codes', '→ Exit Codes'), /"Exit Codes" is not accepted/],
      ['a requirement placed in a capability not defined', variant('→ exit-codes', '→ nowhere-defined'), /goes to "nowhere-defined"/],
      ['a live roadmap not accounted for', variant('- `roadmaps/plan-a` · keep · for: remote-runner · Add the retry step\n', ''), /live roadmap roadmaps\/plan-a is not accounted for/],
      ['an open proposal not accounted for', variant('- `improvements/features/idea` · keep · for: new · Idea of faster sync\n', ''), /open proposal improvements\/features\/idea is not accounted for/],
      ['a kept want with no capability', variant('keep · for: new', 'keep'), /improvements\/features\/idea is kept but names no capability/],
      ['a change in flight neither finished nor parked', variant('- `open-one` · parked · for: new · owner: "park this too"\n', ''), /change in flight open-one is neither finished nor parked/],
      ['a branch with work names its size and the three ways out', variant('- `open-one` · parked · for: new · owner: "park this too"\n', ''), /open-one[^\n]*holds 1 commit\(s\) and 1 file\(s\)[^\n]*finish it under the old kit[^\n]*park it[^\n]*delete the branch on their yes and run the survey again/],
      ['a change called finished that is still in flight', variant('`open-one` · parked · for: new · owner: "park this too"', '`open-one` · finished'), /change open-one is still in flight/],
      ['a parked change with no owner words', variant('owner: "park this too"', 'owner: '), /open-one is parked with no owner words/],
      ['an out-of-date drop that is placed', variant('- `reporting/Old thing` → dropped: the retired laptop no longer exists', '- `reporting/Old thing` → remote-runner'), /reporting\/Old thing is recommended "drop" but is placed in remote-runner/],
      ['a settings check that .osgk/ does not set', variant('timeout 600', 'timeout 5'), /not the one \.osgk\/integration-check\.yaml sets/],
      ['no architect review', variant('## Architect review\n- by: claude-bridge/claude-fable-5-2 · high\n- Joined runner and reporting into remote-runner: both answer where a command ran.\n\n', ''), /no "## Architect review" section/],
      ['an architect review that says nothing', variant('- Joined runner and reporting into remote-runner: both answer where a command ran.\n', ''), /needs a line "- by: <model> · <effort>" and at least one line/],
      ['a whole spec the survey does not list', variant('## Requirements\n', '## Requirements\n- `nosuch/*` → remote-runner\n'), /places the whole spec "nosuch"/],
      ['a merge into a dropped requirement', variant('- `runner/Run location line` → remote-runner', '- `runner/Run location line` → merged into: `reporting/Old thing`'), /merged into reporting\/Old thing, which is dropped/],
      ['a want found during the move that is dropped', variant('## Wants\n', '## Wants\n- `new` · drop · Something · why: no\n'), /"new"\) can only be kept/],
      ['a line the proposal cannot read', variant('## Requirements\n', '## Requirements\n- runner/Exit codes goes somewhere\n'), /proposal line \d+: not "- `<spec>\/<requirement>` →/],
    ];
    for (const [name, text, re] of cases) { put(p, '.govkit/move/proposal.md', text); assert.throws(() => check(p), e => /check-refused \(stop\)/.test(e.message) && re.test(e.message), name); }
    withProposal(p);
    const wt = join(mk(), 'held'); git(p, 'worktree', 'add', '-q', wt, 'change/open-one');
    try { assert.throws(() => check(p), e => /change\/open-one is checked out in the worktree .*held: remove that worktree first/.test(e.message), 'a change/ branch held by a worktree'); } finally { git(p, 'worktree', 'remove', '--force', wt); }
    rmSync(join(p, '.govkit', 'move', 'proposal.md')); refuses(() => check(p), /no-proposal/);
  });
});

describe('apply', () => {
  test('moves the project on its own branch in a worktree of its own and commits nothing', () => {
    const p = withProposal(oldProject()), before = {tree: tree(p), branch: git(p, 'branch', '--show-current'), tip: git(p, 'rev-parse', 'main'), count: git(p, 'rev-list', '--all', '--count')};
    const r = apply(p, {kit}), W = join(p, '.govkit', 'worktrees', BRANCH);
    assert.match(r.output, /Nothing is committed/);
    assert.deepEqual({tree: tree(p), branch: git(p, 'branch', '--show-current'), tip: git(p, 'rev-parse', 'main'), count: git(p, 'rev-list', '--all', '--count')}, before, 'the project\'s own checkout and its default branch are as they were');
    assert.equal(git(p, 'rev-parse', BRANCH), before.tip, 'the branch is made from the default branch and holds no commit of its own');
    assert.equal(git(W, 'branch', '--show-current').trim(), BRANCH);
    for (const f of ['.openspec-kit', 'osgk', 'osgk.cmd', '.pi/extensions/osgk.ts', '.agents/skills/osgk-plan', '.agents/skills/openspec-explore', '.agents/skills/.openspec-target', '.openspec-kit/local-note.txt']) assert.ok(!existsSync(join(W, f)), `${f} is gone`);
    for (const f of ['README.md', 'src/app.py']) assert.equal(readFileSync(join(W, f), 'utf8'), before.tree[f], `${f} is as it was`);
    const agents = readFileSync(join(W, 'AGENTS.md'), 'utf8');
    assert.ok(!agents.includes(OLD_BEGIN) && !agents.includes(OLD_END) && !agents.includes('Old rules'), 'the old block is gone');
    assert.ok(agents.startsWith('<!-- BEGIN GOVKIT STATIC RULES') && agents.endsWith('\n# My project\n\nOur own text, kept as written.\n'), 'the project\'s own text is kept exactly, after the govkit block');
    assert.ok(existsSync(join(W, 'govkit', 'install.json')) && existsSync(join(W, 'bin', 'govkit')), 'govkit is installed');
    assert.match(readFileSync(join(W, 'govkit.yaml'), 'utf8'), /^check:\n  command: \["uv","run","release"\]\n  timeout: 600$/m);
    // history, byte for byte
    for (const n of ['openspec', 'roadmaps', 'improvements', '.osgk']) {
      const was = Object.fromEntries(Object.entries(before.tree).filter(([k]) => k.startsWith(`${n}/`)).map(([k, v]) => [`history/${k}`, v]));
      const now = Object.fromEntries(Object.entries(tree(W)).filter(([k]) => k.startsWith(`history/${n}/`)));
      assert.deepEqual(now, was, n); assert.ok(!existsSync(join(W, n)), `${n} is no longer at the top`);
    }
    // the capability files, read with the kit's own reader
    const S = survey(p), reqs = new Map(S.specs.flatMap(s => s.requirements).map(q => [q.key, q]));
    const read = n => parseRequirements(readFileSync(join(W, 'capabilities', `${n}.md`), 'utf8'));
    const runner = read('remote-runner'), exits = read('exit-codes');
    assert.equal(runner.title, 'remote-runner');
    assert.deepEqual(runner.requirements.map(q => [q.n, q.name]), [[1, 'Report line'], [2, 'Run location'], [3, 'Run location line']]);
    assert.deepEqual(exits.requirements.map(q => [q.n, q.name, q.sentence]), [[1, 'Exit codes', 'The runner SHALL exit with the command\'s code, or 1 when it cannot run it.']], 'a corrected requirement carries its corrected text');
    const same = (got, key) => assert.deepEqual(got.scenarios.map(s => [s.name, s.when, s.then]), reqs.get(key).scenarios.map(s => [s.name, s.when, s.then]), `${key}: every scenario line is kept`);
    same(runner.requirements[0], 'reporting/Report line'); same(runner.requirements[1], 'runner/Run location'); same(runner.requirements[2], 'runner/Run location line'); same(exits.requirements[0], 'runner/Exit codes');
    assert.ok(runner.requirements.every(q => q.plan === null), 'no plan mark');
    const all = readFileSync(join(W, 'capabilities', 'remote-runner.md'), 'utf8') + readFileSync(join(W, 'capabilities', 'exit-codes.md'), 'utf8');
    assert.equal((all.match(/### Requirement:/g) ?? []).length, 4, 'each placed requirement once'); assert.ok(!/Old thing|retired laptop/.test(all), 'a dropped requirement nowhere');
    assert.notEqual(git(W, 'status', '--porcelain').trim(), '', 'the worktree holds uncommitted changes');
  });

  test('refuses on a dirty tree, an existing branch, a failing proposal and a change not parked; a failed step says how to undo it', () => {
    const dirty = withProposal(oldProject()); put(dirty, 'src/app.py', 'print(99)\n');
    refuses(() => apply(dirty, {kit}), /dirty-tree/); assert.equal(git(dirty, 'branch', '--list', BRANCH).trim(), '');
   
    const twice = withProposal(oldProject()); apply(twice, {kit}); refuses(() => apply(twice, {kit}), /branch-exists/);
    const notParked = withProposal(oldProject(), variant('- `live-one` · parked · for: remote-runner · owner: "park it, I will come back"\n', ''));
    refuses(() => apply(notParked, {kit}), /check-refused[\s\S]*live-one is neither finished nor parked/); assert.equal(git(notParked, 'branch', '--list', BRANCH).trim(), '');
    const failing = withProposal(oldProject(), variant('- `runner/Run location line` → remote-runner\n', ''));
    refuses(() => apply(failing, {kit}), /placed nowhere/); assert.equal(git(failing, 'branch', '--list', BRANCH).trim(), '');
    // a step that fails after the worktree is made: the project's checkout and default branch are untouched, and the two commands undo it
    const half = withProposal(oldProject()), tip = git(half, 'rev-parse', 'main'), W = join(half, '.govkit', 'worktrees', BRANCH);
    assert.throws(() => apply(half, {kit: mk()}), e => /apply-failed \(stop\)/.test(e.message) && e.message.includes(`git -C ${half} worktree remove --force ${W}`) && e.message.includes(`git -C ${half} branch -D ${BRANCH}`) && /Done before it failed: made the worktree[^\n]*removed \d+ old-kit files/.test(e.message));
    assert.equal(git(half, 'rev-parse', 'main'), tip); assert.equal(git(half, 'branch', '--show-current').trim(), 'main'); assert.ok(existsSync(join(half, 'osgk')), 'the project\'s own checkout is untouched');
    git(half, 'worktree', 'remove', '--force', W); git(half, 'branch', '-D', BRANCH);
    assert.doesNotThrow(() => apply(half, {kit}), 'after the undo the move can be applied again');
  });
});

describe('publication policy', () => {
  const POLICY = '## Repository publication policy\n\nPolicy: balanced\n\nKeep speculative work local.\n';
  test('the section is found before or after the old block, read, and removed with the rest kept exactly', () => {
    const before = `# My project\n\nOwn text.\n\n${POLICY}\n${OLD_BEGIN}\nold\n${OLD_END}\n`, afterIt = `${OLD_BEGIN}\nold\n${OLD_END}\n\n${POLICY}`;
    assert.equal(policySection(before).policy, 'balanced'); assert.equal(policySection(afterIt).policy, 'balanced');
    assert.equal(withoutPolicySection(before), `# My project\n\nOwn text.\n\n${OLD_BEGIN}\nold\n${OLD_END}\n`);
    assert.equal(withoutPolicySection(afterIt), `${OLD_BEGIN}\nold\n${OLD_END}\n`);
    assert.equal(policySection('# none\n'), null);
    assert.equal(policySection('## Repository publication policy\n\nPolicy: sometimes\n').policy, null, 'a word govkit does not know is not carried');
  });
  test('the move carries it into govkit.yaml, says so in the ask, and removes the section; without one the default stays', () => {
    const p = oldProject();
    put(p, 'AGENTS.md', `# My project\n\nOur own text, kept as written.\n\n${POLICY}\n${OLD_BEGIN}\nOld rules that mention osgk.\n${OLD_END}\n`);
    git(p, 'commit', '-qam', 'policy'); git(p, 'branch', '-f', 'change/merged-one', 'main');
    withProposal(p);
    assert.match(surveyText(survey(p)), /Publication policy in AGENTS\.md: balanced/);
    assert.match(check(p).output, /publication policy "balanced" is carried from AGENTS\.md into govkit\.yaml/);
    apply(p, {kit});
    const W = join(p, '.govkit', 'worktrees', BRANCH);
    assert.match(readFileSync(join(W, 'govkit.yaml'), 'utf8'), /^publication: balanced$/m);
    const agents = readFileSync(join(W, 'AGENTS.md'), 'utf8');
    assert.ok(!/publication policy|Policy: balanced/.test(agents) && agents.includes('# My project\n\nOur own text, kept as written.\n'), 'the section is gone, the own text kept');
    const q = withProposal(oldProject());
    assert.match(check(q).output, /AGENTS\.md sets no publication policy/);
    apply(q, {kit});
    assert.match(readFileSync(join(q, '.govkit', 'worktrees', BRANCH, 'govkit.yaml'), 'utf8'), /^publication: manual$/m);
  });
});

describe('at scale, paths into the old folders, and live work', () => {
  // Whole-spec lines, a merge and a want found during the move; a line-ending rule and code that read the old folders.
  const SCALE = variant('- `runner/Run location` → remote-runner\n- `runner/Run location line` → remote-runner\n', '- `runner/*` → remote-runner\n- `runner/Run location line` → merged into: `runner/Run location`\n')
    .replace('## Wants\n', '## Wants\n- `new` · keep · for: remote-runner · Rewrite the Forced local scenario in plain words\n');
  const withPaths = p => {
    put(p, '.gitattributes', '* text=auto\nopenspec/changes/archive/** -text -eol\n# openspec/ is the old kit\n');
    put(p, 'openspec/changes/archive/2026-01-01-first/crlf.txt', 'one\r\ntwo\r\n');
    put(p, 'src/read.py', 'open("openspec/specs/runner/spec.md")\n'); put(p, 'docs/notes.md', 'See roadmaps/plan-a.\n');
    git(p, 'add', '-A'); git(p, 'commit', '-q', '-m', 'paths'); git(p, 'branch', '-f', 'change/merged-one', 'main');
    return p;
  };
  test('a whole-spec line, a merge and a found want are placed, asked compactly, written and filed', () => {
    const p = withProposal(oldProject(), SCALE), r = check(p).output;
    assert.match(r, /- from runner: 1 of 3: Run location\n/, "a whole-spec line yields to the lines of its own requirements");
    assert.match(r, /Requirements merged into another that states the same rule \(1\)[^\n]*\n\s+- runner\/Run location line into runner\/Run location/);
    apply(p, {kit});
    const cap = parseRequirements(readFileSync(join(p, '.govkit', 'worktrees', BRANCH, 'capabilities', 'remote-runner.md'), 'utf8'));
    const loc = cap.requirements.find(q => q.name === 'Run location');
    assert.deepEqual(loc.scenarios.map(x => x.name), ['Short command', 'Forced local', 'Line'], 'the merged requirement\'s scenario follows the kept one\'s');
    assert.ok(!cap.requirements.some(q => q.name === 'Run location line'), 'the merged requirement is not written on its own');
    const f = finish(p, {owner: 'yes', env: {}});
    const all = followUpsOf(p).map(x => x.summary);
    assert.ok(all.includes('Rewrite the Forced local scenario in plain words'), 'the found want is filed'); assert.equal(f.filed.length, 5, "three wants kept, two changes parked");
  });
  test('rules into the old folders are rewritten so the moved files arrive unchanged; code that reads them is listed and filed', () => {
    assert.equal(rewritePatterns('/openspec/a -text\n!roadmaps/x\n# openspec/ note\n'), '/history/openspec/a -text\n!history/roadmaps/x\n# openspec/ note\n');
    const p = withProposal(withPaths(oldProject())), S = survey(p);
    assert.deepEqual(S.paths.map(x => [x.file, x.kind, x.lines.length]), [['.gitattributes', 'patterns', 1], ['docs/notes.md', 'docs', 1], ['src/read.py', 'code', 1]]);
    const ask = check(p).output;
    assert.match(ask, /Rules rewritten[^\n]*\.gitattributes \(1 line\)/); assert.match(ask, /likely to break after the move \(1 file\(s\)\); one follow-up is filed[^\n]*\n\s+src\/read\.py \(1 line\)/);
    apply(p, {kit});
    assert.equal(readFileSync(join(p, '.govkit', 'worktrees', BRANCH, '.gitattributes'), 'utf8'), '* text=auto\nhistory/openspec/changes/archive/** -text -eol\n# openspec/ is the old kit\n');
    finish(p, {owner: 'yes', env: {}});
    assert.equal(git(p, 'show', `${BRANCH}:history/openspec/changes/archive/2026-01-01-first/crlf.txt`), 'one\r\ntwo\r\n', 'the line endings are kept');
    assert.ok(followUpsOf(p).some(x => /Update the code and settings that still use the old folders/.test(x.summary)));
    // a rule the move cannot rewrite: finish refuses before committing, rather than change a moved file
    const q = withPaths(oldProject()); put(q, '.gitattributes', '* text=auto\nopensp*c/changes/archive/** -text -eol\n'); git(q, 'commit', '-qam', 'odd rule'); git(q, 'branch', '-f', 'change/merged-one', 'main');
    withProposal(q); apply(q, {kit});
    refuses(() => finish(q, {owner: 'yes', env: {}}), /history-changed[\s\S]*crlf\.txt/);
    assert.equal(git(q, 'rev-parse', BRANCH), git(q, 'rev-parse', 'main'), 'nothing was committed');
  });
  test('ignore rules do not hide the moved files: a top-level rule and a nested * rule are forced, an untracked ignored file is not committed', () => {
    // A top-level rule ignores history/; the archive folder's own .gitignore of * ignores everything under it. Its files were tracked by force.
    const p = withProposal(oldProject());
    put(p, '.gitignore', 'history/\n');
    put(p, 'openspec/changes/archive/.gitignore', '*\n'); put(p, 'openspec/changes/archive/2026-01-01-first/forced.txt', 'tracked by force\n');
    git(p, 'add', '-A'); git(p, 'add', '-f', 'openspec/changes/archive'); git(p, 'commit', '-q', '-m', 'ignored files'); git(p, 'branch', '-f', 'change/merged-one', 'main');
    const blobs = (ref, dir) => new Map(git(p, 'ls-tree', '-r', ref, '--', dir).split('\n').filter(Boolean).map(l => { const [meta, path] = l.split('\t'); return [path, meta.split(' ')[2]]; }));
    const was = blobs('main', 'openspec');
    apply(p, {kit});
    // an ignored file in an old folder that nobody tracked: it stays in the worktree and is not committed
    put(join(p, '.govkit', 'worktrees', BRANCH), 'history/openspec/changes/archive/2026-01-01-first/untracked.txt', 'ignored and untracked\n');
    finish(p, {owner: 'yes', env: {}});
    const now = blobs(BRANCH, 'history/openspec');
    assert.ok(was.has('openspec/changes/archive/.gitignore') && was.has('openspec/changes/archive/2026-01-01-first/forced.txt'), 'the ignored files were tracked on main');
    for (const [f, blob] of was) assert.equal(now.get(`history/${f}`), blob, `${f} arrives under history/ with its blob unchanged`);
    assert.ok(!now.has('history/openspec/changes/archive/2026-01-01-first/untracked.txt'), 'an untracked ignored file is not committed');
    // the kit's install appends its own /.govkit/ line to the top-level ignore file; nothing else in it changes
    assert.equal(git(p, 'show', `${BRANCH}:.gitignore`), `${git(p, 'show', 'main:.gitignore')}/.govkit/\n`, 'the top-level ignore file keeps its lines (the kit adds /.govkit/)');
    assert.equal(git(p, 'show', `${BRANCH}:history/openspec/changes/archive/.gitignore`), git(p, 'show', 'main:openspec/changes/archive/.gitignore'), 'the nested ignore file is unchanged');
  });
  test('another worktree stops the check until it is removed or left on the owner\'s words; a running agent stops apply', () => {
    const p = withProposal(oldProject()), wt = join(mk(), 'scratch');
    git(p, 'worktree', 'add', '-q', '--detach', wt, 'main');
    assert.throws(() => check(p), e => /the worktree .*scratch \(detached\) is still there/.test(e.message));
    withProposal(p, GOOD.replace('## Architect review', `## Worktrees\n- \`${wt}\` · leave · owner: "leave my scratch"\n\n## Architect review`));
    assert.match(check(p).output, /Worktrees left as they are, on your words \(1\):\n\s+- .*scratch: "leave my scratch"/);
    withEnv({FAKE_PASEO_RUNNING: JSON.stringify([join(wt, 'sub')])}, () => {
      assert.match(check(p).output, /AGENTS ARE RUNNING in .*scratch\/sub: apply refuses/);
      refuses(() => apply(p, {kit}), /agents-running/);
    });
    git(p, 'worktree', 'remove', '--force', wt);
  });
  test('the worker step starts a visible, detached Paseo session in the project, and writes only the survey', () => {
    const p = withProposal(oldProject()), log = join(mk(), 'log'), env = process.env;
    const r = withEnv({FAKE_PASEO_LOG: log}, () => worker(p, {role: 'architect'}));
    const calls = readFileSync(log, 'utf8').trim().split('\n').map(l => JSON.parse(l)), run = calls.find(c => c[0] === 'run');
    const at = k => run[run.indexOf(k) + 1];
    assert.equal(at('--workspace'), 'w1'); assert.equal(at('--cwd'), p); assert.match(at('--title'), /^architect: mfok-.* move$/);
    assert.deepEqual([at('--provider'), at('--model'), at('--thinking')], ['claude-bridge', 'claude-fable-5-2', 'high']);
    assert.match(run.at(-1), /## Architect review/); assert.ok(calls.some(c => c[0] === 'agent' && c[1] === 'detach' && c[2] === 'a1'), 'detached');
    assert.match(r.output, /Started the architect worker .* detached so that the owner sees it/);
    assert.ok(existsSync(join(p, '.govkit', 'move', 'survey.txt')));
    refuses(() => worker(p, {role: 'grouping', specs: 'runner,nosuch', env}), /bad-specs[\s\S]*nosuch/);
    refuses(() => worker(p, {role: 'boss', env}), /bad-role/);
  });
});

describe('finish', () => {
  test('commits the branch and the records with the owner\'s words, deletes the merged change/ branch, renames the other, removes the worktree and prints the report', () => {
    const p = withProposal(oldProject()), W = join(p, '.govkit', 'worktrees', BRANCH), env = {...process.env, GOVKIT_SESSION: 'test'};
    git(p, 'branch', 'change/empty-one'); put(p, 'src/later.py', 'later\n'); git(p, 'add', 'src/later.py'); git(p, 'commit', '-q', '-m', 'main moves');
    git(p, 'checkout', '-q', 'change/empty-one'); git(p, 'merge', '-q', '--no-ff', '-m', 'merge main', 'main'); git(p, 'checkout', '-q', 'main');
    const tip = git(p, 'rev-parse', 'main'), emptyTip = git(p, 'rev-parse', 'change/empty-one').trim();
    assert.match(check(p).output, /Branches to be renamed \(1\) that hold nothing main lacks[^\n]*\n\s+change\/empty-one → old-kit\/empty-one/);
    refuses(() => finish(p, {owner: 'yes', env}), /no-worktree/);
    const mergedTip = git(p, 'rev-parse', 'change/merged-one').trim(), openTip = git(p, 'rev-parse', 'change/open-one').trim();
    apply(p, {kit});
    refuses(() => finish(p, {owner: '  ', env}), /needs-owner/);
    const edited = GOOD + '\n';   // the proposal changed after apply: the owner approved other text
    put(p, '.govkit/move/proposal.md', edited); refuses(() => finish(p, {owner: 'yes', env}), /proposal-changed/); withProposal(p);
    const words = 'yes, move it as proposed';
    const r = finish(p, {owner: words, env});
    // the branch
    assert.equal(git(p, 'rev-list', '--count', `main..${BRANCH}`).trim(), '1'); assert.equal(git(p, 'rev-parse', 'main'), tip, 'the default branch is where it was');
    assert.match(git(p, 'log', '-1', '--format=%B', BRANCH), new RegExp(`"${words}"`));
    assert.equal(git(p, 'status', '--porcelain', '--', ':!.govkit').trim(), '', 'the project\'s own checkout is clean');
    assert.ok(!existsSync(W) && !git(p, 'worktree', 'list').includes(BRANCH), 'the worktree is removed'); assert.ok(git(p, 'branch', '--list', BRANCH).includes(BRANCH), 'the branch is kept');
    // the change/ branches
    const names = git(p, 'branch', '--format=%(refname:short)').split('\n').filter(Boolean);
    const mergedLast = mergedTip;
    assert.ok(!names.some(n => n.startsWith('change/')) && names.includes('old-kit/open-one') && names.includes('old-kit/empty-one') && !names.includes('old-kit/merged-one'), names.join(','));
    assert.equal(git(p, 'branch', '--list', 'change/merged-one').trim(), '', 'the merged branch is deleted');
    assert.equal(git(p, 'rev-parse', 'old-kit/open-one').trim(), openTip, 'the unmerged branch keeps its commits');
    assert.equal(git(p, 'rev-list', '--count', 'main..old-kit/open-one').trim(), '1', 'nothing in a renamed branch changed');
    // the records
    assert.deepEqual(listRecords(p, 'capabilities').sort(), ['capabilities/exit-codes/purpose.md', 'capabilities/remote-runner/purpose.md']);
    const purpose = readRecord(p, 'capabilities/remote-runner/purpose.md');
    assert.match(purpose, /^# remote-runner\n\n## Purpose\n- \*\*What it is:\*\* Runs a command on the laptop and says where it ran\.\n- \*\*Why it exists:\*\*/);
    assert.match(purpose, new RegExp(`- authority: ${words}\\n`)); assert.match(purpose, /- kind: purpose\n/);
    const ups = followUpsOf(p).sort((a, b) => a.summary.localeCompare(b.summary));
    assert.deepEqual(ups.map(f => [f.summary, f.for, f.status]), [
      ['Add the retry step', 'remote-runner', 'open'], ['Finish the parked change live-one', 'remote-runner', 'open'],
      ['Finish the parked change open-one (branch old-kit/open-one)', 'new capability', 'open'], ['Idea of faster sync', 'new capability', 'open']], 'one for each kept want and parked change, none for the dropped want');
    assert.match(readRecord(p, `follow-ups/${ups[0].id}.md`), new RegExp(`"${words}"`));
    assert.deepEqual([...new Set(ups.map(f => f.seenIn))], ['move-from-old-kit'], 'every follow-up the finish files is seen in the move');
    // the moved branch runs govkit
    const probe = join(mk(), 'probe'); git(p, 'worktree', 'add', '-q', probe, BRANCH);
    try { const v = spawnSync(process.execPath, [join(probe, 'govkit', 'bin', 'govkit.mjs'), 'version'], {cwd: probe, encoding: 'utf8'}); assert.equal(v.status, 0, v.stderr); assert.match(v.stdout, /^govkit-v0\.1\.0 /); assert.match(v.stdout, /match the release/); }
    finally { git(p, 'worktree', 'remove', '--force', probe); }
    // the report
    for (const re of [/^The move of .* is committed on the branch move-to-govkit/, /Moved:\n\s+reporting \(2 requirements\) → remote-runner/, /capability exit-codes: 1 requirements/, /Kept as history, unchanged:\n\s+openspec → history\/openspec/, /\.osgk → history\/\.osgk/,
      /Removed: \d+ item\(s\) of the old kit/, /AGENTS\.md \(the old block only\)/, /Dropped: 1 requirement\(s\) and 1 want\(s\)[\s\S]*requirement reporting\/Old thing: the retired laptop[\s\S]*want improvements\/features\/idea-b: overtaken/,
      new RegExp(`Branches deleted, already merged into main \\(1\\):\\n\\s+change/merged-one · last commit ${mergedLast} `), /Branches renamed \(2\):\n\s+change\/empty-one → old-kit\/empty-one\n\s+change\/open-one → old-kit\/open-one/,
      new RegExp(`renamed branches that hold nothing main lacks \\(1\\); which do you want to keep\\? The others can then be deleted, and a deleted one can be made again from its last commit for about two weeks:\\n\\s+old-kit/empty-one · last commit ${emptyTip} `), /follow-ups kept \(4\)/, /changes parked: live-one, open-one/, /places that name the old kit, not edited: README\.md/, /the merge of move-to-govkit into main, which needs your own yes/,
      /To undo the move before the merge: delete the branch \(git branch -D move-to-govkit\); rename the old-kit\/ branches back[\s\S]*git branch -m old-kit\/open-one change\/open-one[\s\S]*make each deleted branch again at its last commit \(git branch change\/merged-one [0-9a-f]{40}\)[\s\S]*drop the purposes and follow-ups/]) assert.match(r.output, re);
    refuses(() => finish(p, {owner: words, env}), /no-worktree/);
  });

  test('a finish that fails part-way says what it did and how to undo it, and leaves the default branch where it was', () => {
    // A real fault: the records branch is checked out in a second worktree (left on the owner's words), so the records commit refuses.
    const p = oldProject(), rw = join(mk(), 'records'), env = {...process.env, GOVKIT_SESSION: 'test'};
    git(p, 'branch', 'records', 'main'); git(p, 'worktree', 'add', '-q', rw, 'records');
    withProposal(p, GOOD.replace('## Architect review', `## Worktrees\n- \`${rw}\` · leave · owner: "leave the records"\n\n## Architect review`));
    const tip = git(p, 'rev-parse', 'main'), W = join(p, '.govkit', 'worktrees', BRANCH);
    apply(p, {kit});
    let msg = '';
    try { assert.throws(() => finish(p, {owner: 'yes', env}), e => { msg = e.message; return true; }); }
    finally { git(p, 'worktree', 'remove', '--force', rw); }
    assert.match(msg, /^finish-failed \(stop\): /);
    const section = (head, next) => msg.split(`\n${head}\n`)[1].split(`\n${next}`)[0].split('\n').map(l => l.trim());
    const done = section('Done before it failed:', 'To undo it:'), undo = section('To undo it:', 'Then start');
    assert.equal(done.length, 1, msg); assert.match(done[0], new RegExp(`^- committed the move on the branch ${BRANCH} \\([0-9a-f]+\\)$`));
    assert.deepEqual(undo, [`git -C ${p} worktree remove --force ${W}`, `git -C ${p} branch -D ${BRANCH}`]);
    assert.ok(!/Nothing was written/.test(msg) && /start the move again from apply/.test(msg));
    assert.equal(git(p, 'rev-parse', 'main'), tip, 'the default branch is where it was');
    assert.equal(git(p, 'rev-list', '--count', `main..${BRANCH}`).trim(), '1', 'the commit the message names was made');
  });

  test('refuses when the project has changed since apply', () => {
    const p = withProposal(oldProject()), env = {...process.env, GOVKIT_SESSION: 'test'};
    apply(p, {kit}); git(p, 'branch', 'change/late-one');
    refuses(() => finish(p, {owner: 'yes', env}), /survey-changed/);
    assert.ok(existsSync(join(p, '.govkit', 'worktrees', BRANCH)) && git(p, 'branch', '--list', 'change/*').includes('change/open-one'), 'nothing was done');
  });
});

test('the command line prints the survey and refuses a folder that is not an old-kit project', () => {
  const p = oldProject(), r = spawnSync(process.execPath, [MOVE, 'survey', p], {encoding: 'utf8'});
  assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, /^Survey of /);
  const bad = spawnSync(process.execPath, [MOVE, 'survey', mk()], {encoding: 'utf8'});
  assert.equal(bad.status, 1); assert.match(bad.stderr, /not-a-checkout-top \(stop\)/);
  assert.match(spawnSync(process.execPath, [MOVE, 'nonsense', p], {encoding: 'utf8'}).stderr, /unknown-step/);
});

// The refusal codes are fixed tokens that agents match on: every one the helper can give has a row in the guide's table.
test('the guide\'s refusal table has a row for every refusal the helper can give', () => {
  const src = readFileSync(MOVE, 'utf8'), guide = readFileSync(join(dirname(MOVE), 'SKILL.md'), 'utf8');
  const codes = new Set([...src.matchAll(/\bstop\('([a-z][a-z-]*)'/g), ...src.matchAll(/`([a-z][a-z-]*-failed) \(stop\)/g)].map(m => m[1]));
  for (const c of ['check-refused', 'apply-failed', 'finish-failed', 'unknown-step']) assert.ok(codes.has(c), `the helper's source was read for its codes, but ${c} was not found in it`);
  const rows = guide.split(/^## Refusals and what to do$/m)[1].split(/^## /m)[0].split('\n').filter(l => l.startsWith('|')).slice(2);
  const listed = new Set(rows.flatMap(r => [...r.split('|')[1].matchAll(/`([^`]+)`/g)].map(m => m[1])));
  assert.deepEqual([...codes].filter(c => !listed.has(c)).sort(), [], 'refusals the helper can give that have no row in the table of SKILL.md');
});
