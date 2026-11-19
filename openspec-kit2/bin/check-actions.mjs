// Checks for the action commands (C3b design D13): admission and the label check, the planner-session lookup, the card,
// delivery, the route commit, the follow-up draft line, change.propose's route, the helpers, one whole pass, record-header
// under a label, the test environment and the harness-name scan. Needs no model, no Paseo daemon and no network: Paseo is a
// stub (OSGK_PASEO_CLI), Pi's API a stand-in, and every file is made in a temporary folder that is removed at the end.
// Usage: node bin/check-actions.mjs [<group number>…]   Exit 1 on any problem.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, readdirSync, chmodSync, appendFileSync} from 'node:fs';
import {execFileSync, spawnSync} from 'node:child_process';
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
const nodeRun = (script, args, {env = {}, cwd = TMP} = {}) => { const r = spawnSync(process.execPath, [join(K, script), ...args], {encoding: 'utf8', cwd, env: cleanEnv(env)}); return {status: r.status, out: r.stdout, err: r.stderr}; };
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
  const run = (action, slug, me, o = {}) => { try { return AC.start({action, slug, cwd: repo, env, me, find: none, ...o}); } catch (e) { return {error: e.message}; } };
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
    const want = {'idea.intent': ['project.inventory', 'project.context', 'idea.summary', 'follow-ups.new-ideas', 'follow-ups.raised', 'project.spec-text'], 'idea.research': [], 'idea.propose-sequence': ['project.context'], 'change.propose': ['project.context', 'sequence.item-status', 'project.spec-text']}[action];
    for (const f of want) expect(p, !t.includes(`<!-- slot: fact ${f} -->`) && typeof r.facts[f] === 'string' && t.includes(r.facts[f]), `${action}: fact slot ${f} is not filled`);
    if (want.includes('project.inventory')) expect(p, /specs: alpha/.test(r.facts['project.inventory']), `${action}: project.inventory does not list the specs`);
    if (want.includes('idea.summary')) expect(p, r.facts['idea.summary'].includes('- one: intent 1 summary, revised'), `${action}: idea.summary is not the latest intent's summary`);
    if (want.includes('sequence.item-status')) expect(p, /1\. first — not started/.test(r.facts['sequence.item-status']), `change.propose: sequence.item-status: ${r.facts['sequence.item-status']}`);
    if (want.includes('project.spec-text')) expect(p, r.facts['project.spec-text'].includes('./osgk openspec-show <name>'), `${action}: project.spec-text is not the command`);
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
  // W3 design D6 changes the extension for arm 4 only: the lines main has that are gone are the header's last words and the old tool_result handler
  const diff = execFileSync('git', ['diff', '-U0', 'main', '--', 'pi/session-store.js'], {cwd: K, encoding: 'utf8'});
  const gone = diff.split('\n').filter(l => l.startsWith('-') && !l.startsWith('---')).map(l => l.slice(1).trim()).filter(Boolean);
  const mayGo = [/^\/\/ exec and on\.$/, /^pi\.on\('tool_result'/, /^if \(!apply\(ctx\)\) return;$/, /^return \{content: \[\.\.\.\(e\.content \?\? \[\]\), \{type: 'text', text: FAILED\}\]\};$/, /^\}\);$/, /^\/\/ session is idle, then delivers the packet or the notice through the adapter\. It calls only appendEntry, setSessionName,$/];
  expect(p, gone.every(l => mayGo.some(r => r.test(l))), `pi/session-store.js differs from main's beyond D6: ${gone.filter(l => !mayGo.some(r => r.test(l))).join(' | ')}`);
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
  const first = spawnSync(process.execPath, [act, 'idea.intent', 'one'], {encoding: 'utf8', cwd: repo, env});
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
  // the reader not findable: the command goes on as before (in a subprocess whose output is a pipe this checker makes, so the
  // result does not depend on where the checker's own output goes)
  const pr = spawnSync('bash', ['-c', `${q(process.execPath)} -e ${q(`import(${JSON.stringify(pathToFileURL(join(K, 'bin/lib/output-check.mjs')).href)}).then(m=>console.error(JSON.stringify(m.outputTarget({proc: ${JSON.stringify(join(TMP, 'no-proc'))}}))))`)} | cat`], {encoding: 'utf8'});
  expect(p, /"ok":true/.test(pr.stderr) && /reader not found/.test(pr.stderr), `with the reader not findable the command does not go on: ${pr.stderr}`);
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
  expect(p, hp.status === 0 && /\nActions \(run inside an agent session[^\n]*\n  idea\.intent .*\n  idea\.research .*\n  idea\.propose-sequence .*\n  change\.propose .*\n\nCommands:\n/.test(hp.stdout) && ['active-change-paths', 'openspec-show', 'target-creation-check', 'worktree', 'active-changes', 'project-context'].every(c => hp.stdout.includes(`\n  ${c} `)), `osgk help: ${hp.stdout.slice(0, 300)}`);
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
  // a route with no draft commits nothing
  const tip = G(s.repo, ['rev-parse', 'ideas']).trim();
  r = route(s, 'withdraw');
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
  s = setup('reroute'); intent(s);
  r = route(s, 'route elsewhere');
  expect(p, !r.error && r.exit === 1 && r.commit && /not-built \(stop\): osgk governance\.routing is not built yet\. The route is committed\./.test(r.output) && msgOf(s, r.commit).includes('Osgk-Route: route elsewhere\n'), `re-route: ${r.error ?? r.output}`);
  // blocked (a preamble route) to review.dispose, not built
  s = setup('blocked'); intent(s);
  r = route(s, 'blocked');
  expect(p, !r.error && r.exit === 1 && r.commit && /osgk review\.dispose is not built yet/.test(r.output) && msgOf(s, r.commit).startsWith('idea.intent → review.dispose: blocked\n'), `blocked: ${r.error ?? r.output}`);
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
    mkdirSync(F, {recursive: true}); writeFileSync(join(F, 'proposal.md'), '# Proposal\n'); writeFileSync(join(F, 'design.md'), '# Design\n');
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
  const folder = s => { const w = CP.worktreeCreate(s.repo, 'alpha', {idea: 'one'}), F = join(w.path, 'openspec/changes/alpha'); mkdirSync(F, {recursive: true}); writeFileSync(join(F, 'proposal.md'), '# Proposal\n'); writeFileSync(join(F, 'design.md'), '# Design\n'); return w.path; };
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
  try { AC.start({action: 'idea.intent', slug: 'one', cwd: dest, env, me, find}); } catch (e) { p.push(`the start of idea.intent: ${e.message}`); return p; }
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
  mkdirSync(F, {recursive: true}); writeFileSync(join(F, 'proposal.md'), '# Proposal\n'); writeFileSync(join(F, 'design.md'), '# Design\n');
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
    .concat(['action-admission.mjs', 'action-start.mjs', 'delivery.mjs', 'delivery-mode.mjs', 'route.mjs', 'project.mjs', 'change-place.mjs', 'chain.mjs', 'git-store.mjs'].map(f => `bin/lib/${f}`));
  for (const f of scan) readFileSync(join(K, f), 'utf8').split('\n').forEach((l, i) => { if (/paseo|PASEO_|\bPI_|\bpi\//i.test(l)) p.push(`${f}:${i + 1} names a harness: ${l.trim().slice(0, 100)}`); });
  return p;
});

// Group 13 (W3): the delivery mode setting (design D1), the standing line (D2) and the `osgk rule` refusal (D3), which hold in every mode.
await group(13, 'W3: the mode setting, the standing line, the osgk rule refusal; with no setting file or with `parts`, a start is the same', async () => {
  const p = [], DM = await imp('bin/lib/delivery-mode.mjs'), AB = await imp('bin/agents-block.mjs');
  const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|BASH_ENV$|ENV$|BASH_FUNC_)/.test(k)));
  // -- the mode setting: absent, each value, a bad value, a subfolder, a linked worktree, no repository
  const repo = scratchRepo(join(TMP, 'g13-repo')), setting = join(repo, '.git', 'osgk-delivery-mode'), modeOf = cwd => { try { return DM.deliveryMode(cwd); } catch (e) { return e.message; } };
  expect(p, modeOf(repo) === 'parts', `no setting file: ${modeOf(repo)}`);
  for (const m of ['parts', 'by-name', 'steps', 'harness']) { writeFileSync(setting, `${m}\n`); expect(p, modeOf(repo) === m, `setting ${m}: ${modeOf(repo)}`); }
  writeFileSync(setting, 'by-name\n'); mkdirSync(join(repo, 'sub')); expect(p, modeOf(join(repo, 'sub')) === 'by-name', 'a subfolder reads the repository\'s setting');
  G(repo, ['worktree', 'add', '-q', '-b', 'wt', join(TMP, 'g13-wt')]); expect(p, modeOf(join(TMP, 'g13-wt')) === 'by-name', 'a linked worktree reads the common directory\'s setting');
  expect(p, G(repo, ['status', '--porcelain']).trim() === '', 'the setting file is seen by git status');
  for (const bad of ['nope', 'Parts', '', 'parts steps']) { writeFileSync(setting, `${bad}\n`); const r = modeOf(repo); expect(p, r.includes(setting) && r.includes('bad-delivery-mode'), `bad value "${bad}": ${r}`); }
  { const bare = join(TMP, 'g13-bare'); mkdirSync(bare); expect(p, modeOf(bare) === 'parts', `outside a repository: ${modeOf(bare)}`); }
  // -- a bad value refuses a start and names the file; with no file, and with `parts`, a start prints the same
  writeFileSync(join(repo, '.git/info/exclude'), '/ideas/\n/follow-ups/\n');
  const act = join(K, 'bin/action.mjs');
  // each start is in a session of its own (a second start in one session replaces its label), and the session's reference is masked
  const startIn = n => {
    const ref = `sess-13-${n}`, file = fixtureSession(join(TMP, `g13-sessions-${n}`), {cwd: repo, reference: ref, id: ref, states: []});
    const env = {...base, PI_SESSION_ID: ref, PI_SESSION_FILE: file, TMPDIR: join(TMP, `g13-tmp-${n}`)}, dir = A.requestDir(ref, env);
    mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), 'osgk-session-store/1\n');
    const r = spawnSync(process.execPath, [act, 'idea.intent', 'one'], {encoding: 'utf8', cwd: repo, env});
    return {status: r.status, stdout: r.stdout.split(ref).join('REF'), stderr: r.stderr};
  };
  writeFileSync(setting, 'nope\n');
  let r = startIn('bad'); expect(p, r.status === 1 && r.stderr.includes('bad-delivery-mode') && r.stderr.includes(setting), `a bad setting does not refuse a start: ${r.status} ${r.stderr.slice(0, 100)}`);
  rmSync(setting); const none = startIn('none');
  writeFileSync(setting, 'parts\n'); const parts = startIn('parts');
  expect(p, none.status === 0 && parts.status === 0 && none.stdout === parts.stdout && /^part 1 of /m.test(parts.stdout), `a start with no setting file and with "parts" differ: ${none.status}/${parts.status}`);
  rmSync(setting);
  // -- AE 4: the standing line follows RUN_LINE; check passes on the written file and fails when the line is removed
  const want = 'Run every `./osgk` command plainly: never pipe, cut or redirect its output (no `| head`, `| tail`, `| grep`, `2>&1 |`, `>` to a file). Its output is instructions that must reach you whole; a long output says how to get the rest.';
  expect(p, AB.PLAIN_LINE === want, 'the standing line is not design D2\'s, word for word');
  const af = join(TMP, 'g13-AGENTS.md'); AB.write(af); const lines = readFileSync(af, 'utf8').split('\n');
  expect(p, lines[1] === AB.RUN_LINE && lines[2] === want, 'the standing line does not follow RUN_LINE in the written block');
  expect(p, AB.check(af).ok, 'agents-block check fails on the file just written');
  writeFileSync(af, readFileSync(af, 'utf8').replace(want + '\n', '')); expect(p, !AB.check(af).ok, 'agents-block check passes with the line removed');
  const sizes = spawnSync(process.execPath, [join(K, 'bin/render.mjs'), '--sizes'], {encoding: 'utf8'});
  expect(p, /static rule text \| \d+ \| 53000 \| ok/.test(sizes.stdout), `the static text is over its limit: ${(sizes.stdout.match(/static rule text.*/) ?? [''])[0]}`);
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

// Group 14 (W3, arm 2): mode `by-name` (design D4) for the four actions.
await group(14, 'W3: mode by-name: no rule text on a card, a line for each cited rule, one part, osgk rule prints rules that `given` then counts as held', async () => {
  const p = [], doc = (await imp('bin/lib/framework.mjs')).load(K), R = await imp('bin/lib/render.mjs'), GV = await imp('bin/lib/given.mjs');
  const tpl = join(K, 'templates'), env = {TMPDIR: join(TMP, 'g14-tmp')};
  for (const action of ['idea.intent', 'idea.research', 'idea.propose-sequence', 'change.propose']) {
    const as = R.renderCard(doc, action, tpl, {}), by = R.renderCard(doc, action, tpl, {mode: 'by-name'});
    const pasted = [...as.matchAll(/^## Rule `([^`]+)` · /gm)].map(m => m[1]);   // the rules as built prints in full
    expect(p, pasted.length > 0, `${action}: as built prints no rule in full`);
    expect(p, !/^## Rule `/m.test(by) && !by.includes('# Rules in full') && by.includes('# Rules this card cites\n\n' + R.BY_NAME_SENTENCE + '\n'), `${action}: by-name prints a rule heading, "Rules in full", or lacks the heading and D4's sentence`);
    expect(p, by.split(R.BY_NAME_SENTENCE).length === 2, `${action}: D4's sentence is not printed exactly once`);
    for (const id of pasted) {
      const r = doc.rules.find(x => x.id === id);
      expect(p, by.includes(`- **${r.title}** (\`${id}\`): ${r.fields.Summary}\n`), `${action}: no line for ${id}`);
      expect(p, !by.includes(r.fields.Statement), `${action}: the Statement of ${id} is printed`);
    }
    // a start's text: one part within 40,000 bytes, and a route sees that one part
    const ref = `g14-${action}`, file = fixtureSession(join(TMP, `g14-s-${action}`), {cwd: TMP, reference: ref, id: ref, states: []}), me = {reference: ref, file};
    const d = D.deliver({reference: ref, action, make: line => by.replace('<!-- slot: run block -->', `<!-- run block -->\nrun: ${action}\n${line}`), env});
    expect(p, d.parts === 1 && d.bytes <= 40000 && d.output.startsWith('part 1 of 1, '), `${action}: not one part within 40,000 bytes: ${d.parts} parts, ${d.bytes} bytes`);
    let cc = D.cardCheck({reference: ref, action, slug: 'one', entries: GV.recordEntries(file), env});
    expect(p, !cc.ok && cc.message.includes('1 of its 1 parts') && cc.message.includes(`./osgk ${action} --part 1`) && !cc.message.includes('--part 2'), `${action}: a route with nothing read: ${cc.message?.slice(0, 120)}`);
    toolResult(file, D.partOf(ref, 1, action, env));
    cc = D.cardCheck({reference: ref, action, slug: 'one', entries: GV.recordEntries(file), env}); expect(p, cc.ok, `${action}: a route after part 1 is whole: ${cc.message}`);
    // `./osgk rule <id> <id>` prints both in full, and `given` counts both as held; a card then lists them in one line, not as cited
    const [a, b] = pasted, out = spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), 'rule', a, b], {encoding: 'utf8', env: cleanEnv()});
    expect(p, out.status === 0 && GV.printedIn(out.stdout).join() === [a, b].join(), `${action}: osgk rule ${a} ${b}: ${out.status} ${out.stderr.slice(0, 80)}`);
    toolResult(file, out.stdout);
    const g = GV.givenFromFile(file); expect(p, g.rules[a] === 'held' && g.rules[b] === 'held', `${action}: given does not count both rules as held: ${JSON.stringify(g.rules)}`);
    const again = R.renderCard(doc, action, tpl, {mode: 'by-name', given: [a, b]});
    for (const id of [a, b]) { const r = doc.rules.find(x => x.id === id); expect(p, again.includes('## Rules given in full earlier in this session') && !again.slice(0, again.indexOf('## Rules given in full earlier')).includes(`(\`${id}\`)`) , `${action}: the held rule ${id} is still listed as cited`); }
  }
  return p;
});

// Group 15 (W3, arm 3): mode `steps` (design D5) for the four actions: the outline and each step hold what D5 lists, every output is
// within 40,000 bytes, a rule is in full only at the first step that cites it, `--step` waits for the step before it (`step-not-read`),
// a route waits for the outline and every step fetched (and not for a step not fetched), and a cut `--step` is refused.
await group(15, 'W3: mode steps: the outline and each step, sizes, a rule in full once, step order, the route check, a cut --step refused', async () => {
  const p = [], FW = await imp('bin/lib/framework.mjs'), doc = FW.load(K), R = await imp('bin/lib/render.mjs'), GV = await imp('bin/lib/given.mjs');
  const tpl = join(K, 'templates'), env = {TMPDIR: join(TMP, 'g15-tmp')};
  const heads = text => [...text.matchAll(/^## Rule `([^`]+)` · /gm)].map(m => m[1]);
  const printedUnits = (action, list) => list.flatMap(u => Array.from({length: u.bodies.length}, (_, i) => D.renderUnitPart(u, u.bodies, i + 1, action)));
  for (const action of ['idea.intent', 'idea.research', 'idea.propose-sequence', 'change.propose']) {
    const a = doc.actions.find(x => x.id === action), N = a.steps.length, built = R.renderCard(doc, action, tpl, {});
    const {outline, steps} = R.renderSteps(doc, action, tpl), staticIds = new Set(R.staticItems(doc).map(x => x.id));
    // -- the outline
    expect(p, steps.length === N, `${action}: ${steps.length} steps, not ${N}`);
    expect(p, outline.startsWith('<!-- slot: run block -->\n') && outline.includes(`# Action: ${a.id} · ${a.title}\n`) && outline.includes('## Purpose\n') && outline.includes('# How to work this action\n') && outline.includes('<!-- slot: open items -->') && outline.includes('# Always-on rules\n'), `${action}: the outline lacks the run block, Purpose, How to work, the open items slot or the always-on list`);
    a.steps.forEach((s, i) => expect(p, outline.includes(`\n${i + 1}. ${s.type} \`${s.label}\` · `), `${action}: the outline has no line for step ${i + 1}`));
    expect(p, !/^ {3}- (Ref|Produces|Stop|Ask|Options):/m.test(outline) && !/^## Rule `/m.test(outline) && !/^## Template: /m.test(outline) && !outline.includes('# Facts\n'), `${action}: the outline holds a step's fields, a rule, a template or a fact`);
    expect(p, outline.includes('# Routes\n') && a.routes.every(r => outline.includes(`- **${r.name}** → ${r.to}\n`)), `${action}: the outline lacks the routes`);
    for (const r of a.routes) if (r.command) expect(p, outline.includes(`## Command \`${r.command}\` · `), `${action}: the outline lacks the command ${r.command}`);
    expect(p, outline.endsWith(`\nFetch step 1 now: ./osgk ${action} --step 1\n`), `${action}: the outline does not end with the fetch line`);
    // -- each step: its text, templates, facts, helpers, closing line
    a.steps.forEach((s, i) => {
      const t = steps[i], where = `${action} step ${i + 1}`;
      expect(p, t.startsWith(`# Step ${i + 1} of ${N} · ${s.label}\n`) && FW.stepLines(s, i).every(l => t.includes(l + '\n')), `${where}: the step's own lines are not on it`);
      for (const r of s.produces ?? []) expect(p, t.includes(`## Template: \`${r.id}\` › ${r.entry}\n`), `${where}: no template for ${r.id} › ${r.entry}`);
      for (const f of s.ref.facts) expect(p, t.includes(`## \`${f}\` · `) && t.includes(`<!-- slot: fact ${f} -->`), `${where}: fact ${f} is not on it with its slot`);
      for (const h of s.ref.helpers) expect(p, t.includes(`\`${h}\``), `${where}: helper ${h} is not on it`);
      expect(p, t.endsWith(i < N - 1 ? `\nNext: ./osgk ${action} --step ${i + 2}\n` : '\nThis was the last step; the routes are in the outline.\n'), `${where}: the closing line is wrong`);
      expect(p, !t.includes('osgk-unit'), `${where}: a marker line is in the step`);
    });
    // -- a rule is in full at one step only, and every rule the built card prints in full is in full at a step
    const inFull = steps.flatMap(heads), asBuilt = heads(built).filter(id => !staticIds.has(id));
    expect(p, new Set(inFull).size === inFull.length, `${action}: a rule is in full at two steps: ${inFull.filter((x, i) => inFull.indexOf(x) !== i)}`);
    for (const id of asBuilt) expect(p, inFull.includes(id), `${action}: ${id} is in full on the card and at no step`);
    const cites = (s, i, id) => s.ref.rules.includes(id) || R.namedRules(doc, FW.stepLines(s, i).join('\n')).includes(id);   // by Ref or by its id in the step's text
    for (const id of a.steps.flatMap(s => s.ref.rules).filter(id => !staticIds.has(id))) {   // each cited rule is in full at the first step that cites it, and not at a later one
      const first = a.steps.findIndex((s, i) => cites(s, i, id));
      expect(p, steps.findIndex(t => heads(t).includes(id)) === first, `${action}: ${id} is not in full at step ${first + 1}, the first step that cites it`);
    }
    const twice = [...new Set(a.steps.flatMap(s => s.ref.rules))].filter(id => !staticIds.has(id)).find(id => a.steps.filter((s, i) => cites(s, i, id)).length > 1);
    if (twice) { const second = a.steps.findIndex((s, i) => cites(s, i, twice) && i > a.steps.findIndex((x, j) => cites(x, j, twice))); expect(p, steps[second].includes(`(\`${twice}\`): `) && !heads(steps[second]).includes(twice), `${action}: ${twice}, cited again at step ${second + 1}, is not one line there`); }
    // -- a held rule is a line at its first step, not in full
    const held = asBuilt[0], hs = R.renderSteps(doc, action, tpl, {given: [held]});
    expect(p, !hs.steps.some(t => heads(t).includes(held)) && hs.steps.some(t => t.includes('## Rules given in full earlier in this session') && t.includes(`(\`${held}\`): `)), `${action}: a held rule ${held} is still in full or has no line`);
    // -- sizes: the outline is one part; no printed output is over 40,000 bytes or 1,500 lines; the parts rejoin to the step
    const ref = `g15-${action}`, file = fixtureSession(join(TMP, `g15-s-${action}`), {cwd: TMP, reference: ref, id: ref, states: []});
    const d = D.deliverSteps({reference: ref, action, steps: N, env, make: line => D.stepsText(outline.replace('<!-- slot: run block -->', `<!-- run block -->\nrun: ${action}\n${line}`), steps)});
    expect(p, d.parts === N && d.text.includes(`\ndelivery: outline and ${N} steps\n`) && d.output.startsWith(`outline of ${action}, `) && d.output.endsWith(`start the action again plainly: ./osgk ${action} <idea slug>\n`), `${action}: the start does not print the outline, or the run block's delivery line is wrong`);
    const units = D.unitsOf(d.text);
    expect(p, units.steps.length === N && units.steps.every((t, i) => t === steps[i]) && units.outline.startsWith('<!-- run block -->'), `${action}: the card file does not hold the outline and the steps as made`);
    const dir = A.requestDir(ref, env), list = [{name: 'the outline', step: 0, of: N, bodies: D.splitBodies(units.outline)}, ...units.steps.map((t, i) => ({name: `step ${i + 1}`, step: i + 1, of: N, bodies: D.splitBodies(t)}))];
    expect(p, list[0].bodies.length === 1, `${action}: the outline is more than one part`);
    for (const t of printedUnits(action, list)) expect(p, Buffer.byteLength(t) <= D.MAX_BYTES && t.split('\n').length - 1 <= D.MAX_LINES, `${action}: an output is over 40,000 bytes or 1,500 lines`);
    list.slice(1).forEach(u => expect(p, u.bodies.join('') === units.steps[u.step - 1], `${action}: the parts of step ${u.step} do not rejoin to it`));
    // -- step order: step n waits for step n-1 whole (every part of it)
    const stepOut = (n, k = 1, entries = null) => D.stepOf({reference: ref, action, n, k, entries, place: 'x', env});
    const rec = () => GV.recordEntries(file);
    expect(p, stepOut(1).output === D.renderUnitPart(list[1], list[1].bodies, 1, action), `${action}: --step 1 does not print step 1 as the card file has it`);
    if (N > 2) {
      let r = stepOut(3, 1, rec()); expect(p, r.refused?.startsWith('step-not-read (retry-safe): step 3 waits for step 2') && r.refused.includes(`./osgk ${action} --step 2`), `${action}: --step 3 before step 2 is not refused step-not-read: ${r.refused?.slice(0, 100)}`);
      const all2 = printedUnits(action, [list[2]]);
      const cut = all2[0].split('\n'); toolResult(file, cut.slice(0, Math.floor(cut.length / 2)).join('\n'));   // step 2 cut
      r = stepOut(3, 1, rec()); expect(p, !!r.refused && /of \d+ lines/.test(r.refused), `${action}: --step 3 after a cut step 2 is not refused with the lines seen: ${r.refused?.slice(0, 100)}`);
      for (const t of all2) toolResult(file, t);
      r = stepOut(3, 1, rec()); expect(p, !r.refused && r.output === D.renderUnitPart(list[3], list[3].bodies, 1, action), `${action}: --step 3 is refused after step 2 is whole: ${r.refused}`);
      r = D.stepOf({reference: ref, action, n: 3, entries: null, place: 'x', env}); expect(p, r.refused?.startsWith('no-session-record (stop)'), `${action}: --step 3 with no record: ${r.refused?.slice(0, 80)}`);
    }
    expect(p, (() => { try { stepOut(N + 1); } catch (e) { return e.message.startsWith(`no step ${N + 1}`); } })(), `${action}: a step past the last is not refused`);
    expect(p, (() => { try { D.partOf(ref, 1, action, env); } catch (e) { return e.message.includes('steps'); } })(), `${action}: --part on a steps card is not refused`);
    // -- the route check: the outline whole; a printed step whole; a step not fetched does not block it
    const rfile = fixtureSession(join(TMP, `g15-r-${action}`), {cwd: TMP, reference: ref, id: ref, states: []}), chk = () => D.cardCheck({reference: ref, action, slug: 'one', entries: GV.recordEntries(rfile), env});
    let cc = chk(); expect(p, !cc.ok && cc.message.startsWith('card-not-read (retry-safe)') && cc.message.includes('the outline: not in the session') && cc.message.includes(`./osgk ${action} one`), `${action}: a route with nothing read: ${cc.message?.slice(0, 120)}`);
    const ocut = d.output.split('\n'); toolResult(rfile, ocut.slice(0, 20).join('\n'));
    cc = chk(); expect(p, !cc.ok && /the outline: 20 of \d+ lines/.test(cc.message), `${action}: a cut outline: ${cc.message?.slice(0, 120)}`);
    toolResult(rfile, d.output); cc = chk(); expect(p, cc.ok, `${action}: a route with the outline whole and no step fetched is refused (an early route): ${cc.message}`);
    const s1 = printedUnits(action, [list[1]]);
    toolResult(rfile, s1[0].split('\n').slice(0, 30).join('\n'));
    cc = chk(); expect(p, !cc.ok && cc.message.includes('step 1') && cc.message.includes(`./osgk ${action} --step 1`) && !cc.message.includes('step 2'), `${action}: a route with step 1 cut: ${cc.message?.slice(0, 160)}`);
    for (const t of s1) toolResult(rfile, t); cc = chk(); expect(p, cc.ok, `${action}: a route after step 1 is whole is refused: ${cc.message}`);
    // a compaction does not undo a whole output; a route call's own result holds it too
    expect(p, D.cardCheck({reference: ref, action, slug: 'one', entries: null, place: 'x', env}).message?.startsWith('no-session-record (stop)'), `${action}: no record is not refused no-session-record`);
  }
  // -- a real start in mode steps, and the commands through `action.mjs`
  const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|BASH_ENV$|ENV$|BASH_FUNC_)/.test(k)));
  const repo = scratchRepo(join(TMP, 'g15-repo')), ref = 'sess-15', file = fixtureSession(join(TMP, 'g15-sessions'), {cwd: repo, reference: ref, id: ref, states: []});
  writeFileSync(join(repo, '.git/info/exclude'), '/ideas/\n/follow-ups/\n'); writeFileSync(join(repo, '.git', 'osgk-delivery-mode'), 'steps\n');
  const cenv = {...base, PI_SESSION_ID: ref, PI_SESSION_FILE: file, TMPDIR: join(TMP, 'g15-tmp2')}, cdir = A.requestDir(ref, cenv);
  mkdirSync(cdir, {recursive: true}); writeFileSync(join(cdir, 'ready'), 'osgk-session-store/1\n');
  const act = join(K, 'bin/action.mjs'), run = args => spawnSync(process.execPath, [act, ...args], {encoding: 'utf8', cwd: repo, env: cenv});
  let r = run(['idea.intent', 'one']);
  expect(p, r.status === 0 && /^outline of idea\.intent, \d+ lines: /m.test(r.stdout) && r.stdout.includes('delivery: outline and 7 steps') && r.stdout.includes('Fetch step 1 now: ./osgk idea.intent --step 1') && !r.stdout.includes('# Rules in full') && !r.stdout.includes('osgk-unit') && !r.stdout.includes('<!-- slot'), `a start in steps mode: ${r.status} ${r.stderr.slice(0, 100)} ${r.stdout.slice(0, 100)}`);
  toolResult(file, r.stdout);
  r = run(['idea.intent', '--step', '3']); expect(p, r.status === 1 && r.stderr.startsWith('step-not-read (retry-safe): step 3 waits for step 2'), `--step 3 first through the command: ${r.status} ${r.stderr.slice(0, 120)}`);
  r = run(['idea.intent', '--step', '1']); expect(p, r.status === 0 && r.stdout.startsWith('step 1 of 7, ') && r.stdout.includes('# Step 1 of 7 · read-context') && r.stdout.includes('# Facts') && !r.stdout.includes('<!-- slot: fact project.inventory -->'), `--step 1 through the command: ${r.status} ${r.stderr.slice(0, 120)}`);
  toolResult(file, r.stdout); const s2 = run(['idea.intent', '--step', '2']); expect(p, s2.status === 0 && s2.stdout.startsWith('step 2 of 7, '), `--step 2 after step 1 whole: ${s2.status} ${s2.stderr.slice(0, 120)}`);
  r = run(['idea.intent', '--step', '9']); expect(p, r.status === 1 && r.stderr.startsWith('no-step (stop): no step 9'), `--step 9: ${r.status} ${r.stderr.slice(0, 100)}`);
  r = run(['idea.intent', '--step', 'x']); expect(p, r.status === 2, `--step x: ${r.status}`);
  r = run(['idea.intent', '--part', '1']); expect(p, r.status === 1 && r.stderr.includes('delivered in steps'), `--part on a steps card: ${r.status} ${r.stderr.slice(0, 100)}`);
  // a cut --step prints only the refusal and exits non-zero; the same for a start, which stays as the other modes' (group 4)
  const q = a => `'${a.replace(/'/g, `'\\''`)}'`, OC = 'output-cut (retry-safe): this command prints instructions that must reach you whole, and its output was going to ';
  for (const [tail, where, piped] of [['| head -3', '"head"', true], ['> /dev/null', 'the null device', false]]) {
    const c = spawnSync('bash', ['-c', `${q(process.execPath)} ${q(act)} idea.intent --step 1 ${tail}; echo "status=\${PIPESTATUS[0]}" >&2`], {encoding: 'utf8', cwd: repo, env: cenv});
    const line = `${OC}${where}. Nothing was started, written or committed. Run it again plainly, with no pipe and no redirect: ./osgk idea.intent --step 1`;
    expect(p, c.stderr.split('\n').includes(line) && (!piped || c.stdout.trim() === line) && /status=[1-9]/.test(c.stderr), `--step 1 ${tail}: not refused output-cut: ${c.stdout.slice(0, 80)} | ${c.stderr.slice(0, 100)}`);
  }
  return p;
});

// Group 16 (W3, arm 4): mode `harness` (design D6): the card, the request file, the extension's one send, `given` reading the message,
// the route check while a request is left and after the message or the `osgk rule` fallback.
await group(16, 'W3: mode harness: the card sentence, rules-<n>.json, the one osgk.rules send, given reads it, the route check and its fallback', async () => {
  const p = [], FW = await imp('bin/lib/framework.mjs'), doc = FW.load(K), R = await imp('bin/lib/render.mjs'), GV = await imp('bin/lib/given.mjs');
  const tpl = join(K, 'templates'), env = {TMPDIR: join(TMP, 'g16-tmp')};
  const {default: sessionStore} = await import(pathToFileURL(join(K, 'pi/session-store.js')).href);
  for (const action of ['idea.intent', 'idea.research', 'idea.propose-sequence', 'change.propose']) {
    const cited = [], hc = R.renderCard(doc, action, tpl, {mode: 'harness', cited}), bn = R.renderCard(doc, action, tpl, {mode: 'by-name'});
    expect(p, hc.split(R.HARNESS_SENTENCE).length === 2 && !hc.includes(R.BY_NAME_SENTENCE) && !/^## Rule `/m.test(hc), `${action}: the harness card lacks D6's sentence once, or prints a rule`);
    expect(p, hc === bn.replace(R.BY_NAME_SENTENCE, R.HARNESS_SENTENCE), `${action}: the harness card is not the by-name card with D6's sentence`);
    expect(p, cited.length > 0 && D.citedIds(hc).join() === cited.join(), `${action}: the ids the card lists (${D.citedIds(hc)}) are not the ones it cites (${cited})`);
    expect(p, cited.every(id => { const r = doc.rules.find(x => x.id === id); return !hc.includes(r.fields.Statement); }), `${action}: a Statement is on the card`);
    const msg = R.rulesMessage(doc, cited); let total = Buffer.byteLength(msg); expect(p, msg.startsWith('osgk rules\n\n## Rule `') && total < 94000, `${action}: the message is ${total} bytes`);
    expect(p, GV.printedIn(msg).join() === cited.join(), `${action}: printedIn does not find the rules in the message`);
    // a start: the card, then the request
    const ref = `g16-${action}`, file = fixtureSession(join(TMP, `g16-s-${action}`), {cwd: TMP, reference: ref, id: ref, states: []});
    const d = D.deliver({reference: ref, action, make: line => hc.replace('<!-- slot: run block -->', `<!-- run block -->\nrun: ${action}\n${line}`), env});
    const dir = A.requestDir(ref, env), name = D.writeRulesRequest(ref, d.name, doc, cited, env);
    expect(p, name === `rules-${d.name.match(/\d+/)[0]}.json` && JSON.parse(readFileSync(join(dir, name), 'utf8')).text === msg, `${action}: the request is ${name}`);
    // the route is refused while the request is left, and names the fallback
    toolResult(file, D.partOf(ref, 1, action, env));
    let cc = D.cardCheck({reference: ref, action, slug: 'one', entries: GV.recordEntries(file), env});
    expect(p, !cc.ok && cc.message.startsWith('card-not-read') && cc.message.includes(`./osgk rule ${cited.join(' ')}`) && cc.message.includes(name), `${action}: a route with the request left: ${cc.message?.slice(0, 140)}`);
    // the extension sends the one message, with that text, and deletes the request
    const sent = [], hs = {};
    sessionStore({on: (e, h) => { hs[e] = h; }, appendEntry() {}, setSessionName() {}, sendMessage: (m, o) => sent.push([m, o])}, {TMPDIR: env.TMPDIR, PASEO_AGENT_ID: ref});
    const r0 = await hs.tool_result({content: [{type: 'text', text: 'out'}]}, {sessionManager: {getSessionId: () => ref, getEntries: () => []}});
    expect(p, sent.length === 1 && sent[0][0].customType === 'osgk.rules' && sent[0][0].content === msg && sent[0][1].deliverAs === 'steer' && !existsSync(join(dir, name)) && r0 === undefined, `${action}: the extension's send: ${sent.length} sent, request ${existsSync(join(dir, name)) ? 'left' : 'deleted'}`);
    // without the message in the record the route still refuses; with it, it passes, and given counts the rules as held
    cc = D.cardCheck({reference: ref, action, slug: 'one', entries: GV.recordEntries(file), env});
    expect(p, !cc.ok && cc.message.includes(`./osgk rule ${cited.join(' ')}`), `${action}: a route before the message is in the record: ${cc.message?.slice(0, 120)}`);
    appendFileSync(file, JSON.stringify({type: 'custom_message', customType: 'osgk.rules', content: sent[0][0].content, display: false, id: 'cm1', parentId: 'tr2'}) + '\n');
    cc = D.cardCheck({reference: ref, action, slug: 'one', entries: GV.recordEntries(file), env}); expect(p, cc.ok, `${action}: a route after the message: ${cc.message}`);
    const g = GV.givenFromFile(file); expect(p, cited.every(id => g.rules[id] === 'held'), `${action}: given does not count the message's rules as held: ${JSON.stringify(g.rules)}`);
    expect(p, R.renderCard(doc, action, tpl, {mode: 'harness', given: cited}).includes('## Rules given in full earlier in this session'), `${action}: a held rule is listed again as cited`);
    // the fallback: a request left and `./osgk rule <ids>` printed whole is enough
    const ref2 = `${ref}-fb`, file2 = fixtureSession(join(TMP, `g16-s2-${action}`), {cwd: TMP, reference: ref2, id: ref2, states: []});
    const d2 = D.deliver({reference: ref2, action, make: line => hc.replace('<!-- slot: run block -->', `<!-- run block -->\nrun: ${action}\n${line}`), env});
    D.writeRulesRequest(ref2, d2.name, doc, cited, env); toolResult(file2, D.partOf(ref2, 1, action, env));
    cc = D.cardCheck({reference: ref2, action, slug: 'one', entries: GV.recordEntries(file2), env}); expect(p, !cc.ok, `${action}: the fallback case starts refused`);
    const out = spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), 'rule', ...cited], {encoding: 'utf8', env: cleanEnv()}); toolResult(file2, out.stdout);
    cc = D.cardCheck({reference: ref2, action, slug: 'one', entries: GV.recordEntries(file2), env});
    expect(p, cc.ok || /rules have not reached/.test(cc.message) && !/not whole/.test(cc.message), `${action}: after the fallback: ${cc.message?.slice(0, 160)}`);
    // the request is still left, so the check names it; once the extension has sent it (or it is gone), the printed rules are enough
    rmSync(join(A.requestDir(ref2, env), `rules-${d2.name.match(/\d+/)[0]}.json`), {force: true});
    cc = D.cardCheck({reference: ref2, action, slug: 'one', entries: GV.recordEntries(file2), env}); expect(p, cc.ok, `${action}: the fallback does not pass the route: ${cc.message?.slice(0, 160)}`);
  }
  // the extension: a request it cannot send is renamed, the result gains one line; other requests are untouched; nothing else is sent
  const d = join(TMP, 'g16-ext'), envx = {TMPDIR: d, PASEO_AGENT_ID: 'agent-g16'}, dirx = A.requestDir('agent-g16', envx), sent = [], hs = {};
  mkdirSync(dirx, {recursive: true}); writeFileSync(join(dirx, 'rules-1.json'), '{not json'); writeFileSync(join(dirx, 'rules-2.json'), JSON.stringify({ids: ['x'], text: 'osgk rules\n\nbody'}));
  sessionStore({on: (e, h) => { hs[e] = h; }, appendEntry() {}, setSessionName() {}, sendMessage: (m, o) => sent.push([m, o])}, envx);
  const r = await hs.tool_result({content: [{type: 'text', text: 'out'}]}, {sessionManager: {getSessionId: () => 'x', getEntries: () => []}});
  expect(p, sent.length === 1 && existsSync(join(dirx, 'rules-1.failed')) && !existsSync(join(dirx, 'rules-2.json')) && r.content.length === 2 && /rules of the card were not sent/.test(r.content[1].text), 'a request that cannot be sent is not renamed and reported');
  return p;
});

rmSync(TMP, {recursive: true, force: true});
console.log(failures ? `${failures} problem${failures > 1 ? 's' : ''}` : '0 problems');
process.exit(failures ? 1 : 0);
