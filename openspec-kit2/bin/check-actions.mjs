// Checks for the action commands (C3b design D13): admission and the label check, the planner-session lookup, the card,
// delivery, the route commit, the follow-up draft line, change.propose's route, the helpers, one whole pass, record-header
// under a label, the test environment and the harness-name scan. Needs no model, no Paseo daemon and no network: Paseo is a
// stub (OSGK_PASEO_CLI), Pi's API a stand-in, and every file is made in a temporary folder that is removed at the end.
// Usage: node bin/check-actions.mjs [<group number>…]   Exit 1 on any problem.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, readdirSync, chmodSync, appendFileSync, symlinkSync} from 'node:fs';
import {execFileSync, spawnSync, spawn} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const K = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2).map(Number).filter(Boolean);
const TMP = mkdtempSync(join(tmpdir(), 'osgk-check-actions-'));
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
  writeFileSync(bin, `#!/usr/bin/env node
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
const cleanEnv = (env = {}) => ({...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k))), ...env});
// The trial: a route refuses an empty Self-check section, so a fixture that writes a record with `record.mjs write` also writes
// the section's text, as the agent does after the helper.
const SELF_CHECK = 'Checked: the list. Uncertain: none. Differs from the approval: no difference.';
const fillSelfCheck = file => { try { const t = readFileSync(file, 'utf8'); writeFileSync(file, t.replace(/^## Self-check\n(?=\n)/gm, `## Self-check\n${SELF_CHECK}\n`)); } catch {} };
const nodeRun = (script, args, {env = {}, cwd = TMP, fill = true} = {}) => { const r = spawnSync(process.execPath, [join(K, script), ...args], {encoding: 'utf8', cwd, env: cleanEnv(env)});
  if (fill && script === 'bin/record.mjs' && args[0] === 'write' && r.status === 0 && args.includes('--file')) fillSelfCheck(args[args.indexOf('--file') + 1]);
  return {status: r.status, out: r.stdout, err: r.stderr}; };
const labelled = (dir, ref, label, cwd) => ({PI_SESSION_ID: ref, PI_SESSION_FILE: fixtureSession(dir, {cwd, reference: ref, id: ref, states: [{label, profile: 'planner'}]}), TMPDIR: join(TMP, 'labelled-tmp')});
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
  writeFileSync(env.OSGK_OPENSPEC_CLI, `#!/usr/bin/env node
const a=process.argv.slice(2).join(' ');if(a==='list --specs --json'){console.log(JSON.stringify({specs:[{id:'alpha'}]}));process.exit(0)}
if(a==='list --json'){console.log(JSON.stringify({changes:[]}));process.exit(0)}process.exit(3);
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
  const diff = execFileSync('git', ['diff', '--stat', 'main', '--', 'pi/session-store.js'], {cwd: K, encoding: 'utf8'});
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
    expect(p, r.error === [HEAD, `part 2: ${seen}. Run: ./osgk idea.intent --part 2`, TAIL].join('\n') && state() === before, `${what}: ${r.error ?? r.output}`);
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
  // refused: head, sed … | head, tee, a file, the null device; on stdout and stderr, non-zero, nothing changed
  const out = join(TMP, 'g4o-out.txt');
  const ways = [['| head -3', '"head"', true], ['| sed -n 1,5p | head -3', '"sed"', true], [`| tee ${q(join(TMP, 'g4o-tee.txt'))}`, '"tee"', true], [`> ${q(out)}`, 'a file', false], ['> /dev/null', 'the null device', false]];
  for (const [what, args] of calls) for (const [tail, where, piped] of ways) {
    const before = state();
    const r = sh(act, args, `${tail}; echo "status=\${PIPESTATUS[0]}" >&2`);
    const seenOut = piped ? r.stdout : (where === 'a file' ? readFileSync(out, 'utf8') : '');
    const line = `${OC}${where}. Nothing was started, written or committed. Run it again plainly, with no pipe and no redirect: ./osgk ${args.map(a => /\s/.test(a) ? `"${a}"` : a).join(' ')}`;
    expect(p, (where === 'the null device' || seenOut.split('\n').includes(line)) && r.stderr.split('\n').includes(line), `${what} ${tail}: the refusal is not on stdout and stderr: ${seenOut.slice(0, 100)} | ${r.stderr.slice(0, 100)}`);
    expect(p, /status=[1-9]/.test(r.stderr), `${what} ${tail}: the exit is zero`);
    expect(p, state() === before, `${what} ${tail}: something changed`);
  }
  // a reader that has already exited (D6): the output is a pipe, /proc lists processes, and nobody reads it. The refusal names
  // it, and nothing changes. The subshell waits, so that `head -0` has exited before the command looks.
  for (const [what, args] of calls) {
    const before = state();
    const gone = spawnSync('bash', ['-c', `(sleep 0.3; exec ${q(process.execPath)} ${q(act)} ${args.map(q).join(' ')}) | head -0; echo "status=\${PIPESTATUS[0]}" >&2`], {encoding: 'utf8', cwd: repo, env});
    const line = `${OC}a reader that has already exited. Nothing was started, written or committed. Run it again plainly, with no pipe and no redirect: ./osgk ${args.map(a => /\s/.test(a) ? `"${a}"` : a).join(' ')}`;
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
const cleanEnvG8 = () => Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k)));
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
  writeFileSync(stub, `#!/usr/bin/env node
const a=process.argv.slice(2).join(' ');if(a==='list --specs --json'){console.log(JSON.stringify({specs:[{id:'alpha'},{id:'beta'}]}));process.exit(0)}
if(a==='list --json'){console.log(JSON.stringify({changes:[]}));process.exit(0)}process.exit(3);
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
  writeFileSync(show, `#!/usr/bin/env node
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
  expect(p, /next, inside the worktree: cd .* && openspec new change fresh/.test(CP.renderCreate(w)), 'create does not end with the call that makes the change folder');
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
  expect(p, hp.status === 0 && /\nActions \(run inside an agent session[^\n]*\n  idea\.intent .*\n  idea\.research .*\n  idea\.propose-sequence .*\n  change\.propose .*\n  research\.execute .*\n\nCommands:\n/.test(hp.stdout) && ['active-change-paths', 'openspec-show', 'target-creation-check', 'worktree', 'active-changes', 'project-context'].every(c => hp.stdout.includes(`\n  ${c} `)), `osgk help: ${hp.stdout.slice(0, 300)}`);
  expect(p, adm.status === 1 && /^not-agent-facing \(stop\): admission is not an agent command: the action commands run it/.test(adm.stderr), `osgk admission: ${adm.status} ${adm.stderr}`);
  expect(p, cw.status === 1 && /^not-built \(stop\): osgk change\.write is not built yet\./.test(cw.stderr) && un.status === 2 && /^unknown-command .*\nusage: osgk/.test(un.stderr), `osgk change.write / nonsense: ${cw.stderr} ${un.stderr.slice(0, 120)}`);
  return p;
});

// Group 5: a route (D8): one call, one commit, for each route kind; the fill, the trailers, Osgk-Writes; refusals change nothing.
await group(5, 'a route: one commit for each route kind, trailers, Osgk-Writes, the fill, no draft no commit, a moved tip, a clash, refusals', async () => {
  const p = [];
  const today = new Date().toISOString().slice(0, 10);
  const setup = (n, action = 'idea.intent', steps = []) => {
    const repo = scratchRepo(join(TMP, `g5-repo-${n}`), steps), ref = `sess-5-${n}`;
    const env = labelled(join(TMP, `g5-sessions-${n}`), ref, {mode: 'GOVERNED', target: 'idea one', action}, repo);
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const me = A.caller(env); readCard(me, env, action);
    return {repo, env, me};
  };
  const intent = (s, extra = []) => nodeRun('bin/record.mjs', ['write', '--file', join(s.repo, 'ideas/one/idea.md'), '--record', 'idea', '--kind', 'intent', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--summary', 'the intent', '--json', ...extra], {env: s.env, cwd: s.repo});
  const route = (s, name, o = {}) => { try { return AC.route({action: o.action ?? 'idea.intent', routeName: name, cwd: s.repo, env: s.env, me: s.me, find: () => ({planner: null, sessions: []}), ...o}); } catch (e) { return {error: e.message}; } };
  const snap = s => [G(s.repo, ['for-each-ref', '--format=%(refname) %(objectname)']), existsSync(join(s.repo, 'ideas/one/idea.md')) ? readFileSync(join(s.repo, 'ideas/one/idea.md'), 'utf8') : null, G(s.repo, ['status', '--porcelain'])].join('\n--\n');
  const msgOf = (s, c) => G(s.repo, ['log', '-1', '--format=%B', c]);
  // end: left for now
  let s = setup('end'); intent(s);
  let r = route(s, 'left for now');
  let msg = r.commit ? msgOf(s, r.commit) : '';
  expect(p, !r.error && r.exit === 0 && G(s.repo, ['rev-parse', 'ideas']).trim() === r.commit && /outcome: left at its intent\./.test(r.output), `end: ${r.error ?? r.output}`);
  expect(p, msg.startsWith('idea.intent → left at its intent: approve and leave for now\n\n') && msg.includes('Osgk-From: idea.intent\nOsgk-Route: left for now\nOsgk-Decided: approve-and-pursue-now=approve and leave for now\nOsgk-To: left at its intent\nOsgk-Target: idea/one\nOsgk-Session: planner sess-5-end\nOsgk-Writes: idea/intent\n'), `end: the message: ${msg}`);
  const committed = G(s.repo, ['show', 'ideas:ideas/one/idea.md']);
  expect(p, committed.includes('route: left for now\n') && !committed.includes('route: pending') && readFileSync(join(s.repo, 'ideas/one/idea.md'), 'utf8') === committed, 'end: route: pending is not filled, or the draft differs from the commit');
  expect(p, G(s.repo, ['log', '--format=%H', 'ideas', '--']).trim().split('\n').length === 2 && G(s.repo, ['log', '--format=%H', 'main', '--']).trim().split('\n').length === 1, 'end: not exactly one commit on ideas');
  // a route with no draft commits nothing (the trial: not `withdraw`, which an idea with committed records cannot take without its disposition; cases 3.5 b to e)
  const tip = G(s.repo, ['rev-parse', 'ideas']).trim();
  r = route(s, 'left for now');
  expect(p, !r.error && r.commit === null && /^nothing committed: /m.test(r.output) && G(s.repo, ['rev-parse', 'ideas']).trim() === tip, `no draft: ${r.error ?? r.output}`);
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
  r = route(s, 'route elsewhere', {to: 'idea two', entry: 'change.write'});
  expect(p, !r.error && r.exit === 1 && r.commit && /not-built \(stop\): osgk change\.write is not built yet\. The route is committed\./.test(r.output) && msgOf(s, r.commit).includes('Osgk-Route: route elsewhere\n'), `re-route: ${r.error ?? r.output}`);
  // blocked (a preamble route) to review.dispose, not built
  s = setup('blocked'); intent(s);
  r = route(s, 'blocked');
  expect(p, !r.error && r.exit === 1 && r.commit && /osgk review\.dispose is not built yet/.test(r.output) && msgOf(s, r.commit).startsWith('idea.intent → review.dispose: blocked\n'), `blocked: ${r.error ?? r.output}`);
  // owner feedback (CA A3; Automated Evidence 9): drafted as an open review line, it leaves by the default findings route to review.dispose, not built
  s = setup('feedback'); intent(s);
  const fb = nodeRun('bin/record.mjs', ['write', '--file', join(s.repo, 'ideas/one/ledger.md'), '--record', 'idea-ledger', '--kind', 'review', '--source', 's', '--purpose', 'p', '--authority', 'the owner said: the objective is vague', '--summary', 'owner feedback',
    '--subject', 'intent', '--coverage', 'bounded', '--rigor', 'Focused', '--result', 'open', '--of', 'idea › intent', '--json'], {env: s.env, cwd: s.repo});
  const lf = join(s.repo, 'ideas/one/ledger.md');
  if (existsSync(lf)) writeFileSync(lf, readFileSync(lf, 'utf8').replace(/(## Lines\n)[\s\S]*?(\n## Limitations)/, '$1\n### owner feedback line 1 · the objective is vague\nof: idea › intent\n- **Step and product**: owner feedback on the intent\n- **Reference**: the owner\'s words\n- **Result**: open: the objective is vague; evidence: the owner said so; smallest remedy: restate it; affects the intent\n$2'));
  r = route(s, 'findings');
  expect(p, !r.error && r.exit === 1 && r.commit && /osgk review\.dispose is not built yet/.test(r.output) && msgOf(s, r.commit).startsWith('idea.intent → review.dispose: findings\n') && G(s.repo, ['show', `${r.commit}:ideas/one/ledger.md`]).includes('owner feedback line 1'), `owner feedback by the findings route: ${r.error ?? r.output} ${fb?.error ?? ''} ${(fb?.stderr ?? '').slice(0, 200)}`);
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
  const p = [], RULE = '## Rule `routing.close-with-a-trace` · ', NOTE = 'no disposition was committed';
  const setup = (n, action) => {
    const repo = scratchRepo(join(TMP, `g14-repo-${n}`)), ref = `sess-14-${n}`;
    const env = labelled(join(TMP, `g14-sessions-${n}`), ref, {mode: 'GOVERNED', target: 'idea one', action}, repo);
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const me = A.caller(env); readCard(me, env, action);
    const out = {repo, env, me, f: x => join(repo, 'ideas/one', x)};
    if (action !== 'idea.intent') {   // these actions are admitted once an intent entry is committed
      nodeRun('bin/record.mjs', ['write', '--file', out.f('idea.md'), '--record', 'idea', '--kind', 'intent', '--summary', 'the intent', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env, cwd: repo});
      const files = {'ideas/one/idea.md': readFileSync(out.f('idea.md'), 'utf8')};
      if (action === 'change.propose') {
        nodeRun('bin/record.mjs', ['write', '--file', out.f('ledger.md'), '--record', 'idea-ledger', '--kind', 'sequencing decision', '--summary', 'one change', '--decision', 'single change', '--of', 'none', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env, cwd: repo});
        files['ideas/one/ledger.md'] = readFileSync(out.f('ledger.md'), 'utf8');
      }
      commitOn(repo, 'ideas', files, 'records');
    }
    return out;
  };
  const empty = (s, args) => nodeRun('bin/record.mjs', ['write', ...args, '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env: s.env, cwd: s.repo, fill: false});
  const filled = (s, args) => nodeRun('bin/record.mjs', ['write', ...args, '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env: s.env, cwd: s.repo});
  const route = (s, action, name, o = {}) => { try { return AC.route({action, routeName: name, cwd: s.repo, env: s.env, me: s.me, find: () => ({planner: null, sessions: []}), ...o}); } catch (e) { return {error: e.message}; } };
  const snap = s => [G(s.repo, ['for-each-ref', '--format=%(refname) %(objectname)']), G(s.repo, ['status', '--porcelain'])].join('\n--\n') + ['idea.md', 'ledger.md'].map(x => existsSync(s.f(x)) ? readFileSync(s.f(x), 'utf8') : '').join('\n--\n');
  const intentArgs = s => ['--file', s.f('idea.md'), '--record', 'idea', '--kind', 'intent', '--summary', 'the intent'];
  const dispArgs = (s, outcome) => ['--file', s.f('ledger.md'), '--record', 'idea-ledger', '--kind', 'disposition', '--summary', `the idea is ${outcome}`, '--outcome', outcome, '--target', 'none'];
  const msgOf = (s, c) => G(s.repo, ['log', '-1', '--format=%B', c]);
  const AWAY = {to: 'idea two', entry: 'idea.intent'};   // route elsewhere names the target that takes the content and the action that starts there
  const fill = file => { const t = readFileSync(file, 'utf8'); writeFileSync(file, t.replace(/^## Self-check\n(?=\n)/gm, `## Self-check\n${SELF_CHECK}\n`)); };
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
  trace(s, [['Objective', ''], ['Boundaries', 'idea two @ abc12'], ['Done 1: x', 'idea two @ abc1234'], ['Question 1: y', '<target> @ <commit>, or "dropped, owner approved"']]);
  r = route(s, 'idea.intent', 'withdraw');
  expect(p, /^trace-incomplete \(retry-safe\): .* 3 row\(s\) .*: Objective; Boundaries; Question 1: y\./.test(r.error ?? '') && G(s.repo, ['rev-parse', 'ideas']).trim() === tip, `(b) withdraw with three rows open: ${r.error ?? r.output}`);
  trace(s, [], 'none'); const t0 = readFileSync(s.f('ledger.md'), 'utf8');
  writeFileSync(s.f('ledger.md'), t0.replace(/\| Objective \|  \|\n\| Boundaries \| idea two @ abc12 \|\n/, '| Objective | Dropped, Owner approved |\n| Boundaries | change two-b @ ABC12345 |\n').replace(/\| Question 1: y \|[^\n]*\n/, '| Question 1: y | dropped, owner approved |\n'));
  r = route(s, 'idea.intent', 'withdraw');
  expect(p, !r.error && r.commit && msgOf(s, r.commit).includes('Osgk-Writes: idea-ledger/disposition') && !(r.output ?? '').includes(NOTE), `(b) withdraw with the disposition drafted: ${r.error ?? r.output}`);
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
  const rec = (args, o) => nodeRun('bin/record.mjs', ['write', ...args, '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], o);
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
  const primarySnap = s => [G(s.repo, ['rev-parse', 'main']), G(s.repo, ['symbolic-ref', 'HEAD']), G(s.repo, ['ls-files', '-s']), G(s.repo, ['status', '--porcelain'])].join('\n--\n');
  const write = s => {   // the agent's part of write-meaning: the worktree, the change folder, the origin entry, the became disposition
    const w = CP.worktreeCreate(s.repo, 'alpha', {idea: 'one'}), wt = w.path, F = join(wt, 'openspec/changes/alpha');
    mkdirSync(F, {recursive: true}); writeFileSync(join(F, 'proposal.md'), '# Proposal\n'); writeFileSync(join(F, 'design.md'), `# Design\n\n## Self-check\n${SELF_CHECK}\n`);
    const o = rec(['--file', join(F, 'ledger.md'), '--record', 'change-ledger', '--kind', 'origin', '--change', 'alpha', '--summary', 'origin', '--item', 'none'], {env: s.env, cwd: wt});
    const d = rec(['--file', join(s.repo, 'ideas/one/ledger.md'), '--record', 'idea-ledger', '--kind', 'disposition', '--summary', 'became alpha', '--outcome', 'became', '--target', 'change alpha'], {env: s.env, cwd: s.repo});
    return {wt, ok: w.ok && o.status === 0 && d.status === 0, err: `${o.err}${d.err}`.split('\n')[0]};
  };
  // from the primary checkout: commit 1 on change/alpha, commit 2 on ideas, the became target filled, the primary checkout unchanged
  let s = setup('main'); const before = primarySnap(s);
  let w = write(s);
  expect(p, w.ok, `the drafts were not written: ${w.err}`);
  let r = route(s);
  const ap = G(s.repo, ['rev-parse', 'change/alpha']).trim(), m1 = G(s.repo, ['log', '-1', '--format=%B', ap]);
  expect(p, !r.error && r.exit === 1 && /not-built \(stop\): osgk change\.write is not built yet\. The route is committed\./.test(r.output) && r.approval === ap, `meaning written: ${r.error ?? r.output}`);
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
  // a second run makes no second commit on change/alpha and nothing on ideas
  r = route(s);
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
  // change-records-missing (D9): the origin entry missing, the became disposition missing, a disposition with no target line;
  // nothing committed on either branch, the drafts unchanged; the route passes once the record is written
  const CRM = /^change-records-missing \(retry-safe\): the route "meaning written" needs the records that write-meaning writes, and one is missing\. Nothing was committed on either branch\.\n- /;
  const drafts = (s, wt) => [G(s.repo, ['for-each-ref', '--format=%(refname) %(objectname)']), readFileSync(join(s.repo, 'ideas/one/ledger.md'), 'utf8'), existsSync(join(wt, 'openspec/changes/alpha/ledger.md')) ? readFileSync(join(wt, 'openspec/changes/alpha/ledger.md'), 'utf8') : null, G(wt, ['status', '--porcelain', '--untracked-files=all'])].join('\n--\n');
  const origin = (s, wt) => rec(['--file', join(wt, 'openspec/changes/alpha/ledger.md'), '--record', 'change-ledger', '--kind', 'origin', '--change', 'alpha', '--summary', 'origin', '--item', 'none'], {env: s.env, cwd: wt});
  const disposition = (s, target = ['--target', 'change alpha']) => rec(['--file', join(s.repo, 'ideas/one/ledger.md'), '--record', 'idea-ledger', '--kind', 'disposition', '--summary', 'became alpha', '--outcome', 'became', ...target], {env: s.env, cwd: s.repo});
  const folder = s => { const w = CP.worktreeCreate(s.repo, 'alpha', {idea: 'one'}), F = join(w.path, 'openspec/changes/alpha'); mkdirSync(F, {recursive: true}); writeFileSync(join(F, 'proposal.md'), '# Proposal\n'); writeFileSync(join(F, 'design.md'), `# Design\n\n## Self-check\n${SELF_CHECK}\n`); return w.path; };
  // the origin entry missing
  s = setup('crm-origin'); let wt = folder(s); disposition(s); let b4 = drafts(s, wt);
  r = route(s);
  expect(p, CRM.test(r.error ?? '') && r.error.includes("- the change ledger's origin entry, naming idea one: in openspec/changes/alpha/ledger.md in the change's worktree") && r.error.includes('./osgk record-header --file openspec/changes/alpha/ledger.md --record change-ledger --kind origin --change alpha') && !r.error.includes('became disposition') && drafts(s, wt) === b4, `the origin entry missing: ${r.error ?? r.output}`);
  origin(s, wt); r = route(s);
  expect(p, !r.error && r.approval && r.commit, `the route once the origin entry is written: ${r.error ?? r.output}`);
  // the became disposition missing
  s = setup('crm-became'); wt = folder(s); origin(s, wt); b4 = drafts(s, wt);
  r = route(s);
  expect(p, CRM.test(r.error ?? '') && r.error.includes(`- the idea's became disposition, with outcome: became and the line "target: change alpha": in ideas/one/ledger.md in the primary checkout ${s.repo}.`) && r.error.includes('./osgk record-header --file ideas/one/ledger.md --record idea-ledger --kind disposition --outcome became --target "change alpha"') && drafts(s, wt) === b4, `the became disposition missing: ${r.error ?? r.output}`);
  // a disposition with no target: change <name> line
  const nt = disposition(s, []); b4 = drafts(s, wt);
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
  writeFileSync(dsg, good); r = route(s);
  expect(p, !r.error && r.approval && G(s.repo, ['rev-parse', 'change/alpha']).trim() === r.approval, `design with text: ${r.error ?? r.output}`);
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
  const p = [], TE = await imp('bin/test-env.mjs');
  const src = scratchRepo(join(TMP, 'g9-src')), dest = join(TMP, 'g9-dest');
  TE.build({source: src, at: G(src, ['rev-parse', 'main']).trim(), dest});
  const stub = join(TMP, 'g9-openspec'); writeFileSync(stub, `#!/usr/bin/env node
const a=process.argv.slice(2).join(' ');if(a==='list --specs --json'){console.log(JSON.stringify({specs:[]}));process.exit(0)}
if(a==='list --json'){console.log(JSON.stringify({changes:[]}));process.exit(0)}process.exit(3);
`); chmodSync(stub, 0o755);
  const ref = 'sess-9', env = {...labelled(join(TMP, 'g9-sessions'), ref, {mode: 'GOVERNED', target: 'idea one', action: 'idea.intent'}, dest), OSGK_OPENSPEC_CLI: stub};
  const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
  const me = A.caller(env), find = () => ({planner: null, sessions: []});
  const snap = () => [G(dest, ['rev-parse', 'main']), G(dest, ['symbolic-ref', 'HEAD']), G(dest, ['ls-files', '-s']), G(dest, ['status', '--porcelain', '--untracked-files=all'])].join('\n--\n');
  const before = snap(), main0 = G(dest, ['rev-parse', 'main']).trim();
  const rec = (args, cwd = dest) => nodeRun('bin/record.mjs', ['write', ...args, '--source', 's', '--purpose', 'p', '--authority', 'the owner approved', '--json'], {env, cwd});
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
  const wc = nodeRun('bin/osgk.mjs', ['worktree', 'create', 'alpha', '--idea', 'one'], {cwd: dest});
  const wt = join(dest, '.osgk-worktrees/alpha'), F = join(wt, 'openspec/changes/alpha');
  mkdirSync(F, {recursive: true}); writeFileSync(join(F, 'proposal.md'), '# Proposal\n'); writeFileSync(join(F, 'design.md'), `# Design\n\n## Self-check\n${SELF_CHECK}\n`);
  const o = rec(['--file', join(F, 'ledger.md'), '--record', 'change-ledger', '--kind', 'origin', '--change', 'alpha', '--summary', 'origin', '--item', 'none'], wt);
  w = rec(['--file', f('ledger.md'), '--record', 'idea-ledger', '--kind', 'disposition', '--summary', 'became alpha', '--outcome', 'became', '--target', 'change alpha']);
  r = go('change.propose', 'meaning written', {change: 'alpha', decided: {'single-change-or-sequence': 'single change'}});
  steps.push(['change.propose', wc.status + o.status + w.status, r.error ?? null, r.commit, labelNow()]);
  const want = [['idea.intent', 'idea.research'], ['idea.research', 'idea.propose-sequence'], ['idea.propose-sequence', 'change.propose'], ['change.propose', 'change.propose']];
  steps.forEach((st, i) => expect(p, st[1] === 0 && st[2] === null && st[3] && st[4] === want[i][1], `step ${i + 1} (${st[0]}): ${JSON.stringify(st)}`));
  expect(p, /not-built \(stop\): osgk change\.write is not built yet/.test(r.output ?? ''), `the last route: ${r.error ?? r.output}`);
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
  const line = rest => `${OC}${rest}. Nothing was started, written or committed. Run it again plainly, with no pipe and no redirect: ./osgk rule open-items routing.follow-up-outcomes`;
  for (const [tail, where] of [['| head -3', '"head"'], ['| sed -n 1,5p', '"sed"'], [`> ${q(out)}`, 'a file'], ['> /dev/null', 'the null device']]) {
    r = sh(tail); const seen = where === 'a file' ? readFileSync(out, 'utf8') : r.stdout;
    expect(p, r.stderr.split('\n').includes(line(where)) && (where === 'the null device' || seen.trim() === line(where)), `rule ${tail}: not only the refusal: ${seen.slice(0, 80)} | ${r.stderr.slice(0, 80)}`);
    expect(p, /status=[1-9]/.test(r.stderr), `rule ${tail}: the exit is zero`);
  }
  r = spawnSync(process.execPath, [osgk, 'rule', 'open-items', 'routing.follow-up-outcomes'], {encoding: 'utf8', cwd: repo, env: base});
  expect(p, r.status === 0 && /^## Rule `open-items` · /m.test(r.stdout) && /^## Rule `routing.follow-up-outcomes` · /m.test(r.stdout) && !r.stdout.includes('output-cut'), `rule run plainly: ${r.status} ${r.stdout.slice(0, 80)}`);
  r = spawnSync(process.execPath, [osgk, 'rule', 'open-items', 'nope.x'], {encoding: 'utf8', cwd: repo, env: base});
  expect(p, r.status === 2 && r.stderr.includes('unknown-rule-id') && r.stdout === '', `an unknown id through osgk rule: ${r.status} ${r.stderr.slice(0, 80)}`);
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
  const p = [], SO = await imp('bin/lib/session-ops.mjs');
  const setup = (n, action) => {
    const repo = scratchRepo(join(TMP, `g16-repo-${n}`)), ref = `sess-16-${n}`;
    const env = labelled(join(TMP, `g16-sessions-${n}`), ref, {mode: 'GOVERNED', target: 'idea one', action}, repo);
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const me = A.caller(env); readCard(me, env, action);
    const out = {repo, env, me, f: x => join(repo, 'ideas/one', x)};
    if (action !== 'idea.intent') {
      nodeRun('bin/record.mjs', ['write', '--file', out.f('idea.md'), '--record', 'idea', '--kind', 'intent', '--summary', 'the intent', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env, cwd: repo});
      commitOn(repo, 'ideas', {'ideas/one/idea.md': readFileSync(out.f('idea.md'), 'utf8')}, 'records');
    }
    return out;
  };
  const decision = s => { nodeRun('bin/record.mjs', ['write', '--file', s.f('ledger.md'), '--record', 'idea-ledger', '--kind', 'sequencing decision', '--summary', 'one change', '--decision', 'single change', '--of', 'none', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env: s.env, cwd: s.repo});
    const t = readFileSync(s.f('ledger.md'), 'utf8'); writeFileSync(s.f('ledger.md'), t.replace(/^## Self-check\n(?=\n)/gm, `## Self-check\n${SELF_CHECK}\n`)); };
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
  expect(p, r.error && /owner-words-needed/.test(r.error) && G(s.repo, ['rev-parse', 'ideas']).trim() === snap && !calls.length, `owner words that do not name the older session: ${r.error ?? r.output}`);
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
  // the fresh start refused after the commit: reported, nothing else started, the old session stays the planner
  s = setup('fresh-refused', 'idea.propose-sequence'); decision(s); calls.length = 0;
  G(s.repo, ['branch', 'change/alpha', 'main']);
  commitOn(s.repo, 'change/alpha', {'openspec/changes/alpha/ledger.md': disp('change-ledger', 'revise meaning', 'owner: "replace old-p"')}, 'ledger');
  r = go(s, {change: 'alpha', find: () => ({planner: 'old-p', sessions: [oldP]}), launch: launch('refused')});
  expect(p, !r.error && r.exit === 1 && r.commit && calls.length === 1 && /old-p stays the planner session/.test(r.output), `a refused fresh start: ${r.error ?? r.output}`);
  // the effectively new path, idea ledger (D9): review.dispose's revise objective, settled before any commit
  s = setup('fresh-idea', 'idea.intent');
  commitOn(s.repo, 'ideas', {'ideas/one/ledger.md': disp('idea-ledger', 'revise objective', 'owner: "close planner one"')}, 'ledger');
  const rd = FWd.actions.find(x => x.id === 'review.dispose');
  const fi = AC2.settleRoute({doc: FWd, action: 'review.dispose', r: rd.routes.find(x => x.name === 'revise objective'), slug: 'one', target: 'idea one', change: null, me: s.me, find: () => ({planner: 'old-p', sessions: [oldP]}), repo: s.repo});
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
  const intent = (s) => { nodeRun('bin/record.mjs', ['write', '--file', s.f('idea.md'), '--record', 'idea', '--kind', 'intent', '--summary', 'the intent', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env: s.env, cwd: s.repo}); };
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
    r = go2(s, action, 'route elsewhere', {...none, to: 'idea two', entry: 'change.write', launch: launch()});
    let fid = (r.output ?? '').match(/to-be-closed follow-up: (\S+)/)?.[1], m = r.commit ? msgOf(s, r.commit) : '';
    expect(p, !r.error && r.exit === 1 && /not-built \(stop\): osgk change\.write is not built yet\. The route is committed\./.test(r.output) && !calls.length && m.includes('Osgk-Destination: idea two change.write\n')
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
    r = away(s, 'idea.intent', {...none, launch: launch(), entry: 'change.write'});   // the first form leaves the follow-up
    const fid = r.output.match(/to-be-closed follow-up: (\S+)/)?.[1];
    expect(p, fid, `the second form's setup: ${r.error ?? r.output}`);
    commitOn(s.repo, 'ideas', {}, 'noop');
    nodeRun('bin/record.mjs', ['write', '--file', s.f('ledger.md'), '--record', 'idea-ledger', '--kind', 'disposition', '--summary', 'absorbed by two', '--outcome', 'absorbed', '--target', 'idea two @ abc1234', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env: s.env, cwd: s.repo});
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
  const p = [];
  const setup = n => {
    const repo = scratchRepo(join(TMP, `g17-repo-${n}`)), ref = `sess-17-${n}`;
    const env = labelled(join(TMP, `g17-sessions-${n}`), ref, {mode: 'GOVERNED', target: 'idea one', action: 'idea.research'}, repo);
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const me = A.caller(env); readCard(me, env, 'idea.research');
    const f = x => join(repo, 'ideas/one', x);
    nodeRun('bin/record.mjs', ['write', '--file', f('idea.md'), '--record', 'idea', '--kind', 'intent', '--summary', 'the intent', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env, cwd: repo});
    commitOn(repo, 'ideas', {'ideas/one/idea.md': readFileSync(f('idea.md'), 'utf8')}, 'records');
    return {repo, env, me, f};
  };
  const unitText = (name, where, qs) => `### Unit ${name}\nWhere: ${where}, ${where === 'here' ? 'one small question' : 'independent questions'}\n${qs.map(q => `- [ ] ${q}`).join('\n')}\nSources and methods: the docs.\nBudget and stop: one hour.\nWhat to return: one report entry per question.\n`;
  const plan = (s, units) => {
    nodeRun('bin/record.mjs', ['write', '--file', s.f('research.md'), '--record', 'research', '--kind', 'plan', '--summary', 'the plan', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'], {env: s.env, cwd: s.repo});
    appendFileSync(s.f('research.md'), `\n${units.join('\n')}`);
  };
  const report = (s, unit, n, {inSession = true, session = 'w'} = {}) => {
    const file = join(s.repo, `ideas/one/research/${unit}.md`); mkdirSync(dirname(file), {recursive: true});
    const base = ['write', '--file', file, '--record', 'research', '--kind', 'report', '--summary', `report ${n}`, '--basis', 'answered', '--outcome', 'answered', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--json'];
    return inSession ? nodeRun('bin/record.mjs', base, {env: s.env, cwd: s.repo})
      : nodeRun('bin/record.mjs', [...base, '--idea', 'one', '--action', 'research.execute', '--route', 'return', '--session', session, '--base', 'abc1234'], {cwd: s.repo});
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
  return p;
});

// Group 18: the owner's direction (R2a D3; Automated Evidence 5), with no model.
await group(18, 'the owner\'s direction: required from no label, written to the label and the first route commit only, verified for a route or follow-up at the first labelled start', async () => {
  const p = [];
  const repo = scratchRepo(join(TMP, 'g18-repo'));
  const mk = (ref, states = []) => {
    const file = fixtureSession(join(TMP, `g18-s-${ref}`), {cwd: repo, reference: ref, id: ref, states});
    const env = {PI_SESSION_ID: ref, PI_SESSION_FILE: file, TMPDIR: join(TMP, 'g18-tmp')};
    const dir = A.requestDir(ref, env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    return {env, me: A.caller(env), ref};
  };
  const none = () => ({planner: null, sessions: []});
  const tryIt = f => { try { return f(); } catch (e) { return {error: e.message}; } };
  const req = x => A.pendingRequests(x.ref, x.env).at(-1)?.state;
  const applied = (ref, state) => mk(ref, [state]);
  // 1. a start from no label: refused without --owner, writing nothing; with it, the label and the state hold the words
  let a = mk('g18-a');
  let r = tryIt(() => AC.start({action: 'idea.intent', slug: 'one', cwd: repo, env: a.env, me: a.me, find: none}));
  expect(p, /^needs-direction \(owner-action\)/.test(r.error ?? '') && /--owner/.test(r.error) && !req(a), `no --owner: ${r.error ?? 'started'} | ${JSON.stringify(req(a))}`);
  r = tryIt(() => AC.start({action: 'idea.intent', slug: 'one', owner: 'take idea one now', cwd: repo, env: a.env, me: a.me, find: none}));
  expect(p, !r.error && req(a)?.label?.direction === 'take idea one now' && req(a).pendingDirection === 'take idea one now', `with --owner: ${r.error ?? JSON.stringify(req(a))}`);
  // 2. the first route commit carries Osgk-Direction, a later one does not, and the label keeps the words
  const st = req(a), s = applied('g18-b', st), f = x => join(repo, 'ideas/one', x);
  readCard(s.me, s.env, 'idea.intent');
  nodeRun('bin/record.mjs', ['write', '--file', f('idea.md'), '--record', 'idea', '--kind', 'intent', '--summary', 'the intent', '--source', 's', '--purpose', 'p', '--authority', 'the owner approved', '--json'], {env: s.env, cwd: repo});
  r = tryIt(() => AC.route({action: 'idea.intent', routeName: 'pursue now', cwd: repo, env: s.env, me: s.me, find: none}));
  const msg = c => G(repo, ['log', '-1', '--format=%B', c]), firstRoute = r.commit;
  expect(p, !r.error && r.commit && msg(r.commit).includes('Osgk-Session: planner g18-b\nOsgk-Direction: take idea one now\n'), `the first route commit: ${r.error ?? r.output}`);
  const after = req(s);
  expect(p, after && after.pendingDirection === undefined && after.label?.direction === 'take idea one now' && after.label.action === 'idea.research', `after the first commit: ${JSON.stringify(after)}`);
  const s2 = applied('g18-b2', after); readCard(s2.me, s2.env, 'idea.research');
  nodeRun('bin/record.mjs', ['write', '--file', f('research.md'), '--record', 'research', '--kind', 'plan', '--summary', 'the plan', '--source', 's', '--purpose', 'p', '--authority', 'the owner approved', '--json'], {env: s2.env, cwd: repo});
  const r2 = tryIt(() => AC.route({action: 'idea.research', routeName: 'research complete', cwd: repo, env: s2.env, me: s2.me, find: none}));
  expect(p, !r2.error && r2.commit && !/Osgk-Direction/.test(msg(r2.commit)), `a later route commit: ${r2.error ?? msg(r2.commit)}`);
  // 3. a session labelled for the target needs no --owner and is not re-checked
  r = tryIt(() => AC.start({action: 'idea.research', slug: 'one', cwd: repo, env: s2.env, me: s2.me, find: none}));
  expect(p, !r.error && req(s2)?.label?.direction === 'take idea one now', `labelled start without --owner: ${r.error ?? JSON.stringify(req(s2))}`);
  // 4. a route-started session: its direction names the route commit; admission accepts it once, a forged one is refused
  const routeCommit = r2.commit;
  const lab = (action, direction, target = 'idea one') => ({mode: 'GOVERNED', target, action, direction});
  const started = (ref, action, direction, target) => applied(ref, {label: lab(action, direction, target), profile: 'planner', startedBy: 'x', pendingDirection: direction, directionToCheck: true});
  let t = started('g18-ok', 'idea.propose-sequence', `route ${routeCommit}`);
  r = tryIt(() => AC.start({action: 'idea.propose-sequence', slug: 'one', cwd: repo, env: t.env, me: t.me, find: none}));
  expect(p, !r.error && req(t)?.label?.direction === `route ${routeCommit}` && req(t).directionToCheck === undefined, `route-started session accepted: ${r.error ?? JSON.stringify(req(t))}`);
  for (const [what, dir, action] of [['a commit that routes to another action', `route ${firstRoute}`, 'idea.propose-sequence'], ['a commit that is not a route', `route ${G(repo, ['rev-parse', 'main']).trim()}`, 'idea.propose-sequence'], ['an unknown commit', 'route 1234567', 'idea.propose-sequence'], ['a non-hash', 'route nowhere', 'idea.propose-sequence']]) {
    t = started(`g18-bad-${what.length}`, action, dir);
    r = tryIt(() => AC.start({action, slug: 'one', cwd: repo, env: t.env, me: t.me, find: none}));
    expect(p, /^direction-unverified \(stop\)/.test(r.error ?? '') && !req(t), `${what}: ${r.error ?? 'started'}`);
  }
  // 5. a follow-up direction: committed and confirmed passes; unconfirmed, for another target or missing is refused
  const fu = (id, status, forT = 'idea one') => `entry: ${id}\nkind: follow-up\nrecord: follow-ups\nidea: one\naction: idea.intent\nroute: pending\ndate: 2026-11-10\nsession: s\nsource: s\npurpose: p\nauthority: the owner said so\nbase: abc1234\nsummary: ${id}\nfor: ${forT}\nstatus: ${status}\nnote: \n\n## Primary target\nx\n`;
  commitOn(repo, 'ideas', {'follow-ups/2026-11-10-open.md': fu('2026-11-10-open', 'open'), 'follow-ups/2026-11-10-unc.md': fu('2026-11-10-unc', 'unconfirmed'), 'follow-ups/2026-11-10-other.md': fu('2026-11-10-other', 'open', 'idea two')}, 'follow-ups');
  for (const [id, ok] of [['2026-11-10-open', true], ['2026-11-10-unc', false], ['2026-11-10-other', false], ['2026-11-10-none', false]]) {
    t = started(`g18-fu-${id.slice(11)}`, 'idea.propose-sequence', `follow-up ${id}`);
    r = tryIt(() => AC.start({action: 'idea.propose-sequence', slug: 'one', cwd: repo, env: t.env, me: t.me, find: none}));
    expect(p, ok ? !r.error : /^direction-unverified \(stop\)/.test(r.error ?? ''), `follow-up ${id}: ${r.error ?? 'started'}`);
  }
  // 5b. a "new idea:" follow-up supports only the idea this start's --slug creates, not one that already has records (RF5)
  commitOn(repo, 'ideas', {'follow-ups/2026-11-10-new.md': fu('2026-11-10-new', 'open', 'new idea: a fresh thing')}, 'new-idea follow-up');
  t = started('g18-fu-new-ok', 'idea.intent', 'follow-up 2026-11-10-new', 'idea brand-new');
  r = tryIt(() => AC.start({action: 'idea.intent', slug: 'brand-new', cwd: repo, env: t.env, me: t.me, find: none}));
  expect(p, !r.error, `a new-idea follow-up for a fresh slug: ${r.error ?? 'started'}`);
  t = started('g18-fu-new-bad', 'idea.propose-sequence', 'follow-up 2026-11-10-new');
  r = tryIt(() => AC.start({action: 'idea.propose-sequence', slug: 'one', cwd: repo, env: t.env, me: t.me, find: none}));
  expect(p, /^direction-unverified \(stop\).*already exists/.test(r.error ?? ''), `a new-idea follow-up for an existing idea: ${r.error ?? 'started'}`);
  // 6. --owner: one line, no control characters, no Osgk- prefix
  for (const w of ['two\nlines', 'bell\u0007', 'Osgk-Writes: x', '']) {
    const x = mk(`g18-w-${w.length}`);
    r = tryIt(() => AC.main(['idea.intent', 'one', '--owner', w], x.env));
    expect(p, /^bad-option \(retry-safe\): --owner /.test(r.error ?? '') && !req(x), `--owner ${JSON.stringify(w)}: ${r.error ?? 'accepted'}`);
  }
  return p;
});

rmSync(TMP, {recursive: true, force: true});
console.log(failures ? `${failures} problem${failures > 1 ? 's' : ''}` : '0 problems');
process.exit(failures ? 1 : 0);
