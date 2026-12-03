// Checks for the action commands (C3b design D13): admission and the label check, the planner-session lookup, the card,
// delivery, the route commit, the follow-up draft line, change.propose's route, the helpers, one whole pass, record-header
// under a label, the test environment and the harness-name scan. Needs no model, no Paseo daemon and no network: Paseo is a
// stub (OSGK_PASEO_CLI), Pi's API a stand-in, and every file is made in a temporary folder that is removed at the end.
// Usage: node bin/check-actions.mjs [<group number>…]   Exit 1 on any problem.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, readdirSync, chmodSync, appendFileSync, symlinkSync} from 'node:fs';
import {execFileSync, spawnSync, spawn} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fakePaseo} from './check-lib/fake-paseo.mjs';
import {openspecMemo} from './check-lib/openspec-memo.mjs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {appendRecord} from './check-lib/session-record.mjs';

// C6 D7: the not-built cases use one test-only action id outside ACTIONS, appended to the framework document it loads.
{ const {testActionSection} = await import('./lib/framework.mjs'); const d = mkdtempSync(join(tmpdir(), 'osgk-test-action-')), f = join(d, 'actions.md');
  writeFileSync(f, testActionSection(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'framework.md'), 'utf8'))); process.env.OSGK_TEST_FRAMEWORK_APPEND = f;
  process.on('exit', () => rmSync(d, {recursive: true, force: true})); }

// A fixture CLI runs under the same node as the check, so it needs no `node` on PATH (design D4: every group
// builds what it reads).
const SHEBANG = `#!${process.execPath}`;
const K = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2).map(Number).filter(Boolean);
const TMP = mkdtempSync(join(tmpdir(), 'osgk-check-actions-'));
// No group reaches the live Paseo (a live `paseo ls` costs about 1.5 s a call): the checker's default is the fake Paseo, which a group's own OSGK_PASEO_CLI replaces.
const FAKE_PASEO = fakePaseo(join(TMP, 'fake-paseo')).bin; process.env.OSGK_PASEO_CLI = FAKE_PASEO;
// Likewise the real `openspec` (about 1 s a start) answers a repeated read once per run, through the stand-in of check-lib/openspec-memo.mjs; a group's own OSGK_OPENSPEC_CLI replaces it.
const MEMO_OPENSPEC = openspecMemo(join(TMP, 'openspec-memo')).bin; if (MEMO_OPENSPEC) process.env.OSGK_OPENSPEC_CLI = MEMO_OPENSPEC;
// Pi's session files are read from an empty fixture folder, never the real ~/.pi/agent/sessions (thousands of files): the default of every group, which a group's own PI_CODING_AGENT_SESSION_DIR replaces.
const FAKE_SESSIONS = join(TMP, 'pi-sessions'); mkdirSync(FAKE_SESSIONS, {recursive: true}); process.env.PI_CODING_AGENT_SESSION_DIR = FAKE_SESSIONS;
let failures = 0;
async function group(n, name, fn) {
  if (only.length && !only.includes(n)) return;
  let problems;
  try { problems = (await fn()) ?? []; } catch (e) { problems = [`threw: ${e.stack?.split('\n').slice(0, 3).join(' | ') ?? e.message}`]; }
  failures += problems.length;
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${n}. ${name}${problems.length ? ` (${problems.length})` : ''}`);
  for (const p of problems) console.log(`       ${p}`);
}
const expect = (problems, ok, what) => { if (!ok) problems.push(what); };
const imp = f => import(pathToFileURL(join(K, f)).href);
const A = await imp('bin/lib/session-adapter.mjs');
const D = await imp('bin/lib/delivery.mjs');

const AD = await imp('bin/lib/action-admission.mjs');
const {findSessions} = await imp('bin/session.mjs');

// ---- the stand-in session (C3a's forms): a fixture session file, a request folder and a stub `paseo`
function fixtureSession(dir, {cwd, reference, states = [], id}) {
  mkdirSync(dir, {recursive: true});
  const lines = [{type: 'session', version: 3, id, timestamp: '2026-11-18T00:00:00.000Z', cwd}];
  let parent = null, n = 0;
  const add = e => { const i = `e${++n}`; lines.push({...e, id: i, parentId: parent}); parent = i; };
  add({type: 'message', message: {role: 'user', content: 'hello'}});
  for (const st of states) add({type: 'custom', customType: 'osgk.session', data: {schema: 'osgk-session/v1', reference, ...st}});
  const file = join(dir, `2026-11-18T00-00-00-000Z_${id}.jsonl`);
  writeFileSync(file, lines.map(l => JSON.stringify(l)).join('\n') + '\n');
  return file;
}
function stubPaseo(dir, agents = {}) {
  mkdirSync(dir, {recursive: true});
  const data = join(dir, 'agents.json'), bin = join(dir, 'paseo');
  writeFileSync(data, JSON.stringify(agents));
  writeFileSync(bin, `${SHEBANG}
const fs=require('fs');const a=process.argv.slice(2);const d=JSON.parse(fs.readFileSync(${JSON.stringify(data)},'utf8'));
const ag=Object.values(d).filter(x=>x&&x.id);
if(a[0]==='inspect'){const x=d[a[1]];if(!x){process.exit(1)}console.log(JSON.stringify({Id:x.id,Name:x.name,Provider:'pi',Model:'m',Thinking:'low',Status:x.status||'idle',Archived:!!x.archived,Cwd:x.cwd}));process.exit(0)}
if(a[0]==='ls'){let l=ag;const i=a.indexOf('--label');if(i>=0){const [k,v]=a[i+1].split('=');l=l.filter(x=>(x.labels||{})[k]===v)}console.log(JSON.stringify(l.map(x=>({id:x.id,name:x.name,status:x.status||'idle',cwd:x.cwd}))));process.exit(0)}
if(a[0]==='logs'){process.exit(0)}
process.exit(2);
`);
  chmodSync(bin, 0o755);
  return {bin};
}
// ---- running a script as a session would: the calling session's PI_, PASEO_ and OSGK_ variables never reach a check
const cleanEnv = (env = {}) => ({...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k))), OSGK_PASEO_CLI: FAKE_PASEO, ...(MEMO_OPENSPEC ? {OSGK_OPENSPEC_CLI: MEMO_OPENSPEC} : {}), PI_CODING_AGENT_SESSION_DIR: FAKE_SESSIONS, ...env});
// The trial: a route refuses an empty Self-check section, so a fixture that writes a record with `record.mjs write` also writes
// the section's text, as the agent does after the helper.
const SELF_CHECK = 'Checked: the list. Uncertain: none. Differs from the approval: no difference.';
// K3 D2: the intent entry also needs its Owner answers section; a fixture that writes one says `none`.
const fillSelfCheck = file => { try { const t = readFileSync(file, 'utf8'); writeFileSync(file, t.replace(/^## Self-check\n(?=\n)/gm, `## Self-check\n${SELF_CHECK}\n`).replace(/^## Owner answers\n(?=\n)/gm, '## Owner answers\nnone\n')); } catch {} };
// `inProc` (D7): bin/record.mjs's `run` called in this process with the same env, working directory and arguments, for a case whose
// claim is the record or the route (not the command's own argv, exit code or output handling, which a process case still covers).
const REC = await imp('bin/record.mjs');
const recordInProc = (args, env, cwd) => { const old = process.cwd(); process.chdir(cwd); try { const r = REC.run(args[0], args.slice(1), {env, cwd}); return {status: r.status, stdout: r.stdout, stderr: r.stderr}; } finally { process.chdir(old); } };
const nodeRun = (script, args, {env = {}, cwd = TMP, fill = true, inProc = false} = {}) => { const r = inProc && script === 'bin/record.mjs' ? recordInProc(args, cleanEnv(env), cwd) : spawnSync(process.execPath, [join(K, script), ...args], {encoding: 'utf8', cwd, env: cleanEnv(env)});
  if (fill && script === 'bin/record.mjs' && args[0] === 'write' && r.status === 0 && args.includes('--file')) fillSelfCheck(args[args.indexOf('--file') + 1]);
  return {status: r.status, out: r.stdout, err: r.stderr}; };
const labelled = (dir, ref, label, cwd, profile = 'planner') => ({OSGK_OPENSPEC_CLI: join(TMP, 'openspec-any', 'openspec'), PI_SESSION_ID: ref, PI_SESSION_FILE: fixtureSession(dir, {cwd, reference: ref, id: ref, states: [{label, profile}]}), TMPDIR: join(TMP, 'labelled-tmp')});
// The card's parts put in a fixture session's record as tool results, as a session that read them whole holds them (D10, a
// route's card check). With no card file for the session, a small card for the action is made first.
function toolResult(file, text) {
  const lines = readFileSync(file, 'utf8').trimEnd().split('\n'), last = JSON.parse(lines.at(-1)), id = `tr${lines.length}`;
  appendFileSync(file, JSON.stringify({type: 'message', id, parentId: last.id ?? null, message: {role: 'toolResult', content: [{type: 'text', text}]}}) + '\n');
}
function readCard(me, env, action) {
  const dir = A.requestDir(me.reference, env);
  if (!D.newestCard(dir)) D.deliver({reference: me.reference, action, make: line => `<!-- run block -->\nrun: ${action}\n${line}\n# Action: ${action}\n`, env});
  const m = D.splitBodies(readFileSync(join(dir, D.newestCard(dir)), 'utf8')).length;
  for (let n = 1; n <= m; n++) toolResult(me.file, D.partOf(me.reference, n, action, env));
}

// A scratch repository: `main` with one commit, and `ideas` with the given files committed (one commit per step).
const G = (repo, args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', env: {...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'}});
function scratchRepo(dir, steps = []) {
  mkdirSync(dir, {recursive: true});
  G(dir, ['init', '-q', '-b', 'main']); writeFileSync(join(dir, 'README.md'), 'scratch\n'); G(dir, ['add', '.']); G(dir, ['commit', '-qm', 'base']);
  G(dir, ['branch', 'ideas']);
  for (const st of steps) commitOn(dir, st.branch ?? 'ideas', st.files ?? {}, st.message ?? 'records');
  return dir;
}
// Commits files on a branch without touching the checkout (a temporary index).
function commitOn(repo, branch, files, message) {
  const idx = join(TMP, `idx-${Math.random().toString(36).slice(2)}`), env = {...process.env, GIT_INDEX_FILE: idx, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'};
  const run = (args, input) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', env, input});
  const parent = run(['rev-parse', '--verify', '--quiet', `refs/heads/${branch}`]).trim();
  run(['read-tree', parent]);
  for (const [path, text] of Object.entries(files)) { const blob = run(['hash-object', '-w', '--stdin'], text).trim(); run(['update-index', '--add', '--cacheinfo', `100644,${blob},${path}`]); }
  const tree = run(['write-tree']).trim(), c = run(['commit-tree', tree, '-p', parent, '-m', message]).trim();
  run(['update-ref', `refs/heads/${branch}`, c, parent]); rmSync(idx, {force: true});
  return c;
}
const entry = (n, kind, extra = '') => `entry: ${n}\nkind: ${kind}\n${extra}\nbody ${n}\n`;
const recordText = (...es) => es.join('\n---\n\n');
// What a refusal must leave unchanged: every ref, the primary checkout's status, and a request folder.
const snapshot = (repo, dir) => JSON.stringify([G(repo, ['for-each-ref', '--format=%(refname) %(objectname)']), G(repo, ['status', '--porcelain']), existsSync(dir) ? readdirSync(dir).sort() : null]);

// ---- C4: a fake OpenSpec CLI (design D13). Its answers come from a JSON file beside it, so a case changes them by rewriting it:
// {version, status: {<change>: object|null}, list, apply: {<change>: object}, fail: {<sub>: "<stderr>"}}. It logs each call.
function fakeOpenspec(dir, cfg = {}) {
  mkdirSync(dir, {recursive: true});
  const data = join(dir, 'openspec.json'), bin = join(dir, 'openspec'), log = join(dir, 'calls.log');
  writeFileSync(data, JSON.stringify({version: '1.14.1', status: {}, list: {changes: []}, apply: {}, fail: {}, ...cfg}));
  writeFileSync(bin, `${SHEBANG}
const fs=require('fs');const a=process.argv.slice(2);const d=JSON.parse(fs.readFileSync(${JSON.stringify(data)},'utf8'));
fs.appendFileSync(${JSON.stringify(log)},a.join(' ')+'\\n');
if(d.fail&&d.fail[a[0]]){console.error(d.fail[a[0]]);process.exit(1)}
if(a[0]==='--version'){console.log(d.version);process.exit(0)}
if(a[0]==='list'){console.log(JSON.stringify(d.list));process.exit(0)}
if(a[0]==='status'){const n=a[a.indexOf('--change')+1];const s=d.status[n]||(d.anyStatus?{changeName:n,schemaName:'spec-driven',isPlanningComplete:true,artifactPaths:{proposal:{outputPath:'proposal.md',resolvedOutputPath:process.cwd()+'/openspec/changes/'+n+'/proposal.md',existingOutputPaths:[]}}}:null);if(!s){console.error('Change "'+n+'" not found');process.exit(1)}console.log(JSON.stringify(s));process.exit(0)}
if(a[0]==='instructions'){const n=a[a.indexOf('--change')+1];const s=d.apply[n];if(!s){console.error('Change "'+n+'" not found');process.exit(1)}console.log(JSON.stringify(s));process.exit(0)}
if(a[0]==='new'&&a[1]==='change'){const q='openspec/changes/'+a[2];fs.mkdirSync(q,{recursive:true});fs.writeFileSync(q+'/.openspec.yaml','schema: spec-driven\\ncreated: 2026-01-01\\n');process.exit(0)}
if(d.passthrough){const r=require('child_process').spawnSync(d.passthrough,a,{stdio:'inherit'});process.exit(r.status??1)}
process.exit(2);
`);
  chmodSync(bin, 0o755);
  return {bin, data, log, set: c => writeFileSync(data, JSON.stringify({...JSON.parse(readFileSync(data, 'utf8')), ...c}))};
}
const statusOf = (repo, name, {complete = true, files = ['proposal.md', 'design.md', 'tasks.md']} = {}) => ({changeName: name, schemaName: 'spec-driven', isPlanningComplete: complete,
  artifactPaths: Object.fromEntries([['proposal', 'proposal.md'], ['specs', 'specs/**/*.md'], ['design', 'design.md'], ['tasks', 'tasks.md']].map(([k, f]) => {
    const abs = join(repo, 'openspec/changes', name, f); return [k, {outputPath: f, resolvedOutputPath: abs, existingOutputPaths: files.includes(f) ? [abs] : []}]; }))});

// ---- C4: a scratch change at "meaning written" with its worktree, built straight with git (no route): `ideas` holds idea one's
// intent (two numbered done items) and a became disposition; change/<name> holds the approval commit (proposal, design, origin
// entry) and the plan files written in the worktree. Returns {repo, wt, F (the change folder), ap (the approval commit), os}.
const INTENT = (n, by = {}) => `version: 1\nkind: intent\nrecord: idea\nidea: one\naction: idea.intent\nroute: pursue now\ndate: 2026-11-21\nsession: s\nsource: s\npurpose: p\nauthority: approved\nbase: abc1234\nsummary: the intent of one\n\n## Objective\nx\n\n## Definition of done\n${Array.from({length: n}, (_, i) => `${i + 1}. Done ${i + 1} (must-have): claim — observed by: ${by[i + 1] ?? 'check'}`).join('\n')}\n`;
const ORIGIN = (name, authority = 'Approve', planOnly = 'none', planForm = 'section', item = 'none') => `# Change ledger · change ${name}\n\n---\n\nentry: 1\nkind: origin\nrecord: change-ledger\nchange: ${name}\naction: change.propose\nroute: meaning written\ndate: 2026-11-21\nsession: s\nsource: s\npurpose: p\nauthority: ${authority}\nbase: abc1234\nsummary: origin\nidea: one\nitem: ${item}\n${planForm === 'property' ? `planning-only: ${planOnly}\n` : ''}\n${planForm === 'property' ? '## Roadmap item\nnone' : planForm === 'line' ? `## Roadmap item\nnone\nPlanning only: ${planOnly}` : planForm === 'old' ? `## Roadmap item\nnone\nPlanning-only exception: ${planOnly}` : `## Planning only\n${planOnly}`}\n`;
const BECAME = name => `entry: 1\nkind: disposition\nrecord: idea-ledger\nidea: one\naction: change.propose\nroute: meaning written\ndate: 2026-11-21\nsession: s\nsource: s\npurpose: p\nauthority: approved\nbase: abc1234\nsummary: became ${name}\noutcome: became\ntarget: change ${name} @ 0000000\n`;
const TASKS_OK = '# Tasks\n\n## Tests\n\nA check proves it.\n\n## 1. Result\n\n- [ ] 1.1 Do it. Proof: a check, done item 1. Depends on: none.\n- [ ] 1.2 Show it. Proof: the owner looks. Owner observes: done item 2.\n';
// K3 D5: the design states `Specification impact:` on its own line, and .openspec.yaml carries skip_specs: true exactly when it is none.
// `impact` is the line's value (null: no line); by default none, or `cap` when the plan has a spec delta; `marker` overrides the file.
function scratchChange(dir, {name = 'alpha', done = 2, by = {}, tasks = TASKS_OK, specs = {}, authority, planOnly, planForm, design = '# Design\n\n## Execution direction\n\nnone\n', impact, marker, seq = null} = {}) {
  impact = impact === undefined ? (Object.keys(specs).length ? 'cap' : 'none') : impact;
  if (impact !== null && !/^Specification impact:/m.test(design)) design = design.replace(/\n?$/, `\n\nSpecification impact: ${impact}\n`);
  const SEQ = seq ? `\n---\n\nversion: 1\nkind: sequence\nrecord: idea\nidea: one\naction: idea.propose-sequence\nroute: sequence passed\ndate: 2026-11-21\nsession: s\nsource: s\npurpose: p\nauthority: approved\nbase: abc1234\nsummary: seq\n\n## Items\n\n### 1. First\nresult: r\n${seq}\n\n### 2. Second\nresult: r\n` : '';
  const repo = scratchRepo(join(dir, 'repo'), [{files: {'ideas/one/idea.md': INTENT(done, by) + SEQ, 'ideas/one/ledger.md': BECAME(name)}}]);
  writeFileSync(join(repo, '.git/info/exclude'), '/ideas/\n/follow-ups/\n/.osgk-worktrees/\n');
  const wt = join(repo, '.osgk-worktrees', name), F = join(wt, 'openspec/changes', name);
  G(repo, ['worktree', 'add', '-q', '-b', `change/${name}`, wt, 'main']);
  mkdirSync(F, {recursive: true});
  writeFileSync(join(F, 'proposal.md'), '## Why\nBecause.\n'); writeFileSync(join(F, 'design.md'), design); writeFileSync(join(F, 'ledger.md'), ORIGIN(name, authority, planOnly, planForm, seq ? '1. First' : 'none'));
  writeFileSync(join(F, '.openspec.yaml'), `schema: spec-driven\ncreated: 2026-11-28\n${(marker ?? impact === 'none') ? 'skip_specs: true\n' : ''}`);
  G(wt, ['add', '.']); G(wt, ['commit', '-qm', `meaning written\n\nOsgk-From: change.propose\nOsgk-Route: meaning written\nOsgk-Target: change/${name}\n`]);
  const ap = G(wt, ['rev-parse', 'HEAD']).trim();
  writeFileSync(join(F, 'tasks.md'), tasks);
  for (const [p, text] of Object.entries(specs)) { mkdirSync(dirname(join(F, p)), {recursive: true}); writeFileSync(join(F, p), text); }
  const os = fakeOpenspec(join(dir, 'os'));
  const boxes = tasks.split('\n').filter(l => /^\s*- \[( |x|X)\] /.test(l)).length;
  os.set({status: {[name]: statusOf(wt, name)}, apply: {[name]: {changeName: name, progress: {total: boxes, complete: 0, remaining: boxes}, tasks: []}}});
  return {repo, wt, F, ap, os, name};
}

// The fake every labelled session's env names, so that a route that runs the preflight (G9) finds a pinned CLI.
const OS_ANY = fakeOpenspec(join(TMP, 'openspec-any'), {anyStatus: true});
// Group 1: the label check and admission (D3's two tables).
await group(1, 'the label check and admission: each row of D3\'s two tables; a refusal leaves refs, status and the request folder unchanged', async () => {
  const p = [], env = {TMPDIR: join(TMP, 'g1-tmp')}, reqDir = A.requestDir('agent-1', env);
  mkdirSync(reqDir, {recursive: true}); writeFileSync(join(reqDir, 'ready'), 'osgk-session-store/1\n');
  // The label table.
  const gov = (target, action) => ({mode: 'GOVERNED', target, action});
  const L = (label, o) => AD.labelCheck(label, {action: 'idea.research', target: 'idea one', ...o});
  let r = L(null, {}); expect(p, r.ok && !r.rewrite, 'no label: a start does not go on');
  r = L(null, {route: true}); expect(p, !r.ok && r.code === 'no-label' && r.kind === 'stop', 'no label: a route is not refused no-label (stop)');
  r = L(gov('idea one', 'idea.intent'), {}); expect(p, r.ok && r.rewrite, 'this target: a start does not go on with action rewritten');
  r = L(gov('idea one', 'idea.research'), {route: true}); expect(p, r.ok, 'this target, this action: a route does not go on');
  r = L(gov('idea one', 'idea.intent'), {route: true}); expect(p, !r.ok && r.code === 'label-elsewhere', 'this target, another action: a route goes on');
  for (const [what, label] of [['another target', gov('idea two', 'idea.intent')], ['DIRECT', {mode: 'DIRECT', scope: 'x'}], ['OPERATE', {mode: 'OPERATE', operation: 'y'}]])
    for (const route of [false, true]) {
      r = L(label, {route});
      expect(p, !r.ok && r.code === 'label-elsewhere' && r.kind === 'owner-action' && /session-label clear/.test(r.message) && r.label === label, `${what}: a ${route ? 'route' : 'start'} is not refused label-elsewhere (owner-action) with the label`);
    }
  // Context: either (schema §6a) is read as same until a command hands work on (roadmap items Sb, C5); fresh stays fresh.
  expect(p, AD.resolveContext('either') === 'same' && AD.resolveContext('fresh') === 'fresh' && AD.resolveContext('same') === 'same', `Context either is not read as same: ${AD.resolveContext('either')}`);
  // The admission table, on a scratch repository.
  const repo = scratchRepo(join(TMP, 'g1-repo'), [
    {files: {'ideas/open/idea.md': recordText(entry(1, 'intent')), 'ideas/open/ledger.md': recordText(entry(1, 'review'))}},
    {files: {'ideas/closed/idea.md': recordText(entry(1, 'intent')), 'ideas/closed/ledger.md': recordText(entry(1, 'review'), entry(2, 'disposition', 'outcome: withdrawn'))}},
    {files: {'ideas/decided/idea.md': recordText(entry(1, 'intent')), 'ideas/decided/ledger.md': recordText(entry(1, 'sequencing decision'))}},
    {files: {'ideas/seq/idea.md': recordText(entry(1, 'intent'), entry(2, 'sequence'))}},
    {files: {'ideas/draftonly/research.md': recordText(entry(1, 'plan'))}},
    {files: {'ideas/fresh/idea.md': recordText(entry(1, 'intent')), 'ideas/fresh/ledger.md': recordText(entry(1, 'review'), entry(2, 'review disposition', 'coverage: effectively new'))}},
  ]);
  G(repo, ['worktree', 'add', '-q', '-b', 'change/x', join(TMP, 'g1-wt-x')]);
  G(repo, ['worktree', 'add', '-q', '-b', 'other', join(TMP, 'g1-wt-other')]);
  const before = snapshot(repo, reqDir);
  const ad = (action, slug, o = {}) => AD.admit({cwd: repo, action, slug, ...o});
  const cases = [
    ['idea.intent', 'Bad_Slug', {}, 'invalid-slug'], ['idea.intent', 'brand-new', {}, null], ['idea.intent', 'open', {}, null], ['idea.intent', 'closed', {}, 'idea-closed'],
    ['idea.research', 'draftonly', {}, 'no-intent'], ['idea.research', 'brand-new', {}, 'no-intent'], ['idea.research', 'open', {}, null],
    ['idea.propose-sequence', 'draftonly', {}, 'no-intent'], ['idea.propose-sequence', 'open', {}, null],
    ['change.propose', 'draftonly', {}, 'no-intent'], ['change.propose', 'open', {}, 'no-sequencing'], ['change.propose', 'decided', {}, null], ['change.propose', 'seq', {}, null],
    ['idea.research', 'open', {cwd: join(TMP, 'g1-wt-other')}, 'wrong-checkout'],
    ['change.propose', 'seq', {cwd: join(TMP, 'g1-wt-other'), change: 'x'}, 'wrong-checkout'],
    ['change.propose', 'seq', {cwd: join(TMP, 'g1-wt-x'), change: 'y'}, 'wrong-checkout'],
    ['change.propose', 'seq', {cwd: join(TMP, 'g1-wt-x'), change: 'x'}, null],
    ['idea.research', 'open', {cwd: join(TMP, 'g1-wt-x')}, 'wrong-checkout'],
    ['idea.intent', 'open', {cwd: TMP}, 'not-a-checkout'],
    ['idea.write', 'open', {}, 'not-built'],
    ['idea.intent', 'fresh', {contextField: '`idea-ledger` › review disposition.coverage → effectively new: fresh | bounded: same', worked: true}, 'needs-fresh-session'],
    ['idea.intent', 'fresh', {contextField: '`idea-ledger` › review disposition.coverage → effectively new: fresh | bounded: same', worked: false}, null],
    ['idea.intent', 'open', {contextField: '`idea-ledger` › review disposition.coverage → effectively new: fresh | bounded: same', worked: true}, null],
    ['idea.research', 'open', {route: 'no research', routes: ['no research', 'research complete']}, null],
    ['idea.research', 'open', {route: 'pursue now', routes: ['no research', 'research complete']}, 'no-such-route'],
  ];
  for (const [action, slug, o, code] of cases) {
    const got = ad(action, slug, {...o, contextField: o.contextField ? 'by ' + o.contextField : 'same'});
    const what = `${action} ${slug} ${JSON.stringify(o).replace(TMP, '<tmp>')}`;
    if (code === null) expect(p, got.ok, `${what}: refused ${got.message}`);
    else expect(p, !got.ok && got.code === code && ['stop', 'owner-action'].includes(got.kind) && got.message.startsWith(`${code} (`), `${what}: expected ${code}, got ${got.ok ? 'admitted' : got.code}`);
  }
  // C6 D6: an idea closed only as became is reopened while the change it became stands at review.dispose's revise objective
  const became = {idea: recordText(entry(1, 'intent')), ledger: recordText(entry(1, 'disposition', 'outcome: became\ntarget: change x at abc'))};
  const withdrawnToo = {idea: became.idea, ledger: recordText(entry(1, 'disposition', 'outcome: became\ntarget: change x at abc'), entry(2, 'disposition', 'outcome: withdrawn'))};
  const asked = [];
  expect(p, AD.recordsRequire('idea.intent', 'b', became, {reopened: n => (asked.push(n), true)}) === null && asked.join() === 'x', `a became idea at its change's revise objective is not reopened: ${asked}`);
  expect(p, AD.recordsRequire('idea.intent', 'b', became, {reopened: () => false})?.code === 'idea-closed', 'a became idea whose change is not at revise objective is not refused idea-closed');
  expect(p, AD.recordsRequire('idea.intent', 'b', withdrawnToo, {reopened: () => true})?.code === 'idea-closed', 'a withdrawn idea is reopened');
  expect(p, AD.reviseObjectiveAt(repo, 'x') === false && AD.reviseObjectiveAt(repo, 'missing') === false, 'reviseObjectiveAt reads a plain tip or a missing branch as revise objective');
  // A tip that moves between the two reads is refused as changed.
  let calls = 0;
  const moving = (repoPath, slug) => ({tip: `tip-${calls++}`, idea: recordText(entry(1, 'intent')), ledger: null});
  r = AD.admit({cwd: repo, action: 'idea.research', slug: 'open', read: moving});
  expect(p, !r.ok && r.code === 'changed', `a moved ideas tip is not refused as changed: ${r.code}`);
  expect(p, snapshot(repo, reqDir) === before, 'admission or a refusal changed a ref, the status or the request folder');
  return p;
});

// Group 2: the planner-session lookup through C3a's find.
await group(2, 'the planner-session lookup through C3a\'s find: none, this session, another open session', async () => {
  const p = [], sessDir = join(TMP, 'g2-sessions'), place = join(TMP, 'g2-repo');
  const st = target => [{label: {mode: 'GOVERNED', target, action: 'idea.intent'}, profile: 'planner'}];
  const fileA = fixtureSession(join(sessDir, 'p'), {cwd: place, reference: 'plan-a', id: 's-a', states: st('idea one')});
  fixtureSession(join(sessDir, 'p'), {cwd: place, reference: 'plan-c', id: 's-c', states: st('idea three')});
  const stub = stubPaseo(join(TMP, 'g2-paseo'), {
    'plan-a': {id: 'plan-a', status: 'idle', cwd: place, labels: {'osgk-target': 'idea-one'}},
    'plan-c': {id: 'plan-c', status: 'idle', archived: true, cwd: place, labels: {'osgk-target': 'idea-three'}},
  });
  const repo = scratchRepo(place, [
    {files: {'ideas/one/idea.md': 'x\n'}, message: 'records\n\nOsgk-Target: idea/one\nOsgk-From: idea.intent\nOsgk-Session: planner plan-a\n'},
    {files: {'ideas/three/idea.md': 'x\n'}, message: 'records\n\nOsgk-Target: idea/three\nOsgk-From: idea.intent\nOsgk-Session: planner plan-c\n'},
  ]);
  const saved = {...process.env};
  for (const k of Object.keys(process.env)) if (/^(PI_|PASEO_|OSGK_)/.test(k)) delete process.env[k];
  Object.assign(process.env, {OSGK_PASEO_CLI: stub.bin, PI_CODING_AGENT_SESSION_DIR: sessDir, TMPDIR: join(TMP, 'g2-tmp')});
  try {
    const find = me => target => findSessions(target, repo, {adapter: 'paseo', reference: me, file: me === 'plan-a' ? fileA : null});
    let r = AD.plannerLookup('idea two', 'me-1', find('me-1'));
    expect(p, r.ok && r.planner === null, `none: ${r.message ?? ''}`);
    r = AD.plannerLookup('idea three', 'me-1', find('me-1'));
    expect(p, r.ok && r.planner === null, `a closed planner session is taken as open: ${r.message ?? ''}`);
    r = AD.plannerLookup('idea one', 'plan-a', find('plan-a'));
    expect(p, r.ok && r.self, `this session as the planner session is refused: ${r.message ?? ''}`);
    r = AD.plannerLookup('idea one', 'me-1', find('me-1'));
    expect(p, !r.ok && r.code === 'planner-session-open' && r.kind === 'owner-action' && r.planner === 'plan-a' && r.message.includes('plan-a'), `another open planner session is not refused and named: ${JSON.stringify(r)}`);
  } finally { for (const k of Object.keys(process.env)) if (!(k in saved)) delete process.env[k]; Object.assign(process.env, saved); }
  return p;
});

// Group 3: the card of a start (D2, D4, D5), in a stand-in session: a fixture session file, a request folder, no harness.
const AC = await imp('bin/action.mjs');
const FW = await imp('bin/lib/framework.mjs');
await group(3, 'the card: run block, open items on a first run and a re-entry, fact slots, one-line and full rules, refusals', async () => {
  const p = [], doc = FW.load(K), env = {TMPDIR: join(TMP, 'g3-tmp'), OSGK_OPENSPEC_CLI: join(TMP, 'g3-openspec')};
  writeFileSync(env.OSGK_OPENSPEC_CLI, `${SHEBANG}
const a=process.argv.slice(2).join(' ');if(a==='list --specs --json'){console.log(JSON.stringify({specs:[{id:'alpha'}]}));process.exit(0)}
if(a==='list --json'){console.log(JSON.stringify({changes:[]}));process.exit(0)}
if(a==='--version'){console.log('1.14.1');process.exit(0)}
if(a.startsWith('status --change ')){console.log(JSON.stringify({schemaName:'spec-driven',isPlanningComplete:true,artifactPaths:{}}));process.exit(0)}process.exit(3);
`); chmodSync(env.OSGK_OPENSPEC_CLI, 0o755);
  const H = (n, kind, action, extra = '') => `entry: ${n}\nkind: ${kind}\nrecord: x\nidea: one\naction: ${action}\nroute: pending\ndate: 2026-11-0${n}\nsession: s\nsource: s\npurpose: p\nauthority: none needed\nbase: BASE\nsummary: ${kind} ${n} summary\n${extra}\nbody ${n}\n`;
  const repo = scratchRepo(join(TMP, 'g3-repo'));
  mkdirSync(join(repo, 'openspec'), {recursive: true});
  const tip0 = G(repo, ['rev-parse', 'ideas']).trim();
  const fix = s => s.replaceAll('BASE', tip0);
  commitOn(repo, 'ideas', {
    'ideas/one/idea.md': fix(recordText(H(1, 'intent', 'idea.intent'), H(2, 'sequence', 'idea.propose-sequence', '\n## Items\n\n### 1. first\n'))),
    'ideas/one/ledger.md': fix(recordText(H(1, 'review', 'idea.intent'), H(2, 'sequencing decision', 'idea.propose-sequence'))),
    'ideas/one/research.md': fix(recordText(H(1, 'plan', 'idea.research'))),
  }, 'records');
  const tip1 = G(repo, ['rev-parse', 'ideas']).trim();
  // a later change to the intent entry, a routed line, an open follow-up
  const fix1 = x => x.replaceAll('BASE', tip1);
  commitOn(repo, 'ideas', {
    'ideas/one/idea.md': fix1(recordText(H(1, 'intent', 'idea.intent').replace('intent 1 summary', 'intent 1 summary, revised'), H(2, 'sequence', 'idea.propose-sequence', '\n## Items\n\n### 1. first\n'))),
    'ideas/one/ledger.md': fix1(recordText(H(1, 'review', 'idea.intent'), H(2, 'sequencing decision', 'idea.propose-sequence'),
      H(3, 'review disposition', 'review.dispose', 'of: review 1 line 1\ncoverage: bounded\n\n## Lines\n\n### review 1 line 1 · the objective is vague\nof: review 1 line 1\n- **Disposition**: accepted, it is vague\n- **Class and reach**: substance; objective; idea.intent\n').replace('date: 2026-11-03', 'date: 2026-11-09'))),
    'follow-ups/2026-11-10-tidy.md': 'entry: 2026-11-10-tidy\nkind: follow-up\nrecord: follow-ups\nfor: idea one\nstatus: open\nsummary: tidy the objective\nidea: two\naction: idea.intent\nauthority: none yet\ndate: 2026-11-10\n\nnote\n',
  }, 'more');
  const sess = join(TMP, 'g3-sessions');
  const firstRule = a => (FW.load(K), (renderFull(a).match(/^## Rule `([^`]+)` · /m) ?? [])[1]);
  const R = await imp('bin/lib/render.mjs');
  function renderFull(a) { return R.renderCard(doc, a, join(K, 'templates'), {}); }
  const ses = (ref, rule) => {
    const file = fixtureSession(join(sess, ref), {cwd: repo, reference: ref, id: ref, states: []});
    if (rule) { const r = doc.rules.find(x => x.id === rule); const lines = readFileSync(file, 'utf8').trimEnd().split('\n');
      lines.push(JSON.stringify({type: 'message', id: 'tr', parentId: 'e1', message: {role: 'toolResult', content: [{type: 'text', text: `## Rule \`${rule}\` · ${r.title}\n\n${r.fields.Statement}\n`}]}}));
      writeFileSync(file, lines.join('\n') + '\n'); }
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    return {adapter: 'pi', reference: ref, file};
  };
  const none = () => ({planner: null, sessions: []});
  const run = (action, slug, me, o = {}) => { try { return AC.start({action, slug, owner: 'the owner words', cwd: repo, env, me, find: none, ...o}); } catch (e) { return {error: e.message}; } };
  for (const action of ['idea.intent', 'idea.research', 'idea.propose-sequence', 'change.propose']) {
    const a = doc.actions.find(x => x.id === action), rule = firstRule(action);
    const me = ses(`s-${action}`, rule);
    const r = run(action, 'one', me);
    if (r.error) { p.push(`${action}: refused: ${r.error}`); continue; }
    const t = r.delivery.text, rb = t.slice(0, t.indexOf('\n# Action'));
    expect(p, rb.startsWith('<!-- run block -->\nrun: ' + action + ' · target idea one') && rb.includes(`label: mode: GOVERNED · target: idea one · action: ${action}`) && rb.includes(`header values (record-header and follow-up add write them): session s-${action} · date `) && rb.includes(` · base ${G(repo, ['rev-parse', 'ideas']).trim()}`), `${action}: the run block lacks the label or the header values`);
    for (const route of AC.routesOf(a)) expect(p, rb.includes(`./osgk ${action} --route "${route.name}"`), `${action}: no command line for route ${route.name}`);
    expect(p, /^delivery: \d+ parts$/m.test(rb) && rb.includes('./osgk rule <id>'), `${action}: the run block lacks the delivery line or the rule line`);
    if (action === 'change.propose') expect(p, rb.includes('--route "meaning written" --decided single-change-or-sequence=<single change | sequence item> --change <name>') && rb.includes('from the primary checkout or from the change\'s worktree'), 'change.propose: meaning written lacks --decided, --change or where it may run');
    // facts
    // Schema invariant 10: a slot for exactly the printed facts the action's steps cite, each filled, and no slot left empty on the card.
    const want = {'idea.intent': ['project.inventory', 'project.context', 'idea.summary', 'follow-ups.new-ideas', 'follow-ups.raised'], 'idea.research': [], 'idea.propose-sequence': ['project.context'], 'change.propose': ['project.context', 'idea.summary', 'sequence.item-status']}[action];
    const printed = [...new Set(a.steps.flatMap(s => s.ref?.facts ?? []))].filter(id => String(doc.facts.find(f => f.id === id)?.fields.Use).trim() === 'always');
    expect(p, JSON.stringify([...printed].sort()) === JSON.stringify([...want].sort()), `${action}: the printed facts its steps cite are ${printed.join(', ') || 'none'}, expected ${want.join(', ') || 'none'}`);
    expect(p, JSON.stringify(Object.keys(r.facts).sort()) === JSON.stringify([...printed].sort()), `${action}: the start filled ${Object.keys(r.facts).join(', ') || 'no slot'}, not exactly the printed facts ${printed.join(', ') || 'none'}`);
    expect(p, !/<!-- slot: fact /.test(t), `${action}: the card has an empty fact slot`);
    expect(p, printed.length ? t.includes('\n# Facts\n') : !t.includes('\n# Facts\n'), `${action}: the Facts section ${printed.length ? 'is missing' : 'is shown with no printed fact'}`);
    for (const f of want) expect(p, !t.includes(`<!-- slot: fact ${f} -->`) && typeof r.facts[f] === 'string' && t.includes(r.facts[f]), `${action}: fact slot ${f} is not filled`);
    if (want.includes('project.inventory')) expect(p, /specs: alpha/.test(r.facts['project.inventory']), `${action}: project.inventory does not list the specs`);
    if (want.includes('idea.summary')) expect(p, r.facts['idea.summary'].includes('- one: intent 1 summary, revised'), `${action}: idea.summary is not the latest intent's summary`);
    if (want.includes('sequence.item-status')) expect(p, /1\. first — not started/.test(r.facts['sequence.item-status']), `change.propose: sequence.item-status: ${r.facts['sequence.item-status']}`);
    // rules: the held one in one line, the others in full
    if (rule) expect(p, !t.includes(`## Rule \`${rule}\` · `) && new RegExp(`^- \\*\\*.*\\(\\\`${rule.replace('.', '\\.')}\\\`\\)`, 'm').test(t.slice(t.indexOf('## Rules given in full earlier'))), `${action}: the held rule ${rule} is not in one line`);
    const full = run(action, 'one', me, {full: true});
    if (rule) expect(p, full.delivery?.text.includes(`## Rule \`${rule}\` · `), `${action}: --full does not print the held rule in full`);
    const noRec = run(action, 'one', {adapter: 'pi', reference: `s-${action}`, file: join(TMP, 'nowhere.jsonl')});
    if (rule) expect(p, noRec.delivery?.text.includes(`## Rule \`${rule}\` · `) && !noRec.delivery.text.includes('## Rules given in full earlier'), `${action}: with no readable record a rule is not in full`);
    // open items on a re-entry
    const oi = r.openItems;
    if (action === 'idea.intent') {
      expect(p, !oi.first && /^re-entry: /.test(oi.header) && oi.lines.some(l => /^routed line: review 1 line 1/.test(l)) && oi.lines.some(l => /^open follow-up: 2026-11-10-tidy/.test(l)), `idea.intent: the lines lack the routed line or the follow-up: ${oi.lines.join(' | ')}`);
      expect(p, oi.diffs.some(d => /^idea\.md intent 1: changed since /.test(d)), `idea.intent: the diffs lack the changed intent: ${oi.diffs.join(' | ')}`);
      expect(p, oi.downstream.some(d => /research\.md entry 1 \(plan, idea\.research\)/.test(d)) && oi.downstream.some(d => /sequence, idea\.propose-sequence/.test(d)), `idea.intent: the downstream list: ${oi.downstream.join(' | ')}`);
      expect(p, /lines \(\d+\):/.test(oi.text) && /diffs \(\d+\):/.test(oi.text) && /downstream \(\d+\):/.test(oi.text), 'idea.intent: the open items do not give the four parts with counts');
    }
  }
  // an uncommitted draft, and a first run
  writeFileSync(join(repo, 'README.md'), 'scratch\n');
  mkdirSync(join(repo, 'ideas/one'), {recursive: true}); writeFileSync(join(repo, 'ideas/one/research.md'), 'draft\n');
  let r = run('idea.research', 'one', ses('s-draft'));
  expect(p, r.openItems?.lines.some(l => /^uncommitted draft: ideas\/one\/research\.md/.test(l)), `an uncommitted draft is not an open item: ${r.error ?? r.openItems?.lines.join(' | ')}`);
  rmSync(join(repo, 'ideas'), {recursive: true, force: true});
  r = run('idea.intent', 'new-one', ses('s-new'));
  expect(p, r.openItems?.first && r.openItems.text === 'first run: no open items (lines 0, diffs 0, downstream 0)', `a first run: ${r.error ?? r.openItems?.text}`);
  expect(p, r.delivery?.text.includes('first run: no open items'), 'a first run\'s open items slot is not filled');
  // the label is written through the adapter's request, and replaces the earlier one
  const req = A.pendingRequests('s-new', env).at(-1);
  expect(p, req?.state?.label?.target === 'idea new-one' && req.state.label.action === 'idea.intent' && req.name === 'planner · idea.intent · idea new-one', `the label is not written: ${JSON.stringify(req)}`);
  // refusals
  r = run('idea.intent', 'one', {adapter: null, reference: null, file: null});
  expect(p, /^no-session \(stop\)/.test(r.error ?? ''), `outside a session: ${r.error}`);
const m = AC.main(['idea.intent', '--part', '1'], {TMPDIR: env.TMPDIR, PI_SESSION_ID: 's-new'});
  expect(p, m.out.startsWith('part 1 of '), '--part 1 does not print part 1 of the session\'s card');
  // `$` sequences in the project's context and in a follow-up's summary are printed as they are (RF2)
  const D = "keep $$ and $& and $` and $' as written";
  writeFileSync(join(repo, 'openspec/config.yaml'), `context: |\n  ${D}\n`);
  commitOn(repo, 'ideas', {'follow-ups/2026-11-11-dollars.md': `entry: 2026-11-11-dollars\nkind: follow-up\nrecord: follow-ups\nfor: idea one\nstatus: open\nsummary: ${D}\nidea: one\naction: idea.intent\nauthority: none yet\ndate: 2026-11-11\n\nnote\n`}, 'dollars');
  r = run('idea.intent', 'one', ses('s-dollars'));
  const dt = r.delivery?.text ?? '';
  expect(p, dt.split(D).length - 1 >= 2 && dt.includes(`· ${D}`), `\$ sequences are not printed as written: ${r.error ?? (dt.match(/^.*keep .*$/gm) ?? []).slice(0, 2).join(' | ')}`);
  return p;
});

// Group 4: delivery (design D10): parts within limits, rejoined byte for byte, no rule split; the extension as at the base.
await group(4, 'delivery: parts within limits, part lines, rejoined byte for byte, no rule split; pi/session-store.js as on main', async () => {
  const p = [], env = {TMPDIR: join(TMP, 'g4-tmp')};
  const PLAIN = 'Run card commands plainly \\(no pipe, no head or tail, no redirect to a file\\)\\. Read a part again with --part, not by starting the action again\\.';
  const PL = (n, m) => new RegExp(n < m
    ? `^part ${n} of ${m}, \\d+ lines: this output continues in ${m - n} more part\\(s\\)\\. The card is one output: run each "next part" command at once, before you reply or do anything else, until a part ends "card complete"\\. It needs no one's permission\\. ${PLAIN}\n`
    : `^part ${n} of ${m}, \\d+ lines: this is the last part of the card\\. ${PLAIN}\n`);
  const rule = i => `## Rule \`r-${i}\` · A rule\n\n${'Rule text that must stay whole. '.repeat(300)}\n\nMore of rule ${i}.\n\n`;
  const big = '# Action: y\n\n' + Array.from({length: 40}, (_, i) => `## Section ${i}\n\n${'prose line\n'.repeat(120)}\n${rule(i)}`).join('');
  const pr = D.deliver({reference: 'agent-p', action: 'change.propose', make: line => line + '\n' + big, env});
  expect(p, pr.parts > 1, `a large card is not cut into parts: ${pr.parts}`);
  expect(p, pr.text.startsWith(`delivery: ${pr.parts} parts\n`), 'the run block does not say "delivery: <m> parts"');
  const dir = A.requestDir('agent-p', env);
  expect(p, existsSync(join(dir, pr.name)) && readFileSync(join(dir, pr.name), 'utf8') === pr.text, 'the card file is not in the request folder');
  const all = Array.from({length: pr.parts}, (_, i) => D.partOf('agent-p', i + 1, 'change.propose', env));
  expect(p, all[0] === pr.output, 'part 1 printed at the start differs from --part 1');
  expect(p, all.every(t => Buffer.byteLength(t) <= D.MAX_BYTES && t.split('\n').length - 1 <= D.MAX_LINES), 'a part is over 40,000 bytes or 1,500 lines');
  expect(p, all.every((t, i) => PL(i + 1, pr.parts).test(t)), 'a part does not begin with its part line');
  expect(p, all.slice(0, -1).every((t, i) => t.endsWith(`; if you saw fewer, run ./osgk change.propose --part ${i + 1} again plainly. The card is not complete. Run the next part now: ./osgk change.propose --part ${i + 2}\n`)) && all.at(-1).endsWith(`; if you saw fewer, run ./osgk change.propose --part ${pr.parts} again plainly. card complete\n`), 'a part does not end with the next command or "card complete"');
  const counted = t => { const ls = t.split('\n').slice(0, -1), k = ls.length; return ls[0].includes(`, ${k} lines: `) && ls.at(-1).startsWith(`end of part `) && ls.at(-1).includes(`, ${k} lines; `); };
  expect(p, all.every(counted), 'the count in a part\'s first or last line is not its number of lines');
  const bodies = all.map(t => t.slice(t.indexOf('\n') + 1, t.lastIndexOf('\n', t.length - 2) + 1));
  expect(p, bodies.join('') === pr.text, 'the parts do not rejoin to the card byte for byte');
  const ruleSplit = bodies.some(b => { const i = b.lastIndexOf('## Rule `'); return i >= 0 && !/More of rule \d+\./.test(b.slice(i)); })
    || bodies.slice(1).some(b => /^(?!#)[\s\S]*?More of rule/.test(b.split(/^#/m)[0]));
  expect(p, !ruleSplit, 'a rule is split across parts');
  expect(p, bodies.slice(1).every(b => /^#/.test(b)), 'a part does not begin at a heading where one is near');
  const small = D.deliver({reference: 'agent-p', action: 'idea.intent', make: line => line + '\n# Action: z\n', env});
  expect(p, small.parts === 1 && PL(1, 1).test(small.output) && small.output.endsWith('\n' + small.text + 'end of part 1, ' + (small.text.split('\n').length + 1) + ' lines; if you saw fewer, run ./osgk idea.intent --part 1 again plainly. card complete\n') && counted(small.output), 'a small card is not one part ending "card complete"');
  expect(p, readdirSync(dir).filter(f => D.CARD_NAME.test(f)).length === 1, 'the next card does not replace the earlier card file');
  let refused = false; try { D.partOf('agent-p', 2, 'idea.intent', env); } catch { refused = true; }
  expect(p, refused, 'a part past the last is not refused');
  const {execFileSync} = await import('node:child_process');
  // Compared only when main holds the file at the kit folder's path. Before the cutover, main (v1) has no `.openspec-kit/pi/session-store.js`,
  // so the check on the swapped tree would count the whole file as a difference (found by rehearsal 8.2).
  const onMain = execFileSync('git', ['ls-tree', 'main', '--', 'pi/session-store.js'], {cwd: K, encoding: 'utf8'}).trim() !== '';
  const diff = onMain ? execFileSync('git', ['diff', '--stat', 'main', '--', 'pi/session-store.js'], {cwd: K, encoding: 'utf8'}) : '';
  expect(p, diff === '', "pi/session-store.js differs from main's");
  p.push(...outputCases(), ...routeCardCases(big));
  return p;
});

// Group 4, the route's card check (D10, "A route waits for the whole card"): passes with every part whole, also after a
// compaction and with part 1 in a route call's result; refused card-not-read for an absent or cut part and with no card
// file, no-session-record with no record; each refusal changes nothing, and the route passes once the part is whole.
function routeCardCases(big) {
  const p = [], repo = scratchRepo(join(TMP, 'g4r-repo')), ref = 'sess-4r';
  writeFileSync(join(repo, '.git/info/exclude'), '/ideas/\n/follow-ups/\n');
  const env = labelled(join(TMP, 'g4r-sessions'), ref, {mode: 'GOVERNED', target: 'idea one', action: 'idea.intent'}, repo);
  const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
  const me = A.caller(env), base = readFileSync(me.file, 'utf8');
  nodeRun('bin/record.mjs', ['write', '--file', join(repo, 'ideas/one/idea.md'), '--record', 'idea', '--kind', 'intent', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--summary', 'the intent', '--json'], {env, cwd: repo});
  const card = D.deliver({reference: ref, action: 'idea.intent', make: line => line + '\n' + big, env});
  const parts = Array.from({length: card.parts}, (_, i) => D.partOf(ref, i + 1, 'idea.intent', env));
  const k = t => t.split('\n').length - 1;
  const record = (...texts) => { writeFileSync(me.file, base); for (const t of texts) toolResult(me.file, t); };
  const go = (who = me) => { try { return AC.route({action: 'idea.intent', routeName: 'left for now', cwd: repo, env, me: who, find: () => ({planner: null, sessions: []})}); } catch (e) { return {error: e.message}; } };
  const state = () => JSON.stringify([G(repo, ['for-each-ref', '--format=%(refname) %(objectname)']), readFileSync(join(repo, 'ideas/one/idea.md'), 'utf8'), A.currentState(me, env).state?.label ?? null, readdirSync(dir).sort()]);
  const cut = (t, f) => f(t.split('\n').slice(0, -1)).join('\n') + '\n';
  const HEAD = `card-not-read (retry-safe): this route needs the whole card in the session, and 1 of its ${card.parts} parts are missing or cut.`;
  const TAIL = 'Run each command plainly (no pipe, no head or tail, no redirect to a file). When their output has come back, run the route again by itself, not together with them: a part run at the same time as the route is not counted. Nothing was committed.';
  const K2 = k(parts[1]);
  expect(p, card.parts >= 3, `the card for the route's check has ${card.parts} parts`);
  const refusals = [
    ['a part absent', [parts[0], ...parts.slice(2)], 'not in the session'],
    ['a part cut at its end (head)', [parts[0], cut(parts[1], l => l.slice(0, 10)), ...parts.slice(2)], `10 of ${K2} lines`],
    ['a part cut at its start (tail)', [parts[0], cut(parts[1], l => l.slice(-10)), ...parts.slice(2)], `10 of ${K2} lines`],
    ['a part cut in the middle', [parts[0], cut(parts[1], l => [...l.slice(0, 20), ...l.slice(25)]), ...parts.slice(2)], `${K2 - 5} of ${K2} lines`],
  ];
  for (const [what, texts, seen] of refusals) {
    record(...texts); const before = state(), r = go();
    expect(p, r.error === [HEAD, `./osgk idea.intent one --part 2   (part 2: ${seen})`, TAIL].join('\n') && state() === before, `${what}: ${r.error ?? r.output}`);   // R2b D2.3 (Automated Evidence 4): the exact command
  }
  // no card file; no readable record
  const ref2 = 'sess-4r-nocard', env2 = labelled(join(TMP, 'g4r-sessions-2'), ref2, {mode: 'GOVERNED', target: 'idea one', action: 'idea.intent'}, repo);
  const me2 = A.caller(env2); let before = state();
  let r = (() => { try { return AC.route({action: 'idea.intent', routeName: 'left for now', cwd: repo, env: env2, me: me2, find: () => ({planner: null, sessions: []})}); } catch (e) { return {error: e.message}; } })();
  expect(p, /^card-not-read \(retry-safe\): this route needs the whole card in the session, and the session has no card for idea\.intent\. Run: \.\/osgk idea\.intent one\n/.test(r.error ?? '') && state() === before, `no card file: ${r.error ?? r.output}`);
  // no readable record: the label is still found (a request the store has not yet applied)
  record(...parts); writeFileSync(join(dir, '1.json'), JSON.stringify({state: {label: {mode: 'GOVERNED', target: 'idea one', action: 'idea.intent'}, profile: 'planner'}}));
  before = state(); r = go({...me, file: join(TMP, 'g4r-nowhere.jsonl')});
  expect(p, /^no-session-record \(stop\): .*g4r-nowhere\.jsonl.*Nothing was committed\.$/.test(r.error ?? '') && state() === before, `no record: ${r.error ?? r.output}`);
  rmSync(join(dir, '1.json'));
  // the route passes once the absent part is whole in the record
  record(parts[0], ...parts.slice(2)); r = go(); expect(p, /^card-not-read/.test(r.error ?? ''), 'the part absent again is not refused');
  toolResult(me.file, parts[1]); r = go();
  expect(p, !r.error && r.commit, `the route does not pass once the part is whole: ${r.error ?? r.output}`);
  // a compaction after the parts does not undo the read; part 1 in a route call's result counts
  record(...parts);
  { const last = JSON.parse(readFileSync(me.file, 'utf8').trimEnd().split('\n').at(-1)).id;
    appendFileSync(me.file, JSON.stringify({type: 'compaction', id: 'cmp', parentId: last, firstKeptEntryId: last, summary: 's'}) + '\n'); }
  r = go(); expect(p, !r.error, `a compaction after the parts: ${r.error}`);
  record(`committed abc on ideas: idea.intent → idea.research\nfiles: ideas/one/idea.md\nlabel replaced: x\n${parts[0]}`, ...parts.slice(1));
  r = go(); expect(p, !r.error, `part 1 in a route call's result: ${r.error}`);
  return p;
}

// Group 4, where the output goes (D10, "A card is not printed into a pipe"): a start, a --part call and a route pass when the
// checker captures them, and are refused output-cut when piped or redirected, changing nothing.
function outputCases() {
  const p = [], OC = 'output-cut (retry-safe): this command prints instructions that must reach you whole, and its output was going to ';
  const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|BASH_ENV$|ENV$|BASH_FUNC_)/.test(k)));
  const repo = scratchRepo(join(TMP, 'g4o-repo')), ref = 'sess-4o', tmp = join(TMP, 'g4o-tmp');
  writeFileSync(join(repo, '.git/info/exclude'), '/ideas/\n/follow-ups/\n');
  const file = fixtureSession(join(TMP, 'g4o-sessions'), {cwd: repo, reference: ref, id: ref, states: []});
  const env = {...base, PI_SESSION_ID: ref, PI_SESSION_FILE: file, TMPDIR: tmp}, dir = A.requestDir(ref, env);
  mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
  const act = join(K, 'bin/action.mjs'), osgk = join(K, 'bin/osgk.mjs');
  const q = a => `'${a.replace(/'/g, `'\\''`)}'`;
  const sh = (cmd, args, tail = '') => spawnSync('bash', ['-c', `${q(process.execPath)} ${q(cmd)} ${args.map(q).join(' ')} ${tail}`], {encoding: 'utf8', cwd: repo, env});
  const state = () => JSON.stringify([G(repo, ['for-each-ref', '--format=%(refname) %(objectname)']), G(repo, ['status', '--porcelain', '--untracked-files=all']),
    existsSync(dir) ? readdirSync(dir).sort().map(f => [f, readFileSync(join(dir, f), 'utf8')]) : null, A.currentState(A.caller(env), env).state?.label ?? null]);
  const calls = [['a start', ['idea.intent', 'one']], ['a --part call', ['idea.intent', '--part', '1']], ['a route', ['idea.intent', '--route', 'withdraw']]];
  // captured by the checker (a pipe read by the starting process): each goes on past step 0
  const first = spawnSync(process.execPath, [act, 'idea.intent', 'one', '--owner', 'the owner words'], {encoding: 'utf8', cwd: repo, env});
  expect(p, first.status === 0 && /^part 1 of \d+/m.test(first.stdout), `captured: a start does not go on: ${first.status} ${first.stderr.split('\n')[0]}`);
  for (const [what, args] of calls.slice(1)) {
    const r = spawnSync(process.execPath, [act, ...args], {encoding: 'utf8', cwd: repo, env});
    expect(p, !`${r.stdout}${r.stderr}`.includes('output-cut'), `captured: ${what} is refused output-cut`);
  }
  const part = spawnSync(process.execPath, [act, 'idea.intent', '--part', '1'], {encoding: 'utf8', cwd: repo, env});
  expect(p, part.status === 0 && part.stdout.startsWith('part 1 of '), `captured: a --part call does not print the part: ${part.stderr}`);
  // $(…) is read by the starting shell and passes
  const sub = spawnSync('bash', ['-c', `x=$(${q(process.execPath)} ${q(act)} idea.intent --part 1); printf '%s' "$x"`], {encoding: 'utf8', cwd: repo, env});
  expect(p, sub.stdout.startsWith('part 1 of '), `output taken with $(…) is refused: ${sub.stdout.slice(0, 120)}`);
  // through osgk, as an agent calls it
  const viaOsgk = sh(osgk, ['idea.intent', '--part', '1'], '| head -2');
  expect(p, viaOsgk.status === 0 && viaOsgk.stdout.startsWith(`${OC}"head". `) && viaOsgk.stdout.trimEnd().endsWith('./osgk idea.intent --part 1'), `osgk … | head is not refused: ${viaOsgk.stdout.slice(0, 160)}`);
  // a plain 2>&1 is allowed (C7a D8): both descriptors are the caller's pipe, so each call goes on past step 0; a pipe after it is
  // still refused, and the refusal says that a plain 2>&1 is fine
  for (const [what, args] of calls) {
    const plain = sh(act, args, '2>&1');
    expect(p, !`${plain.stdout}${plain.stderr}`.includes('output-cut'), `${what} 2>&1: refused output-cut`);
    const before = state();
    const cut = sh(act, args, '2>&1 | head -3');
    expect(p, cut.stdout.startsWith(`${OC}"head". `) && cut.stdout.includes('a plain 2>&1 is fine'), `${what} 2>&1 | head: not refused, or the refusal does not name a plain 2>&1: ${cut.stdout.slice(0, 160)}`);
    expect(p, state() === before, `${what} 2>&1 | head: something changed`);
  }
  // refused: head, sed … | head, tee, a file, the null device; on stdout and stderr, non-zero, nothing changed
  const out = join(TMP, 'g4o-out.txt');
  const ways = [['| head -3', '"head"', true], ['| sed -n 1,5p | head -3', '"sed"', true], [`| tee ${q(join(TMP, 'g4o-tee.txt'))}`, '"tee"', true], [`> ${q(out)}`, 'a file', false], ['> /dev/null', 'the null device', false]];
  for (const [what, args] of calls) for (const [tail, where, piped] of ways) {
    const before = state();
    const r = sh(act, args, `${tail}; echo "status=\${PIPESTATUS[0]}" >&2`);
    const seenOut = piped ? r.stdout : (where === 'a file' ? readFileSync(out, 'utf8') : '');
    const line = `${OC}${where}. Nothing was started, written or committed. Run it again plainly, with no pipe and no redirect to a file (a plain 2>&1 is fine): ./osgk ${args.map(a => /\s/.test(a) ? `"${a}"` : a).join(' ')}`;
    expect(p, (where === 'the null device' || seenOut.split('\n').includes(line)) && r.stderr.split('\n').includes(line), `${what} ${tail}: the refusal is not on stdout and stderr: ${seenOut.slice(0, 100)} | ${r.stderr.slice(0, 100)}`);
    expect(p, /status=[1-9]/.test(r.stderr), `${what} ${tail}: the exit is zero`);
    expect(p, state() === before, `${what} ${tail}: something changed`);
  }
  // a reader that has already exited (D6): the output is a pipe, /proc lists processes, and nobody reads it. The refusal names
  // it, and nothing changes. The subshell waits, so that `head -0` has exited before the command looks.
  for (const [what, args] of calls) {
    const before = state();
    const gone = spawnSync('bash', ['-c', `(sleep 0.3; exec ${q(process.execPath)} ${q(act)} ${args.map(q).join(' ')}) | head -0; echo "status=\${PIPESTATUS[0]}" >&2`], {encoding: 'utf8', cwd: repo, env});
    const line = `${OC}a reader that has already exited. Nothing was started, written or committed. Run it again plainly, with no pipe and no redirect to a file (a plain 2>&1 is fine): ./osgk ${args.map(a => /\s/.test(a) ? `"${a}"` : a).join(' ')}`;
    expect(p, gone.stderr.split('\n').includes(line) && /status=[1-9]/.test(gone.stderr), `${what} | head -0: no refusal for a reader that has exited: ${gone.stderr.slice(0, 160)}`);
    expect(p, state() === before, `${what} | head -0: something changed`);
  }
  // the reader not findable: the command goes on as before (in a subprocess whose output is a pipe this checker makes, so the
  // result does not depend on where the checker's own output goes)
  const pr = spawnSync('bash', ['-c', `${q(process.execPath)} -e ${q(`import(${JSON.stringify(pathToFileURL(join(K, 'bin/lib/output-check.mjs')).href)}).then(m=>console.error(JSON.stringify(m.outputTarget({proc: ${JSON.stringify(join(TMP, 'no-proc'))}}))))`)} | cat`], {encoding: 'utf8'});
  expect(p, /"ok":true/.test(pr.stderr) && /reader not found/.test(pr.stderr), `with the reader not findable the command does not go on: ${pr.stderr}`);
  // /proc lists processes, none reads the pipe, and the probe write succeeds (a reader /proc does not show): the command goes
  // on, and its output starts with one empty line (the probe's newline). A made-up listing: process 4242 holds fd 1 as
  // pipe:[777]; process 4243 holds nothing. The subprocess's output is a pipe this checker makes, read by `cat`.
  const fake = join(TMP, 'fake-proc');
  mkdirSync(join(fake, '4242', 'fd'), {recursive: true}); mkdirSync(join(fake, '4243', 'fd'), {recursive: true});
  symlinkSync('pipe:[777]', join(fake, '4242', 'fd', '1'));
  const pw = spawnSync('bash', ['-c', `${q(process.execPath)} -e ${q(`import(${JSON.stringify(pathToFileURL(join(K, 'bin/lib/output-check.mjs')).href)}).then(m=>console.error(JSON.stringify(m.outputTarget({proc: ${JSON.stringify(fake)}, pid: 4242}))))`)} | cat`], {encoding: 'utf8'});
  expect(p, /"ok":true/.test(pw.stderr) && /reader not found/.test(pw.stderr), `with no reader listed and the probe written the command does not go on: ${pw.stderr}`);
  expect(p, pw.stdout === '\n', `with no reader listed and the probe written the output does not start with one empty line: ${JSON.stringify(pw.stdout)}`);
  return p;
}

// Group 8: the helpers (D5, D6) on a scratch repository. OpenSpec's CLI is a stub (OSGK_OPENSPEC_CLI).
const P = await imp('bin/lib/project.mjs'), CP = await imp('bin/lib/change-place.mjs');
const cleanEnvG8 = () => ({...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k))), OSGK_PASEO_CLI: FAKE_PASEO, ...(MEMO_OPENSPEC ? {OSGK_OPENSPEC_CLI: MEMO_OPENSPEC} : {}), PI_CODING_AGENT_SESSION_DIR: FAKE_SESSIONS});
const revParse = (repo, ref) => { try { return G(repo, ['rev-parse', '--verify', '--quiet', ref]).trim(); } catch { return null; } };
const ledgerOf = (name, idea) => `# Change ledger\n\n---\n\nrecord: change-ledger\nentry: 1\nkind: origin\nchange: ${name}\nidea: ${idea}\ndate: 2026-11-19\n`;
await group(8, 'the helpers: active-changes, project-context, active-change-paths, openspec-show, target-creation-check and worktree on a scratch repository', async () => {
  const p = [], repo = scratchRepo(join(TMP, 'g8-repo'));
  G(repo, ['branch', 'change/merged']); commitOn(repo, 'change/merged', {'merged.txt': 'merged\n'}, 'merged');
  G(repo, ['merge', '-q', '--no-edit', 'change/merged']);
  G(repo, ['branch', 'change/open', 'main~1']);
  commitOn(repo, 'change/open', {'openspec/changes/open/proposal.md': 'the open proposal\n', 'openspec/changes/open/tasks.md': '- [x] 1.1 a\n- [ ] 1.2 b\n'}, 'open');
  G(repo, ['branch', 'archive/change/gone']);
  const a = P.activeChanges(repo);
  expect(p, a.changes.map(c => c.name).join() === 'open', `active-changes lists ${a.changes.map(c => c.name).join() || 'nothing'}, not only the unmerged change`);
  const o = a.changes[0];
  expect(p, o?.files['proposal.md'] === 'the open proposal\n' && o.files['design.md'] === null && o.tasks.done === 1 && o.tasks.total === 2 && o.where === 'local', 'the change\'s files are not read at its tip');
  expect(p, a.default.how === 'primary checkout' && a.limits.some(l => /origin\/HEAD is not set/.test(l)) && a.limits.includes(P.NO_FETCH), 'with no remote the default is not the primary checkout\'s branch, said so, with the no-fetch line');
  // project-context
  const stubDir = join(TMP, 'g8-openspec'); mkdirSync(stubDir, {recursive: true});
  const stub = join(stubDir, 'openspec');
  writeFileSync(stub, `${SHEBANG}
const a=process.argv.slice(2).join(' ');if(a==='list --specs --json'){console.log(JSON.stringify({specs:[{id:'alpha'},{id:'beta'}]}));process.exit(0)}
if(a==='list --json'){console.log(JSON.stringify({changes:[]}));process.exit(0)}
if(a==='--version'){console.log('1.14.1');process.exit(0)}
if(a.startsWith('status --change ')){console.log(JSON.stringify({schemaName:'spec-driven',isPlanningComplete:true,artifactPaths:{}}));process.exit(0)}process.exit(3);
`); chmodSync(stub, 0o755);
  const env = {...process.env, OSGK_OPENSPEC_CLI: stub};
  let r = P.projectContext(repo, {env});
  expect(p, !r.ok && /no OpenSpec root/.test(r.limitation), 'with no OpenSpec root project-context does not stop with the limitation');
  mkdirSync(join(repo, 'openspec'), {recursive: true});
  r = P.projectContext(repo, {env});
  expect(p, r.ok && r.inventory.specs.join() === 'alpha,beta' && r.inventory.changes.map(c => c.name).join() === 'open' && r.context.context === null && r.context.rules === null && r.context.policy === null, `project-context with no config: ${JSON.stringify(r).slice(0, 300)}`);
  expect(p, /context: none/.test(P.renderContext(r)) && /publication policy: none/.test(P.renderContext(r)), 'no config does not read "none"');
  writeFileSync(join(repo, 'openspec/config.yaml'), 'schema: spec-driven\n# a comment\ncontext: |\n  Tech: Node.\n  # inner comment\nrules:\n  tasks:\n    - small\n');
  writeFileSync(join(repo, 'AGENTS.md'), '# A\n\n## Repository publication policy\n\nPolicy: balanced\n');
  r = P.projectContext(repo, {env});
  expect(p, r.context.context === 'context: |\n  Tech: Node.' && r.context.rules === 'rules:\n  tasks:\n    - small' && r.context.policy === 'Policy: balanced', `project-context does not return the context, the rules and the policy line: ${JSON.stringify(r.context)}`);
  // active-change-paths: shared paths named by change (the branch's diff and its design's "may change" section)
  commitOn(repo, 'change/open', {'openspec/changes/open/design.md': '# D\n\n## Files and state it may change\n\n- `src/app.js`\n- `docs/`\n\n## Other\n\n`not/this.md`\n'}, 'design');
  const ap = CP.activeChangePaths(repo, ['src/app.js', 'docs/guide.md', 'openspec/changes/open/proposal.md', 'not/this.md', 'elsewhere.txt']);
  expect(p, ap.changes[0]?.designed.join() === 'src/app.js,docs/' && ap.changes[0].changed.includes('openspec/changes/open/proposal.md'), `active-change-paths does not read the diff and the design: ${JSON.stringify(ap.changes[0])}`);
  expect(p, ap.shared.map(x => `${x.path}:${x.changes.join('+')}`).join() === 'src/app.js:open,docs/guide.md:open,openspec/changes/open/proposal.md:open', `shared paths: ${JSON.stringify(ap.shared)}`);
  // openspec-show: each option and the CLI version
  const show = join(stubDir, 'openspec-show');
  writeFileSync(show, `${SHEBANG}
const a=process.argv.slice(2);if(a[0]==='--version'){console.log('1.2.3');process.exit(0)}
if(a[0]==='show'){if(a[1]==='bad'){console.error('not found');process.exit(1)}console.log(JSON.stringify({args:a,cwd:process.cwd()}));process.exit(0)}process.exit(3);
`); chmodSync(show, 0o755);
  const senv = {...process.env, OSGK_OPENSPEC_CLI: show};
  let sh = CP.openspecShow(repo, 'alpha', {type: 'spec', env: senv});
  expect(p, sh.ok && sh.version === '1.2.3' && sh.result.args.join(' ') === 'show alpha --json --type spec', `openspec-show --type spec: ${JSON.stringify(sh)}`);
  sh = CP.openspecShow(repo, 'gamma', {type: 'change', deltasOnly: true, env: senv});
  expect(p, sh.ok && sh.result.args.join(' ') === 'show gamma --json --type change --deltas-only', `openspec-show --deltas-only: ${JSON.stringify(sh)}`);
  sh = CP.openspecShow(repo, 'open', {env: senv});
  expect(p, !sh.ok && /lives on its branch change\/open .*no worktree/.test(sh.where), `a change on its branch with no worktree: ${JSON.stringify(sh)}`);
  expect(p, !CP.openspecShow(repo, 'bad', {env: senv}).ok, 'a failing openspec show is not reported');
  // target-creation-check: clear, collision (folder, archive, archive branch, foreign branch), changed, incomplete, reuse
  let t = CP.targetCreationCheck(repo, 'fresh');
  expect(p, t.result === 'clear' && t.coverage.includes(CP.NO_PULL_REQUESTS), `a new name: ${JSON.stringify(t)}`);
  commitOn(repo, 'main', {'openspec/changes/onmain/proposal.md': 'x\n', 'openspec/changes/archive/2026-01-02-old/proposal.md': 'x\n'}, 'folders');
  G(repo, ['branch', 'archive/change/gone2']);
  for (const [n, re] of [['onmain', /openspec\/changes\/onmain\/ on the default/], ['old', /archive\/2026-01-02-old/], ['gone2', /archive\/change\/gone2/], ['open', /refs\/heads\/change\/open/]]) {
    t = CP.targetCreationCheck(repo, n, {idea: 'someone'});
    expect(p, t.result === 'collision' && t.found.some(f => re.test(f)), `${n} is not a collision: ${JSON.stringify(t)}`);
  }
  t = CP.targetCreationCheck(repo, 'fresh', {between: () => G(repo, ['branch', 'moved-meanwhile'])});
  expect(p, t.result === 'changed', `a ref moved while it read: ${t.result}`);
  const bare = scratchRepo(join(TMP, 'g8-detached')); G(bare, ['checkout', '-q', '--detach']);
  t = CP.targetCreationCheck(bare, 'fresh');
  expect(p, t.result === 'incomplete' && t.unread.some(u => /default branch/.test(u)), `a source it could not read: ${JSON.stringify(t)}`);
  G(repo, ['branch', 'change/empty']);
  t = CP.targetCreationCheck(repo, 'empty');
  expect(p, t.result === 'clear' && /no commit beyond the default/.test(t.reuse.join()), `an empty branch is not reuse: ${JSON.stringify(t)}`);
  G(repo, ['branch', 'change/mine', 'main']); commitOn(repo, 'change/mine', {'openspec/changes/mine/ledger.md': ledgerOf('mine', 'my-idea')}, 'origin');
  t = CP.targetCreationCheck(repo, 'mine', {idea: 'my-idea'});
  expect(p, t.result === 'clear' && /origin entry names idea my-idea/.test(t.reuse.join()), `the change's own branch is not reuse: ${JSON.stringify(t)}`);
  expect(p, CP.targetCreationCheck(repo, 'mine', {idea: 'other-idea'}).result === 'collision', 'another idea\'s branch is not a collision');
  // worktree create: the branch at the observed tip under .osgk-worktrees/, the exclude line, a clean status; reuse; refusals
  const observed = G(repo, ['rev-parse', 'main~1']).trim();
  const status0 = G(repo, ['status', '--porcelain']);
  let w = CP.worktreeCreate(repo, 'fresh', {base: observed});
  const place = join(repo, '.osgk-worktrees', 'fresh');
  expect(p, w.ok && w.created && w.path === place && G(repo, ['rev-parse', 'change/fresh']).trim() === observed && w.tip === observed, `worktree create: ${JSON.stringify(w)}`);
  expect(p, readFileSync(join(repo, '.git/info/exclude'), 'utf8').split('\n').filter(l => l === '/.osgk-worktrees/').length === 1 && G(repo, ['status', '--porcelain']) === status0, 'the exclude line is missing or git status changed');
  expect(p, !/openspec new change/.test(CP.renderCreate(w, {ok: true, version: '1.14.1'})), 'create still prints the call that makes the change folder (decision 4: the command makes it)');
  w = CP.worktreeCreate(repo, 'fresh', {base: observed});
  expect(p, w.ok && !w.created && w.path === place && !w.excluded && CP.worktreeList(repo).filter(x => x.branch === 'change/fresh').length === 1, `a second call does not reuse: ${JSON.stringify(w)}`);
  w = CP.worktreeCreate(repo, 'mine', {idea: 'my-idea'});
  expect(p, w.ok && w.created && w.reusedBranch && w.branch === 'change/mine', `the change's own branch is not checked out: ${JSON.stringify(w)}`);
  w = CP.worktreeCreate(repo, 'open', {idea: 'someone'});
  expect(p, !w.ok && w.check.result === 'collision' && !existsSync(join(repo, '.osgk-worktrees', 'open')), 'a collision makes a worktree');
  G(repo, ['worktree', 'add', '-q', '--detach', join(repo, '.osgk-worktrees', 'foreign'), 'main']);
  const wf = CP.worktreeCreate(repo, 'foreign');
  w = CP.targetCreationCheck(repo, 'foreign');
  expect(p, !wf.ok && w.result === 'collision' && !revParse(repo, 'refs/heads/change/foreign'), `a foreign checkout at the place is not refused: ${JSON.stringify(w)}`);
  // verify and its refusals
  const v = CP.worktreeVerify(repo, 'fresh');
  expect(p, v.path === place && v.branch === 'change/fresh' && v.tip === observed, `worktree verify: ${JSON.stringify(v)}`);
  const refusal = n => { try { CP.worktreeVerify(repo, n); return null; } catch (e) { return e.message; } };
  expect(p, /no registered worktree holds change\/empty/.test(refusal('empty') ?? ''), 'verify with no worktree is not refused');
  expect(p, /detached HEAD/.test(refusal('foreign') ?? ''), 'verify of a detached worktree is not refused');
  G(repo, ['checkout', '-q', 'change/empty']);
  expect(p, /primary checkout has change\/empty/.test(refusal('empty') ?? ''), 'verify of the primary checkout is not refused');
  G(repo, ['checkout', '-q', 'main']);
  expect(p, /not a change name/.test(refusal('../x') ?? ''), 'a bad name is not refused');
  // the entry point
  const ep = spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), 'worktree', 'path', 'fresh', '--repo', repo], {encoding: 'utf8', env: cleanEnvG8()});
  expect(p, ep.status === 0 && ep.stdout.trim() === place, `osgk worktree path: ${ep.status} ${ep.stdout}${ep.stderr}`);
  const tc = spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), 'target-creation-check', 'change', 'open', '--repo', repo], {encoding: 'utf8', env: cleanEnvG8()});
  expect(p, tc.status === 1 && /: collision/.test(tc.stdout) && /Contract \(framework\.md, command target-creation-check\)/.test(tc.stdout), `osgk target-creation-check: ${tc.status} ${tc.stdout.slice(0, 200)}${tc.stderr}`);
  const ent = args => spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), ...args], {encoding: 'utf8', env: cleanEnvG8()});
  const hp = ent(['help']), adm = ent(['admission']), cw = ent(['change.write']), un = ent(['nonsense']);
  expect(p, hp.status === 0 && /\nActions \(run inside an agent session[^\n]*\n  idea\.intent .*\n  idea\.research .*\n  idea\.propose-sequence .*\n  change\.propose .*\n  research\.execute .*\n  change\.write .*\n  review\.planning .*\n  review\.worker .*\n  change\.execute .*\n  execute\.worker .*\n  review\.delivery .*\n  review\.dispose .*\n  change\.complete .*\n\nCommands:\n/.test(hp.stdout) && ['active-change-paths', 'openspec-show', 'target-creation-check', 'worktree', 'active-changes', 'project-context'].every(c => hp.stdout.includes(`\n  ${c} `)), `osgk help: ${hp.stdout.slice(0, 300)}`);
  expect(p, adm.status === 1 && /^not-agent-facing \(stop\): admission is not an agent command: the action commands run it/.test(adm.stderr), `osgk admission: ${adm.status} ${adm.stderr}`);
  expect(p, cw.status === 2 && /^change\.write needs one change name\n/.test(cw.stderr) && un.status === 2 && /^unknown-command .*\nusage: osgk/.test(un.stderr), `osgk change.write / nonsense: ${cw.stderr} ${un.stderr.slice(0, 120)}`);
  return p;
});

// Group 5: a route (D8): one call, one commit, for each route kind; the fill, the trailers, Osgk-Writes; refusals change nothing.
await group(5, 'a route: one commit for each route kind, trailers, Osgk-Writes, the fill, no draft no commit, a moved tip, a clash, refusals', async () => {
  const inProcOf = (left => () => left-- <= 0)(1);   // D7: the first record.mjs write of the group stays a process, the rest run in this process
  const p = [];
  const today = new Date().toISOString().slice(0, 10);
  const setup = (n, action = 'idea.intent', steps = []) => {
    const repo = scratchRepo(join(TMP, `g5-repo-${n}`), steps), ref = `sess-5-${n}`;
    const env = labelled(join(TMP, `g5-sessions-${n}`), ref, {mode: 'GOVERNED', target: 'idea one', action}, repo);
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const me = A.caller(env); readCard(me, env, action);
    return {repo, env, me};
  };
  const intent = (s, extra = []) => nodeRun('bin/record.mjs', ['write', '--file', join(s.repo, 'ideas/one/idea.md'), '--record', 'idea', '--kind', 'intent', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--summary', 'the intent', '--json', ...extra], {env: s.env, cwd: s.repo, inProc: inProcOf()});
  const route = (s, name, o = {}) => { try { return AC.route({action: o.action ?? 'idea.intent', routeName: name, cwd: s.repo, env: s.env, me: s.me, find: () => ({planner: null, sessions: []}), ...o}); } catch (e) { return {error: e.message}; } };
  const snap = s => [G(s.repo, ['for-each-ref', '--format=%(refname) %(objectname)']), existsSync(join(s.repo, 'ideas/one/idea.md')) ? readFileSync(join(s.repo, 'ideas/one/idea.md'), 'utf8') : null, G(s.repo, ['status', '--porcelain'])].join('\n--\n');
  const msgOf = (s, c) => G(s.repo, ['log', '-1', '--format=%B', c]);
  // end: left for now
  let s = setup('end'); intent(s);
  let r = route(s, 'left for now');
  let msg = r.commit ? msgOf(s, r.commit) : '';
  expect(p, !r.error && r.exit === 0 && G(s.repo, ['rev-parse', 'ideas']).trim() === r.commit && /outcome: left at its intent\./.test(r.output), `end: ${r.error ?? r.output}`);
  expect(p, msg.startsWith('idea.intent → left at its intent: approve and leave for now\n\n') && msg.includes('Osgk-From: idea.intent\nOsgk-Route: left for now\nOsgk-Decided: approve-and-pursue-now=approve and leave for now\nOsgk-To: left at its intent\nOsgk-Target: idea/one\nOsgk-Session: planner sess-5-end\nOsgk-Writes: idea/intent\n'), `end: the message: ${msg}`);
  // change fewer-mechanical-steps, decision 2: the output ends with the commit (full id, branch) and the paths Git shows for it
  expect(p, r.commit && /^[0-9a-f]{40}$/.test(r.commit) && r.output.endsWith(`\ncommit: ${r.commit} on ideas\npaths: ${G(s.repo, ['show', '--no-renames', '--name-only', '--format=', r.commit]).trim().split('\n').join(', ')}`), `end: the route's commit lines: ${r.output.slice(-300)}`);
  const committed = G(s.repo, ['show', 'ideas:ideas/one/idea.md']);
  expect(p, committed.includes('route: left for now\n') && !committed.includes('route: pending') && readFileSync(join(s.repo, 'ideas/one/idea.md'), 'utf8') === committed, 'end: route: pending is not filled, or the draft differs from the commit');
  expect(p, G(s.repo, ['log', '--format=%H', 'ideas', '--']).trim().split('\n').length === 2 && G(s.repo, ['log', '--format=%H', 'main', '--']).trim().split('\n').length === 1, 'end: not exactly one commit on ideas');
  // a route with no draft commits nothing (the trial: not `withdraw`, which an idea with committed records cannot take without its disposition; cases 3.5 b to e)
  const tip = G(s.repo, ['rev-parse', 'ideas']).trim();
  r = route(s, 'left for now');
  expect(p, !r.error && r.commit === null && /^nothing committed: /m.test(r.output) && G(s.repo, ['rev-parse', 'ideas']).trim() === tip, `no draft: ${r.error ?? r.output}`);
  expect(p, r.output.endsWith('\ncommit: none'), `no draft: the output ends with commit: none: ${r.output.slice(-200)}`);
  // next to a built action in the same context: pursue now, then the start of idea.research in the same call
  s = setup('next'); intent(s);
  r = route(s, 'pursue now');
  msg = r.commit ? msgOf(s, r.commit) : '';
  expect(p, !r.error && r.exit === 0 && msg.includes('Osgk-To: idea.research\n') && r.next?.label?.action === 'idea.research' && /part 1 of \d+/.test(r.output), `next: ${r.error ?? r.output.slice(0, 300)}`);
  expect(p, A.currentState(s.me, s.env).state?.label?.action === 'idea.research', 'next: the label was not rewritten to idea.research');
  // the same-call start refused after the commit: the commit's lines, then the refusal, a non-zero exit; a second run commits nothing
  s = setup('next-refused'); intent(s);
  r = route(s, 'pursue now', {find: () => ({planner: 'sess-other', sessions: []})});
  const nrTip = G(s.repo, ['rev-parse', 'ideas']).trim();
  expect(p, !r.error && r.exit === 1 && r.commit === nrTip && new RegExp(`^committed ${r.commit} on ideas: [^\\n]*\\n[\\s\\S]*\\nplanner-session-open \\(owner-action\\)[^\\n]*The route is committed`).test(r.output) && r.output.indexOf('committed ') < r.output.indexOf('planner-session-open'), `a refused next start: ${r.error ?? r.output}`);
  r = route(s, 'pursue now', {find: () => ({planner: 'sess-other', sessions: []})});
  expect(p, G(s.repo, ['rev-parse', 'ideas']).trim() === nrTip && (r.error || r.commit === null), `a second run of the route commits: ${r.error ?? r.output}`);
  // re-route to an action not built
  s = setup('reroute'); intent(s); commitOn(s.repo, 'ideas', {'ideas/two/idea.md': 'x\n'}, 'two');
  r = route(s, 'route elsewhere', {to: 'idea two', entry: 'test.not-built'});
  expect(p, !r.error && r.exit === 1 && r.commit && /not-built \(stop\): osgk test\.not-built is not built yet\. The route is committed\./.test(r.output) && msgOf(s, r.commit).includes('Osgk-Route: route elsewhere\n'), `re-route: ${r.error ?? r.output}`);
  // C5 D10 (CR3-2): an entry action that works on a change, with an idea target, is refused; nothing committed, no session started
  for (const entry of ['change.write', 'review.planning', 'change.execute']) {
    s = setup(`cr32-${entry}`); intent(s); commitOn(s.repo, 'ideas', {'ideas/two/idea.md': 'x\n'}, 'two');
    const t0 = G(s.repo, ['rev-parse', 'ideas']).trim(), started = [];
    r = route(s, 'route elsewhere', {to: 'idea two', entry, launch: {doReturn: () => { started.push('return'); return {result: 'refused', problems: []}; }, startRun: () => { started.push('start'); return {r: {result: 'refused', problems: []}}; }}});
    expect(p, new RegExp(`^entry-target-mismatch \\(retry-safe\\): --entry ${entry.replace('.', '\\.')} works on a change, and --to names idea two\\. Name the change target it needs`).test(r.error ?? '') && G(s.repo, ['rev-parse', 'ideas']).trim() === t0 && !started.length, `CR3-2, ${entry}: ${r.error ?? r.output}`);
  }
  s = setup('cr32-change'); intent(s);
  r = route(s, 'route elsewhere', {to: 'change two', entry: 'change.write'});
  expect(p, !/^entry-target-mismatch/.test(r.error ?? ''), `CR3-2, a change target is refused: ${r.error}`);
  // blocked (a preamble route) to review.dispose: C6 D7, the handoff here in the planner session, review.dispose's card for idea one
  const handedHere = r => !r.error && r.exit === 0 && !/not-built/.test(r.output) && r.next?.label?.action === 'review.dispose' && /\nrun: review\.dispose · target idea one\n/.test(r.output);
  s = setup('blocked'); intent(s);
  const bk = nodeRun('bin/record.mjs', ['write', '--file', join(s.repo, 'ideas/one/ledger.md'), '--record', 'idea-ledger', '--kind', 'blocker', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--summary', 'the research source is unreachable',
    '--step', 'what-intent', '--of', 'none', '--safety', 'no', '--json'], {env: s.env, cwd: s.repo});
  r = route(s, 'blocked');
  expect(p, handedHere(r) && r.commit && msgOf(s, r.commit).startsWith('idea.intent → review.dispose: blocked\n') && A.currentState(s.me, s.env).state?.label?.target === 'idea one', `blocked: ${r.error ?? r.output} ${bk.err ?? ''}`);
  // owner feedback (CA A3; Automated Evidence 9): drafted as an open review line, it leaves by the default findings route to review.dispose, here
  s = setup('feedback'); intent(s);
  const fb = nodeRun('bin/record.mjs', ['write', '--file', join(s.repo, 'ideas/one/ledger.md'), '--record', 'idea-ledger', '--kind', 'review', '--source', 's', '--purpose', 'p', '--authority', 'the owner said: the objective is vague', '--summary', 'owner feedback',
    '--subject', 'intent', '--coverage', 'bounded', '--rigor', 'Focused', '--result', 'open', '--of', 'idea › intent', '--json'], {env: s.env, cwd: s.repo});
  const lf = join(s.repo, 'ideas/one/ledger.md');
  if (existsSync(lf)) writeFileSync(lf, readFileSync(lf, 'utf8').replace(/(## Lines\n)[\s\S]*?(\n## Limitations)/, '$1\n### owner feedback line 1 · the objective is vague\nof: idea › intent\n- **Step and product**: owner feedback on the intent\n- **Reference**: the owner\'s words\n- **Result**: open: the objective is vague; evidence: the owner said so; smallest remedy: restate it; affects the intent\n$2'));
  r = route(s, 'findings');
  expect(p, handedHere(r) && r.commit && msgOf(s, r.commit).startsWith('idea.intent → review.dispose: findings\n') && G(s.repo, ['show', `${r.commit}:ideas/one/ledger.md`]).includes('owner feedback line 1'), `owner feedback by the findings route: ${r.error ?? r.output} ${fb?.error ?? ''} ${(fb?.stderr ?? '').slice(0, 200)}`);
  // task 13.6: an idea disposition taken by a correction route prints the round line, as the change route does
  s = setup('idea-round', 'review.dispose'); intent(s);
  { const lf2 = join(s.repo, 'ideas/one/ledger.md');
    nodeRun('bin/record.mjs', ['write', '--file', lf2, '--record', 'idea-ledger', '--kind', 'review', '--source', 's', '--purpose', 'p', '--authority', 'the owner said: the objective is vague', '--summary', 'owner feedback', '--subject', 'intent', '--coverage', 'bounded', '--rigor', 'Focused', '--result', 'open', '--of', 'idea › intent', '--json'], {env: s.env, cwd: s.repo});
    writeFileSync(lf2, readFileSync(lf2, 'utf8').replace(/(## Lines\n)[\s\S]*?(\n## Limitations)/, '$1\n### owner feedback line 1 · the objective is vague\nof: idea › intent\n- **Step and product**: owner feedback on the intent\n- **Reference**: the owner\'s words\n- **Result**: open the objective is vague\n$2'));
    commitOn(s.repo, 'ideas', {'ideas/one/idea.md': readFileSync(join(s.repo, 'ideas/one/idea.md'), 'utf8'), 'ideas/one/ledger.md': readFileSync(lf2, 'utf8')}, 'review');
    writeFileSync(join(s.repo, 'disp-body.md'), '## Lines\n\n### review 1 line 1 · the objective is vague\nof: review 1 line 1\n- **Disposition**: accepted.\n- **Class and reach**: local; objective; idea.intent\n\n## Route\nrevise objective.\n\n## Limitations\nnone\n');
    const dd = nodeRun('bin/record.mjs', ['write', '--file', lf2, '--record', 'idea-ledger', '--kind', 'review disposition', '--source', 's', '--purpose', 'p', '--summary', 'accepted', '--of', 'review 1 line 1', '--coverage', 'bounded', '--body-file', join(s.repo, 'disp-body.md'), '--json'], {env: s.env, cwd: s.repo}); if (dd.status !== 0) p.push('13.6 draft: ' + dd.err);
    r = route(s, 'revise objective', {action: 'review.dispose'});
    expect(p, !r.error && /round 1 \(no counted disposition\)/.test(r.output), `13.6 the idea route prints the round line: ${r.error ?? r.output}`); }
  // a moved tip is rebuilt (the commit is made on the new tip), and a clash is refused with the drafts unchanged
  s = setup('moved'); intent(s);
  r = route(s, 'left for now', {beforeUpdate: ({attempt}) => { if (attempt === 1) commitOn(s.repo, 'ideas', {'ideas/two/idea.md': 'x\n'}, 'other'); }});
  expect(p, !r.error && G(s.repo, ['show', `${r.commit}:ideas/two/idea.md`]) === 'x\n' && G(s.repo, ['show', `${r.commit}:ideas/one/idea.md`]).includes('route: left for now'), `a moved tip: ${r.error ?? r.output}`);
  s = setup('clash'); intent(s);
  let before = snap(s);
  r = route(s, 'left for now', {beforeUpdate: ({attempt}) => { if (attempt === 1) commitOn(s.repo, 'ideas', {'ideas/one/idea.md': 'theirs\n'}, 'other'); }});
  const after = snap(s).split('\n--\n');
  expect(p, /^clash \(retry-safe\)/.test(r.error ?? '') && after[1] === before.split('\n--\n')[1], `a clash: ${r.error ?? r.output}`);
  // refusals change no draft and no ref
  s = setup('refuse'); intent(s); before = snap(s);
  for (const [name, o, re] of [['no such', {}, /^no-such-route \(stop\)/], ['left for now', {action: 'idea.research'}, /^label-elsewhere/], ['pursue now', {decided: {'approve-and-pursue-now': 'withdraw'}}, /^bad-decided/], ['meaning written', {action: 'change.propose'}, /^label-elsewhere|^not-built/]]) {
    r = route(s, name, o);
    expect(p, re.test(r.error ?? '') && snap(s) === before, `refusal ${name}: ${r.error ?? r.output}`);
  }
  // an entry naming another action is refused
  intent(s, []); const f = join(s.repo, 'ideas/one/idea.md'); writeFileSync(f, readFileSync(f, 'utf8').replace(/action: idea\.intent\n(?![\s\S]*action: idea\.intent)/, 'action: idea.research\n')); before = snap(s);
  r = route(s, 'left for now');
  expect(p, /^entry-elsewhere \(retry-safe\)/.test(r.error ?? '') && snap(s) === before, `an entry naming another action: ${r.error ?? r.output}`);
  // two entries with no separator line between them (task 3.4's live run) are refused, not committed as one entry
  s = setup('merged'); intent(s); intent(s);
  const fm = join(s.repo, 'ideas/one/idea.md'); { const t = readFileSync(fm, 'utf8'), i = t.lastIndexOf('\n\n---\n\n'); writeFileSync(fm, t.slice(0, i) + '\n\n' + t.slice(i + 7)); } before = snap(s);
  r = route(s, 'left for now');
  expect(p, /^draft-invalid \(retry-safe\): ideas\/one\/idea\.md: entry \S+ holds a second entry header/.test(r.error ?? '') && snap(s) === before, `two merged entries: ${r.error ?? r.output}`);
  // from the shell: --route with --decided parsing; outside a session
  const m = nodeRun('bin/action.mjs', ['idea.intent', '--route', 'left for now'], {cwd: s.repo});
  expect(p, m.status === 1 && /^no-session \(stop\)/.test(m.err), `outside a session: ${m.status} ${m.err}`);
  return p;
});

// Group 14, the trial's commands (trial design D5, items 1 and 2; no model): a route refuses an empty Self-check section; `withdraw`
// refuses an idea with committed records and no disposition entry, and prints the closing rule; `route elsewhere` without a disposition
// is never refused; a disposition that closes the idea is refused until its trace table is filled (routing-adapter D2).
await group(14, 'the trial: an empty Self-check is refused, withdraw without its disposition is refused and prints the rule, route elsewhere without a disposition is never refused, a closing disposition needs its trace table', async () => {
  const inProcOf = (left => () => left-- <= 0)(1);   // D7: the first record.mjs write of the group stays a process (the command's own argv and exit code), the rest run in this process
  const p = [], RULE = '## Rule `routing.close-with-a-trace` · ', NOTE = 'no disposition was committed';
  const setup = (n, action) => {
    const repo = scratchRepo(join(TMP, `g14-repo-${n}`)), ref = `sess-14-${n}`;
    const env = labelled(join(TMP, `g14-sessions-${n}`), ref, {mode: 'GOVERNED', target: 'idea one', action}, repo);
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const me = A.caller(env); readCard(me, env, action);
    const out = {repo, env, me, f: x => join(repo, 'ideas/one', x)};
    if (action !== 'idea.intent') {   // these actions are admitted once an intent entry is committed
      nodeRun('bin/record.mjs', ['write', '--file', out.f('idea.md'), '--record', 'idea', '--kind', 'intent', '--summary', 'the intent', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env, cwd: repo, inProc: inProcOf()});
      const files = {'ideas/one/idea.md': readFileSync(out.f('idea.md'), 'utf8')};
      if (action === 'change.propose') {
        nodeRun('bin/record.mjs', ['write', '--file', out.f('ledger.md'), '--record', 'idea-ledger', '--kind', 'sequencing decision', '--summary', 'one change', '--decision', 'single change', '--of', 'none', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env, cwd: repo, inProc: inProcOf()});
        files['ideas/one/ledger.md'] = readFileSync(out.f('ledger.md'), 'utf8');
      }
      commitOn(repo, 'ideas', files, 'records');
    }
    return out;
  };
  const empty = (s, args) => nodeRun('bin/record.mjs', ['write', ...args, '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env: s.env, cwd: s.repo, fill: false, inProc: inProcOf()});
  const filled = (s, args) => nodeRun('bin/record.mjs', ['write', ...args, '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env: s.env, cwd: s.repo, inProc: inProcOf()});
  const route = (s, action, name, o = {}) => { try { return AC.route({action, routeName: name, cwd: s.repo, env: s.env, me: s.me, find: () => ({planner: null, sessions: []}), ...o}); } catch (e) { return {error: e.message}; } };
  const snap = s => [G(s.repo, ['for-each-ref', '--format=%(refname) %(objectname)']), G(s.repo, ['status', '--porcelain'])].join('\n--\n') + ['idea.md', 'ledger.md'].map(x => existsSync(s.f(x)) ? readFileSync(s.f(x), 'utf8') : '').join('\n--\n');
  const intentArgs = s => ['--file', s.f('idea.md'), '--record', 'idea', '--kind', 'intent', '--summary', 'the intent'];
  const dispArgs = (s, outcome) => ['--file', s.f('ledger.md'), '--record', 'idea-ledger', '--kind', 'disposition', '--summary', `the idea is ${outcome}`, '--outcome', outcome, '--target', 'none'];
  const msgOf = (s, c) => G(s.repo, ['log', '-1', '--format=%B', c]);
  const AWAY = {to: 'idea two', entry: 'idea.intent'};   // route elsewhere names the target that takes the content and the action that starts there
  const fill = file => { const t = readFileSync(file, 'utf8'); writeFileSync(file, t.replace(/^## Self-check\n(?=\n)/gm, `## Self-check\n${SELF_CHECK}\n`).replace(/^## Owner answers\n(?=\n)/gm, '## Owner answers\nnone\n')); };
  // routing-adapter D2: the disposition's trace table and "Other open items", written as the agent writes them under the headings
  const trace = (s, rows, items = 'none') => { const t = readFileSync(s.f('ledger.md'), 'utf8'), tab = ['| Part | Where it now lives |', '|---|---|', ...rows.map(([a, b]) => `| ${a} | ${b} |`)].join('\n');
    writeFileSync(s.f('ledger.md'), t.replace(/^## Trace\n/m, `## Trace\n${tab}\n`).replace(/^## Other open items\n/m, `## Other open items\n${items}\n`)); };
  // (a) each of the three records with an empty Self-check section is refused, and the same route commits once the section has text
  for (const [what, action, name, file, mk] of [
    ['an intent entry', 'idea.intent', 'left for now', 'idea.md', s => empty(s, intentArgs(s))],
    ['a sequence entry', 'idea.propose-sequence', 'sequence written', 'idea.md', s => empty(s, ['--file', s.f('idea.md'), '--record', 'idea', '--kind', 'sequence', '--summary', 'the sequence'])],
    ['a sequencing decision', 'idea.propose-sequence', 'single change', 'ledger.md', s => empty(s, ['--file', s.f('ledger.md'), '--record', 'idea-ledger', '--kind', 'sequencing decision', '--summary', 'one change', '--decision', 'single change', '--of', 'none'])],
  ]) {
    const s = setup(`a-${name.replace(/ /g, '-')}`, action), w = mk(s);
    expect(p, w.status === 0, `(a) ${what}: the draft was not written: ${w.err.split('\n')[0]}`);
    const before = snap(s), r = route(s, action, name);
    expect(p, /^self-check-empty \(retry-safe\): ideas\/one\/[a-z.]+ entry \d+ \(idea[a-z-]* [a-z -]+\) has an empty "## Self-check" section\./.test(r.error ?? '') && /Nothing was committed\.$/.test(r.error ?? ''), `(a) ${what}: not refused with self-check-empty: ${r.error ?? r.output}`);
    expect(p, snap(s) === before, `(a) ${what}: the refusal changed a ref or a draft`);
    fill(s.f(file));
    const r2 = route(s, action, name);
    expect(p, !r2.error && r2.commit && G(s.repo, ['rev-parse', 'ideas']).trim() === r2.commit, `(a) ${what}: the route did not commit once the section had text: ${r2.error ?? r2.output}`);
  }
  // K3 D2, cases 1 to 3: the intent entry's `## Owner answers` section. Nothing is committed on a refusal; the same route commits once a good section is written.
  {
    const OWNER = /^owner-answers \(retry-safe\): ideas\/one\/idea\.md entry \d+ \(idea intent\) /, put = (s, section) => {   // the draft with Self-check text and the given section (null: no section at all)
      const w = empty(s, intentArgs(s)); expect(p, w.status === 0, `(D2) the intent draft was not written: ${w.err.split('\n')[0]}`);
      let x = readFileSync(s.f('idea.md'), 'utf8').replace(/^## Self-check\n(?=\n)/m, `## Self-check\n${SELF_CHECK}\n`);
      x = section === null ? x.replace(/^## Owner answers\n\n/m, '') : x.replace(/^## Owner answers\n(?=\n)/m, `## Owner answers\n${section}\n`);
      writeFileSync(s.f('idea.md'), x);
    };
    for (const [n, what, section, why] of [['1', 'no section', null, /has no "## Owner answers" section\./], ['2', 'a line with no answer', 'superscript zero: recommended default', /ends in neither .*superscript zero: recommended default/]]) {
      const s = setup(`d2-${n}`, 'idea.intent'); put(s, section);
      const before = snap(s), r = route(s, 'idea.intent', 'left for now');
      expect(p, OWNER.test(r.error ?? '') && why.test(r.error ?? '') && /Nothing was committed\.$/.test(r.error ?? ''), `(D2 case ${n}) ${what}: not refused with owner-answers: ${r.error ?? r.output}`);
      expect(p, snap(s) === before, `(D2 case ${n}) ${what}: the refusal changed a ref or a draft`);
      const r2 = route(s, 'idea.intent', 'pursue now'); expect(p, OWNER.test(r2.error ?? ''), `(D2 case ${n}) ${what}: the pursue now route did not refuse: ${r2.error ?? r2.output}`);
    }
    const APPR = 'approval: answered: "Approve and pursue now."';   // K3 D2 rework: the first line is the stop's main approval
    let s = setup('d2-3', 'idea.intent'); put(s, `${APPR}\na deferred open question: dropped\nsuperscript zero: answered: "ASCII zero only"`);
    let r = route(s, 'idea.intent', 'left for now'); expect(p, !r.error && r.commit, `(D2 case 3) dropped and answered lines: ${r.error ?? r.output}`);
    s = setup('d2-3c', 'idea.intent'); put(s, `${APPR}\nsuperscript zero: answered: "ASCII zero only"`); r = route(s, 'idea.intent', 'left for now'); expect(p, !r.error && r.commit, `(D2 case 3) an answered line: ${r.error ?? r.output}`);
    // owner-stops-by-turn, task 8.1 (K3 D2 rework, case 6): the words of the main approval may carry an item the approval accepted as recommended
    s = setup('d2-6', 'idea.intent'); put(s, `${APPR}\ndone item 3: answered: "Approve and pursue now."`);
    r = route(s, 'idea.intent', 'left for now');
    expect(p, !r.error && r.commit, `(D2 case 6) a done item line carrying the approval's words: ${r.error ?? r.output}`);
    s = setup('d2-7', 'idea.intent'); put(s, `${APPR}\nsuperscript zero: dropped`); r = route(s, 'idea.intent', 'left for now'); expect(p, !r.error && r.commit, `(D2 case 7) the item dropped: ${r.error ?? r.output}`);
    s = setup('d2-8', 'idea.intent'); put(s, `${APPR}\nsuperscript zero: answered: "Plain zero only."`); r = route(s, 'idea.intent', 'left for now'); expect(p, !r.error && r.commit, `(D2 case 8) the item answered in different words: ${r.error ?? r.output}`);
    // K3 D2 second rework, cases 9 to 11: a line about a done item names it as `done item <n>`; a listed item is never `dropped`, and a nice-to-have needs its own answer
    const DONE = '1. Done 1 (must-have): the check passes — observed by: check\n4. Done 4 (nice-to-have): rows join the test table — observed by: owner', putDone = (s, section) => { put(s, section); writeFileSync(s.f('idea.md'), readFileSync(s.f('idea.md'), 'utf8').replace(/^## Definition of done\n\n/m, `## Definition of done\n${DONE}\n\n`)); };
    s = setup('d2-9', 'idea.intent'); putDone(s, `${APPR}\ndone item 4 (rows join the test table): dropped`);
    const b9 = snap(s); r = route(s, 'idea.intent', 'left for now');
    expect(p, OWNER.test(r.error ?? '') && /done item 4/.test(r.error ?? '') && /still in/.test(r.error ?? '') && /Nothing was committed\.$/.test(r.error ?? ''), `(D2 case 9) an item dropped but still listed: not refused with owner-answers: ${r.error ?? r.output}`);
    expect(p, snap(s) === b9, `(D2 case 9) the refusal changed a ref or a draft`);
    s = setup('d2-10', 'idea.intent'); putDone(s, APPR); const b10 = snap(s); r = route(s, 'idea.intent', 'left for now');
    expect(p, OWNER.test(r.error ?? '') && /done item 4/.test(r.error ?? '') && /Nothing was committed\.$/.test(r.error ?? '') && snap(s) === b10, `(D2 case 10) a nice-to-have with no line of its own: not refused with owner-answers: ${r.error ?? r.output}`);
    s = setup('d2-11', 'idea.intent'); putDone(s, `${APPR}\ndone item 4 (rows join the test table): answered: "Yes, add the rows too."`); r = route(s, 'idea.intent', 'left for now');
    expect(p, !r.error && r.commit, `(D2 case 11) a nice-to-have with its own different answer: ${r.error ?? r.output}`);
    s = setup('d2-12', 'idea.intent'); putDone(s, 'none'); const b12 = snap(s); r = route(s, 'idea.intent', 'left for now');   // review finding 1: `none` does not skip the nice-to-have check
    expect(p, OWNER.test(r.error ?? '') && /done item 4/.test(r.error ?? '') && /Nothing was committed\.$/.test(r.error ?? '') && snap(s) === b12, `(D2 case 12) a nice-to-have with the section \`none\` and no owner words: not refused with owner-answers: ${r.error ?? r.output}`);
    s = setup('d2-6b', 'idea.intent'); put(s, 'superscript zero: answered: "ASCII zero only"'); r = route(s, 'idea.intent', 'left for now'); expect(p, OWNER.test(r.error ?? '') && /not the main approval/.test(r.error ?? ''), `(D2 rework) a section whose first line is not the approval: ${r.error ?? r.output}`);
    s = setup('d2-3b', 'idea.intent'); put(s, 'none'); r = route(s, 'idea.intent', 'pursue now'); expect(p, !r.error && r.commit, `(D2 case 3) the word none: ${r.error ?? r.output}`);
  }
  // (b) withdraw with committed records and no disposition entry prints the rule and commits nothing; with the entry drafted it commits
  let s = setup('b', 'idea.intent'); filled(s, intentArgs(s));
  let r = route(s, 'idea.intent', 'left for now');
  expect(p, !r.error && r.commit, `(b) the intent was not committed first: ${r.error ?? r.output}`);
  let before = snap(s); const tip = G(s.repo, ['rev-parse', 'ideas']).trim();
  r = route(s, 'idea.intent', 'withdraw');
  expect(p, /^close-incomplete \(retry-safe\): idea one has committed records/.test(r.error ?? '') && (r.error ?? '').includes(`\n${RULE}Closing an idea: close with a trace\n`) && /\nClose an idea only when|\*\*What closing is\.\*\*/.test(r.error ?? '') && /Nothing was committed\./.test(r.error ?? ''), `(b) withdraw: not refused with close-incomplete and the rule: ${(r.error ?? r.output).slice(0, 200)}`);
  expect(p, snap(s) === before && G(s.repo, ['rev-parse', 'ideas']).trim() === tip, '(b) the refusal changed a ref or a draft');
  expect(p, filled(s, dispArgs(s, 'withdrawn')).status === 0, '(b) the disposition draft was not written');
  before = snap(s);
  r = route(s, 'idea.intent', 'withdraw');
  expect(p, /^trace-incomplete \(retry-safe\): .*\(no trace table\)/.test(r.error ?? '') && /Nothing was committed\.$/.test(r.error ?? '') && snap(s) === before && G(s.repo, ['rev-parse', 'ideas']).trim() === tip, `(b) withdraw with no trace table: ${r.error ?? r.output}`);
  trace(s, [['Objective', ''], ['Boundaries', 'idea two @ abc12'], ['Done 1: x', 'idea two @ abc1234'], ['Question 1: y', '<target> @ <commit>, or dropped: "<the owner\'s words>"']]);
  r = route(s, 'idea.intent', 'withdraw');
  expect(p, /^trace-incomplete \(retry-safe\): .* 3 row\(s\) .*: Objective; Boundaries; Question 1: y\./.test(r.error ?? '') && r.error.includes('dropped: "<the owner\'s words>"') && !r.error.includes('owner approved') && G(s.repo, ['rev-parse', 'ideas']).trim() === tip, `(b) withdraw with three rows open: ${r.error ?? r.output}`);
  trace(s, [], 'none'); const t0 = readFileSync(s.f('ledger.md'), 'utf8');
  writeFileSync(s.f('ledger.md'), t0.replace(/\| Objective \|  \|\n\| Boundaries \| idea two @ abc12 \|\n/, '| Objective | Dropped: "not needed now" |\n| Boundaries | change two-b @ ABC12345 |\n').replace(/\| Question 1: y \|[^\n]*\n/, '| Question 1: y | dropped: "not needed now" |\n'));
  r = route(s, 'idea.intent', 'withdraw');
  expect(p, !r.error && r.commit && msgOf(s, r.commit).includes('Osgk-Writes: idea-ledger/disposition') && !(r.output ?? '').includes(NOTE), `(b) withdraw with the disposition drafted: ${r.error ?? r.output}`);
  // owner-stops-by-turn, task 9.1: a dropped row carries the owner's words
  { const {cellComplete} = await imp('bin/lib/trace-table.mjs');
    expect(p, cellComplete('dropped: "not needed now"') && !cellComplete('dropped, owner approved') && !cellComplete('dropped: ""') && !cellComplete('dropped: '), `9.1 dropped cells: ${['dropped: "not needed now"', 'dropped, owner approved', 'dropped: ""'].map(c => cellComplete(c)).join()}`); }
  // the same for change.propose
  s = setup('b-cp', 'change.propose');
  r = route(s, 'change.propose', 'withdraw');
  expect(p, /^close-incomplete \(retry-safe\)/.test(r.error ?? '') && (r.error ?? '').includes(RULE), `(b) change.propose withdraw: ${(r.error ?? r.output).slice(0, 200)}`);
  // (c) withdraw with nothing committed goes on as at the base
  s = setup('c', 'idea.intent'); r = route(s, 'idea.intent', 'withdraw');
  expect(p, !r.error && r.commit === null && /^nothing committed: /m.test(r.output), `(c) withdraw with nothing committed: ${r.error ?? r.output}`);
  s = setup('c-draft', 'idea.intent'); filled(s, intentArgs(s)); r = route(s, 'idea.intent', 'withdraw');
  expect(p, !r.error && r.commit && !/close-incomplete/.test(r.output) && !r.output.includes(NOTE), `(c) withdraw with only an uncommitted draft: ${r.error ?? r.output}`);
  // (d) route elsewhere with committed records and no disposition entry is not refused: it commits as at the base and prints the line
  s = setup('d', 'idea.intent'); commitOn(s.repo, 'ideas', {'ideas/two/idea.md': 'x\n'}, 'two'); filled(s, intentArgs(s)); route(s, 'idea.intent', 'left for now');
  filled(s, intentArgs(s)); r = route(s, 'idea.intent', 'route elsewhere', AWAY);
  expect(p, !r.error && r.commit && msgOf(s, r.commit).includes('Osgk-Route: route elsewhere\n') && r.output.includes(`\n${NOTE}: `) && /routing\.close-with-a-trace, "Primary first, then close"/.test(r.output), `(d) route elsewhere: ${r.error ?? r.output}`);
  s = setup('d-none', 'idea.intent'); commitOn(s.repo, 'ideas', {'ideas/two/idea.md': 'x\n'}, 'two'); filled(s, intentArgs(s)); r = route(s, 'idea.intent', 'route elsewhere', AWAY);
  expect(p, !r.error && r.commit && !r.output.includes(NOTE), `(d) route elsewhere with nothing committed before: ${r.error ?? r.output}`);
  // (e) route elsewhere with the disposition entry drafted commits it, with no added line
  s = setup('e', 'idea.intent'); filled(s, intentArgs(s)); route(s, 'idea.intent', 'left for now');
  expect(p, filled(s, dispArgs(s, 'absorbed')).status === 0, '(e) the disposition draft was not written');
  trace(s, [['Objective', 'idea two @ abc1234'], ['Question 1: y', '']]);
  before = snap(s);
  r = route(s, 'idea.intent', 'route elsewhere');
  expect(p, /^trace-incomplete \(retry-safe\): .* 1 row\(s\) .*: Question 1: y\./.test(r.error ?? '') && snap(s) === before, `(e) route elsewhere with an empty row: ${r.error ?? r.output}`);
  writeFileSync(s.f('ledger.md'), readFileSync(s.f('ledger.md'), 'utf8').replace('| Question 1: y |  |', '| Question 1: y | idea two @ abc1234 |'));
  r = route(s, 'idea.intent', 'route elsewhere');
  expect(p, !r.error && r.commit && msgOf(s, r.commit).includes('Osgk-Writes: idea-ledger/disposition') && !r.output.includes(NOTE), `(e) route elsewhere with the disposition drafted: ${r.error ?? r.output}`);
  // (f) the second form needs the to-be-closed follow-up in "Other open items" (routing-adapter D2); another open follow-up does not count
  const fuText = (id, summary) => `entry: ${id}\nkind: follow-up\nrecord: follow-ups\nidea: one\naction: idea.intent\nroute: route elsewhere\ndate: 2026-11-10\nsession: s\nsource: s\npurpose: p\nauthority: none needed\nbase: abc1234\nsummary: ${summary}\nfor: idea one\nstatus: open\nnote: \n\n## Primary target\nx\n`;
  s = setup('f', 'idea.intent'); filled(s, intentArgs(s)); route(s, 'idea.intent', 'left for now');
  commitOn(s.repo, 'ideas', {'follow-ups/2026-11-10-close.md': fuText('2026-11-10-close', 'to be closed: content routed to idea two'), 'follow-ups/2026-11-10-other.md': fuText('2026-11-10-other', 'something else')}, 'follow-ups');
  filled(s, dispArgs(s, 'superseded')); trace(s, [['Objective', 'idea two @ abc1234']], '2026-11-10-other: dropped, "not needed"');
  before = snap(s);
  r = route(s, 'idea.intent', 'route elsewhere');
  expect(p, /^open-items-incomplete \(retry-safe\): .*follow-up 2026-11-10-close\b/.test(r.error ?? '') && !/2026-11-10-other/.test((r.error ?? '').replace(/^.*?follow-up /, '')) && snap(s) === before, `(f) the to-be-closed follow-up not listed: ${r.error ?? r.output}`);
  writeFileSync(s.f('ledger.md'), readFileSync(s.f('ledger.md'), 'utf8').replace('2026-11-10-other:', '2026-11-10-close: done, idea two @ abc1234\n2026-11-10-other:'));
  r = route(s, 'idea.intent', 'route elsewhere');
  expect(p, !r.error && r.commit && msgOf(s, r.commit).includes('Osgk-Writes: idea-ledger/disposition'), `(f) the follow-up listed: ${r.error ?? r.output}`);
  return p;
});

// Group 6: the follow-up draft line (D8a), written by point, done and drop when they copy a committed file.
await group(6, 'the follow-up draft line: written by point, done and drop when they copy a committed file', async () => {
  const p = [], fu = (id, status = 'open') => `entry: ${id}\nkind: follow-up\nrecord: follow-ups\nidea: one\naction: idea.intent\nroute: pending\ndate: 2026-11-10\nsession: s\nsource: s\npurpose: p\nauthority: the owner said so\nbase: abc1234\nsummary: ${id}\nfor: idea one\nstatus: ${status}\nnote: \n\n## Primary target\nx\n`;
  const repo = scratchRepo(join(TMP, 'g6-repo'), [{files: {'follow-ups/2026-11-10-a.md': fu('2026-11-10-a'), 'follow-ups/2026-11-10-b.md': fu('2026-11-10-b'), 'follow-ups/2026-11-10-c.md': fu('2026-11-10-c')}}]);
  const tip = G(repo, ['rev-parse', 'ideas']).trim(), env = {PI_SESSION_ID: 'sess-6', TMPDIR: join(TMP, 'g6-tmp')};
  for (const [verb, args, id] of [['point', ['2026-11-10-a', 'idea two', '--owner', 'move it'], '2026-11-10-a'], ['done', ['2026-11-10-b', '--by', 'idea one', '--ref', 'entry 3'], '2026-11-10-b'], ['drop', ['2026-11-10-c', '--owner', 'not needed'], '2026-11-10-c']]) {
    const r = nodeRun('bin/follow-up.mjs', [verb, ...args, '--repo', repo], {env, cwd: repo});
    const text = existsSync(join(repo, 'follow-ups', `${id}.md`)) ? readFileSync(join(repo, 'follow-ups', `${id}.md`), 'utf8') : '';
    expect(p, r.status === 0 && text.startsWith(`<!-- osgk-draft: of ${tip} by sess-6 -->\nentry: ${id}\n`), `${verb}: the draft does not begin with the draft line: ${r.err.split('\n')[0]} ${text.split('\n')[0]}`);
  }
  // a second change to a draft already made keeps its line and adds none
  const r = nodeRun('bin/follow-up.mjs', ['point', '2026-11-10-a', 'idea three', '--owner', 'again', '--repo', repo], {env, cwd: repo});
  const text = readFileSync(join(repo, 'follow-ups/2026-11-10-a.md'), 'utf8');
  expect(p, r.status === 0 && (text.match(/osgk-draft/g) ?? []).length === 1, 'a draft changed again gets a second draft line');
  // the route's follow-up check (D8a): a later commit touching the file refuses follow-up-moved; otherwise the line is removed
  const envL = labelled(join(TMP, 'g6-sessions'), 'sess-6', {mode: 'GOVERNED', target: 'idea one', action: 'idea.intent'}, repo);
  const me = A.caller(envL); readCard(me, envL, 'idea.intent');
  const go = () => { try { return AC.route({action: 'idea.intent', routeName: 'left for now', cwd: repo, env: envL, me, find: () => ({planner: null, sessions: []})}); } catch (e) { return {error: e.message}; } };
  commitOn(repo, 'ideas', {'follow-ups/2026-11-10-b.md': fu('2026-11-10-b', 'done')}, 'moved');
  const before = readFileSync(join(repo, 'follow-ups/2026-11-10-a.md'), 'utf8');
  let g = go();
  expect(p, /^follow-up-moved \(retry-safe\): follow-ups\/2026-11-10-b\.md/.test(g.error ?? '') && readFileSync(join(repo, 'follow-ups/2026-11-10-a.md'), 'utf8') === before, `follow-up-moved: ${g.error ?? g.output}`);
  rmSync(join(repo, 'follow-ups/2026-11-10-b.md'));
  g = go();
  const done = g.commit ? G(repo, ['show', `${g.commit}:follow-ups/2026-11-10-a.md`]) : '';
  expect(p, !g.error && done.startsWith('entry: 2026-11-10-a\n') && done.includes('for: idea three') && !done.includes('osgk-draft'), `the draft line is not removed in the commit: ${g.error ?? g.output}`);
  return p;
});

// Group 7: change.propose's route `meaning written` (D9): the origin entry in the worktree, two commits, a second run, placement.
const CH = await imp('bin/lib/chain.mjs');
await group(7, 'change.propose\'s route: two commits, the became target filled, a second run, from either checkout, refusals, the primary checkout unchanged', async () => {
  const p = [];
  const rec = (args, o) => nodeRun('bin/record.mjs', ['write', ...args, '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {inProc: true, ...o});
  const setup = n => {
    const repo = scratchRepo(join(TMP, `g7-repo-${n}`)), ref = `sess-7-${n}`;
    writeFileSync(join(repo, '.git/info/exclude'), '/ideas/\n/follow-ups/\n');
    const out = {cwd: repo}, f = x => join(repo, 'ideas/one', x);
    rec(['--file', f('idea.md'), '--record', 'idea', '--kind', 'intent', '--idea', 'one', '--action', 'idea.intent', '--route', 'pursue now', '--session', 's', '--base', 'abc1234', '--summary', 'the intent'], out);
    rec(['--file', f('ledger.md'), '--record', 'idea-ledger', '--kind', 'sequencing decision', '--idea', 'one', '--action', 'idea.propose-sequence', '--route', 'single change', '--session', 's', '--base', 'abc1234', '--summary', 'one change', '--decision', 'single change', '--of', 'none'], out);
    commitOn(repo, 'ideas', {'ideas/one/idea.md': readFileSync(f('idea.md'), 'utf8'), 'ideas/one/ledger.md': readFileSync(f('ledger.md'), 'utf8')}, 'records');
    const env = labelled(join(TMP, `g7-sessions-${n}`), ref, {mode: 'GOVERNED', target: 'idea one', action: 'change.propose'}, repo);
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const me = A.caller(env); readCard(me, env, 'change.propose');
    return {repo, env, me};
  };
  const route = (s, o = {}) => { try { return AC.route({action: 'change.propose', routeName: 'meaning written', cwd: s.repo, env: s.env, me: s.me, find: () => ({planner: null, sessions: []}), change: 'alpha', decided: {'single-change-or-sequence': 'single change'}, ...o}); } catch (e) { return {error: e.message}; } };
  const back = s => {   // the session back in change.propose for idea one, with a card for it read whole
    A.store(s.me, {label: {mode: 'GOVERNED', target: 'idea one', action: 'change.propose'}, profile: 'planner'}, {env: s.env});
    D.deliver({reference: s.me.reference, action: 'change.propose', make: line => `<!-- run block -->\nrun: change.propose\n${line}\n# Action: change.propose\n`, env: s.env}); readCard(s.me, s.env, 'change.propose');
  };
  const primarySnap = s => [G(s.repo, ['rev-parse', 'main']), G(s.repo, ['symbolic-ref', 'HEAD']), G(s.repo, ['ls-files', '-s']), G(s.repo, ['status', '--porcelain'])].join('\n--\n');
  const write = s => {   // the agent's part of write-meaning: the worktree, the change folder, the origin entry, the became disposition
    const w = CP.worktreeCreate(s.repo, 'alpha', {idea: 'one'}), wt = w.path, F = join(wt, 'openspec/changes/alpha');
    mkdirSync(F, {recursive: true}); writeFileSync(join(F, 'proposal.md'), '# Proposal\n'); writeFileSync(join(F, 'design.md'), `# Design\n\n## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`);
    const d = CP.draftFirstRecords({repo: s.repo, wt, name: 'alpha', idea: 'one', item: 'none', approval: 'Approve the meaning', env: s.env});   // decision 4: the command drafts both records
    return {wt, ok: w.ok && d.ok, err: d.failure ?? ''};
  };
  // from the primary checkout: commit 1 on change/alpha, commit 2 on ideas, the became target filled, the primary checkout unchanged
  let s = setup('main'); const before = primarySnap(s);
  let w = write(s);
  expect(p, w.ok, `the drafts were not written: ${w.err}`);
  let r = route(s);
  const ap = G(s.repo, ['rev-parse', 'change/alpha']).trim(), m1 = G(s.repo, ['log', '-1', '--format=%B', ap]);
  // C4 D1/D8: the route continues into change.write in this session: the label moves to the change
  expect(p, !r.error && r.exit === 0 && /\nlabel now: mode: GOVERNED · target: change alpha · action: change\.write\n/.test(r.output) && /\nrun: change\.write · target change alpha\n/.test(r.output) && r.approval === ap, `meaning written: ${r.error ?? r.output}`);
  expect(p, m1.includes('Osgk-From: change.propose\nOsgk-Route: meaning written\nOsgk-Decided: single-change-or-sequence=single change\nOsgk-Decided: approve-meaning=approve and start now\nOsgk-To: change.write\nOsgk-Target: change/alpha\n') && m1.includes('Osgk-Writes: change-ledger/origin'), `commit 1's message: ${m1}`);
  const tree1 = G(s.repo, ['ls-tree', '-r', '--name-only', ap, 'openspec']).trim().split('\n');
  expect(p, tree1.join() === 'openspec/changes/alpha/design.md,openspec/changes/alpha/ledger.md,openspec/changes/alpha/proposal.md' && G(s.repo, ['show', `${ap}:openspec/changes/alpha/ledger.md`]).includes('route: meaning written\n'), `commit 1 holds: ${tree1.join()}`);
  const m2 = G(s.repo, ['log', '-1', '--format=%B', 'refs/heads/ideas']), led = G(s.repo, ['show', 'refs/heads/ideas:ideas/one/ledger.md']);
  expect(p, r.commit === G(s.repo, ['rev-parse', 'refs/heads/ideas']).trim() && m2.includes('Osgk-Target: idea/one\n') && m2.includes('Osgk-Writes: idea-ledger/disposition') && led.includes(`target: change alpha @ ${ap}\n`) && led.includes('route: meaning written\n'), `commit 2: ${m2} ${led.slice(-400)}`);
  expect(p, primarySnap(s) === before && G(s.repo, ['status', '--porcelain', '--untracked-files=all']) === '', 'the default branch, HEAD, the index or git status of the primary checkout changed');
  expect(p, G(w.wt, ['status', '--porcelain']) === '', 'the worktree is not clean after commit 1');
  // the approval commit read by chain-reader by its trailers (G17)
  const ch = CH.chainRead(s.repo, 'change alpha', {defaultRef: 'main'});
  expect(p, ch.change?.approval === ap && ch.change.proposal.changedSince === false, `chain-reader's approval commit: ${ch.change?.approval}`);
  // a second run (the session back in change.propose) makes no second commit on change/alpha and nothing on ideas
  back(s); r = route(s);
  expect(p, !r.error && G(s.repo, ['rev-parse', 'change/alpha']).trim() === ap && r.commit === null && /approval commit found/.test(r.output), `a second run: ${r.error ?? r.output}`);
  // from the worktree, with commit 2 refused the first time: commit 1 stands, and the second run makes only commit 2
  s = setup('wt'); w = write(s);
  const ideas0 = G(s.repo, ['rev-parse', 'refs/heads/ideas']).trim();
  r = route({...s, repo: w.wt}, {beforeUpdate: ({attempt}) => { if (attempt === 1) commitOn(s.repo, 'ideas', {'ideas/one/ledger.md': 'theirs\n'}, 'other'); }});
  const ap2 = G(s.repo, ['rev-parse', 'change/alpha']).trim(), n1 = G(s.repo, ['rev-list', '--count', 'change/alpha']).trim();
  expect(p, /^clash \(retry-safe\).*stands; run the route again to make only the commit on ideas\./.test(r.error ?? '') && G(s.repo, ['log', '-1', '--format=%B', ap2]).includes('Osgk-Route: meaning written'), `commit 2 refused: ${r.error ?? r.output}`);
  G(s.repo, ['update-ref', 'refs/heads/ideas', ideas0]);
  r = route({...s, repo: w.wt});
  expect(p, !r.error && G(s.repo, ['rev-parse', 'change/alpha']).trim() === ap2 && G(s.repo, ['rev-list', '--count', 'change/alpha']).trim() === n1 && r.commit && G(s.repo, ['show', 'refs/heads/ideas:ideas/one/ledger.md']).includes(`target: change alpha @ ${ap2}`), `the second run from the worktree: ${r.error ?? r.output}`);
  // owner-stops-by-turn, task 9.3: drafts of closed sessions are taken, from any checkout; a draft of an open session is listed with its state
  { const sd = setup('drafts'), wd = write(sd), fu = (id, session, idea) => `entry: ${id}\nkind: follow-up\nrecord: follow-ups\nidea: ${idea}\naction: idea.intent\nroute: route elsewhere\ndate: 2026-11-10\nsession: ${session}\nsource: s\npurpose: p\nauthority: none needed\nbase: abc1234\nsummary: ${id}\nfor: idea ${idea}\nstatus: open\nnote: \n\n## Note\nx\n`;
    mkdirSync(join(sd.repo, 'follow-ups'), {recursive: true}); mkdirSync(join(wd.wt, 'follow-ups'), {recursive: true});
    writeFileSync(join(sd.repo, 'follow-ups/2026-11-10-by-closed.md'), fu('2026-11-10-by-closed', 'sess-closed', 'one'));
    writeFileSync(join(wd.wt, 'follow-ups/2026-11-10-by-gone.md'), fu('2026-11-10-by-gone', 'sess-gone', 'one'));
    writeFileSync(join(sd.repo, 'follow-ups/2026-11-10-by-open.md'), fu('2026-11-10-by-open', 'sess-open', 'one'));
    writeFileSync(join(sd.repo, 'follow-ups/2026-11-10-other.md'), fu('2026-11-10-other', 'sess-closed', 'two'));
    const st = ref => ({'sess-closed': 'closed', 'sess-open': 'running'}[ref] ?? 'missing');
    const rd = route(sd, {sessionState: st});
    const onIdeas = G(sd.repo, ['ls-tree', '-r', '--name-only', 'refs/heads/ideas']).split('\n');
    expect(p, !rd.error && onIdeas.includes('follow-ups/2026-11-10-by-closed.md') && onIdeas.includes('follow-ups/2026-11-10-by-gone.md') && !onIdeas.includes('follow-ups/2026-11-10-by-open.md') && !onIdeas.includes('follow-ups/2026-11-10-other.md'), `9.3 drafts taken: ${rd.error ?? rd.output} ${onIdeas}`);
    expect(p, /other drafts, left where they are:[\s\S]*2026-11-10-by-open\.md[^\n]*written by session sess-open, running/.test(rd.output ?? ''), `9.3 the open draft is listed with its session: ${rd.output?.slice(-600)}`);
    expect(p, existsSync(join(sd.repo, 'follow-ups/2026-11-10-other.md')) && existsSync(join(sd.repo, 'follow-ups/2026-11-10-by-open.md')), '9.3 a draft left behind was changed'); }
  // review 39 line 7: a call that failed says nothing about a session; its draft stays where it is, listed with the state unknown
  { const sd = setup('drafts-unknown'); mkdirSync(join(sd.repo, 'follow-ups'), {recursive: true});
    writeFileSync(join(sd.repo, 'follow-ups/2026-11-10-by-silent.md'), `entry: 2026-11-10-by-silent\nkind: follow-up\nrecord: follow-ups\nidea: one\naction: idea.intent\nroute: route elsewhere\ndate: 2026-11-10\nsession: sess-silent\nsource: s\npurpose: p\nauthority: none needed\nbase: abc1234\nsummary: s\nfor: idea one\nstatus: open\nnote: \n\n## Note\nx\n`);
    write(sd);
    const ru = route(sd, {sessionState: () => 'unknown'}), onI = G(sd.repo, ['ls-tree', '-r', '--name-only', 'refs/heads/ideas']).split('\n');
    expect(p, !ru.error && !onI.includes('follow-ups/2026-11-10-by-silent.md') && existsSync(join(sd.repo, 'follow-ups/2026-11-10-by-silent.md')) && /2026-11-10-by-silent\.md[^\n]*written by session sess-silent, unknown/.test(ru.output ?? ''), `9.3 an unknown state keeps the draft: ${ru.error ?? ru.output?.slice(-400)}`); }
  // change-records-missing (D9): the origin entry missing, the became disposition missing, a disposition with no target line;
  // nothing committed on either branch, the drafts unchanged; the route passes once the record is written
  const CRM = /^change-records-missing \(retry-safe\): the route "meaning written" needs the records that write-meaning writes, and one is missing\. Nothing was committed on either branch\.\n- /;
  const drafts = (s, wt) => [G(s.repo, ['for-each-ref', '--format=%(refname) %(objectname)']), readFileSync(join(s.repo, 'ideas/one/ledger.md'), 'utf8'), existsSync(join(wt, 'openspec/changes/alpha/ledger.md')) ? readFileSync(join(wt, 'openspec/changes/alpha/ledger.md'), 'utf8') : null, G(wt, ['status', '--porcelain', '--untracked-files=all'])].join('\n--\n');
  const origin = (s, wt) => rec(['--file', join(wt, 'openspec/changes/alpha/ledger.md'), '--record', 'change-ledger', '--kind', 'origin', '--change', 'alpha', '--summary', 'origin', '--item', 'none'], {env: s.env, cwd: wt});
  const disposition = (s, target = ['--target', 'change alpha'], proc = false) => rec(['--file', join(s.repo, 'ideas/one/ledger.md'), '--record', 'idea-ledger', '--kind', 'disposition', '--summary', 'became alpha', '--outcome', 'became', ...target], {env: s.env, cwd: s.repo, inProc: !proc});
  const folder = s => { const w = CP.worktreeCreate(s.repo, 'alpha', {idea: 'one'}), F = join(w.path, 'openspec/changes/alpha'); mkdirSync(F, {recursive: true}); writeFileSync(join(F, 'proposal.md'), '# Proposal\n'); writeFileSync(join(F, 'design.md'), `# Design\n\n## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`); return w.path; };
  // the origin entry missing
  s = setup('crm-origin'); let wt = folder(s); disposition(s); let b4 = drafts(s, wt);
  r = route(s);
  expect(p, CRM.test(r.error ?? '') && r.error.includes("- the change ledger's origin entry, naming idea one: in openspec/changes/alpha/ledger.md in the change's worktree") && r.error.includes('./osgk record-header --file openspec/changes/alpha/ledger.md --kind origin --summary') && r.error.includes('--item <item or none> --planning-only "<the owner\'s \'plan only\' words, or none>"') && !r.error.includes('became disposition') && drafts(s, wt) === b4, `the origin entry missing: ${r.error ?? r.output}`);
  origin(s, wt); r = route(s);
  expect(p, !r.error && r.approval && r.commit, `the route once the origin entry is written: ${r.error ?? r.output}`);
  // task 6.1: both records missing: one refusal lists both calls; the calls as printed (the record and the target derived from --file) are accepted
  s = setup('crm-both'); wt = folder(s); b4 = drafts(s, wt); r = route(s);
  expect(p, /^change-records-missing \(retry-safe\): .*both are missing\. Nothing was committed on either branch\.\n- the change ledger's origin entry/.test(r.error ?? '') && r.error.includes('\n- the idea\'s became disposition') && !/--record |--change alpha/.test(r.error) && drafts(s, wt) === b4, `both missing in one refusal: ${r.error ?? r.output}`);
  { const o = rec(['--file', 'openspec/changes/alpha/ledger.md', '--kind', 'origin', '--summary', 'origin', '--item', 'none'], {env: s.env, cwd: wt}), d = rec(['--file', 'ideas/one/ledger.md', '--kind', 'disposition', '--outcome', 'became', '--target', 'change alpha', '--summary', 'became alpha'], {env: s.env, cwd: s.repo});
    expect(p, o.status === 0 && d.status === 0, `the printed calls: ${o.err}${d.err}`.split('\n')[0]); r = route(s); expect(p, !r.error && r.commit, `the route after both printed calls: ${r.error ?? r.output}`); }
  // task 5.1: an origin entry's Idea and Roadmap item sections are drafted from the ideas branch when the body leaves them empty
  s = setup('crm-draft'); wt = folder(s); disposition(s);
  { const bf = join(wt, 'b.md'); writeFileSync(bf, '## Idea\n\n## Roadmap item\n');
    const o = rec(['--file', join(wt, 'openspec/changes/alpha/ledger.md'), '--record', 'change-ledger', '--kind', 'origin', '--change', 'alpha', '--summary', 'origin', '--item', 'none', '--body-file', bf], {env: s.env, cwd: wt}), L = readFileSync(join(wt, 'openspec/changes/alpha/ledger.md'), 'utf8');
    expect(p, o.status === 0 && /^## Idea\nidea one; its records read on the ideas branch at [0-9a-f]{9}/m.test(L) && /^## Roadmap item\nnone: a single change/m.test(L), `origin drafted: ${o.err}\n${L.slice(-500)}`); }
  // the became disposition missing
  s = setup('crm-became'); wt = folder(s); origin(s, wt); b4 = drafts(s, wt);
  r = route(s);
  expect(p, CRM.test(r.error ?? '') && r.error.includes(`- the idea's became disposition, with outcome: became and the line "target: change alpha": in ideas/one/ledger.md in the primary checkout ${s.repo}.`) && r.error.includes('./osgk record-header --file ideas/one/ledger.md --kind disposition --outcome became --target "change alpha"') && drafts(s, wt) === b4, `the became disposition missing: ${r.error ?? r.output}`);
  // a disposition with no target: change <name> line
  const nt = disposition(s, [], true); b4 = drafts(s, wt);   // the one process case of this group: record.mjs write as a command (D7)
  expect(p, nt.status === 0 && /outcome: became/.test(readFileSync(join(s.repo, 'ideas/one/ledger.md'), 'utf8')) && !/^target: /m.test(readFileSync(join(s.repo, 'ideas/one/ledger.md'), 'utf8')), `the disposition with no target line was not written: ${nt.err.split('\n')[0]}`);
  r = route(s);
  expect(p, CRM.test(r.error ?? '') && r.error.includes("the idea's became disposition") && drafts(s, wt) === b4, `a disposition with no target line: ${r.error ?? r.output}`);
  disposition(s); r = route(s);
  expect(p, !r.error && r.approval && r.commit && G(s.repo, ['show', 'refs/heads/ideas:ideas/one/ledger.md']).includes(`target: change alpha @ ${r.approval}`), `the route once the disposition is written: ${r.error ?? r.output}`);
  // the trial (D5, item 1): the design needs a Self-check section with text; nothing is committed on either branch until it has
  s = setup('sce'); w = write(s);
  const dsg = join(w.wt, 'openspec/changes/alpha/design.md'), good = readFileSync(dsg, 'utf8');
  for (const [what, text] of [['an empty section', '# Design\n\n## Self-check\n\n## Other\ntext\n'], ['no section', '# Design\n'], ['no file', null]]) {
    if (text === null) rmSync(dsg); else writeFileSync(dsg, text);
    const a0 = G(s.repo, ['rev-parse', 'change/alpha']).trim(), i0 = G(s.repo, ['rev-parse', 'refs/heads/ideas']).trim();
    r = route(s);
    expect(p, /^self-check-empty \(retry-safe\): openspec\/changes\/alpha\/design\.md in \S+ has an empty "## Self-check" section/.test(r.error ?? '') && /Nothing was committed\.$/.test(r.error ?? ''), `design with ${what}: ${r.error ?? r.output}`);
    expect(p, G(s.repo, ['rev-parse', 'change/alpha']).trim() === a0 && G(s.repo, ['rev-parse', 'refs/heads/ideas']).trim() === i0, `design with ${what}: a branch moved`);
  }
  // task 4.2 (records-written-by-commands): a one-line `clean:` Self-check is text, and passes
  writeFileSync(dsg, good.replace(/## Self-check\n[\s\S]*$/, '## Self-check\nclean: checked the decisions against the intent\n')); r = route(s);
  expect(p, !r.error && r.approval && G(s.repo, ['rev-parse', 'change/alpha']).trim() === r.approval, `design with a one-line clean self-check: ${r.error ?? r.output}`);
  // K3 D2, cases 4 and 5: the design's `## Owner answers` section at meaning written; a design whose section lists an offered edit with no owner words is refused
  let dsgOA;
  const DOA = x => `# Design\n\n${x}\n\n## Self-check\n${SELF_CHECK}\n`;
  for (const [what, text, why] of [['no section', '# Design\n\n## Self-check\n' + SELF_CHECK + '\n', /has no "## Owner answers" section/], ['an offered test edit with no owner words', DOA('## Owner answers\nan extra case for the old test file: recommended'), /ends in neither .*an extra case for the old test file: recommended/]]) {
    s = setup(`d2-${what.length}`); w = write(s); dsgOA = join(w.wt, 'openspec/changes/alpha/design.md'); writeFileSync(dsgOA, text);   // a fresh change for each case, so one case's commit never reaches the next
    const a0 = G(s.repo, ['rev-parse', 'change/alpha']).trim(), i0 = G(s.repo, ['rev-parse', 'refs/heads/ideas']).trim();
    r = route(s);
    expect(p, /^owner-answers \(retry-safe\): openspec\/changes\/alpha\/design\.md in \S+ /.test(r.error ?? '') && why.test(r.error ?? '') && /Nothing was committed\.$/.test(r.error ?? ''), `(D2) design with ${what}: ${r.error ?? r.output}`);
    expect(p, G(s.repo, ['rev-parse', 'change/alpha']).trim() === a0 && G(s.repo, ['rev-parse', 'refs/heads/ideas']).trim() === i0, `(D2) design with ${what}: a branch moved`);
  }
  s = setup('d2-ok'); w = write(s); writeFileSync(join(w.wt, 'openspec/changes/alpha/design.md'), DOA('## Owner answers\nnone')); r = route(s);
  expect(p, !r.error && r.approval && G(s.repo, ['rev-parse', 'change/alpha']).trim() === r.approval, `(D2 case 4) a design with Owner answers none: ${r.error ?? r.output}`);
  // refusals: no --change; no worktree; another change's files in the worktree; an origin entry for another change; another checkout
  s = setup('refuse');
  r = route(s, {change: null});
  expect(p, /^needs-change \(retry-safe\)/.test(r.error ?? ''), `no --change: ${r.error ?? r.output}`);
  r = route(s);
  expect(p, /^no-worktree \(stop\)/.test(r.error ?? ''), `no worktree: ${r.error ?? r.output}`);
  w = write(s); mkdirSync(join(w.wt, 'openspec/changes/beta'), {recursive: true}); writeFileSync(join(w.wt, 'openspec/changes/beta/x.md'), 'x\n');
  const tipA = G(s.repo, ['rev-parse', 'change/alpha']).trim(), tipI = G(s.repo, ['rev-parse', 'refs/heads/ideas']).trim();
  r = route(s);
  expect(p, /^worktree-holds-other \(stop\)/.test(r.error ?? '') && G(s.repo, ['rev-parse', 'change/alpha']).trim() === tipA && G(s.repo, ['rev-parse', 'refs/heads/ideas']).trim() === tipI, `another change's files: ${r.error ?? r.output}`);
  rmSync(join(w.wt, 'openspec/changes/beta'), {recursive: true});
  const lf = join(w.wt, 'openspec/changes/alpha/ledger.md'); writeFileSync(lf, readFileSync(lf, 'utf8').replace('change: alpha\n', 'change: gamma\n'));
  r = route(s);
  expect(p, /^entry-elsewhere \(retry-safe\)/.test(r.error ?? '') && G(s.repo, ['rev-parse', 'change/alpha']).trim() === tipA, `an origin entry for another change: ${r.error ?? r.output}`);
  const other = join(TMP, 'g7-other'); G(s.repo, ['worktree', 'add', '-q', '-b', 'change/zeta', other]);
  r = route({...s, repo: other});
  expect(p, /^wrong-checkout \(stop\)/.test(r.error ?? ''), `another worktree: ${r.error ?? r.output}`);
  // R2b D1 (Automated Evidence 1): the became close is refused while a follow-up the idea raised is unconfirmed; nothing moves
  // (HEAD, the index, the refs, the session log); it commits as before once the follow-up is confirmed for a target, or dropped
  {
    const FU = await imp('bin/lib/follow-ups.mjs');
    const NOTE9 = FU.HEADINGS.map(h => `## ${h}\ntext\n`).join('\n');
    const raise = s => FU.addFollowUp({repo: s.repo, for: 'idea one', slug: 'later', summary: 'noticed later', noteText: NOTE9, header: {idea: 'one', action: 'change.propose', route: 'pending', session: 's', source: 's', purpose: 'p', base: 'abc1234'}}).id;
    const snap = s => [G(s.repo, ['rev-parse', 'HEAD']), G(s.repo, ['ls-files', '-s']), G(s.repo, ['for-each-ref', '--format=%(refname) %(objectname)']), readFileSync(s.env.PI_SESSION_FILE, 'utf8')].join('\n--\n');
    const GS = await imp('bin/lib/git-store.mjs');
    for (const settle of ['point', 'drop', 'committed', 'leftover']) {   // committed (R2b round 2, run s-2): committed unconfirmed on ideas by an earlier route, then pointed; leftover (run s-3): the same with the committed file left in the checkout
      s = setup(`fu-${settle}`); w = write(s);
      const id = raise(s);
      if (settle === 'committed' || settle === 'leftover') {
        const f = join(s.repo, 'follow-ups', `${id}.md`); writeFileSync(f, readFileSync(f, 'utf8').replace(FU.DRAFT_LINE, ''));
        GS.commitFiles({repo: s.repo, branch: 'ideas', paths: [`follow-ups/${id}.md`], message: 'an earlier route'}); if (settle === 'committed') rmSync(f);
      }
      const b0 = snap(s);
      r = route(s);
      expect(p, /^follow-up-unconfirmed \(stop\): idea one cannot close as became while a follow-up it raised is unconfirmed: /.test(r.error ?? '') && r.error.includes(id) && r.error.includes(`./osgk follow-up point ${id} `) && r.error.includes(`./osgk follow-up drop ${id} --owner`) && /Nothing was committed\.$/.test(r.error) && snap(s) === b0 && true, `${settle}: the became close with an unconfirmed follow-up: ${r.error ?? r.output}`);
      if (settle !== 'drop') FU.pointFollowUp({repo: s.repo, id, destination: 'new idea: later work', owner: 'keep it for later', session: s.me.reference});   // as the CLI: the label's session
      else FU.dropFollowUp({repo: s.repo, id, owner: 'not needed'});
      r = route(s);
      expect(p, !r.error && r.approval && r.commit && G(s.repo, ['show', 'refs/heads/ideas:ideas/one/ledger.md']).includes(`target: change alpha @ ${r.approval}`), `${settle}: the route once the follow-up is settled: ${r.error ?? r.output}`);
      if (settle === 'committed' || settle === 'leftover') { const fu = G(s.repo, ['show', `refs/heads/ideas:follow-ups/${id}.md`]); expect(p, /^status: open$/m.test(fu) && /^for: new idea: later work$/m.test(fu), `${settle}: the pointed follow-up committed on ideas with the route: ${fu.split('\n').filter(l => /^(for|status):/.test(l)).join('; ')}`); }
    }
  }
  // G9 (C4 task 1.2): the ordinary preflight runs before commit 1; a failure refuses preflight-failed with OpenSpec's lines kept
  s = setup('g9'); w = write(s);
  const osBad = fakeOpenspec(join(TMP, 'g7-os-bad'), {fail: {status: 'Error: schema spec-driven could not be resolved'}});
  const tips = () => G(s.repo, ['for-each-ref', '--format=%(refname) %(objectname)']);
  const t0 = tips();
  r = route({...s, env: {...s.env, OSGK_OPENSPEC_CLI: osBad.bin}});
  expect(p, /^preflight-failed \(stop\): openspec-preflight \(ordinary\)/.test(r.error ?? '') && r.error.includes('Error: schema spec-driven could not be resolved') && /Nothing was committed on either branch/.test(r.error) && tips() === t0, `G9 refusal: ${r.error ?? r.output}`);
  expect(p, readFileSync(osBad.log, 'utf8').includes('status --change alpha --json'), 'G9: the preflight did not read status for the change');
  return p;
});

// Group 10: record-header and follow-up add under a label (D7).
await group(10, 'record-header under a label: the header from the label, an option the label supplies refused, route pending, --change in the worktree; the approval commit read by chain-reader; outside a session as before', async () => {
  const p = [], repo = scratchRepo(join(TMP, 'g10-repo')), tip = G(repo, ['rev-parse', 'ideas']).trim();
  const env = labelled(join(TMP, 'g10-sessions'), 'sess-10', {mode: 'GOVERNED', target: 'idea one', action: 'idea.intent'}, repo);
  const file = join(repo, 'ideas/one/idea.md'); mkdirSync(dirname(file), {recursive: true});
  const base = ['--file', file, '--record', 'idea', '--kind', 'intent', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--summary', 'the intent', '--json'];
  let r = nodeRun('bin/record.mjs', ['write', ...base], {env, cwd: repo});
  const t = existsSync(file) ? readFileSync(file, 'utf8') : '';
  const today = new Date().toISOString().slice(0, 10);
  expect(p, r.status === 0 && t.includes('idea: one\n') && t.includes('action: idea.intent\n') && t.includes('route: pending\n') && t.includes('session: sess-10\n') && t.includes(`base: ${tip}\n`) && t.includes(`date: ${today}\n`), `the header does not come from the label: ${r.err.split('\n')[0]}\n${t.split('\n').slice(0, 12).join(' | ')}`);
  for (const opt of [['--idea', 'two'], ['--action', 'x'], ['--session', 'y'], ['--base', 'abc'], ['--date', '2026-01-01'], ['--change', 'c']]) {
    const before = existsSync(file) ? readFileSync(file, 'utf8') : '';
    r = nodeRun('bin/record.mjs', ['write', ...base, ...opt], {env, cwd: repo});
    expect(p, r.status === 1 && /^header-from-label \(retry-safe\): .*drop --/.test(r.err) && readFileSync(file, 'utf8') === before, `${opt[0]} under a label is not refused, or the file changed: ${r.status} ${r.err.split('\n')[0]}`);
    // R2b D2.7 (Automated Evidence 7): the refusal prints the exact call, with the dropped option removed
    const call = './osgk record-header ' + base.map(x => / /.test(x) ? `'${x}'` : x).join(' ');
    expect(p, r.err.split('\n').slice(0, 3).join('\n') === `header-from-label (retry-safe): in a session the header comes from its label; drop ${opt[0]}. Run instead:\n${call}\nNothing was written.`, `${opt[0]}: the refusal does not print the exact call: ${r.err.split('\n').slice(0, 3).join(' | ')}`);
  }
  // C7a D7 (Automated Evidence 7): a value equal to the label's is accepted and ignored, and the output says so; --help shows only the session form
  const f2 = join(repo, 'ideas/one/idea2.md');
  r = nodeRun('bin/record.mjs', ['write', ...base.map(x => x === file ? f2 : x).filter(x => x !== '--json'), '--idea', 'one', '--action', 'idea.intent'], {env, cwd: repo});
  const t2 = existsSync(f2) ? readFileSync(f2, 'utf8') : '';
  expect(p, r.status === 0 && /--idea: ignored: matches the session's label/.test(r.out) && /--action: ignored: matches the session's label/.test(r.out) && t2.includes('idea: one\n') && t2.includes('action: idea.intent\n') && t2.includes('session: sess-10\n'),
    `a matching --idea and --action are not accepted and ignored: ${r.status} ${r.err.split('\n')[0]} | ${r.out}`);
  r = nodeRun('bin/record.mjs', ['write', ...base, '--idea', 'two'], {env, cwd: repo});
  expect(p, r.status === 1 && /^header-from-label \(retry-safe\): .*drop --idea\. Run instead:\n\.\/osgk record-header /.test(r.err), `a different --idea is still refused: ${r.status} ${r.err.split('\n')[0]}`);
  for (const [args, rec] of [[['--help'], 'idea-ledger'], [['--help', '--record', 'idea'], 'idea'], [['help', '--record', 'change-ledger'], 'change-ledger']]) {
    r = nodeRun('bin/record.mjs', args[0] === 'help' ? args : ['write', ...args], {env, cwd: repo});
    const heads = [...(await imp('bin/lib/records.mjs')).catalogue().defs.values()].filter(d => d.record === rec && d.sections?.length);
    expect(p, r.status === 0 && !/--idea|--change|--action|--session|--base/.test(r.out.split('\n\n')[0]) && heads.length > 0 && heads.every(d => r.out.includes(`--kind ${d.kind}`) && r.out.includes(`body headings, in order (--body-file): ${d.sections.join(', ')}`)),
      `--help ${args.join(' ')} in a session: ${r.status} ${r.err.split('\n')[0]} | ${r.out.slice(0, 300)}`);
  }
  // change.propose: --change for the change ledger, only inside that change's worktree
  const envP = labelled(join(TMP, 'g10-sessions-p'), 'sess-10p', {mode: 'GOVERNED', target: 'idea one', action: 'change.propose'}, repo);
  const ledger = join(repo, 'openspec/changes/c/ledger.md'); mkdirSync(dirname(ledger), {recursive: true});
  const origin = ['--file', ledger, '--record', 'change-ledger', '--kind', 'origin', '--change', 'c', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--summary', 'origin', '--item', 'none', '--json'];
  r = nodeRun('bin/record.mjs', ['write', ...origin], {env: envP, cwd: repo});
  expect(p, r.status === 1 && /^wrong-checkout \(stop\)/.test(r.err) && !existsSync(ledger), `--change outside the change's worktree is not refused: ${r.status} ${r.err.split('\n')[0]}`);
  const wt = join(TMP, 'g10-wt-c'); G(repo, ['worktree', 'add', '-q', '-b', 'change/c', wt]);
  const ledgerW = join(wt, 'openspec/changes/c/ledger.md'); mkdirSync(dirname(ledgerW), {recursive: true});
  r = nodeRun('bin/record.mjs', ['write', ...origin.map(x => x === ledger ? ledgerW : x)], {env: envP, cwd: wt});
  const o = existsSync(ledgerW) ? readFileSync(ledgerW, 'utf8') : '';
  expect(p, r.status === 0 && o.includes('change: c\n') && o.includes('idea: one\n') && o.includes('action: change.propose\n') && o.includes('session: sess-10p\n') && o.includes('route: pending\n'), `the origin entry under change.propose: ${r.err.split('\n')[0]} ${o.split('\n').slice(0, 8).join(' | ')}`);
  // change.propose's own review entry (its self-check) in the change ledger: --change is taken and no idea is written, since only
  // the origin entry declares it (C4 task 9.1: the rehearsal's re-entry of change.propose was refused "idea is not a property")
  r = nodeRun('bin/record.mjs', ['write', '--file', ledgerW, '--record', 'change-ledger', '--kind', 'review', '--change', 'c', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--summary', 'the self-check',
    '--subject', 'proposal and design', '--coverage', 'bounded', '--rigor', 'Verification', '--result', 'pass', '--execution-approved', 'held', '--of', 'entries 1', '--json'], {env: envP, cwd: wt});
  const rv = existsSync(ledgerW) ? readFileSync(ledgerW, 'utf8').split(/^entry: /m).at(-1) : '';
  expect(p, r.status === 0 && /^kind: review$/m.test(rv) && rv.includes('change: c\n') && !/^idea: /m.test(rv) && rv.includes('action: change.propose\n'), `the review entry under change.propose: ${r.status} ${r.err.split('\n')[0]} ${rv.split('\n').slice(0, 6).join(' | ')}`);
  // C5 task 11.7 (d): a planner whose label names the idea writes an entry of the change ledger of a change the idea became: the
  // change from the file's path (or --change), checked against the origin entry's idea; another idea's label is refused
  const envW = labelled(join(TMP, 'g10-sessions-w'), 'sess-10w', {mode: 'GOVERNED', target: 'idea one', action: 'change.write'}, repo);
  const rvw = ['--file', 'openspec/changes/c/ledger.md', '--record', 'change-ledger', '--kind', 'review', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--summary', 'the plan self-check',
    '--subject', 'specs and tasks', '--coverage', 'new', '--rigor', 'Verification', '--result', 'pass', '--execution-approved', 'held', '--of', 'entries 1', '--json'];
  r = nodeRun('bin/record.mjs', ['write', ...rvw], {env: envW, cwd: wt});
  const rw = existsSync(ledgerW) ? readFileSync(ledgerW, 'utf8').split(/^entry: /m).at(-1) : '';
  expect(p, r.status === 0 && rw.includes('change: c\n') && rw.includes('action: change.write\n') && rw.includes('summary: the plan self-check\n'), `11.7 (d) the change from the path under an idea label: ${r.status} ${r.err.split('\n')[0]}`);
  const envX = labelled(join(TMP, 'g10-sessions-x'), 'sess-10x', {mode: 'GOVERNED', target: 'idea two', action: 'change.write'}, repo), bx = readFileSync(ledgerW, 'utf8');
  r = nodeRun('bin/record.mjs', ['write', ...rvw], {env: envX, cwd: wt});
  expect(p, r.status === 1 && /^not-this-idea \(retry-safe\): this session's label names idea two; .*change c's origin names one/.test(r.err) && readFileSync(ledgerW, 'utf8') === bx, `11.7 (d) another idea's label: ${r.status} ${r.err.split('\n')[0]}`);
  // Change Review round 1 (RF7): (d) holds for a planner only; a worker session under the idea's label is refused as before
  const envV = labelled(join(TMP, 'g10-sessions-v'), 'sess-10v', {mode: 'GOVERNED', target: 'idea one', action: 'change.write'}, repo, 'worker');
  r = nodeRun('bin/record.mjs', ['write', ...rvw], {env: envV, cwd: wt});
  expect(p, r.status === 1 && /^"idea" is not a property declared for change-ledger › review/.test(r.err) && readFileSync(ledgerW, 'utf8') === bx, `11.7 (d) a worker under the idea's label: ${r.status} ${r.err.split('\n')[0]}`);
  r = nodeRun('bin/record.mjs', ['write', ...rvw, '--change', 'c'], {env: envV, cwd: wt});
  expect(p, r.status === 1 && /^header-from-label \(retry-safe\): .*drop --change\. Run instead:\n\.\/osgk record-header (?!.*--change )/.test(r.err) && readFileSync(ledgerW, 'utf8') === bx, `11.7 (d) a worker's --change under the idea's label: ${r.status} ${r.err.split('\n')[0]}`);
  // 11.7 (d): the "not a property" and "is missing" refusals list the properties
  r = nodeRun('bin/record.mjs', ['write', ...rvw, '--version', '1'], {env: envW, cwd: wt});
  expect(p, r.status === 1 && /^"version" is not a property declared for change-ledger › review; its properties: [a-z-]+(, [a-z-]+)*\n/.test(r.err) && r.err.split('\n')[0].includes('execution-approved'), `11.7 (d) not a property: ${r.err.split('\n')[0]}`);
  r = nodeRun('bin/record.mjs', ['write', ...rvw.filter((x, i, a) => x !== '--source' && a[i - 1] !== '--source')], {env: envW, cwd: wt});
  expect(p, r.status === 1 && /^"source" is missing; change-ledger › review requires action, route, session, source, purpose, authority, base, summary \(missing: source\)/.test(r.err) && readFileSync(ledgerW, 'utf8') === bx, `11.7 (d) is missing: ${r.err.split('\n')[0]}`);
  // the approval commit, read by chain-reader by its trailers (G17): unknown before, the trailer commit after
  G(wt, ['add', '-A']); G(wt, ['commit', '-q', '-m', 'origin, no trailers']);
  let cr = nodeRun('bin/chain-reader.mjs', ['change c', '--repo', repo, '--default', 'main', '--json'], {cwd: repo});
  expect(p, cr.status === 0 && JSON.parse(cr.out).change.approval === null, `chain-reader before the trailers: ${cr.status} ${cr.err.split('\n')[0]}`);
  writeFileSync(join(wt, 'openspec/changes/c/proposal.md'), 'p\n'); G(wt, ['add', '-A']);
  G(wt, ['commit', '-q', '-m', 'meaning written\n\nOsgk-From: change.propose\nOsgk-Route: meaning written\nOsgk-Target: change/c\n']);
  const apc = G(wt, ['rev-parse', 'HEAD']).trim();
  cr = nodeRun('bin/chain-reader.mjs', ['change c', '--repo', repo, '--default', 'main'], {cwd: repo});
  expect(p, cr.status === 0 && cr.out.includes(`approval commit: ${apc.slice(0, 9)}`), `chain-reader does not report the approval commit: ${cr.out.split('\n').find(l => /approval/.test(l))} ${cr.err.split('\n')[0]}`);
  r = nodeRun('bin/record.mjs', ['write', ...base.map(x => x === file ? join(repo, 'ideas/one/x.md') : x), '--change', 'c'], {env: envP, cwd: wt});
  expect(p, r.status === 1 && /header-from-label/.test(r.err), '--change for a record other than the change ledger is not refused');
  // outside a session, as before
  const out = join(TMP, 'g10-out.md');
  r = nodeRun('bin/record.mjs', ['write', ...base.map(x => x === file ? out : x), '--idea', 'one', '--action', 'idea.intent', '--session', 's', '--base', 'abc1234'], {cwd: repo});
  expect(p, r.status === 0 && readFileSync(out, 'utf8').includes('route: pending\n') && readFileSync(out, 'utf8').includes('session: s\n'), `outside a session the options do not work as before: ${r.err.split('\n')[0]}`);
  // follow-up add writes route: pending
  writeFileSync(join(TMP, 'g10-note.md'), ['Primary target', 'Why it matters', "Owner's intent", 'What happened', 'Evidence', 'Related targets', 'Likely cause', 'Possible fix', 'Not checked'].map(h => `## ${h}\nx\n`).join('\n'));
  r = nodeRun('bin/follow-up.mjs', ['add', '--for', 'idea one', '--slug', 'later', '--summary', 'later', '--note-file', join(TMP, 'g10-note.md'), '--source', 's', '--purpose', 'p', '--repo', repo], {env, cwd: repo});
  const fid = r.out.split('\n')[0].trim(), ft = existsSync(join(repo, 'follow-ups', `${fid}.md`)) ? readFileSync(join(repo, 'follow-ups', `${fid}.md`), 'utf8') : '';
  expect(p, r.status === 0 && ft.includes('route: pending\n'), `follow-up add does not write route: pending: ${r.err.split('\n')[0]}`);
  // C7a D7: follow-up add takes a matching --idea and --action and ignores them; a different one is still refused; --help shows the session form
  r = nodeRun('bin/follow-up.mjs', ['add', '--for', 'idea one', '--slug', 'later2', '--summary', 'later', '--note-file', join(TMP, 'g10-note.md'), '--source', 's', '--purpose', 'p', '--repo', repo, '--idea', 'one', '--action', 'idea.intent'], {env, cwd: repo});
  expect(p, r.status === 0 && /--idea: ignored: matches the session's label/.test(r.out) && /--action: ignored: matches the session's label/.test(r.out), `follow-up add with matching --idea/--action: ${r.status} ${r.err.split('\n')[0]} | ${r.out}`);
  r = nodeRun('bin/follow-up.mjs', ['add', '--for', 'idea one', '--slug', 'later3', '--summary', 'later', '--note-file', join(TMP, 'g10-note.md'), '--source', 's', '--purpose', 'p', '--repo', repo, '--idea', 'two'], {env, cwd: repo});
  expect(p, r.status === 1 && /^header-from-label \(retry-safe\): .*drop --idea/.test(r.err), `follow-up add with another --idea: ${r.status} ${r.err.split('\n')[0]}`);
  r = nodeRun('bin/follow-up.mjs', ['add', '--help'], {env, cwd: repo});
  expect(p, r.status === 0 && !/--idea|--change|--action|--session|--base/.test(r.out.split('\n\nContract')[0].split('(add\'s --note-file')[0]) && /## Primary target/.test(r.out), `follow-up add --help in a session: ${r.status} ${r.out.slice(0, 400)}`);
  return p;
});

// Group 11: the install's .gitignore lines, and test-env reset and check after a run that made branches and worktrees (D11).
await group(11, 'the install and the test environment: .gitignore lines, reset removing worktrees, branches and .osgk-worktrees/, the three lines of check', async () => {
  const p = [], TE = await imp('bin/test-env.mjs');
  const src = scratchRepo(join(TMP, 'g11-src')), at = G(src, ['rev-parse', 'main']).trim(), dest = join(TMP, 'g11-dest');
  const b = TE.build({source: src, at, dest});
  const third = G(dest, ['show', `${b.commits[2]}:.gitignore`]);
  expect(p, /^\/ideas\/$/m.test(third) && /^\/follow-ups\/$/m.test(third), `the third commit's .gitignore: ${third}`);
  const env = {...process.env, OSGK_PASEO_CLI: join(TMP, 'no-paseo'), PI_CODING_AGENT_DIR: join(TMP, 'no-pi')};
  const three = ['no branch besides the built one', 'no worktree besides the checkout', '.gitignore holds /ideas/ and /follow-ups/'];
  const lines = () => Object.fromEntries(TE.check(dest, {env}).filter(c => three.includes(c.name)).map(c => [c.name, c.ok]));
  expect(p, three.every(n => lines()[n] === true), `check on a fresh build: ${JSON.stringify(lines())}`);
  G(dest, ['branch', 'ideas']); G(dest, ['worktree', 'add', '-q', '-b', 'change/x', join(dest, '.osgk-worktrees/x')]);
  writeFileSync(join(dest, '.gitignore'), '/ideas/\n');
  const bad = lines();
  expect(p, three.every(n => bad[n] === false), `check after a run: ${JSON.stringify(bad)}`);
  TE.reset(dest, {env});
  expect(p, three.every(n => lines()[n] === true) && !existsSync(join(dest, '.osgk-worktrees')) && G(dest, ['for-each-ref', '--format=%(refname:short)', 'refs/heads']).trim() === 'main', `after reset: ${JSON.stringify(lines())}`);
  return p;
});

// Group 9: one whole pass of the four actions on a scratch project built by test-env.mjs, drafts written by record-header (D13).
await group(9, 'one whole pass: idea.intent, idea.research, idea.propose-sequence and change.propose on a built project; four transitions, five commits, D9\'s placement', async () => {
  const inProcOf = (left => () => left-- <= 0)(1);   // D7: the first record.mjs write of the group stays a process, the rest run in this process
  const p = [], TE = await imp('bin/test-env.mjs');
  const src = scratchRepo(join(TMP, 'g9-src')), dest = join(TMP, 'g9-dest');
  TE.build({source: src, at: G(src, ['rev-parse', 'main']).trim(), dest});
  const stub = join(TMP, 'g9-openspec'); writeFileSync(stub, `${SHEBANG}
const a=process.argv.slice(2).join(' ');if(a==='list --specs --json'){console.log(JSON.stringify({specs:[]}));process.exit(0)}
if(a==='list --json'){console.log(JSON.stringify({changes:[]}));process.exit(0)}
if(a==='--version'){console.log('1.14.1');process.exit(0)}
if(a.startsWith('new change ')){const fs=require('node:fs'),n=a.split(' ')[2];fs.mkdirSync('openspec/changes/'+n,{recursive:true});fs.writeFileSync('openspec/changes/'+n+'/.openspec.yaml','schema: spec-driven\\n');process.exit(0)}
if(a.startsWith('status --change ')){console.log(JSON.stringify({schemaName:'spec-driven',isPlanningComplete:true,artifactPaths:{}}));process.exit(0)}process.exit(3);
`); chmodSync(stub, 0o755);
  const ref = 'sess-9', env = {...labelled(join(TMP, 'g9-sessions'), ref, {mode: 'GOVERNED', target: 'idea one', action: 'idea.intent'}, dest), OSGK_OPENSPEC_CLI: stub};
  const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
  const me = A.caller(env), find = () => ({planner: null, sessions: []});
  const snap = () => [G(dest, ['rev-parse', 'main']), G(dest, ['symbolic-ref', 'HEAD']), G(dest, ['ls-files', '-s']), G(dest, ['status', '--porcelain', '--untracked-files=all'])].join('\n--\n');
  const before = snap(), main0 = G(dest, ['rev-parse', 'main']).trim();
  const rec = (args, cwd = dest) => nodeRun('bin/record.mjs', ['write', ...args, '--source', 's', '--purpose', 'p', '--authority', 'the owner approved', '--json'], {env, cwd, inProc: inProcOf()});
  const go = (action, routeName, o = {}) => { readCard(me, env, action); try { return AC.route({action, routeName, cwd: dest, env, me, find, ...o}); } catch (e) { return {error: e.message}; } };
  const labelNow = () => A.currentState(me, env).state?.label?.action;
  const f = x => join(dest, 'ideas/one', x), steps = [];
  try { AC.start({action: 'idea.intent', slug: 'one', owner: 'the owner words', cwd: dest, env, me, find}); } catch (e) { p.push(`the start of idea.intent: ${e.message}`); return p; }
  // 1. idea.intent → idea.research
  let w = rec(['--file', f('idea.md'), '--record', 'idea', '--kind', 'intent', '--summary', 'the intent']);
  let r = go('idea.intent', 'pursue now'); steps.push(['idea.intent', w.status, r.error ?? null, r.commit, labelNow()]);
  // 2. idea.research → idea.propose-sequence
  w = rec(['--file', f('research.md'), '--record', 'research', '--kind', 'plan', '--summary', 'the plan']);
  r = go('idea.research', 'research complete'); steps.push(['idea.research', w.status, r.error ?? null, r.commit, labelNow()]);
  // 3. idea.propose-sequence → change.propose
  w = rec(['--file', f('ledger.md'), '--record', 'idea-ledger', '--kind', 'sequencing decision', '--summary', 'one change', '--decision', 'single change', '--of', 'none']);
  r = go('idea.propose-sequence', 'single change'); steps.push(['idea.propose-sequence', w.status, r.error ?? null, r.commit, labelNow()]);
  // 4. change.propose → change.write: the worktree, the change folder, the origin entry, the became disposition, the route
  const wc = nodeRun('bin/osgk.mjs', ['worktree', 'create', 'alpha', '--idea', 'one'], {cwd: dest, env});
  const wt = join(dest, '.osgk-worktrees/alpha'), F = join(wt, 'openspec/changes/alpha');
  mkdirSync(F, {recursive: true}); writeFileSync(join(F, 'proposal.md'), '# Proposal\n'); writeFileSync(join(F, 'design.md'), `# Design\n\n## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`);
  const o = rec(['--file', join(F, 'ledger.md'), '--record', 'change-ledger', '--kind', 'origin', '--change', 'alpha', '--summary', 'origin', '--item', 'none'], wt);
  w = rec(['--file', f('ledger.md'), '--record', 'idea-ledger', '--kind', 'disposition', '--summary', 'became alpha', '--outcome', 'became', '--target', 'change alpha']);
  r = go('change.propose', 'meaning written', {change: 'alpha', decided: {'single-change-or-sequence': 'single change'}});
  steps.push(['change.propose', wc.status + o.status + w.status, r.error ?? null, r.commit, labelNow()]);
  const want = [['idea.intent', 'idea.research'], ['idea.research', 'idea.propose-sequence'], ['idea.propose-sequence', 'change.propose'], ['change.propose', 'change.write']];   // C4: meaning written continues into change.write
  steps.forEach((st, i) => expect(p, st[1] === 0 && st[2] === null && st[3] && st[4] === want[i][1], `step ${i + 1} (${st[0]}): ${JSON.stringify(st)}`));
  expect(p, /\nrun the next commands from [^\n]*\.osgk-worktrees\/alpha\n/.test(r.output ?? '') && /\nrun: change\.write · target change alpha\n/.test(r.output ?? ''), `the last route: ${r.error ?? r.output}`);
  // four transitions and five commits: four on ideas, one on change/alpha
  const onIdeas = G(dest, ['log', '--format=%B%x1e', 'refs/heads/ideas']).split('\x1e').map(x => x.trim()).filter(Boolean);
  const tos = onIdeas.map(m => m.match(/^Osgk-To: (.+)$/m)?.[1]).reverse();
  expect(p, onIdeas.length === 4 && tos.join() === 'idea.research,idea.propose-sequence,change.propose,change.write', `ideas commits: ${onIdeas.length}, to ${tos.join()}`);
  const onChange = G(dest, ['rev-list', `${main0}..refs/heads/change/alpha`]).trim().split('\n').filter(Boolean);
  expect(p, onChange.length === 1 && G(dest, ['log', '-1', '--format=%B', 'refs/heads/change/alpha']).includes('Osgk-Target: change/alpha'), `change/alpha commits: ${onChange.length}`);
  // D9's placement: the worktree under .osgk-worktrees/, the default branch and the primary checkout unchanged
  let v = null; try { v = CP.worktreeVerify(dest, 'alpha'); } catch (e) { v = {error: e.message}; }
  expect(p, v.path === wt && G(dest, ['show', 'refs/heads/ideas:ideas/one/ledger.md']).includes(`target: change alpha @ ${onChange[0]}`), `placement: ${JSON.stringify(v)}`);
  expect(p, snap() === before, 'the default branch, HEAD, the index or git status of the primary checkout changed');
  return p;
});

// Group 12: no harness name in the new scripts and modules (as C3a's group 9).
await group(12, 'no harness name in the new scripts and modules', async () => {
  const p = [];
  const scan = ['action.mjs', 'rule.mjs', 'active-changes.mjs', 'project-context.mjs', 'active-change-paths.mjs', 'openspec-show.mjs', 'target-creation-check.mjs', 'worktree.mjs', 'record.mjs'].map(f => `bin/${f}`)
    .concat(['action-admission.mjs', 'action-start.mjs', 'delivery.mjs', 'route.mjs', 'project.mjs', 'change-place.mjs', 'chain.mjs', 'git-store.mjs'].map(f => `bin/lib/${f}`));
  for (const f of scan) readFileSync(join(K, f), 'utf8').split('\n').forEach((l, i) => { if (/paseo|PASEO_|\bPI_|\bpi\//i.test(l)) p.push(`${f}:${i + 1} names a harness: ${l.trim().slice(0, 100)}`); });
  return p;
});

// Group 13 (W3): the standing line (design D2) and the `osgk rule` refusal (D3), which hold for every card.
await group(13, 'W3: the standing line, the osgk rule refusal', async () => {
  const p = [], AB = await imp('bin/agents-block.mjs');
  const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|BASH_ENV$|ENV$|BASH_FUNC_)/.test(k)));
  const repo = scratchRepo(join(TMP, 'g13-repo'));
  let r;
  // -- AE 4: the standing line follows RUN_LINE; check passes on the written file and fails when the line is removed
  const want = 'Run every `./osgk` command plainly: never pipe, cut or redirect its output (no `| head`, `| tail`, `| grep`, `2>&1 |`, `>` to a file). Its output is instructions that must reach you whole; a long output says how to get the rest.';
  expect(p, AB.PLAIN_LINE === want, 'the standing line is not design D2\'s, word for word');
  const af = join(TMP, 'g13-AGENTS.md'); AB.write(af); const lines = readFileSync(af, 'utf8').split('\n');
  expect(p, lines[1] === AB.RUN_LINE && lines[2] === want, 'the standing line does not follow RUN_LINE in the written block');
  expect(p, AB.check(af).ok, 'agents-block check fails on the file just written');
  writeFileSync(af, readFileSync(af, 'utf8').replace(want + '\n', '')); expect(p, !AB.check(af).ok, 'agents-block check passes with the line removed');
  const sizes = spawnSync(process.execPath, [join(K, 'bin/render.mjs'), '--sizes'], {encoding: 'utf8'});
  expect(p, /static rule text \| \d+ \| 40000 \| ok/.test(sizes.stdout), `the static text is over its limit: ${(sizes.stdout.match(/static rule text.*/) ?? [''])[0]}`);
  // -- AE 3 for `osgk rule`: cut ways print only the refusal and exit non-zero; run plainly it prints the rules in full
  const OC = 'output-cut (retry-safe): this command prints instructions that must reach you whole, and its output was going to ';
  const q = a => `'${a.replace(/'/g, `'\\''`)}'`, osgk = join(K, 'bin/osgk.mjs'), out = join(TMP, 'g13-rule.txt');
  const sh = tail => spawnSync('bash', ['-c', `${q(process.execPath)} ${q(osgk)} rule open-items routing.follow-up-outcomes ${tail}; echo "status=\${PIPESTATUS[0]}" >&2`], {encoding: 'utf8', cwd: repo, env: base});
  const line = rest => `${OC}${rest}. Nothing was started, written or committed. Run it again plainly, with no pipe and no redirect to a file (a plain 2>&1 is fine): ./osgk rule open-items routing.follow-up-outcomes`;
  for (const [tail, where] of [['| head -3', '"head"'], ['| sed -n 1,5p', '"sed"'], [`> ${q(out)}`, 'a file'], ['> /dev/null', 'the null device']]) {
    r = sh(tail); const seen = where === 'a file' ? readFileSync(out, 'utf8') : r.stdout;
    expect(p, r.stderr.split('\n').includes(line(where)) && (where === 'the null device' || seen.trim() === line(where)), `rule ${tail}: not only the refusal: ${seen.slice(0, 80)} | ${r.stderr.slice(0, 80)}`);
    expect(p, /status=[1-9]/.test(r.stderr), `rule ${tail}: the exit is zero`);
  }
  r = spawnSync(process.execPath, [osgk, 'rule', 'open-items', 'routing.follow-up-outcomes'], {encoding: 'utf8', cwd: repo, env: base});
  expect(p, r.status === 0 && /^## Rule `open-items` · /m.test(r.stdout) && /^## Rule `routing.follow-up-outcomes` · /m.test(r.stdout) && !r.stdout.includes('output-cut'), `rule run plainly: ${r.status} ${r.stdout.slice(0, 80)}`);
  r = spawnSync(process.execPath, [osgk, 'rule', 'open-items', 'nope.x'], {encoding: 'utf8', cwd: repo, env: base});
  expect(p, r.status === 2 && r.stderr.includes('unknown-rule-id') && r.stdout === '', `an unknown id through osgk rule: ${r.status} ${r.stderr.slice(0, 80)}`);
  // C5 task 11.7 (c): an action id prints that action's card (a session return says "enter the action: ./osgk rule <action>")
  r = spawnSync(process.execPath, [osgk, 'rule', 'change.execute'], {encoding: 'utf8', cwd: repo, env: base});
  expect(p, r.status === 0 && /^# Action: change\.execute · /m.test(r.stdout) && r.stdout.includes("(change.execute's card as framework.md holds it. ./osgk change.execute starts the action") && !r.stderr.includes('unknown-rule-id'), `rule <action id>: ${r.status} ${r.stderr.slice(0, 80)}`);
  r = spawnSync(process.execPath, [osgk, 'rule', 'change.execute', 'nope.x'], {encoding: 'utf8', cwd: repo, env: base});
  expect(p, r.status === 2 && r.stderr.includes('unknown-rule-id') && r.stdout === '', `an action id with an unknown id: ${r.status} ${r.stdout.slice(0, 80)}`);
  return p;
});

// Group 15: the Context a route and admission read (Sb D1 step 3): the disposition routed to the target, its ledger's
// place, and `fresh` used up once a planner session records the entry.
await group(15, 'the Context: the disposition routed to the target, the change ledger at the change\'s tip, fresh used up by freshFor', async () => {
  const p = [], SO = await imp('bin/lib/session-ops.mjs'), AC2 = await imp('bin/action.mjs');
  const leadsTo = r => SO.routeLeadsTo('review.dispose', r);
  const disp = (n, route, coverage, authority = 'none needed') => `entry: ${n}\nkind: review disposition\nrecord: idea-ledger\naction: review.dispose\nroute: ${route}\nauthority: ${authority}\ncoverage: ${coverage}\n\nbody ${n}\n`;
  const intentField = FW.load(K).actions.find(a => a.id === 'idea.intent').fields.Context;
  const proposeField = FW.load(K).actions.find(a => a.id === 'change.propose').fields.Context;
  const other = recordText(disp(1, 'revise objective', 'bounded'), disp(2, 'more research', 'effectively new'));
  let c = AD.contextOf(intentField, {'idea-ledger': other}, {action: 'idea.intent', leadsTo});
  expect(p, c.context === 'same' && c.entry?.n === 1, `a disposition routed to another action is read: ${JSON.stringify(c)}`);
  const mine = recordText(disp(1, 'more research', 'bounded'), disp(2, 'revise objective', 'effectively new', 'owner: "replace plan-a"'), disp(3, 'more research', 'bounded'));
  c = AD.contextOf(intentField, {'idea-ledger': mine}, {action: 'idea.intent', leadsTo});
  expect(p, c.context === 'fresh' && c.entry?.key === 'idea-ledger #2' && /plan-a/.test(c.entry.authority), `the disposition routed to the target does not read fresh: ${JSON.stringify(c)}`);
  const find = sessions => () => ({sessions});
  c = AD.contextOf(intentField, {'idea-ledger': mine}, {action: 'idea.intent', leadsTo, used: AC2.freshUsed('idea one', find([{reference: 'p2', profile: 'planner', freshFor: 'idea-ledger #2', state: 'closed'}]))});
  expect(p, c.context === 'same' && c.usedUp, `an entry a planner session records as freshFor still reads fresh: ${JSON.stringify(c)}`);
  c = AD.contextOf(intentField, {'idea-ledger': mine}, {action: 'idea.intent', leadsTo, used: AC2.freshUsed('idea one', find([{reference: 'w', profile: 'worker', freshFor: 'idea-ledger #2'}]))});
  expect(p, c.context === 'fresh', 'a worker\'s freshFor uses the entry up');
  // change.propose reads the change ledger at the tip of change/<name>, not the checkout.
  const repo = scratchRepo(join(TMP, 'g15-repo'));
  G(repo, ['branch', 'change/add-x', 'main']);
  commitOn(repo, 'change/add-x', {'openspec/changes/add-x/ledger.md': disp(4, 'revise meaning', 'effectively new').replace('idea-ledger', 'change-ledger')}, 'ledger');
  const L = AD.contextLedgers(repo, {slug: 'one', change: 'add-x'});
  c = AD.contextOf(proposeField, L, {action: 'change.propose', leadsTo});
  expect(p, c.context === 'fresh' && c.entry?.key === 'change-ledger #4', `change.propose does not read the change ledger: ${JSON.stringify(c)}`);
  expect(p, AD.contextOf(proposeField, AD.contextLedgers(repo, {slug: 'one'}), {action: 'change.propose', leadsTo}).context === 'same', 'no change named: not same');
  // readSession returns freshFor and replaces from the stored state.
  const sessDir = join(TMP, 'g15-sess'), file = fixtureSession(join(sessDir, 'p'), {cwd: repo, reference: 'fresh-1', id: 'f1', states: [{label: {mode: 'GOVERNED', target: 'idea one', action: 'idea.intent'}, profile: 'planner', freshFor: 'idea-ledger #2', replaces: 'old-1'}]});
  const stub = stubPaseo(join(TMP, 'g15-paseo'), {'fresh-1': {id: 'fresh-1', status: 'idle', cwd: repo, labels: {'osgk-target': 'idea-one'}}});
  const S = await imp('bin/session.mjs');
  const rs = S.readSession('fresh-1', {reference: 'fresh-1', file}, {OSGK_PASEO_CLI: stub.bin, TMPDIR: join(TMP, 'g15-tmp'), PI_CODING_AGENT_SESSION_DIR: sessDir});
  expect(p, rs.freshFor === 'idea-ledger #2' && rs.replaces === 'old-1', `readSession does not return freshFor and replaces: ${JSON.stringify(rs)}`);
  return p;
});

// Group 16: the route kinds (Sb D1, D9; Automated Evidence 2) with no model: the launches are recorded, not run.
await group(16, 'the route kinds: here, not-built, return, the effectively new path for both ledgers, owner words, a refused fresh start, --reset', async () => {
  const inProcOf = (left => () => left-- <= 0)(1);   // D7: the first record.mjs write of the group stays a process (the command's own argv and exit code), the rest run in this process
  const p = [], SO = await imp('bin/lib/session-ops.mjs');
  const setup = (n, action) => {
    const repo = scratchRepo(join(TMP, `g16-repo-${n}`)), ref = `sess-16-${n}`;
    const env = labelled(join(TMP, `g16-sessions-${n}`), ref, {mode: 'GOVERNED', target: 'idea one', action}, repo);
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const me = A.caller(env); readCard(me, env, action);
    const out = {repo, env, me, f: x => join(repo, 'ideas/one', x)};
    if (action !== 'idea.intent') {
      nodeRun('bin/record.mjs', ['write', '--file', out.f('idea.md'), '--record', 'idea', '--kind', 'intent', '--summary', 'the intent', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env, cwd: repo, inProc: inProcOf()});
      commitOn(repo, 'ideas', {'ideas/one/idea.md': readFileSync(out.f('idea.md'), 'utf8')}, 'records');
    }
    return out;
  };
  const decision = s => { nodeRun('bin/record.mjs', ['write', '--file', s.f('ledger.md'), '--record', 'idea-ledger', '--kind', 'sequencing decision', '--summary', 'one change', '--decision', 'single change', '--of', 'none', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env: s.env, cwd: s.repo, inProc: inProcOf()});
    const t = readFileSync(s.f('ledger.md'), 'utf8'); writeFileSync(s.f('ledger.md'), t.replace(/^## Self-check\n(?=\n)/gm, `## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`)); };
  const calls = [];
  const launch = (startResult = 'started') => ({doReturn: (argv) => { calls.push(['return', argv]); return {result: 'delivered', reference: 'old-p'}; },
    startRun: (argv) => { calls.push(['start', argv]); return {r: startResult === 'started' ? {result: 'started', reference: 'fresh-p', name: 'fresh'} : {result: 'refused', problems: [{code: 'overlap', fix: 'x'}]}}; }});
  const go = (s, o) => { try { return AC.route({action: 'idea.propose-sequence', routeName: 'single change', cwd: s.repo, env: s.env, me: s.me, ...o}); } catch (e) { return {error: e.message}; } };
  const msgOf = (s, c) => G(s.repo, ['log', '-1', '--format=%B', c]);
  const oldP = {reference: 'old-p', name: 'planner one', profile: 'planner', state: 'idle', label: {target: 'idea one'}};
  // continue here: no planner session; the target action starts in this call
  let s = setup('here', 'idea.propose-sequence'); decision(s); calls.length = 0;
  let r = go(s, {find: () => ({planner: null, sessions: []}), launch: launch()});
  expect(p, !r.error && r.exit === 0 && r.next && !calls.length && !/Osgk-Context/.test(msgOf(s, r.commit)), `continue here: ${r.error ?? r.output}`);
  // a fresh session started after a failed reopen (D4 step 3; Change Review RF5): its first commit carries the stored line, once
  s = setup('pending', 'idea.propose-sequence'); decision(s); calls.length = 0;
  { const st0 = A.currentState(s.me, s.env).state, line = 'fresh, the closed planner session old-p could not be reopened: it is closed after the delivery';
    A.store(s.me, {...st0, pendingContext: line}, {name: 'planner one', env: s.env});
    r = go(s, {find: () => ({planner: null, sessions: []}), launch: launch()});
    const after = A.currentState(s.me, s.env).state;
    expect(p, !r.error && r.commit && msgOf(s, r.commit).includes(`Osgk-Context: ${line}\n`) && !after?.pendingContext,
      `the first commit after a failed reopen: ${r.error ?? r.output} | ${r.commit ? msgOf(s, r.commit) : ''} | ${JSON.stringify(after)}`); }
  // return to another open planner session: committed, then session return, and the turn ends
  s = setup('return', 'idea.propose-sequence'); decision(s); calls.length = 0;
  r = go(s, {find: () => ({planner: 'old-p', sessions: [oldP]}), launch: launch()});
  expect(p, !r.error && r.exit === 0 && r.commit && calls.length === 1 && calls[0][0] === 'return' && calls[0][1].join(' ').includes('--target idea one --action change.propose') && /your turn ends/.test(r.output), `return: ${r.error ?? r.output}`);
  // not-built: a re-route to an action that is not built commits and stops
  const AC2 = AC, FWd = FW.load(K);
  const nb = AC2.settleRoute({doc: FWd, action: 'change.propose', r: FWd.actions.find(a => a.id === 'change.propose').routes.find(x => x.name === 'route elsewhere'), slug: 'one', target: 'idea one', change: null, me: s.me, find: () => ({planner: null, sessions: []}), repo: s.repo});
  expect(p, nb.kind === 'not-built', `not-built: ${JSON.stringify(nb)}`);
  // the effectively new path, change ledger (D9): an entry routed to change.propose at the tip of change/alpha
  const disp = (rec, route, authority) => `entry: 3\nkind: review disposition\nrecord: ${rec}\naction: review.dispose\nroute: ${route}\nauthority: ${authority}\ncoverage: effectively new\n\nbody\n`;
  s = setup('fresh-change', 'idea.propose-sequence'); decision(s); calls.length = 0;
  G(s.repo, ['branch', 'change/alpha', 'main']);
  commitOn(s.repo, 'change/alpha', {'openspec/changes/alpha/ledger.md': disp('change-ledger', 'revise meaning', 'owner: "start fresh and close planner one"')}, 'ledger');
  let snap = G(s.repo, ['rev-parse', 'ideas']).trim();
  r = go(s, {change: 'alpha', find: () => ({planner: 'old-p', sessions: [oldP]}), launch: launch(), ownerWords: 'yes, a fresh one'});
  expect(p, r.error && /owner-words-needed/.test(r.error) && G(s.repo, ['rev-parse', 'ideas']).trim() === snap && !calls.length, `5.1 (a) an ask outstanding, no owner turn since: ${r.error ?? r.output}`);
  expect(p, /Ask the owner: replace the planner session planner one \(old-p\) with a fresh one for this correction\?/.test(r.error ?? '') && !!A.readMark(s.me.reference, 'owner-asked', s.env)?.['replace-old-p'], `5.1 (a) the refusal asks by name and notes the ask: ${r.error}`);
  // (b) an owner turn that does not name the session ("yes"), after the ask: the fresh start runs and is started
  appendRecord(s.env.PI_SESSION_FILE, [{user: 'yes', at: new Date(Date.now() + 120000).toISOString()}]);
  r = go(s, {change: 'alpha', find: () => ({planner: 'old-p', sessions: [oldP]}), launch: launch()});
  const a = calls[0]?.[1]?.join(' ') ?? '';
  expect(p, !r.error && r.exit === 0 && msgOf(s, r.commit).includes('Osgk-Context: fresh, effectively new correction, review disposition 3\n') && calls.length === 1 && calls[0][0] === 'start'
    && a.includes('--profile planner --target idea one --action change.propose --replaces old-p --fresh-for change-ledger #3 --approval owner: "start fresh and close planner one"'), `fresh, change ledger: ${r.error ?? r.output} | ${a}`);
  // no second reset: the fresh session records the entry as freshFor, so the next route returns to it
  calls.length = 0;
  const fresh = {reference: 'fresh-p', profile: 'planner', state: 'idle', label: {target: 'idea one'}, freshFor: 'change-ledger #3'};
  const again = AC2.settleRoute({doc: FWd, action: 'idea.propose-sequence', r: FWd.actions.find(x => x.id === 'idea.propose-sequence').routes.find(x => x.name === 'single change'), slug: 'one', target: 'idea one', change: 'alpha', me: s.me, find: () => ({planner: 'fresh-p', sessions: [fresh, {...oldP, state: 'closed'}]}), repo: s.repo});
  expect(p, again.kind === 'return' && again.to === 'fresh-p', `a second route is reset again: ${JSON.stringify(again)}`);
  // the fresh session's own start is admitted: it reads same
  const ad = AD.contextOf(FWd.actions.find(x => x.id === 'change.propose').fields.Context, AD.contextLedgers(s.repo, {slug: 'one', change: 'alpha'}), {action: 'change.propose', leadsTo: x => SO.routeLeadsTo('review.dispose', x), used: k => k === 'change-ledger #3'});
  expect(p, ad.context === 'same', `the fresh session's start does not read same: ${JSON.stringify(ad)}`);
  // a drafted bounded disposition being routed settles the context, not the committed effectively new one before it
  { const drafted = disp('change-ledger', 'revise meaning', 'owner: "start fresh and close planner one"').trimEnd() + '\n\n---\n\n' + disp('change-ledger', 'pending', 'none needed').replace('entry: 3', 'entry: 4').replace('effectively new', 'bounded');
    const rdc = FWd.actions.find(x => x.id === 'review.dispose'), me1 = {reference: 'old-p', profile: 'planner', state: 'idle', label: {target: 'idea one'}};
    let bd; try { bd = AC2.settleRoute({doc: FWd, action: 'review.dispose', r: rdc.routes.find(x => x.name === 'revise meaning'), slug: 'one', target: 'idea one', change: 'alpha', me: me1, find: () => ({planner: 'old-p', sessions: [me1]}), repo: s.repo, ledgers: {'change-ledger': AC2.draftedRouted(drafted, 'revise meaning')}}); } catch (e) { bd = {error: e.message}; }
    expect(p, !bd.error && bd.kind !== 'fresh', `a drafted bounded disposition still asks for a fresh planner: ${JSON.stringify(bd)}`); }
  s = setup('fresh-refused', 'idea.propose-sequence'); decision(s); calls.length = 0;
  G(s.repo, ['branch', 'change/alpha', 'main']);
  commitOn(s.repo, 'change/alpha', {'openspec/changes/alpha/ledger.md': disp('change-ledger', 'revise meaning', 'owner: "replace old-p"')}, 'ledger');
  appendRecord(s.env.PI_SESSION_FILE, [{user: 'replace it', at: new Date(Date.now() + 120000).toISOString()}]);
  r = go(s, {change: 'alpha', find: () => ({planner: 'old-p', sessions: [oldP]}), launch: launch('refused')});
  expect(p, !r.error && r.exit === 1 && r.commit && calls.length === 1 && /old-p stays the planner session/.test(r.output), `a refused fresh start: ${r.error ?? r.output}`);
  // the effectively new path, idea ledger (D9): review.dispose's revise objective, settled before any commit
  s = setup('fresh-idea', 'idea.intent');
  commitOn(s.repo, 'ideas', {'ideas/one/ledger.md': disp('idea-ledger', 'revise objective', 'owner: "close planner one"')}, 'ledger');
  const rd = FWd.actions.find(x => x.id === 'review.dispose');
  appendRecord(s.env.PI_SESSION_FILE, [{user: 'go on', at: new Date(Date.now() + 120000).toISOString()}]);
  const fi = AC2.settleRoute({env: s.env, doc: FWd, action: 'review.dispose', r: rd.routes.find(x => x.name === 'revise objective'), slug: 'one', target: 'idea one', change: null, me: s.me, find: () => ({planner: 'old-p', sessions: [oldP]}), repo: s.repo});
  expect(p, fi.kind === 'fresh' && fi.line === 'fresh, effectively new correction, review disposition 3' && fi.args.join(' ').includes('--fresh-for idea-ledger #3'), `fresh, idea ledger: ${JSON.stringify(fi)}`);
  // --reset fresh with its reason in the line
  s = setup('reset', 'idea.propose-sequence'); decision(s); calls.length = 0;
  r = go(s, {find: () => ({planner: null, sessions: []}), launch: launch(), reset: {to: 'fresh', reason: 'the context is full'}});
  expect(p, !r.error && msgOf(s, r.commit).includes('Osgk-Context: fresh, the context is full\n') && calls[0]?.[0] === 'start' && calls[0][1].includes('--reason'), `--reset fresh: ${r.error ?? r.output}`);
  // route elsewhere reaches its destination (routing-adapter D1; Automated Evidence 2), from idea.intent and from change.propose
  const two = s => commitOn(s.repo, 'ideas', {'ideas/two/idea.md': 'x\n'}, 'two');
  const away = (s, action, o = {}) => go2(s, action, 'route elsewhere', {to: 'idea two', entry: 'idea.propose-sequence', ...o});
  const go2 = (s, action, name, o = {}) => { try { return AC.route({action, routeName: name, cwd: s.repo, env: s.env, me: s.me, ...o}); } catch (e) { return {error: e.message}; } };
  const none = {find: () => ({planner: null, sessions: []})}, openTwo = {find: () => ({planner: 'two-p', sessions: [{reference: 'two-p', name: 'planner two', profile: 'planner', state: 'idle', label: {target: 'idea two'}}]})};
  const intent = (s) => { nodeRun('bin/record.mjs', ['write', '--file', s.f('idea.md'), '--record', 'idea', '--kind', 'intent', '--summary', 'the intent', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env: s.env, cwd: s.repo, inProc: inProcOf()}); };
  for (const action of ['change.propose', 'idea.intent']) {
    // refusals: nothing committed
    const prep = s => { two(s); if (action === 'idea.intent') { intent(s); go2(s, action, 'left for now', none); } else { decision(s); commitOn(s.repo, 'ideas', {'ideas/one/ledger.md': readFileSync(s.f('ledger.md'), 'utf8')}, 'decision'); } };
    s = setup(`ea-${action}`, action); prep(s);
    const tip = () => G(s.repo, ['rev-parse', 'ideas']).trim(), t0 = tip(); calls.length = 0;
    for (const [what, o, re] of [['neither option', {}, /^missing-option \(retry-safe\)/], ['no --entry', {to: 'idea two'}, /^missing-option .*--entry/], ['no --to', {entry: 'idea.intent'}, /^missing-option .*--to/],
      ['the routed idea', {to: 'idea one', entry: 'idea.intent'}, /^bad-option .*names the idea being routed/], ['no such idea', {to: 'idea nine', entry: 'idea.intent'}, /^no-such-target \(stop\): idea nine/],
      ['no such change', {to: 'change nine', entry: 'idea.intent'}, /^no-such-target \(stop\): change nine/], ['a bad target', {to: 'two', entry: 'idea.intent'}, /^bad-option .*--to is/], ['an unknown entry', {to: 'idea two', entry: 'idea.nope'}, /^bad-option .*--entry names no action/]]) {
      r = go2(s, action, 'route elsewhere', {...none, ...o});
      expect(p, re.test(r.error ?? '') && /Nothing was committed\.$/.test(r.error ?? '') && tip() === t0 && !calls.length, `${action} route elsewhere, ${what}: ${r.error ?? r.output}`);
    }
    r = go2(s, action, action === 'idea.intent' ? 'left for now' : 'withdraw', {...none, to: 'idea two', entry: 'idea.intent'});
    expect(p, /^bad-option .*belong to the route "route elsewhere"/.test(r.error ?? '') && tip() === t0, `${action}: --to on another route: ${r.error ?? r.output}`);
    // an entry action that is not built: committed, with the trailer and the follow-up, and nothing started
    calls.length = 0;
    r = go2(s, action, 'route elsewhere', {...none, to: 'idea two', entry: 'test.not-built', launch: launch()});
    let fid = (r.output ?? '').match(/to-be-closed follow-up: (\S+)/)?.[1], m = r.commit ? msgOf(s, r.commit) : '';
    expect(p, !r.error && r.exit === 1 && /not-built \(stop\): osgk test\.not-built is not built yet\. The route is committed\./.test(r.output) && !calls.length && m.includes('Osgk-Destination: idea two test.not-built\n')
      && fid && m.includes(`follow-ups/${fid}`) && /^to be closed: content routed to idea two$/m.test(G(s.repo, ['show', `${r.commit}:follow-ups/${fid}.md`]).match(/^summary: .*$/m)?.[0].replace('summary: ', '') ?? ''), `${action} not built: ${r.error ?? r.output} | ${m}`);
    const fu = fid ? G(s.repo, ['show', `${r.commit}:follow-ups/${fid}.md`]) : '';
    expect(p, /^for: idea one$/m.test(fu) && /^status: unconfirmed$/m.test(fu) && /^## Primary target\nidea two\n/m.test(fu) && /ideas\/one\/idea\.md/.test(fu) && /\nroute elsewhere/.test(fu.split('\n## ')[0]) === false || /^route: route elsewhere$/m.test(fu), `${action}: the follow-up: ${fu.slice(0, 400)}`);
    // a built entry with no planner session: a fresh start with the packet, the launch act and the direction; with the owner's words, --approval and an open follow-up
    s = setup(`eb-${action}`, action); prep(s); calls.length = 0;
    r = away(s, action, {...none, launch: launch(), ownerWords: 'yes, route it to two'});
    const a2 = calls[0]?.[1]?.join(' ') ?? '', msg2 = r.commit ? msgOf(s, r.commit) : '';
    expect(p, !r.error && r.exit === 0 && calls.length === 1 && calls[0][0] === 'start' && a2.startsWith('--profile planner --target idea two --action idea.propose-sequence --approval yes, route it to two --task-file ')
      && a2.endsWith(`--task-by agent --direction route ${r.commit}`) && msg2.includes('Osgk-Destination: idea two idea.propose-sequence\n') && /your turn ends: idea\.propose-sequence for idea two/.test(r.output), `${action} fresh start: ${r.error ?? r.output} | ${a2}`);
    const fid2 = (r.output ?? '').match(/to-be-closed follow-up: (\S+)/)?.[1];
    expect(p, fid2 && /^status: open$/m.test(G(s.repo, ['show', `${r.commit}:follow-ups/${fid2}.md`])), `${action}: the follow-up with the owner's words is open`);
    // an open planner session of the destination: session return with the packet and the direction, no start
    s = setup(`ec-${action}`, action); prep(s); calls.length = 0;
    r = away(s, action, {...openTwo, launch: launch()});
    expect(p, !r.error && r.exit === 0 && calls.length === 1 && calls[0][0] === 'return' && calls[0][1].join(' ').startsWith('--target idea two --action idea.propose-sequence --covered-by route elsewhere of ' + action + ' for idea one --text-file ')
      && calls[0][1].join(' ').endsWith(`--by agent --direction route ${r.commit}`) && /your turn ends/.test(r.output), `${action} return: ${r.error ?? r.output} | ${calls[0]?.[1]?.join(' ')}`);
    // a start that is refused leaves the route committed and says so
    s = setup(`ed-${action}`, action); prep(s); calls.length = 0;
    r = away(s, action, {...none, launch: launch('refused')});
    expect(p, !r.error && r.exit === 1 && r.commit && /destination: the start in idea two was refused: overlap/.test(r.output) && /The route is committed; nothing else was started\./.test(r.output), `${action} refused start: ${r.error ?? r.output}`);
  }
  // the second form: the closing disposition with its trace table, the to-be-closed follow-up marked done in the same commit, no action entered
  {
    s = setup('second', 'idea.intent'); two(s); intent(s); go2(s, 'idea.intent', 'left for now', none); calls.length = 0;
    r = away(s, 'idea.intent', {...none, launch: launch(), entry: 'test.not-built'});   // the first form leaves the follow-up (an entry not built; CR3-2 refuses a change action for an idea)
    const fid = r.output.match(/to-be-closed follow-up: (\S+)/)?.[1];
    expect(p, fid, `the second form's setup: ${r.error ?? r.output}`);
    commitOn(s.repo, 'ideas', {}, 'noop');
    nodeRun('bin/record.mjs', ['write', '--file', s.f('ledger.md'), '--record', 'idea-ledger', '--kind', 'disposition', '--summary', 'absorbed by two', '--outcome', 'absorbed', '--target', 'idea two @ abc1234', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env: s.env, cwd: s.repo, inProc: inProcOf()});
    const L = s.f('ledger.md'), put = (rows, items) => writeFileSync(L, readFileSync(L, 'utf8').replace(/\| Part[\s\S]*?\n(?=## )/, '').replace(/^## Trace\n/m, `## Trace\n| Part | Where it now lives |\n|---|---|\n${rows}\n\n`).replace(/^## Other open items\n[^\n]*\n?/m, `## Other open items\n${items}\n`));
    fillSelfCheck(L);
    const before = G(s.repo, ['rev-parse', 'ideas']).trim(); calls.length = 0;
    put('| Objective | idea two @ abc1234 |', 'none');
    r = go2(s, 'idea.intent', 'route elsewhere', none);
    expect(p, new RegExp(`^open-items-incomplete \\(retry-safe\\): .*follow-up ${fid}`).test(r.error ?? '') && G(s.repo, ['rev-parse', 'ideas']).trim() === before, `second form, follow-up not listed: ${r.error ?? r.output}`);
    put('| Objective | |', `${fid}: done`);
    r = go2(s, 'idea.intent', 'route elsewhere', none);
    expect(p, /^trace-incomplete \(retry-safe\)/.test(r.error ?? '') && G(s.repo, ['rev-parse', 'ideas']).trim() === before, `second form, empty trace row: ${r.error ?? r.output}`);
    put('| Objective | idea two @ abc1234 |', `${fid}: done`);
    r = go2(s, 'idea.intent', 'route elsewhere', {...none, to: 'idea three'});
    expect(p, /^(no-such-target|bad-option)/.test(r.error ?? '') && G(s.repo, ['rev-parse', 'ideas']).trim() === before, `second form, --to that is not the disposition's target: ${r.error ?? r.output}`);
    r = go2(s, 'idea.intent', 'route elsewhere', {...none, launch: launch()});
    const fut = r.commit ? G(s.repo, ['show', `${r.commit}:follow-ups/${fid}.md`]) : '';
    expect(p, !r.error && r.exit === 0 && r.commit && !calls.length && /^closed: idea one absorbed by idea two @ abc1234$/m.test(r.output) && /no action is entered/.test(r.output) && /^status: done$/m.test(fut) && /done: idea two, abc1234/.test(fut)
      && msgOf(s, r.commit).includes('Osgk-Writes: idea-ledger/disposition') && !/Osgk-Destination/.test(msgOf(s, r.commit)), `second form: ${r.error ?? r.output} | ${fut}`);
  }
  return p;
});

// Group 17: research handed on, here and apart (Sb D2; Automated Evidence 5), with no model.
await group(17, 'research.execute: packet-missing, the packet on the card, a return that commits nothing, the fold of units here and apart', async () => {
  const inProcOf = (left => () => left-- <= 0)(1);   // D7: the first record.mjs write of the group stays a process, the rest run in this process
  const p = [];
  const setup = n => {
    const repo = scratchRepo(join(TMP, `g17-repo-${n}`)), ref = `sess-17-${n}`;
    const env = labelled(join(TMP, `g17-sessions-${n}`), ref, {mode: 'GOVERNED', target: 'idea one', action: 'idea.research'}, repo);
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const me = A.caller(env); readCard(me, env, 'idea.research');
    const f = x => join(repo, 'ideas/one', x);
    nodeRun('bin/record.mjs', ['write', '--file', f('idea.md'), '--record', 'idea', '--kind', 'intent', '--summary', 'the intent', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env, cwd: repo, inProc: inProcOf()});
    commitOn(repo, 'ideas', {'ideas/one/idea.md': readFileSync(f('idea.md'), 'utf8')}, 'records');
    return {repo, env, me, f};
  };
  const unitText = (name, where, qs) => `### Unit ${name}\nWhere: ${where}, ${where === 'here' ? 'one small question' : 'independent questions'}\n${qs.map(q => `- [ ] ${q}`).join('\n')}\nSources and methods: the docs.\nBudget and stop: one hour.\nWhat to return: one report entry per question.\n`;
  const plan = (s, units) => {
    nodeRun('bin/record.mjs', ['write', '--file', s.f('research.md'), '--record', 'research', '--kind', 'plan', '--summary', 'the plan', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env: s.env, cwd: s.repo, inProc: inProcOf()});
    appendFileSync(s.f('research.md'), `\n${units.join('\n')}`);
  };
  const report = (s, unit, n, {inSession = true, session = 'w'} = {}) => {
    const file = join(s.repo, `ideas/one/research/${unit}.md`); mkdirSync(dirname(file), {recursive: true});
    const base = ['write', '--file', file, '--record', 'research', '--kind', 'report', '--summary', `report ${n}`, '--basis', 'answered', '--outcome', 'answered', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'];
    return inSession ? nodeRun('bin/record.mjs', base, {env: s.env, cwd: s.repo})
      : nodeRun('bin/record.mjs', [...base, '--idea', 'one', '--action', 'research.execute', '--route', 'return', '--session', session, '--base', 'abc1234'], {cwd: s.repo, inProc: inProcOf()});
  };
  const find = () => ({planner: null, sessions: []});
  const tryIt = f => { try { return f(); } catch (e) { return {error: e.message}; } };
  // here: packet-missing before the plan names the unit; the card prints the packet; the return commits nothing
  let s = setup('here');
  let r = tryIt(() => AC.start({action: 'research.execute', slug: 'one', unit: 'u1', owner: 'the owner words', cwd: s.repo, env: s.env, me: s.me, find}));
  expect(p, r.error && /^packet-missing \(stop\)/.test(r.error), `no plan: not packet-missing: ${r.error ?? 'started'}`);
  plan(s, [unitText('u1', 'here', ['what does the API return?'])]);
  writeFileSync(s.f('research.md'), readFileSync(s.f('research.md'), 'utf8').replace('What to return: one report entry per question.\n', ''));
  r = tryIt(() => AC.start({action: 'research.execute', slug: 'one', unit: 'u1', owner: 'the owner words', cwd: s.repo, env: s.env, me: s.me, find}));
  expect(p, r.error && /packet-missing[\s\S]*truncated/.test(r.error), `a truncated packet: ${r.error ?? 'started'}`);
  appendFileSync(s.f('research.md'), 'What to return: one report entry per question.\n');
  r = tryIt(() => AC.start({action: 'research.execute', slug: 'one', unit: 'u1', owner: 'the owner words', cwd: s.repo, env: s.env, me: s.me, find: () => ({planner: 'someone-else', sessions: []})}));
  const st = A.currentState(s.me, s.env).state;
  expect(p, !r.error && /## The packet: unit u1/.test(r.output) && /what does the API return\?/.test(r.output) && st?.label?.action === 'research.execute' && st.profile === 'planner' && st.unit === 'u1', `here: the start (no planner lookup, profile kept, packet on the card): ${r.error ?? r.output.slice(0, 200)} ${JSON.stringify(st)}`);
  const tip0 = G(s.repo, ['rev-parse', 'ideas']).trim();
  r = tryIt(() => AC.route({action: 'research.execute', routeName: 'return', cwd: s.repo, env: s.env, me: s.me, find}));
  expect(p, r.error && /^reports-missing/.test(r.error), `a return with no report: ${r.error ?? r.output}`);
  report(s, 'u1', 1);
  r = tryIt(() => AC.route({action: 'research.execute', routeName: 'return', cwd: s.repo, env: s.env, me: s.me, find}));
  expect(p, !r.error && r.commit === null && G(s.repo, ['rev-parse', 'ideas']).trim() === tip0 && A.currentState(s.me, s.env).state?.label?.action === 'idea.research' && /here: the label is back in idea.research/.test(r.output), `here: the return: ${r.error ?? r.output.slice(0, 300)}`);
  // after the same-session form, idea.research's route passes its card check and commits the fold, with the Osgk-Context line
  readCard(s.me, s.env, 'idea.research');
  r = tryIt(() => AC.route({action: 'idea.research', routeName: 'research complete', cwd: s.repo, env: s.env, me: s.me, find, launch: {doReturn: () => ({}), startRun: () => ({r: {}})}}));
  let msg = r.commit ? G(s.repo, ['log', '-1', '--format=%B', r.commit]) : '';
  let res = r.commit ? G(s.repo, ['show', `${r.commit}:ideas/one/research.md`]) : '';
  expect(p, !r.error && msg.includes('Osgk-Context: research.execute here ×1, one small question\n') && /kind: report/.test(res) && /action: research.execute/.test(res) && !existsSync(join(s.repo, 'ideas/one/research/u1.md'))
    && !G(s.repo, ['ls-tree', '-r', '--name-only', 'ideas']).includes('research/u1.md'), `here: research complete: ${r.error ?? r.output} | ${msg}`);
  // apart: two units, two workers writing at the same time, a follow-up from one; the return goes to startedBy
  s = setup('apart');
  plan(s, [unitText('u1', 'fresh', ['q one']), unitText('u2', 'fresh', ['q two', 'q three'])]);
  mkdirSync(join(s.repo, 'ideas/one/research'), {recursive: true});
  // the two workers write at the same time, each into its own unit's file; a worker writes its own entries one after another
  const write = list => list.map(([u, n, w]) => spawn(process.execPath, [join(K, 'bin/record.mjs'), 'write', '--file', join(s.repo, `ideas/one/research/${u}.md`), '--record', 'research', '--kind', 'report', '--summary', `${u} report ${n}`, '--basis', 'answered', '--outcome', 'answered', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--idea', 'one', '--action', 'research.execute', '--route', 'return', '--session', w, '--base', 'abc1234', '--json'], {cwd: s.repo, env: cleanEnv(), stdio: 'ignore'})).map(k => new Promise(res => { k.on('exit', res); k.on('error', res); }));
  await Promise.all(write([['u1', 1, 'w1'], ['u2', 1, 'w2']])); await Promise.all(write([['u2', 2, 'w2']]));
  writeFileSync(join(TMP, 'g17-note.md'), ['Primary target', 'Why it matters', "Owner's intent", 'What happened', 'Evidence', 'Related targets', 'Likely cause', 'Possible fix', 'Not checked'].map(h => `## ${h}\nnot checked\n`).join('\n'));
  const fu = nodeRun('bin/follow-up.mjs', ['add', '--for', 'idea another', '--slug', 'a-thing', '--note-file', join(TMP, 'g17-note.md'), '--idea', 'one', '--action', 'research.execute', '--route', 'return', '--session', 'w1', '--source', 's', '--purpose', 'p', '--base', 'abc1234', '--summary', 'a thing for another target', '--json'], {cwd: s.repo});
  const wenv = {...s.env, PI_SESSION_ID: 'w2', PI_SESSION_FILE: fixtureSession(join(TMP, 'g17-w2'), {cwd: s.repo, reference: 'w2', id: 'w2', states: [{label: {mode: 'GOVERNED', target: 'idea one', action: 'research.execute'}, profile: 'worker', unit: 'u2', startedBy: s.me.reference}]})};
  const calls = [];
  r = tryIt(() => AC.route({action: 'research.execute', routeName: 'return', cwd: s.repo, env: wenv, me: A.caller(wenv), find, launch: {doReturn: a => { calls.push(a); return {result: 'delivered', reference: s.me.reference}; }}}));
  expect(p, !r.error && r.commit === null && calls.length === 1 && calls[0].join(' ') === '--action idea.research --covered-by route return of research.execute for idea one' && /your turn ends/.test(r.output), `apart: the return: ${r.error ?? r.output}`);
  readCard(s.me, s.env, 'idea.research');
  r = tryIt(() => AC.route({action: 'idea.research', routeName: 'research complete', cwd: s.repo, env: s.env, me: s.me, find}));
  msg = r.commit ? G(s.repo, ['log', '-1', '--format=%B', r.commit]) : '';
  res = r.commit ? G(s.repo, ['show', `${r.commit}:ideas/one/research.md`]) : '';
  const files = r.commit ? G(s.repo, ['ls-tree', '-r', '--name-only', r.commit]) : '';
  const each = ['u1 report 1', 'u2 report 1', 'u2 report 2'].every(t => res.split(`summary: ${t}\n`).length === 2);
  expect(p, !r.error && msg.includes('Osgk-Context: research.execute fresh ×2, independent questions\n') && each && res.indexOf('u1 report 1') < res.indexOf('u2 report 1') && /follow-ups\/\S+\.md/.test(files) && !/research\/u[12]\.md/.test(files) && fu.status === 0,
    `apart: research complete (both units' entries once each, the follow-up, the line): ${r.error ?? r.output} | ${msg} | fu ${fu.status} ${fu.out} ${fu.err}`);
  // C7a D5 (Automated Evidence 5): idea.research's findings route folds the unit files first, in its own commit, then re-routes
  const fnd = (s, extra = '') => {
    nodeRun('bin/record.mjs', ['write', '--file', join(s.repo, 'ideas/one/ledger.md'), '--record', 'idea-ledger', '--kind', 'review', '--source', 's', '--purpose', 'p', '--authority', 'the owner said: the research is thin', '--summary', 'owner feedback',
      '--subject', 'research', '--coverage', 'bounded', '--rigor', 'Focused', '--result', 'open', '--of', 'idea › research', '--json'], {env: s.env, cwd: s.repo, inProc: inProcOf()});
    const lf = join(s.repo, 'ideas/one/ledger.md');
    writeFileSync(lf, readFileSync(lf, 'utf8').replace(/(## Lines\n)[\s\S]*?(\n## Limitations)/, '$1\n### owner feedback line 1 · the research is thin\nof: idea › research\n- **Step and product**: owner feedback on the research\n- **Reference**: the owner\'s words\n- **Result**: open: the research is thin; evidence: the owner said so; smallest remedy: add a question; affects the research\n$2'));
  };
  s = setup('findings-fold'); plan(s, [unitText('u1', 'here', ['what does the API return?'])]); report(s, 'u1', 1); fnd(s);
  const fTip = G(s.repo, ['rev-parse', 'ideas']).trim();
  readCard(s.me, s.env, 'idea.research');
  r = tryIt(() => AC.route({action: 'idea.research', routeName: 'findings', cwd: s.repo, env: s.env, me: s.me, find: () => ({planner: null, sessions: []}), launch: {doReturn: () => ({}), startRun: () => ({r: {result: 'refused', problems: []}})}}));
  const flog = G(s.repo, ['log', '--format=%s', `${fTip}..ideas`]).trim().split('\n'), fres = G(s.repo, ['show', 'ideas:ideas/one/research.md']);
  expect(p, !/label-elsewhere|entry-elsewhere/.test(r.error ?? '') && flog.length === 2 && /research unit files folded into research\.md/.test(flog[1]) && /^idea\.research → review\.dispose: findings/.test(flog[0])
    && /summary: report 1\n/.test(fres) && !G(s.repo, ['ls-tree', '-r', '--name-only', 'ideas']).includes('research/u1.md') && !existsSync(join(s.repo, 'ideas/one/research/u1.md')) && /the findings route is taken again/.test(r.output ?? ''),
    `findings folds the unit files first, then routes: ${r.error ?? r.output} | ${flog.join(' | ')}`);
  // a stray unit file (no unit of the plan) still refuses unit-unknown, and nothing is committed
  s = setup('findings-stray'); plan(s, [unitText('u1', 'here', ['q?'])]); report(s, 'u9', 1); fnd(s);
  const sTip = G(s.repo, ['rev-parse', 'ideas']).trim(); readCard(s.me, s.env, 'idea.research');
  r = tryIt(() => AC.route({action: 'idea.research', routeName: 'findings', cwd: s.repo, env: s.env, me: s.me, find: () => ({planner: null, sessions: []}), launch: {doReturn: () => ({}), startRun: () => ({r: {}})}}));
  expect(p, /^unit-unknown \(retry-safe\)/.test(r.error ?? '') && G(s.repo, ['rev-parse', 'ideas']).trim() === sTip && existsSync(join(s.repo, 'ideas/one/research/u9.md')), `a stray unit file: ${r.error ?? r.output}`);
  // Change Review round 1, F6: research.execute has one route, `return`: it cannot take `findings`, so only idea.research folds (evidence 3.2)
  s = setup('findings-exec'); plan(s, [unitText('u1', 'here', ['what does the API return?'])]);
  r = tryIt(() => AC.start({action: 'research.execute', slug: 'one', unit: 'u1', owner: 'the owner words', cwd: s.repo, env: s.env, me: s.me, find}));
  if (r.error) p.push(`research.execute findings: start: ${r.error}`);
  report(s, 'u1', 1); fnd(s);
  const xTip = G(s.repo, ['rev-parse', 'ideas']).trim();
  r = tryIt(() => AC.route({action: 'research.execute', routeName: 'findings', cwd: s.repo, env: s.env, me: s.me, find, launch: {doReturn: () => ({}), startRun: () => ({r: {}})}}));
  expect(p, /^no-such-route \(stop\): research\.execute has one route, "return"/.test(r.error ?? '') && G(s.repo, ['rev-parse', 'ideas']).trim() === xTip && existsSync(join(s.repo, 'ideas/one/research/u1.md')), `research.execute takes no findings route: ${r.error ?? r.output}`);
  // F6: when the second pass refuses after a fold, the refusal carries the fold's commit and its removed files, ahead of its own text
  s = setup('findings-refused'); plan(s, [unitText('u1', 'here', ['q?'])]); report(s, 'u1', 1); fnd(s);
  const rTip = G(s.repo, ['rev-parse', 'ideas']).trim(); readCard(s.me, s.env, 'idea.research');
  let calls17 = 0;
  r = tryIt(() => AC.route({action: 'idea.research', routeName: 'findings', cwd: s.repo, env: s.env, me: s.me, find: () => ({planner: null, sessions: []}), launch: {doReturn: () => ({}), startRun: () => ({r: {result: 'refused', problems: []}})},
    beforeUpdate: ({attempt}) => { if (++calls17 === 2 && attempt === 1) commitOn(s.repo, 'ideas', {'ideas/one/ledger.md': 'theirs\n'}, 'other'); }}));
  const foldCommit = G(s.repo, ['log', '--format=%H %s', `${rTip}..ideas`]).trim().split('\n').map(l => l.split(' ')).find(l => /research unit files folded/.test(l.slice(1).join(' ')))?.[0];
  expect(p, !!foldCommit && (r.error ?? '').startsWith(`committed ${foldCommit} on ideas: `) && /\nfolded into research\.md and removed: ideas\/one\/research\/u1\.md\nthe fold stands, committed;/.test(r.error ?? '') && !/^start-refused/.test(r.error ?? ''), `a second-pass refusal after a fold: ${r.error ?? r.output}`);
  // C6 D9 return 4: the plan's Execution direction reaches every unit's packet, in full; with no section, the packet says none
  const RU = await import(pathToFileURL(join(K, 'bin/lib/research-units.mjs')).href);
  s = setup('direction'); plan(s, [unitText('u1', 'fresh', ['q one?']), unitText('u2', 'fresh', ['q two?'])]);
  writeFileSync(s.f('research.md'), readFileSync(s.f('research.md'), 'utf8').replace('## Execution direction\n', '## Execution direction\nThe owner: "one worker per unit, on claude-bridge/claude-haiku-5-5 low" (entry 1).\n'));
  const pks = ['u1', 'u2'].map(u => RU.packetOf(s.repo, 'one', u));
  expect(p, pks.every(k => k.ok && /\n\nExecution direction \(the research plan's, for every unit\):\nThe owner: "one worker per unit, on claude-bridge\/claude-haiku-5-5 low" \(entry 1\)\.$/.test(k.unit.packet)), `the direction in each packet: ${JSON.stringify(pks.map(k => k.ok ? k.unit.packet.slice(-200) : k.why))}`);
  r = tryIt(() => AC.start({action: 'research.execute', slug: 'one', unit: 'u2', owner: 'the owner words', cwd: s.repo, env: s.env, me: s.me, find}));
  expect(p, !r.error && /## The packet: unit u2[\s\S]*Execution direction \(the research plan's, for every unit\):\nThe owner: "one worker per unit/.test(r.output), `the direction on the card: ${r.error ?? r.output.slice(-400)}`);
  // an empty section reads none; a plan written before the template had the section says it has none
  s = setup('no-direction'); plan(s, [unitText('u1', 'fresh', ['q one?'])]);
  let pk0 = RU.packetOf(s.repo, 'one', 'u1');
  expect(p, pk0.ok && /Execution direction \(the research plan's, for every unit\):\nnone$/.test(pk0.unit.packet), `an empty section: ${pk0.ok ? pk0.unit.packet.slice(-200) : pk0.why}`);
  writeFileSync(s.f('research.md'), readFileSync(s.f('research.md'), 'utf8').replace('## Execution direction\n', ''));
  pk0 = RU.packetOf(s.repo, 'one', 'u1');
  expect(p, pk0.ok && /Execution direction \(the research plan's, for every unit\):\nnone \(the plan entry has no "## Execution direction" section\)$/.test(pk0.unit.packet), `no section: ${pk0.ok ? pk0.unit.packet.slice(-200) : pk0.why}`);
  return p;
});

// Group 18: openspec-preflight (C4 task 1.1).
await group(18, 'openspec-preflight: a wrong version refuses naming both; bootstrap refuses an existing folder; ordinary returns the status fields; nothing is written', async () => {
  const p = [], repo = scratchRepo(join(TMP, 'g18-repo')), os = fakeOpenspec(join(TMP, 'g18-os'));
  os.set({status: {one: statusOf(repo, 'one')}});
  const env = {OSGK_OPENSPEC_CLI: os.bin}, before = G(repo, ['status', '--porcelain', '--ignored']);
  const pf = args => nodeRun('bin/openspec-preflight.mjs', [...args, '--repo', repo, '--json'], {env});
  let r = pf(['--change', 'one']), j = JSON.parse(r.out || '{}');
  expect(p, r.status === 0 && j.ok && j.schemaName === 'spec-driven' && j.artifactPaths?.tasks && j.isPlanningComplete === true, `ordinary: ${r.out} ${r.err}`);
  r = pf(['--bootstrap', '--change', 'two']); j = JSON.parse(r.out || '{}');
  expect(p, r.status === 0 && j.ok && j.mode === 'bootstrap' && readFileSync(os.log, 'utf8').includes('list --json'), `bootstrap, no folder: ${r.out} ${r.err}`);
  mkdirSync(join(repo, 'openspec/changes/one'), {recursive: true});
  r = pf(['--bootstrap', '--change', 'one']); j = JSON.parse(r.out || '{}');
  expect(p, r.status === 1 && !j.ok && /exists already/.test(j.failure), `bootstrap, folder exists: ${r.out}`);
  rmSync(join(repo, 'openspec'), {recursive: true, force: true});
  os.set({version: '1.13.0'});
  for (const args of [['--change', 'one'], ['--bootstrap', '--change', 'two']]) {
    r = nodeRun('bin/openspec-preflight.mjs', [...args, '--repo', repo], {env});
    expect(p, r.status === 1 && /^preflight-failed \(stop\)/.test(r.err) && r.err.includes('1.13.0') && r.err.includes('1.14.1') && r.err.includes('Do not install, upgrade or change any software to fix this; ask the owner.'), `wrong version (${args.join(' ')}): ${r.err}`);
  }
  os.set({version: '1.14.1', fail: {status: 'Error: no openspec directory'}});
  r = nodeRun('bin/openspec-preflight.mjs', ['--change', 'one', '--repo', repo], {env});
  expect(p, r.status === 1 && r.err.includes('Error: no openspec directory'), `OpenSpec's lines kept: ${r.err}`);
  expect(p, G(repo, ['status', '--porcelain', '--ignored']) === before, 'something was written');
  return p;
});

// Group 19: worktree create runs the bootstrap preflight before it prints `openspec new change <name>` (C4 task 1.2, G7).
const CPW = (repo, name) => join(repo, '.osgk-worktrees', name);
await group(19, 'worktree create: the bootstrap preflight decides whether the change folder is made', async () => {
  const p = [], repo = scratchRepo(join(TMP, 'g19-repo')), os = fakeOpenspec(join(TMP, 'g19-os'));
  let r = nodeRun('bin/osgk.mjs', ['worktree', 'create', 'alpha'], {cwd: repo, env: {OSGK_OPENSPEC_CLI: os.bin}});
  expect(p, r.status === 0 && /openspec-preflight \(bootstrap\): ready/.test(r.out) && /made openspec\/changes\/alpha\/ with openspec new change alpha/.test(r.out) && !/next, inside the worktree/.test(r.out) && readFileSync(os.log, 'utf8').includes('list --json') && readFileSync(os.log, 'utf8').includes('new change alpha') && existsSync(join(CPW(repo, 'alpha'), 'openspec/changes/alpha/.openspec.yaml')), `ready: ${r.out} ${r.err}`);
  os.set({version: '1.15.0'});
  r = nodeRun('bin/osgk.mjs', ['worktree', 'create', 'beta'], {cwd: repo, env: {OSGK_OPENSPEC_CLI: os.bin}});
  expect(p, r.status === 1 && /preflight-failed \(stop\): openspec-preflight \(bootstrap\): OpenSpec 1\.15\.0 answered, and K is pinned to 1\.14\.1/.test(r.out) && !/made openspec\/changes\/\S+ with openspec new change/.test(r.out), `wrong version: ${r.out} ${r.err}`);
  os.set({version: '1.14.1', fail: {list: 'Error: openspec/ is unreadable'}});
  r = nodeRun('bin/osgk.mjs', ['worktree', 'create', 'gamma'], {cwd: repo, env: {OSGK_OPENSPEC_CLI: os.bin}});
  expect(p, r.status === 1 && r.out.includes('Error: openspec/ is unreadable') && !/made openspec\/changes\/\S+ with openspec new change/.test(r.out), `list fails: ${r.out} ${r.err}`);
  // a reused worktree whose change folder exists: the ordinary preflight, no line that makes the folder (C6, run d-l1)
  os.set({version: '1.14.1', fail: {}, anyStatus: true});
  const wa = nodeRun('bin/osgk.mjs', ['worktree', 'path', 'alpha'], {cwd: repo, env: {OSGK_OPENSPEC_CLI: os.bin}}).out.trim();
  mkdirSync(join(wa, 'openspec/changes/alpha'), {recursive: true}); writeFileSync(join(wa, 'openspec/changes/alpha/.openspec.yaml'), 'schema: spec-driven\n');
  r = nodeRun('bin/osgk.mjs', ['worktree', 'create', 'alpha'], {cwd: repo, env: {OSGK_OPENSPEC_CLI: os.bin}});
  expect(p, r.status === 0 && /worktree reused/.test(r.out) && /openspec-preflight: ready · openspec 1\.14\.1 \(the change folder openspec\/changes\/alpha\/ exists/.test(r.out) && !/made openspec\/changes\/\S+ with openspec new change/.test(r.out), `reused with the change folder: ${r.out} ${r.err}`);
  // K3 D5, cases 1 and 2: --spec-impact none makes the printed step write the marker; without it the step is unchanged
  os.set({version: '1.14.1', fail: {}});
  r = nodeRun('bin/osgk.mjs', ['worktree', 'create', 'delta', '--spec-impact', 'none'], {cwd: repo, env: {OSGK_OPENSPEC_CLI: os.bin}});
  const wd = CPW(repo, 'delta');
  expect(p, r.status === 0 && /wrote skip_specs: true into \.openspec\.yaml/.test(r.out) && readFileSync(join(wd, 'openspec/changes/delta/.openspec.yaml'), 'utf8') === 'schema: spec-driven\ncreated: 2026-01-01\nskip_specs: true\n', `--spec-impact none: ${r.out} ${r.err}`);
  r = nodeRun('bin/osgk.mjs', ['worktree', 'create', 'epsilon'], {cwd: repo, env: {OSGK_OPENSPEC_CLI: os.bin}});
  expect(p, r.status === 0 && /made openspec\/changes\/epsilon\/ with openspec new change epsilon$/m.test(r.out) && !/wrote skip_specs: true into/.test(r.out) && !/skip_specs/.test(readFileSync(join(CPW(repo, 'epsilon'), 'openspec/changes/epsilon/.openspec.yaml'), 'utf8')), `without the option: ${r.out} ${r.err}`);
  return p;
});

// Group 20: plan-readiness checks 1 to 5 (C4 task 2.1, design D4).
const RD = await (async () => {
  const m = await imp('bin/lib/readiness.mjs'), out = process.env.OSGK_READINESS_BASELINE;
  if (!out) return m;
  // C6 task 3.1: record every readiness and rehearsal result, with temporary paths and object ids normalized, so that a later
  // port of the rehearsal can be compared byte for byte.
  mkdirSync(out, {recursive: true}); let n = 0;
  const norm = v => JSON.stringify(v, null, 2).replace(/\/tmp\/[^"\s:]*?(?=[\/"\s:])/g, '<tmp>').replace(/\b[0-9a-f]{40}\b/g, '<oid>').replace(/\b[0-9a-f]{7,12}\b/g, '<short>');
  const wrap = f => (...a) => { const r = f(...a); writeFileSync(join(out, `${String(++n).padStart(3, '0')}-${f.name}.json`), norm(r) + '\n'); return r; };
  return {...m, readiness: wrap(m.readiness), rehearse: wrap(m.rehearse)};
})();
await group(20, 'plan-readiness: each failing check gives its one exact line and not ready; a complete plan is ready', async () => {
  const p = [];
  const run = (c, env = {}) => RD.readiness({repo: c.repo, wt: c.wt, name: c.name, env: cleanEnv({OSGK_OPENSPEC_CLI: c.os.bin, ...env})});
  let c = scratchChange(join(TMP, 'g20-ok')), r = run(c);
  expect(p, r.ok && r.lines.length === 0 && r.rehearsal === 'no deltas' && RD.trailer(r) === 'Osgk-Readiness: ready; openspec 1.14.1; 0 delta files rehearsed', `a complete plan: ${JSON.stringify(r)}`);
  const cli = nodeRun('bin/osgk.mjs', ['plan-readiness', 'alpha'], {cwd: c.wt, env: {OSGK_OPENSPEC_CLI: c.os.bin}});
  expect(p, cli.status === 0 && /^plan-readiness: ready · openspec 1\.14\.1 · no deltas/.test(cli.out), `osgk plan-readiness: ${cli.out} ${cli.err}`);
  const one = (what, r, re) => expect(p, !r.ok && r.lines.length === 1 && re.test(r.lines[0]), `${what}: ${JSON.stringify(r.lines)}`);
  // 1. status
  c.os.set({status: {alpha: {...statusOf(c.wt, 'alpha'), isPlanningComplete: false}}});
  one('check 1, planning incomplete', run(c), /^check 1: openspec status reports isPlanningComplete false; a plan with no spec delta sets skip_specs: true in \.openspec\.yaml$/);
  c.os.set({status: {alpha: statusOf(c.wt, 'alpha')}}); rmSync(join(c.F, 'design.md'));
  r = run(c); expect(p, !r.ok && r.lines.some(l => /^check 1: the artifact design .* does not exist$/.test(l)) && r.lines.some(l => /^check 2: design\.md differs/.test(l)), `check 1, a missing artifact: ${JSON.stringify(r.lines)}`);
  // K3 D5, case 3: the design's line and the skip_specs marker must agree (the default fixture, none with the marker, is ready)
  c = scratchChange(join(TMP, 'g20-1n'), {marker: false});
  one('check 1, none without the marker', run(c), /^check 1: design\.md says "Specification impact: none" and \.openspec\.yaml has no skip_specs: true; add skip_specs: true to \.openspec\.yaml$/);
  c = scratchChange(join(TMP, 'g20-1c'), {impact: 'cap', marker: true});
  one('check 1, a capability with the marker', run(c), /^check 1: design\.md says "Specification impact: cap" and \.openspec\.yaml sets skip_specs: true; remove skip_specs: true and write the delta for each capability$/);
  c = scratchChange(join(TMP, 'g20-1x'), {impact: null, marker: false});
  one('check 1, no Specification impact line', run(c), /^check 1: design\.md has no "Specification impact:" line; state it on one line/);
  // 2. proposal edited after the approval
  c = scratchChange(join(TMP, 'g20-2')); appendFileSync(join(c.F, 'proposal.md'), 'more\n');
  one('check 2', run(c), /^check 2: proposal\.md differs from its text at the approval commit [0-9a-f]{9}$/);
  // 2, the Execution direction (C5 D14, Plan Review round 9): no section, or an empty one, is refused; "none" or a direction is ready
  for (const [k, d] of [['absent', '# Design\n'], ['empty', '# Design\n\n## Execution direction\n\n## Other\nx\n']]) {
    c = scratchChange(join(TMP, `g20-2d-${k}`), {design: d});
    one(`check 2, the Execution direction ${k}`, run(c), /^check 2: design\.md has no "## Execution direction" section with text; write the owner's execution direction there, citing its entry, or "none"$/); }
  c = scratchChange(join(TMP, 'g20-2d-text'), {design: '# Design\n\n## Execution direction\n\nThe owner (origin entry 1): "two workers".\n'});
  r = run(c); expect(p, r.ok, `check 2, an Execution direction with text: ${JSON.stringify(r.lines)}`);
  // 3, the Tests section (change testing-standard): no section, or an empty one, is refused; "None: <reason>" or text is ready
  const NO_TESTS = /^check 3: tasks\.md has no "## Tests" section with text; name the tests that prove the change works, the large tests and what needs the owner's decision, in the form of the plan template, or write "None: <the reason>"$/;
  const TASK_BODY = '## 1. Result\n\n- [ ] 1.1 Do it. Proof: a check, done item 1. Depends on: none.\n- [ ] 1.2 Show it. Proof: the owner looks. Owner observes: done item 2.\n';
  for (const [k, t] of [['absent', `# Tasks\n\n${TASK_BODY}`], ['empty', `# Tasks\n\n## Tests\n\n${TASK_BODY}`]]) {
    c = scratchChange(join(TMP, `g20-3t-${k}`), {tasks: t});
    one(`check 3, the Tests section ${k}`, run(c), NO_TESTS); }
  c = scratchChange(join(TMP, 'g20-3t-none'), {tasks: `# Tasks\n\n## Tests\n\nNone: no test changes.\n\n${TASK_BODY}`});
  r = run(c); expect(p, r.ok, `check 3, a Tests section of None: ${JSON.stringify(r.lines)}`);
  for (const [k, t] of [['comment', '<!-- Rule `verification.testing-standard`, at the project\'s level. -->'], ['subheading', '### Large tests'], ['multi-line comment', '<!--\nname the tests\n-->']]) {
    c = scratchChange(join(TMP, `g20-3t-${k.replace(/ /g, '-')}`), {tasks: `# Tasks\n\n## Tests\n\n${t}\n\n${TASK_BODY}`});
    one(`check 3, a Tests section holding only a ${k}`, run(c), NO_TESTS); }
  c = scratchChange(join(TMP, 'g20-3t-comment-text'), {tasks: `# Tasks\n\n## Tests\n\n<!-- a comment -->\nA check proves it.\n\n${TASK_BODY}`});
  r = run(c); expect(p, r.ok, `check 3, a comment beside text is ready: ${JSON.stringify(r.lines)}`);
  c = scratchChange(join(TMP, 'g20-3t-lower'), {tasks: `# Tasks\n\n## tests\n\nA check proves it.\n\n${TASK_BODY}`});
  r = run(c); expect(p, r.ok, `check 3, a lower-case ## tests heading is read: ${JSON.stringify(r.lines)}`);
  // Change Review round 1 (RF9): a `###` section is read as the other readers read it
  c = scratchChange(join(TMP, 'g20-2d-h3'), {design: '# Design\n\n## Decisions\n\n### Execution direction\n\nnone\n\n### D1\nx\n'});
  r = run(c); expect(p, r.ok, `check 2, a ### Execution direction: ${JSON.stringify(r.lines)}`);
  c = scratchChange(join(TMP, 'g20-2d-h3e'), {design: '# Design\n\n## Decisions\n\n### Execution direction\n\n### D1\nx\n'});
  one('check 2, an empty ### Execution direction', run(c), /^check 2: design\.md has no "## Execution direction" section with text/);
  // 3. a task with no Proof:
  c = scratchChange(join(TMP, 'g20-3'), {tasks: TASKS_OK + '- [ ] 1.3 No proof here. Depends on: none.\n'});
  one('check 3', run(c), /^check 3: a task has no Proof: field with text: - \[ \] 1\.3 No proof here/);
  // 4. a done item no task names
  c = scratchChange(join(TMP, 'g20-4'), {done: 3});
  one('check 4', run(c), /^check 4: done item 3 of idea one is named by no task's Proof: or Owner observes:$/);
  // K3 D4, case 1: a done item met by the lifecycle needs no task to name it; the same item observed by the owner still does
  c = scratchChange(join(TMP, 'g20-4l'), {done: 4, by: {4: 'lifecycle'}, tasks: TASKS_OK.replace('done item 1.', 'done item 1, done item 3.')});
  r = run(c); expect(p, r.ok && JSON.stringify(r.met) === JSON.stringify(['done item 4: met by the lifecycle']) && /^plan-readiness: ready .*\n- done item 4: met by the lifecycle$/.test(RD.render(r)), `check 4, a lifecycle item: ${JSON.stringify(r.lines)} ${JSON.stringify(r.met)}`);
  c = scratchChange(join(TMP, 'g20-4o'), {done: 4, by: {4: 'owner'}, tasks: TASKS_OK.replace('done item 1.', 'done item 1, done item 3.')});
  one('check 4, the same item observed by the owner', run(c), /^check 4: done item 4 of idea one is named by no task's Proof: or Owner observes:$/);
  // task 6.1 (change kit-breaking-defect-fixes): a sequence item's `done-items:` line limits the done items plan readiness asks for
  c = scratchChange(join(TMP, 'g20-4s'), {done: 6, tasks: '# Tasks\n\n## Tests\n\nNone: fixture.\n\n## 1. Result\n\n- [ ] 1.1 Do it. Proof: a check, done item 2, done item 5. Depends on: none.\n', seq: 'done-items: 2, 5'});
  r = run(c); expect(p, r.ok, `check 4, a sequence item with done-items: 2, 5 asks only for those: ${JSON.stringify(r.lines)}`);
  c = scratchChange(join(TMP, 'g20-4s2'), {done: 6, tasks: '# Tasks\n\n## Tests\n\nNone: fixture.\n\n## 1. Result\n\n- [ ] 1.1 Do it. Proof: a check, done item 2. Depends on: none.\n', seq: 'done-items: 2, 5'});
  one('check 4, a listed done item no task names', run(c), /^check 4: done item 5 of idea one is named by no task's Proof: or Owner observes:$/);
  c = scratchChange(join(TMP, 'g20-4s3'), {done: 6, tasks: '# Tasks\n\n## Tests\n\nNone: fixture.\n\n## 1. Result\n\n- [ ] 1.1 Do it. Proof: a check, done item 2, done item 5. Depends on: none.\n', seq: 'decisions: none'});
  r = run(c); expect(p, !r.ok && [1, 3, 4, 6].every(n => r.lines.includes(`check 4: done item ${n} of idea one is named by no task's Proof: or Owner observes:`)), `check 4, an item without the line asks for all: ${JSON.stringify(r.lines)}`);
  // K3 D4, case 2: a task whose proof waits for a later action is refused, naming the task and the action
  c = scratchChange(join(TMP, 'g20-4b'), {tasks: TASKS_OK + '- [ ] 1.3 Record it. Proof: the delivery review entry records the check. Depends on: none.\n'});
  c.os.set({apply: {alpha: {progress: {total: 3}}}});
  r = run(c); expect(p, r.ok, `check 4b, prose naming the delivery review and no Proof after: line is ready: ${JSON.stringify(r.lines)}`);
  c = scratchChange(join(TMP, 'g20-4b-after'), {tasks: TASKS_OK + '- [ ] 1.3 Record it. Proof: the entry records the check. Proof after: review.delivery. Depends on: none.\n'});
  c.os.set({apply: {alpha: {progress: {total: 3}}}});
  one('check 4b', run(c), /^check 4b: a task's proof waits for review\.delivery \(its Proof after: line\), which comes after this task; give it a proof the task itself can produce, or mark the done item observed by: lifecycle: - \[ \] 1\.3 Record it\./);
  c = scratchChange(join(TMP, 'g20-4b-quote'), {tasks: TASKS_OK + '- [ ] 1.3 Record it, not with a `Proof after:` line. Proof: the check output. Depends on: none.\n'});
  c.os.set({apply: {alpha: {progress: {total: 3}}}});
  r = run(c); expect(p, r.ok, `check 4b, a quoted Proof after: is no field: ${JSON.stringify(r.lines)}`);
  // K3 D6, case 1 (6a): a proof outside the repository is refused; the same proof under the change's evidence folder is ready
  const withProof = (pr, extra = '') => TASKS_OK.replace('Proof: a check, done item 1.', `Proof: ${pr}, done item 1.`) + extra;
  c = scratchChange(join(TMP, 'g20-6a'), {tasks: withProof('node /tmp/check.mjs')});
  one('check 6a', run(c), /^check 6a: a task's Proof: names \/tmp\/check\.mjs, outside the repository; commit the script or output under openspec\/changes\/alpha\/evidence\/ and name that path: - \[ \] 1\.1 Do it\./);
  c = scratchChange(join(TMP, 'g20-6a-ok'), {tasks: withProof('node openspec/changes/alpha/evidence/check.mjs')});
  r = run(c); expect(p, r.ok, `check 6a, a proof under evidence/: ${JSON.stringify(r.lines)}`);
  // review finding 4: a URL route and a /dev/ file are not paths outside the repository
  c = scratchChange(join(TMP, 'g20-6a-url'), {tasks: withProof('`GET /api/health` returns 200 and `node a.mjs > /dev/null`')});
  r = run(c); expect(p, r.ok, `check 6a, a URL route and /dev/null: ${JSON.stringify(r.lines)}`);
  c = scratchChange(join(TMP, 'g20-6a-abs'), {tasks: withProof('GET /api/health and /var/log/x.log')});
  one('check 6a, an absolute path beside a route', run(c), /^check 6a: a task's Proof: names \/var\/log\/x\.log, outside the repository;/);
  // K3 D6, case 2 (6b): after a correct plan disposition, a dropped backticked Proof item is refused; kept, or dropped with the owner's words, it passes
  const narrowed = (n, v2, direction = 'none', lines = '', v1 = withProof('`node a.mjs` and `node b.mjs`')) => {
    const c = scratchChange(join(TMP, `g20-6b-${n}`), {tasks: v1});
    G(c.wt, ['add', '.']); G(c.wt, ['commit', '-qm', 'plan']); const R = G(c.wt, ['rev-parse', 'HEAD']).trim();
    const L = join(c.F, 'ledger.md'), was = readFileSync(L, 'utf8').trimEnd();
    writeFileSync(L, `${was}\n\n---\n\nentry: 2\nkind: review\nrecord: change-ledger\nchange: alpha\naction: review.planning\nroute: findings\ndate: 2026-11-22\nsession: s\nsource: s\npurpose: p\nauthority: none needed\nbase: ${R}\nsummary: s\nsubject: tasks\ncoverage: new\nrigor: Focused\nresult: findings\nexecution-approved: held\nof: entries 1\n\n## Coverage and rigor\n\nreviewed commit: ${R}\n\n---\n\nentry: 3\nkind: review disposition\nrecord: change-ledger\nchange: alpha\naction: review.dispose\nroute: correct plan\ndate: 2026-11-22\nsession: s\nsource: s\npurpose: p\nauthority: none needed\nbase: ${R}\nsummary: s\nof: review 2 lines 1\nreach: plan\ncoverage: bounded\nround: 1 of the current count; stopped at the limit: no\n\n## Owner direction\n\n${direction}\n${lines}`);
    G(c.wt, ['add', '.']); G(c.wt, ['commit', '-qm', 'correction']);
    writeFileSync(join(c.F, 'tasks.md'), v2); return c;
  };
  c = narrowed('drop', withProof('`node a.mjs`'));
  one('check 6b', run(c), /^check 6b: proof-narrowed: task 1\.1: `node b\.mjs` \(the reviewed plan commit [0-9a-f]{9} had it\); keep it, name its replacement in the disposition as Replaced proof: `old` → `new`, or record the owner's words naming the removal$/);
  c = narrowed('keep', withProof('`node a.mjs` and `node b.mjs` and `node c.mjs`')); r = run(c);
  expect(p, r.ok, `check 6b, an added proof item: ${JSON.stringify(r.lines)}`);
  c = narrowed('owner', withProof('`node a.mjs`'), 'The owner: "drop `node b.mjs`, it is not needed".'); r = run(c);
  expect(p, r.ok, `check 6b, removal with the owner's words: ${JSON.stringify(r.lines)}`);
  // decision 7: a replaced proof item named `old` → `new` is no narrowing when the task holds the new item and did not hold it at the reviewed plan
  const RP = '\n## Lines\n\n### 1 · the proof\n- **Disposition**: accepted; Replaced proof: `node b.mjs` → `node c.mjs`\n';
  c = narrowed('rp-a', withProof('`node a.mjs` and `node c.mjs`'), 'none', RP); r = run(c);
  expect(p, r.ok, `check 6b, a replaced proof item: ${JSON.stringify(r.lines)}`);
  c = narrowed('rp-b', withProof('`node a.mjs`'), 'none', RP);
  one('check 6b, the replacement missing', run(c), /^check 6b: proof-narrowed: task 1\.1: `node b\.mjs` named replaced by `node c\.mjs`, which its Proof: does not hold; keep it,/);
  c = narrowed('rp-c', withProof('`node a.mjs` and `node c.mjs`'), 'The owner: "`node b.mjs` → `node c.mjs`".'); r = run(c);
  expect(p, r.ok, `check 6b, a pair in the Owner direction: ${JSON.stringify(r.lines)}`);
  c = narrowed('rp-d', withProof('`node a.mjs` and `node c.mjs`'), 'none', RP, withProof('`node b.mjs` and `node c.mjs`'));
  one('check 6b, the replacement already held', run(c), /^check 6b: proof-narrowed: task 1\.1: `node b\.mjs` named replaced by `node c\.mjs`, which it already had; keep it,/);
  // 5. the CLI's ledger disagrees with the checkbox lines
  c = scratchChange(join(TMP, 'g20-5')); c.os.set({apply: {alpha: {progress: {total: 3}}}});
  one('check 5', run(c), /^check 5: openspec instructions apply reports 3 tasks, and tasks\.md has 2 checkbox lines$/);
  return p;
});

// Group 21: plan-readiness check 6, the archive rehearsal (C4 task 2.2; Automated Evidence 3; open item 33). It runs the pinned
// OpenSpec 1.14.1 itself (the runtime store's copy on this host), because what is rehearsed is OpenSpec's archive.
await group(21, 'the archive rehearsal: a dropped scenario and a repeated name fail; skip_specs with no deltas passes; drafts/ changes nothing; no copy left', async () => {
  const p = [], store = join(process.env.XDG_DATA_HOME || join(process.env.HOME, '.local/share'), 'osgk', 'rt');
  const gen = existsSync(store) ? readdirSync(store).find(d => d.startsWith('1.14.1-')) : null;
  const pinned = gen ? join(store, gen, 'node_modules/@fission-ai/openspec/bin/openspec.js') : null;
  if (!pinned || !existsSync(pinned)) return [`OpenSpec 1.14.1 is not in the runtime store ${store}; the rehearsal needs the pinned CLI`];
  const real = openspecMemo(join(TMP, 'openspec-memo-rt'), pinned).bin ?? pinned;   // the pinned CLI answers `archive` and `validate`; a repeated read is answered once per run
  const SPEC = '# alpha Specification\n\n## Purpose\nAlpha does things for testing purposes here.\n\n## Requirements\n### Requirement: Alpha works\nThe system SHALL work.\n\n#### Scenario: One\n- **WHEN** a\n- **THEN** b\n\n#### Scenario: Two\n- **WHEN** c\n- **THEN** d\n';
  const delta = scen => `## MODIFIED Requirements\n### Requirement: Alpha works\nThe system SHALL work better.\n\n${scen.map(s => `#### Scenario: ${s}\n- **WHEN** a\n- **THEN** b\n`).join('\n')}`;
  const mk = (n, specs) => {
    const c = scratchChange(join(TMP, `g21-${n}`), {specs});
    mkdirSync(join(c.wt, 'openspec/specs/alpha'), {recursive: true}); writeFileSync(join(c.wt, 'openspec/specs/alpha/spec.md'), SPEC);
    writeFileSync(join(c.F, 'proposal.md'), '## Why\nBecause we need to test the archive rehearsal properly here.\n\n## What Changes\n- Alpha changes.\n');
    return c;
  };
  const tmpBefore = readdirSync(tmpdir()).filter(d => d.startsWith('osgk-rehearsal-')).length;
  const run = c => RD.rehearse({wt: c.wt, name: c.name, env: cleanEnv({OSGK_OPENSPEC_CLI: real})});
  let c = mk('drop', {'specs/alpha/spec.md': delta(['One'])}), r = run(c);
  expect(p, !r.ok && r.deltas === 1 && r.lines.some(l => l === 'rehearsal: alpha MODIFIED "Alpha works" drops the accepted scenario "Two" with no REMOVED operation'), `a dropped scenario: ${JSON.stringify(r.lines)}`);
  c = mk('dup', {'specs/alpha/spec.md': delta(['One', 'Two', 'Two'])}); r = run(c);
  expect(p, !r.ok && r.lines.some(l => l === 'rehearsal: alpha MODIFIED "Alpha works" repeats the scenario name "Two"'), `a repeated name: ${JSON.stringify(r.lines)}`);
  c = mk('good', {'specs/alpha/spec.md': delta(['One', 'Two'])}); r = run(c);
  expect(p, r.ok && r.deltas === 1, `a faithful delta passes: ${JSON.stringify(r.lines)}`);
  const good = JSON.stringify(r.lines);
  mkdirSync(join(c.F, 'drafts'), {recursive: true}); writeFileSync(join(c.F, 'drafts/broken.md'), '## MODIFIED Requirements\n### Requirement: Alpha works\n#### Scenario: Two\n#### Scenario: Two\n```\nunclosed');
  r = run(c);
  expect(p, r.ok && JSON.stringify(r.lines) === good, `a malformed file under drafts/ changed the result: ${JSON.stringify(r.lines)}`);
  c = scratchChange(join(TMP, 'g21-skip')); r = run(c);
  expect(p, r.ok && r.deltas === 0 && r.note === 'no deltas', `skip_specs with no deltas: ${JSON.stringify(r)}`);
  expect(p, readdirSync(tmpdir()).filter(d => d.startsWith('osgk-rehearsal-')).length === tmpBefore, 'a temporary copy was left');
  expect(p, G(c.repo, ['status', '--porcelain']) === '' , 'the rehearsal wrote in the primary checkout');
  return p;
});

// Group 22: change.write's start and route on a change target (C4 task 3.2, design D1): each refusal in D1's order, the label
// move with both labels printed and the stored state kept, and a route under a change label that commits the change's drafts.
await group(22, 'change.write: no-change, no-approval, preflight-failed, status-unreadable, wrong-checkout; the label moves; a change-label route commits the drafts', async () => {
  const p = [], none = () => ({planner: null, sessions: []});
  const session = (c, n, label = {mode: 'GOVERNED', target: 'idea one', action: 'change.propose'}) => {
    const ref = `sess-22-${n}`, env = {...labelled(join(TMP, `g22-s-${n}`), ref, label, c.wt), OSGK_OPENSPEC_CLI: c.os.bin};
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    return {env, me: A.caller(env)};
  };
  const st = (c, s, o = {}) => { try { return AC.start({action: 'change.write', slug: c.name, cwd: c.wt, env: s.env, me: s.me, find: none, ...o}); } catch (e) { return {error: e.message}; } };
  const design = `# Design\n\n## Execution direction\n\nnone\n\n## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`;
  // the label move: both labels printed; the profile and the stored state kept
  let c = scratchChange(join(TMP, 'g22-ok'), {design}), s = session(c, 'ok');
  A.store(s.me, {label: {mode: 'GOVERNED', target: 'idea one', action: 'change.propose'}, profile: 'planner', startedBy: 'boss-1', freshFor: 'idea-ledger #4'}, {env: s.env});
  let r = st(c, s), now = A.currentState(s.me, s.env).state;
  expect(p, !r.error && /^label replaced: mode: GOVERNED · target: idea one · action: change\.propose\nlabel now: mode: GOVERNED · target: change alpha · action: change\.write\n/.test(r.output ?? ''), `the label move: ${r.error ?? r.output?.slice(0, 300)}`);
  expect(p, now?.label?.target === 'change alpha' && now.label.action === 'change.write' && now.profile === 'planner' && now.startedBy === 'boss-1' && now.freshFor === 'idea-ledger #4', `the stored state: ${JSON.stringify(now)}`);
  expect(p, G(c.repo, ['rev-parse', 'change/alpha']).trim() === c.ap, 'the start committed something (G4)');
  // task 3.6: under Paseo, the planner's label move from idea to change renames its workspace (the write passes prev)
  { const cw = scratchChange(join(TMP, 'g22-ws'), {design}), ref = 'sess-22-ws', dir = join(TMP, 'g22-ws-paseo'); mkdirSync(dir, {recursive: true});
    const F = join(dir, 'data.json'), bin = join(dir, 'paseo');
    writeFileSync(F, JSON.stringify({ws: [{workspaceId: 'w1', project: 'prj', name: 'idea one', cwd: cw.wt}]}));
    writeFileSync(bin, `${SHEBANG}\nconst fs=require('fs'),a=process.argv.slice(2),F=${JSON.stringify(F)},d=JSON.parse(fs.readFileSync(F,'utf8'));let o='';\n`
      + `if(a[0]==='inspect')o=JSON.stringify({Id:a[1],Cwd:${JSON.stringify(cw.wt)}});else if(a[0]==='workspace'&&a[1]==='ls')o=JSON.stringify(d.ws);`
      + `else if(a[0]==='workspace'&&a[1]==='rename'){d.ws.find(w=>w.workspaceId===a[2]).name=a[3];fs.writeFileSync(F,JSON.stringify(d))}`
      + `else if(a[0]==='ls')o=JSON.stringify([{id:${JSON.stringify(ref)},cwd:${JSON.stringify(cw.wt)}}]);\nif(o)console.log(o);\n`);
    chmodSync(bin, 0o755);
    const env = {...labelled(join(TMP, 'g22-s-ws'), ref, {mode: 'GOVERNED', target: 'idea one', action: 'change.propose'}, cw.wt), OSGK_OPENSPEC_CLI: cw.os.bin, PASEO_AGENT_ID: ref, OSGK_PASEO_CLI: bin, OSGK_PASEO_TIMEOUT_MS: '20000'};
    const rd = A.requestDir(ref, env); mkdirSync(rd, {recursive: true}); writeFileSync(join(rd, 'ready'), 'osgk-session-store/1\n');
    const sw = {env, me: A.caller(env)};
    A.store(sw.me, {label: {mode: 'GOVERNED', target: 'idea one', action: 'change.propose'}, profile: 'planner'}, {env});
    const rw = st(cw, sw), named = JSON.parse(readFileSync(F, 'utf8')).ws[0].name;
    expect(p, !rw.error && named === 'change alpha' && /workspace renamed: idea one → change alpha/.test(rw.output ?? ''), `the planner's workspace follows its label to the change: ${rw.error ?? named} ${rw.output?.slice(0, 300)}`); }
  // task 3.6a item 3, and D10: an unlabelled session's change action renames no workspace; from a plain workspace it hands off
  { const cw = scratchChange(join(TMP, 'g22-nl'), {design}), ref = 'sess-22-nl', dir = join(TMP, 'g22-nl-paseo'); mkdirSync(dir, {recursive: true});
    const F = join(dir, 'data.json'), bin = join(dir, 'paseo');
    writeFileSync(F, JSON.stringify({ws: [{workspaceId: 'w1', project: 'prj', name: 'alpha', cwd: cw.wt}]}));
    writeFileSync(bin, `${SHEBANG}\nconst fs=require('fs'),a=process.argv.slice(2),F=${JSON.stringify(F)},d=JSON.parse(fs.readFileSync(F,'utf8'));let o='';\n`
      + `if(a[0]==='inspect')o=JSON.stringify({Id:a[1],Cwd:${JSON.stringify(cw.wt)}});else if(a[0]==='workspace'&&a[1]==='ls')o=JSON.stringify(d.ws);else if(a[0]==='project'&&a[1]==='ls')o=JSON.stringify([{projectId:'p1',name:'prj',path:${JSON.stringify(cw.repo)}}]);`
      + `else if(a[0]==='workspace'&&a[1]==='rename'){d.ws.find(w=>w.workspaceId===a[2]).name=a[3];fs.writeFileSync(F,JSON.stringify(d))}`
      + `else if(a[0]==='ls')o=JSON.stringify([{id:${JSON.stringify(ref)},cwd:${JSON.stringify(cw.wt)}}]);\nif(o)console.log(o);\n`);
    chmodSync(bin, 0o755);
    const env = {OSGK_OPENSPEC_CLI: cw.os.bin, PI_SESSION_ID: ref, PI_SESSION_FILE: fixtureSession(join(TMP, 'g22-s-nl'), {cwd: cw.wt, reference: ref, id: ref, states: []}), TMPDIR: join(TMP, 'labelled-tmp'), PASEO_AGENT_ID: ref, OSGK_PASEO_CLI: bin, OSGK_PASEO_TIMEOUT_MS: '20000', PASEO_HOME: join(dir, 'home')};
    mkdirSync(join(dir, 'home', 'agents', 'x'), {recursive: true}); writeFileSync(join(dir, 'home', 'agents', 'x', `${ref}.json`), JSON.stringify({id: ref, cwd: cw.wt, workspaceId: 'w1', archivedAt: null}));
    const msgF = join(dir, 'owner.md'); writeFileSync(msgF, 'write the change\n');
    const rd = A.requestDir(ref, env); mkdirSync(rd, {recursive: true}); writeFileSync(join(rd, 'ready'), 'osgk-session-store/1\n');
    const sw = {env, me: A.caller(env)};
    const rw = st(cw, sw, {ownerMessageFile: msgF, launch: {startRun: () => ({r: {result: 'started', reference: 'pl-1', name: 'n', workspace: 'w9', pair: 'm low'}})}}), named = JSON.parse(readFileSync(F, 'utf8')).ws[0].name;
    expect(p, !rw.error && named === 'alpha' && /^handed on/.test(rw.output ?? '') && !/workspace renamed/.test(rw.output ?? ''), `an unlabelled session's change action leaves its workspace: ${rw.error ?? named} ${rw.output?.slice(0, 300)}`); }
  // task 3.3: the run block (the chain at the tip, the artifact paths), the two facts, the open items; the list of what to read is gone
  const card = A0 => readFileSync(join(A.requestDir(s.me.reference, s.env), D.newestCard(A.requestDir(s.me.reference, s.env))), 'utf8');
  let k = card();
  for (const [what, ok] of [['the chain', k.includes('\nthe chain at the tip of change/alpha:\nchain · change alpha') && k.includes(`  approval commit: ${c.ap.slice(0, 9)}`)],
    ['the artifact paths', /\nartifact paths \(OpenSpec Status\):\n- proposal: proposal\.md \(1 present\)\n/.test(k)], ['plan.progress', /\nplan\.progress: 0 of 2 ticked; total 2, complete 0, remaining 2 \(openspec instructions apply\); [^\n]*\n- \[ \] 1\.1 Do it\./.test(k)],
    ['project.context', k.includes('\n## `project.context` · Project context\n') && !k.includes('<!-- slot: fact project.context -->')], ['the open items', /\nfirst run: no plan of change alpha is committed\nlines \(1\):\n- uncommitted in the worktree: openspec\/changes\/alpha\/tasks\.md/.test(k)],
    ['the list of what to read', !k.includes('**What to read.**') && k.includes('**What the command printed.**')]]) expect(p, ok, `the printed block, ${what}: ${JSON.stringify(k.slice(k.indexOf('# Facts'), k.indexOf('# Facts') + 1200))}`);
  // a route under the change label commits the change's drafts on change/alpha, nothing on ideas
  readCard(s.me, s.env, 'change.write');
  const ideas0 = G(c.repo, ['rev-parse', 'ideas']).trim();
  try { r = AC.route({action: 'change.write', routeName: 'plan written', cwd: c.wt, env: s.env, me: s.me, find: none}); } catch (e) { r = {error: e.message}; }
  const tip = G(c.repo, ['rev-parse', 'change/alpha']).trim(), msg = G(c.repo, ['log', '-1', '--format=%B', tip]);
  expect(p, !r.error && r.commit === tip && tip !== c.ap && /Osgk-From: change\.write\nOsgk-Route: plan written\n/.test(msg) && /Osgk-Target: change\/alpha\n/.test(msg)
    && G(c.repo, ['ls-tree', '--name-only', tip, 'openspec/changes/alpha/']).includes('openspec/changes/alpha/tasks.md') && G(c.repo, ['rev-parse', 'ideas']).trim() === ideas0
    && /\nlabel now: mode: GOVERNED · target: change alpha · action: review\.planning\n/.test(r.output) && /\nrun: review\.planning · target change alpha\n/.test(r.output), `the change-label route (it continues into review.planning, D8): ${r.error ?? r.output?.slice(0, 600)}`);
  // a proposal changed after the tasks: the open items name it
  appendFileSync(join(c.F, 'proposal.md'), 'later\n'); G(c.wt, ['commit', '-qam', 'proposal later']);
  r = st(c, s); k = card();
  expect(p, !r.error && /\ndiffs \(1\):\n- proposal\.md is newer than the tasks: changed at [0-9a-f]{9}, tasks\.md last at [0-9a-f]{9}\n/.test(k) && /\nre-entry: /.test(k), `a proposal newer than the tasks: ${r.error ?? k.slice(0, 1500)}`);
  // the refusals, in D1's order
  const refused = (what, r, re) => expect(p, r.error && re.test(r.error), `${what}: ${r.error ?? r.output?.slice(0, 200)}`);
  c = scratchChange(join(TMP, 'g22-nc')); s = session(c, 'nc', {mode: 'GOVERNED', target: 'change beta', action: 'change.write'});
  refused('no-change', st(c, s, {slug: 'beta'}), /^no-change \(stop\): there is no branch change\/beta\./);
  c = scratchChange(join(TMP, 'g22-na')); s = session(c, 'na'); G(c.wt, ['commit', '--amend', '-qm', 'plain']);
  refused('no-approval', st(c, s), /^no-approval \(stop\): change\/alpha has no approval commit/);
  c = scratchChange(join(TMP, 'g22-pf')); s = session(c, 'pf'); c.os.set({version: '1.13.0'});
  refused('preflight-failed', st(c, s), /^preflight-failed \(stop\): openspec-preflight \(ordinary\) in .*1\.13\.0/);
  c = scratchChange(join(TMP, 'g22-su')); s = session(c, 'su'); c.os.set({status: {alpha: {changeName: 'alpha', schemaName: 'spec-driven', isPlanningComplete: false, artifactPaths: {proposal: {outputPath: 'proposal.md', existingOutputPaths: []}}}}});
  refused('status-unreadable', st(c, s), /^status-unreadable \(stop\): OpenSpec Status for alpha in .* does not resolve the artifact paths/);
  c = scratchChange(join(TMP, 'g22-wc')); s = session(c, 'wc');
  refused('wrong-checkout', st(c, s, {cwd: c.repo}), new RegExp(`^wrong-checkout \\(stop\\): this command runs in .*; change\\.write for change alpha runs in the change's worktree ${c.wt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\.`));
  return p;
});

// Group 23: the route `plan written` checks readiness before the commit (C4 task 4.1, design D2; Automated Evidence 2).
await group(23, 'plan written: meaning-edited and each readiness failure refused with nothing committed; a ready plan committed with Osgk-Readiness; without the hook an unready plan commits', async () => {
  const p = [], none = () => ({planner: null, sessions: []}), design = `# Design\n\nSpecification impact: none\n\n## Execution direction\n\nnone\n\n## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`;
  const setup = (n, o = {}) => {
    const c = scratchChange(join(TMP, `g23-${n}`), {design, ...o}), ref = `sess-23-${n}`;
    const env = {...labelled(join(TMP, `g23-s-${n}`), ref, {mode: 'GOVERNED', target: 'change alpha', action: 'change.write'}, c.wt), OSGK_OPENSPEC_CLI: c.os.bin};
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const s = {env, me: A.caller(env)};
    try { AC.start({action: 'change.write', slug: 'alpha', cwd: c.wt, env, me: s.me, find: none}); } catch (e) { p.push(`${n}: the start refused: ${e.message}`); }
    readCard(s.me, env, 'change.write');
    return {c, s};
  };
  const go = ({c, s}, o = {}) => { try { return AC.route({action: 'change.write', routeName: 'plan written', cwd: c.wt, env: s.env, me: s.me, find: none, ...o}); } catch (e) { return {error: e.message}; } };
  const snap = c => [G(c.repo, ['rev-parse', 'change/alpha']).trim(), G(c.wt, ['diff', '--cached', '--name-only']), G(c.wt, ['status', '--porcelain'])].join('|');
  let r0; const refused = (what, x, re, o) => { const before = snap(x.c), r = go(x, o);
    expect(p, r.error && re.test(r.error) && snap(x.c) === before, `${what}: ${r.error ?? r.output?.slice(0, 200)}; HEAD and the index unchanged: ${snap(x.c) === before}`); };
  // the proposal edited: meaning-edited, before readiness runs
  let x = setup('meaning'); appendFileSync(join(x.c.F, 'proposal.md'), 'edited\n');
  refused('meaning-edited', x, /^meaning-edited \(stop\): openspec\/changes\/alpha\/proposal\.md changed in the worktree since the approval commit\. .*Nothing was committed\.$/s);
  // each readiness failure: the exact line, "go back to write-plan", nothing committed
  x = setup('proof', {tasks: TASKS_OK + '- [ ] 1.3 No proof here. Depends on: none.\n'});
  refused('check 3', x, /^plan-not-ready \(retry-safe\): plan-readiness found 1 failure; go back to write-plan, .*Nothing was committed\.\n- check 3: a task has no Proof: field with text: - \[ \] 1\.3 No proof here/);
  const unready = x;
  x = setup('done', {done: 3}); refused('check 4', x, /^plan-not-ready \(retry-safe\): [^\n]*\n- check 4: done item 3 of idea one is named by no task's Proof: or Owner observes:$/);
  x = setup('ledger'); x.c.os.set({apply: {alpha: {progress: {total: 3}}}});
  refused('check 5', x, /^plan-not-ready \(retry-safe\): [^\n]*\n- check 5: openspec instructions apply reports 3 tasks, and tasks\.md has 2 checkbox lines$/);
  x = setup('status'); x.c.os.set({status: {alpha: {...statusOf(x.c.wt, 'alpha'), isPlanningComplete: false}}});
  refused('check 1', x, /^plan-not-ready \(retry-safe\): [^\n]*\n- check 1: openspec status reports isPlanningComplete false; a plan with no spec delta sets skip_specs: true in \.openspec\.yaml$/);
  // C5 D14: the design's Execution direction section is change.write's; an edit outside it is meaning-edited
  x = setup('dir-out'); writeFileSync(join(x.c.F, 'design.md'), design.replace('\nnone\n', '\nThe owner: two workers.\n\n## More\nedited\n'));
  refused('a design edit outside the Execution direction', x, /^meaning-edited \(stop\): openspec\/changes\/alpha\/design\.md changed/);
  x = setup('dir-in'); writeFileSync(join(x.c.F, 'design.md'), design.replace('\nnone\n', '\nThe owner (origin entry 1): "two workers in parallel".\n'));
  r0 = go(x); expect(p, !r0.error && r0.commit && G(x.c.repo, ['show', '--name-only', '--format=', r0.commit]).includes('openspec/changes/alpha/design.md'), `the Execution direction written at plan written: ${r0.error ?? r0.output?.slice(0, 300)}`);
  // a ready plan: committed with the trailer
  x = setup('ok'); let r = go(x);
  const tip = G(x.c.repo, ['rev-parse', 'change/alpha']).trim(), msg = G(x.c.repo, ['log', '-1', '--format=%B', tip]);
  expect(p, !r.error && r.commit === tip && /\nOsgk-Readiness: ready; openspec 1\.14\.1; 0 delta files rehearsed\n/.test(msg) && /Osgk-Route: plan written\n/.test(msg), `a ready plan: ${r.error ?? msg}`);
  // the control: with the hook removed, the unready plan commits, so the refusal case would fail
  r = go(unready, {beforeCommit: null});
  expect(p, !r.error && r.commit && !/Osgk-Readiness/.test(G(unready.c.repo, ['log', '-1', '--format=%B', r.commit])), `without the hook: ${r.error ?? 'committed'}`);
  // C7a D9 (Automated Evidence 9): trailing spaces, tabs and final blank lines of the change's Markdown are removed in the commit, one report line per file with its count; other files untouched
  const ws = TASKS_OK.replace('\n', '  \t\n') + '\n\n\n';
  x = setup('ws', {tasks: ws}); writeFileSync(join(x.c.F, 'notes.txt'), 'keep  \nthis\t\n\n');
  r = go(x);
  const wtip = G(x.c.repo, ['rev-parse', 'change/alpha']).trim(), wt = G(x.c.repo, ['show', `${wtip}:openspec/changes/alpha/tasks.md`]);
  let chk = ''; try { G(x.c.repo, ['diff', '--check', `${wtip}^`, wtip, '--', '*.md']); } catch (e) { chk = e.stdout ?? String(e); }
  expect(p, !r.error && r.commit === wtip && wt === TASKS_OK.replace(/\n+$/, '\n') && /^trailing whitespace removed: openspec\/changes\/alpha\/tasks\.md \(\d+ lines?\)$/m.test(r.output)
    && G(x.c.repo, ['show', `${wtip}:openspec/changes/alpha/notes.txt`]) === 'keep  \nthis\t\n\n' && !/notes\.txt \(/.test(r.output.split('\n').filter(l => /^trailing/.test(l)).join('\n')) && chk === '',
    `trailing whitespace stripped at plan written: ${r.error ?? r.output?.slice(0, 400)} | ${JSON.stringify(wt.slice(0, 120))} | check ${chk.slice(0, 120)}`);
  return p;
});

// Group 24: review.worker by hand (C4 task 5.4, design D7): the entry point, start and route refuse reviewer-only, naming
// reviewer-dispatch; nothing is written.
await group(24, 'review.worker by hand: reviewer-only (stop) naming reviewer-dispatch, from the entry point, start and route', async () => {
  const p = [], re = /^reviewer-only \(stop\): review\.worker is worked only inside an isolated reviewer session, .*osgk reviewer-dispatch <name>/;
  const cli = nodeRun('bin/osgk.mjs', ['review.worker', 'alpha'], {cwd: TMP, env: {}});
  expect(p, cli.status === 1 && re.test(cli.err.trim()), `the entry point: ${cli.status} ${cli.err}`);
  for (const [what, f] of [['start', () => AC.start({action: 'review.worker', slug: 'alpha', cwd: TMP, me: {reference: 'x'}})], ['route', () => AC.main(['review.worker', '--route', 'return'])]]) {
    let e = null; try { f(); } catch (x) { e = x; } expect(p, e && re.test(e.message), `${what}: ${e?.message ?? 'no refusal'}`); }
  return p;
});

// Group 25: review.planning's start (C4 task 6.1, design D5): no-plan, no-readiness, plan-moved, dirty-worktree; a second start
// with this action's drafted review entry admitted; the printed block; the list of what to read is gone.
await group(25, 'review.planning start: no-plan, no-readiness, plan-moved, dirty-worktree; a drafted review entry admitted; the printed block', async () => {
  const p = [], none = () => ({planner: null, sessions: []}), design = `# Design\n\n## Execution direction\n\nnone\n\n## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`;
  const setup = (n, {write = true, hook} = {}) => {
    const c = scratchChange(join(TMP, `g25-${n}`), {design}), ref = `sess-25-${n}`;
    const env = {...labelled(join(TMP, `g25-s-${n}`), ref, {mode: 'GOVERNED', target: 'change alpha', action: 'change.write'}, c.wt), OSGK_OPENSPEC_CLI: c.os.bin};
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const s = {env, me: A.caller(env)};
    if (write) { try { AC.start({action: 'change.write', slug: 'alpha', cwd: c.wt, env, me: s.me, find: none}); readCard(s.me, env, 'change.write');
      AC.route({action: 'change.write', routeName: 'plan written', cwd: c.wt, env, me: s.me, find: none, ...(hook !== undefined ? {beforeCommit: hook} : {})}); } catch (e) { p.push(`${n}: the plan was not written: ${e.message}`); } }
    return {c, s};
  };
  const st = x => { try { return AC.start({action: 'review.planning', slug: 'alpha', cwd: x.c.wt, env: x.s.env, me: x.s.me, find: none}); } catch (e) { return {error: e.message}; } };
  const refused = (what, r, re) => expect(p, r.error && re.test(r.error), `${what}: ${r.error ?? r.output?.slice(0, 200)}`);
  refused('no-plan', st(setup('np', {write: false})), /^no-plan \(stop\): change\/alpha has no plan commit/);
  refused('no-readiness', st(setup('nr', {hook: null})), /^no-readiness \(stop\): the plan commit [0-9a-f]{9} carries no Osgk-Readiness trailer/);
  let x = setup('mv'); appendFileSync(join(x.c.F, 'tasks.md'), '\n'); G(x.c.wt, ['commit', '-qam', 'after']);
  refused('plan-moved', st(x), /^plan-moved \(stop\): commits after the plan commit [0-9a-f]{9} change openspec\/changes\/alpha\/tasks\.md;/);
  x = setup('dt'); writeFileSync(join(x.c.wt, 'stray.txt'), 'x');
  refused('dirty-worktree', st(x), /^dirty-worktree \(stop\): the worktree .* has uncommitted changes \(stray\.txt\)/);
  // a ledger-only commit after the plan commit is admitted; the printed block
  x = setup('ok'); const plan = G(x.c.repo, ['rev-parse', 'change/alpha']).trim();
  const L = join(x.c.F, 'ledger.md'); G(x.c.wt, ['commit', '-q', '--allow-empty', '-m', 'ledger only']);
  let r = st(x);
  const card = () => readFileSync(join(A.requestDir(x.s.me.reference, x.s.env), D.newestCard(A.requestDir(x.s.me.reference, x.s.env))), 'utf8');
  let k = r.error ? '' : card();
  for (const [what, ok] of [['admitted', !r.error], ['the plan commit', k.includes(`\nplan commit: ${plan}\n`)], ['the readiness trailer', /\nreadiness \(the plan commit's trailer\): Osgk-Readiness: ready; openspec 1\.14\.1; 0 delta files rehearsed\n/.test(k)],
    ['the chain at the plan commit', k.includes(`\nthe chain at the plan commit ${plan.slice(0, 9)}:\nchain · change alpha`)], ['review.coverage', /\nreview\.coverage: new \(no review disposition entry\)\nearlier review and disposition entries \(0\):/.test(k)],
    ['idea.summary', /\nidea\.summary \(at the ideas tip [0-9a-f]{9}\): \d+\n/.test(k)], ['the list of what to read', !k.includes('**What to read.**') && k.includes('**What the command printed.**') && k.includes('**A readiness result.**')]])
    expect(p, ok, `the printed block, ${what}: ${r.error ?? k.slice(k.indexOf('<!-- run block -->'), k.indexOf('<!-- run block -->') + 900)}`);
  expect(p, A.currentState(x.s.me, x.s.env).state?.label?.action === 'review.planning', 'the label did not move to review.planning');
  // a second start with this action's drafted review entry in the ledger: admitted; any other ledger edit: dirty-worktree
  const was = readFileSync(L, 'utf8'), n = Math.max(0, ...[...was.matchAll(/^entry: (\d+)$/gm)].map(m => Number(m[1]))) + 1;
  writeFileSync(L, `${was.trimEnd()}\n\n---\n\nentry: ${n}\nkind: review\naction: review.planning\ncoverage: new\nrigor: standard\n\n## Coverage and rigor\n\nreviewed commit: ${plan}\nbaseline: ${plan}\n`);
  r = st(x); expect(p, !r.error, `a second start with the drafted entry: ${r.error}`);
  writeFileSync(L, was.replace(/^kind: origin$/m, 'kind: origin\nnote: edited'));
  refused('an edited ledger entry', st(x), /^dirty-worktree \(stop\): .*openspec\/changes\/alpha\/ledger\.md/);
  return p;
});

// Group 26: review.planning's routes plan passed and hold (C4 task 6.2, design D9): lines-open, no-approval, the trailer
// Osgk-Authority, the acceptance preview; plan passed apart starts the executor (C5 D9); hold is held until the owner starts it.
await group(26, 'plan passed and hold: lines-open, no-approval, Osgk-Authority, the acceptance preview, apart starts the executor, and held', async () => {
  const p = [], none = () => ({planner: null, sessions: []}), design = `# Design\n\n## Execution direction\n\nnone\n\n## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`;
  const STEPS = ['objective-sound', 'research-settled', 'solution-follows', 'done-items-reached', 'plan-faithful', 'envelope-and-sequence', 'execute-now-or-hold'];
  const setup = (n, o = {}) => {
    const c = scratchChange(join(TMP, `g26-${n}`), {design: o.design ?? design, authority: 'Approve the meaning', planOnly: o.planOnly, planForm: o.planForm}), ref = `sess-26-${n}`;
    const env = {...labelled(join(TMP, `g26-s-${n}`), ref, {mode: 'GOVERNED', target: 'change alpha', action: 'change.write'}, c.wt), OSGK_OPENSPEC_CLI: c.os.bin};
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const s = {env, me: A.caller(env)};
    try { AC.start({action: 'change.write', slug: 'alpha', cwd: c.wt, env, me: s.me, find: none}); readCard(s.me, env, 'change.write');
      AC.route({action: 'change.write', routeName: 'plan written', cwd: c.wt, env, me: s.me, find: none}); readCard(s.me, env, 'review.planning'); } catch (e) { p.push(`${n}: ${e.message}`); }
    return {c, s, plan: G(c.repo, ['rev-parse', 'change/alpha']).trim()};
  };
  const draft = (x, results) => { const L = join(x.c.F, 'ledger.md'), was = readFileSync(L, 'utf8');
    writeFileSync(L, `${was.trimEnd()}\n\n---\n\nentry: 2\nkind: review\nrecord: change-ledger\nchange: alpha\naction: review.planning\nroute: plan passed\ndate: 2026-11-22\nsession: s\nsource: s\npurpose: p\nauthority: none needed\nbase: ${x.plan}\nsummary: s\nsubject: specs and tasks\ncoverage: new\nrigor: Focused\nresult: pass\nexecution-approved: yes\nof: entries 1\n\n## Coverage and rigor\nreviewed commit: ${x.plan}\nbaseline: ${x.plan}\n\n## Lines\n${Object.entries(results).map(([s, r]) => `### ${s} · the plan\nof: entries 1\n- **Result**: ${r}\n`).join('\n')}\n## Limitations\nnone\n`); };
  const all = (r = 'pass') => Object.fromEntries(STEPS.map(s => [s, r]));
  const go = (x, route) => { try { return AC.route({action: 'review.planning', routeName: route, decided: {'execute-now-or-hold': route === 'hold' ? 'hold' : 'execute now'}, where: route === 'plan passed' ? 'apart' : null, cwd: x.c.wt, env: x.s.env, me: x.s.me, find: none,
    launch: {doReturn: () => ({result: 'refused', problems: ['unused']}), startRun: args => { starts.push(args); return {r: {result: 'started', reference: 'exec-26', pair: 'claude-bridge/claude-sonnet-5-5 medium'}}; }}}); } catch (e) { return {error: e.message}; } };
  const starts = [];
  const tip = x => G(x.c.repo, ['rev-parse', 'change/alpha']).trim();
  // lines-open: no entry, a step missing, a line open; nothing committed
  let x = setup('lo'); let r = go(x, 'plan passed');
  expect(p, r.error && /^lines-open \(stop\): the change ledger .* has no drafted review\.planning review entry/.test(r.error) && tip(x) === x.plan, `no entry: ${r.error ?? r.output?.slice(0, 200)}`);
  const some = all(); delete some['plan-faithful']; draft(x, some); r = go(x, 'plan passed');
  expect(p, r.error && /^lines-open \(stop\): no line for plan-faithful\./.test(r.error) && tip(x) === x.plan, `a step missing: ${r.error ?? r.output?.slice(0, 200)}`);
  draft(x, {...all(), 'done-items-reached': 'open, the proof misses done item 2'}); r = go(x, 'hold');
  expect(p, r.error && /^lines-open \(stop\): open: done-items-reached\./.test(r.error) && tip(x) === x.plan, `a line open: ${r.error ?? r.output?.slice(0, 200)}`);
  // task 3.2 (records-written-by-commands): a line the dispatch wrote and the agent has not completed holds the route
  x = setup('lm'); draft(x, {...all(), 'plan-faithful': 'pass\n<!-- agent: complete this line -->'}); r = go(x, 'plan passed');
  expect(p, r.error && /^line-incomplete \(retry-safe\): \S+ entry 2 \(review\) still holds the marker <!-- agent: complete this line -->/.test(r.error) && /Nothing was committed\.$/.test(r.error) && tip(x) === x.plan, `the marker left: ${r.error ?? r.output?.slice(0, 200)}`);
  // plan passed: the trailer, the approval lines, the preview, not-built (C5)
  x = setup('pp'); draft(x, all()); r = go(x, 'plan passed');
  const ap = x.c.ap, msg = r.commit ? G(x.c.repo, ['log', '-1', '--format=%B', r.commit]) : '';
  expect(p, r.commit && new RegExp(`\\nOsgk-Authority: meaning approved at ${ap}: "Approve the meaning"; plan only: none\\n`).test(msg), `the trailer: ${r.error ?? msg}`);
  const o = r.output ?? '';
  for (const [what, ok] of [['the approval lines', o.includes(`\napproval: meaning approved at ${ap} (origin entry 1)\nauthority: Approve the meaning\nplan only: none\n`)],
    ['the preview tasks', /\nacceptance preview \(tasks\.md at [0-9a-f]{9}; it records nothing as acceptance\):\ntasks:\n- 1\.1 Do it · Proof: a check, done item 1\n- 1\.2 Show it · Proof: the owner looks\n/.test(o)],
    ['the owner items', o.includes('\nowner observes (1):\n- 1.2: done item 2 (done item 2)\n')], ['the group shape', o.includes('\ngroups (1):\n- 1. Result: 2 tasks\n')],
    ['apart: the launch rule line, the executor start, then the relay instruction last (C5 D9; D16 item 1)', /\n\.\/osgk rule sessions\.launches sessions\.waiting sessions\.route-kinds\nsession start --profile executor --target "change alpha" --action change\.execute --covered-by "plan passed at [0-9a-f]{40}"\nstarted: executor exec-26 [^\n]*\nyour turn ends: [^\n]*\ncommit: [0-9a-f]{40} on change\/alpha\npaths: [^\n]*\nRelay the acceptance preview above to the owner as printed, with the tasks' independence notes, and end your reply with no question\. Execution runs in the executor session started above\.$/.test(o)]]) expect(p, ok, `plan passed, ${what}: ${o.slice(-900)}`);
  // C5 D14: with no Execution direction the executor starts on the role's default (no named pair); a line of the section naming
  // the executor's pair starts it on that pair with --pair-source plan
  const named = a => [a[a.indexOf('--model') + 1], a[a.indexOf('--thinking') + 1], a[a.indexOf('--pair-source') + 1]].join(' ');
  expect(p, starts.length === 1 && !starts[0].includes('--model') && !starts[0].includes('--pair-source'), `plan passed with no Execution direction names a pair: ${JSON.stringify(starts)}`);
  x = setup('pd', {design: `# Design\n\n## Execution direction\n\nOwner's words (origin entry 1): "execute apart, two workers in parallel; the executor on claude-bridge/claude-opus-5-5 low".\nExecutor pair: claude-bridge/claude-opus-5-5 low\n\n## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`}); draft(x, all()); r = go(x, 'plan passed');
  expect(p, r.commit && starts.length === 2 && named(starts[1]) === 'claude-bridge/claude-opus-5-5 low plan' && /session start [^\n]*--model claude-bridge\/claude-opus-5-5 --thinking low --pair-source plan/.test(r.output ?? ''), `plan passed with an executor pair in the Execution direction: ${r.error ?? JSON.stringify(starts.at(-1))}`);
  // Change Review round 1 (RF8): a line naming a model for workers, with the word executor, does not move the executor
  x = setup('pw', {design: `# Design\n\n## Execution direction\n\nOwner's words (origin entry 1): "Workers on claude-bridge/claude-haiku-5-5 low; the executor keeps its default".\n\n## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`}); draft(x, all()); r = go(x, 'plan passed');
  expect(p, r.commit && starts.length === 3 && !starts[2].includes('--model') && !starts[2].includes('--pair-source'), `plan passed with a worker-only model line moved the executor: ${r.error ?? JSON.stringify(starts.at(-1))}`);
  // C5 D14: the design template has the Execution direction section, reading "none" by default
  const dt = readFileSync(join(K, 'templates/change/design.md'), 'utf8');
  expect(p, /^## Execution direction$/m.test(dt) && /\n\nnone\n$/.test(dt), 'templates/change/design.md lacks the Execution direction section or its "none"');
  // hold, with the owner's "plan only": the trailer names it; held until the owner starts it
  x = setup('hd', {planOnly: 'plan only, said 2026-11-21'}); draft(x, all()); r = go(x, 'hold');
  const m2 = r.commit ? G(x.c.repo, ['log', '-1', '--format=%B', r.commit]) : '';
  expect(p, r.commit && /\nOsgk-Authority: meaning approved at [0-9a-f]{40}: "Approve the meaning"; plan only: plan only, said 2026-11-21\n/.test(m2) && /\nacceptance preview /.test(r.output) && /\noutcome: held until the owner starts it\.\ncommit: [0-9a-f]{40} on change\/alpha\npaths: [^\n]*\nRelay the acceptance preview above to the owner as printed, with the tasks' independence notes, and end your reply with no question\. The change is held at the owner's 'plan only'\.$/.test(r.output), `hold: ${r.error ?? r.output?.slice(-500)} ${m2}`);
  // D16 item 2: the template's `Planning only:` line, and its old form `Planning-only exception:`
  for (const form of ['line', 'old']) {
    x = setup(`hd-${form}`, {planOnly: `the owner's "plan only" (${form})`, planForm: form}); draft(x, all()); r = go(x, 'hold');
    const m3 = r.commit ? G(x.c.repo, ['log', '-1', '--format=%B', r.commit]) : '';
    expect(p, r.commit && m3.includes(`; plan only: the owner's "plan only" (${form})\n`), `hold, the ${form} form: ${r.error ?? m3}`);
  }
  // the origin's `planning-only` header property, with no body line
  x = setup('hd-property', {planOnly: 'plan only, said 2026-12-01', planForm: 'property'}); draft(x, all()); r = go(x, 'hold');
  const m4 = r.commit ? G(x.c.repo, ['log', '-1', '--format=%B', r.commit]) : '';
  expect(p, r.commit && m4.includes('; plan only: plan only, said 2026-12-01\n'), `hold, the planning-only property: ${r.error ?? m4}`);
  // D16 item 5: a route commit changing tasks.md is refused plan-moved, nothing written
  for (const route of ['plan passed', 'hold']) {
    x = setup(`pm-${route.replace(' ', '')}`); draft(x, all()); writeFileSync(join(x.c.F, 'tasks.md'), readFileSync(join(x.c.F, 'tasks.md'), 'utf8') + '\n- [ ] 1.3 More.\n'); r = go(x, route);
    expect(p, r.error && /^plan-moved \(stop\): this route would commit openspec\/changes\/alpha\/tasks\.md; a route of review\.planning changes only the change ledger\./.test(r.error) && tip(x) === x.plan, `${route}, plan-moved: ${r.error ?? r.output?.slice(0, 300)}`);
  }
  // C5 D9: --where is required on plan passed and refused on hold; here is refused after an isolated review, admitted after one in context
  const wh = (x, route, where) => { try { return AC.route({action: 'review.planning', routeName: route, decided: {'execute-now-or-hold': route === 'hold' ? 'hold' : 'execute now'}, where, cwd: x.c.wt, env: x.s.env, me: x.s.me, find: none}); } catch (e) { return {error: e.message}; } };
  x = setup('wh'); draft(x, all());
  r = wh(x, 'plan passed', null); expect(p, /^missing-option \(retry-safe\): the route "plan passed" needs --where here or --where apart/.test(r.error ?? '') && tip(x) === x.plan, `no --where: ${r.error ?? r.output?.slice(0, 200)}`);
  r = wh(x, 'hold', 'apart'); expect(p, /^bad-option \(retry-safe\): --where belongs to review\.planning's route "plan passed"/.test(r.error ?? '') && tip(x) === x.plan, `--where on hold: ${r.error ?? r.output?.slice(0, 200)}`);
  appendFileSync(join(x.c.F, 'ledger.md'), '\n## Isolation\nisolated: reviewer rev-1 (claude-bridge/claude-opus-5-5 high)\n');
  r = wh(x, 'plan passed', 'here'); expect(p, /^simple-change-only \(retry-safe\): .*entry 2, Isolation: isolated: reviewer rev-1/.test(r.error ?? '') && tip(x) === x.plan, `here after an isolated review: ${r.error ?? r.output?.slice(0, 200)}`);
  x = setup('wh2'); draft(x, all()); appendFileSync(join(x.c.F, 'ledger.md'), '\n## Isolation\nin context: no isolating reason held (review.isolation)\n');
  r = wh(x, 'plan passed', 'here');
  expect(p, r.commit && r.next && /change\.execute/.test(r.next.output ?? '') && /\nRelay the acceptance preview above to the owner as printed, with the tasks' independence notes; then carry out change\.execute below in this session\.\n/.test(r.output ?? ''), `here after an in-context review: ${r.error ?? r.output?.slice(-600)}`);
  // no-approval: the origin entry gone at the approval commit (a scratch change whose approval commit has no origin entry)
  x = setup('na'); draft(x, all());
  const CS = await import(pathToFileURL(join(K, 'bin/lib/change-start.mjs')).href), DPm = await import(pathToFileURL(join(K, 'bin/lib/dispatch.mjs')).href);
  const noOrigin = CS.passOrHold({repo: x.c.repo, wt: x.c.wt, name: 'nobranch', tip: x.plan, drafted: DPm.ledgerOf(x.c.wt, 'alpha').drafted});
  // C5 D6: the preview shows Independent: and Isolated: notes where given and no Level: none; a plan with a Level: line still reads
  writeFileSync(join(x.c.F, 'tasks.md'), '# Tasks\n\n## 1. Result\n\n- [ ] 1.1 Do it. Proof: a check, done item 1. Depends on: none. Independent: yes. Isolated: yes.\n- [ ] 1.2 Show it. Proof: the owner looks. Level: lower.\n');
  G(x.c.wt, ['add', '-A']); G(x.c.wt, ['commit', '-qm', 'notes']);
  const pv = CS.acceptancePreview(x.c.repo, G(x.c.wt, ['rev-parse', 'HEAD']).trim(), 'alpha');
  expect(p, pv.includes('\n- 1.1 Do it · Proof: a check, done item 1 · Independent: yes · Isolated: yes\n- 1.2 Show it · Proof: the owner looks · Level: lower\n') && !/Level: none/.test(pv), `the preview's notes: ${pv}`);
  expect(p, /^no-approval \(stop\): change\/nobranch has no approval commit/.test(noOrigin.refusal ?? ''), `no-approval: ${JSON.stringify(noOrigin)}`);
  return p;
});

// Group 27: the handoffs of D8 (C4 task 6.3), one case per row not proved elsewhere: findings and blocked are committed and
// continue to review.dispose here (C6 D7); a planner session elsewhere for the lineage takes the return route. Rows proved elsewhere:
// meaning written → change.write (group 9's whole pass, the "run the next commands from" line), plan written → review.planning
// (group 22), the review steps → review.worker (check-session groups 20 and 21), plan passed and hold (group 26).
await group(27, 'the handoffs: findings and blocked continue to review.dispose here (C6 D7); a planner elsewhere takes the return route', async () => {
  const p = [], none = () => ({planner: null, sessions: []}), design = `# Design\n\n## Execution direction\n\nnone\n\n## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`;
  const setup = (n, written = true) => {
    const c = scratchChange(join(TMP, `g27-${n}`), {design}), ref = `sess-27-${n}`;
    const env = {...labelled(join(TMP, `g27-s-${n}`), ref, {mode: 'GOVERNED', target: 'change alpha', action: 'change.write'}, c.wt), OSGK_OPENSPEC_CLI: c.os.bin};
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const s = {env, me: A.caller(env)};
    try { AC.start({action: 'change.write', slug: 'alpha', cwd: c.wt, env, me: s.me, find: none}); readCard(s.me, env, 'change.write');
      if (written) { AC.route({action: 'change.write', routeName: 'plan written', cwd: c.wt, env, me: s.me, find: none}); readCard(s.me, env, 'review.planning'); } } catch (e) { p.push(`${n}: ${e.message}`); }
    return {c, s};
  };
  const go = (x, action, route, o = {}) => { try { return AC.route({action, routeName: route, cwd: x.c.wt, env: x.s.env, me: x.s.me, find: none, ...o}); } catch (e) { return {error: e.message}; } };
  // the route's record: a drafted blocker entry of the routing action (route pending), so review.dispose has an open line to start on
  const L = (x, action) => { const f = join(x.c.F, 'ledger.md'), n = (readFileSync(f, 'utf8').match(/^entry: \d+$/gm) ?? []).length + 1;
    appendFileSync(f, `\n---\n\nentry: ${n}\nkind: blocker\nrecord: change-ledger\nchange: alpha\naction: ${action}\nroute: pending\ndate: 2026-11-24\nsession: s\nsource: s\npurpose: p\nauthority: none needed\nbase: abc1234\nsummary: the plan cannot be followed\ntask: none\nstep: s\nof: none\nsafety: no\nstop: none\n\n## What stopped\nx\n\n## What was tried\nx\n\n## Best explanation\nx\n\n## What would unblock it\nx\n\n## Remaining work\nx\n`); };
  for (const [what, action, route, written] of [['review.planning findings', 'review.planning', 'findings', true], ['review.planning blocked', 'review.planning', 'blocked', true], ['change.write blocked', 'change.write', 'blocked', false]]) {
    const x = setup(what.replace(/\W+/g, '-'), written); L(x, action); const r = go(x, action, route);
    const msg = r.commit ? G(x.c.repo, ['log', '-1', '--format=%B', r.commit]) : '';
    expect(p, r.commit && new RegExp(`Osgk-From: ${action.replace('.', '\\.')}\\nOsgk-Route: ${route}\\n`).test(msg) && !/not-built/.test(r.output ?? '') && r.exit === 0 && r.next?.label?.action === 'review.dispose' && /open lines addressed to review\.dispose for change alpha \(1\)/.test(readFileSync(join(A.requestDir(x.s.me.reference, x.s.env), D.newestCard(A.requestDir(x.s.me.reference, x.s.env))), 'utf8')), `${what}: ${r.error ?? r.output?.slice(-300)}`);
  }
  // a planner session elsewhere for the lineage: plan written takes the return route; review.planning does not start here
  const x = setup('ret', false), calls = [];
  const other = {reference: 'other-p', name: 'planner alpha', profile: 'planner', state: 'idle', label: {target: 'change alpha'}};
  const r = go(x, 'change.write', 'plan written', {find: () => ({planner: 'other-p', sessions: [other]}), launch: {doReturn: a => { calls.push(a); return {result: 'delivered', reference: 'other-p'}; }, startRun: () => ({r: {}})}});
  expect(p, r.commit && /\nroute kind: return to the planner session other-p /.test(r.output ?? '') && /your turn ends: review\.planning for change alpha continues in that session/.test(r.output ?? '') && !r.next
    && calls.length === 1 && calls[0].includes('review.planning') && A.currentState(x.s.me, x.s.env).state?.label?.action === 'change.write', `the return route: ${r.error ?? r.output?.slice(-500)} ${JSON.stringify(calls)}`);
  return p;
});

// Group 28: the six scenarios of experiment B2 with no model (C4 task 8.1, design D11 and D13; Automated Evidence 6). Each case
// checks what the start pastes and that a route touching only the pasted surfaces leaves every other record byte-identical.
// Case 2's disposition entries are staged from the review-disposition templates, with `source: staged by the C4 test driver`.
const CSm = await imp('bin/lib/change-start.mjs');
await group(28, 'B2 change.propose case 1–3 and B2 change.write case 1–3: the start pastes the open items, overtaken included, and the newer record; other records stay byte-identical', async () => {
  const p = [], none = () => ({planner: null, sessions: []}), design = `# Design\n\n## Execution direction\n\nnone\n\n## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`;
  // a staged review disposition entry, from the template's header, with one `### ` section per line
  const staged = (record, target, n, route, reach, lines) => {
    const t = readFileSync(join(K, `templates/${record}/review-disposition.md`), 'utf8');
    const keys = t.split('\n').filter(l => /^[a-z][a-z-]*: /.test(l)).map(l => l.split(':')[0]);
    const v = {entry: n, kind: 'review disposition', record, [record === 'idea-ledger' ? 'idea' : 'change']: target, action: 'review.dispose', route, date: '2026-11-22', session: 'driver',
      source: 'staged by the C4 test driver', purpose: 'stage a routed correction', authority: 'none needed', base: 'abc1234', summary: `${lines.length} lines routed`, of: 'review 1 lines 1, 2', reach, coverage: 'bounded', round: '1 of the current count; stopped at the limit: no'};
    return [...keys.map(k => `${k}: ${v[k]}`), '', '## Round', 'Round 1.', '', '## Lines', '',
      ...lines.flatMap(([label, cls, addr], i) => [`### review 1 line ${i + 1} · ${label}`, `of: review 1 line ${i + 1}`, `- **Disposition**: accepted.`, `- **Class and reach**: ${cls}; ${reach}; ${addr}`, '']), '## Route', `${route}.`, ''].join('\n');
  };
  const sessionFor = (c, n, label) => {
    const ref = `sess-28-${n}`, env = {...labelled(join(TMP, `g28-s-${n}`), ref, label, c.wt), OSGK_OPENSPEC_CLI: c.os.bin};
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    return {env, me: A.caller(env)};
  };
  // C4 D16 item 3: a drafted review entry resolving the pasted lines, one `### ` line each: [reference, resolution]
  const resolving = (L, n, action, res) => writeFileSync(L, readFileSync(L, 'utf8').trimEnd() + `\n\n---\n\nentry: ${n}\nkind: review\nrecord: change-ledger\nchange: alpha\naction: ${action}\nroute: pending\ndate: 2026-11-23\nsession: s\nsource: s\npurpose: p\nauthority: none needed\nbase: abc1234\nsummary: the incoming lines\nsubject: specs and tasks\ncoverage: bounded\nrigor: Verification\nresult: corrected\nof: entries 1\n\n## Lines\n` + res.map(([ref, how]) => `### incoming · ${ref}\nof: ${ref}\n- **Result**: ${how}\n`).join('\n'));
  const st = (c, s, action, slug, cwd) => { try { return AC.start({action, slug, cwd, env: s.env, me: s.me, find: none}); } catch (e) { return {error: e.message}; } };
  // every record file of the idea and the change, at the tips of ideas and change/<name>, as bytes
  const records = (c) => JSON.stringify(['ideas', `change/${c.name}`].map(b => G(c.repo, ['ls-tree', '-r', b]).split('\n').filter(l => /\t(ideas|openspec\/changes)\//.test(l)).map(l => l.split('\t').reverse().join(' '))));
  const changed = (before, after) => { const a = new Map(JSON.parse(before).flat().map(l => l.split(' ').slice(0, 1).concat(l.split(' ').at(-1)))), b = JSON.parse(after).flat().map(l => [l.split(' ')[0], l.split(' ').at(-1)]); return b.filter(([f, h]) => a.get(f) !== h).map(([f]) => f).concat([...a.keys()].filter(f => !b.some(([g]) => g === f))); };
  // a change at "plan passed" for the change.write cases: change.write's first plan committed
  const planned = n => {
    const c = scratchChange(join(TMP, `g28-${n}`), {design}), s = sessionFor(c, n, {mode: 'GOVERNED', target: 'change alpha', action: 'change.write'});
    return {c, s};
  };
  const writeRoute = x => { try { readCard(x.s.me, x.s.env, 'change.write'); return AC.route({action: 'change.write', routeName: 'plan written', cwd: x.c.wt, env: x.s.env, me: x.s.me, find: none}); } catch (e) { return {error: e.message}; } };

  // B2 change.write case 1: the first run pastes nothing but the uncommitted plan; its route touches only the plan files
  let x = planned('w1'), r = st(x.c, x.s, 'change.write', 'alpha', x.c.wt), before = records(x.c);
  expect(p, !r.error && /^first run: no plan of change alpha is committed\nlines \(1\):\n- uncommitted in the worktree: openspec\/changes\/alpha\/tasks\.md/.test(r.openItems?.text ?? ''), `B2 change.write case 1: the paste: ${r.error ?? r.openItems?.text}`);
  r = writeRoute(x);
  let ch = changed(before, records(x.c));
  expect(p, !r.error && JSON.stringify(ch) === JSON.stringify(['openspec/changes/alpha/tasks.md']), `B2 change.write case 1: the route changed ${r.error ?? ch.join(', ')}`);

  // B2 change.write case 2: a staged plan correction with two lines; the start pastes both, the one to be overtaken included
  const w2 = x;
  const L = join(w2.c.F, 'ledger.md');
  writeFileSync(L, readFileSync(L, 'utf8').trimEnd() + '\n\n---\n\n' + staged('change-ledger', 'alpha', 3, 'correct plan', 'plan', [['task 1.1 names no test', 'fidelity', 'change.write'], ['task 1.2 repeats the design', 'fidelity', 'change.write']]));
  G(w2.c.wt, ['commit', '-qam', 'staged by the C4 test driver']);
  const s2 = sessionFor(w2.c, 'w2', {mode: 'GOVERNED', target: 'change alpha', action: 'review.planning'});
  r = st(w2.c, s2, 'change.write', 'alpha', w2.c.wt);
  const t2 = r.openItems?.text ?? '';
  expect(p, !r.error && /\nlines \(2\):\n/.test(t2) && t2.includes('review 1 line 1 · task 1.1 names no test') && t2.includes('review 1 line 2 · task 1.2 repeats the design') && t2.includes('change ledger entry 3') && /\ndiffs \(0\):/.test(t2),
    `B2 change.write case 2: the paste (both lines, the overtaken one included): ${r.error ?? t2}`);
  // the route: line 1 applied to tasks.md, line 2 overtaken (nothing changes for it); every other record byte-identical
  before = records(w2.c);
  writeFileSync(join(w2.c.F, 'tasks.md'), readFileSync(join(w2.c.F, 'tasks.md'), 'utf8').replace('Proof: a check, done item 1.', 'Proof: test_alpha, done item 1.'));
  const route2 = () => { try { readCard(s2.me, s2.env, 'change.write'); return AC.route({action: 'change.write', routeName: 'plan written', cwd: w2.c.wt, env: s2.env, me: s2.me, find: none}); } catch (e) { return {error: e.message}; } };
  // D16 item 3: refused lines-unresolved with no resolution, with one line resolved, and with a rejection giving no reason
  const ledger0 = readFileSync(L, 'utf8');
  r = route2();
  expect(p, /^lines-unresolved \(retry-safe\): the start pasted 2 routed lines, and no entry drafted in the change ledger resolves review 1 line 1, review 1 line 2\./.test(r.error ?? '') && records(w2.c) === before, `B2 change.write case 2: no resolution: ${r.error ?? r.output?.slice(0, 300)}`);
  resolving(L, 4, 'change.write', [['review 1 line 1', 'applied: the task names test_alpha'], ['review 1 line 2', 'rejected.']]); r = route2();
  expect(p, /^lines-unresolved .* resolves review 1 line 2\./.test(r.error ?? '') && records(w2.c) === before, `B2 change.write case 2: a rejection with no reason: ${r.error ?? r.output?.slice(0, 300)}`);
  for (const how of ['rejected: the design already says it once', 'overtaken: the revised task no longer repeats it']) {
    writeFileSync(L, ledger0); resolving(L, 4, 'change.write', [['review 1 line 1', 'applied: the task names test_alpha'], ['review 1 line 2', how]]);
    const lu = CSm.linesUnresolved({wt: w2.c.wt, name: 'alpha', pasted: ['routed line: review 1 line 1 · a', 'routed line: review 1 line 2 · b']});
    expect(p, lu === null, `B2 change.write case 2: ${how.split(':')[0]} is not admitted: ${lu}`);
  }
  r = route2();
  ch = changed(before, records(w2.c));
  expect(p, !r.error && JSON.stringify(ch.sort()) === JSON.stringify(['openspec/changes/alpha/ledger.md', 'openspec/changes/alpha/tasks.md']), `B2 change.write case 2: the route changed ${r.error ?? ch.join(', ')}`);

  // B2 change.write case 3: a proposal newer than the tasks; the start names it, and the route revises only the plan
  x = planned('w3'); st(x.c, x.s, 'change.write', 'alpha', x.c.wt); r = writeRoute(x);
  appendFileSync(join(x.c.F, 'proposal.md'), 'The text format too.\n'); G(x.c.wt, ['commit', '-qam', 'meaning revised\n\nOsgk-From: change.propose\nOsgk-Route: meaning written\nOsgk-Target: change/alpha\n']);
  x.c.os.set({apply: {alpha: {changeName: 'alpha', progress: {total: 3, complete: 0, remaining: 3}, tasks: []}}});
  const s3 = sessionFor(x.c, 'w3b', {mode: 'GOVERNED', target: 'change alpha', action: 'change.propose'});
  r = st(x.c, s3, 'change.write', 'alpha', x.c.wt);
  const t3 = r.openItems?.text ?? '';
  expect(p, !r.error && /\ndiffs \(1\):\n- proposal\.md is newer than the tasks: changed at [0-9a-f]{9}, tasks\.md last at [0-9a-f]{9}/.test(t3), `B2 change.write case 3: the newer proposal is not named: ${r.error ?? t3}`);
  before = records(x.c);
  appendFileSync(join(x.c.F, 'tasks.md'), '- [ ] 1.3 Text. Proof: test_text, done item 1. Depends on: 1.1.\n');
  r = (() => { try { readCard(s3.me, s3.env, 'change.write'); return AC.route({action: 'change.write', routeName: 'plan written', cwd: x.c.wt, env: s3.env, me: s3.me, find: none}); } catch (e) { return {error: e.message}; } })();
  ch = changed(before, records(x.c));
  expect(p, !r.error && JSON.stringify(ch) === JSON.stringify(['openspec/changes/alpha/tasks.md']), `B2 change.write case 3: the route changed ${r.error ?? ch.join(', ')}`);

  // the change.propose cases: idea one with its sequencing decision, and its became disposition by change.propose at a real base
  const SEQ = 'entry: 1\nkind: sequencing decision\nrecord: idea-ledger\nidea: one\naction: idea.propose-sequence\nroute: single change\ndate: 2026-11-20\nsession: s\nsource: s\npurpose: p\nauthority: approved\nbase: abc1234\nsummary: single change\ndecision: single change\nof: idea › intent v1\n';
  const after = (n, e) => e.replace(/^entry: 1\n/, `entry: ${n}\n`);
  const proposed = n => {
    const c = scratchChange(join(TMP, `g28-${n}`), {design}), tip = G(c.repo, ['rev-parse', 'ideas']).trim();
    commitOn(c.repo, 'ideas', {'ideas/one/ledger.md': SEQ + '\n---\n\n' + after(2, BECAME('alpha').replace('base: abc1234', `base: ${tip}`))}, 'the became disposition at a real base');
    return c;
  };
  const propose = (c, n, label = {mode: 'GOVERNED', target: 'idea one', action: 'idea.intent'}) => { const s = sessionFor(c, n, label); return {s, r: st(c, s, 'change.propose', 'one', c.repo)}; };
  // B2 change.propose case 1: a first run (no record of change.propose) pastes nothing
  let c = scratchChange(join(TMP, 'g28-p1'), {design});
  commitOn(c.repo, 'ideas', {'ideas/one/ledger.md': SEQ}, 'no disposition yet');
  before = records(c); let q = propose(c, 'p1');
  expect(p, !q.r.error && /^first run: no open items/.test(q.r.openItems?.text ?? ''), `B2 change.propose case 1: the paste: ${q.r.error ?? q.r.openItems?.text}`);
  expect(p, records(c) === before, 'B2 change.propose case 1: the start changed a record');
  // B2 change.propose case 2: a staged fidelity correction of the proposal, in the change ledger (D11), routed to
  // change.propose; the idea's start pastes it through the lineage, and nothing else
  c = proposed('p2');
  const L2 = join(c.F, 'ledger.md');
  writeFileSync(L2, readFileSync(L2, 'utf8').trimEnd() + '\n\n---\n\n' + staged('change-ledger', 'alpha', 2, 'revise meaning', 'meaning', [['the proposal misnames the format', 'fidelity', 'change.propose']]).replace('date: 2026-11-22', 'date: 2026-11-23'));
  G(c.wt, ['commit', '-qam', 'staged by the C4 test driver']);
  before = records(c); q = propose(c, 'p2');
  const t4 = q.r.openItems?.text ?? '';
  expect(p, !q.r.error && /^re-entry: /.test(t4) && /\nlines \(1\):\n- routed line: review 1 line 1 · the proposal misnames the format \(fidelity; meaning; change\.propose\) from change alpha's change-ledger entry 2/.test(t4), `B2 change.propose case 2: the paste: ${q.r.error ?? t4}`);
  expect(p, records(c) === before, 'B2 change.propose case 2: the start changed a record');
  // D16 item 3 at meaning written: refused until the drafted entry resolves the pasted line, then admitted past the check
  const mwRoute = s => { try { readCard(s.me, s.env, 'change.propose'); return AC.route({action: 'change.propose', routeName: 'meaning written', cwd: c.repo, env: s.env, me: s.me, find: none, change: 'alpha', decided: {'single-change-or-sequence': 'single change'}}); } catch (e) { return {error: e.message}; } };
  G(c.wt, ['clean', '-qfd']);   // the scratch change's uncommitted plan is not this route's
  appendFileSync(join(c.F, 'proposal.md'), 'The format is named right.\n');
  r = mwRoute(q.s);
  expect(p, /^lines-unresolved \(retry-safe\): the start pasted 1 routed line, and no entry drafted in the change ledger resolves review 1 line 1\./.test(r.error ?? '') && records(c) === before, `B2 change.propose case 2: meaning written, no resolution: ${r.error ?? r.output?.slice(0, 300)}`);
  const tipBefore = G(c.wt, ['rev-parse', 'HEAD']).trim();
  resolving(L2, 3, 'change.propose', [['review 1 line 1', 'applied: the proposal names the format']]); r = mwRoute(q.s);
  expect(p, !/^lines-unresolved/.test(r.error ?? ''), `B2 change.propose case 2: meaning written, resolved, still refused: ${r.error}`);
  G(c.wt, ['reset', '-q', '--hard', tipBefore]);   // the route may now commit (a later approval commit is accepted); the next case starts from the state before it
  G(c.wt, ['checkout', '-q', '--', '.']); G(c.wt, ['clean', '-qfd']); before = records(c);
  // the same start from the change's worktree, as run (c) of the live proof makes it: admitted there, the same paste (C4 task 9.1:
  // the rehearsal's start there was refused wrong-checkout); from another change's branch it is still refused
  const s2w = sessionFor(c, 'p2w', {mode: 'GOVERNED', target: 'idea one', action: 'idea.intent'}), qw = st(c, s2w, 'change.propose', 'one', c.wt);
  expect(p, !qw.error && (qw.openItems?.text ?? '') === t4, `B2 change.propose case 2 from the change's worktree: ${qw.error ?? qw.openItems?.text}`);
  expect(p, records(c) === before, 'B2 change.propose case 2 from the change\'s worktree: the start changed a record');
  // B2 change.propose case 3: a research report committed after the approval; the start names it as newer. From a session
  // labelled for the change: the lineage admits it (D1)
  c = proposed('p3');
  commitOn(c.repo, 'ideas', {'ideas/one/research.md': 'entry: 1\nkind: report\nrecord: research\nidea: one\naction: research.execute\nroute: return\ndate: 2026-11-22\nsession: driver\nsource: staged by the C4 test driver\npurpose: p\nauthority: none needed\nbase: abc1234\nsummary: one design detail changes\nbasis: s\noutcome: answered\n\nbody\n'}, 'a newer research report');
  before = records(c); q = propose(c, 'p3', {mode: 'GOVERNED', target: 'change alpha', action: 'change.write'});
  const t5 = q.r.openItems?.text ?? '';
  expect(p, !q.r.error && /\n- research\.md report 1: added since [0-9a-f]{9}\n/.test(t5) && !t4.includes('research.md'), `B2 change.propose case 3: the newer report is not named: ${q.r.error ?? t5}`);
  expect(p, records(c) === before, 'B2 change.propose case 3: the start changed a record');
  // D16 item 4: meaning written changing tasks.md, or a file under specs/, is refused plan-edited, nothing committed
  for (const [what, edit] of [['tasks.md', () => appendFileSync(join(c.F, 'tasks.md'), '- [ ] 1.3 More.\n')], ['specs/', () => { mkdirSync(join(c.F, 'specs/alpha'), {recursive: true}); writeFileSync(join(c.F, 'specs/alpha/spec.md'), '## ADDED Requirements\n'); }]]) {
    G(c.wt, ['checkout', '-q', '--', '.']); G(c.wt, ['clean', '-qfd']); edit();
    const rp = (() => { try { readCard(q.s.me, q.s.env, 'change.propose'); return AC.route({action: 'change.propose', routeName: 'meaning written', cwd: c.repo, env: q.s.env, me: q.s.me, find: none, change: 'alpha', decided: {'single-change-or-sequence': 'single change'}}); } catch (e) { return {error: e.message}; } })();
    expect(p, /^plan-edited \(stop\): this route would commit openspec\/changes\/alpha\/(tasks\.md|specs\/alpha\/spec\.md); meaning written commits only/.test(rp.error ?? '') && records(c) === before, `B2 change.propose case 3: ${what} not refused plan-edited: ${rp.error ?? rp.output?.slice(0, 300)}`);
  }
  return p;
});

// Group 18: the owner's direction (R2a D3; Automated Evidence 5), with no model.
await group(29, 'the owner\'s direction: required from no label, written to the label and the first route commit only, verified for a route or follow-up at the first labelled start', async () => {
  const inProcOf = (left => () => left-- <= 0)(1);   // D7: the first record.mjs write of the group stays a process, the rest run in this process
  const p = [];
  const repo = scratchRepo(join(TMP, 'g29-repo'));
  const mk = (ref, states = []) => {
    const file = fixtureSession(join(TMP, `g29-s-${ref}`), {cwd: repo, reference: ref, id: ref, states});
    const env = {PI_SESSION_ID: ref, PI_SESSION_FILE: file, TMPDIR: join(TMP, 'g29-tmp')};
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    return {env, me: A.caller(env), ref};
  };
  const none = () => ({planner: null, sessions: []});
  const tryIt = f => { try { return f(); } catch (e) { return {error: e.message}; } };
  const req = x => A.pendingRequests(x.ref, x.env).at(-1)?.state;
  const applied = (ref, state) => mk(ref, [state]);
  // 1. a start from no label: refused without --owner, writing nothing; with it, the label and the state hold the words
  let a = mk('g29-a');
  let r = tryIt(() => AC.start({action: 'idea.intent', slug: 'one', cwd: repo, env: a.env, me: a.me, find: none}));
  expect(p, /^needs-direction \(owner-action\)/.test(r.error ?? '') && /--owner/.test(r.error) && !req(a), `no --owner: ${r.error ?? 'started'} | ${JSON.stringify(req(a))}`);
  r = tryIt(() => AC.start({action: 'idea.intent', slug: 'one', owner: 'take idea one now', cwd: repo, env: a.env, me: a.me, find: none}));
  expect(p, !r.error && req(a)?.label?.direction === 'take idea one now' && req(a).pendingDirection === 'take idea one now', `with --owner: ${r.error ?? JSON.stringify(req(a))}`);
  // 2. the first route commit carries Osgk-Direction, a later one does not, and the label keeps the words
  const st = req(a), s = applied('g29-b', st), f = x => join(repo, 'ideas/one', x);
  readCard(s.me, s.env, 'idea.intent');
  nodeRun('bin/record.mjs', ['write', '--file', f('idea.md'), '--record', 'idea', '--kind', 'intent', '--summary', 'the intent', '--source', 's', '--purpose', 'p', '--authority', 'the owner approved', '--json'], {env: s.env, cwd: repo, inProc: inProcOf()});
  r = tryIt(() => AC.route({action: 'idea.intent', routeName: 'pursue now', cwd: repo, env: s.env, me: s.me, find: none}));
  const msg = c => G(repo, ['log', '-1', '--format=%B', c]), firstRoute = r.commit;
  expect(p, !r.error && r.commit && msg(r.commit).includes('Osgk-Session: planner g29-b\nOsgk-Direction: take idea one now\n'), `the first route commit: ${r.error ?? r.output}`);
  const after = req(s);
  expect(p, after && after.pendingDirection === undefined && after.label?.direction === 'take idea one now' && after.label.action === 'idea.research', `after the first commit: ${JSON.stringify(after)}`);
  const s2 = applied('g29-b2', after); readCard(s2.me, s2.env, 'idea.research');
  nodeRun('bin/record.mjs', ['write', '--file', f('research.md'), '--record', 'research', '--kind', 'plan', '--summary', 'the plan', '--source', 's', '--purpose', 'p', '--authority', 'the owner approved', '--json'], {env: s2.env, cwd: repo, inProc: inProcOf()});
  const r2 = tryIt(() => AC.route({action: 'idea.research', routeName: 'research complete', cwd: repo, env: s2.env, me: s2.me, find: none}));
  expect(p, !r2.error && r2.commit && !/Osgk-Direction/.test(msg(r2.commit)), `a later route commit: ${r2.error ?? msg(r2.commit)}`);
  // 3. a session labelled for the target needs no --owner and is not re-checked
  r = tryIt(() => AC.start({action: 'idea.research', slug: 'one', cwd: repo, env: s2.env, me: s2.me, find: none}));
  expect(p, !r.error && req(s2)?.label?.direction === 'take idea one now', `labelled start without --owner: ${r.error ?? JSON.stringify(req(s2))}`);
  // 4. a route-started session: its direction names the route commit; admission accepts it once, a forged one is refused
  const routeCommit = r2.commit;
  const lab = (action, direction, target = 'idea one') => ({mode: 'GOVERNED', target, action, direction});
  const started = (ref, action, direction, target) => applied(ref, {label: lab(action, direction, target), profile: 'planner', startedBy: 'x', pendingDirection: direction, directionToCheck: true});
  let t = started('g29-ok', 'idea.propose-sequence', `route ${routeCommit}`);
  r = tryIt(() => AC.start({action: 'idea.propose-sequence', slug: 'one', cwd: repo, env: t.env, me: t.me, find: none}));
  expect(p, !r.error && req(t)?.label?.direction === `route ${routeCommit}` && req(t).directionToCheck === undefined, `route-started session accepted: ${r.error ?? JSON.stringify(req(t))}`);
  for (const [what, dir, action] of [['a commit that routes to another action', `route ${firstRoute}`, 'idea.propose-sequence'], ['a commit that is not a route', `route ${G(repo, ['rev-parse', 'main']).trim()}`, 'idea.propose-sequence'], ['an unknown commit', 'route 1234567', 'idea.propose-sequence'], ['a non-hash', 'route nowhere', 'idea.propose-sequence']]) {
    t = started(`g29-bad-${what.length}`, action, dir);
    r = tryIt(() => AC.start({action, slug: 'one', cwd: repo, env: t.env, me: t.me, find: none}));
    expect(p, /^direction-unverified \(stop\)/.test(r.error ?? '') && !req(t), `${what}: ${r.error ?? 'started'}`);
  }
  // 5. a follow-up direction: committed and confirmed passes; unconfirmed, for another target or missing is refused
  const fu = (id, status, forT = 'idea one') => `entry: ${id}\nkind: follow-up\nrecord: follow-ups\nidea: one\naction: idea.intent\nroute: pending\ndate: 2026-11-10\nsession: s\nsource: s\npurpose: p\nauthority: the owner said so\nbase: abc1234\nsummary: ${id}\nfor: ${forT}\nstatus: ${status}\nnote: \n\n## Primary target\nx\n`;
  commitOn(repo, 'ideas', {'follow-ups/2026-11-10-open.md': fu('2026-11-10-open', 'open'), 'follow-ups/2026-11-10-unc.md': fu('2026-11-10-unc', 'unconfirmed'), 'follow-ups/2026-11-10-other.md': fu('2026-11-10-other', 'open', 'idea two')}, 'follow-ups');
  for (const [id, ok] of [['2026-11-10-open', true], ['2026-11-10-unc', false], ['2026-11-10-other', false], ['2026-11-10-none', false]]) {
    t = started(`g29-fu-${id.slice(11)}`, 'idea.propose-sequence', `follow-up ${id}`);
    r = tryIt(() => AC.start({action: 'idea.propose-sequence', slug: 'one', cwd: repo, env: t.env, me: t.me, find: none}));
    expect(p, ok ? !r.error : /^direction-unverified \(stop\)/.test(r.error ?? ''), `follow-up ${id}: ${r.error ?? 'started'}`);
  }
  // 5b. a "new idea:" follow-up supports only the idea this start's --slug creates, not one that already has records (RF5)
  commitOn(repo, 'ideas', {'follow-ups/2026-11-10-new.md': fu('2026-11-10-new', 'open', 'new idea: a fresh thing')}, 'new-idea follow-up');
  t = started('g29-fu-new-ok', 'idea.intent', 'follow-up 2026-11-10-new', 'idea brand-new');
  r = tryIt(() => AC.start({action: 'idea.intent', slug: 'brand-new', cwd: repo, env: t.env, me: t.me, find: none}));
  expect(p, !r.error, `a new-idea follow-up for a fresh slug: ${r.error ?? 'started'}`);
  t = started('g29-fu-new-bad', 'idea.propose-sequence', 'follow-up 2026-11-10-new');
  r = tryIt(() => AC.start({action: 'idea.propose-sequence', slug: 'one', cwd: repo, env: t.env, me: t.me, find: none}));
  expect(p, /^direction-unverified \(stop\).*already exists/.test(r.error ?? ''), `a new-idea follow-up for an existing idea: ${r.error ?? 'started'}`);
  // 6. --owner: one line, no control characters, no Osgk- prefix
  for (const w of ['two\nlines', 'bell\u0007', 'Osgk-Writes: x', '']) {
    const x = mk(`g29-w-${w.length}`);
    r = tryIt(() => AC.main(['idea.intent', 'one', '--owner', w], x.env));
    expect(p, /^bad-option \(retry-safe\): --owner /.test(r.error ?? '') && !req(x), `--owner ${JSON.stringify(w)}: ${r.error ?? 'accepted'}`);
  }
  return p;
});

// Group 30: the owner's direction across the idea-to-change lineage (C4 Change Review round 3, CR3-1; the merge of R2a D3 with
// C4 D1). A label for any target of the lineage keeps its direction at a start of the other target's action, and the R2a D3
// check of a route-started direction still applies; a label for an unrelated target yields no direction and writes nothing.
await group(30, 'the direction across the lineage: kept from a change label at an idea start, carried to the change label at a change start, none from an unrelated target', async () => {
  const p = [], none = () => ({planner: null, sessions: []}), design = `# Design\n\n## Execution direction\n\nnone\n\n## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`;
  const SEQ = 'entry: 1\nkind: sequencing decision\nrecord: idea-ledger\nidea: one\naction: idea.propose-sequence\nroute: single change\ndate: 2026-11-20\nsession: s\nsource: s\npurpose: p\nauthority: approved\nbase: abc1234\nsummary: single change\ndecision: single change\nof: idea › intent v1\n';
  const c = scratchChange(join(TMP, 'g30'), {design}), tip = G(c.repo, ['rev-parse', 'ideas']).trim();
  commitOn(c.repo, 'ideas', {'ideas/one/ledger.md': SEQ + '\n---\n\n' + BECAME('alpha').replace(/^entry: 1\n/, 'entry: 2\n').replace('base: abc1234', `base: ${tip}`)}, 'the became disposition at a real base');
  const mk = (n, state) => {
    const ref = `sess-30-${n}`, file = fixtureSession(join(TMP, `g30-s-${n}`), {cwd: c.wt, reference: ref, id: ref, states: [state]});
    const env = {OSGK_OPENSPEC_CLI: c.os.bin, PI_SESSION_ID: ref, PI_SESSION_FILE: file, TMPDIR: join(TMP, 'g30-tmp')};
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    return {env, me: A.caller(env), ref};
  };
  const req = x => A.pendingRequests(x.ref, x.env).at(-1)?.state;
  const st = (x, action, slug, cwd) => { try { return AC.start({action, slug, cwd, env: x.env, me: x.me, find: none}); } catch (e) { return {error: e.message}; } };
  const lab = (target, action, direction) => ({mode: 'GOVERNED', target, action, ...(direction ? {direction} : {})});
  // (a) edit 1: a session labelled for change alpha, with a direction, starts change.propose for idea one: the idea label keeps it
  let x = mk('a', {label: lab('change alpha', 'change.write', 'the owner: write alpha'), profile: 'planner'});
  let r = st(x, 'change.propose', 'one', c.repo);
  expect(p, !r.error && req(x)?.label?.target === 'idea one' && req(x).label.direction === 'the owner: write alpha', `a change label's direction at an idea start: ${r.error ?? JSON.stringify(req(x))}`);
  // (a) the R2a D3 check still applies across the lineage: a route-started direction naming no route commit is refused
  x = mk('a-forged', {label: lab('change alpha', 'change.write', 'route 1234567'), profile: 'planner', startedBy: 'x', pendingDirection: 'route 1234567', directionToCheck: true});
  r = st(x, 'change.propose', 'one', c.repo);
  expect(p, /^direction-unverified \(stop\)/.test(r.error ?? '') && !req(x), `a forged direction across the lineage: ${r.error ?? JSON.stringify(req(x))}`);
  // (b) edit 2: a session labelled for idea one, with a direction, starts change.write for change alpha: the change label carries it
  x = mk('b', {label: lab('idea one', 'change.propose', 'the owner: take idea one'), profile: 'planner'});
  r = st(x, 'change.write', 'alpha', c.wt);
  expect(p, !r.error && req(x)?.label?.target === 'change alpha' && req(x).label.direction === 'the owner: take idea one', `an idea label's direction at a change start: ${r.error ?? JSON.stringify(req(x))}`);
  // (c) a label with a direction for an unrelated target: refused label-elsewhere at either start, no direction written
  for (const [what, action, slug, cwd] of [['an idea start', 'change.propose', 'one', c.repo], ['a change start', 'change.write', 'alpha', c.wt]]) {
    x = mk(`c-${action}`, {label: lab('idea two', 'idea.intent', 'the owner: idea two only'), profile: 'planner'});
    r = st(x, action, slug, cwd);
    expect(p, /^label-elsewhere \(owner-action\)/.test(r.error ?? '') && !req(x), `an unrelated target's direction at ${what}: ${r.error ?? JSON.stringify(req(x))}`);
  }
  return p;
});

// Group 31 (K2 D10, 3.7r2 amendments 5 and 6; task 3.7): under Paseo, an unlabelled session's planner action hands off to a planner
// session in the target's own workspace. The harness is a stub (workspace and project lists, an agent record); the launch is a
// recorded stand-in for `session start`, whose own refusals are proved by check-session.
await group(31, 'the hand-off: launched from the project\'s workspace, in place in the target\'s, never for a labelled or Pi session; workspace-unknown, planner-session-open, inadmissible, each refusal, uncertain then retry, change actions from both checkouts', async () => {
  const p = [], c = scratchChange(join(TMP, 'g31'), {design: `# Design\n\n## Execution direction\n\nnone\n\n## Owner answers\n\nnone\n\n## Self-check\n${SELF_CHECK}\n`}), root = join(TMP, 'g31-h');
  mkdirSync(root, {recursive: true});
  const F = join(root, 'data.json'), bin = join(root, 'paseo');
  writeFileSync(bin, `${SHEBANG}\nconst fs=require('fs'),a=process.argv.slice(2),d=JSON.parse(fs.readFileSync(${JSON.stringify(F)},'utf8'));let o='';\n`
    + `if(a[0]==='workspace'&&a[1]==='ls'){if(d.noList)process.exit(1);o=JSON.stringify(d.ws)}else if(a[0]==='project'&&a[1]==='ls')o=JSON.stringify([{projectId:'p1',name:'prj',path:${JSON.stringify(c.repo)}}]);`
    + `else if(a[0]==='workspace'&&a[1]==='rename'){d.ws.find(w=>w.workspaceId===a[2]).name=a[3];fs.writeFileSync(${JSON.stringify(F)},JSON.stringify(d))}`
    + `else if(a[0]==='ls')o='[]';\nif(o)console.log(o);\n`);
  chmodSync(bin, 0o755);
  const world = (ws, {noList = false} = {}) => writeFileSync(F, JSON.stringify({ws, noList}));
  const record = (ref, rec) => { const d = join(root, 'home', 'agents', 'x'); mkdirSync(d, {recursive: true}); const f = join(d, `${ref}.json`); if (rec === null) rmSync(f, {force: true}); else writeFileSync(f, JSON.stringify({id: ref, archivedAt: null, ...rec})); };
  const OWN = {workspaceId: 'w-own', project: 'prj', name: 'repo', cwd: c.repo};
  let n = 0;
  const mk = ({states = [], paseo = true, ws = 'w-own'} = {}) => {
    const ref = `g31-${++n}`, file = fixtureSession(join(TMP, `g31-s-${ref}`), {cwd: c.repo, reference: ref, id: ref, states});
    const env = {OSGK_OPENSPEC_CLI: c.os.bin, PI_SESSION_ID: ref, PI_SESSION_FILE: file, TMPDIR: join(TMP, 'g31-tmp'), OSGK_PASEO_CLI: bin, OSGK_PASEO_TIMEOUT_MS: '20000', PASEO_HOME: join(root, 'home'), ...(paseo ? {PASEO_AGENT_ID: ref} : {})};
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    if (ws) record(ref, {workspaceId: ws, cwd: c.repo});
    return {env, me: A.caller(env), ref};
  };
  const msg = join(root, 'owner-message.md'); writeFileSync(msg, 'Start idea two: take the intent, please.\n');
  const calls = [], result = {r: null};
  const launch = {startRun: (argv, o) => { calls.push({argv, ownerDirection: o.ownerDirection, task: readFileSync(argv[argv.indexOf('--task-file') + 1], 'utf8')}); return {r: result.r ?? {result: 'started', reference: 'planner-new', name: 'planner · idea.intent · idea one', workspace: 'w-new', pair: 'm low'}}; }};
  const none = () => ({planner: null, sessions: []});
  const req = x => A.pendingRequests(x.ref, x.env).at(-1)?.state;
  const st = (x, o) => { try { return AC.start({action: 'idea.intent', slug: 'two', cwd: c.repo, env: x.env, me: x.me, find: none, launch, owner: 'take idea two', ownerMessageFile: msg, ...o}); } catch (e) { return {error: e.message}; } };
  // 1. from the project's own workspace: the planner is launched with the owner's words; the caller stores nothing and prints one line
  world([OWN, {workspaceId: 'w-i', project: 'prj', name: 'idea two', cwd: c.repo}]);
  let x = mk(), r = st(x);
  const c0 = calls.at(-1), arg = k => c0?.argv[c0.argv.indexOf(k) + 1];
  expect(p, !r.error && calls.length === 1 && arg('--profile') === 'planner' && arg('--target') === 'idea two' && arg('--action') === 'idea.intent' && arg('--task-by') === 'owner'
    && arg('--covered-by') === 'idea.intent entered for idea two' && c0.task === 'Start idea two: take the intent, please.\n' && c0.ownerDirection === 'take idea two', `case 1, the launch: ${r.error ?? JSON.stringify(c0)}`);
  expect(p, !req(x) && /^handed on: idea\.intent for idea two continues in planner session planner-new .*workspace idea two \(w-new\).*Your turn ends/.test(r.output ?? '') && !/label replaced/.test(r.output ?? ''), `case 1, nothing stored, one line: ${JSON.stringify(req(x))} ${r.output}`);
  // amendment 5: the message file is required for a hand-off
  x = mk(); r = st(x, {ownerMessageFile: null});
  expect(p, /^missing-option \(retry-safe\): .*--owner-message-file/.test(r.error ?? '') && !req(x) && calls.length === 1, `no message file: ${r.error ?? 'handed on'}`);
  // 2. in the target's workspace, or its lineage's (the change worktree's), the session becomes the planner in place
  x = mk({ws: 'w-i'}); r = st(x);
  expect(p, !r.error && calls.length === 1 && req(x)?.label?.target === 'idea two', `case 2, in idea two's workspace: ${r.error ?? JSON.stringify(req(x))}`);
  world([OWN, {workspaceId: 'w-cw', project: 'prj', name: 'change alpha · worktree', cwd: c.wt}]);
  x = mk({ws: 'w-cw'}); r = (() => { try { return AC.start({action: 'change.write', slug: 'alpha', cwd: c.wt, env: x.env, me: x.me, find: none, launch, ownerMessageFile: msg}); } catch (e) { return {error: e.message}; } })();
  expect(p, !r.error && calls.length === 1 && req(x)?.label?.target === 'change alpha', `case 2, in the change's worktree workspace: ${r.error ?? JSON.stringify(req(x))}`);
  // a workspace of the right title on another project is not the target's own
  world([OWN, {workspaceId: 'w-x', project: 'other', name: 'idea two', cwd: c.repo}]);
  x = mk({ws: 'w-x'}); r = st(x);
  expect(p, !r.error && calls.length === 2 && !req(x), `another project's idea two hands off: ${r.error ?? JSON.stringify(req(x))}`);
  world([OWN]);
  // 3. a labelled planner never hands off
  x = mk({states: [{label: {mode: 'GOVERNED', target: 'idea two', action: 'idea.intent', direction: 'take idea two'}, profile: 'planner'}]}); r = st(x);
  expect(p, !r.error && calls.length === 2 && req(x)?.label?.target === 'idea two', `case 3, a labelled planner: ${r.error ?? JSON.stringify(req(x))}`);
  // 4. an unreadable or missing agent record or workspaceId, or an unreadable list: workspace-unknown, nothing written
  for (const [what, set] of [['no agent record', y => record(y.ref, null)], ['no workspaceId', y => record(y.ref, {cwd: c.repo})], ['unreadable record', y => writeFileSync(join(root, 'home', 'agents', 'x', `${y.ref}.json`), '{not json')], ['unreadable list', () => world([OWN], {noList: true})]]) {
    x = mk(); set(x); r = st(x);
    expect(p, /^workspace-unknown \(owner-action\): /.test(r.error ?? '') && /Nothing was written/.test(r.error) && /Fix: /.test(r.error) && /session-label set/.test(r.error) && !req(x) && calls.length === 2, `case 4, ${what}: ${r.error ?? 'started'}`);
    world([OWN]);
  }
  // 5. an open planner: planner-session-open, nothing launched
  x = mk(); r = st(x, {find: () => ({planner: 'planner-old', sessions: []})});
  expect(p, /^planner-session-open/.test(r.error ?? '') && r.error.includes('planner-old') && calls.length === 2 && !req(x), `case 5: ${r.error ?? 'handed on'}`);
  // 6. an inadmissible action launches nothing
  x = mk(); r = st(x, {action: 'idea.propose-sequence', slug: 'zz-none'});
  expect(p, r.error && !/^handed on/.test(r.error) && calls.length === 2 && !req(x), `case 6: ${r.error ?? 'handed on'}`);
  // 7 (and amendment 6). each launch refusal is printed with its cause and fix, tells the owner to retry, prints no packet, writes nothing
  for (const code of ['host-memory', 'pair-unavailable', 'no-profile', 'place-not-registered', 'place-missing', 'launch-not-approved', 'overlap']) {
    result.r = {result: 'refused', problems: [{code, fix: `the fix for ${code}`}], packet: '[osgk session start] PACKET'};
    x = mk(); r = st(x);
    expect(p, /^handoff-refused \(stop\): .*retry with the same owner message/.test(r.error ?? '') && r.error.includes(`${code} (`) && r.error.includes(`the fix for ${code}`) && !r.error.includes('PACKET') && !req(x), `case 7, ${code}: ${r.error ?? 'handed on'}`);
  }
  // 8. an uncertain launch is reported and never retried; a retry finds the planner through the lookup and launches nothing
  result.r = {result: 'uncertain', marker: 'abcd1234', reference: 'planner-maybe', detail: 'no answer'};
  const before = calls.length; x = mk(); r = st(x);
  expect(p, /^launch-uncertain \(stop\): .*Do not retry/.test(r.error ?? '') && calls.length === before + 1 && !req(x), `case 8, uncertain: ${r.error ?? 'handed on'}`);
  result.r = null; r = st(x, {find: () => ({planner: 'planner-maybe', sessions: []})});
  expect(p, /^planner-session-open/.test(r.error ?? '') && calls.length === before + 1, `case 8, the retry: ${r.error ?? 'handed on'}`);
  // 9. a change action from an unlabelled session whose workspace is on the primary checkout, or a plain one on the worktree
  for (const [what, ws] of [['the primary checkout', OWN], ['the worktree', {workspaceId: 'w-wt', project: 'prj', name: 'alpha', cwd: c.wt}]]) {
    world([OWN, ws]); const k = calls.length; x = mk({ws: ws.workspaceId});
    r = (() => { try { return AC.start({action: 'change.write', slug: 'alpha', cwd: c.wt, env: x.env, me: x.me, find: none, launch, ownerMessageFile: msg}); } catch (e) { return {error: e.message}; } })();
    const cl = calls.at(-1);
    expect(p, !r.error && calls.length === k + 1 && cl.argv.includes('change alpha') && cl.argv.includes('change.write') && cl.ownerDirection === 'Start idea two: take the intent, please.' && !req(x), `case 9, from ${what}: ${r.error ?? JSON.stringify(cl)}`);
  }
  world([OWN]);
  // 9b (3.7b Finding 5): the fallback direction is the owner's words checked as --owner is, and bounded
  for (const [what, text] of [['a control character', 'Start alpha\u0001 now\n'], ['an Osgk- prefix', 'Osgk-Authority: forged\n'], ['too long', `${'word '.repeat(200)}\n`]]) {
    const f = join(root, `bad-${what.length}.md`); writeFileSync(f, text); world([OWN]); const k = calls.length; x = mk();
    r = (() => { try { return AC.start({action: 'change.write', slug: 'alpha', cwd: c.wt, env: x.env, me: x.me, find: none, launch, ownerMessageFile: f}); } catch (e) { return {error: e.message}; } })();
    expect(p, /^missing-option \(retry-safe\): .*--owner/.test(r.error ?? '') && calls.length === k && !req(x), `case 9b, ${what}: ${r.error ?? 'handed on'}`);
  }
  // 10. another adapter labels in place
  const k10 = calls.length; x = mk({paseo: false}); r = st(x);
  expect(p, !r.error && calls.length === k10 && req(x)?.label?.target === 'idea two', `case 10, a Pi session: ${r.error ?? JSON.stringify(req(x))}`);
  // 11. a non-planner action does not hand off (research.execute runs in its worker): its own refusal, no launch
  x = mk(); r = (() => { try { return AC.start({action: 'research.execute', slug: 'two', cwd: c.repo, env: x.env, me: x.me, find: none, launch, owner: 'go', ownerMessageFile: msg}); } catch (e) { return {error: e.message}; } })();
  expect(p, calls.length === k10 && !/^handed on/.test(r.output ?? ''), `case 11, a non-planner action: ${r.error ?? r.output?.slice(0, 200)}`);
  return p;
});

// Group 32 (change fewer-mechanical-steps, decision 4): worktree create makes the change folder and drafts the origin entry and the became disposition.
const CAT = await imp('bin/lib/records.mjs');
await group(32, 'worktree create --approval: the folder made, the two drafts parse and carry their fields, a second run reuses, without --approval nothing is drafted', async () => {
  const p = [], os = fakeOpenspec(join(TMP, 'g32-os'));
  const setup = n => {
    const repo = scratchRepo(join(TMP, `g32-repo-${n}`)), ref = `sess-32-${n}`;
    writeFileSync(join(repo, '.git/info/exclude'), '/ideas/\n/follow-ups/\n');
    const rec = args => nodeRun('bin/record.mjs', ['write', ...args, '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {inProc: true, cwd: repo});
    rec(['--file', join(repo, 'ideas/one/idea.md'), '--record', 'idea', '--kind', 'intent', '--idea', 'one', '--action', 'idea.intent', '--route', 'pursue now', '--session', 's', '--base', 'abc1234', '--summary', 'the intent']);
    rec(['--file', join(repo, 'ideas/one/ledger.md'), '--record', 'idea-ledger', '--kind', 'sequencing decision', '--idea', 'one', '--action', 'idea.propose-sequence', '--route', 'single change', '--session', 's', '--base', 'abc1234', '--summary', 'one change', '--decision', 'single change', '--of', 'none']);
    commitOn(repo, 'ideas', {'ideas/one/idea.md': readFileSync(join(repo, 'ideas/one/idea.md'), 'utf8'), 'ideas/one/ledger.md': readFileSync(join(repo, 'ideas/one/ledger.md'), 'utf8')}, 'records');
    const env = {...labelled(join(TMP, `g32-sessions-${n}`), ref, {mode: 'GOVERNED', target: 'idea one', action: 'change.propose'}, repo), OSGK_OPENSPEC_CLI: os.bin};
    return {repo, env};
  };
  const create = (s, ...extra) => nodeRun('bin/osgk.mjs', ['worktree', 'create', 'alpha', '--idea', 'one', ...extra], {cwd: s.repo, env: s.env});
  const entry = (file, kind) => { const t = readFileSync(file, 'utf8'); return CAT.parseRecord(t).entries.find(e => CAT.get(e, 'kind') === kind); };
  let s = setup('a'); const ledger = join(s.repo, '.osgk-worktrees/alpha/openspec/changes/alpha/ledger.md'), ideaLedger = join(s.repo, 'ideas/one/ledger.md');
  let r = create(s, '--item', 'none', '--approval', 'Approve the meaning', '--planning-only', 'plan only, said 2026-11-21', '--spec-impact', 'none');
  expect(p, r.status === 0 && /origin entry: drafted in /.test(r.out) && /became disposition: drafted in /.test(r.out) && existsSync(join(s.repo, '.osgk-worktrees/alpha/openspec/changes/alpha/.openspec.yaml')), `create with --approval: ${r.out} ${r.err}`);
  const o = existsSync(ledger) ? entry(ledger, 'origin') : null, d = entry(ideaLedger, 'disposition');
  expect(p, o && CAT.get(o, 'idea') === 'one' && CAT.get(o, 'item') === 'none' && CAT.get(o, 'authority') === 'Approve the meaning' && /plan only, said 2026-11-21/.test(CAT.get(o, 'planning-only') ?? '') && /^## Idea$/m.test(readFileSync(ledger, 'utf8')) && /^## Roadmap item$/m.test(readFileSync(ledger, 'utf8')), `the origin entry: ${o ? JSON.stringify(o.header) : 'missing'}`);
  expect(p, d && CAT.get(d, 'outcome') === 'became' && CAT.get(d, 'target') === 'change alpha' && CAT.get(d, 'idea') === 'one', `the became disposition: ${d ? JSON.stringify(d.header) : 'missing'}`);
  os.set({anyStatus: true});   // a second run takes the ordinary preflight, the change folder existing
  // a second run reuses: nothing made twice
  const before = [readFileSync(ledger, 'utf8'), readFileSync(ideaLedger, 'utf8'), G(s.repo, ['rev-parse', 'change/alpha']).trim()].join('\n--\n'), calls = readFileSync(os.log, 'utf8').split('\n').filter(l => l.startsWith('new change')).length;
  r = create(s, '--item', 'none', '--approval', 'Approve the meaning', '--planning-only', 'plan only, said 2026-11-21', '--spec-impact', 'none');
  expect(p, r.status === 0 && /origin entry: exists/.test(r.out) && /became disposition: exists/.test(r.out) && [readFileSync(ledger, 'utf8'), readFileSync(ideaLedger, 'utf8'), G(s.repo, ['rev-parse', 'change/alpha']).trim()].join('\n--\n') === before && readFileSync(os.log, 'utf8').split('\n').filter(l => l.startsWith('new change')).length === calls, `a second run reuses: ${r.out} ${r.err}`);
  // without --approval nothing is drafted and the two record-header calls are printed
  s = setup('b'); r = create(s);
  expect(p, r.status === 0 && !existsSync(join(s.repo, '.osgk-worktrees/alpha/openspec/changes/alpha/ledger.md')) && !/kind: disposition/.test(readFileSync(join(s.repo, 'ideas/one/ledger.md'), 'utf8')) && /--kind origin /.test(r.out) && /--kind disposition --outcome became --target "change alpha"/.test(r.out), `without --approval: ${r.out} ${r.err}`);
  // a failing `openspec new change` makes no record and stops
  s = setup('c'); os.set({fail: {new: 'Error: cannot make the change'}}); r = create(s, '--approval', 'Approve');
  expect(p, r.status === 1 && /change-folder-failed \(stop\)/.test(r.out) && !existsSync(join(s.repo, '.osgk-worktrees/alpha/openspec/changes/alpha/ledger.md')), `a failing openspec new change: ${r.out} ${r.err}`);
  os.set({fail: {}});
  return p;
});

// Group 33 (change fewer-mechanical-steps, decision 5): apply-edits on a scratch folder.
await group(33, 'apply-edits: an old text found once is replaced; twice or missing refuses and writes nothing; a second run changes nothing; --check writes nothing; the layouts are read', async () => {
  const p = [], dir = join(TMP, 'g33'); mkdirSync(join(dir, 'openspec/changes/c1/drafts'), {recursive: true}); mkdirSync(join(dir, '.openspec-kit'), {recursive: true});
  const FW = join(dir, '.openspec-kit/framework.md'), RM = join(dir, 'README.md'), DR = join(dir, 'openspec/changes/c1/drafts/framework-edits.md');
  const run = (...a) => nodeRun('bin/apply-edits.mjs', ['c1', ...a], {cwd: dir});
  const fw0 = 'alpha one.\nbeta two.\nrepeat x.\nrepeat x.\nrun the tool.\nline a\n\nline b\n  indented tool\n';
  const rm0 = 'readme old.\n';
  const reset = () => { writeFileSync(FW, fw0); writeFileSync(RM, rm0); };
  const draft = body => writeFileSync(DR, `# Edits\n\n${body}`);
  const snap = () => [readFileSync(FW, 'utf8'), readFileSync(RM, 'utf8')].join('\n--\n');
  // a simple replacement, an (a)/(b) pair, a whole-backtick quote, a `>` empty line, a heading naming README.md
  reset(); draft([
    '## Edit 1 · helper `x`', '', 'Before (line 1):', '', '> alpha one.', '', 'After:', '', '> alpha ONE.', '',
    '## Edit 2 · two forms', '', '(a) Before:', '', '> beta two.', '', 'After:', '', '> beta TWO.', '', '(b) Before:', '', '> `  indented tool`', '', 'After:', '', '> `  indented TOOL`', '',
    '## Edit 3 · empty line', '', 'Before:', '', '> line a', '>', '> line b', '', 'After:', '', '> line a', '>', '> line a2', '>', '> line b', '',
    '## Edit 4 · `README.md`, the file', '', 'Before:', '', '> readme old.', '', 'After:', '', '> readme new.', ''].join('\n'));
  let r = run('--check'), before = snap();
  expect(p, r.status === 0 && /would apply/.test(r.out) && snap() === before && /checked: nothing written/.test(r.out), `--check: ${r.out} ${r.err}`);
  r = run();
  expect(p, r.status === 0 && readFileSync(FW, 'utf8') === 'alpha ONE.\nbeta TWO.\nrepeat x.\nrepeat x.\nrun the tool.\nline a\n\nline a2\n\nline b\n  indented TOOL\n' && readFileSync(RM, 'utf8') === 'readme new.\n', `applied: ${r.out} ${r.err} ${snap()}`);
  // a second run changes nothing and reports every edit already applied
  before = snap(); r = run();
  expect(p, r.status === 0 && snap() === before && (r.out.match(/: already applied in /g) ?? []).length === 5 && /nothing to write/.test(r.out), `second run: ${r.out} ${r.err}`);
  // a pair whose new text contains its old text: applied once, then reported already applied
  reset(); draft('## Edit 1 · contains\n\nBefore:\n\n> run the tool.\n\nAfter:\n\n> run the tool. Then stop.\n');
  r = run(); const once = snap(); const r2 = run();
  expect(p, r.status === 0 && /Then stop\./.test(readFileSync(FW, 'utf8')) && r2.status === 0 && /already applied/.test(r2.out) && snap() === once && (readFileSync(FW, 'utf8').match(/Then stop/g) ?? []).length === 1, `new contains old: ${r.out} ${r2.out} ${r2.err}`);
  // an old text found twice, or not at all, refuses naming each edit and writes no file, even when another edit would pass
  reset(); draft(['## Edit 1 · ok', '', 'Before:', '', '> alpha one.', '', 'After:', '', '> alpha ONE.', '', '## Edit 2 · twice', '', 'Before:', '', '> repeat x.', '', 'After:', '', '> y', '', '## Edit 3 · missing', '', 'Before:', '', '> not there', '', 'After:', '', '> z', '', '## Edit 4 · `README.md`', '', 'Before:', '', '> readme old.', '', 'After:', '', '> readme new.', ''].join('\n'));
  before = snap(); r = run();
  expect(p, r.status === 1 && /^edit-not-applied \(retry-safe\)/m.test(r.err) && /Edit 2 in \.openspec-kit\/framework\.md: the old text occurs 2 times/.test(r.err) && /Edit 3 in \.openspec-kit\/framework\.md: the old text is not in the file/.test(r.err) && snap() === before, `refusal: ${r.out} ${r.err}`);
  // a section with no pair is listed and left alone; --file names the default file
  const alt = join(dir, 'other.md'); writeFileSync(alt, 'only here.\n'); draft('## Edit 1 · note only\n\nnothing to replace.\n\n## Edit 2 · other\n\nBefore:\n\n> only here.\n\nAfter:\n\n> only there.\n');
  before = snap(); r = run('--file', 'other.md');
  expect(p, r.status === 0 && /Edit 1: no pair; left alone/.test(r.out) && readFileSync(alt, 'utf8') === 'only there.\n' && snap() === before, `--file and a section with no pair: ${r.out} ${r.err}`);
  r = nodeRun('bin/apply-edits.mjs', [], {cwd: dir}); expect(p, r.status === 2, `no change name: ${r.status}`);
  // a removal pair (Before marked "removed, with nothing in its place", no After): a whole line goes with its line break; missing refuses; a plain Before with no After still refuses
  reset(); draft('## Edit 1 · remove\n\n(c) Before, one line (removed, with nothing in its place):\n\n> beta two.\n\n## Edit 2 · after\n\nBefore:\n\n> alpha one.\n\nAfter:\n\n> alpha ONE.\n');
  r = run(); expect(p, r.status === 0 && /Edit 1 \(c\): removed in/.test(r.out) && readFileSync(FW, 'utf8') === 'alpha ONE.\nrepeat x.\nrepeat x.\nrun the tool.\nline a\n\nline b\n  indented tool\n', `removal: ${r.out} ${r.err} ${readFileSync(FW, 'utf8')}`);
  reset(); draft('## Edit 1 · remove\n\nBefore (removed, with nothing in its place):\n\n> not there\n\n## Edit 2 · ok\n\nBefore:\n\n> alpha one.\n\nAfter:\n\n> alpha ONE.\n');
  before = snap(); r = run(); expect(p, r.status === 1 && /^edit-not-applied \(retry-safe\)/m.test(r.err) && /Edit 1 in \.openspec-kit\/framework\.md: the old text is not in the file/.test(r.err) && snap() === before, `removal missing: ${r.out} ${r.err}`);
  reset(); draft('## Edit 1 · plain\n\nBefore:\n\n> beta two.\n');
  before = snap(); r = run(); expect(p, r.status === 1 && /no After follows the Before/.test(r.err) && snap() === before, `plain Before without After: ${r.out} ${r.err}`);
  // a quote of several lines that are each one code span is read without the backticks
  reset(); writeFileSync(FW, '  tool a  \n  tool b  \n'); draft('## Edit 1 · two code-span lines\n\nBefore:\n\n> `  tool a  `\n> `  tool b  `\n\nAfter:\n\n> `  tool A  `\n> `  tool B  `\n');
  r = run(); expect(p, r.status === 0 && readFileSync(FW, 'utf8') === '  tool A  \n  tool B  \n', `two code-span lines: ${r.out} ${r.err} ${readFileSync(FW, 'utf8')}`);
  // a later edit rewrites text an earlier edit inserted: the second run reports both already applied and writes nothing
  reset(); draft('## Edit 1 · insert\n\nBefore:\n\n> alpha one.\n\nAfter:\n\n> alpha one.\n> inserted draft words.\n\n## Edit 2 · rewrite the insert\n\nBefore:\n\n> inserted draft words.\n\nAfter:\n\n> inserted final words.\n');
  r = run(); const once2 = snap(); const r3 = run();
  expect(p, r.status === 0 && /inserted final words\./.test(readFileSync(FW, 'utf8')) && !/draft words/.test(readFileSync(FW, 'utf8')) && r3.status === 0 && (r3.out.match(/: already applied in /g) ?? []).length === 2 && snap() === once2, `an edit rewrites an earlier edit's text: ${r.out} ${r3.out} ${r3.err}`);
  return p;
});

rmSync(TMP, {recursive: true, force: true});
console.log(failures ? `${failures} problem${failures > 1 ? 's' : ''}` : '0 problems');
process.exit(failures ? 1 : 0);
