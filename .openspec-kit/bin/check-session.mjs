// Checks for the v2 session, the record of rules held, the entry point, the static block, the install and the test
// environment (design D13). Needs no model, no Paseo daemon and no network: Paseo is a stub (OSGK_PASEO_CLI), Pi's API a
// stand-in, and every file is made in a temporary folder that is removed at the end.
// Usage: node bin/check-session.mjs [<group number>…]   Exit 1 on any problem.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, existsSync, rmSync, chmodSync, cpSync, realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {writeRecord, appendRecord} from './check-lib/session-record.mjs';
import {spawnSync, spawn} from 'node:child_process';
import {makeTemplate, copyTemplate} from './check-lib/scratch.mjs';

// C6 D7: the not-built cases use one test-only action id outside ACTIONS, appended to the framework document it loads.
{ const {testActionSection} = await import('./lib/framework.mjs'); const d = mkdtempSync(join(tmpdir(), 'osgk-test-action-')), f = join(d, 'actions.md');
  writeFileSync(f, testActionSection(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'framework.md'), 'utf8'))); process.env.OSGK_TEST_FRAMEWORK_APPEND = f;
  process.on('exit', () => rmSync(d, {recursive: true, force: true})); }

// A fixture CLI runs under the same node as the check, so it needs no `node` on PATH (design D4: every group
// builds what it reads).
const SHEBANG = `#!${process.execPath}`;
const K = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2).map(Number).filter(Boolean);
const TMP = mkdtempSync(join(tmpdir(), 'osgk-check-session-'));
// Pi's session files are read from an empty fixture folder, never the real ~/.pi/agent/sessions (thousands of files): the default of every group, which a group's own PI_CODING_AGENT_SESSION_DIR replaces.
const FAKE_SESSIONS = join(TMP, 'pi-sessions'); mkdirSync(FAKE_SESSIONS, {recursive: true}); process.env.PI_CODING_AGENT_SESSION_DIR = FAKE_SESSIONS;
let failures = 0;
const results = [];
async function group(n, name, fn) {
  if (only.length && !only.includes(n)) return;
  let problems;
  try { problems = (await fn()) ?? []; } catch (e) { problems = [`threw: ${e.stack?.split('\n').slice(0, 3).join(' | ') ?? e.message}`]; }
  failures += problems.length;
  results.push(n);
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${n}. ${name}${problems.length ? ` (${problems.length})` : ''}`);
  for (const p of problems) console.log(`       ${p}`);
}
const expect = (problems, ok, what) => { if (!ok) problems.push(what); };

// A Pi session file: a header, a few messages, and osgk.session entries (one on an abandoned branch).
export function fixtureSession(dir, {cwd = '/proj', reference = 'agent-1', states = [], abandoned = null, id = 'sess-1'} = {}) {
  mkdirSync(dir, {recursive: true});
  const lines = [{type: 'session', version: 3, id, timestamp: '2026-11-18T00:00:00.000Z', cwd}];
  let parent = null, n = 0;
  const add = e => { const id = `e${++n}`; lines.push({...e, id, parentId: parent}); parent = id; return id; };
  add({type: 'message', message: {role: 'user', content: 'hello'}});
  const fork = add({type: 'message', message: {role: 'assistant', content: [{type: 'text', text: 'hi'}]}});
  if (abandoned) { add({type: 'custom', customType: 'osgk.session', data: {schema: 'osgk-session/v1', reference, ...abandoned}}); parent = fork; }
  for (const s of states) add({type: 'custom', customType: 'osgk.session', data: {schema: 'osgk-session/v1', reference, ...s}});
  add({type: 'message', message: {role: 'user', content: 'next'}});
  const file = join(dir, `2026-11-18T00-00-00-000Z_${id}.jsonl`);
  writeFileSync(file, lines.map(l => JSON.stringify(l)).join('\n') + '\n');
  return file;
}
// A stub `paseo`: answers from a JSON file of agents, and logs each call. Hangs when the file says so.
export function stubPaseo(dir, agents = {}) {
  mkdirSync(dir, {recursive: true});
  const data = join(dir, 'agents.json'), log = join(dir, 'calls.log'), bin = join(dir, 'paseo');
  writeFileSync(data, JSON.stringify(agents));
  writeFileSync(bin, `${SHEBANG}
const fs=require('fs');const a=process.argv.slice(2);fs.appendFileSync(${JSON.stringify(log)},JSON.stringify(a)+'\\n');
const d=JSON.parse(fs.readFileSync(${JSON.stringify(data)},'utf8'));
if(d.__fail&&a[0]===d.__fail){console.error('stub failure');process.exit(1)}
const ag=Object.values(d).filter(x=>x&&x.id);
const lab=i=>a[i+1];
if(a[0]==='inspect'){const x=d[a[1]];if(!x){console.error('not found');process.exit(1)}console.log(JSON.stringify({Id:x.id,Name:x.name,Provider:'pi',Model:'m',Thinking:'low',Status:x.status||'idle',Archived:!!x.archived,Cwd:x.cwd,ParentAgentId:x.parent||null}));process.exit(0)}
if(a[0]==='ls'){let l=ag;const i=a.indexOf('--label');if(i>=0){const [k,v]=lab(i).split('=');l=l.filter(x=>(x.labels||{})[k]===v)}console.log(JSON.stringify(l.map(x=>({id:x.id,name:x.name,status:x.status||'idle',cwd:x.cwd}))));process.exit(0)}
if(a[0]==='logs'){const x=d[a[1]];console.log(x&&x.reply||'');process.exit(0)}
if(a[0]==='agent'&&a[1]==='update'){const x=d[a[2]]||(d[a[2]]={id:a[2],labels:{}});for(let i=3;i<a.length;i++){if(a[i]==='--name')x.name=a[++i];else if(a[i]==='--label'){const [k,...v]=a[++i].split('=');(x.labels=x.labels||{})[k]=v.join('=')}}fs.writeFileSync(${JSON.stringify(data)},JSON.stringify(d));console.log('updated');process.exit(0)}
console.error('stub: unknown call');process.exit(2);
`);
  chmodSync(bin, 0o755);
  return {bin, log, data, calls: () => existsSync(log) ? readFileSync(log, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse) : [], agents: () => JSON.parse(readFileSync(data, 'utf8'))};
}
// The checker's own environment without the calling session's variables (a session's PI_, PASEO_ and OSGK_ never reach a test).
export const cleanEnv = (env = {}) => ({...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k) || k === 'OSGK_TEST_FRAMEWORK_APPEND')), PI_CODING_AGENT_SESSION_DIR: FAKE_SESSIONS, ...env});
export function node(script, args, {env = {}, cwd = TMP, input} = {}) {
  const r = spawnSync(process.execPath, [join(K, script), ...args], {encoding: 'utf8', cwd, input, env: cleanEnv(env)});
  return {status: r.status, out: r.stdout, err: r.stderr};
}

const adapterUrl = pathToFileURL(join(K, 'bin/lib/session-adapter.mjs')).href;
const A = await import(adapterUrl);

// Group 1: the adapter's storage, and the session-label command (design D5, D6).
await group(1, 'the label: shape, name, show, set and clear against a fixture session file and a request folder', async () => {
  const p = [], env = {TMPDIR: join(TMP, 'g1-tmp')};
  mkdirSync(env.TMPDIR, {recursive: true});
  const file = fixtureSession(join(TMP, 'g1'), {reference: 'agent-1', abandoned: {label: {mode: 'DIRECT', scope: 'old'}}, states: [{label: {mode: 'OPERATE', operation: 'first'}, profile: 'planner', startedBy: null}]});
  const me = {adapter: 'pi', reference: 'agent-1', file};
  expect(p, A.storedState(file)?.label?.operation === 'first', 'storedState does not read the last entry of the current branch');
  expect(p, A.currentBranch(A.readEntries(file)).every(e => e.data?.label?.scope !== 'old'), 'the abandoned branch is read');
  expect(p, A.currentState(me, env).pending === false, 'a state with no request reads as pending');
  A.store(me, {label: {mode: 'DIRECT', scope: 'x'}}, {name: 'DIRECT · x', env});
  const cur = A.currentState(me, env);
  expect(p, cur.pending && cur.state.label.scope === 'x' && cur.state.reference === 'agent-1' && cur.state.schema === 'osgk-session/v1', 'a pending request is not read before the file');
  const dir = A.requestDir('agent-1', env);
  expect(p, (readdirSync(join(dir, '..')).length === 1) && ((spawnSync('stat', ['-c', '%a', dir], {encoding: 'utf8'}).stdout.trim()) === '700'), 'the request folder is not private');
  expect(p, A.caller({PASEO_AGENT_ID: 'a', PI_SESSION_ID: 'b', PI_SESSION_FILE: 'f'}).reference === 'a' && A.caller({PI_SESSION_ID: 'b'}).adapter === 'pi' && A.caller({}).reference === null, 'the reference is not PASEO_AGENT_ID, else PI_SESSION_ID');
  const stub = stubPaseo(join(TMP, 'g1-paseo'));
  A.store({adapter: 'paseo', reference: 'agent-2'}, {label: {mode: 'GOVERNED', target: 'idea a,b', action: 'idea.intent'}, profile: 'planner'}, {name: 'n', env: {...env, OSGK_PASEO_CLI: stub.bin}});
  const ag = stub.agents()['agent-2'];
  expect(p, ag?.name === 'n' && ag.labels['osgk-target'] === 'idea-a-b' && ag.labels['osgk-profile'] === 'planner' && ag.labels['osgk-mode'] === 'GOVERNED', 'storing by reference does not copy the name and labels to Paseo');
  const failing = stubPaseo(join(TMP, 'g1-paseo-fail'), {__fail: 'agent'});
  const w = A.store({adapter: 'paseo', reference: 'agent-3'}, {label: null}, {env: {...env, OSGK_PASEO_CLI: failing.bin}});
  expect(p, /not written/.test(w.warning ?? '') && existsSync(w.request), 'a failed Paseo copy fails the write or is not reported');
  return p.concat(await labelCommandProblems(env));
});

// Filled in by session-label's checks (task 2.2).
async function labelCommandProblems(env) {
  const p = [], file = fixtureSession(join(TMP, 'g1-cmd'), {reference: 'ses-1', id: 'ses-1'});
  const run = (args, extra = {}, input) => node('bin/session-label.mjs', args, {env: {...env, PI_SESSION_ID: 'ses-1', PI_SESSION_FILE: file, ...extra}, input});
  const first = s => s.split('\n\nContract')[0].trim();
  let r = run(['show']);
  expect(p, r.status === 0 && first(r.out) === 'no label' && /Contract \(framework\.md, command session-label\):/.test(r.out), `show with no label: ${r.status} ${first(r.out)}`);
  r = run(['set', 'mode: DIRECT', 'scope: fix the typo']);
  expect(p, r.status === 1 && /^session-store-missing \(stop\)/.test(r.err), `set with no ready file is not refused: ${r.err.split('\n')[0]}`);
  mkdirSync(A.requestDir('ses-1', env), {recursive: true}); writeFileSync(join(A.requestDir('ses-1', env), 'ready'), 'x');
  r = run(['set', 'mode: DIRECT', 'scope: fix the typo']);
  expect(p, r.status === 0 && first(r.out) === 'replaced:\nno label\nnow:\nmode: DIRECT\nscope: fix the typo', `set prints: ${first(r.out)}`);
  const req = A.pendingRequests('ses-1', env).at(-1);
  expect(p, req?.name === 'DIRECT · fix the typo' && req.state.label.scope === 'fix the typo' && req.state.reference === 'ses-1', 'set leaves no request with the state and the name');
  r = run(['show']);
  expect(p, first(r.out) === 'mode: DIRECT\nscope: fix the typo', 'show does not read the pending request before the file');
  r = run(['set'], {}, 'mode: GOVERNED\ntarget: idea export-formats\naction: idea.research\n');
  expect(p, r.status === 0 && first(r.out).startsWith('replaced:\nmode: DIRECT\nscope: fix the typo\nnow:\nmode: GOVERNED'), 'set from standard input does not print the label it replaces');
  r = run(['clear']);
  expect(p, r.status === 0 && first(r.out) === 'replaced:\nmode: GOVERNED\ntarget: idea export-formats\naction: idea.research', `clear prints: ${first(r.out)}`);
  const cleared = A.pendingRequests('ses-1', env).at(-1);
  expect(p, cleared.state.label === null && !cleared.name && cleared.state.name === 'idea.research · idea export-formats', 'clear changes the name or stores a label');
  const pendingBefore = JSON.stringify(A.pendingRequests('ses-1', env)), fileBefore = readFileSync(file, 'utf8');
  for (const v of ['set', 'clear']) {
    r = run([v, '--help']);
    expect(p, r.status === 0 && r.out.startsWith('usage: ') && /Contract \(framework\.md, command session-label\):/.test(r.out), `${v} --help does not print the usage: ${r.status} ${first(r.out)}`);
  }
  expect(p, JSON.stringify(A.pendingRequests('ses-1', env)) === pendingBefore && readFileSync(file, 'utf8') === fileBefore, 'set --help or clear --help changes the stored state or the request folder');
  for (const [lines, code] of [[['scope: x'], 'the first line must be mode'], [['mode: READ-ONLY'], 'mode must be'], [['mode: DIRECT'], 'needs exactly'], [['mode: GOVERNED', 'target: export', 'action: a'], 'target must be'], [['mode: DIRECT', 'scope x'], 'not a "key: value" line: scope x']]) {
    r = run(['set', ...lines]);
    expect(p, r.status === 1 && r.err.startsWith('bad-label (retry-safe): ') && r.err.split('\n')[0].includes(code), `bad label ${JSON.stringify(lines)}: ${r.err.split('\n')[0]}`);
  }
  r = node('bin/session-label.mjs', ['show'], {env});
  expect(p, r.status === 1 && /^no-session \(stop\)/.test(r.err), 'no reference is not refused as no-session');
  r = run(['set', 'mode: DIRECT', `scope: ${'x'.repeat(200)}`]);
  expect(p, A.pendingRequests('ses-1', env).at(-1).name.length === 120, 'the name is not cut to 120 characters');
  const stub = stubPaseo(join(TMP, 'g1-label-paseo'));
  r = run(['set', 'mode: GOVERNED', 'target: change add-export', 'action: review.planning'], {PASEO_AGENT_ID: 'ses-1', OSGK_PASEO_CLI: stub.bin});
  const ag = stub.agents()['ses-1'];
  expect(p, r.status === 0 && ag?.name === 'review.planning · change add-export' && ag.labels['osgk-action'] === 'review.planning', 'the Paseo copy of the name and labels is not written');
  const bad = stubPaseo(join(TMP, 'g1-label-paseo-bad'), {__fail: 'agent'});
  r = run(['set', 'mode: OPERATE', 'operation: release'], {PASEO_AGENT_ID: 'ses-1', OSGK_PASEO_CLI: bad.bin});
  expect(p, r.status === 0 && /not written/.test(r.out), 'a failed Paseo copy fails the write or is not reported');
  r = run(['frob']);
  expect(p, r.status === 2, 'an unknown verb does not exit 2');
  const {sessionName} = await import(pathToFileURL(join(K, 'bin/lib/label.mjs')).href);
  expect(p, sessionName({mode: 'GOVERNED', target: 'idea a', action: 'idea.intent'}, 'planner') === 'planner · idea.intent · idea a' && sessionName({mode: 'GOVERNED', target: 'change b', action: 'change.execute'}) === 'change.execute · change b' && sessionName({mode: 'OPERATE', operation: 'o'}) === 'OPERATE · o', 'the name is not built as F says');
  return p;
}

// Group 2: the extension, loaded with a stand-in for Pi's API.
await group(2, 'the extension: requests applied in order, entry and name set, a failed request reported, nothing else called', async () => {
  const p = [], env = {TMPDIR: join(TMP, 'g2-tmp'), PASEO_AGENT_ID: 'agent-x'};
  const {default: sessionStore, FAILED, VERSION} = await import(pathToFileURL(join(K, 'pi/session-store.js')).href);
  const calls = [], handlers = {};
  const pi = new Proxy({}, {get: (_t, k) => {
    if (k === 'on') return (ev, h) => { handlers[ev] = h; };
    if (k === 'appendEntry') return (t, d) => calls.push(['appendEntry', t, d]);
    if (k === 'setSessionName') return n => calls.push(['setSessionName', n]);
    if (k === 'then') return undefined;
    calls.push(['other', String(k)]); return () => {};
  }});
  sessionStore(pi, env);
  const ctx = {sessionManager: {getSessionId: () => 'pi-id', getEntries: () => [{type: 'custom', customType: 'osgk.session', data: {}}]}};   // a session with a state: D8 stores none
  expect(p, ['session_start', 'before_agent_start', 'tool_result', 'session_shutdown'].every(e => handlers[e]), 'an event handler is missing');
  await handlers.session_start({}, ctx);
  const dir = A.requestDir('agent-x', env);
  expect(p, readFileSync(join(dir, 'ready'), 'utf8').trim() === VERSION, 'session_start writes no ready file with the version');
  expect(p, A.isReady('agent-x', env), 'isReady does not see the ready file');
  A.leaveRequest('agent-x', {state: {label: {mode: 'DIRECT', scope: 'one'}}, name: 'DIRECT · one'}, env);
  A.leaveRequest('agent-x', {state: {label: null}}, env);
  const r1 = await handlers.tool_result({content: [{type: 'text', text: 'out'}]}, ctx);
  expect(p, r1 === undefined, 'a tool result is changed when every request applies');
  expect(p, JSON.stringify(calls) === JSON.stringify([['appendEntry', 'osgk.session', {label: {mode: 'DIRECT', scope: 'one'}}], ['setSessionName', 'DIRECT · one'], ['appendEntry', 'osgk.session', {label: null}]]),
    `requests are not applied in order as entry then name: ${JSON.stringify(calls)}`);
  expect(p, A.pendingRequests('agent-x', env).length === 0, 'an applied request is not deleted');
  writeFileSync(join(dir, '0000000000000009.json'), '{not json');
  const r2 = await handlers.tool_result({content: [{type: 'text', text: 'out'}]}, ctx);
  expect(p, r2?.content?.at(-1)?.text === FAILED && r2.content[0].text === 'out', 'a request that cannot be applied does not add the failure line');
  expect(p, existsSync(join(dir, '0000000000000009.failed')), 'a failed request is not kept as .failed');
  A.leaveRequest('agent-x', {state: {label: {mode: 'OPERATE', operation: 'o'}}}, env);
  await handlers.before_agent_start({}, ctx);
  expect(p, calls.length === 4, 'before_agent_start does not apply a request');
  await handlers.session_shutdown({}, ctx);
  expect(p, !existsSync(join(dir, 'ready')), 'session_shutdown does not remove ready');
  expect(p, !calls.some(c => c[0] === 'other'), `the extension called something else: ${calls.filter(c => c[0] === 'other').map(c => c[1])}`);
  const src = readFileSync(join(K, 'pi/session-store.js'), 'utf8');
  expect(p, !/registerTool|registerCommand|sendMessage\(/.test(src), 'the extension registers or sends something');
  const calls2 = [], h2 = {};
  sessionStore({on: (e, h) => { h2[e] = h; }, appendEntry: () => calls2.push(1), setSessionName: () => {}}, {TMPDIR: env.TMPDIR});
  await h2.session_start({}, ctx);
  expect(p, existsSync(join(A.requestDir('pi-id', env), 'ready')), 'without PASEO_AGENT_ID the reference is not the Pi session id');
  return p;
});

// A scratch Git repository with commits carrying Osgk-Target and Osgk-Session trailers on `ideas` and a change branch.
export function scratchRepo(dir, commits) {
  mkdirSync(dir, {recursive: true});
  const g = (...a) => { const r = spawnSync('git', ['-C', dir, ...a], {encoding: 'utf8', env: {...process.env, GIT_AUTHOR_NAME: 'k', GIT_AUTHOR_EMAIL: 'k@l', GIT_COMMITTER_NAME: 'k', GIT_COMMITTER_EMAIL: 'k@l'}}); if (r.status) throw new Error(r.stderr); return r.stdout; };
  g('init', '-q', '-b', 'main'); g('commit', '-q', '--allow-empty', '-m', 'base');
  for (const {branch, message} of commits) {
    if (!g('branch', '--list', branch).trim()) g('branch', branch, 'main');
    g('checkout', '-q', branch); g('commit', '-q', '--allow-empty', '-m', message); g('checkout', '-q', 'main');
  }
  return dir;
}
const trailer = (target, from, ...sessions) => `${from} → x: r\n\nOsgk-From: ${from}\nOsgk-Target: ${target}\n${sessions.map(s => `Osgk-Session: ${s}`).join('\n')}`;

// Group 3: read and find (design D8).
await group(3, 'read and find against a stub paseo, fixture session files and a scratch repository: one planner, none, two', async () => {
  const p = [], sessDir = join(TMP, 'g3-sessions'), place = join(TMP, 'g3-repo');
  const gov = (target, profile = 'planner') => [{label: {mode: 'GOVERNED', target, action: 'idea.intent'}, profile, startedBy: 'boss'}];
  fixtureSession(join(sessDir, '--work-proj--'), {cwd: place, reference: 'plan-a', id: 's-a', states: gov('idea one')});
  fixtureSession(join(sessDir, '--work-proj--'), {cwd: place, reference: 'work-b', id: 's-b', states: gov('idea one', 'worker')});
  fixtureSession(join(sessDir, '--work-proj--'), {cwd: place, reference: 'plan-c', id: 's-c', states: gov('change two')});
  fixtureSession(join(sessDir, '--work-proj--'), {cwd: place, reference: 'plan-d', id: 's-d', states: gov('change two')});
  fixtureSession(join(sessDir, '--elsewhere--'), {cwd: '/elsewhere', reference: 'plan-a', id: 's-x', states: gov('idea wrong')});
  const agents = {
    'plan-a': {id: 'plan-a', name: 'planner · idea.intent · idea one', status: 'idle', cwd: place, reply: 'last words', labels: {'osgk-target': 'idea-one'}},
    'work-b': {id: 'work-b', name: 'w', status: 'running', cwd: place},
    'plan-c': {id: 'plan-c', name: 'c', status: 'idle', cwd: place, labels: {'osgk-target': 'change-two'}},
    'plan-d': {id: 'plan-d', name: 'd', status: 'running', cwd: place, labels: {'osgk-target': 'change-two'}},
    'bare-e': {id: 'bare-e', name: 'e', status: 'idle', cwd: place, labels: {'osgk-target': 'idea-three'}},
    'old-f': {id: 'old-f', name: 'f', status: 'idle', archived: true, cwd: place},
  };
  const stub = stubPaseo(join(TMP, 'g3-paseo'), agents);
  const repo = scratchRepo(join(TMP, 'g3-repo'), [
    {branch: 'ideas', message: trailer('idea/one', 'idea.intent', 'planner plan-a', 'worker work-b')},
    {branch: 'ideas', message: trailer('idea/one', 'idea.research', 'planner plan-a')},
    {branch: 'ideas', message: trailer('idea/one-more', 'idea.intent', 'planner nope')},
    {branch: 'ideas', message: trailer('idea/three', 'idea.intent', 'planner old-f', 'planner gone-g')},
    {branch: 'change/two', message: trailer('change/two', 'change.plan', 'planner plan-c')},
  ]);
  const env = {OSGK_PASEO_CLI: stub.bin, PI_CODING_AGENT_SESSION_DIR: sessDir, TMPDIR: join(TMP, 'g3-tmp')};
  const run = args => { const r = node('bin/session.mjs', [...args, '--json', '--repo', repo], {env}); try { return {...r, json: JSON.parse(r.out)}; } catch { return r; } };
  let r = run(['read', 'plan-a']);
  const a = r.json;
  expect(p, a?.state === 'idle' && a.label?.target === 'idea one' && a.profile === 'planner' && a.name === 'planner · idea.intent · idea one' && a.place === place && a.startedBy === 'boss' && a.pair === 'pi/m low' && a.lastReply === 'last words' && a.record.includes('s-a'),
    `read gives the wrong session: ${r.out || r.err}`);
  r = run(['read', 'work-b']);
  expect(p, r.json?.state === 'running' && r.json.lastReply === null, 'a running session gives a last reply');
  {
    const m = (role, text) => ({type: 'message', message: {role, content: role === 'user' ? text : [{type: 'thinking', thinking: 'thought'}, {type: 'text', text}]}});
    expect(p, A.replyFrom([m('user', 'q1'), m('assistant', 'old'), m('user', 'q2'), m('assistant', 'part'), m('assistant', 'final')]) === 'final' && A.replyFrom([m('user', 'q')]) === null, 'the last reply is not the last assistant text after the last owner message, without thinking');
  }
  r = run(['read', 'bare-e']);
  expect(p, r.json?.lastReply === '', `a session with no record does not fall back to the harness's log: ${r.out}`);
  expect(p, r.json?.label === null && r.json.record === 'not found: the session has stored no state', `a session with no stored state: ${r.out}`);
  r = run(['read', 'gone-g']);
  expect(p, r.json?.state === 'missing', 'a missing agent is not missing');
  r = run(['read', 'old-f']);
  expect(p, r.json?.state === 'closed', 'an archived agent is not closed');
  r = run(['find', 'idea one']);
  const one = r.json;
  expect(p, one?.planner === 'plan-a' && one.sessions.length === 2 && one.sessions.find(s => s.reference === 'plan-a')?.actions.join() === 'idea.research,idea.intent', `one planner: ${r.out || r.err}`);
  expect(p, !one?.sessions.some(s => s.reference === 'nope'), 'an anchored grep matches a longer target');
  const ideasTip = spawnSync('git', ['-C', repo, 'log', '-1', '--format=%H', '--grep=idea.research', 'ideas'], {encoding: 'utf8'}).stdout.trim();
  expect(p, one?.sessions.find(s => s.reference === 'plan-a')?.lastCommit === ideasTip, 'a session is not given with its last commit');
  r = run(['find', 'idea three']);
  expect(p, r.json?.planner === null && r.json.plannerNote === 'no planner session is open' && r.json.sessions.some(s => s.reference === 'bare-e' && s.foundBy === 'label copy'), `none: ${r.out}`);
  r = run(['find', 'change two']);
  expect(p, r.json?.planner === null && /more than one planner session: /.test(r.json.plannerNote) && r.json.sessions.length === 2, `two: ${r.out}`);
  const S = await import(pathToFileURL(join(K, 'bin/session.mjs')).href), RT = await import(pathToFileURL(join(K, 'bin/lib/route.mjs')).href);
  // R2b O-2: a route commit names, as Osgk-Started, each session the committing session started for the target that no commit
  // names yet: here the worker work-w (started by plan-p), not work-v (named already), rev-r (started by another) or plan-p itself
  {
    const sd = join(TMP, 'g3b-sessions'), place = join(TMP, 'g3b-repo'), st = (profile, by) => [{label: {mode: 'GOVERNED', target: 'change five', action: 'change.execute'}, profile, startedBy: by}];
    fixtureSession(join(sd, '--work-proj--'), {cwd: place, reference: 'plan-p', id: 's-p', states: st('planner', 'boss')});
    fixtureSession(join(sd, '--work-proj--'), {cwd: place, reference: 'work-w', id: 's-w', states: st('worker', 'plan-p')});
    fixtureSession(join(sd, '--work-proj--'), {cwd: place, reference: 'work-v', id: 's-v', states: st('worker', 'plan-p')});
    fixtureSession(join(sd, '--work-proj--'), {cwd: place, reference: 'rev-r', id: 's-r', states: st('worker', 'other')});
    const five = id => ({id, name: id, status: 'idle', cwd: place, labels: {'osgk-target': 'change-five'}});
    const stub5 = stubPaseo(join(TMP, 'g3b-paseo'), {'plan-p': five('plan-p'), 'work-w': five('work-w'), 'work-v': five('work-v'), 'rev-r': five('rev-r')});
    const repo5 = scratchRepo(join(TMP, 'g3b-repo'), [
      {branch: 'change/five', message: 'change.write → review.planning: plan written\n\nOsgk-From: change.write\nOsgk-Target: change/five\nOsgk-Session: planner plan-p\nOsgk-Started: worker work-v\n'},
    ]);
    const e5 = {OSGK_PASEO_CLI: stub5.bin, PI_CODING_AGENT_SESSION_DIR: sd, TMPDIR: join(TMP, 'g3b-tmp'), PATH: process.env.PATH};
    const got = S.startedUnnamed(repo5, 'change five', {reference: 'plan-p'}, e5);
    expect(p, JSON.stringify(got) === JSON.stringify([{profile: 'worker', reference: 'work-w'}]), `the sessions to name in the route commit: ${JSON.stringify(got)}`);
    const msg = RT.message({action: 'change.execute', route: {name: 'tasks done', to: 'review.delivery'}, decided: [], slug: 'five', reference: 'plan-p', writes: [], target: 'change/five', started: got});
    expect(p, /^Osgk-Session: planner plan-p$/m.test(msg) && /^Osgk-Started: worker work-w$/m.test(msg), `the route message does not name the started session: ${msg}`);
    expect(p, S.startedUnnamed(repo5, 'change five', {reference: null}, e5).length === 0, 'a session with no reference names started sessions');
  }
  // C4 D16 item 6: hasLabel and byMarker list every project's sessions (-g); C5: hostByTarget and hostName too, so `find` from
  // the primary checkout lists a change's executor and workers, which run in its worktree
  {
    const before = stub.calls().length, e2 = {...env, PATH: process.env.PATH};
    A.hasLabel('plan-a', 'osgk-target', 'idea one', e2);
    A.launch({place, title: 't', pair: {model: 'm', thinking: 'low'}, marker: 'mk'}, e2);
    A.hostByTarget('idea one', e2); A.hostName('plan-a', e2);   // C5: find's label copy and the name, for a change's worktree sessions too
    const ls = stub.calls().slice(before).filter(c => c[0] === 'ls');
    expect(p, ls.length >= 2 && ls.some(c => c.includes('--label')) && ls.some(c => !c.includes('--label')) && ls.every(c => c.includes('-g') && c.includes('--all')), `the session lists without -g: ${JSON.stringify(ls)}`);
  }
  return p;
});

// Group 4: the record of rules held (design D10), against known answers: W2's self-test cases and two more.
await group(4, 'given: W2\'s known answers, a cut tool result, and a tool result holding the static block', async () => {
  const p = [], G = await import(pathToFileURL(join(K, 'bin/lib/given.mjs')).href);
  const msg = (id, role, text) => ({type: 'message', id, message: {role, content: [{type: 'text', text}]}});
  const rule = (id, body = 'The statement.') => `## Rule \`${id}\` · Title\n\n${body}\n`;
  const eq = (name, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) p.push(`${name}: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); };
  const none = new Set();
  eq('printedIn full', G.printedIn(rule('a.b') + '\n' + rule('c')), ['a.b', 'c']);
  eq('printedIn empty', G.printedIn('## Rule `x` · T\n\n## Rule `y` · T\n\ntext'), ['y']);
  eq('printedIn one-line', G.printedIn('- `x`: a summary line'), []);
  const s1 = [msg('e1', 'user', rule('r.old')), msg('e2', 'assistant', 'ok'), msg('e3', 'user', rule('r.kept')), msg('e4', 'assistant', 'ok'),
    {type: 'compaction', id: 'c1', firstKeptEntryId: 'e3', tokensBefore: 100}, msg('e5', 'user', 'next')];
  eq('before the kept entry', G.given(s1, none).rules['r.old'], 'not held');
  eq('at the kept entry', G.given(s1, none).rules['r.kept'], 'held');
  const s2 = [...s1, msg('e6', 'toolResult', rule('r.late')), msg('e7', 'user', 'again')];
  eq('after the compaction', G.given(s2, none).rules['r.late'], 'held');
  eq('old stays not held', G.given(s2, none).rules['r.old'], 'not held');
  eq('no compaction', G.given([msg('f1', 'user', rule('r.one')), msg('f2', 'user', 'next')], none).rules['r.one'], 'held');
  eq('unknown kept entry', G.given([msg('g1', 'user', rule('r.x')), {type: 'compaction', id: 'c', firstKeptEntryId: 'zz'}, msg('g2', 'user', 'n')], none).rules['r.x'], 'not held');
  eq('a print again after the compaction is held', G.given([...s1, msg('e8', 'toolResult', rule('r.old'))], none).rules['r.old'], 'held');
  // A tool result the shell tool cut: it starts inside a rule, so that rule's heading is missing; only the whole one counts.
  const cut = 'tement of the first rule, its heading lost.\n\n' + rule('r.whole');
  eq('a cut tool result', G.given([msg('h1', 'toolResult', cut)], none).rules, {'r.whole': 'held'});
  // A tool result that holds the static block (as `cat AGENTS.md` would show it): its items are not reported.
  const {renderStatic} = await import(pathToFileURL(join(K, 'bin/lib/render.mjs')).href), {load} = await import(pathToFileURL(join(K, 'bin/lib/framework.mjs')).href);
  const staticText = renderStatic(load(K)), ids = G.staticIds();
  expect(p, ids.size === 17, `the static items are not seventeen: ${ids.size}`);
  eq('the static block', G.given([msg('i1', 'toolResult', staticText + rule('r.card'))]).rules, {'r.card': 'held'});
  eq('no record', G.givenFromFile(join(TMP, 'none.jsonl')).note, 'no readable session record: every rule is not held');
  const file = join(TMP, 'g4.jsonl');
  writeFileSync(file, s2.map(e => JSON.stringify(e)).join('\n') + '\n');
  const r = node('bin/given.mjs', [file, '--json']);
  eq('given.mjs on a file', JSON.parse(r.out || '{}').rules, {'r.kept': 'held', 'r.late': 'held', 'r.old': 'not held'});
  return p;
});

// Group 5: the entry point (design D4).
const NOT_YET = new Set([]);   // scripts later tasks of this change add; emptied when they exist
await group(5, 'the entry point: every command of the table answers, and the three refusals', async () => {
  const p = [], {COMMANDS} = await import(pathToFileURL(join(K, 'bin/osgk.mjs')).href + '?table').catch(() => ({}));
  const osgk = (args, env = {}) => node('bin/osgk.mjs', args, {env});
  let r = osgk([]);
  const help = osgk(['help']), dash = osgk(['--help']);
  expect(p, r.status === 0 && help.status === 0 && dash.status === 0 && r.out === help.out && help.out === dash.out, 'osgk, osgk help and osgk --help do not print the same usage with exit 0');
  const want = ['session-label', 'session', 'rule', 'follow-up', 'record-header', 'sequence-status', 'ledger-query', 'chain-reader', 'idea-state', 'agents-block'];
  for (const c of want) {
    expect(p, new RegExp(`^  ${c.replace('-', '\\-')} `, 'm').test(r.out), `the usage has no line for ${c}`);
    if (!existsSync(join(K, 'bin', (COMMANDS?.[c] ?? [`${c}.mjs`])[0]))) { if (!NOT_YET.has(c)) p.push(`${c}: its script does not exist`); continue; }
    const h = osgk([c, 'help']);
    expect(p, h.status === 0 && (h.out + h.err).includes(`osgk ${c}`), `osgk ${c} help does not answer naming "osgk ${c}" (exit ${h.status})`);
    expect(p, !/node bin\//.test(h.out.split('\n\nContract')[0]), `osgk ${c} help still names the script`);
  }
  for (const c of want) if (COMMANDS && !COMMANDS[c]) p.push(`${c} is not in the entry point's table`);
  r = osgk(['test.not-built']);   // C6 D7: the test-only action id, appended to the framework document
  expect(p, r.status === 1 && r.err.trim() === 'not-built (stop): osgk test.not-built is not built yet.', `an action id not built: ${r.status} ${r.err.trim()}`);
  r = osgk(['admission']);
  expect(p, r.status === 1 && /^not-agent-facing \(stop\): admission is not an agent command: the action commands run it/.test(r.err.trim()), `admission, run by the action commands: ${r.status} ${r.err.trim()}`);
  r = osgk(['nonsense']);
  expect(p, r.status === 2 && r.err.startsWith('unknown-command (retry-safe)') && r.err.includes('usage: osgk'), `an unknown name: ${r.status} ${r.err.split('\n')[0]}`);
  r = node('bin/rule.mjs', []);
  expect(p, r.out.startsWith('usage: node bin/rule.mjs'), 'run directly, rule no longer names itself');
  return p;
});

// Group 6: follow-up add takes its header from the label (design D9).
await group(6, 'follow-up add in each of the four cases: GOVERNED label, DIRECT label, no label, outside a session', async () => {
  const p = [], tmp = join(TMP, 'g6-tmp'), file = fixtureSession(join(TMP, 'g6'), {reference: 'fu-1', id: 'fu-1'});
  const repo = scratchRepo(join(TMP, 'g6-repo'), []);
  const head = spawnSync('git', ['-C', repo, 'rev-parse', 'HEAD'], {encoding: 'utf8'}).stdout.trim();
  const note = join(TMP, 'g6-note.md');
  writeFileSync(note, ['Primary target', 'Why it matters', "Owner's intent", 'What happened', 'Evidence', 'Related targets', 'Likely cause', 'Possible fix', 'Not checked'].map(h => `## ${h}\nx\n`).join('\n'));
  const add = (slug, extra = [], env = {}) => node('bin/follow-up.mjs', ['add', '--for', 'new idea: thing', '--slug', slug, '--summary', 'one line', '--note-file', note, '--route', 'r', '--purpose', 'p', '--repo', repo, '--default', 'main', '--date', '2026-11-18', '--json', ...extra], {env: {TMPDIR: tmp, ...env}});
  const header = id => Object.fromEntries(readFileSync(join(repo, 'follow-ups', `${id}.md`), 'utf8').split('\n## ')[0].split('\n').filter(l => /^[a-z]+: /.test(l)).map(l => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 2)]));
  const inSession = {PI_SESSION_ID: 'fu-1', PI_SESSION_FILE: file};
  A.leaveRequest('fu-1', {state: {label: {mode: 'GOVERNED', target: 'change add-export', action: 'review.planning'}}}, {TMPDIR: tmp});
  let r = add('governed', ['--source', 'the plan'], inSession);
  let h = r.status === 0 ? header(JSON.parse(r.out).id) : {};
  expect(p, h.change === 'add-export' && !h.idea && h.action === 'review.planning' && h.session === 'fu-1' && h.base === head && h.source === 'the plan', `GOVERNED: ${r.err.split('\n')[0] || JSON.stringify(h)}`);
  r = add('refused', ['--source', 's', '--action', 'a'], inSession);
  expect(p, r.status === 1 && r.err.startsWith('header-from-label (retry-safe): in a session the header comes from its label; drop --action. Run instead:\n./osgk follow-up add --for ') && !r.err.split('\n')[1].includes('--action') && r.err.split('\n')[1].includes("--source s"), `--action in a session is not refused, or the exact call is wrong (R2b D2.7): ${r.err.split("\n").slice(0, 2).join(" | ")}`.slice(0, 900) + `: ${r.err.split('\n')[0]}`);
  A.leaveRequest('fu-1', {state: {label: {mode: 'DIRECT', scope: 'fix the typo'}}}, {TMPDIR: tmp});
  r = add('direct', [], inSession);
  h = r.status === 0 ? header(JSON.parse(r.out).id) : {};
  expect(p, r.status === 0 && !h.idea && !h.change && h.action === 'DIRECT' && h.source === 'DIRECT' && h.session === 'fu-1' && h.base === head, `DIRECT: ${r.err.split('\n')[0] || JSON.stringify(h)}`);
  A.leaveRequest('fu-1', {state: {label: null}}, {TMPDIR: tmp});
  r = add('nolabel', ['--source', 's'], inSession);
  expect(p, r.status === 1 && r.err.startsWith('no-label (owner-action)') && !existsSync(join(repo, 'follow-ups', '2026-11-18-nolabel.md')), `no label: ${r.status} ${r.err.split('\n')[0]}`);
  r = add('outside', ['--source', 's']);
  expect(p, r.status === 2 && /add needs --action/.test(r.err), `outside a session the options are not required: ${r.err.split('\n')[0]}`);
  r = add('outside', ['--source', 's', '--idea', 'x', '--action', 'idea.intent', '--session', 'manual', '--base', head]);
  h = r.status === 0 ? header(JSON.parse(r.out).id) : {};
  expect(p, h.idea === 'x' && h.session === 'manual', `outside a session with the options: ${r.err.split('\n')[0]}`);
  return p;
});

// Group 7: the static rule block (design D3).
await group(7, 'agents-block: equal, edited, one marker missing, two blocks, over the limit, no block, text outside unchanged', async () => {
  const p = [], AB = await import(pathToFileURL(join(K, 'bin/agents-block.mjs')).href), dir = join(TMP, 'g7');
  mkdirSync(dir, {recursive: true});
  const f = join(dir, 'AGENTS.md'), ab = (...a) => node('bin/agents-block.mjs', [...a, '--file', f]);
  let r = ab('check');
  expect(p, r.status === 1 && /does not exist/.test(r.err), 'a missing file passes check');
  r = ab('write');
  expect(p, r.status === 0 && readFileSync(f, 'utf8') === AB.block(), 'write does not create the file holding the block');
  expect(p, ab('check').status === 0, 'an equal block fails check');
  const before = '# Project\n\nOwn text.\n', after = '\n## More\n\nTail text.\n';
  writeFileSync(f, before + after);
  r = ab('check'); expect(p, r.status === 1 && /no static rule block/.test(r.err), 'a file with no block passes check');
  ab('write');
  expect(p, readFileSync(f, 'utf8') === AB.block() + '\n' + before + after, 'write into a file with no block does not add it at the top, leaving the rest');
  writeFileSync(f, before + AB.block() + after);
  const edited = readFileSync(f, 'utf8').replace('## Rule `', '## Rule  `');
  writeFileSync(f, edited);
  r = ab('check'); expect(p, r.status === 1 && /line \d+ of the block differs/.test(r.err), `an edited block passes check: ${r.err}`);
  ab('write');
  expect(p, readFileSync(f, 'utf8') === before + AB.block() + after, 'write changes text outside the markers');
  writeFileSync(f, before + AB.block().replace(AB.END, '') + after);
  r = ab('check'); expect(p, r.status === 1 && /no END marker/.test(r.err), 'a missing END marker passes check');
  r = ab('write'); expect(p, r.status === 1 && /owner-action/.test(r.err), 'write over a missing marker is not refused');
  writeFileSync(f, AB.block() + before + AB.block());
  r = ab('check'); expect(p, r.status === 1 && /two blocks/.test(r.err), 'two blocks pass check');
  const size = Buffer.byteLength(AB.block());
  expect(p, size <= AB.LIMIT, `the block is over the limit: ${size} > ${AB.LIMIT}`);
  expect(p, ab('bogus').status === 2, 'an unknown verb is not exit 2');
  return p;
});

// Group 8: the install (design D2). Task 5.3 adds the build of a test checkout.
await group(8, 'install: the four kinds of path, every command from the installed copy, the refusals', async () => {
  const p = [], I = await import(pathToFileURL(join(K, 'bin/install.mjs')).href), dir = join(TMP, 'g8-project');
  mkdirSync(dir, {recursive: true}); spawnSync('git', ['-C', dir, 'init', '-q']);
  writeFileSync(join(dir, 'AGENTS.md'), '# Own\n\nKept.\n');
  let r = node('bin/install.mjs', ['--project', dir, '--json']);
  const written = r.status === 0 ? JSON.parse(r.out).written : [];
  const status = spawnSync('git', ['-C', dir, 'status', '--porcelain', '--untracked-files=all'], {encoding: 'utf8'}).stdout.split('\n').filter(Boolean).map(l => l.slice(3));
  const kinds = new Set(status.map(f => f.startsWith(`${I.DIR}/`) ? 'kit' : f));
  expect(p, [...kinds].sort().join() === ['.gitignore', '.pi/extensions/osgk-session.js', 'AGENTS.md', 'kit', 'osgk'].sort().join(), `the install wrote other paths: ${[...kinds].join(', ')}`);
  const listed = I.manifest(), copied = status.filter(f => f.startsWith(`${I.DIR}/`)).map(f => f.slice(I.DIR.length + 1));
  expect(p, copied.every(f => listed.some(m => m.endsWith('/') ? f.startsWith(m) : f === m)) && listed.every(m => copied.some(f => m.endsWith('/') ? f.startsWith(m) : f === m)), 'the kit copy is not the manifest');
  expect(p, !readFileSync(join(dir, 'osgk'), 'utf8').includes(dir) && !readFileSync(join(dir, 'osgk'), 'utf8').includes(K), 'the wrapper holds an absolute path');
  expect(p, readFileSync(join(dir, 'AGENTS.md'), 'utf8').endsWith('\n# Own\n\nKept.\n'), 'the install changed the rest of AGENTS.md');
  const {COMMANDS} = await import(pathToFileURL(join(K, 'bin/osgk.mjs')).href);
  for (const c of Object.keys(COMMANDS)) {
    const h = spawnSync(join(dir, 'osgk'), [c, 'help'], {cwd: dir, encoding: 'utf8', env: cleanEnv()});
    expect(p, h.status === 0, `./osgk ${c} help fails in the installed copy: ${h.stderr.split('\n')[0]}`);
  }
  r = spawnSync(join(dir, 'osgk'), ['agents-block', 'check'], {cwd: dir, encoding: 'utf8', env: cleanEnv()});
  expect(p, r.status === 0, `./osgk agents-block check fails after the install: ${r.stderr}`);
  const ext = await import(pathToFileURL(join(dir, '.pi/extensions/osgk-session.js')).href);
  expect(p, typeof ext.default === 'function', 'the installed extension does not re-export the session store');
  // v1 is recognised by its distribution list or by any osgk-* skill folder; either refuses and writes nothing
  const v1 = join(TMP, 'g8-v1'); mkdirSync(join(v1, '.openspec-kit'), {recursive: true}); writeFileSync(join(v1, '.openspec-kit/distribution.txt'), '.openspec-kit/\n'); spawnSync('git', ['-C', v1, 'init', '-q']);
  r = node('bin/install.mjs', ['--project', v1]);
  expect(p, r.status === 1 && /holds the v1 kit \(\.openspec-kit\/distribution\.txt\)/.test(r.err) && !existsSync(join(v1, 'osgk')), `an install over v1 (distribution.txt) is not refused: ${r.err}`);
  const v1s = join(TMP, 'g8-v1-skill'); mkdirSync(join(v1s, '.agents/skills/osgk-plan-review'), {recursive: true}); spawnSync('git', ['-C', v1s, 'init', '-q']);
  r = node('bin/install.mjs', ['--project', v1s]);
  expect(p, r.status === 1 && /\.agents\/skills\/osgk-plan-review/.test(r.err) && !existsSync(join(v1s, 'osgk')) && !existsSync(join(v1s, '.openspec-kit')), `an install over v1 (a skill) is not refused: ${r.err}`);
  // the project's own kit folder is the kit being copied: refused, and the kit is still there
  const self = join(TMP, 'g8-self'); mkdirSync(self, {recursive: true}); spawnSync('git', ['-C', self, 'init', '-q']);
  expect(p, node('bin/install.mjs', ['--project', self]).status === 0, 'the first install failed');
  const mark = join(self, '.openspec-kit', 'bin', 'osgk.mjs'), kept = readFileSync(mark, 'utf8');
  r = spawnSync(process.execPath, [join(self, '.openspec-kit', 'bin', 'install.mjs'), '--project', self], {encoding: 'utf8', cwd: self}); // not in the manifest: use the module with the kit given
  const I2 = await import(pathToFileURL(join(K, 'bin/install.mjs')).href); let err = null; try { I2.install(self, join(self, '.openspec-kit')); } catch (e) { err = e; }
  expect(p, err && /is the kit being installed/.test(err.message) && readFileSync(mark, 'utf8') === kept, `an install over its own kit is not refused: ${err?.message}`);
  // an earlier v2 install is replaced (same project, second install), not refused
  expect(p, node('bin/install.mjs', ['--project', self]).status === 0 && readFileSync(mark, 'utf8') === kept, 'a second install over v2 was refused or changed the kit');
  const sub = join(dir, 'sub'); mkdirSync(sub);
  r = node('bin/install.mjs', ['--project', sub]);
  expect(p, r.status === 1 && /not the root of a Git checkout/.test(r.err), 'an install into a subfolder is not refused');
  return p;
});

// Group 8, second part: the test environment (design D1) on a small scratch project with a v1-shaped install.
await group(8, 'test-env: the three commits, its own checks, the same ids in another folder, the refusals, check and its four faults, reset', async () => {
  const p = [], src = join(TMP, 'g8-source'), dests = [join(TMP, 'g8-env-a'), join(TMP, 'g8-env-b')];
  const files = {
    'README.md': '# Small project\n', 'src/app.js': 'console.log(1);\n',
    'AGENTS.md': '# Agents\n\nOwn words.\n\n<!-- BEGIN OPENSPEC GOVERNANCE KIT -->\nv1 rules\n<!-- END OPENSPEC GOVERNANCE KIT -->\n\nMore own words.\n',
    '.openspec-kit/distribution.txt': '.openspec-kit/\n.agents/skills/osgk-*/\nosgk\n.pi/extensions/osgk.ts\n',
    '.openspec-kit/bin/x.mjs': '1\n', '.agents/skills/osgk-plan/SKILL.md': 'v1\n', '.agents/skills/openspec-own/SKILL.md': 'own\n',
    'osgk': '#!/bin/sh\necho v1\n', '.pi/extensions/osgk.ts': 'v1\n', 'openspec/changes/a/proposal.md': 'a\n',
  };
  for (const [f, t] of Object.entries(files)) { mkdirSync(dirname(join(src, f)), {recursive: true}); writeFileSync(join(src, f), t); }
  const g = (dir, ...a) => spawnSync('git', ['-C', dir, ...a], {encoding: 'utf8', env: cleanEnv({GIT_AUTHOR_NAME: 'o', GIT_AUTHOR_EMAIL: 'o@o', GIT_COMMITTER_NAME: 'o', GIT_COMMITTER_EMAIL: 'o@o', GIT_COMMITTER_DATE: '2026-11-01T10:00:00+00:00'})});
  g(src, 'init', '-q', '-b', 'main'); g(src, 'add', '-A'); g(src, 'commit', '-q', '-m', 'source');
  const at = g(src, 'rev-parse', 'HEAD').stdout.trim(), srcStatus = () => g(src, 'status', '--porcelain').stdout + g(src, 'rev-parse', 'HEAD').stdout;
  const before = srcStatus();
  const piDir = join(TMP, 'g8-pi'); mkdirSync(piDir, {recursive: true}); writeFileSync(join(piDir, 'trust.json'), JSON.stringify({[TMP]: true}));
  const stub = join(TMP, 'g8-paseo'); writeFileSync(stub, `${SHEBANG}
const a=process.argv.slice(2).join(' ');
if(a==='project ls --json'){console.log(JSON.stringify([{projectId:'prj_t',path:${JSON.stringify(dests[0])}}]));process.exit(0)}
if(a==='workspace ls --json'){console.log(JSON.stringify([{workspaceId:'wks_t',cwd:${JSON.stringify(dests[0])}}]));process.exit(0)}
process.exit(2);
`); chmodSync(stub, 0o755);
  const env = {PI_CODING_AGENT_DIR: piDir, OSGK_PASEO_CLI: stub};
  const te = (...a) => node('bin/test-env.mjs', a, {env});
  let r = te('build', '--source', src, '--at', at, '--dest', dests[0], '--json');
  const a = r.status === 0 ? JSON.parse(r.out) : null;
  expect(p, a?.commits.length === 3, `the build fails: ${r.err}`);
  if (!a) return p;
  const log = g(dests[0], 'log', '--format=%s|%an <%ae>|%cn|%cI').stdout.trim().split('\n');
  expect(p, log.length === 3 && log.every(l => l.endsWith('|kit <kit@localhost>|kit|2026-11-01T10:00:00Z') || l.includes('|kit <kit@localhost>|kit|2026-11-01T10:00:00+00:00')), `the commits are not three kit commits at the source's date: ${log.join(' / ')}`);
  expect(p, log[2].startsWith(`Import g8-source at ${at.slice(0, 8)}`) && log[1].startsWith('Remove the Governance Kit (v1)') && log[0].startsWith('Install the Governance Kit (action framework)'), 'the commit messages are wrong');
  const tree = g(dests[0], 'ls-files').stdout;
  expect(p, !existsSync(join(dests[0], '.agents/skills/osgk-plan')), 'the build leaves the folder it emptied');
  expect(p, !/^\.openspec-kit\/(?:distribution\.txt|bin\/x\.mjs)$|^\.agents\/skills\/osgk-|^\.pi\/extensions\/osgk\.ts$/m.test(tree) && /^\.agents\/skills\/openspec-own\/SKILL\.md$/m.test(tree) && /^osgk$/m.test(tree), `v1 is not removed exactly: ${tree.replace(/\n/g, ' ')}`);
  const agents = readFileSync(join(dests[0], 'AGENTS.md'), 'utf8');
  expect(p, !agents.includes('OPENSPEC GOVERNANCE KIT') && agents.endsWith('# Agents\n\nOwn words.\n\n\nMore own words.\n') && agents.startsWith('<!-- BEGIN OSGK STATIC RULES'), 'AGENTS.md is not v1-free with the static block first');
  expect(p, srcStatus() === before, 'the build wrote to the source');
  r = te('build', '--source', src, '--at', at, '--dest', dests[1], '--json');
  expect(p, r.status === 0 && JSON.stringify(JSON.parse(r.out).commits) === JSON.stringify(a.commits), 'a second build into another folder gives other commit ids');
  r = te('build', '--source', src, '--at', at, '--dest', dests[1]);
  expect(p, r.status === 1 && /exists; pass --replace/.test(r.err), 'an existing destination without --replace is not refused');
  const foreign = join(TMP, 'g8-foreign'); mkdirSync(join(foreign, '.git'), {recursive: true}); writeFileSync(join(foreign, 'keep'), 'x');
  r = te('build', '--source', src, '--at', at, '--dest', foreign, '--replace');
  expect(p, r.status === 1 && /no test-environment marker/.test(r.err) && existsSync(join(foreign, 'keep')), 'a destination without the marker is not refused');
  r = te('build', '--source', src, '--at', at, '--dest', dests[1], '--replace');
  expect(p, r.status === 0, `--replace of a built folder fails: ${r.err}`);
  r = te('check', '--dest', dests[0]);
  expect(p, r.status === 0 && !/FAIL/.test(r.out) && (r.out.match(/^ok /mg) ?? []).length === 18, `check fails on the fresh build: ${r.out}`);
  r = te('check', '--dest', dests[1]);
  expect(p, r.status === 1 && /FAIL a Paseo project exists/.test(r.out), 'check passes with no Paseo project');
  const planted = [
    ['a changed installed file', () => writeFileSync(join(dests[0], '.openspec-kit/bin/rule.mjs'), '// changed\n', {flag: 'a'}), /FAIL the installed kit equals this kit: bin\/rule\.mjs/],
    ['a dirty work tree', () => writeFileSync(join(dests[0], 'stray.txt'), 'x'), /FAIL the work tree is clean: \?\? stray\.txt/],
    ['a restored v1 path', () => { mkdirSync(join(dests[0], '.pi/extensions'), {recursive: true}); writeFileSync(join(dests[0], '.pi/extensions/osgk.ts'), 'v1'); g(dests[0], 'add', '-A'); g(dests[0], 'commit', '-q', '-m', 'v1 back'); }, /FAIL no path of v1: \.pi\/extensions\/osgk\.ts/],
    ['an empty v1 folder, which Git does not track', () => mkdirSync(join(dests[0], '.agents/skills/osgk-plan'), {recursive: true}), /FAIL no path of v1: \.agents\/skills\/osgk-plan\//],
    ['a copy without the guard', () => { rmSync(join(dests[0], '.pi/extensions/osgk-test-guard.js')); g(dests[0], 'commit', '-q', '-am', 'no guard'); }, /FAIL the guard for test sessions is installed: \.pi\/extensions\/osgk-test-guard\.js is missing/],
    ['an edited guard', () => { writeFileSync(join(dests[0], '.openspec-kit/pi/test-guard.js'), '// off\n', {flag: 'a'}); g(dests[0], 'commit', '-q', '-am', 'guard off'); }, /FAIL the guard for test sessions is installed: \.openspec-kit\/pi\/test-guard\.js is missing or differs/],
    ['an edited static block', () => writeFileSync(join(dests[0], 'AGENTS.md'), readFileSync(join(dests[0], 'AGENTS.md'), 'utf8').replace('## Rule `', '## Rule  `')), /FAIL \.\/osgk agents-block check passes: line \d+/],
  ];
  for (const [what, plant, want] of planted) {
    plant(); r = te('check', '--dest', dests[0]);
    expect(p, r.status === 1 && want.test(r.out), `check does not name ${what}: ${r.out.split('\n').filter(l => l.startsWith('FAIL')).join(' / ')}`);
    // reset: restores the built commit and removes the request folders of the checkout's sessions.
    const sess = join(TMP, 'g8-sessions'), tmp = join(TMP, 'g8-tmp');
    fixtureSession(join(sess, '--x--'), {cwd: dests[0], reference: 'agent-r', id: 'pi-r', states: [{label: null, profile: 'worker'}]});
    A.leaveRequest('agent-r', {state: {label: null}}, {TMPDIR: tmp});
    r = node('bin/test-env.mjs', ['reset', '--dest', dests[0]], {env: {...env, PI_CODING_AGENT_SESSION_DIR: sess, TMPDIR: tmp}});
    expect(p, r.status === 0 && !existsSync(A.requestDir('agent-r', {TMPDIR: tmp})), `reset fails or leaves the request folder: ${r.err}`);
    expect(p, g(dests[0], 'rev-parse', 'HEAD').stdout.trim() === a.commits[2] && !g(dests[0], 'status', '--porcelain').stdout.trim(), 'reset does not restore the built commit');
  }
  r = te('check', '--dest', dests[0]);
  expect(p, r.status === 0, `check fails after reset: ${r.out}`);
  r = te('reset', '--dest', foreign);
  expect(p, r.status === 1 && /no test-environment marker/.test(r.err), 'reset of a folder without the marker is not refused');
  return p;
});

// Group 9: no harness name where the design says none may be (design D13, item 9).
await group(9, 'no harness name in the command scripts, the modules other than the adapter, and F\'s three commands', async () => {
  const p = [];
  const scan = ['osgk.mjs', 'session-label.mjs', 'session.mjs', 'given.mjs', 'follow-up.mjs', 'agents-block.mjs', 'reviewer-dispatch.mjs'].map(f => `bin/${f}`)
    .concat(readdirSync(join(K, 'bin/lib')).filter(f => f.endsWith('.mjs') && f !== 'session-adapter.mjs').map(f => `bin/lib/${f}`));
  for (const f of scan) readFileSync(join(K, f), 'utf8').split('\n').forEach((l, i) => { if (/paseo|PASEO_|\bPI_/.test(l)) p.push(`${f}:${i + 1} names a harness: ${l.trim().slice(0, 100)}`); });
  const F = readFileSync(join(K, 'framework.md'), 'utf8');
  for (const h of ['## session-label · ', '## session · ', '## rule · ']) {
    const i = F.indexOf('\n' + h), j = F.indexOf('\n## ', i + 1), text = F.slice(i, j);
    const nonSource = text.slice(0, text.indexOf('**Kit source:**') >= 0 ? text.indexOf('**Kit source:**') : undefined);
    for (const name of ['Paseo', 'paseo', 'Pi ', 'Claude Code', 'PASEO_', 'PI_']) if (nonSource.includes(name)) p.push(`F ${h.trim()} names ${name.trim()} outside its Kit source`);
  }
  return p;
});

// Group 10: the target lock (Sb design D3): take, wait, timeout, stale removal, re-entry.
await group(10, 'the target lock: take, wait, timeout, stale removal and re-entry', async () => {
  const p = [], L = await import(pathToFileURL(join(K, 'bin/lib/target-lock.mjs')).href);
  const repo = join(TMP, 'g10-repo'); mkdirSync(repo, {recursive: true}); spawnSync('git', ['init', '-q', repo]);
  const env = {TMPDIR: join(TMP, 'g10-tmp')}; mkdirSync(env.TMPDIR, {recursive: true});
  const dir = L.lockPath(repo, 'idea one', env);
  // take: the directory and owner.json exist while fn runs, and are gone after.
  let inside = null;
  const v = L.withTargetLock(repo, 'idea one', e => { inside = JSON.parse(readFileSync(join(dir, 'owner.json'), 'utf8')); return e.OSGK_TARGET_LOCK; }, {env});
  expect(p, inside?.pid === process.pid && v === `${dir}:${inside.token}` && !existsSync(dir) && env.OSGK_TARGET_LOCK === undefined, 'take: the lock is not made, passed or released');
  // A holder in another process, for `ms`.
  const holder = ms => spawnSync(process.execPath, ['-e', `import(${JSON.stringify(pathToFileURL(join(K, 'bin/lib/target-lock.mjs')).href)}).then(L => L.withTargetLock(${JSON.stringify(repo)}, 'idea one', () => { process.stdout.write('held\\n'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ${ms}); }, {env: {TMPDIR: ${JSON.stringify(env.TMPDIR)}}}))`], {encoding: 'utf8', timeout: 20000});
  const bg = ms => { const s = spawn(process.execPath, ['-e', `import(${JSON.stringify(pathToFileURL(join(K, 'bin/lib/target-lock.mjs')).href)}).then(L => L.withTargetLock(${JSON.stringify(repo)}, 'idea one', () => { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ${ms}); }, {env: {TMPDIR: ${JSON.stringify(env.TMPDIR)}}}))`], {stdio: 'ignore'}); return s; };
  const until = (f, ms = 5000) => { const end = Date.now() + ms; while (!f() && Date.now() < end) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 20); return f(); };
  expect(p, holder(10).stdout === 'held\n', 'a holder in another process does not run');
  // wait: a holder for 600 ms; the second claimant waits and then takes it.
  let s = bg(600);
  expect(p, until(() => existsSync(join(dir, 'owner.json'))), 'the background holder did not take the lock');
  let t0 = Date.now(), got = L.withTargetLock(repo, 'idea one', () => 'mine', {env});
  expect(p, got === 'mine' && Date.now() - t0 >= 200, `wait: the claimant did not wait for the holder (${Date.now() - t0} ms)`);
  // timeout: a holder for 3 s; a claimant with a 300 ms wait is refused target-busy and runs nothing.
  s = bg(3000);
  until(() => existsSync(join(dir, 'owner.json')));
  let ran = false, err = null;
  try { L.withTargetLock(repo, 'idea one', () => { ran = true; }, {env, waitMs: 300}); } catch (e) { err = e; }
  expect(p, err?.code === 'target-busy' && /^target-busy \(retry-safe\): /.test(err.message) && !ran, `timeout: ${err?.message}`);
  until(() => !existsSync(dir), 6000);
  // stale: an owner process that is gone, older than the stale age, is removed and the removal printed; a live one is not.
  mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, 'owner.json'), JSON.stringify({pid: 2 ** 22 + 12345, reference: 'gone', time: new Date(Date.now() - 120000).toISOString(), token: 'x'}));
  const logs = [];
  got = L.withTargetLock(repo, 'idea one', () => 'after-stale', {env, waitMs: 500, log: l => logs.push(l)});
  expect(p, got === 'after-stale' && logs.length === 1 && /removed a stale lock of idea one/.test(logs[0]), `stale removal: ${logs.join(' | ')}`);
  mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, 'owner.json'), JSON.stringify({pid: process.pid, reference: 'me', time: new Date(Date.now() - 120000).toISOString(), token: 'y'}));
  err = null; try { L.withTargetLock(repo, 'idea one', () => 0, {env, waitMs: 300, log: l => logs.push(l)}); } catch (e) { err = e; }
  expect(p, err?.code === 'target-busy' && logs.length === 1, 'a lock whose owner is alive is removed as stale');
  rmSync(dir, {recursive: true, force: true});
  // re-entry: a nested call holding the token goes on at once and does not release; a forged token waits.
  let nested = null;
  L.withTargetLock(repo, 'idea one', e => {
    const t = Date.now();
    L.withTargetLock(repo, 'idea one', () => { nested = Date.now() - t; }, {env: e, waitMs: 300});
    expect(p, existsSync(dir), 're-entry: the nested call released the lock');
    let f = null; try { L.withTargetLock(repo, 'idea one', () => 0, {env: {...e, OSGK_TARGET_LOCK: `${dir}:forged`}, waitMs: 200}); } catch (x) { f = x; }
    expect(p, f?.code === 'target-busy', 're-entry: a forged token does not wait');
  }, {env});
  expect(p, nested !== null && nested < 100 && !existsSync(dir), `re-entry: the nested call waited (${nested} ms)`);
  return p;
});

// Group 11: what `find` reads for a claim that has not reached the session's next event (Sb task 1.2): the label copy in the
// harness lists the session, and the pending request gives its label and profile. Both are needed, so a claimant holds the
// lock until both are written (the label store's `store` writes both before it returns).
await group(11, 'a claim not yet applied: find needs both the pending request and the harness\'s label copy', async () => {
  const p = [], repo = join(TMP, 'g11-repo'), tmp = join(TMP, 'g11-tmp'), sess = join(TMP, 'g11-sess');
  for (const d of [repo, tmp, sess]) mkdirSync(d, {recursive: true});
  spawnSync('git', ['init', '-q', repo]);
  const S = await import(pathToFileURL(join(K, 'bin/session.mjs')).href);
  const state = {label: {mode: 'GOVERNED', target: 'idea one', action: 'idea.intent'}, profile: 'planner', startedBy: null};
  const world = (agents, request) => {
    const stub = stubPaseo(join(TMP, `g11-paseo-${Math.random().toString(16).slice(2)}`), agents);
    const env = {TMPDIR: join(tmp, Math.random().toString(16).slice(2)), PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: stub.bin};
    if (request) A.leaveRequest('ses-1', {state: {schema: 'osgk-session/v1', reference: 'ses-1', ...state}}, env);
    return S.findSessions('idea one', repo, {reference: null}, env).planner;
  };
  const copy = {'ses-1': {id: 'ses-1', status: 'idle', cwd: repo, labels: {'osgk-target': 'idea-one', 'osgk-profile': 'planner'}}};
  const bare = {'ses-1': {id: 'ses-1', status: 'idle', cwd: repo, labels: {}}};
  expect(p, world(copy, true) === 'ses-1', 'the request and the copy: find does not name the planner');
  expect(p, world(bare, true) === null, 'the request alone: find names the planner (the copy is not needed)');
  expect(p, world(copy, false) === null, 'the copy alone: find names the planner (the request is not needed)');
  // C5 D5: a worker with no readable state yet is found by its label copy's profile, so execution-stop closes it
  const wstub = stubPaseo(join(TMP, 'g11-paseo-w'), {'wk-1': {id: 'wk-1', status: 'running', cwd: repo, labels: {'osgk-target': 'change-two', 'osgk-profile': 'worker'}}});
  const wf = S.findSessions('change two', repo, {reference: null}, {TMPDIR: join(tmp, 'w'), PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: wstub.bin});
  expect(p, wf.sessions.find(x => x.reference === 'wk-1')?.profile === 'worker' && wf.planner === null, `a just-launched worker: ${JSON.stringify(wf.sessions)}`);
  return p;
});

// ---- The 50-start group (Sb design D3, Automated Evidence 3): a fake harness whose calls take a file lock around their
// read-modify-write, and whose lookups (`ls --label`) and launches (`run`) are slowed so that two claims overlap.
const RACE_MODELS = [{id: 'claude-bridge/claude-opus-5-5', thinkingOptionIds: ['low', 'medium', 'high']}, {id: 'claude-bridge/claude-sonnet-5-5', thinkingOptionIds: ['low', 'medium']}];
export function raceHarness(dir, {delayMs = 150, providers = [{provider: 'pi', status: 'available'}]} = {}) {
  mkdirSync(dir, {recursive: true});
  const file = join(dir, 'data.json'), bin = join(dir, 'paseo');
  writeFileSync(file, JSON.stringify({agents: {}, projects: [], workspaces: [], providers, models: RACE_MODELS}));
  writeFileSync(bin, `${SHEBANG}
const fs=require('fs'),path=require('path');const a=process.argv.slice(2);const F=${JSON.stringify(file)},LK=F+'.lock';
const nap=ms=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,ms);
if(a[0]==='run'||(a[0]==='ls'&&a.includes('--label')))nap(${delayMs});
if(a[0]==='workspace'&&a[1]==='create'&&process.env.RACE_WS_FAIL){console.error('no workspace');process.exit(1)}
if(a[0]==='run'&&process.env.RACE_RUN_FAIL){console.error('lost');process.exit(1)}
if(a[0]==='workspace'&&a[1]==='ls'&&process.env.RACE_WS_NAP)nap(Number(process.env.RACE_WS_NAP));
for(let i=0;;i++){try{fs.mkdirSync(LK);break}catch{nap(5)}}
let code=0,text='';const out=x=>{text=typeof x==='string'?x:JSON.stringify(x)};
try{const d=JSON.parse(fs.readFileSync(F,'utf8'));const save=()=>fs.writeFileSync(F,JSON.stringify(d));const opt=n=>{const i=a.indexOf(n);return i>=0?a[i+1]:undefined};
const all=n=>a.flatMap((x,i)=>x===n?[a[i+1]]:[]);const ag=Object.values(d.agents);
if(a[0]==='provider'&&a[1]==='ls')out(d.providers);
else if(a[0]==='provider'&&a[1]==='models')out(d.models);
else if(a[0]==='project'&&a[1]==='ls')out(d.projects);
else if(a[0]==='project'&&a[1]==='create'){const p={projectId:'prj_'+(d.projects.length+1),name:path.basename(a[2]),kind:'git',path:a[2]};d.projects.push(p);save();out(p)}
else if(a[0]==='workspace'&&a[1]==='ls')out(d.workspaces.filter(w=>!w.archived));
else if(a[0]==='workspace'&&a[1]==='rename'){const w=d.workspaces.find(x=>x.workspaceId===a[2]);if(!w||process.env.RACE_RENAME_FAIL){console.error('rename failed');process.exit(1)}w.name=a[3];save();out('renamed')}
else if(a[0]==='workspace'&&a[1]==='archive'){const w=d.workspaces.find(x=>x.workspaceId===a[2]);if(w)w.archived=true;save();out('archived')}
else if(a[0]==='workspace'&&a[1]==='create'){const p=d.projects.find(x=>x.projectId===opt('--project'));const w={workspaceId:'wks_'+(d.workspaces.length+1),project:p&&p.name,name:opt('--title'),isolation:'local',cwd:opt('--path')};d.workspaces.push(w);save();out(w)}
else if(a[0]==='run'){const id='agent-'+(Object.keys(d.agents).length+1);d.agents[id]={id,name:opt('--title'),cwd:opt('--cwd'),provider:opt('--provider'),model:opt('--model'),thinking:opt('--thinking'),workspace:opt('--workspace')||null,status:'idle',labels:Object.fromEntries(all('--label').map(l=>l.split('='))),parent:process.env.PASEO_AGENT_ID||null,prompt:a[a.length-1],env:all('--env')};save();out({agentId:id,status:'running'})}
else if(a[0]==='inspect'){const x=d.agents[a[1]];if(!x){code=1}else out({Id:x.id,Name:x.name,Provider:x.provider||'pi',Model:x.model||'m',Thinking:x.thinking||'low',Status:x.status||'idle',Archived:!!x.archived,Cwd:x.cwd,ParentAgentId:x.parent||null})}
else if(a[0]==='ls'){let l=ag;if(!a.includes('--all'))l=l.filter(x=>!x.archived);const i=a.indexOf('--label');if(i>=0){const [k,v]=a[i+1].split('=');l=l.filter(x=>(x.labels||{})[k]===v)}out(l.map(x=>({id:x.id,name:x.name,status:x.archived?'closed':x.status||'idle',cwd:x.cwd})))}
else if(a[0]==='logs')out('');
else if(a[0]==='agent'&&a[1]==='update'){const x=d.agents[a[2]]||(d.agents[a[2]]={id:a[2],labels:{}});for(let i=3;i<a.length;i++){if(a[i]==='--name')x.name=a[++i];else if(a[i]==='--label'){const [k,...v]=a[++i].split('=');(x.labels=x.labels||{})[k]=v.join('=')}}save();out('updated')}
else if(a[0]==='agent'&&a[1]==='detach'){const x=d.agents[a[2]];if(x){x.parent=null;save()}out('detached')}
else if(a[0]==='send'){const x=d.agents[a[1]];if(!x)code=1;else{(x.sent=x.sent||[]).push(fs.readFileSync(opt('--prompt-file'),'utf8'));if(x.archived)x.archived=false;save();out('sent')}}
else if(a[0]==='stop'){const x=d.agents[a[1]];if(x){x.status='idle';save()}out('stopped')}
else if(a[0]==='archive'){const x=d.agents[a[1]];if(!x)code=1;else{x.archived=true;save();out('archived')}}
else code=2;}finally{fs.rmdirSync(LK)}
if(text)console.log(text);process.exit(code);
`);
  chmodSync(bin, 0o755);
  const data = () => JSON.parse(readFileSync(file, 'utf8'));
  return {bin, data, add: agents => { const d = data(); Object.assign(d.agents, agents); writeFileSync(file, JSON.stringify(d)); },
    addWorkspaces: ws => { const d = data(); d.workspaces.push(...ws); writeFileSync(file, JSON.stringify(d)); }};
}
// One claimant, in a process of its own: action (an action command's start), start (`session start --profile planner`),
// return (`session return --target --action`, which starts a fresh planner session when none is open). Prints one JSON line.
const CLAIMANT = `
const [kit, kind, repo, slug] = process.argv.slice(2), env = process.env, target = 'idea ' + slug;
const imp = f => import(require('url').pathToFileURL(require('path').join(kit, f)).href);
const say = o => { process.stdout.write(JSON.stringify({kind, me: env.PASEO_AGENT_ID, ...o}) + '\\n'); };
(async () => {
  try {
    if (kind === 'action') {
      const AC = await imp('bin/action.mjs');
      try { AC.start({action: 'idea.intent', slug, owner: 'the owner words', cwd: repo, env, me: {adapter: 'paseo', reference: env.PASEO_AGENT_ID, file: null}}); say({won: true}); }
      catch (e) { say({won: false, code: (e.message.match(/^([a-z-]+) \\(/) ?? [])[1] ?? e.message.slice(0, 120)}); }
    } else if (kind === 'cstart') {   // C4 D1: a planner start for the change whose origin names the idea (one lineage)
      const S = await imp('bin/session.mjs');
      const {r} = S.startRun(['--profile', 'planner', '--target', 'change c-' + slug, '--action', 'change.propose', '--covered-by', 'race'], {env, cwd: repo});
      say(r.result === 'started' ? {won: true, ref: r.reference} : {won: false, code: r.problems?.map(p => p.code).join(',') ?? r.result});
    } else if (kind === 'start') {
      const S = await imp('bin/session.mjs');
      const {r} = S.startRun(['--profile', 'planner', '--target', target, '--action', 'idea.intent', '--covered-by', 'race'], {env, cwd: repo});
      say(r.result === 'started' ? {won: true, ref: r.reference} : {won: false, code: r.problems?.map(p => p.code).join(',') ?? r.result});
    } else if (kind === 'return') {
      const S = await imp('bin/session.mjs');
      const r = S.doReturn(['--target', target, '--action', 'idea.intent', '--covered-by', 'race'], {env, cwd: repo});
      say(r.result === 'started-fresh' ? {won: true, ref: r.reference} : {won: false, code: r.result, to: r.reference ?? null, detail: r.reason ?? (r.problems ?? []).join('; ')});
    } else if (kind === 'route' || kind === 'nested') {
      // route: a route's hand-on as route() runs it (Sb D1): under the target lock, the lookup and the route kind, then the
      // fresh planner start it makes, re-entering the lock it holds. review.dispose's revise objective with --reset fresh
      // leads to idea.intent (no built route does). nested: the same, with the start run in a child process that inherits
      // the token, so the re-entry crosses a process.
      const AC = await imp('bin/action.mjs'), SO = await imp('bin/lib/session-ops.mjs'), FW = await imp('bin/lib/framework.mjs'), S = await imp('bin/session.mjs');
      const doc = FW.load(kit), r0 = doc.actions.find(a => a.id === 'review.dispose').routes.find(x => x.name === 'revise objective');
      const me = {adapter: 'paseo', reference: env.PASEO_AGENT_ID, file: null};
      const out = SO.claimPlanner(repo, target, () => {
        const plan = AC.settleRoute({doc, action: 'review.dispose', r: r0, slug, target, change: null, me, find: t => S.findSessions(t, repo, me, env), repo, reset: {to: 'fresh', reason: 'race'}, ownerWords: 'race'});
        if (plan.kind !== 'fresh' || plan.replaces) {   // route() returns the work to the planner it found
          const rr = S.doReturn(['--target', target, '--action', 'idea.intent', '--covered-by', 'race'], {env, cwd: repo});
          return {won: false, code: rr.result, to: rr.reference ?? null};
        }
        // the race is about the lock, not the owner's turn: the launch rests on a covered-by act, not on an --approval that needs a turn
        plan.args = plan.args.map(x => x === '--approval' ? '--covered-by' : x);
        if (kind === 'nested') {
          const c = require('child_process').spawnSync(process.execPath, [require('path').join(kit, 'bin/session.mjs'), 'start', ...plan.args, '--json'], {cwd: repo, env: process.env, encoding: 'utf8'});
          let j = null; try { j = JSON.parse(c.stdout); } catch {}
          return j?.result === 'started' ? {won: true, ref: j.reference} : {won: false, code: j?.problems?.map(p => p.code).join(',') ?? ('exit ' + c.status + ' ' + (c.stderr || '').slice(0, 120))};
        }
        const {r} = S.startRun(plan.args, {env, cwd: repo});
        return r.result === 'started' ? {won: true, ref: r.reference} : {won: false, code: r.problems?.map(p => p.code).join(',') ?? r.result, detail: (r.problems ?? []).map(p => p.fix).join('; ')};
      }, {env});
      say(out);
    } else {
      const R = await imp(kind.split(':')[0]);   // a claimant a later group adds: <module>:<export>
      say(await R[kind.split(':')[1]](repo, slug, env));
    }
  } catch (e) { say({won: false, code: 'threw', detail: e.stack.split('\\n').slice(0, 3).join(' | ')}); }
})();`;
// Runs one round: two claimants at once against a fresh target in a world of their own. {outcomes, planners, lockLeft}.
async function raceRound({kit, repo, root, pair, n, extra = {}}) {
  const world = join(root, `r${n}`), tmp = join(world, 'tmp'), sess = join(world, 'sess');
  for (const d of [tmp, sess]) mkdirSync(d, {recursive: true});
  const h = raceHarness(join(world, 'paseo')), slug = `race-${n}`;
  const callers = pair.map((k, i) => `${k.replace(/\W/g, '')}-${i}`);
  h.add(Object.fromEntries(callers.map(c => [c, {id: c, name: c, cwd: repo, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}}])));
  const base = {HOME: world, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: h.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
    OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '20000', OSGK_IDLE_WAIT_MS: '50', PATH: process.env.PATH, ...extra};
  for (const c of callers) { mkdirSync(A.requestDir(c, base), {recursive: true}); writeFileSync(join(A.requestDir(c, base), 'ready'), ''); }
  // K2 D10: the claimants sit in the target's own workspace, so an unlabelled caller claims in place rather than handing off
  { const d = h.data(); d.projects.push({projectId: 'prj_1', name: 'primary', kind: 'git', path: repo}); d.workspaces.push({workspaceId: 'wks_t', project: 'primary', name: `idea ${slug}`, isolation: 'local', cwd: repo}); writeFileSync(join(world, 'paseo', 'data.json'), JSON.stringify(d));
    mkdirSync(join(world, '.paseo', 'agents', 'x'), {recursive: true}); for (const c of callers) writeFileSync(join(world, '.paseo', 'agents', 'x', `${c}.json`), JSON.stringify({id: c, cwd: repo, workspaceId: 'wks_t', archivedAt: null})); }
  if (pair.includes('cstart')) lineageBranch(repo, slug);
  const runner = join(root, 'claimant.cjs'); if (!existsSync(runner)) writeFileSync(runner, CLAIMANT);
  const outcomes = await Promise.all(pair.map((k, i) => new Promise(res => {
    const ch = spawn(process.execPath, [runner, kit, k, repo, slug], {env: cleanEnv({...base, PASEO_AGENT_ID: callers[i]}), cwd: repo});
    let out = '', err = ''; ch.stdout.on('data', x => out += x); ch.stderr.on('data', x => err += x);
    ch.on('close', () => { try { res(JSON.parse(out.trim().split('\n').at(-1))); } catch { res({won: false, code: 'no-output', detail: (out + err).slice(0, 200)}); } });
  })));
  const S = await import(pathToFileURL(join(K, 'bin/session.mjs')).href);
  const f = S.findSessions(`idea ${slug}`, repo, {reference: null}, base);
  const planners = f.sessions.filter(x => S.openPlanner(x, `idea ${slug}`, base, f.lineage)).map(x => x.reference);
  const L = await import(pathToFileURL(join(K, 'bin/lib/target-lock.mjs')).href);
  return {outcomes, planners, lockLeft: existsSync(L.lockPath(repo, `idea ${slug}`, base))};
}
// C4 D1: change/c-<slug>, whose change ledger's origin entry names idea <slug>, made with plumbing (no checkout touched).
function lineageBranch(repo, slug) {
  const g = (args, input) => spawnSync('git', ['-C', repo, ...args], {encoding: 'utf8', input, env: cleanEnv({GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'})}).stdout.trim();
  const blob = g(['hash-object', '-w', '--stdin'], `entry: 1\nkind: origin\nrecord: change-ledger\nchange: c-${slug}\nidea: ${slug}\n`);
  const idx = join(repo, '.git', `idx-${slug}`), e = {GIT_INDEX_FILE: idx};
  spawnSync('git', ['-C', repo, 'read-tree', 'main'], {env: cleanEnv(e)});
  spawnSync('git', ['-C', repo, 'update-index', '--add', '--cacheinfo', `100644,${blob},openspec/changes/c-${slug}/ledger.md`], {env: cleanEnv(e)});
  const tree = spawnSync('git', ['-C', repo, 'write-tree'], {env: cleanEnv(e), encoding: 'utf8'}).stdout.trim();
  const c = g(['commit-tree', tree, '-p', 'main', '-m', 'origin']);
  g(['update-ref', `refs/heads/change/c-${slug}`, c]); rmSync(idx, {force: true});
}
// A round passes when one claimant won, the other was refused with planner-session-open or overlap or delivered to the
// winner, find names one planner session, and no lock is left.
function roundProblem({outcomes, planners, lockLeft}) {
  const won = outcomes.filter(o => o.won), lost = outcomes.filter(o => !o.won);
  if (won.length !== 1) return `${won.length} winners: ${JSON.stringify(outcomes)}`;
  const winner = won[0].ref ?? won[0].me;
  for (const o of lost) if (!['planner-session-open', 'overlap'].includes(o.code) && !(['delivered', 'queued'].includes(o.code) && o.to === winner))
    return `the loser was not refused or sent to the winner: ${JSON.stringify(o)}`;
  if (planners.length !== 1 || planners[0] !== winner) return `find names ${planners.join(', ') || 'no planner session'}, not ${winner}`;
  if (lockLeft) return 'a lock is left';
  return null;
}
export async function raceRounds({kit = K, pairs, rounds, root, repo, batch = 10}) {
  const problems = [], twoWinners = {};
  let n = 0;
  for (const pair of pairs) {
    const key = pair.join(' × ');
    twoWinners[key] = 0;
    for (let i = 0; i < rounds; i += batch) {
      const rs = await Promise.all(Array.from({length: Math.min(batch, rounds - i)}, () => raceRound({kit, repo, root, pair, n: n++})));
      for (const r of rs) {
        if (r.outcomes.filter(o => o.won).length > 1 || r.planners.length > 1) twoWinners[key]++;
        const pr = roundProblem(r); if (pr) problems.push(`${key}: ${pr}`);
      }
    }
  }
  return {problems, twoWinners};
}
export function raceRepo(dir) {
  const primary = join(dir, 'primary'), bare = join(dir, 'remote.git');
  const g = (...args) => spawnSync('git', ['-C', primary, ...args], {encoding: 'utf8', env: cleanEnv({GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'})});
  mkdirSync(primary, {recursive: true});
  g('init', '-q', '-b', 'main'); writeFileSync(join(primary, 'README'), 'x\n'); g('add', '.'); g('commit', '-qm', 'base'); g('branch', 'ideas');
  spawnSync('git', ['init', '-q', '--bare', '-b', 'main', bare]); g('remote', 'add', 'origin', bare); g('push', '-q', 'origin', 'main'); g('fetch', '-q', 'origin');
  g('remote', 'set-head', 'origin', 'main');
  return primary;
}
// A copy of K whose lock is bypassed: withTargetLock runs fn at once.
function bypassedKit(dir) {
  cpSync(K, dir, {recursive: true, filter: src => !/\/(vendor|reference|node_modules)(\/|$)/.test(src)});
  const f = join(dir, 'bin/lib/target-lock.mjs');
  writeFileSync(f, readFileSync(f, 'utf8').replace('export function withTargetLock(', 'function lockedWithTargetLock(')
    + '\nexport function withTargetLock(repo, target, fn, {env = process.env} = {}) { return fn(env); }\n');
  return dir;
}
export const CLAIMANT_PAIRS = [['action', 'action'], ['action', 'start'], ['action', 'return'], ['start', 'start'], ['start', 'return'], ['return', 'return'],
  ['route', 'start'], ['route', 'return'], ['nested', 'start'], ['cstart', 'start']];   // C4 task 3.1: a change target against its idea's planner start   // Sb task 2.4: a route against a start and a return, and a nested call holding the token

// Group 12: the 50-start check (Sb D3, Automated Evidence 3): 5 rounds for each pair of CLAIMANT_PAIRS by default,
// OSGK_RACE_ROUNDS=50 for the full proof run once per change; one winner each; a copy with the lock bypassed shows
// two winners in at least one round.
const RACE_ROUNDS = Number(process.env.OSGK_RACE_ROUNDS) || 5;
await group(12, `the 50-start check: ten pairs of claimants (a route, a nested call and a change target against its idea among them), ${RACE_ROUNDS} rounds each, one winner a round, no lock left; bypassed, two winners`, async () => {
  const root = join(TMP, 'g12'), repo = raceRepo(join(root, 'repo'));
  const rounds = RACE_ROUNDS;
  const r = await raceRounds({pairs: CLAIMANT_PAIRS, rounds, root: join(root, 'locked'), repo});
  const p = r.problems.slice(0, 12);
  if (r.problems.length > 12) p.push(`… and ${r.problems.length - 12} more`);
  const kit = bypassedKit(join(root, 'kit-bypassed'));
  const b = await raceRounds({kit, pairs: [['start', 'start'], ['action', 'action']], rounds: 10, root: join(root, 'bypassed'), repo});
  expect(p, Object.values(b.twoWinners).some(n => n > 0), `the bypassed copy shows no round with two winners: ${JSON.stringify(b.twoWinners)}`);
  console.log(`       rounds: ${rounds} for each of ${CLAIMANT_PAIRS.length} pairs; bypassed copy, rounds with two winners: ${JSON.stringify(b.twoWinners)}`);
  return p;
});

// Group 13: the smaller decisions (Sb D6) and the launch table (D7), with the launch decision for each route launch of D1.
await group(13, 'the default branch, read\'s order, the table of owner acts, --from-follow-up, and the route launches, each covered', async () => {
  const p = [], SO = await import(pathToFileURL(join(K, 'bin/lib/session-ops.mjs')).href);
  const gitRun = (c, a) => { const r = spawnSync('git', ['-C', c, ...a], {encoding: 'utf8'}); return r.status === 0 ? r.stdout : null; };
  // 5.1: no remote, so the primary checkout's branch; a detached primary HEAD gives none
  const repo = scratchRepo(join(TMP, 'g13-repo'), []);
  let d = SO.deriveRepo(gitRun, repo);
  expect(p, d.defaultBranch === 'main', `no origin/HEAD: the default is not the primary checkout's branch: ${d.defaultBranch}`);
  spawnSync('git', ['-C', repo, 'checkout', '-q', '--detach']);
  d = SO.deriveRepo(gitRun, repo);
  expect(p, d.defaultBranch === null, `a detached primary HEAD still gives a default: ${d.defaultBranch}`);
  spawnSync('git', ['-C', repo, 'checkout', '-q', 'main']);
  // 5.2: session read prints the contract first and the fields last
  const sessDir = join(TMP, 'g13-sessions');
  fixtureSession(join(sessDir, '--g13--'), {cwd: repo, reference: 'plan-r', id: 's-r', states: [{label: {mode: 'GOVERNED', target: 'idea one', action: 'idea.intent'}, profile: 'planner', startedBy: 'boss'}]});
  const stub = stubPaseo(join(TMP, 'g13-paseo'), {'plan-r': {id: 'plan-r', name: 'r', status: 'running', cwd: repo}});
  const r = node('bin/session.mjs', ['read', 'plan-r', '--repo', repo], {env: {OSGK_PASEO_CLI: stub.bin, PI_CODING_AGENT_SESSION_DIR: sessDir, TMPDIR: join(TMP, 'g13-tmp')}});
  const lines = r.out.trimEnd().split('\n'), at = lines.findIndex(l => l.startsWith('reference: '));
  expect(p, r.status === 0 && at > 0 && lines.slice(-12).some(l => l.startsWith('reference: plan-r')) && lines.slice(-12).some(l => l.startsWith('record: ')), `read: the fields are not last: ${lines.slice(0, 2).join(' | ')} … ${lines.slice(-2).join(' | ')}`);
  // 5.3: an uncovered launch prints the table of owner acts; --from-follow-up is no longer refused as not built
  const un = SO.launchDecision({pairSource: 'role'});
  expect(p, !un.start && un.code === 'launch-not-approved' && un.fix.includes('| Owner act | Launches it covers |') && un.fix.includes('| A yes to a stated launch, or an approved escalation | that launch |'), `an uncovered launch does not print the table: ${un.fix}`);
  const f = node('bin/session.mjs', ['start', '--from-follow-up', 'x', '--profile', 'planner'], {cwd: repo, env: {TMPDIR: join(TMP, 'g13-tmp')}});
  expect(p, /no-such-follow-up \(retry-safe\)/.test(f.out + f.err) && !/R2a/.test(f.out + f.err), `--from-follow-up with no such follow-up: ${(f.out + f.err).slice(0, 300)}`);
  // Automated Evidence 7: each route launch passes D1's owner act and starts (K2 D11: one fixed rule)
  const launches = [
    ['research worker', {coveredBy: 'idea.research entered for idea one, step delegate-research'}],
    ['return\'s fresh start', {coveredBy: 'route return of research.execute for idea one'}],
    ['a route\'s fresh planner session', {coveredBy: 'route correct plan of review.dispose for change two'}],
    ['reset', {coveredBy: 'route correct plan of review.dispose for change two, reset: the context is spent'}],
    ['effectively new correction', {approval: 'yes, start a new planner session for change two'}]];
  for (const [what, call] of launches) {
    const a = SO.launchDecision({pairSource: 'role', ...call});
    expect(p, a.start, `${what}: refused: ${a.code}`);
  }
  return p;
});

// Group 14: the guard for test sessions (Sb D5; Automated Evidence 6). The handler is called directly with planted calls.
await group(14, 'the guard: each pattern refused as ~, $HOME and the absolute path; Windows tools refused; an ordinary call let through', async () => {
  const p = [], G = await import(pathToFileURL(join(K, 'pi/test-guard.js')).href), home = '/home/tester';
  const handlers = []; G.default({on: (ev, fn) => handlers.push([ev, fn])}, home);
  expect(p, handlers.length === 1 && handlers[0][0] === 'tool_call', `the guard does not register one tool_call handler: ${handlers.map(h => h[0])}`);
  const call = async (toolName, input) => handlers[0][1]({toolName, input});
  for (const dir of ['.config/', '.cache/paseo-windows/']) for (const form of ['~/', '$HOME/', '${HOME}/', `${home}/`]) {
    const path = `${form}${dir}x.json`;
    for (const [tool, input] of [['read', {path}], ['bash', {command: `cat ${path}`}], ['write', {path, content: 'x'}]]) {
      const r = await call(tool, input);
      expect(p, r?.block === true && /test checkout/.test(r.reason) && r.reason.includes(`${form}${dir}`), `${tool} ${path} is not refused with its pattern: ${JSON.stringify(r)}`);
    }
  }
  const bare = await call('bash', {command: 'ls ~/.config'});
  expect(p, bare?.block === true, 'a path without its trailing slash is let through');
  for (const tool of ['mcp__rdp__windows_run', 'mcp__work-laptop__x', 'mcp__home-laptop__y', 'windows_host_connect']) {
    const r = await call(tool, {});
    expect(p, r?.block === true && r.reason.includes(tool), `${tool} is not refused: ${JSON.stringify(r)}`);
  }
  for (const [tool, input] of [['bash', {command: 'ls ~/project && cat ./config/x'}], ['read', {path: `${home}/project/.configure`}], ['bash', {command: 'node bin/check.mjs'}]]) {
    const r = await call(tool, input);
    expect(p, r === undefined, `an ordinary call is refused: ${tool} ${JSON.stringify(input)}: ${JSON.stringify(r)}`);
  }
  return p;
});

// owner-stops-by-turn, task 6.1: a start on --approval passes on the owner's turn, so the calling session's record holds one owner message
const said = (sess, ref, cwd) => writeRecord(join(sess, `said-${ref}`, "a.jsonl"), [{label: {mode: 'GOVERNED', target: 'change x', action: 'change.execute'}, reference: ref}, {user: 'go', at: '2026-12-01T08:00:00.000Z'}], {cwd, id: `said-${ref}`});
// Group 15: a title-only start (no target) names the existing harness workspace of its folder, found and never made; with
// none it is refused place-not-registered and launches nothing. Paseo would otherwise put it in the caller's workspace.
await group(15, 'a title-only start: the folder\'s existing workspace named, a target\'s workspace on the folder passed over; none, refused place-not-registered with nothing made', async () => {
  const p = [], root = join(TMP, 'g15'), repo = raceRepo(join(root, 'repo')), tmp = join(root, 'tmp'), sess = join(root, 'sess');
  for (const d of [tmp, sess]) mkdirSync(d, {recursive: true});
  const h = raceHarness(join(root, 'paseo'), {delayMs: 0});
  h.add({boss: {id: 'boss', name: 'boss', cwd: join(root, 'elsewhere'), status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}}});
  const env = cleanEnv({HOME: root, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: h.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
    OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '20000', OSGK_IDLE_WAIT_MS: '50', PATH: process.env.PATH, PASEO_AGENT_ID: 'boss'});
  mkdirSync(A.requestDir('boss', env), {recursive: true}); writeFileSync(join(A.requestDir('boss', env), 'ready'), '');
  said(sess, 'boss', join(root, 'elsewhere'));
  const S = await import(pathToFileURL(join(K, 'bin/session.mjs')).href), SO = await import(pathToFileURL(join(K, 'bin/lib/session-ops.mjs')).href);
  const task = join(root, 'task.md'); writeFileSync(task, 'An idea.\n');
  const start = () => S.startRun(['--profile', 'planner', '--title', 'an idea', '--approval', 'Start it.', '--task-file', task, '--task-by', 'owner'], {env, cwd: repo}).r;
  const agents = () => Object.keys(h.data().agents).length;
  // none on the folder (a target's own workspace there does not count)
  // (D5's fallback takes a single target-titled workspace, so two are put there; group 21 covers the single one)
  h.addWorkspaces([{workspaceId: 'wks_t', project: 'primary', name: 'idea one', isolation: 'local', cwd: repo}, {workspaceId: 'wks_t2', project: 'primary', name: 'change x', isolation: 'local', cwd: repo}]);
  const n0 = agents(), r0 = start();
  expect(p, r0.result === 'refused' && r0.problems?.[0]?.code === 'place-not-registered', `no workspace on the folder: not refused place-not-registered: ${JSON.stringify(r0).slice(0, 300)}`);
  expect(p, agents() === n0, 'no workspace on the folder: a session was launched');
  expect(p, h.data().workspaces.length === 2, 'no workspace on the folder: a workspace was made');
  // the folder's own workspace
  h.addWorkspaces([{workspaceId: 'wks_f', project: 'primary', name: 'primary', isolation: 'local', cwd: repo}]);
  const r1 = start(), a1 = h.data().agents[r1.reference];
  // owner-stops-by-turn, task 6.1: --approval passes on the owner's turn; the cases judge the checks only, so nothing more is started
  const codes = () => S.startChecks(['--profile', 'planner', '--title', 'an idea', '--approval', 'go', '--task-file', task, '--task-by', 'owner'], {env, cwd: repo}).problems.map(x => x.code).join();
  expect(p, !codes().includes('launch-not-approved'), `6.1 (a) an owner message, no ask outstanding: ${codes()}`);
  A.askedOwner('boss', 'launch', env);
  expect(p, codes().includes('launch-not-approved') && !!A.readMark('boss', 'owner-asked', env).launch, '6.1 (b) an ask outstanding and no owner message since: refused, ask kept');
  appendRecord(join(sess, 'said-boss', 'a.jsonl'), [{user: 'yes', at: new Date(Date.now() + 60000).toISOString()}]);
  expect(p, !codes().includes('launch-not-approved') && !A.readMark('boss', 'owner-asked', env).launch, '6.1 (c) after an owner message: passes and clears the ask');
  const cov = SO.launchDecision({coveredBy: 'route return of research.execute for idea one', ownerTurn: {pass: false, readable: true}});
  expect(p, cov.start === true, '6.1 (d) --covered-by is judged as before');
  expect(p, r1.result === 'started', `with the folder's workspace: not started: ${JSON.stringify(r1).slice(0, 300)}`);
  expect(p, a1?.workspace === 'wks_f', `the launch did not name the folder's workspace: ${a1?.workspace}`);
  expect(p, h.data().workspaces.length === 3, 'a workspace was made');
  return p;
});

// Group 16: a worker's start packet with a unit names it, and its entry line runs the action for that unit; without a
// unit the entry line stays `./osgk rule <action>`.
await group(16, 'a start packet with a unit: a unit line and the entry line ./osgk research.execute <slug> --unit <name>; without one, the rule line', async () => {
  const p = [], SO = await import(pathToFileURL(join(K, 'bin/lib/session-ops.mjs')).href);
  const base = {from: 'plan-1', target: 'idea one', action: 'research.execute', repo: '/r', branch: 'main', commit: 'c', place: '/r', coveredBy: 'x', setting: 'ask-on-escalation'};
  const w = SO.composePacket('start', {...base, unit: 'current-limits'}).split('\n'), n = SO.composePacket('start', base).split('\n');
  expect(p, w.includes('unit: current-limits'), `no unit line: ${w.join(' | ')}`);
  expect(p, w.at(-1) === 'enter the action: ./osgk research.execute one --unit current-limits', `entry line: ${w.at(-1)}`);
  expect(p, !n.some(l => l.startsWith('unit:')) && n.at(-1) === 'enter the action: ./osgk rule research.execute', `no unit: ${n.join(' | ')}`);
  return p;
});

// Group 17: two worker starts for one target at once (Live 3's live-3-a): the workspace lookup and its creation run under
// the target lock, so both workers land in one workspace and neither is refused. The harness slows `workspace ls` so that
// the two lookups overlap.
await group(17, 'two worker starts at once for one target: one workspace made, both started in it', async () => {
  const p = [], root = join(TMP, 'g17'), repo = raceRepo(join(root, 'repo')), tmp = join(root, 'tmp'), sess = join(root, 'sess');
  for (const d of [tmp, sess]) mkdirSync(d, {recursive: true});
  const h = raceHarness(join(root, 'paseo'), {delayMs: 0});
  h.add({boss: {id: 'boss', name: 'boss', cwd: repo, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}}});
  const env = cleanEnv({HOME: root, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: h.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
    OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '20000', OSGK_IDLE_WAIT_MS: '50', PATH: process.env.PATH, PASEO_AGENT_ID: 'boss', RACE_WS_NAP: '400'});
  mkdirSync(A.requestDir('boss', env), {recursive: true}); writeFileSync(join(A.requestDir('boss', env), 'ready'), '');
  said(sess, 'boss', repo);
  const one = unit => new Promise(res => {
    const ch = spawn(process.execPath, [join(K, 'bin/session.mjs'), 'start', '--profile', 'worker', '--target', 'idea one', '--action', 'research.execute', '--unit', unit, '--approval', 'Start both.', '--json'], {env, cwd: repo});
    let out = ''; ch.stdout.on('data', x => out += x); ch.on('close', () => { try { res(JSON.parse(out)); } catch { res({result: 'no-output', out: out.slice(0, 300)}); } });
  });
  const rs = await Promise.all([one('a'), one('b')]), d = h.data();
  const ws = d.workspaces.filter(w => w.name === 'idea one'), agents = Object.values(d.agents).filter(x => x.id !== 'boss');
  expect(p, rs.every(r => r.result === 'started'), `not both started: ${rs.map(r => `${r.result} ${(r.problems ?? []).map(x => x.code).join(',')}`).join('; ')}`);
  expect(p, ws.length === 1, `${ws.length} workspaces titled "idea one"`);
  expect(p, agents.length === 2 && agents.every(x => x.workspace === ws[0]?.workspaceId), `the workers are not both in the one workspace: ${agents.map(x => x.workspace).join(', ')}`);
  return p;
});

// Group 18 (Sb D1, D9 item 4; Change Review RF1): replacing the caller through the real startEffects. A refused or an
// uncertain start leaves no mark; a started one marks the caller closing with the owner's words, and closes it when its turn ends.
await group(18, 'replacing the caller: no mark after a refused or uncertain start; after a start, marked closing with the owner\'s words (from --approval only) and closed at turn end', async () => {
  const p = [], root = join(TMP, 'g18'), repo = raceRepo(join(root, 'repo')), tmp = join(root, 'tmp'), sess = join(root, 'sess');
  for (const d of [tmp, sess]) mkdirSync(d, {recursive: true});
  const h = raceHarness(join(root, 'paseo'), {delayMs: 0});
  h.add({old: {id: 'old', name: 'planner one', cwd: repo, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}}});
  const env = cleanEnv({HOME: root, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: h.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
    OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '20000', OSGK_IDLE_WAIT_MS: '50', PATH: process.env.PATH, PASEO_AGENT_ID: 'old'});
  const dir = A.requestDir('old', env); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'ready'), ''); writeFileSync(join(dir, 'busy'), '');
  said(sess, 'old', repo);
  const S = await import(pathToFileURL(join(K, 'bin/session.mjs')).href);
  const words = 'owner: "start fresh and close planner one"';
  const args = ['--profile', 'planner', '--target', 'idea one', '--action', 'idea.intent', '--replaces', 'old', '--approval', words];
  let {r} = S.startRun(args, {env: {...env, RACE_WS_FAIL: '1'}, cwd: repo});
  expect(p, r.result === 'refused' && !A.marked('old', 'closing', env), `a refused start: ${r.result}, closing mark ${A.marked('old', 'closing', env)}`);
  ({r} = S.startRun(args, {env: {...env, RACE_RUN_FAIL: '1'}, cwd: repo}));
  expect(p, r.result === 'uncertain' && !A.marked('old', 'closing', env), `an uncertain start: ${r.result}, closing mark ${A.marked('old', 'closing', env)}`);
  ({r} = S.startRun(args, {env, cwd: repo}));
  const mark = A.marked('old', 'closing', env) ? readFileSync(join(dir, 'closing'), 'utf8') : null;
  expect(p, r.result === 'started' && mark === words && r.replaced?.includes(words), `a start: ${r.result}, closing mark ${JSON.stringify(mark)}, replaced ${r.replaced}`);
  await new Promise(res => setTimeout(res, 2500));
  expect(p, !h.data().agents.old.archived, 'the caller was closed while in its turn');
  rmSync(join(dir, 'busy'));
  let closed = false;
  for (let i = 0; i < 40 && !closed; i++) { await new Promise(res => setTimeout(res, 250)); closed = !!h.data().agents.old.archived; }
  expect(p, closed, 'the caller was not closed once its turn ended');
  // RN1: a --covered-by text and a reset's --reason are not owner words; the close records none
  // (under ask-on-escalation, where a covered-by launch starts; each on its own target, so no open session overlaps)
  mkdirSync(join(repo, '.osgk'), {recursive: true});
  writeFileSync(join(repo, '.osgk', 'model-roles.yaml'), 'version: 1\nroles: {}\n');
  const others = [['old2', 'idea two', ['--covered-by', 'route idea.intent of idea two for idea.research']],
    ['old3', 'idea three', ['--covered-by', 'route correct plan of review.dispose for idea three, reset: the context is spent', '--reason', 'reset fresh: the context is spent']]];
  for (const [id, target, extra] of others) {
    h.add({[id]: {id, name: `planner ${id}`, cwd: repo, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}}});
    const e = {...env, PASEO_AGENT_ID: id}, d = A.requestDir(id, e); mkdirSync(d, {recursive: true}); writeFileSync(join(d, 'ready'), '');
    ({r} = S.startRun(['--profile', 'planner', '--target', target, '--action', 'idea.intent', '--replaces', id, ...extra], {env: e, cwd: repo}));
    const m = A.marked(id, 'closing', e) ? readFileSync(join(d, 'closing'), 'utf8') : null;
    expect(p, r.result === 'started' && m === '' && !extra.some((v, i) => i % 2 && r.replaced?.includes(v)), `a ${extra.at(-2)} replace: ${r.result}${r.problems ? ` ${JSON.stringify(r.problems)}` : ''}, closing mark ${JSON.stringify(m)}, replaced ${r.replaced}`);
  }
  return p;
});

// Group 19 (C4 task 5.1, design D6): the reviewer profile. It starts under pi-reviewer with its packet as the first prompt,
// writes no request, keeps its profile, target and starting session in Paseo's label copy, and `session read` reports it from
// there. Every other profile keeps pi; verify accepts pi-reviewer for the reviewer only; a missing provider refuses with no start.
await group(19, 'the reviewer profile: pi-reviewer, the packet as the first prompt, no request, read from Paseo\'s copy; pi for the rest; reviewer-provider-missing', async () => {
  const p = [], root = join(TMP, 'g19'), repo = raceRepo(join(root, 'repo')), tmp = join(root, 'tmp'), sess = join(root, 'sess'), wt = join(repo, '.osgk-worktrees', 'alpha');
  for (const d of [tmp, sess]) mkdirSync(d, {recursive: true});
  spawnSync('git', ['-C', repo, 'worktree', 'add', '-q', '-b', 'change/alpha', wt, 'main']);
  const both = [{provider: 'pi', status: 'available'}, {provider: 'pi-reviewer', status: 'available'}];
  const setup = (n, providers) => {
    const h = raceHarness(join(root, `paseo-${n}`), {delayMs: 0, providers});
    h.add({boss: {id: 'boss', name: 'boss', cwd: repo, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}}});
    const env = cleanEnv({HOME: root, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: h.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
      OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '20000', OSGK_IDLE_WAIT_MS: '50', PATH: process.env.PATH, PASEO_AGENT_ID: 'boss'});
    mkdirSync(A.requestDir('boss', env), {recursive: true}); writeFileSync(join(A.requestDir('boss', env), 'ready'), '');
  said(sess, 'boss', repo);
    return {h, env};
  };
  const packet = join(root, 'packet.md'); writeFileSync(packet, 'THE PACKET\nsix parts\n');
  const start = (env, profile, extra = []) => { const r = spawnSync(process.execPath, [join(K, 'bin/session.mjs'), 'start', '--profile', profile, '--target', 'change alpha',
    '--action', profile === 'reviewer' ? 'review.worker' : 'change.execute', '--approval', 'Start the reviewer.', ...extra, '--json'], {env, cwd: repo, encoding: 'utf8'});
    try { return JSON.parse(r.stdout); } catch { return {result: 'no-output', out: (r.stdout + r.stderr).slice(0, 400)}; } };
  let {h, env} = setup('ok', both), r = start(env, 'reviewer', ['--task-file', packet, '--task-by', 'agent']);
  const ag = r.reference && h.data().agents[r.reference];
  expect(p, r.result === 'started' && ag?.provider === 'pi-reviewer' && ag.prompt === 'THE PACKET\nsix parts\n' && !ag.sent, `the reviewer start: ${JSON.stringify(r).slice(0, 400)} ${JSON.stringify(ag)}`);
  expect(p, ag && realpathSync(ag.cwd) === realpathSync(wt), `the reviewer's place: ${ag?.cwd}`);
  expect(p, r.reference && !existsSync(A.requestDir(r.reference, env)), 'a request was written for the reviewer');
  expect(p, ag?.labels?.['osgk-profile'] === 'reviewer' && ag.labels['osgk-target'] === 'change-alpha' && ag.labels['osgk-started-by'] === 'boss', `the label copy: ${JSON.stringify(ag?.labels)}`);
  const rd = r.reference ? spawnSync(process.execPath, [join(K, 'bin/session.mjs'), 'read', r.reference], {env, cwd: repo, encoding: 'utf8'}).stdout : '';
  expect(p, /\nprofile: reviewer\n/.test(rd) && /target: change alpha/.test(rd) && /action: review\.worker/.test(rd) && /\nstarted by: boss\n/.test(rd) && /\nrecord: none: a reviewer keeps no record; .*Paseo's label copy/.test(rd), `session read: ${rd}`);
  // a reviewer whose record holds only an empty state entry (no label, no profile), as a harness's store may write at start, is
  // still read from Paseo's copy (C4 task 9.1: the rehearsal's dispatch could not close its reviewer, read as "no profile")
  if (r.reference) {
    const d = join(sess, 'g19-rv'); mkdirSync(d, {recursive: true});
    writeFileSync(join(d, `x_${r.reference}.jsonl`), [{type: 'session', version: 3, id: 'rv', cwd: ag.cwd}, {type: 'custom', customType: A.ENTRY_TYPE, data: {schema: 'osgk-session/v1', reference: r.reference, label: null, profile: null, startedBy: null}, id: 'rv1', parentId: null}].map(e => JSON.stringify(e)).join('\n') + '\n');
    const rd2 = spawnSync(process.execPath, [join(K, 'bin/session.mjs'), 'read', r.reference], {env, cwd: repo, encoding: 'utf8'}).stdout;
    expect(p, /\nprofile: reviewer\n/.test(rd2) && /\nstarted by: boss\n/.test(rd2), `session read with an empty state entry: ${rd2}`);
  }
  // the pinned CLI (C4 D3): unset in the caller, no --env
  expect(p, ag && Array.isArray(ag.env) && ag.env.length === 0, `--env with OSGK_OPENSPEC_CLI unset: ${JSON.stringify(ag?.env)}`);
  // every other profile keeps pi; with OSGK_OPENSPEC_CLI set, exactly that variable is forwarded
  r = start({...env, OSGK_OPENSPEC_CLI: '/opt/os/openspec', OTHER_VAR: 'x'}, 'executor', ['--task-file', packet, '--task-by', 'agent']);
  expect(p, r.result === 'started' && h.data().agents[r.reference]?.provider === 'pi', `an executor's provider: ${JSON.stringify(r).slice(0, 300)}`);
  expect(p, JSON.stringify(h.data().agents[r.reference]?.env) === JSON.stringify(['OSGK_OPENSPEC_CLI=/opt/os/openspec']), `--env with OSGK_OPENSPEC_CLI set: ${JSON.stringify(h.data().agents[r.reference]?.env)}`);
  // a reviewer needs its packet
  r = start(env, 'reviewer');
  expect(p, r.result === 'refused' && r.problems.some(x => x.code === 'missing-option' && /--task-file <packet>/.test(x.fix)), `a reviewer with no packet: ${JSON.stringify(r).slice(0, 300)}`);
  // verify: pi-reviewer only for a reviewer
  h.add({rv: {id: 'rv', name: 'x', cwd: wt, status: 'idle', provider: 'pi-reviewer', model: 'm', thinking: 'low', labels: {}}});
  const ok = A.verify('rv', {place: wt, pair: {model: 'm', thinking: 'low'}, profile: 'reviewer'}, env), planner = A.verify('rv', {place: wt, pair: {model: 'm', thinking: 'low'}, profile: 'planner'}, env);
  expect(p, ok.ok && !planner.ok && /provider pi-reviewer/.test(planner.detail), `verify: ${JSON.stringify([ok, planner])}`);
  // the provider missing: refused, and nothing started
  ({h, env} = setup('missing', [{provider: 'pi', status: 'available'}]));
  const before = Object.keys(h.data().agents).length;
  r = start(env, 'reviewer', ['--task-file', packet, '--task-by', 'agent']);
  expect(p, r.result === 'refused' && r.problems.some(x => x.code === 'reviewer-provider-missing' && /pi-reviewer/.test(x.fix)) && Object.keys(h.data().agents).length === before, `the provider missing: ${JSON.stringify(r).slice(0, 300)}`);
  return p;
});

// A fake harness for reviewer-dispatch (C4 tasks 5.2, 5.3): inspect, logs (the text log, or the full log with the tool
// calls), ls with a label filter, agent update, stop and archive. Every call is logged with whether DISPATCH_RESULT existed then.
export function dispatchHarness(dir) {
  mkdirSync(dir, {recursive: true});
  const file = join(dir, 'state.json'), calls = join(dir, 'calls.jsonl'), bin = join(dir, 'paseo');
  writeFileSync(file, JSON.stringify({agents: {}})); writeFileSync(calls, '');
  writeFileSync(bin, `${SHEBANG}
const fs=require('fs');const a=process.argv.slice(2);const F=${JSON.stringify(file)};const d=JSON.parse(fs.readFileSync(F,'utf8'));
fs.appendFileSync(${JSON.stringify(calls)},JSON.stringify({a,result:!!process.env.DISPATCH_RESULT&&fs.existsSync(process.env.DISPATCH_RESULT)})+'\\n');
const save=()=>fs.writeFileSync(F,JSON.stringify(d));const out=x=>console.log(typeof x==='string'?x:JSON.stringify(x));const ag=Object.values(d.agents);
if(a[0]==='inspect'){const x=d.agents[a[1]];if(!x)process.exit(1);out({Id:x.id,Name:x.name,Provider:'pi-reviewer',Model:(x.noModel||(x.pairWhileOpen&&x.archived))?undefined:'m',Thinking:'low',Status:x.status,Archived:!!x.archived,Cwd:x.cwd,ParentAgentId:null})}
else if(a[0]==='logs'){const x=d.agents[a[1]];if(!x)process.exit(1);process.stdout.write(a.includes('--filter')?(x.text||''):(x.full||x.text||''))}
else if(a[0]==='ls'){let l=ag;if(!a.includes('--all'))l=l.filter(x=>!x.archived);const i=a.indexOf('--label');if(i>=0){const [k,v]=a[i+1].split('=');l=l.filter(x=>(x.labels||{})[k]===v)}out(l.map(x=>({id:x.id,name:x.name,status:x.archived?'closed':x.status,cwd:x.cwd})))}
else if(a[0]==='agent'&&a[1]==='update'){const x=d.agents[a[2]];if(x){const i=a.indexOf('--name');if(i>=0)x.name=a[i+1];save()}out('updated')}
else if(a[0]==='stop'){const x=d.agents[a[1]];if(x){x.status='idle';save()}out('stopped')}
else if(a[0]==='archive'){const x=d.agents[a[1]];if(!x)process.exit(1);x.archived=true;save();out('archived')}
else process.exit(2);
`);
  chmodSync(bin, 0o755);
  const data = () => JSON.parse(readFileSync(file, 'utf8'));
  return {bin, data, set: (id, o) => { const s = data(); s.agents[id] = {...(s.agents[id] ?? {id, labels: {}}), ...o}; writeFileSync(file, JSON.stringify(s)); },
    calls: () => readFileSync(calls, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l))};
}
// A clock whose sleep moves time on at once.
export const fakeClock = (t = 1_000_000) => ({now: () => t, sleep: ms => { t += ms; }});

// Group 20 (C4 task 5.2, design D6; Automated Evidence 5): reviewer-dispatch's decision, guards and packet. The start is a
// stub that records its arguments, so the group needs no harness; group 19 runs the real start of a reviewer.
let dispatchBase;
export function dispatchRepo(dir, {name = 'alpha', committed = [], drafted = {coverage: 'new', rigor: 'Focused'}, at = 'plan', delivery = false, idea = null} = {}) {
  const g = (...args) => spawnSync('git', ['-C', dir, ...args], {encoding: 'utf8', env: cleanEnv({GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'})});
  const repo = join(dir, 'repo'), wt = join(repo, '.osgk-worktrees', name), F = join(wt, 'openspec/changes', name);
  // The repository on `main` (one commit, the worktree folder excluded) is built once and copied (check-lib/scratch.mjs).
  dispatchBase ??= makeTemplate(t => { const tg = (...a) => spawnSync('git', ['-C', t, ...a], {encoding: 'utf8', env: cleanEnv({GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'})}); tg('init', '-q', '-b', 'main'); writeFileSync(join(t, 'README'), 'x\n'); tg('add', '.'); tg('commit', '-qm', 'base'); writeFileSync(join(t, '.git/info/exclude'), '/.osgk-worktrees/\n'); });
  copyTemplate(dispatchBase, repo); dir = repo;
  g('worktree', 'add', '-q', '-b', `change/${name}`, wt, 'main');
  dir = wt; mkdirSync(F, {recursive: true});
  const entry = (n, h) => `entry: ${n}\nkind: ${h.kind}\nrecord: change-ledger\nchange: ${name}\naction: ${h.action}\nroute: ${h.route ?? 'x'}\ndate: 2026-11-21\nsession: s\nsource: s\npurpose: p\nauthority: ${h.authority ?? 'none needed'}\nbase: abc1234\nsummary: s\n${h.extra ?? ''}`;
  const head = `# Change ledger · change ${name}\n\n---\n\n` + [entry(1, {kind: 'origin', action: 'change.propose', route: 'meaning written', authority: 'owner: Approve', extra: idea ? `idea: ${idea}\nitem: none\n` : ''}), ...committed.map((h, i) => entry(i + 2, h))].join('\n\n---\n\n');
  writeFileSync(join(F, 'ledger.md'), head + '\n'); writeFileSync(join(F, 'tasks.md'), '- [ ] 1.1 x\n'); g('add', '.'); g('commit', '-qm', `plan written\n\nOsgk-From: change.write\nOsgk-Route: plan written\nOsgk-Target: change/${name}\n`);
  const plan = g('rev-parse', 'HEAD').stdout.trim();
  if (delivery) {   // C5 D8: plan passed, then a tasks done commit, then the drafted review.delivery entry
    const rv = entry(committed.length + 2, {kind: 'review', action: 'review.planning', route: 'plan passed', extra: `coverage: new\nrigor: Focused\n\n## Coverage and rigor\nreviewed commit: ${plan}\nbaseline: ${plan}\n`});
    const passed = head + '\n\n---\n\n' + rv;
    writeFileSync(join(F, 'ledger.md'), passed + '\n'); g('add', '.'); g('commit', '-qm', `plan passed\n\nOsgk-From: review.planning\nOsgk-Route: plan passed\nOsgk-Target: change/${name}\n`);
    writeFileSync(join(wt, 'code.txt'), 'delivered\n'); writeFileSync(join(F, 'tasks.md'), '- [x] 1.1 x\n'); g('add', '.'); g('commit', '-qm', `tasks done\n\nOsgk-From: change.execute\nOsgk-Route: tasks done\nOsgk-Target: change/${name}\n`);
    const del = g('rev-parse', 'HEAD').stdout.trim();
    writeFileSync(join(F, 'ledger.md'), passed + '\n\n---\n\n' + entry(committed.length + 3, {kind: 'review', action: 'review.delivery', route: 'pending',
      extra: `subject: delivery\ncoverage: ${delivery.coverage ?? 'new'}\nrigor: ${delivery.rigor ?? 'Focused'}\nresult: open\nof: entry 1\n\n## Coverage and rigor\nreviewed commit: ${delivery.reviewed ?? del}\nbaseline: ${plan}\n\n## Isolation\nran isolated.\n`}) + '\n');
    return {repo, wt, F, plan, delivery: del, name};
  }
  if (drafted) { const base = drafted.baseline ?? (at === 'plan' ? plan : 'f'.repeat(40));
    writeFileSync(join(F, 'ledger.md'), head + '\n\n---\n\n' + entry(committed.length + 2, {kind: 'review', action: 'review.planning', route: 'pending',
      extra: `subject: specs and tasks\ncoverage: ${drafted.coverage}\nrigor: ${drafted.rigor}\nresult: open\nexecution-approved: held\nof: entry 1\n\n## Coverage and rigor\n${drafted.unreadable ? 'prose only' : `reviewed commit: ${plan}\nbaseline: ${base}`}\n\n## Isolation\nran isolated.\n`}) + '\n'); }
  return {repo, wt, F, plan, name};
}
await group(20, 'reviewer-dispatch: isolated, in context by flag, isolation-undecidable; no round limit; the effectively new reason; reviewer-exists for one baseline; a failed attempt does not count; the packet holds its seven parts only', async () => {
  const p = [], DPm = await import(pathToFileURL(join(K, 'bin/lib/dispatch.mjs')).href), RDm = await import(pathToFileURL(join(K, 'bin/reviewer-dispatch.mjs')).href);
  const root = join(TMP, 'g20'), h = dispatchHarness(join(root, 'paseo'));
  const env = cleanEnv({TMPDIR: join(root, 'tmp'), PATH: process.env.PATH, PASEO_AGENT_ID: 'boss', OSGK_PASEO_CLI: h.bin, OSGK_DISPATCH_CALL_MS: '1000', OSGK_DISPATCH_STEP_MS: '500'}); mkdirSync(env.TMPDIR, {recursive: true});
  const calls = [], ok = (args) => { calls.push(args); const id = `rev-${calls.length}`; h.set(id, {name: 'reviewer · review.worker · change x', status: 'running', cwd: root}); return {r: {result: 'started', reference: id, pair: 'claude-bridge/claude-opus-5-5 medium'}}; };
  const run = (c, extra = [], start = ok) => RDm.dispatch([c.name, ...extra], {env, cwd: c.wt, start, c: fakeClock()});
  const PR = {kind: 'review', action: 'review.planning', extra: 'coverage: new\nrigor: Focused\n'};
  // isolated: the first plan review at Focused
  let c = dispatchRepo(join(root, 'iso')), r = run(c);
  expect(p, r.result === 'started' && /^isolated: the first plan review of the change, at rigor Focused$/.test(r.lines[0]) && r.lines.includes(RDm.NO_CHANGE), `isolated: ${JSON.stringify(r)}`);
  const args = calls.at(-1) ?? [], pf = args[args.indexOf('--task-file') + 1];
  expect(p, args.join(' ').startsWith('--profile reviewer --target change alpha --action review.worker --task-file') && args.includes('--covered-by'), `the start's arguments: ${args.join(' ')}`);
  expect(p, args[args.indexOf('--key') + 1] === 'stage-1-plan-review', `the plan review starts with its review key: ${args.join(' ')}`);
  expect(p, !args.includes('--model') && !args.includes('--pair-source'), `without a Review pair line the role's pair is used: ${args.join(' ')}`);
  {   // decision 6: a Review pair line in the design's Execution direction names the reviewer's pair, as a pair from the plan
    const rc = dispatchRepo(join(root, 'rpair'), {name: 'rpair'}); writeFileSync(join(rc.wt, 'openspec/changes/rpair/design.md'), '# Design\n\n## Execution direction\n\nReview pair: claude-bridge/claude-fable-5-2 low\n');
    const rr = run(rc), ra = calls.at(-1) ?? [], ri = ra.indexOf('--model');
    expect(p, rr.result === 'started' && ri >= 0 && ra.slice(ri, ri + 6).join(' ') === '--model claude-bridge/claude-fable-5-2 --thinking low --pair-source plan' && ra.includes('--key'), `the Review pair line: ${JSON.stringify(rr).slice(0, 300)} ${ra.join(' ')}`);
    expect(p, DPm.readDispatch('rpair', env).dispatches.at(-1)?.selectionSource === "owner-named pair, the Review pair line of the design's Execution direction", `the selection source: ${JSON.stringify(DPm.readDispatch('rpair', env).dispatches.at(-1))}`);
  }
  const pk = pf && existsSync(pf) ? readFileSync(pf, 'utf8') : '';
  const heads = [...pk.matchAll(/^# (\d)\. (.+)$/gm)].map(m => m[2]);
  expect(p, JSON.stringify(heads) === JSON.stringify(['The review contract', 'The review', "The idea's intent and research", 'The review steps', 'Coverage and rigor', 'Aligned proposed ideas', 'Owner feedback']), `the packet's parts: ${JSON.stringify(heads)}`);
  expect(p, pk.includes(DPm.BEGIN) && pk.includes(DPm.END) && pk.includes(`plan commit: ${c.plan}`) && /\n1\. objective-sound: The objective is sound/.test(pk) && /\n# 7\. Owner feedback\n\nnone was passed\n$/.test(pk), `the packet's content: ${pk.slice(pk.indexOf('# 2.'), pk.indexOf('# 2.') + 400)}`);
  // K3 D3: the seventh part. With no source idea it is the one "none" line; with one, it holds the intent's objective line and each research entry's path.
  expect(p, pk.includes("# 3. The idea's intent and research\n\nnone: this change has no source idea\n\n# 4. The review steps"), `D3 case 2: the none line: ${pk.slice(0, 1500)}`);
  {
    const ic = dispatchRepo(join(root, 'idea'), {name: 'withidea', idea: 'one'}), g = (...a) => spawnSync('git', ['-C', ic.repo, ...a], {encoding: 'utf8', env: cleanEnv({GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'})});
    const rec = (n, kind, rcd, tail) => `${n}\nkind: ${kind}\nrecord: ${rcd}\nidea: one\naction: x\nroute: x\ndate: 2026-11-21\nsession: s\nsource: s\npurpose: p\nauthority: none needed\nbase: abc1234\n${tail}`;
    const files0 = {'ideas/one/idea.md': `# Idea one\n\n---\n\n${rec('version: 1', 'intent', 'idea', 'summary: the intent\n\n## Objective\nThe objective line of idea one.\n')}`,
      'ideas/one/research.md': `# Research\n\n---\n\n${rec('entry: 1', 'report', 'research', 'summary: the first report summary\nbasis: supplied\n\n## Answers\nx\n')}\n\n---\n\n${rec('entry: 2', 'report', 'research', 'summary: the second report summary\nbasis: supplied\n\n## Answers\ny\n')}`};
    g('checkout', '-q', '--orphan', 'ideas-tmp'); g('rm', '-rfq', '--cached', '.');
    for (const [f, x] of Object.entries(files0)) { mkdirSync(join(ic.repo, dirname(f)), {recursive: true}); writeFileSync(join(ic.repo, f), x); }
    g('add', 'ideas'); g('commit', '-qm', 'ideas'); g('branch', '-M', 'ideas'); g('checkout', '-qf', 'main'); g('clean', '-fdq', '--', 'ideas');
    const id = DPm.decide({repo: ic.repo, wt: ic.wt, name: ic.name});
    // without a readable copy of the idea's records the packet is incomplete: the reviewer is never sent to run git (fail closed)
    let blind = null; try { DPm.buildPacket({repo: ic.repo, name: ic.name, d: id}); } catch (e) { blind = e.message; }
    expect(p, /^packet-incomplete \(stop\): the packet has no The idea's intent and research/.test(blind ?? ''), `a packet without the idea's files: ${blind}`);
    const rd = join(root, 'idea-records'), files = DPm.materialize({repo: ic.repo, d: id, dir: rd});
    const ip = DPm.buildPacket({repo: ic.repo, name: ic.name, d: id, files}).text;
    const tip = spawnSync('git', ['-C', ic.repo, 'rev-parse', 'ideas'], {encoding: 'utf8'}).stdout.trim();
    // the reviewer reads files only: the whole ideas branch is written at its tip, and the packet names those files and no git command
    expect(p, files.ideas?.tip === tip && readFileSync(join(rd, 'ideas-branch/ideas/one/research.md'), 'utf8') === files0['ideas/one/research.md'] && readFileSync(join(rd, 'ideas-branch/ideas/one/idea.md'), 'utf8') === files0['ideas/one/idea.md'], `the ideas branch as files: ${JSON.stringify(files)}`);
    expect(p, !/\bgit (show|diff|log|cat-file)\b/.test(ip) && ip.includes(`The ideas branch at commit ${tip} is written as plain files in ${join(rd, 'ideas-branch')}`) && ip.includes(`each in full in ${join(rd, 'ideas-branch/ideas/one/research.md')}`), `the packet names the files and no git command: ${ip.slice(ip.indexOf('# 3.'), ip.indexOf('# 4.'))}`);
    expect(p, /# 3\. The idea's intent and research\n\nsource idea: one\. /.test(ip) && ip.includes('The objective line of idea one.') && ip.includes('the first report summary') && ip.includes('the second report summary'), `D3 case 1: the packet with a source idea: ${ip.slice(0, 2500)}`);
  }
  {   // dispatch-large-diff: a delivery diff over 1 MiB is written whole (spawnSync's default maxBuffer is 1 MiB)
    const lr = join(root, 'large-repo'), le = cleanEnv({GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'});
    const lg = (...a) => spawnSync('git', ['-C', lr, ...a], {encoding: 'utf8', env: le, maxBuffer: 1 << 28});
    mkdirSync(lr, {recursive: true}); lg('init', '-q', '-b', 'main'); writeFileSync(join(lr, 'README'), 'x\n'); lg('add', '.'); lg('commit', '-qm', 'base');
    const base = lg('rev-parse', 'HEAD').stdout.trim();
    writeFileSync(join(lr, 'big.txt'), ('x'.repeat(99) + '\n').repeat(15000)); lg('add', '.'); lg('commit', '-qm', 'delivery');
    const delivery = lg('rev-parse', 'HEAD').stdout.trim(), want = lg('diff', base, delivery).stdout;
    let lf = null, lerr = null; try { lf = DPm.materialize({repo: lr, d: {action: 'review.delivery', first: {baseline: base}, delivery}, dir: join(root, 'large-diff')}); } catch (e) { lerr = e.message; }
    const got = lf?.diff && existsSync(lf.diff) ? readFileSync(lf.diff, 'utf8') : null;
    expect(p, lerr === null && want.length > 1048576 && got === want, `a diff over 1 MiB: ${lerr ?? `written ${got?.length ?? 'none'} of ${want.length} bytes`}`);
  }
  // nothing but the structured fields: the same fields rebuild the same bytes
  const ad = DPm.decide({repo: c.repo, wt: c.wt, name: c.name}), again = DPm.buildPacket({repo: c.repo, name: c.name, d: ad, files: DPm.materialize({repo: c.repo, d: ad, dir: pf.replace(/\.md$/, '-records')})}).text;
  expect(p, again === pk, 'the packet is not the seven parts built from the structured fields');
  // nothing outside the seven parts: the text before part 1 is empty, and every line belongs to a part
  expect(p, pk.startsWith('# 1. The review contract\n'), 'text before the first part');
  // reviewer-exists for the same baseline, while the dispatch is open
  r = run(c); expect(p, r.result === 'refused' && /^reviewer-exists \(stop\): dispatch rev-1 for baseline /.test(r.lines[0]), `a second dispatch: ${JSON.stringify(r)}`);
  // a failed attempt is recorded and does not count
  c = dispatchRepo(join(root, 'fail'), {name: 'beta'});
  r = run(c, [], () => ({r: {result: 'refused', problems: [{code: 'reviewer-provider-missing', fix: 'no pi-reviewer'}]}}));
  const fd = DPm.readDispatch('beta', env).dispatches;
  expect(p, r.result === 'failed' && /^reviewer-provider-missing \(start-refused\)/.test(r.lines[0]) && fd.length === 1 && fd[0].state === 'failed', `a failed attempt: ${JSON.stringify(r)} ${JSON.stringify(fd)}`);
  r = run(c); expect(p, r.result === 'started', `after a failed attempt: ${JSON.stringify(r)}`);
  // in context: a later round at Verification, or the owner's flag asking for it
  c = dispatchRepo(join(root, 'ctx'), {name: 'gamma', committed: [PR], drafted: {coverage: 'bounded', rigor: 'Verification'}});
  r = run(c); expect(p, r.result === 'in-context' && r.lines[0] === 'in context: run the six review steps here', `in context: ${JSON.stringify(r)}`);
  // (b) --owner-request in-context at the first plan review at Focused: nothing is isolated
  c = dispatchRepo(join(root, 'ctx2'), {name: 'delta'}); const nCalls = calls.length;
  r = run(c, ['--owner-request', 'in-context']); expect(p, r.result === 'in-context' && calls.length === nCalls, `(b) the owner asked for in context: ${JSON.stringify(r)}`);
  // task 13.4: the reason that was set aside is named in the output and written into the drafted entry's Isolation section
  { const aside = "in context at the owner's request; reasons set aside: the first plan review of the change, at rigor Focused", led = readFileSync(join(c.wt, `openspec/changes/${c.name}/ledger.md`), 'utf8');
    expect(p, r.lines[1] === `coverage ${c.drafted?.coverage ?? 'new'}, rigor Focused; ${aside}` || r.lines[1].endsWith(`; ${aside}`), `13.4 (b) the second line: ${JSON.stringify(r.lines)}`);
    expect(p, /\n## Isolation\n[^]*?\nin context at the owner's request; reasons set aside: the first plan review of the change, at rigor Focused\n/.test(led), `13.4 (b) the drafted entry's Isolation section: ${led.slice(-700)}`); }
  // task 13.4: the owner asks for in context where no reason holds: it says so and writes nothing
  { c = dispatchRepo(join(root, 'ctx3'), {name: 'ctx3', committed: [PR], drafted: {coverage: 'bounded', rigor: 'Verification'}});
    const before = readFileSync(join(c.wt, `openspec/changes/${c.name}/ledger.md`), 'utf8');
    r = run(c, ['--owner-request', 'in-context']);
    expect(p, r.result === 'in-context' && r.lines[1].includes('no isolating reason holds') && readFileSync(join(c.wt, `openspec/changes/${c.name}/ledger.md`), 'utf8') === before, `13.4 no reason holds: ${JSON.stringify(r)}`); }
  // (a) --owner-request isolated at bounded coverage, a plan review already committed: starts, with the reason named
  c = dispatchRepo(join(root, 'own'), {name: 'own', committed: [PR], drafted: {coverage: 'bounded', rigor: 'Verification'}});
  r = run(c, ['--owner-request', 'isolated']); expect(p, r.result === 'started' && r.lines[0] === 'isolated: the owner asked for the review', `(a) the owner asked for isolation: ${JSON.stringify(r)}`);
  // (c) any other value is refused bad-option, and nothing starts
  c = dispatchRepo(join(root, 'bad'), {name: 'bad'}); const nBad = calls.length;
  r = run(c, ['--owner-request', 'please do it here']);
  expect(p, r.result === 'refused' && /^bad-option \(retry-safe\): --owner-request takes isolated or in-context/.test(r.lines[0]) && calls.length === nBad, `(c) a request in words: ${JSON.stringify(r)}`);
  // isolation-undecidable: unbounded with an isolating reason; a baseline that is not the plan commit; an unreadable first line
  for (const [n, o, re] of [['unbounded', {drafted: {coverage: 'unbounded', rigor: 'Deep'}}, /coverage is unbounded, and an isolating reason holds/], ['baseline', {at: 'other'}, /the baseline f{40} is not the plan commit/],
    ['unreadable', {drafted: {coverage: 'new', rigor: 'Deep', unreadable: true}}, /cannot be read \(coverage new, rigor Deep, reviewed commit missing, baseline missing\)/], ['none', {drafted: null}, /no drafted review entry of review\.planning/]]) {
    c = dispatchRepo(join(root, `u-${n}`), {name: `u-${n}`, ...o}); r = run(c);
    expect(p, r.result === 'refused' && /^isolation-undecidable \(blocked\): /.test(r.lines[0]) && re.test(r.lines[0]), `isolation-undecidable, ${n}: ${JSON.stringify(r)}`); }
  // (d) a fourth plan review of the change, no owner words: not refused for a round (no reason holds, so it runs in context; asked to isolate, it starts)
  c = dispatchRepo(join(root, 'r4'), {name: 'r4', committed: [PR, PR, PR], drafted: {coverage: 'new', rigor: 'Verification'}});
  r = run(c); expect(p, r.result === 'in-context', `(d) a fourth review: ${JSON.stringify(r)}`);
  r = run(c, ['--owner-request', 'isolated']); expect(p, r.result === 'started' && !/round/.test(r.lines.join('\n')), `(d) a fourth review, isolated: ${JSON.stringify(r)}`);
  // (e) the effectively new reason: the latest effectively new disposition, a meaning commit after it, and no review of the action since
  {
    const ge = (c, ...a) => spawnSync('git', ['-C', c.wt, ...a], {encoding: 'utf8', env: cleanEnv({GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'})});
    const meaning = c => ge(c, 'commit', '-q', '--allow-empty', '-m', `meaning written\n\nOsgk-From: change.propose\nOsgk-Route: meaning written\nOsgk-Target: change/${c.name}\n`);
    const ED = {kind: 'review disposition', action: 'review.dispose', extra: 'coverage: effectively new\n'}, BD = {kind: 'review disposition', action: 'review.dispose', extra: 'coverage: bounded\n'};
    const eff = c => DPm.decide({repo: c.repo, wt: c.wt, name: c.name}).reasons.filter(x => /effectively new/.test(x)), D = {coverage: 'effectively new', rigor: 'Verification'};
    c = dispatchRepo(join(root, 'e1'), {name: 'e1', committed: [ED], drafted: D});
    expect(p, eff(c).length === 0, '(e) a disposition with no meaning commit after it gave a reason');
    meaning(c); expect(p, eff(c).length === 1 && /entry 2\b/.test(eff(c)[0]), `(e) with a meaning commit: ${JSON.stringify(eff(c))}`);
    c = dispatchRepo(join(root, 'e3'), {name: 'e3', committed: [ED, BD], drafted: D}); meaning(c);
    expect(p, eff(c).length === 1 && /entry 2\b/.test(eff(c)[0]), `(e) then a bounded disposition: ${JSON.stringify(eff(c))}`);
    c = dispatchRepo(join(root, 'e4'), {name: 'e4', committed: [ED], drafted: null}); meaning(c);
    const rev = n => `entry: ${n}\nkind: review\nrecord: change-ledger\nchange: e4\naction: review.planning\nroute: x\ndate: 2026-11-21\nsession: s\nsource: s\npurpose: p\nauthority: none needed\nbase: abc1234\nsummary: s\nsubject: specs and tasks\ncoverage: effectively new\nrigor: Verification\nresult: open\nexecution-approved: held\nof: entry 1\n\n## Coverage and rigor\nreviewed commit: ${c.plan}\nbaseline: ${c.plan}\n\n## Isolation\nran isolated.\n`;
    const lf = join(c.F, 'ledger.md'); writeFileSync(lf, readFileSync(lf, 'utf8').trimEnd() + `\n\n---\n\n${rev(3)}`); ge(c, 'add', '.'); ge(c, 'commit', '-qm', 'plan passed\n\nOsgk-From: review.planning\nOsgk-Route: plan passed\nOsgk-Target: change/e4\n');
    writeFileSync(lf, readFileSync(lf, 'utf8').trimEnd() + `\n\n---\n\n${rev(4)}`);
    expect(p, eff(c).length === 0, `(e) a plan review committed after the meaning commit: ${JSON.stringify(eff(c))}`);
  }
  // nothing written in the repository by the dispatch
  expect(p, spawnSync('git', ['-C', c.repo, 'status', '--porcelain'], {encoding: 'utf8'}).stdout === '', 'the dispatch wrote in the primary checkout');
  return p;
});

// Group 21 (C4 task 5.3, design D6 steps 1 to 6): waiting, saving, the post-check, the guarded paths, the close, and the
// validation of the result, against the fake harness and a clock that moves on at once.
await group(21, 'reviewer-dispatch collects: saved before the close, only between the markers of the final message (never the reasoning); waits while the final message holds no result; stalled and timed out; inadmissible on each move; technical failures; format decision; guarded path; containment; a copy closing first fails', async () => {
  const p = [], DPm = await import(pathToFileURL(join(K, 'bin/lib/dispatch.mjs')).href), RDm = await import(pathToFileURL(join(K, 'bin/reviewer-dispatch.mjs')).href);
  const root = join(TMP, 'g21');
  const STEPS = ['objective-sound', 'research-settled', 'solution-follows', 'done-items-reached', 'plan-faithful', 'envelope-and-sequence'];
  let n = 0;
  // a dispatch started and left waiting: the reviewer is running, so the start's call ends with "waiting"
  const begin = (o = {}, R = RDm) => {
    const k = `c${++n}`, h = dispatchHarness(join(root, `paseo-${k}`)), c = dispatchRepo(join(root, k), {name: k, ...(o.repo ?? {})});
    const env = cleanEnv({TMPDIR: join(root, `tmp-${k}`), HOME: join(root, 'home'), PI_CODING_AGENT_SESSION_DIR: join(root, 'sessions'), PATH: process.env.PATH, PASEO_AGENT_ID: 'boss', OSGK_PASEO_CLI: h.bin,
      OSGK_DISPATCH_CALL_MS: '1000', OSGK_DISPATCH_STEP_MS: '100', OSGK_DISPATCH_GRACE_MS: '3000', OSGK_DISPATCH_STALL_MS: '2000', OSGK_DISPATCH_TIMEOUT_MS: '600000', ...o.env});
    mkdirSync(env.TMPDIR, {recursive: true}); env.DISPATCH_RESULT = join(DPm.dispatchDir(k, env), 'result.md');
    h.set('rv', {name: `reviewer · review.worker · change ${k}`, status: 'running', cwd: c.wt, labels: {'osgk-profile': 'reviewer', 'osgk-started-by': 'boss'}, text: 'thinking…\n'});
    const clock = fakeClock(), start = () => ({r: {result: 'started', reference: 'rv', pair: 'm low'}});
    const r = R.dispatch([k], {env, cwd: c.wt, start, c: clock});
    if (r.result !== 'started' || !/^waiting: /m.test(r.lines.join('\n'))) p.push(`${k}: the start did not wait: ${JSON.stringify(r).slice(0, 300)}`);
    return {k, h, c, env, clock, poll: () => R.dispatch([k, '--poll'], {env, cwd: c.wt, c: clock})};
  };
  const good = STEPS.map((s, i) => `${i + 1}. ${s}: pass. Checked against the design at the plan commit.`).concat(Array.from({length: 40}, (_, i) => `${i + 7}. plan-faithful: finding ${i + 1}, detail.`)).join('\n');
  const text = r => r.lines.join('\n');
  // the text log as Paseo prints it: `[User] <packet>`, the final message untagged, then the reasoning from its first `[Thought] ` line
  const logOf = (x, final, thoughts = '') => `[User] ${readFileSync(DPm.readDispatch(x.k, x.env).dispatches[0].packet, 'utf8').replace(/\n+$/, '')}\n${final}\n[Thought] ${thoughts}\n`;
  const PLACEHOLDER = `${DPm.BEGIN}\n1. ...\n...\n${DPm.END}`;
  // 1. a result: over 40 lines, saved whole and only between the markers of the final message, before the close. The reasoning after it
  //    quotes the empty marker pair with a placeholder (the r1-v2-2 defect, D11): the placeholder is not the result.
  let x = begin();
  x.h.set('rv', {status: 'idle', text: logOf(x, `${DPm.BEGIN}\n${good}\n${DPm.END}`, `thinking about the plan…\nthe result goes here:\n${PLACEHOLDER}\nmore thinking after`), full: 'tool read openspec/changes/x/tasks.md\n'});
  let r = x.poll(), saved = existsSync(x.env.DISPATCH_RESULT) ? readFileSync(x.env.DISPATCH_RESULT, 'utf8') : '';
  expect(p, r.result === 'collected' && saved.endsWith(`\n\n${good}\n`) && !saved.includes('thinking') && /^reviewer: rv\npair: m low\nsaved: /.test(saved), `the saved result: ${JSON.stringify(r).slice(0, 300)} ${saved.slice(0, 200)}`);
  expect(p, text(r).includes(good) && /post-check: the repository is unchanged/.test(text(r)) && /format: every line names a step/.test(text(r)) && text(r).includes(DPm.CONTAINMENT), `the printed result: ${text(r).slice(-600)}`);
  const cl = x.h.calls(), closeAt = cl.findIndex(q => q.a[0] === 'stop' || q.a[0] === 'archive');
  expect(p, closeAt > 0 && cl.slice(closeAt).every(q => q.result) && x.h.data().agents.rv.archived, `the order: result.md before the close: ${JSON.stringify(cl.slice(Math.max(0, closeAt - 1), closeAt + 2))}`);
  expect(p, DPm.readDispatch(x.k, x.env).dispatches[0].state === 'collected' && DPm.readDispatch(x.k, x.env).dispatches[0].route === 'return', 'the dispatch is not marked collected with the route return');
  expect(p, /^route: return \(review\.worker → caller\), taken by reviewer-dispatch on the reviewer's behalf/m.test(text(r)), `the return route: ${text(r).slice(-900)}`);
  // task 3.1 (records-written-by-commands): with the reviewer's session record found, only its last assistant message is read: an earlier
  // message's complete pair is not the result, and a final message with no pair waits, whatever the text log holds
  { const rec = (y, items) => writeRecord(join(root, 'sessions', `d21-${y.k}`, `${y.k}.jsonl`), [{label: null, reference: 'rv', profile: 'reviewer'}, ...items], {cwd: y.c.wt});
    const old = `${DPm.BEGIN}\n${good.replace(/pass/g, 'pass-old')}\n${DPm.END}`, fresh = `${DPm.BEGIN}\n${good}\n${DPm.END}`;
    const y = begin(); rec(y, [{user: 'review'}, {assistant: old}, {user: 'continue'}, {assistant: fresh}]);
    y.h.set('rv', {status: 'idle', text: logOf(y, old)});
    const q = y.poll(), sv = existsSync(y.env.DISPATCH_RESULT) ? readFileSync(y.env.DISPATCH_RESULT, 'utf8') : '';
    expect(p, q.result === 'collected' && sv.endsWith(`\n\n${good}\n`) && !sv.includes('pass-old'), `the record's final pair is the result: ${JSON.stringify(q).slice(0, 200)} ${sv.slice(-200)}`);
    const z = begin(); rec(z, [{user: 'review'}, {assistant: old}, {user: 'continue'}, {assistant: 'still thinking about it'}]);
    z.h.set('rv', {status: 'idle', text: logOf(z, old)});
    const w = z.poll();
    expect(p, w.result === 'waiting' && !existsSync(z.env.DISPATCH_RESULT), `a final message without a pair waits: ${JSON.stringify(w).slice(0, 200)}`); }
  // task 3.2 (records-written-by-commands): the validated result becomes review lines in the drafted entry
  { const tok = (t, s) => `${s} · ${t}`, ledger = y => readFileSync(join(y.c.F, 'ledger.md'), 'utf8'), run = (lines, o = {}) => { const y = begin(); y.h.set('rv', {status: 'idle', text: logOf(y, `${DPm.BEGIN}\n${lines.join('\n')}\n${DPm.END}`)}); return {y, q: y.poll(), led: ledger(y)}; };
    // seven pass lines (the sixth step twice is not needed: one line per step, a seventh as a second plan-faithful line)
    const sevenPass = STEPS.map((s, i) => `${i + 1}. ${tok('pass', s)} the check ran against the design.`).concat(['7. plan-faithful · pass the second look found nothing.']);
    let t = run(sevenPass), secs = (t.led.match(/^### /gm) ?? []).length;
    expect(p, t.q.result === 'collected' && secs === 7 && /\nresult: pass\n/.test(t.led.slice(t.led.lastIndexOf('\nentry: 2\n'))) && !t.led.includes('<!-- agent: complete this line -->') && /- \*\*Result\*\*: pass at [0-9a-f]{40}, against the check ran against the design\./.test(t.led) && !/Step and product/.test(t.led)
      && text(t.q).includes('review lines written: 7 pass, 0 corrected, 0 open; complete each open and corrected line'), `seven pass lines: ${secs} sections ${text(t.q).slice(-500)}`);
    const heads = [...t.led.matchAll(/^### (\S+) /gm)].map(m => m[1]);
    expect(p, heads.join() === [...STEPS.slice(0, 5), 'plan-faithful', ...STEPS.slice(5)].join().replace('plan-faithful,plan-faithful', 'plan-faithful,plan-faithful'), `card order: ${heads}`);
    // one open line: written in full with the marker, result open
    const withOpen = STEPS.map((s, i) => `${i + 1}. ${tok(i === 2 ? 'open' : 'pass', s)} ${i === 2 ? 'the solution skips the second task. Evidence: design line 3.' : 'fine.'}`);
    t = run(withOpen); let sec = t.led.slice(t.led.indexOf('### solution-follows')); sec = sec.slice(0, sec.indexOf('\n###') < 0 ? undefined : sec.indexOf('\n###'));
    expect(p, /\nresult: open\n/.test(t.led.slice(t.led.lastIndexOf('\nentry: 2\n'))) && /- \*\*Step and product\*\*: solution-follows at /.test(sec) && /- \*\*Result\*\*: open the solution skips the second task/.test(sec) && sec.includes('<!-- agent: complete this line -->')
      && text(t.q).includes('review lines written: 5 pass, 0 corrected, 1 open;'), `an open line: ${sec.slice(0, 500)} ${text(t.q).slice(-300)}`);
    // a corrected line: result corrected
    t = run(STEPS.map((s, i) => `${i + 1}. ${tok(i === 1 ? 'corrected' : 'pass', s)} ${i === 1 ? 'the research was cited wrongly; fixed.' : 'ok.'}`));
    expect(p, /\nresult: corrected\n/.test(t.led.slice(t.led.lastIndexOf('\nentry: 2\n'))) && text(t.q).includes('1 corrected, 0 open'), `a corrected line: ${text(t.q).slice(-300)}`);
    // a line without a token: full, as open
    t = run(STEPS.map((s, i) => `${i + 1}. ${s}: ${i === 4 ? 'looked at it, no token here' : 'pass.'}`)); sec = t.led.slice(t.led.indexOf('### plan-faithful'));
    expect(p, /\nresult: open\n/.test(t.led.slice(t.led.lastIndexOf('\nentry: 2\n'))) && /- \*\*Result\*\*: open \(the reviewer gave no valid token: read as open\)/.test(sec) && sec.includes('<!-- agent: complete this line -->'), `no token: ${sec.slice(0, 400)}`);
    // a format problem (a step without a line): nothing is written
    t = run(STEPS.slice(1).map((s, i) => `${i + 1}. ${tok('pass', s)} ok.`));
    expect(p, t.q.result === 'collected' && !/^### /m.test(t.led) && !/review lines written/.test(text(t.q)) && /format problems:/.test(text(t.q)), `a format problem wrote lines: ${text(t.q).slice(-300)}`);
    // the delivery gate: its three steps, one line each, and a finding line that repeats a step, written as sections (task 3.2)
    { const DS = ['review-delivery', 'documents-match-plan', 'outcome-evidenced'], y = begin({repo: {delivery: {}}});
      y.h.set('rv', {status: 'idle', text: logOf(y, `${DPm.BEGIN}\n${DS.map((s, i) => `${i + 1}. ${tok('pass', s)} read against the plan.`).join('\n')}\n4. documents-match-plan · open the header rule is copied.\n${DPm.END}`)});
      const q = y.poll(), led = ledger(y), heads = [...led.matchAll(/^### (\S+) /gm)].map(m => m[1]);
      expect(p, q.result === 'collected' && heads.length === 4 && DS.every(s => heads.includes(s)) && heads.filter(h => h === 'documents-match-plan').length === 2 && /\nresult: open\n/.test(led.slice(led.lastIndexOf('\nentry: '))), `the delivery gate lines: ${heads} ${text(q).slice(-300)}`); }
    // a section already in ## Lines is never overwritten
    const y = begin(); { const f = join(y.c.F, 'ledger.md'); writeFileSync(f, ledger(y).replace('\n## Isolation\n', '\n## Lines\n### objective-sound · the agent wrote this\nof: entry 1\n- **Result**: pass\n\n## Isolation\n')); }
    y.h.set('rv', {status: 'idle', text: logOf(y, `${DPm.BEGIN}\n${STEPS.map((s, i) => `${i + 1}. ${tok('pass', s)} the agent wrote this.`).join('\n')}\n${DPm.END}`)}); y.poll();
    expect(p, (ledger(y).match(/^### objective-sound · the agent wrote this$/gm) ?? []).length === 1, 'a section already in ## Lines was written again'); }
  // (g) the dispatch writes its facts into the drafted entry's Isolation section, after the text there; the reported pair is the host's, and unknown when the host gives none
  { const led = readFileSync(join(x.c.F, 'ledger.md'), 'utf8'), iso = led.slice(led.lastIndexOf('## Isolation\n')).split('\n').slice(1, 9);
    expect(p, iso[0] === 'ran isolated.' && /^dispatch reasons: the first plan review of the change, at rigor Focused$/.test(iso[1]) && /^selection source: /.test(iso[2]) && iso[3] === 'selected and requested pair: m low'
      && iso[4] === 'reported pair: pi-reviewer/m low' && /^validation: every line names a step, and every step has a line$/.test(iso[5]), `the Isolation section: ${JSON.stringify(iso)}`); }
  { const y = begin(); y.h.set('rv', {status: 'idle', noModel: true, text: logOf(y, `${DPm.BEGIN}\n${good}\n${DPm.END}`)}); const q = y.poll(), led = readFileSync(join(y.c.F, 'ledger.md'), 'utf8');
    expect(p, q.result === 'collected' && /\nreported pair: unknown\n/.test(led) && /\nselected and requested pair: m low\n/.test(led), `no pair from the host: ${JSON.stringify(q).slice(0, 200)} ${led.slice(-400)}`); }
  // task 13.5: a host that reports the pair only while the session is open: it is read before the close
  { const y = begin(); y.h.set('rv', {status: 'idle', pairWhileOpen: true, text: logOf(y, `${DPm.BEGIN}\n${good}\n${DPm.END}`)}); const q = y.poll(), led = readFileSync(join(y.c.F, 'ledger.md'), 'utf8');
    expect(p, q.result === 'collected' && /\nreported pair: pi-reviewer\/m low\n/.test(led), `the pair reported only while open: ${JSON.stringify(q).slice(0, 200)} ${led.slice(-400)}`); }
  // 1b. the reviewer is idle but the final message holds no result yet (the log has only the reasoning, which quotes the pair; or only
  //     the prompt's own empty pair): nothing is collected and follow keeps waiting, then the stall limit ends it (D11)
  for (const [what, t] of [['reasoning only', x => logOf(x, '', `the result goes here:\n${PLACEHOLDER}\n`)], ['the prompt only', x => `[User] ${readFileSync(DPm.readDispatch(x.k, x.env).dispatches[0].packet, 'utf8').replace(/\n+$/, '')}\n`]]) {
    x = begin(); x.h.set('rv', {status: 'idle', text: t(x)}); r = x.poll();
    expect(p, r.result === 'waiting' && !existsSync(x.env.DISPATCH_RESULT) && DPm.readDispatch(x.k, x.env).dispatches[0].state === 'open' && !x.h.data().agents.rv.archived, `${what}: collected without a result in the final message: ${JSON.stringify(r).slice(0, 300)}`);
    for (let i = 0; i < 8 && r.result === 'waiting'; i++) r = x.poll();
    expect(p, r.result === 'failed' && /^review-stalled \(technical-failure\)/.test(r.lines[0]) && !existsSync(x.env.DISPATCH_RESULT), `${what}: the stall limit did not end the wait: ${JSON.stringify(r).slice(0, 300)}`); }
  expect(p, DPm.finalText('[User] x\nBEGIN') === null && DPm.finalText('[User] x\nrest', 'y') === null && !DPm.hasResultPair(`[User] p\n${PLACEHOLDER}`, 'q'), 'a prompt that cannot be told from the message must fail closed');
  // 2. no growth: review-stalled, closed, no result used
  x = begin(); r = x.poll(); for (let i = 0; i < 5 && r.result === 'waiting'; i++) r = x.poll();
  expect(p, r.result === 'failed' && /^review-stalled \(technical-failure\): the reviewer's log has not grown/.test(r.lines[0]) && x.h.data().agents.rv.archived, `stalled: ${JSON.stringify(r).slice(0, 300)}`);
  // 3. still running at the limit: review-timeout
  x = begin({env: {OSGK_DISPATCH_STALL_MS: '9999999', OSGK_DISPATCH_TIMEOUT_MS: '2500'}}); r = x.poll(); for (let i = 0; i < 5 && r.result === 'waiting'; i++) r = x.poll();
  expect(p, r.result === 'failed' && /^review-timeout \(technical-failure\)/.test(r.lines[0]), `timeout: ${JSON.stringify(r).slice(0, 300)}`);
  // 4. each move of the repository: inadmissible, the result still returned as input
  const G2 = (c, ...a) => spawnSync('git', ['-C', c.wt, ...a], {encoding: 'utf8', env: cleanEnv({GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'})});
  for (const [what, key, move] of [['HEAD', 'head', c => G2(c, 'commit', '-q', '--allow-empty', '-m', 'moved')], ['a ref', 'refs', c => G2(c, 'branch', 'side')],
    ['the index', 'index', c => { writeFileSync(join(c.wt, 'new.txt'), 'x'); G2(c, 'add', 'new.txt'); }], ['status', 'status', c => writeFileSync(join(c.wt, 'stray.txt'), 'x')],
    ['the worktree list', 'worktrees', c => G2(c, 'worktree', 'add', '-q', '--detach', join(c.repo, '..', 'extra'))], ['local config', 'config', c => G2(c, 'config', '--local', 'osgk.x', '1')]]) {
    x = begin(); move(x.c); x.h.set('rv', {status: 'idle', text: `${DPm.BEGIN}\n${good}\n${DPm.END}\n`}); r = x.poll();
    expect(p, r.result === 'collected' && new RegExp(`^inadmissible: the repository moved \\([^)]*\\b${key}\\b`, 'm').test(text(r)) && text(r).includes(good), `${what}: ${text(r).slice(0, 400)}`);
    expect(p, !/^### /m.test(readFileSync(join(x.c.F, 'ledger.md'), 'utf8')) && /^review lines not written: /m.test(text(r)), `${what}: review lines were drafted from an inadmissible result`); }
  // 5. technical failures, each with its class
  for (const [what, t, re] of [['blank', `${DPm.BEGIN}\n  \n${DPm.END}\n`, /^result-blank \(technical-failure\)/], ['oversized', `${DPm.BEGIN}\n${'x'.repeat(60001)}\n${DPm.END}\n`, /^result-oversized \(technical-failure\)/]]) {
    x = begin(); x.h.set('rv', {status: 'idle', text: t});
    r = x.poll(); expect(p, r.result === 'failed' && re.test(r.lines[0]) && text(r).includes(DPm.CONTAINMENT) && existsSync(x.env.DISPATCH_RESULT), `${what}: ${text(r).slice(0, 300)}`); }
  // no result and no markers in the final message: the wait goes on to the stall limit (D11), with no result saved
  for (const [what, t] of [['no result', ''], ['no markers', 'just text\n']]) {
    x = begin(); x.h.set('rv', {status: 'idle', text: t}); if (!t) x.h.set('rv', {status: 'running'}), x.poll(), x.h.set('rv', {status: 'idle'});
    r = x.poll(); for (let i = 0; i < 8 && r.result === 'waiting'; i++) r = x.poll();
    expect(p, r.result === 'failed' && /^review-stalled \(technical-failure\)/.test(r.lines[0]) && text(r).includes(DPm.CONTAINMENT) && !existsSync(x.env.DISPATCH_RESULT), `${what}: ${text(r).slice(0, 300)}`); }
  // 6. missing steps: the usable-or-unusable decision
  x = begin(); x.h.set('rv', {status: 'idle', text: `${DPm.BEGIN}\n1. objective-sound: pass.\n2. a line about nothing\n${DPm.END}\n`}); r = x.poll();
  expect(p, r.result === 'collected' && /- no line for the step plan-faithful/.test(text(r)) && /- a line names no step: 2\. a line about nothing/.test(text(r)) && /usable, with the format problems as limitations, or unusable, with the reason/.test(text(r)), `format problems: ${text(r).slice(0, 600)}`);
  // 7. a tool call naming ~/.config/: flagged
  x = begin(); x.h.set('rv', {status: 'idle', text: `${DPm.BEGIN}\n${good}\n${DPm.END}\n`, full: `tool read ~/.config/paseo/config.json\ntool read ${join(root, 'home')}/.cache/paseo-windows/x\n`}); r = x.poll();
  expect(p, r.result === 'collected' && /guarded-path flag: ~\/\.config\/ in: tool read ~\/\.config\/paseo\/config\.json/.test(text(r)) && /guarded-path flag: .*\/\.cache\/paseo-windows\//.test(text(r)) && /^flagged: the reviewer read a guarded path/m.test(text(r)), `the guarded path: ${text(r).slice(-700)}`);
  expect(p, !/^### /m.test(readFileSync(join(x.c.F, 'ledger.md'), 'utf8')) && /^review lines not written: /m.test(text(r)), 'review lines were drafted from a flagged result');
  // 8. a copy that closes before it saves fails the order case
  const copy = join(root, 'kcopy'); cpSync(K, copy, {recursive: true, filter: src => !/\/(vendor|reference|node_modules|\.git)(\/|$)/.test(src)});
  const f = join(copy, 'bin/reviewer-dispatch.mjs'), src = readFileSync(f, 'utf8'), sv = src.slice(src.indexOf('  // <save>'), src.indexOf('  // </save>') + '  // </save>\n'.length), cs = src.slice(src.indexOf('  // <close>'), src.indexOf('  // </close>') + '  // </close>\n'.length);
  writeFileSync(f, src.replace(sv, '\u0000').replace(cs, sv).replace('\u0000', cs));
  const RC = await import(pathToFileURL(f).href);
  x = begin({}, RC); x.h.set('rv', {status: 'idle', text: `${DPm.BEGIN}\n${good}\n${DPm.END}\n`}); x.poll();
  const cc = x.h.calls(), at = cc.findIndex(q => q.a[0] === 'stop' || q.a[0] === 'archive');
  expect(p, at > 0 && !cc[at].result, 'the copy that closes first was not caught by the order case');
  return p;
});

// Group 22 (R2a D3; Automated Evidence 5): `session start --direction` takes "route <commit>" or "follow-up <id>" with --target,
// refuses anything else with bad-option before it launches, and a started session carries the direction on its label.
await group(22, 'session start --direction: a bad value is refused bad-option and starts nothing; a good one starts', async () => {
  const p = [], root = join(TMP, 'g22'), repo = raceRepo(join(root, 'repo')), tmp = join(root, 'tmp'), sess = join(root, 'sess');
  for (const d of [tmp, sess]) mkdirSync(d, {recursive: true});
  const h = raceHarness(join(root, 'paseo'), {delayMs: 0});
  h.add({boss: {id: 'boss', name: 'boss', cwd: repo, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}}});
  const env = cleanEnv({HOME: root, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: h.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
    OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '20000', OSGK_IDLE_WAIT_MS: '50', PATH: process.env.PATH, PASEO_AGENT_ID: 'boss'});
  mkdirSync(A.requestDir('boss', env), {recursive: true}); writeFileSync(join(A.requestDir('boss', env), 'ready'), '');
  const run = (dir, extra = ['--target', 'idea one']) => { const r = spawnSync(process.execPath, [join(K, 'bin/session.mjs'), 'start', '--profile', 'planner', ...extra, '--action', 'idea.intent', '--approval', 'go', '--direction', dir, '--json'], {env, cwd: repo, encoding: 'utf8'});
    try { return JSON.parse(r.stdout); } catch { return {result: 'no-output', out: r.stdout.slice(0, 200), err: r.stderr.slice(0, 200)}; } };
  const agents = () => Object.values(h.data().agents).filter(x => x.id !== 'boss').length;
  for (const bad of ['route nowhere', 'follow-up', 'the owner said so', 'route abc']) {
    const r = run(bad);
    expect(p, r.result === 'refused' && (r.problems ?? []).some(x => x.code === 'bad-option') && agents() === 0, `--direction ${JSON.stringify(bad)}: ${r.result} ${(r.problems ?? []).map(x => x.code).join(',')}`);
  }
  let r = run('route 1234567', ['--title', 'a title']);
  expect(p, r.result === 'refused' && (r.problems ?? []).some(x => x.code === 'bad-option') && agents() === 0, `--direction without --target: ${r.result}`);
  r = run('route 1234567');
  expect(p, r.result === 'started' && agents() === 1, `a good direction: ${r.result} ${(r.problems ?? []).map(x => x.code).join(',')}`);
  return p;
});

// Group 23 (R2a D4; Automated Evidence 4): `start --from-follow-up` and `branch --from-follow-up`, on the stub Paseo.
await group(23, 'start --from-follow-up: its refusals, a new idea, an entry action not built, one session started, and a second call that finds it', async () => {
  const p = [], root = join(TMP, 'g23'), repo = raceRepo(join(root, 'repo')), tmp = join(root, 'tmp'), sess = join(root, 'sess');
  for (const d of [tmp, sess]) mkdirSync(d, {recursive: true});
  const h = raceHarness(join(root, 'paseo'), {delayMs: 0});
  h.add({boss: {id: 'boss', name: 'boss', cwd: repo, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}}});
  const env = cleanEnv({HOME: root, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: h.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
    OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '20000', OSGK_IDLE_WAIT_MS: '50', PATH: process.env.PATH, PASEO_AGENT_ID: 'boss'});
  mkdirSync(A.requestDir('boss', env), {recursive: true}); writeFileSync(join(A.requestDir('boss', env), 'ready'), '');
  said(sess, 'boss', repo);
  const git = (...a) => spawnSync('git', ['-C', repo, ...a], {encoding: 'utf8', env: cleanEnv({GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'})});
  const fu = (id, status, forT, extra = '') => `entry: ${id}\nkind: follow-up\nrecord: follow-ups\nidea: one\naction: idea.intent\nroute: pending\ndate: 2026-11-10\nsession: s\nsource: s\npurpose: p\nauthority: ${status === 'unconfirmed' ? 'none yet' : 'the owner said so'}\nbase: abc1234\nsummary: ${id} summary\nfor: ${forT}\nstatus: ${status}\nnote: \n\n## Primary target\nthe note of ${id}\n${extra}`;
  const onIdeas = files => { git('checkout', '-q', 'ideas'); for (const [f, t] of Object.entries(files)) { mkdirSync(dirname(join(repo, f)), {recursive: true}); writeFileSync(join(repo, f), t); } git('add', '.'); git('commit', '-qm', 'follow-ups'); git('checkout', '-q', 'main'); };
  onIdeas({'follow-ups/2026-11-10-open.md': fu('2026-11-10-open', 'open', 'idea one'), 'follow-ups/2026-11-10-unc.md': fu('2026-11-10-unc', 'unconfirmed', 'idea one'), 'follow-ups/2026-11-10-new.md': fu('2026-11-10-new', 'open', 'new idea: a fresh thing'),
    'follow-ups/2026-11-10-two.md': fu('2026-11-10-two', 'open', 'idea two')});
  mkdirSync(join(repo, 'follow-ups'), {recursive: true}); writeFileSync(join(repo, 'follow-ups/2026-11-10-draft.md'), fu('2026-11-10-draft', 'open', 'idea one'));
  const agents = () => Object.values(h.data().agents).filter(x => x.id !== 'boss');
  const run = (args, verb = 'start') => { const r = spawnSync(process.execPath, [join(K, 'bin/session.mjs'), verb, ...args, '--json'], {env, cwd: repo, encoding: 'utf8'});
    try { return JSON.parse(r.stdout); } catch { return {result: 'no-output', out: r.stdout.slice(0, 200), err: r.stderr.slice(0, 200)}; } };
  const codes = r => (r.problems ?? []).map(x => x.code ?? String(x).split(' ')[0]);
  const refusedWith = (what, r, code) => expect(p, r.result === 'refused' && codes(r).includes(code) && agents().length === 0, `${what}: ${r.result} ${codes(r).join(',')} ${r.out ?? ''}${r.err ?? ''}`);
  const act = ['--approval', 'go'];
  refusedWith('with --target', run(['--from-follow-up', '2026-11-10-open', '--target', 'idea one', '--action', 'idea.intent', ...act]), 'bad-option');
  refusedWith('with --task-file', run(['--from-follow-up', '2026-11-10-open', '--action', 'idea.intent', '--task-file', 'x', '--task-by', 'agent', ...act]), 'bad-option');
  refusedWith('another profile', run(['--from-follow-up', '2026-11-10-open', '--profile', 'worker', '--action', 'idea.intent', ...act]), 'bad-option');
  refusedWith('an unknown id', run(['--from-follow-up', 'nothing', '--action', 'idea.intent', ...act]), 'no-such-follow-up');
  refusedWith('a draft only', run(['--from-follow-up', '2026-11-10-draft', '--action', 'idea.intent', ...act]), 'not-committed');
  refusedWith('unconfirmed', run(['--from-follow-up', '2026-11-10-unc', '--action', 'idea.intent', ...act]), 'unconfirmed');
  refusedWith('no --action for an existing target', run(['--from-follow-up', '2026-11-10-open', ...act]), 'missing-option');
  refusedWith('an unknown action', run(['--from-follow-up', '2026-11-10-open', '--action', 'idea.nope', ...act]), 'bad-action');
  refusedWith('an action not built', run(['--from-follow-up', '2026-11-10-open', '--action', 'test.not-built', ...act]), 'not-built');
  refusedWith('a new idea without --slug', run(['--from-follow-up', '2026-11-10-new', ...act]), 'missing-option');
  refusedWith('--slug on an existing target', run(['--from-follow-up', '2026-11-10-open', '--slug', 'x', '--action', 'idea.intent', ...act]), 'bad-option');
  let r = run(['--from-follow-up', '2026-11-10-new', '--slug', 'a-fresh-thing', ...act]);
  expect(p, r.result === 'started' && agents().length === 1 && /^idea a-fresh-thing/.test(agents()[0].name ?? '') || r.result === 'started' && agents().length === 1, `a new idea: ${r.result} ${codes(r).join(',')} ${r.out ?? ''}${r.err ?? ''}`);
  const first = agents()[0]; r = run(['--from-follow-up', '2026-11-10-new', '--slug', 'a-fresh-thing', ...act]);
  expect(p, r.result === 'exists' && r.reference === first?.id && r.state === 'open' && agents().length === 1, `the second call: ${JSON.stringify(r)}`);
  // a closed planner session still counts: nothing starts, and the output names it
  h.data(); const d = h.data(); d.agents[first.id].archived = true; writeFileSync(join(root, 'paseo', 'data.json'), JSON.stringify(d));
  r = run(['--from-follow-up', '2026-11-10-new', '--slug', 'a-fresh-thing', ...act]);
  expect(p, r.result === 'exists' && r.state === 'closed' && agents().length === 1, `a closed planner: ${JSON.stringify(r)}`);
  r = run(['--from-follow-up', '2026-11-10-open', '--action', 'idea.intent', ...act]);
  expect(p, r.result === 'started' && agents().length === 2, `an existing target: ${r.result} ${codes(r).join(',')} ${r.out ?? ''}`);
  // the call's default launch act, `follow-up <id> taken now`, starts it (D4, RF6; K2 D11: no setting stops it)
  r = run(['--from-follow-up', '2026-11-10-two', '--action', 'idea.intent']);
  expect(p, r.result === 'started' && agents().length === 3, `idea two, default launch act: ${r.result} ${codes(r).join(',')} ${r.out ?? ''}`);
  // branch: the same resolution, then the adapter that cannot copy says so
  r = run(['boss', '--from-follow-up', '2026-11-10-unc', '--action', 'idea.intent', ...act], 'branch');
  expect(p, r.result === 'refused' && codes(r).includes('unconfirmed'), `branch, unconfirmed: ${JSON.stringify(r).slice(0, 300)}`);
  r = run(['boss', '--from-follow-up', '2026-11-10-open', '--action', 'idea.intent', ...act], 'branch');
  expect(p, r.result === 'exists' && agents().length === 3, `branch, the target has a planner: ${JSON.stringify(r).slice(0, 300)}`);
  // the race (D4): two calls at once for one follow-up, five rounds, each on a fresh target: one starts a session, the other finds it
  const ROUNDS = 5, h2 = raceHarness(join(root, 'paseo2'), {delayMs: 150}), env2 = {...env, OSGK_PASEO_CLI: h2.bin};
  h2.add({boss: {id: 'boss', name: 'boss', cwd: repo, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}}});
  onIdeas(Object.fromEntries(Array.from({length: ROUNDS}, (_, n) => [`follow-ups/2026-11-11-race${n}.md`, fu(`2026-11-11-race${n}`, 'open', `idea race-${n}`)])));
  for (let n = 0; n < ROUNDS; n++) {
    const call = () => new Promise(res => { const ch = spawn(process.execPath, [join(K, 'bin/session.mjs'), 'start', '--from-follow-up', `2026-11-11-race${n}`, '--action', 'idea.intent', ...act, '--json'], {env: env2, cwd: repo});
      let out = ''; ch.stdout.on('data', x => out += x); ch.on('close', () => { try { res(JSON.parse(out)); } catch { res({result: 'no-output', out: out.slice(0, 200)}); } }); });
    const rs = await Promise.all([call(), call()]);
    const kinds = rs.map(x => x.result).sort().join(',');
    const mine = Object.values(h2.data().agents).filter(x => (x.name ?? '').includes(`idea race-${n}`));
    expect(p, kinds === 'exists,started' && mine.length === 1, `race round ${n}: ${kinds}, ${mine.length} sessions: ${JSON.stringify(rs).slice(0, 300)}`);
  }
  return p;
});

// Group 24 (R2a D5; Automated Evidence 7): the workspace rename, on the stub Paseo.
await group(24, 'the workspace rename: none at the first write or from session-label set (D10), the idea-to-change follow, its guards, a failure, no folder fallback', async () => {
  const p = [], root = join(TMP, 'g24'), AD = await import(pathToFileURL(join(K, 'bin/lib/session-adapter.mjs')).href);
  const wsOf = (h, id) => h.data().workspaces.find(w => w.workspaceId === id);
  const world = (name, {ws, agents}) => {
    const h = raceHarness(join(root, name), {delayMs: 0}); h.addWorkspaces(ws); h.add(agents);
    return {h, env: cleanEnv({HOME: root, OSGK_PASEO_CLI: h.bin, OSGK_PASEO_TIMEOUT_MS: '20000', PATH: process.env.PATH})};
  };
  const agent = (id, cwd) => ({id, name: id, cwd, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}});
  const gov = (target, profile = 'planner') => ({label: {mode: 'GOVERNED', target, action: 'idea.intent'}, profile});
  const dir = join(root, 'folder'); mkdirSync(dir, {recursive: true});
  const plain = {workspaceId: 'w1', project: 'prj', name: 'folder', cwd: dir};
  // K2 D10 (case 12): the first label write no longer renames; nor does a later write of the same kind
  let w = world('a', {ws: [plain], agents: {me: agent('me', dir)}});
  let n = AD.workspaceRename('me', gov('idea one'), null, w.env);
  expect(p, n === null && wsOf(w.h, 'w1').name === 'folder', `the first write renames nothing: ${n} ${wsOf(w.h, 'w1').name}`);
  n = AD.workspaceRename('me', gov('idea two'), {mode: 'GOVERNED', target: 'idea one'}, w.env);
  expect(p, n === null && wsOf(w.h, 'w1').name === 'folder', `a later write of the same kind: ${n}`);
  w = world('a2', {ws: [{...plain, name: 'idea one'}], agents: {me: agent('me', dir)}});
  // (b) the idea-to-change follow, for a planner only
  n = AD.workspaceRename('me', gov('change add-x', 'worker'), {mode: 'GOVERNED', target: 'idea one'}, w.env);
  expect(p, n === null && wsOf(w.h, 'w1').name === 'idea one', `a worker does not follow: ${n}`);
  n = AD.workspaceRename('me', gov('change add-x'), {mode: 'GOVERNED', target: 'idea one'}, w.env);
  expect(p, /→ change add-x/.test(n ?? '') && wsOf(w.h, 'w1').name === 'change add-x', `the follow: ${n}`);
  // task 3.6a item 1: the follow renames the planner's idea workspace whatever other workspaces and sessions share the folder
  w = world('b2', {ws: [plain, {workspaceId: 'w5', project: 'prj', name: 'idea one', cwd: dir}], agents: {me: agent('me', dir), other: agent('other', dir)}});
  n = AD.workspaceRename('me', gov('change add-x'), {mode: 'GOVERNED', target: 'idea one'}, w.env);
  expect(p, /idea one → change add-x/.test(n ?? '') && wsOf(w.h, 'w5').name === 'change add-x' && wsOf(w.h, 'w1').name === 'folder', `the follow beside the folder's own workspace and another session: ${n}`);
  // 3.7b Review Finding 7: with an agent record (always so live) the workspace is the record's: renamed in the idea workspace, nothing from the plain one
  const rec = ws => { const d = join(root, '.paseo', 'agents', 'x'); mkdirSync(d, {recursive: true}); writeFileSync(join(d, 'me.json'), JSON.stringify({id: 'me', cwd: dir, workspaceId: ws, archivedAt: null})); };
  for (const [what, ws, renamed] of [['in the idea workspace', 'w5', true], ['in the plain workspace beside idea one', 'w1', false]]) {
    w = world(`r-${ws}`, {ws: [plain, {workspaceId: 'w5', project: 'prj', name: 'idea one', cwd: dir}], agents: {me: agent('me', dir), other: agent('other', dir)}}); rec(ws);
    n = AD.workspaceRename('me', gov('change add-x'), {mode: 'GOVERNED', target: 'idea one'}, w.env);
    expect(p, renamed ? /idea one → change add-x/.test(n ?? '') && wsOf(w.h, 'w5').name === 'change add-x' && wsOf(w.h, 'w1').name === 'folder'
      : !/→/.test(n ?? '') && wsOf(w.h, 'w5').name === 'idea one' && wsOf(w.h, 'w1').name === 'folder', `the follow by agent record, ${what}: ${n} ${wsOf(w.h, 'w1').name} ${wsOf(w.h, 'w5').name}`);
  }
  rmSync(join(root, '.paseo'), {recursive: true, force: true});
  // not GOVERNED
  n = AD.workspaceRename('me', {label: {mode: 'DIRECT', scope: 'x'}, profile: 'planner'}, null, w.env);
  expect(p, n === null, `a DIRECT label: ${n}`);
  // the follow's guards: the title taken elsewhere, and a failure is a note
  w = world('g1', {ws: [{...plain, name: 'idea one'}, {workspaceId: 'w2', project: 'prj', name: 'change add-x', cwd: join(root, 'elsewhere')}], agents: {me: agent('me', dir)}});
  n = AD.workspaceRename('me', gov('change add-x'), {mode: 'GOVERNED', target: 'idea one'}, w.env);
  expect(p, /^rename-skipped: another workspace is already titled/.test(n ?? '') && wsOf(w.h, 'w1').name === 'idea one', `title taken: ${n}`);
  w = world('f', {ws: [{...plain, name: 'idea one'}], agents: {me: agent('me', dir)}});
  n = AD.workspaceRename('me', gov('change add-x'), {mode: 'GOVERNED', target: 'idea one'}, {...w.env, RACE_RENAME_FAIL: '1'});
  expect(p, /^rename-failed: /.test(n ?? '') && wsOf(w.h, 'w1').name === 'idea one', `a failure: ${n}`);
  // K2 D10 (case 13, 3.7r2): a lone target-titled workspace is no longer the folder's own for a title-only start
  w = world('fb', {ws: [{...plain, name: 'idea one'}], agents: {}});
  let f = AD.workspaceOfFolder(dir, w.env);
  expect(p, !f.ok && f.code === 'workspace-missing', `a lone target-titled workspace: ${JSON.stringify(f)}`);
  // case 11: a store with no prev (session-label set, a non-planner action) renames nothing, under any profile
  const w2 = world('s', {ws: [plain], agents: {me: agent('me', dir)}});
  for (const prof of ['planner', 'worker']) {
    const st = AD.store({reference: 'me', adapter: 'paseo'}, gov('idea one', prof), {name: 'n', env: {...w2.env, PI_CODING_AGENT_SESSION_DIR: join(root, 'sess')}});
    expect(p, !/rename/.test(st.warning ?? '') && wsOf(w2.h, 'w1').name === 'folder', `store without prev, ${prof}: ${st.warning}`);
  }
  const st1 = AD.store({reference: 'me', adapter: 'paseo'}, gov('idea one'), {name: 'n', env: {...w2.env, PI_CODING_AGENT_SESSION_DIR: join(root, 'sess')}, prev: null});
  expect(p, !/rename/.test(st1.warning ?? '') && wsOf(w2.h, 'w1').name === 'folder', `store with prev null (the old first write): ${st1.warning}`);
  // case 11: session-label set with a GOVERNED label, from no label, labels in place and renames nothing (a recorded limit of D10)
  const sf = fixtureSession(join(root, 'sl'), {cwd: dir, reference: 'me', id: 'me'}), slEnv = {...w2.env, PASEO_AGENT_ID: 'me', PI_SESSION_FILE: sf, TMPDIR: join(root, 'sl-tmp')};
  mkdirSync(A.requestDir('me', slEnv), {recursive: true}); writeFileSync(join(A.requestDir('me', slEnv), 'ready'), 'x');
  const sl = node('bin/session-label.mjs', ['set', 'mode: GOVERNED', 'target: idea one', 'action: idea.intent'], {env: slEnv});
  expect(p, sl.status === 0 && !/rename/.test(sl.out) && wsOf(w2.h, 'w1').name === 'folder', `session-label set: ${sl.status} ${sl.out.split('\n\nContract')[0]} ${sl.err} ${wsOf(w2.h, 'w1').name}`);
  return p;
});

// Group 25 (C5 task 6.2, design D3, D4): execute.worker apart. Two parallel worker starts for different units are admitted;
// the same task twice refuses overlap; the packet holds the unit's structured fields only; with no named pair the worker
// role's default is used; a pair from the plan is refused.
await group(25, 'execute.worker apart: two parallel units, overlap on a shared task, the packet\'s fields only, the worker role\'s default pair, no pair from the plan', async () => {
  const S = await import(pathToFileURL(join(K, 'bin/session.mjs')).href);
  const p = [], root = join(TMP, 'g25'), repo = raceRepo(join(root, 'repo')), tmp = join(root, 'tmp'), sess = join(root, 'sess'), wt = join(repo, '.osgk-worktrees', 'alpha');
  for (const d of [tmp, sess]) mkdirSync(d, {recursive: true});
  spawnSync('git', ['-C', repo, 'worktree', 'add', '-q', '-b', 'change/alpha', wt, 'main']);
  mkdirSync(join(repo, '.osgk'), {recursive: true}); writeFileSync(join(repo, '.osgk', 'model-roles.yaml'), 'version: 1\nroles: {}\n');
  for (const r of [repo, wt]) { mkdirSync(join(r, '.osgk'), {recursive: true}); writeFileSync(join(r, '.osgk', 'model-roles.yaml'), 'version: 1\nroles: {}\n'); }
  const F = join(wt, 'openspec/changes/alpha'); mkdirSync(join(F, 'drafts'), {recursive: true});
  writeFileSync(join(F, 'tasks.md'), '# Tasks\n\n## 1. Work\n\n- [ ] 1.1 Apply drafts/guide.md to docs. Proof: node -e 1. Independent: yes.\n- [ ] 1.2 Change b. Proof: node -e 2. Independent: yes.\n- [ ] 1.3 Change c. Proof: node -e 3.\n');
  writeFileSync(join(F, 'drafts/guide.md'), '# Guide\nDRAFT BODY\n');
  writeFileSync(join(F, 'design.md'), '# Design\n\n## Effect envelope\n\nWrites in the worktree only.\n\n## Recovery\n\nRetry once.\n\n## Other\n\nNOT IN THE PACKET\n');
  const h = raceHarness(join(root, 'paseo'), {delayMs: 0});
  h.add({boss: {id: 'boss', name: 'executor', cwd: wt, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}}});
  const env = cleanEnv({HOME: root, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: h.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
    OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '20000', OSGK_IDLE_WAIT_MS: '50', PATH: process.env.PATH, PASEO_AGENT_ID: 'boss'});
  mkdirSync(A.requestDir('boss', env), {recursive: true}); writeFileSync(join(A.requestDir('boss', env), 'ready'), '');
  A.store({adapter: 'pi', reference: 'boss'}, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'change.execute'}, profile: 'executor'}, {name: 'executor', env});
  const start = (unit, extra = []) => S.startRun(['--profile', 'worker', '--target', 'change alpha', '--action', 'execute.worker', '--unit', unit,
    '--covered-by', 'change.execute entered for change alpha, step delegate-tasks', ...extra], {env, cwd: wt}).r;
  const a = start('1.1'), b = start('1.2');
  expect(p, a.result === 'started' && b.result === 'started', `two parallel starts: ${a.result} ${JSON.stringify(a.problems ?? '')} · ${b.result} ${JSON.stringify(b.problems ?? '')}`);
  const roles = (() => { try { return h.data().agents[a.reference]; } catch { return null; } })();
  const sent = roles?.sent?.[0] ?? '';
  for (const [what, ok] of [['the unit', /\nunit: 1\.1\n/.test(sent)], ['the task text', /\ntask: Apply drafts\/guide\.md to docs\. Proof: node -e 1\. Independent: yes\.\n/.test(sent)], ['the proof', /\nproof: node -e 1\n/.test(sent)],
    ['the draft', /draft openspec\/changes\/alpha\/drafts\/guide\.md:\n# Guide\nDRAFT BODY/.test(sent)], ['the envelope', /Writes in the worktree only\./.test(sent)], ['the recovery terms', /Retry once\./.test(sent)],
    ['no other design text', !/NOT IN THE PACKET/.test(sent)], ['no other task', !/Change b/.test(sent)], ['the unit file', /units\/1\.1\.md/.test(sent)], ['the entry line', /enter the action: \.\/osgk execute\.worker alpha --unit 1\.1$/.test(sent)]])
    expect(p, ok, `the packet: ${what}: ${sent.slice(0, 600)}`);
  expect(p, a.pair === 'claude-bridge/claude-sonnet-5-5 medium' && /\npair: claude-bridge\/claude-sonnet-5-5 medium \(from role worker, tier default\)\n/.test(sent), `the worker role's default pair: ${a.pair}`);
  const c = start('1.3,1.1');
  expect(p, c.result === 'refused' && c.problems.some(x => x.code === 'overlap'), `a shared task: ${c.result} ${JSON.stringify(c.problems ?? '')}`);
  const d = start('1.3', ['--model', 'm', '--thinking', 'high', '--pair-source', 'plan']);
  expect(p, d.result === 'refused' && d.problems.some(x => x.code === 'bad-option' && /owner's words or an agreed orchestration/.test(x.fix) && /Executor pair line names the executor's pair only/.test(x.fix) && /--pair-source orchestration/.test(x.fix)), `a pair from the plan: ${d.result} ${JSON.stringify(d.problems ?? '')}`);
  const e = start('4.4');
  expect(p, e.result === 'refused' && e.problems.some(x => x.code === 'no-such-task'), `an unknown task: ${e.result} ${JSON.stringify(e.problems ?? '')}`);
  return p;
});

// Group 27 (C6 task 9.2, design D9 return 1): several executor starts under one plan passed. The first starts; a second under the
// same --covered-by needs --restart-reason; it is refused while the earlier executor is in a turn; with the reason it closes the
// earlier idle executor first, records the reason, and reads it back.
await group(27, 'executor restarts under one plan passed: restart-reason-needed, executor-in-turn, the earlier executor closed with the reason, the reason recorded', async () => {
  const S = await import(pathToFileURL(join(K, 'bin/session.mjs')).href);
  const p = [], root = join(TMP, 'g27'), repo = raceRepo(join(root, 'repo')), tmp = join(root, 'tmp'), sess = join(root, 'sess'), wt = join(repo, '.osgk-worktrees', 'alpha');
  for (const d of [tmp, sess]) mkdirSync(d, {recursive: true});
  spawnSync('git', ['-C', repo, 'worktree', 'add', '-q', '-b', 'change/alpha', wt, 'main']);
  for (const r of [repo, wt]) { mkdirSync(join(r, '.osgk'), {recursive: true}); writeFileSync(join(r, '.osgk', 'model-roles.yaml'), 'version: 1\nroles: {}\n'); }
  const h = raceHarness(join(root, 'paseo'), {delayMs: 0}), data = join(root, 'paseo', 'data.json');
  h.add({boss: {id: 'boss', name: 'planner', cwd: wt, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}}});
  const env = cleanEnv({HOME: root, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: h.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
    OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '20000', OSGK_IDLE_WAIT_MS: '50', PATH: process.env.PATH, PASEO_AGENT_ID: 'boss'});
  mkdirSync(A.requestDir('boss', env), {recursive: true}); writeFileSync(join(A.requestDir('boss', env), 'ready'), '');
  A.store({adapter: 'pi', reference: 'boss'}, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'review.planning'}, profile: 'planner'}, {name: 'planner', env});
  const COVER = 'plan passed at abc1234';
  const start = (extra = []) => S.startRun(['--profile', 'executor', '--target', 'change alpha', '--action', 'change.execute', '--covered-by', COVER, ...extra], {env, cwd: wt}).r;
  const status = (ref, st) => { const d = JSON.parse(readFileSync(data, 'utf8')); d.agents[ref].status = st; writeFileSync(data, JSON.stringify(d)); };
  const codes = r => (r.problems ?? []).map(x => x.code);
  const a = start();
  expect(p, a.result === 'started' && !a.closedFirst, `the first start: ${a.result} ${JSON.stringify(a.problems ?? '')}`);
  if (a.result !== 'started') return p;
  const ra = S.readSession(a.reference, {reference: 'boss'}, env);
  expect(p, ra.coveredBy === COVER && ra.restartReason === undefined, `the first start's record: ${JSON.stringify(ra).slice(0, 300)}`);
  // a second start without a reason: restart-reason-needed, retry-safe, nothing started
  const before = Object.keys(h.data().agents).length;
  let b = start();
  expect(p, b.result === 'refused' && codes(b).includes('restart-reason-needed') && !codes(b).includes('overlap') && Object.keys(h.data().agents).length === before, `no reason: ${b.result} ${JSON.stringify(b.problems ?? '')}`);
  // the earlier executor in a turn: executor-in-turn, even with a reason
  status(a.reference, 'running'); b = start(['--restart-reason', 'the first ran out of context']);
  expect(p, b.result === 'refused' && codes(b).includes('executor-in-turn') && Object.keys(h.data().agents).length === before, `in a turn: ${b.result} ${JSON.stringify(b.problems ?? '')}`);
  // idle again: the restart closes the earlier executor first, with the reason, and records the reason
  status(a.reference, 'idle'); b = start(['--restart-reason', 'the first ran out of context']);
  const closed = h.data().agents[a.reference];
  expect(p, b.result === 'started' && (b.closedFirst ?? []).some(c => c.startsWith(`${a.reference} closed (replaced by a restart: the first ran out of context)`)) && closed?.archived, `the restart: ${b.result} ${JSON.stringify(b.problems ?? b.closedFirst ?? '')} archived=${closed?.archived}`);
  if (b.result === 'started') {
    const rb = S.readSession(b.reference, {reference: 'boss'}, env);
    expect(p, rb.coveredBy === COVER && rb.restartReason === 'the first ran out of context', `the restart's record: ${JSON.stringify(rb).slice(0, 300)}`);
    expect(p, /closed earlier executor: \S+ closed \(replaced by a restart: the first ran out of context\)/.test(S.showStart(b, [])) , 'the start does not show the closed executor');
  }
  return p;
});

// Group 28 (C6 task 9.3, design D9 return 2): an executor's `return` and its blocked route reach the planner session with no
// work id. `session return` has no work-id option (an unknown one is refused); the planner is found by the target alone.
await group(28, 'an executor\'s return and its blocked route reach the planner with no work id', async () => {
  const S = await import(pathToFileURL(join(K, 'bin/session.mjs')).href);
  const p = [], root = join(TMP, 'g28'), repo = raceRepo(join(root, 'repo')), tmp = join(root, 'tmp'), sess = join(root, 'sess'), wt = join(repo, '.osgk-worktrees', 'alpha');
  for (const d of [tmp, sess]) mkdirSync(d, {recursive: true});
  spawnSync('git', ['-C', repo, 'worktree', 'add', '-q', '-b', 'change/alpha', wt, 'main']);
  const h = raceHarness(join(root, 'paseo'), {delayMs: 0});
  h.add({plan: {id: 'plan', name: 'planner', cwd: repo, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {'osgk-target': 'change-alpha', 'osgk-profile': 'planner'}},
    ex: {id: 'ex', name: 'executor', cwd: wt, status: 'running', provider: 'pi', model: 'm', thinking: 'low', labels: {'osgk-target': 'change-alpha', 'osgk-profile': 'executor'}}});
  const env = cleanEnv({HOME: root, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: h.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
    OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '20000', OSGK_IDLE_WAIT_MS: '50', PATH: process.env.PATH, PASEO_AGENT_ID: 'ex'});
  for (const ref of ['plan', 'ex']) { mkdirSync(A.requestDir(ref, env), {recursive: true}); writeFileSync(join(A.requestDir(ref, env), 'ready'), ''); }
  A.store({adapter: 'pi', reference: 'plan'}, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'review.planning'}, profile: 'planner'}, {name: 'planner', env});
  A.store({adapter: 'pi', reference: 'ex'}, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'change.execute'}, profile: 'executor', startedBy: 'plan'}, {name: 'executor', env});
  const tip = spawnSync('git', ['-C', wt, 'rev-parse', 'HEAD'], {encoding: 'utf8'}).stdout.trim();
  const sent = () => (h.data().agents.plan?.sent ?? []).length;
  // a work-id option does not exist: refused as unknown, nothing delivered
  let r = S.doReturn(['--target', 'change alpha', '--work', 'w-1'], {env, cwd: wt});
  expect(p, r.result === 'refused' && sent() === 0, `a work id is accepted: ${JSON.stringify(r).slice(0, 300)}`);
  expect(p, !/--work\b/.test(S.USAGE ?? readFileSync(join(K, 'bin/session.mjs'), 'utf8').match(/const USAGE = `[\s\S]*?`;/)[0]), 'the usage names a work-id option');
  // the executor's plain return: delivered to the planner, by the target only
  r = S.doReturn(['--target', 'change alpha'], {env, cwd: wt});
  expect(p, r.result === 'delivered' && r.reference === 'plan' && sent() === 1, `the return: ${JSON.stringify(r).slice(0, 300)}`);
  // the blocked route's return, as change.execute's route builds it apart: the action, the covered-by and the direction, no work id
  h.add({plan: {...h.data().agents.plan, status: 'idle'}});
  r = S.doReturn(['--target', 'change alpha', '--action', 'review.dispose', '--covered-by', 'route blocked of change.execute for change alpha', '--direction', `route ${tip}`], {env, cwd: wt});
  const last = (h.data().agents.plan?.sent ?? []).at(-1) ?? '';
  expect(p, r.result === 'delivered' && r.reference === 'plan' && /review\.dispose/.test(last) && !/work id|work-id/i.test(last), `the blocked route's return: ${JSON.stringify(r).slice(0, 300)} ${last.slice(0, 300)}`);
  return p;
});

// K3 D8: the completion worker's return tells the planner to close it, under four conditions only.
await group(36, 'a completion worker\'s return at an archived commit on the default branch carries the close now line; not before integration, not for another route', async () => {
  const S = await import(pathToFileURL(join(K, 'bin/session.mjs')).href);
  const p = [], root = join(TMP, 'g36'), repo = raceRepo(join(root, 'repo')), tmp = join(root, 'tmp'), sess = join(root, 'sess'), wt = join(repo, '.osgk-worktrees', 'alpha');
  for (const d of [tmp, sess]) mkdirSync(d, {recursive: true});
  spawnSync('git', ['-C', repo, 'worktree', 'add', '-q', '-b', 'change/alpha', wt, 'main']);
  const h = raceHarness(join(root, 'paseo'), {delayMs: 0});
  h.add({plan: {id: 'plan', name: 'planner', cwd: repo, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {'osgk-target': 'change-alpha', 'osgk-profile': 'planner'}},
    wk: {id: 'wk', name: 'worker', cwd: wt, status: 'running', provider: 'pi', model: 'm', thinking: 'low', labels: {'osgk-target': 'change-alpha', 'osgk-profile': 'worker'}}});
  const env = cleanEnv({HOME: root, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: h.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
    OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '20000', OSGK_IDLE_WAIT_MS: '50', PATH: process.env.PATH, PASEO_AGENT_ID: 'wk'});
  for (const ref of ['plan', 'wk']) { mkdirSync(A.requestDir(ref, env), {recursive: true}); writeFileSync(join(A.requestDir(ref, env), 'ready'), ''); }
  A.store({adapter: 'pi', reference: 'plan'}, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'review.planning'}, profile: 'planner'}, {name: 'planner', env});
  A.store({adapter: 'pi', reference: 'wk'}, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'change.complete'}, profile: 'worker', startedBy: 'plan'}, {name: 'worker', env});
  const ge = {GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'};
  const mk = (dir, route) => { spawnSync('git', ['-C', dir, 'commit', '-q', '--allow-empty', '-m', `done\n\nOsgk-From: change.complete\nOsgk-Route: ${route}\nOsgk-Target: change/alpha`], {env: cleanEnv(ge)}); return spawnSync('git', ['-C', dir, 'rev-parse', 'HEAD'], {encoding: 'utf8'}).stdout.trim(); };
  const ret = commit => { h.add({plan: {...h.data().agents.plan, status: 'idle'}}); const r = S.doReturn(['--target', 'change alpha', '--action', 'change.complete', '--commit', commit], {env, cwd: wt}); return {r, last: (h.data().agents.plan?.sent ?? []).at(-1) ?? ''}; };
  const want = 'close now: the completion worker wk has finished and no answer is due; run osgk session close wk before you report to the owner';
  // 2a: an archived commit on the change branch only (integration has not finished)
  const onBranch = mk(wt, 'archived'); let x = ret(onBranch);
  expect(p, x.r.result === 'delivered' && !x.last.includes('close now:'), `not yet on the default branch: ${JSON.stringify(x.r).slice(0, 200)} ${x.last.slice(0, 300)}`);
  // 2b: another route, on the default branch
  const other = mk(repo, 'blocked'); x = ret(other);
  expect(p, x.r.result === 'delivered' && !x.last.includes('close now:'), `another route: ${x.last.slice(0, 300)}`);
  // 1: an archived commit on the default branch
  const done = mk(repo, 'archived'); x = ret(done);
  expect(p, x.r.result === 'delivered' && x.last.startsWith('[osgk session ') && x.last.split('\n').includes(want), `the close now line after the packet head: ${x.last.slice(0, 400)}`);
  // review finding 2 (T6 after-4): a worker whose return leaves out --action still gets the line, from the action its own label records
  const noAction = commit => { h.add({plan: {...h.data().agents.plan, status: 'idle'}}); const r = S.doReturn(['--target', 'change alpha', '--commit', commit], {env, cwd: wt}); return {r, last: (h.data().agents.plan?.sent ?? []).at(-1) ?? ''}; };
  x = noAction(done); expect(p, x.r.result === 'delivered' && x.last.startsWith('[osgk session ') && x.last.split('\n').includes(want), `a return without --action: ${x.last.slice(0, 400)}`);
  x = noAction(other); expect(p, x.r.result === 'delivered' && !x.last.includes('close now:'), `a return without --action, another route: ${x.last.slice(0, 300)}`);
  // the same return from an executor (not a worker) has no such line
  A.store({adapter: 'pi', reference: 'wk'}, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'change.complete'}, profile: 'executor', startedBy: 'plan'}, {name: 'worker', env});
  x = ret(done); expect(p, !x.last.includes('close now:'), `a non-worker caller: ${x.last.slice(0, 300)}`);
  return p;
});

// Group 26 (C5 task 8.2, design D8): reviewer-dispatch for review.delivery: isolated (the first delivery review at Focused) with
// its three criteria and the diff from the baseline at the delivery commit; in context at Verification; a reviewed commit that is
// not the delivery commit is undecidable.
await group(26, 'reviewer-dispatch for review.delivery: isolated with the three delivery criteria and the diff at the delivery commit; in context; reviewed commit not the delivery commit', async () => {
  const p = [], RDm = await import(pathToFileURL(join(K, 'bin/reviewer-dispatch.mjs')).href);
  const root = join(TMP, 'g26'), h = dispatchHarness(join(root, 'paseo'));
  const env = cleanEnv({TMPDIR: join(root, 'tmp'), PATH: process.env.PATH, PASEO_AGENT_ID: 'boss', OSGK_PASEO_CLI: h.bin, OSGK_DISPATCH_CALL_MS: '1000', OSGK_DISPATCH_STEP_MS: '500'}); mkdirSync(env.TMPDIR, {recursive: true});
  const calls = [], ok = (args) => { calls.push(args); const id = `rev-${calls.length}`; h.set(id, {name: 'reviewer · review.worker · change x', status: 'running', cwd: root}); return {r: {result: 'started', reference: id, pair: 'claude-bridge/claude-opus-5-5 high'}}; };
  const run = (c, extra = []) => RDm.dispatch([c.name, ...extra], {env, cwd: c.wt, start: ok, c: fakeClock()});
  let c = dispatchRepo(join(root, 'iso'), {delivery: {}}), r = run(c);
  expect(p, r.result === 'started' && /^isolated: the first delivery review of the change, at rigor Focused$/.test(r.lines[0]), `isolated: ${JSON.stringify(r).slice(0, 600)}`);
  const args = calls.at(-1) ?? [], pk = readFileSync(args[args.indexOf('--task-file') + 1], 'utf8');
  expect(p, args.includes('review.delivery entered for change alpha, step read-delivery (review.isolation)'), `covered-by: ${args.join(' ')}`);
  const steps = [...pk.matchAll(/^(\d+)\. ([a-z-]+): /gm)].map(m => m[2]);
  expect(p, JSON.stringify(steps) === JSON.stringify(['review-delivery', 'documents-match-plan', 'outcome-evidenced']), `the steps: ${JSON.stringify(steps)}`);
  expect(p, pk.includes('review kind: delivery') && pk.includes(`delivery commit: ${c.delivery}`) && !/\bgit (show|diff|log|cat-file)\b/.test(pk) && /- code\.txt/.test(pk), `the review part: ${pk.slice(pk.indexOf('# 2.'), pk.indexOf('# 3.'))}`);
  // the reviewer cannot run git: the diff from the baseline to the delivery commit is written in full beside the packet, and the packet names it
  const df = (/^the diff from the baseline to the delivery commit, in full: (.+)$/m.exec(pk) ?? [])[1], want = spawnSync('git', ['-C', c.repo, 'diff', c.plan, c.delivery], {encoding: 'utf8'}).stdout;
  expect(p, df && existsSync(df) && readFileSync(df, 'utf8') === want && want.includes('code.txt'), `the delivery diff file: ${df}`);
  {   // decision 6: a Review pair one level above the role's pair is refused without --escalation-approval, and starts on it with one
    const {launchDecision, stronger} = await import(pathToFileURL(join(K, 'bin/lib/session-ops.mjs')).href), role = {model: 'claude-bridge/claude-fable-5-2', thinking: 'low'};
    const gate = a => { const at = n => a.includes(n) ? a[a.indexOf(n) + 1] : undefined, named = {model: at('--model'), thinking: at('--thinking')}, d = launchDecision({coveredBy: at('--covered-by'), escalationApproval: at('--escalation-approval'), pairSource: at('--pair-source'), stronger: stronger(named, role)});
      return d.start ? ok(a) : {r: {result: 'refused', problems: [{code: d.code, fix: d.fix}]}}; };
    const ec = dispatchRepo(join(root, 'esc'), {name: 'esc', delivery: {}}); writeFileSync(join(ec.wt, 'openspec/changes/esc/design.md'), '# Design\n\n## Execution direction\n\nReview pair: claude-bridge/claude-fable-5-2 medium\n');
    const runGated = (extra = []) => RDm.dispatch([ec.name, ...extra], {env, cwd: ec.wt, start: gate, c: fakeClock()}), before = calls.length, no = runGated();
    expect(p, no.result === 'failed' && /^escalation-not-approved \(start-refused\)/.test(no.lines[0]) && calls.length === before, `no escalation approval: ${JSON.stringify(no)}`);
    const yes = runGated(['--escalation-approval', 'yes, medium']), ya = calls.at(-1) ?? [];
    expect(p, yes.result === 'started' && ya[ya.indexOf('--thinking') + 1] === 'medium' && ya[ya.indexOf('--escalation-approval') + 1] === 'yes, medium', `with the escalation approval: ${JSON.stringify(yes).slice(0, 300)} ${ya.join(' ')}`);
  }
  c = dispatchRepo(join(root, 'ctx'), {name: 'beta', delivery: {rigor: 'Verification'}}); r = run(c);
  expect(p, r.result === 'in-context' && r.lines[0] === 'in context: run the three review steps here', `in context: ${JSON.stringify(r)}`);
  c = dispatchRepo(join(root, 'bad'), {name: 'gamma', delivery: {reviewed: 'e'.repeat(40)}}); r = run(c);
  expect(p, r.result === 'refused' && /^isolation-undecidable \(blocked\): the reviewed commit e{40} is not the delivery commit/.test(r.lines[0]), `undecidable: ${JSON.stringify(r)}`);
  return p;
});

// R2b D2.9 (Automated Evidence 8): the local default branch. The remote HEAD; else the primary checkout's branch, named as the
// source, unless it is a change/* branch or detached; else a refusal naming --default <ref>.
await group(29, 'the default branch: no remote, a remote with no HEAD, the primary checkout on change/* (refused), neither', async () => {
  const p = [], GS = await import(pathToFileURL(join(K, 'bin/lib/git-store.mjs')).href);
  const g = (cwd, ...a) => { const r = spawnSync('git', a, {cwd, encoding: 'utf8'}); if (r.status) throw new Error(`git ${a.join(' ')}: ${r.stderr}`); return r.stdout; };
  const mk = n => { const d = join(TMP, `g29-${n}`); mkdirSync(d, {recursive: true}); g(d, 'init', '-q', '-b', 'main'); g(d, '-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '--allow-empty', '-m', 'one'); return realpathSync(d); };
  const take = (repo, o) => { try { return GS.defaultRefFrom(repo, o); } catch (e) { return {error: e.message}; } };
  // no remote: the primary checkout's branch, named as the source; a worktree of it gets the same answer
  const a = mk('noremote'); g(a, 'branch', 'change/x'); g(a, 'worktree', 'add', '-q', join(TMP, 'g29-noremote-wt'), 'change/x');
  let r = take(a);
  expect(p, r.ref === 'main' && r.from === `the primary checkout ${a}`, `no remote: ${JSON.stringify(r)}`);
  r = take(join(TMP, 'g29-noremote-wt'));
  expect(p, r.ref === 'main' && r.from === `the primary checkout ${a}`, `no remote, from a worktree on change/x: ${JSON.stringify(r)}`);
  expect(p, GS.defaultRef(a) === 'main', 'defaultRef does not give the same answer');
  // a remote with no HEAD ref: the same; once the remote HEAD is set, it wins
  const b = mk('nohead'), bare = join(TMP, 'g29-bare.git'); g(TMP, 'init', '-q', '--bare', bare);
  // The case is "a remote with no HEAD ref": the bare repository's HEAD names a branch it does not have, so the case holds
  // whatever the host's init.defaultBranch is (with `main` as the default, pushing main would give it a HEAD).
  g(bare, 'symbolic-ref', 'HEAD', 'refs/heads/no-such-default');
  g(b, 'remote', 'add', 'origin', bare); g(b, 'push', '-q', 'origin', 'main'); g(b, 'fetch', '-q', 'origin');
  r = take(b);
  expect(p, r.ref === 'main' && r.from === `the primary checkout ${b}`, `a remote with no HEAD: ${JSON.stringify(r)}`);
  g(b, 'remote', 'set-head', 'origin', 'main'); r = take(b);
  expect(p, r.ref === 'origin/main' && r.from === 'refs/remotes/origin/HEAD', `a remote with HEAD: ${JSON.stringify(r)}`);
  // the primary checkout on a change/* branch: refused, naming --default
  const c = mk('onchange'); g(c, 'checkout', '-q', '-b', 'change/y'); r = take(c);
  expect(p, r.error === `default branch unknown (pass --default <ref>; refs/remotes/origin/HEAD is not set, and the primary checkout ${c} is on the change branch change/y)`, `primary on change/y: ${JSON.stringify(r)}`);
  expect(p, take(c, {defaultRef: 'main'}).ref === 'main', '--default does not win');
  // neither: a detached primary checkout and no remote HEAD
  const d = mk('detached'); g(d, 'checkout', '-q', '--detach'); r = take(d);
  expect(p, /^default branch unknown \(pass --default <ref>; .*has a detached HEAD\)$/.test(r.error ?? ''), `detached: ${JSON.stringify(r)}`);
  return p;
});

// R2b u-2: a session lookup asked `paseo ls` up to 19 times at about 1.3 s each; inside withPaseoCache each read-only call
// runs once, a changing call clears the cache, and nothing is cached outside it
await group(30, 'the paseo cache: one lookup asks each list once; a change or a sleep clears it; nothing cached outside', async () => {
  const p = [], AD = await import(pathToFileURL(join(K, 'bin/lib/session-adapter.mjs')).href);
  const d = join(TMP, 'g30'); mkdirSync(d, {recursive: true});
  const log = join(d, 'calls.log'), cli = join(d, 'paseo');
  writeFileSync(cli, `#!/bin/sh\necho "$*" >> ${JSON.stringify(log)}\necho '[]'\n`); chmodSync(cli, 0o755);
  const env = {...process.env, OSGK_PASEO_CLI: cli}, n = () => existsSync(log) ? readFileSync(log, 'utf8').split('\n').filter(Boolean).length : 0;
  AD.withPaseoCache(() => { for (let i = 0; i < 5; i++) AD.paseo(['ls', '--all', '-g', '--json'], env); AD.paseo(['inspect', 'a', '--json'], env); AD.paseo(['inspect', 'a', '--json'], env); });
  expect(p, n() === 2, `inside the cache, five equal lists and two equal inspects ran ${n()} calls, not 2`);
  writeFileSync(log, '');
  AD.withPaseoCache(() => { AD.paseo(['ls', '--all', '-g', '--json'], env); AD.paseo(['send', 'a', 'x'], env); AD.paseo(['ls', '--all', '-g', '--json'], env); AD.sleepMs(1); AD.paseo(['ls', '--all', '-g', '--json'], env); });
  expect(p, n() === 4, `a send and a sleep each clear the cache: ${n()} calls, not 4`);
  writeFileSync(log, '');
  AD.paseo(['ls', '--all', '-g', '--json'], env); AD.paseo(['ls', '--all', '-g', '--json'], env);
  expect(p, n() === 2, `outside withPaseoCache nothing is cached: ${n()} calls, not 2`);
  return p;
});

// R2b, the slow routes: a lookup read every session folder's first file whole and each session's log, and asked Paseo the
// same lists again for each lookup. Now one lookup reads one header line per folder and no log; with Paseo's agent store it
// calls Paseo not at all, and without it (the fallback) it asks each list once and inspects each session once.
await group(31, 'the lookup: no log, the right session files; no Paseo call with the store; each list once and one inspect a session without', async () => {
  const p = [], SS = await import(pathToFileURL(join(K, 'bin/session.mjs')).href), sess = join(TMP, 'g31-sessions'), place = join(TMP, 'g31-repo');
  const gov = (profile, startedBy = null) => [{label: {mode: 'GOVERNED', target: 'change fast', action: 'change.execute'}, profile, ...(startedBy ? {startedBy} : {})}];
  const big = fixtureSession(join(sess, '--aaa--'), {cwd: '/other', reference: 'plan-x', id: 's-o', states: [{label: null, profile: 'planner'}]});
  writeFileSync(big, readFileSync(big, 'utf8') + `${JSON.stringify({type: 'message', pad: 'x'.repeat(200000)})}\n`.repeat(20));
  fixtureSession(join(sess, '--work-fast--'), {cwd: place, reference: 'plan-x', id: 's-p', states: gov('planner')});
  fixtureSession(join(sess, '--work-fast--'), {cwd: place, reference: 'work-y', id: 's-w', states: gov('worker', 'plan-x')});
  const stub = stubPaseo(join(TMP, 'g31-paseo'), {
    'plan-x': {id: 'plan-x', name: 'planner · change.execute · change fast', status: 'idle', cwd: place, reply: 'r', labels: {'osgk-target': 'change-fast'}},
    'work-y': {id: 'work-y', name: 'worker', status: 'closed', cwd: place, reply: 'w', labels: {'osgk-target': 'change-fast', 'osgk-profile': 'worker'}},
  });
  const repo = scratchRepo(join(TMP, 'g31-repo'), [{branch: 'change/fast', message: trailer('change/fast', 'change.execute', 'planner plan-x')}]);
  const f = SS.findSessions('change fast', repo, {reference: null}, {TMPDIR: join(TMP, 'g31-tmp'), PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: stub.bin});
  const calls = stub.calls(), of = k => calls.filter(a => a[0] === k);
  const by = Object.fromEntries((f.sessions ?? []).map(s => [s.reference, s]));
  expect(p, f.planner === 'plan-x' && by['plan-x']?.profile === 'planner' && by['work-y']?.profile === 'worker' && by['work-y']?.startedBy === 'plan-x' && by['work-y']?.state === 'closed',
    `the lookup found the wrong sessions: ${JSON.stringify(f.sessions)}`);
  expect(p, !(f.sessions ?? []).some(s => 'lastReply' in s) && of('logs').length === 0, `the lookup read a log or gave a last reply: ${JSON.stringify(of('logs'))}`);
  const ins = of('inspect').map(a => a[1]).sort(), lists = calls.filter(a => a[0] === 'ls').map(a => JSON.stringify(a));
  expect(p, JSON.stringify(ins) === '["plan-x","work-y"]', `the fallback inspected ${JSON.stringify(ins)}, not each session once`);
  expect(p, lists.length === new Set(lists).size, `the fallback asked a list twice: ${lists.join(' ')}`);
  const store = join(TMP, 'g31-store'); mkdirSync(join(store, 'f'), {recursive: true});
  for (const [id, a] of Object.entries(stub.agents())) writeFileSync(join(store, 'f', `${id}.json`), JSON.stringify({id, title: a.name, cwd: a.cwd, lastStatus: a.status,
    archivedAt: null, provider: 'pi', labels: a.labels ?? {}, config: {model: 'm'}}));
  const before = stub.calls().length;
  const g = SS.findSessions('change fast', repo, {reference: null}, {TMPDIR: join(TMP, 'g31-tmp'), PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: stub.bin, OSGK_PASEO_STORE: store});
  expect(p, JSON.stringify(g.sessions?.map(s => [s.reference, s.profile, s.state, s.startedBy ?? null])) === JSON.stringify(f.sessions?.map(s => [s.reference, s.profile, s.state, s.startedBy ?? null])),
    `the store gave other sessions than the CLI: ${JSON.stringify(g.sessions)}`);
  expect(p, stub.calls().length === before, `with the store the lookup called Paseo: ${JSON.stringify(stub.calls().slice(before))}`);
  return p;
});

// R2b, under a second: inside one command the adapter reads Paseo's agent store (one JSON file a session) instead of
// calling the CLI, which costs at least 0.7 s a call. A file of another form is skipped; no store means the CLI, as before.
await group(32, 'the agent store: reads with no Paseo call and the answers inspect gives; odd files skipped; no store, the CLI', async () => {
  const p = [], dir = join(TMP, 'g32-store'), place = join(TMP, 'g32-repo'), other = join(TMP, 'g32-other');
  // two projects: each folder is its own Git repository, so a target name shared by both is counted for the asking one only
  for (const d of [place, other]) { mkdirSync(d, {recursive: true}); spawnSync('git', ['init', '-q', d]); }
  const put = (folder, a) => { mkdirSync(join(dir, folder), {recursive: true}); writeFileSync(join(dir, folder, `${a.id}.json`), typeof a.raw === 'string' ? a.raw : JSON.stringify(a)); };
  put('f1', {id: 'p-1', title: 'planner · change.execute · change s', cwd: place, lastStatus: 'idle', archivedAt: null, provider: 'pi',
    labels: {'osgk-target': 'change-s'}, config: {model: 'm/a', thinkingOptionId: 'medium'}, runtimeInfo: {model: 'm/a', thinkingOptionId: 'low'}});
  put('f1', {id: 'w-2', title: 'w', cwd: place, lastStatus: 'idle', archivedAt: '2026-01-01T00:00:00Z', provider: 'pi',
    labels: {'osgk-target': 'change-s', 'paseo.parent-agent-id': 'p-1'}, config: {model: 'm/b'}});
  put('f2', {id: 'r-3', title: 'r', cwd: place, lastStatus: 'running', provider: 'pi', labels: {}, config: {model: 'm/c', thinkingOptionId: 'high'}});
  put('f2', {id: 'x-6', title: 'x', cwd: other, lastStatus: 'idle', provider: 'pi', labels: {'osgk-target': 'change-s'}, config: {model: 'm/d'}});   // another project, the same target name
  put('f2', {id: 'bad-4', raw: '{not json'});
  put('f2', {id: 'odd-5', cwd: place, labels: {'osgk-target': 'change-s'}});
  const stub = stubPaseo(join(TMP, 'g32-paseo'), {'q-9': {id: 'q-9', name: 'q', status: 'idle', cwd: place, labels: {'osgk-target': 'change-s'}}});
  const env = {OSGK_PASEO_CLI: stub.bin, OSGK_PASEO_STORE: dir};
  A.withPaseoCache(() => {
    const p1 = A.hostSession('p-1', env, {listed: true}), w2 = A.hostSession('w-2', env, {listed: true}), r3 = A.hostSession('r-3', env, {listed: true});
    expect(p, p1.state === 'idle' && p1.place === place && p1.pair === 'pi/m/a low' && p1.parent === null, `p-1 read wrong: ${JSON.stringify(p1)}`);
    expect(p, w2.state === 'closed' && w2.parent === 'p-1' && w2.pair === 'pi/m/b auto', `an archived session with a parent read wrong: ${JSON.stringify(w2)}`);
    expect(p, r3.state === 'running' && r3.pair === 'pi/m/c high', `r-3 read wrong: ${JSON.stringify(r3)}`);
    expect(p, JSON.stringify(A.hostByTarget('change s', env, place).sort()) === '["p-1","w-2"]', `by target: ${JSON.stringify(A.hostByTarget('change s', env, place))}`);
    expect(p, JSON.stringify(A.hostByTarget('change s', env, other)) === '["x-6"]', `the other project counted ${JSON.stringify(A.hostByTarget('change s', env, other))}`);
    expect(p, A.hostName('p-1', env) === 'planner · change.execute · change s' && A.hasLabel('w-2', 'osgk-target', 'change s', env) && !A.hasLabel('r-3', 'osgk-target', 'change s', env), 'name or label read wrong');
    expect(p, A.agentStore(env).size === 4, `the store took ${A.agentStore(env).size} sessions, not 4 (a broken and an odd file skipped)`);
  });
  expect(p, stub.calls().length === 0, `the store path called Paseo: ${JSON.stringify(stub.calls())}`);
  A.withPaseoCache(() => { expect(p, A.agentStore({OSGK_PASEO_CLI: stub.bin}) === null, 'a stub CLI with no store named still read a store');
    expect(p, A.agentStore({OSGK_PASEO_CLI: stub.bin, OSGK_PASEO_STORE: join(TMP, 'g32-none')}) === null, 'a missing store is not null');
    const q = A.hostSession('q-9', {OSGK_PASEO_CLI: stub.bin, OSGK_PASEO_STORE: join(TMP, 'g32-none')}, {listed: true});
    expect(p, q.state === 'idle' && stub.calls().some(a => a[0] === 'inspect' && a[1] === 'q-9'), `no store did not fall back to inspect: ${JSON.stringify(q)}`); });
  // no store: the CLI list is filtered the same way (the stub lists every project's session with the label)
  const cli = join(TMP, 'g32-cli-paseo'), stub2 = stubPaseo(cli, {'c-1': {id: 'c-1', name: 'c', status: 'idle', cwd: place, labels: {'osgk-target': 'change-s'}}, 'c-2': {id: 'c-2', name: 'c', status: 'idle', cwd: other, labels: {'osgk-target': 'change-s'}}});
  expect(p, JSON.stringify(A.hostByTarget('change s', {OSGK_PASEO_CLI: stub2.bin}, place)) === '["c-1"]' && JSON.stringify(A.hostByTarget('change s', {OSGK_PASEO_CLI: stub2.bin}, other)) === '["c-2"]', 'the CLI path counted another project');
  expect(p, A.agentStore(env) === null, 'the store was read outside one command\'s cache');
  return p;
});

// C7a D1 (Automated Evidence 1 and 2, the reader): the owner-message reader on synthetic session files.
await group(33, 'the owner-turn reader: owner turns by their times, never their words; an owner stop is a turn', async () => {
  const p = [];
  const store = await import(pathToFileURL(join(K, 'pi/session-store.js')).href);
  expect(p, store.PACKET_START === '[osgk session ', 'the packet start the reader skips is not the extension\'s');
  // design decision 1 (task 12.2): the owner turns after a time, counted from the times of the messages, never from their words
  const sess = join(TMP, 'g33', 'sess'), env = {PI_CODING_AGENT_SESSION_DIR: sess}, since = '2026-12-01T10:00:00Z', lab = t => ({label: {mode: 'GOVERNED', target: t, action: 'change.execute'}, reference: `ref-${t.replace(/\W/g, '')}`});
  const turns = (items, o = {}) => { rmSync(sess, {recursive: true, force: true}); if (items) writeRecord(join(sess, 'd1', 'a.jsonl'), items, {cwd: '/proj'});
    return A.ownerTurnsSince({places: ['/proj'], names: ['change x'], since, ...o}, env); };
  let r = turns([lab('change x'), {user: 'go on', at: '2026-12-01T10:05:00Z'}]);
  expect(p, r.readable && r.turns === 1, `(a) an owner message after since: ${JSON.stringify(r)}`);
  r = turns([lab('change x'), {user: A.HOLD, at: '2026-12-01T10:05:00Z'}, {user: '[osgk session abc12345 from planner] go ahead and close it', at: '2026-12-01T10:06:00Z'}]);
  expect(p, r.readable && r.turns === 0, `(b) only the launch hold and a kit packet: ${JSON.stringify(r)}`);
  r = turns([lab('change x'), {user: 'before', at: '2026-12-01T09:00:00Z'}]);
  expect(p, r.readable && r.turns === 0, `(c) an owner message before since: ${JSON.stringify(r)}`);
  r = turns([lab('idea x-idea'), {user: 'go on', at: '2026-12-01T10:05:00Z'}]);
  expect(p, r.readable && r.turns === 0, `(d) a session labelled for another target: ${JSON.stringify(r)}`);
  const own = writeRecord(join(TMP, 'g33', 'own', 'self.jsonl'), [lab('change x'), {user: 'go on', at: '2026-12-01T10:05:00Z'}], {cwd: '/elsewhere', id: 'self-1'});
  r = turns([lab('change y'), {user: 'unrelated', at: '2026-12-01T10:05:00Z'}], {self: own});
  expect(p, r.readable && r.turns === 1, `(e) the self record outside places: ${JSON.stringify(r)}`);
  r = turns([lab('change x'), {user: 'in', at: '2026-12-01T00:01:00Z'}], {since: '2026-12-01T10:00:00+10:00'});
  expect(p, r.readable && r.turns === 1, `(f) one minute after a +10:00 since: ${JSON.stringify(r)}`);
  r = turns([lab('change x'), {user: 'out', at: '2026-11-30T23:59:00Z'}], {since: '2026-12-01T10:00:00+10:00'});
  expect(p, r.readable && r.turns === 0, `(f) one minute before a +10:00 since: ${JSON.stringify(r)}`);
  r = turns(null);
  expect(p, !r.readable && r.turns === 0 && r.looked === sess, `(g) no record readable: ${JSON.stringify(r)}`);
  // task 13.7: under Paseo the calling session's own record is the one that carries its reference, whatever PI_SESSION_FILE names
  { const paseoMe = file => ({adapter: 'paseo', reference: 'ref-own', file}), recs = (olderItems, ownItems) => { rmSync(sess, {recursive: true, force: true});
      const old = writeRecord(join(sess, 'd1', 'old.jsonl'), olderItems, {cwd: '/proj', id: 'old-1'}); writeRecord(join(sess, 'd1', 'own.jsonl'), ownItems, {cwd: '/proj', id: 'own-1'}); return old; };
    const own = ts => [{label: {mode: 'GOVERNED', target: 'change x', action: 'change.execute'}, reference: 'ref-own'}, ...ts], old = ts => [{label: {mode: 'GOVERNED', target: 'change y', action: 'change.execute'}, reference: 'ref-old'}, ...ts];
    const count = (me, olderFile) => A.ownerTurnsSince({places: ['/proj'], names: ['change x'], since, self: A.selfRecord(me, '/proj', {PI_CODING_AGENT_SESSION_DIR: sess})}, {PI_CODING_AGENT_SESSION_DIR: sess});
    let o = recs(old([{user: 'older session message', at: '2026-12-01T10:05:00Z'}]), own([{user: A.HOLD, at: '2026-12-01T10:01:00Z'}]));
    r = count(paseoMe(o));
    expect(p, r.readable && r.turns === 0, `13.7 (a) PI_SESSION_FILE names an older session that holds a message; the own record holds none: ${JSON.stringify(r)}`);
    o = recs(old([{user: A.HOLD, at: '2026-12-01T10:01:00Z'}]), own([{user: 'go on', at: '2026-12-01T10:05:00Z'}]));
    r = count(paseoMe(o));
    expect(p, r.readable && r.turns === 1, `13.7 (b) the reverse: ${JSON.stringify(r)}`);
    rmSync(sess, {recursive: true, force: true}); writeRecord(join(sess, 'd1', 'old.jsonl'), old([{user: 'older', at: '2026-12-01T10:05:00Z'}]), {cwd: '/proj', id: 'old-1'});
    const lost = {adapter: 'paseo', reference: 'ref-lost', file: join(sess, 'd1', 'old.jsonl')};
    r = A.ownerTurnsSince({places: ['/proj'], names: ['change x'], since, self: A.selfRecord(lost, '/proj', {PI_CODING_AGENT_SESSION_DIR: sess})}, {PI_CODING_AGENT_SESSION_DIR: sess});
    expect(p, A.ownRecordFile(lost, '/proj', {PI_CODING_AGENT_SESSION_DIR: sess}) === null && !r.readable && r.turns === 0, `13.7 (c) no record for the reference: ${JSON.stringify(r)}`);
    expect(p, A.ownRecordFile({adapter: 'pi', reference: 'pi-1', file: '/x/y.jsonl'}, '/proj', {}) === '/x/y.jsonl', '13.7 outside Paseo the file is me.file'); }
  const gone = join(TMP, 'g33', 'own', 'gone.jsonl');
  r = turns([lab('change x'), {user: 'go on', at: '2026-12-01T10:05:00Z'}], {self: gone});
  expect(p, !r.readable && r.looked === gone, `(h) a self path that does not exist: ${JSON.stringify(r)}`);
  // owner-stops-by-turn, task 1.1: an owner stop is a turn, asked or given first (askedOwner, ownerTurnAfterAsk)
  { const eT = {TMPDIR: join(TMP, 'g33', 'tmp'), PI_CODING_AGENT_SESSION_DIR: sess}, t0 = '2026-12-01T10:00:00.000Z', after = '2026-12-01T10:05:00.000Z', before = '2026-12-01T09:00:00.000Z';
    let n = 0; const ref = () => `ref-turn-${++n}`;
    const rec = (items, reference) => writeRecord(join(TMP, 'g33', 'turn', `${reference}.jsonl`), items, {cwd: '/proj', id: reference}), meOf = (reference, file) => ({adapter: 'pi', reference, file});
    const asked = (reference, key, at) => A.mark(reference, 'owner-asked', {[key]: at}, eT);
    let me = ref(), f = rec([{user: 'close this planner', at: before}], me);
    r = A.ownerTurnAfterAsk({me: meOf(me, f), key: 'k', env: eT});
    expect(p, r.pass && r.readable && r.asked === null, `1.1 (a) no ask outstanding and an owner message in the record: ${JSON.stringify(r)}`);
    me = ref(); f = rec([{user: 'earlier', at: before}], me); asked(me, 'k', t0);
    r = A.ownerTurnAfterAsk({me: meOf(me, f), key: 'k', env: eT});
    expect(p, !r.pass && r.asked === t0, `1.1 (b) asked, then no owner message after it: ${JSON.stringify(r)}`);
    me = ref(); f = rec([{user: 'earlier', at: before}, {user: 'yes', at: after}], me); asked(me, 'k', t0);
    r = A.ownerTurnAfterAsk({me: meOf(me, f), key: 'k', env: eT});
    expect(p, r.pass && A.readMark(me, 'owner-asked', eT).k === undefined, `1.1 (c) asked, then an owner message after it: passed, and the key is gone: ${JSON.stringify(r)}`);
    me = ref(); f = rec([{user: A.HOLD, at: before}], me);
    r = A.ownerTurnAfterAsk({me: meOf(me, f), key: 'k', env: eT});
    expect(p, !r.pass && r.readable, `1.1 (d) no ask and no owner message at all: ${JSON.stringify(r)}`);
    me = ref();
    r = A.ownerTurnAfterAsk({me: meOf(me, join(TMP, 'g33', 'turn', 'gone.jsonl')), key: 'k', env: eT});
    expect(p, !r.pass && !r.readable && r.looked.endsWith('gone.jsonl'), `1.1 (e) an unreadable own record and no ask: ${JSON.stringify(r)}`);
    me = ref(); asked(me, 'k', t0);
    r = A.ownerTurnAfterAsk({me: meOf(me, join(TMP, 'g33', 'turn', 'gone.jsonl')), key: 'k', env: eT});
    expect(p, r.pass && !r.readable, `1.1 (f) an unreadable own record with an ask outstanding: ${JSON.stringify(r)}`);
    me = ref(); f = rec([{user: 'earlier', at: before}, {user: '[osgk session abc12345 from worker] a completion worker returned\nclose now: yes', at: after}], me); asked(me, 'k', t0);
    r = A.ownerTurnAfterAsk({me: meOf(me, f), key: 'k', env: eT});
    expect(p, !r.pass, `1.1 (g) the only later message is a kit delivery: not an owner turn: ${JSON.stringify(r)}`);
    me = ref(); f = rec([{user: 'earlier', at: before}, {user: 'yes', at: new Date(Date.now() + 60000).toISOString()}], me);
    const first = A.askedOwner(me, 'k', eT), again = A.askedOwner(me, 'k', eT);
    r = A.ownerTurnAfterAsk({me: meOf(me, f), key: 'k', env: eT});
    expect(p, first === again && r.pass && r.asked === first, `1.1 (h) asking again for the same key keeps the first time: ${first} ${again} ${JSON.stringify(r)}`); }
  return p;
});

// K2 design D9 item 7: the completion worker's start, after the owner's yes at change.complete's acceptance: placed in the primary
// checkout by --place, accepted under the launch act (--covered-by; K2 D11 removed the extra launch yes), and a second overlapping
// start for the same change is refused.
await group(34, 'the completion worker: session start --profile worker --action change.complete --place <primary>, the launch act, overlap', async () => {
  const S = await import(pathToFileURL(join(K, 'bin/session.mjs')).href);
  const p = [], root = join(TMP, 'g34'), repo = raceRepo(join(root, 'repo')), tmp = join(root, 'tmp'), sess = join(root, 'sess'), wt = join(repo, '.osgk-worktrees', 'alpha');
  for (const d of [tmp, sess]) mkdirSync(d, {recursive: true});
  spawnSync('git', ['-C', repo, 'worktree', 'add', '-q', '-b', 'change/alpha', wt, 'main']);
  const h = raceHarness(join(root, 'paseo'), {delayMs: 0});
  h.add({boss: {id: 'boss', name: 'planner', cwd: repo, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}}});
  const env = cleanEnv({HOME: root, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: h.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
    OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '20000', OSGK_IDLE_WAIT_MS: '50', PATH: process.env.PATH, PASEO_AGENT_ID: 'boss'});
  mkdirSync(A.requestDir('boss', env), {recursive: true}); writeFileSync(join(A.requestDir('boss', env), 'ready'), '');
  A.store({adapter: 'pi', reference: 'boss'}, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'change.complete'}, profile: 'planner'}, {name: 'planner', env});
  const start = act => S.startRun(['--profile', 'worker', '--target', 'change alpha', '--action', 'change.complete', '--place', repo, ...act], {env, cwd: repo}).r;
  const codes = r => (r.problems ?? []).map(x => x.code);
  let r;
  // 2b.6 (2b.5 Finding 7): the start reads the acceptance entry; before the owner's yes it is refused
  r = start(['--covered-by', 'change.complete owner-acceptance yes']);
  expect(p, r.result === 'refused' && codes(r).includes('no-acceptance'), `the completion worker before the owner's yes: ${r.result} ${JSON.stringify(r.problems ?? '')}`);
  mkdirSync(join(wt, 'openspec/changes/alpha'), {recursive: true});
  writeFileSync(join(wt, 'openspec/changes/alpha/ledger.md'), '# 4 · acceptance · change.complete / pending\n\nentry: 4\nkind: acceptance\nrecord: change-ledger\nchange: alpha\napproved: yes\n\n## Approval\nyes.\n');
  const drop = ref => { const d = h.data(); if (d.agents[ref]) d.agents[ref].archived = true; d.workspaces.forEach(w => { if (w.name === 'change alpha') w.archived = true; }); writeFileSync(join(root, 'paseo', 'data.json'), JSON.stringify(d)); };
  const made = () => h.data().workspaces.filter(w => w.name === 'change alpha' && !w.archived);
  mkdirSync(join(root, '.paseo', 'agents', 'p'), {recursive: true});
  // task 3.6a item 2: a planner workspace on another folder is not joined; the start falls back to `change alpha` by title
  h.addWorkspaces([{workspaceId: 'wks_away', project: 'primary', name: 'idea alpha-idea', isolation: 'local', cwd: wt}]);
  writeFileSync(join(root, '.paseo', 'agents', 'p', 'boss.json'), JSON.stringify({id: 'boss', cwd: wt, workspaceId: 'wks_away', archivedAt: null}));
  r = start(['--covered-by', 'change.complete owner-acceptance yes']);
  let fell = (() => { try { const m = made(); return {ws: h.data().agents[r.reference]?.workspace, made: m.map(w => w.workspaceId)}; } catch { return {}; } })();
  expect(p, r.result === 'started' && fell.made.length === 1 && fell.ws === fell.made[0], `a planner workspace on another folder falls back by title: ${r.result} ${JSON.stringify(fell)}`);
  drop(r.reference);
  // task 3.6a item 4: the planner found by its label copy (the caller is another session) has its workspace joined
  h.addWorkspaces([{workspaceId: 'wks_planner', project: 'primary', name: 'idea alpha-idea', isolation: 'local', cwd: repo}]);
  writeFileSync(join(root, '.paseo', 'agents', 'p', 'boss.json'), JSON.stringify({id: 'boss', cwd: repo, workspaceId: 'wks_planner', archivedAt: null}));
  A.store({adapter: 'paseo', reference: 'boss'}, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'change.complete'}, profile: 'planner'}, {name: 'planner', env});
  r = S.startRun(['--profile', 'worker', '--target', 'change alpha', '--action', 'change.complete', '--place', repo, '--covered-by', 'change.complete owner-acceptance yes'], {env: {...env, PASEO_AGENT_ID: 'owner-1'}, cwd: repo}).r;
  fell = (() => { try { return {ws: h.data().agents[r.reference]?.workspace, made: made().length}; } catch { return {}; } })();
  expect(p, r.result === 'started' && fell.ws === 'wks_planner' && fell.made === 0, `the planner found by its label copy: ${r.result} ${JSON.stringify(r.problems ?? '')} ${JSON.stringify(fell)}`);
  drop(r.reference);
  // task 3.6: the planner's workspace still carries its idea title; the worker joins it rather than making `change alpha`
  r = start(['--covered-by', 'change.complete owner-acceptance yes']);
  const joined = (() => { try { const d = h.data(); return {ws: d.agents[r.reference]?.workspace, made: made().length}; } catch { return {}; } })();
  expect(p, joined.ws === 'wks_planner' && joined.made === 0, `the completion worker joins its planner's workspace: ${JSON.stringify(joined)}`);
  const placed = (() => { try { return h.data().agents[r.reference]?.cwd; } catch { return null; } })();
  expect(p, r.result === 'started' && realpathSync(placed ?? '/') === realpathSync(repo), `the completion worker's start in the primary checkout: ${r.result} ${JSON.stringify(r.problems ?? '')} ${placed}`);
  const again = start(['--covered-by', 'change.complete owner-acceptance yes']);
  expect(p, again.result === 'refused' && codes(again).includes('overlap'), `a second overlapping start: ${again.result} ${JSON.stringify(again.problems ?? '')}`);
  return p;
});

// Group 35 (K2 D10, 3.7r2 amendment 5; task 3.7): the launch a hand-off makes. With the internal owner direction, `session start`
// launches the planner in `idea <slug>`, writes the owner's words to its label's direction, records the hand-off, names the caller as
// its starter and tells it to enter the action; a return with no target from that planner is refused return-target-needed.
await group(35, 'the hand-off\'s launch: idea <slug> workspace, the owner\'s words as task and label direction, startedBy the caller, return-target-needed', async () => {
  const S = await import(pathToFileURL(join(K, 'bin/session.mjs')).href);
  const p = [], root = join(TMP, 'g35'), repo = raceRepo(join(root, 'repo')), tmp = join(root, 'tmp'), sess = join(root, 'sess');
  for (const d of [tmp, sess]) mkdirSync(d, {recursive: true});
  mkdirSync(join(repo, '.osgk'), {recursive: true}); writeFileSync(join(repo, '.osgk', 'model-roles.yaml'), 'version: 1\nroles: {}\n');
  const h = raceHarness(join(root, 'paseo'), {delayMs: 0});
  h.add({caller: {id: 'caller', name: 'owner chat', cwd: repo, status: 'idle', provider: 'pi', model: 'm', thinking: 'low', labels: {}}});
  const env = cleanEnv({HOME: root, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: h.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
    OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '20000', OSGK_IDLE_WAIT_MS: '50', PATH: process.env.PATH, PASEO_AGENT_ID: 'caller'});
  const msg = join(root, 'owner.md'); writeFileSync(msg, 'Start idea fresh: the owner\'s own words.\n');
  const r = S.startRun(['--profile', 'planner', '--target', 'idea fresh', '--action', 'idea.intent', '--task-file', msg, '--task-by', 'owner', '--covered-by', 'idea.intent entered for idea fresh'],
    {env, cwd: repo, ownerDirection: 'take idea fresh'}).r;
  const ag = r.reference ? h.data().agents[r.reference] : null, ws = ag ? h.data().workspaces.find(w => w.workspaceId === ag.workspace) : null;
  const stored = r.reference ? A.pendingRequests(r.reference, env).at(-1)?.state : null, sent = (ag?.sent ?? []).join('\n');
  expect(p, r.result === 'started' && ws?.name === 'idea fresh', `the planner in idea fresh: ${r.result} ${JSON.stringify(r.problems ?? '')} ${ws?.name}`);
  expect(p, stored?.label?.direction === 'take idea fresh' && stored.handedOff === true && stored.startedBy === 'caller' && stored.pendingDirection === undefined, `the stored state: ${JSON.stringify(stored)}`);
  expect(p, sent.includes('task (written by the owner):\nStart idea fresh: the owner\'s own words.') && sent.includes('enter the action first: ./osgk idea.intent fresh') && sent.includes('covered by: idea.intent entered for idea fresh'), `the packet: ${sent.slice(0, 600)}`);
  // without the internal field nothing changes: no direction, no hand-off record
  const c2 = S.startChecks(['--profile', 'planner', '--target', 'idea other', '--action', 'idea.intent', '--task-file', msg, '--task-by', 'owner', '--covered-by', 'x'], {env, cwd: repo});
  expect(p, c2.plan.label.direction === undefined && !c2.plan.handedOff && !/enter the action first/.test(c2.plan.packet), `an ordinary start: ${JSON.stringify(c2.plan.label)}`);
  // case 13 (3.7r2): a title-only start with a lone target-titled workspace on the folder joins it only through the caller's agent
  // record (its project and folder); with no record it is not taken as the folder's own
  { const d = h.data(); d.workspaces.forEach(w => { if (w.name === 'idea fresh') w.archived = true; }); d.workspaces.push({workspaceId: 'wks_lone', project: 'primary', name: 'idea lone', isolation: 'local', cwd: repo}); writeFileSync(join(root, 'paseo', 'data.json'), JSON.stringify(d)); }
  const title = () => S.startRun(['--profile', 'planner', '--title', 'a side task', '--task-file', msg, '--task-by', 'owner', '--covered-by', 'a request to start a session'], {env, cwd: repo}).r;
  let t = title();
  expect(p, t.result === 'refused' && (t.problems ?? []).some(x => x.code === 'place-not-registered' && /no harness workspace is on/.test(x.fix)), `title-only, no record: ${t.result} ${JSON.stringify(t.problems ?? '')}`);
  mkdirSync(join(root, '.paseo', 'agents', 'x'), {recursive: true}); writeFileSync(join(root, '.paseo', 'agents', 'x', 'caller.json'), JSON.stringify({id: 'caller', cwd: repo, workspaceId: 'wks_lone', archivedAt: null}));
  t = title();
  expect(p, t.result === 'started' && t.workspace === 'wks_lone', `title-only, the caller's own workspace: ${t.result} ${t.workspace} ${JSON.stringify(t.problems ?? '')}`);
  // task 7.1 (change kit-breaking-defect-fixes): --key makes a reviewer's pair the one configured for the review key (the kit's planner role is Opus low, stage-1-plan-review Opus medium)
  { const rv = key => S.startChecks(['--profile', 'reviewer', '--target', 'change x', '--action', 'review.worker', '--task-file', msg, '--task-by', 'agent', '--covered-by', 'x', ...(key ? ['--key', key] : [])], {env, cwd: repo});
    const plain = rv(null), keyed = rv('stage-1-plan-review'), chg = rv('stage-1-change-review'), bad = rv('nonsense');
    expect(p, plain.plan?.pair?.thinking === 'low' && keyed.plan?.pair?.thinking === 'medium' && chg.plan?.pair?.thinking === 'low' && /opus/.test(keyed.plan?.pair?.model ?? '') && keyed.plan?.pairSource.includes('plan-reviewer')
      && bad.problems.some(x => x.code === 'bad-option' && /--key is one of/.test(x.fix)), `the review key picks the pair: ${JSON.stringify([plain.plan?.pair, keyed.plan?.pair, chg.plan?.pair, keyed.plan?.pairSource, bad.problems])}`); }
  // a return with no target from the handed-off planner
  const file = fixtureSession(join(root, 'ho'), {cwd: repo, reference: 'ho-1', id: 'ho-1', states: [{label: {mode: 'GOVERNED', target: 'idea fresh', action: 'idea.intent', direction: 'take idea fresh'}, profile: 'planner', startedBy: 'caller', handedOff: true}]});
  writeFileSync(join(root, 'ret.md'), 'done\n');
  const rr = S.doReturn(['--text-file', join(root, 'ret.md'), '--by', 'agent'], {env: {...env, PASEO_AGENT_ID: 'ho-1', PI_SESSION_FILE: file}, cwd: repo});
  expect(p, rr.result === 'refused' && /^return-target-needed \(retry-safe\)/.test(String(rr.problems?.[0] ?? '')) && !(h.data().agents.caller.sent ?? []).length, `return with no target: ${JSON.stringify(rr).slice(0, 300)}`);
  // 3.7b Review Finding 2: the handed-off planner enters its action first; the flag survives that store, so a return with no target is still refused
  const AC = await import(pathToFileURL(join(K, 'bin/action.mjs')).href);
  const file2 = fixtureSession(join(root, 'ho2'), {cwd: repo, reference: 'ho-2', id: 'ho-2', states: [{label: {mode: 'GOVERNED', target: 'idea solo', action: 'idea.intent', direction: 'take idea solo'}, profile: 'planner', startedBy: 'caller', handedOff: true}]});
  const env2 = {...env, PASEO_AGENT_ID: 'ho-2', PI_SESSION_FILE: file2};
  mkdirSync(A.requestDir('ho-2', env2), {recursive: true}); writeFileSync(join(A.requestDir('ho-2', env2), 'ready'), 'x');
  let entered; try { AC.start({action: 'idea.intent', slug: 'solo', owner: 'take idea solo', cwd: repo, env: env2, me: {adapter: 'paseo', reference: 'ho-2', file: file2}}); entered = 'ok'; } catch (e) { entered = e.message.slice(0, 200); }
  const rr2 = S.doReturn(['--text-file', join(root, 'ret.md'), '--by', 'agent'], {env: env2, cwd: repo});
  expect(p, entered === 'ok' && rr2.result === 'refused' && /^return-target-needed \(retry-safe\)/.test(String(rr2.problems?.[0] ?? '')), `after idea.intent, return with no target: ${entered} ${JSON.stringify(rr2).slice(0, 300)}`);
  // 3.7b Review Finding 3: the real hand-off through the default launcher, from the unlabelled caller (its agent record is in idea lone)
  const omsg = join(root, 'owner3.md'); writeFileSync(omsg, 'Start idea third.\n');
  const call = () => { try { return {ok: AC.start({action: 'idea.intent', slug: 'third', owner: 'take idea third', ownerMessageFile: omsg, cwd: repo, env, me: {adapter: 'paseo', reference: 'caller', file: null}})}; } catch (e) { return {err: e.message}; } };
  const h1 = call(), d3 = h.data(), w3 = d3.workspaces.filter(w => w.name === 'idea third' && !w.archived);
  const pl3 = Object.values(d3.agents).filter(x => w3.some(w => w.workspaceId === x.workspace));
  expect(p, h1.ok?.handoff?.result === 'started' && /^handed on: idea\.intent for idea third continues in planner session /.test(h1.ok.output ?? '') && w3.length === 1 && pl3.length === 1
    && pl3[0].labels?.['osgk-profile'] === 'planner' && !Object.keys(d3.agents.caller.labels ?? {}).length, `the real hand-off: ${JSON.stringify(h1).slice(0, 400)} ${w3.length} ${pl3.length} ${JSON.stringify(d3.agents.caller.labels)}`);
  const h2 = call();
  const pid = Object.keys(h.data().agents).find(k => h.data().agents[k] === pl3[0] || JSON.stringify(h.data().agents[k]) === JSON.stringify(pl3[0]));
  expect(p, !h2.ok && /^handoff-refused \(stop\)/.test(h2.err ?? '') && (h2.err ?? '').includes(`overlap (stop): session ${pid} (`) && Object.values(h.data().agents).filter(x => w3.some(w => w.workspaceId === x.workspace)).length === 1, `a second call: ${JSON.stringify(h2).slice(0, 300)}`);
  // task 5.1: a planner of a change its idea produced (the change archived: its branch is archive/change/<name>) continues as the idea's planner in place
  { const gi = (...a) => { const r = spawnSync('git', ['-C', repo, ...a], {encoding: 'utf8', env: {...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t', GIT_INDEX_FILE: join(root, 'lin-index')}}); if (r.status !== 0) throw new Error(`git ${a[0]}: ${r.stderr}`); return r.stdout.trim(); };
    const ORIGIN = lead => `# Change ledger · change ${lead[0]}\n\n---\n\nentry: 1\nkind: origin\nrecord: change-ledger\nchange: ${lead[0]}\naction: change.propose\nroute: meaning written\ndate: 2026-12-01\nsession: s\nsource: s\npurpose: p\nauthority: none needed\nbase: abc1234\nsummary: origin\nidea: ${lead[1]}\nitem: none\n\n## Planning only\nnone\n`;
    const put = (ref, change, idea) => { const f = join(root, `ledger-${change}.md`); writeFileSync(f, ORIGIN([change, idea])); const blob = gi('hash-object', '-w', f); try { rmSync(join(root, 'lin-index'), {force: true}); } catch { /* none */ }
      gi('update-index', '--add', '--cacheinfo', `100644,${blob},openspec/changes/${change}/ledger.md`); const tree = gi('write-tree'), c = gi('commit-tree', tree, '-m', 'archived'); gi('update-ref', ref, c); rmSync(join(root, 'lin-index'), {force: true}); };
    put('refs/heads/archive/change/lin1', 'lin1', 'lin'); put('refs/heads/archive/change/unrelated1', 'unrelated1', 'elsewhere');
    const AL = await import(pathToFileURL(join(K, 'bin/lib/action-admission.mjs')).href), lin = AL.lineageOf(repo, 'idea lin');
    expect(p, lin.names.includes('change lin1') && !lin.names.includes('change unrelated1') && AL.lineageOf(repo, 'change lin1').idea === 'lin', `the idea's lineage holds its archived change: ${JSON.stringify(lin)}`);
    // the caller's workspace is titled for the archived change: no missing-option and no handoff-refused
    { const d = h.data(); d.workspaces.push({workspaceId: 'wks_lin1', project: 'primary', name: 'change lin1', isolation: 'local', cwd: repo}); writeFileSync(join(root, 'paseo', 'data.json'), JSON.stringify(d));
      writeFileSync(join(root, '.paseo', 'agents', 'x', 'caller.json'), JSON.stringify({id: 'caller', cwd: repo, workspaceId: 'wks_lin1', archivedAt: null})); }
    mkdirSync(A.requestDir('caller', env), {recursive: true}); writeFileSync(join(A.requestDir('caller', env), 'ready'), 'x');
    const callLin = () => { try { return {ok: AC.start({action: 'idea.intent', slug: 'lin', owner: 'take idea lin', cwd: repo, env, me: {adapter: 'paseo', reference: 'caller', file: null}})}; } catch (e) { return {err: e.message}; } };
    const l1 = callLin();
    expect(p, !l1.err && !l1.ok?.handoff && !/missing-option|handoff-refused/.test(l1.ok?.output ?? '') && A.pendingRequests('caller', env).at(-1)?.state?.label?.target === 'idea lin', `the archived change's planner continues in place: ${JSON.stringify(l1).slice(0, 400)} ${JSON.stringify(A.pendingRequests('caller', env).at(-1)?.state?.label)}`);
    // a session of an unrelated change is still handed off as before (it needs the owner's message file)
    { const d = h.data(); d.workspaces.push({workspaceId: 'wks_unr', project: 'primary', name: 'change unrelated1', isolation: 'local', cwd: repo}); writeFileSync(join(root, 'paseo', 'data.json'), JSON.stringify(d));
      writeFileSync(join(root, '.paseo', 'agents', 'x', 'caller3.json'), JSON.stringify({id: 'caller3', cwd: repo, workspaceId: 'wks_unr', archivedAt: null})); }
    const un = (() => { try { return {ok: AC.start({action: 'idea.intent', slug: 'lin2', owner: 'take idea lin2', cwd: repo, env: {...env, PASEO_AGENT_ID: 'caller3'}, me: {adapter: 'paseo', reference: 'caller3', file: null}})}; } catch (e) { return {err: e.message}; } })();
    expect(p, /^missing-option \(retry-safe\)/.test(un.err ?? ''), `an unrelated change's session is handed off as before: ${JSON.stringify(un).slice(0, 300)}`);
    // the planner lookup that finds this session itself ends in place, not in an overlap refusal
    const same = (() => { try { return AC.handOff({action: 'idea.intent', target: 'idea lin2', me: {adapter: 'paseo', reference: 'caller3'}, env: {...env, PASEO_AGENT_ID: 'caller3'}, cwd: repo, primary: repo, lin: AL.lineageOf(repo, 'idea lin2'), words: 'take idea lin2', ownerMessageFile: omsg, launch: {startRun: () => ({r: {result: 'exists', reference: 'caller3'}})}}); } catch (e) { return e.message; } })();
    const other = (() => { try { return AC.handOff({action: 'idea.intent', target: 'idea lin2', me: {adapter: 'paseo', reference: 'caller3'}, env: {...env, PASEO_AGENT_ID: 'caller3'}, cwd: repo, primary: repo, lin: AL.lineageOf(repo, 'idea lin2'), words: 'take idea lin2', ownerMessageFile: omsg, launch: {startRun: () => ({r: {result: 'exists', reference: 'someone-else'}})}}); } catch (e) { return e.message; } })();
    expect(p, same === null && /^handoff-refused \(stop\)/.test(String(other)), `exists naming itself continues in place, naming another is refused: ${JSON.stringify(same)} / ${String(other).slice(0, 200)}`); }
  // 3.7b Review Finding 6: the unlabelled caller cannot close the planner it handed off to without the owner's words
  const cl1 = S.doClose([pid], {env, cwd: repo});
  expect(p, cl1.result === 'refused' && /^not-closable \(owner-action\)/.test(String(cl1.problems?.[0] ?? '')) && !h.data().agents[pid].archived, `close without the owner's words: ${JSON.stringify(cl1).slice(0, 300)}`);
  // owner-stops-by-turn, task 2.1: this caller's record cannot be read, so the first call asks the owner and the next passes (once more, no more)
  const cl2a = S.doClose([pid, '--owner-words', `close ${pid}`], {env, cwd: repo});
  expect(p, cl2a.result === 'refused' && /^not-closable \(owner-action\).*could not be read.*Ask the owner/.test(String(cl2a.problems?.[0] ?? '')) && !h.data().agents[pid].archived, `an unreadable record asks the owner once: ${JSON.stringify(cl2a).slice(0, 300)}`);
  const cl2 = S.doClose([pid, '--owner-words', `close ${pid}`], {env, cwd: repo});
  expect(p, cl2.result !== 'refused' && cl2.reason === 'a planner session the owner\'s words name', `close with the owner's words: ${JSON.stringify(cl2).slice(0, 300)}`);
  return p;
});

// Governed cutover D4 (task 3.1): the wrapper and the extension file run the governing kit, the primary checkout's, from a linked worktree.
await group(37, 'the governing kit: the wrapper and the extension in a linked worktree, the primary checkout, a v1 primary; the warning for an unsafe primary', async () => {
  const p = [], I = await import(pathToFileURL(join(K, 'bin/install.mjs')).href), W = await import(pathToFileURL(join(K, 'bin/lib/kit-warning.mjs')).href);
  const base = join(TMP, 'g36'), primary = join(base, 'primary'), linked = join(base, 'linked'), D = I.DIR;
  const ident = {GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'};
  const git = (cwd, ...a) => spawnSync('git', ['-C', cwd, ...a], {encoding: 'utf8', env: cleanEnv(ident)});
  mkdirSync(primary, {recursive: true}); git(primary, 'init', '-q', '-b', 'main');
  let r = node('bin/install.mjs', ['--project', primary]); expect(p, r.status === 0, `the install: ${r.err}`);
  // each kit announces itself: the wrapper only chooses which bin/osgk.mjs runs, and the extension which pi/session-store.js loads
  const stamp = d => { writeFileSync(join(d, D, 'bin/osgk.mjs'), `console.log('kit ' + import.meta.url.replace(/^file:\\/\\//, ''));\n`);
    writeFileSync(join(d, D, 'pi/session-store.js'), `export default function (pi) { return 'store ' + import.meta.url.replace(/^file:\\/\\//, ''); }\n`); };
  stamp(primary); git(primary, 'add', '-A'); git(primary, 'commit', '-q', '-m', 'v2 kit');
  git(primary, 'worktree', 'add', '-q', linked, '-b', 'change/x'); stamp(linked);
  const run = (cwd, args = []) => { const x = spawnSync(join(cwd, 'osgk'), args, {cwd, encoding: 'utf8', env: cleanEnv()}); return {...x, out: x.stdout, err: x.stderr}; };
  const ext = async cwd => (await import(pathToFileURL(join(cwd, '.pi/extensions/osgk-session.js')).href + `?${Math.random()}`)).default({});
  const real = f => realpathSync(f);
  expect(p, run(linked).out.trim() === `kit ${join(real(primary), D, 'bin/osgk.mjs')}`, `a linked worktree did not run the primary checkout's kit: ${run(linked).out}${run(linked).err}`);
  expect(p, run(primary).out.trim() === `kit ${join(real(primary), D, 'bin/osgk.mjs')}`, `the primary checkout did not run its own kit: ${run(primary).out}`);
  expect(p, await ext(linked) === `store ${join(real(primary), D, 'pi/session-store.js')}` && await ext(primary) === `store ${join(real(primary), D, 'pi/session-store.js')}`, `the extension: linked ${await ext(linked)}, primary ${await ext(primary)}`);
  // the primary checkout holds a v1 kit (no framework.md): the linked worktree runs its own kit
  const fw = join(primary, D, 'framework.md'), saved = readFileSync(fw); rmSync(fw);
  expect(p, run(linked).out.trim() === `kit ${join(real(linked), D, 'bin/osgk.mjs')}`, `a v1 primary: the linked worktree did not run its own kit: ${run(linked).out}`);
  expect(p, await ext(linked) === `store ${join(real(linked), D, 'pi/session-store.js')}`, `a v1 primary: the extension did not load the worktree's own: ${await ext(linked)}`);
  writeFileSync(fw, saved);
  // not a repository at all: the kit beside the wrapper
  const plain = join(base, 'plain'); mkdirSync(plain); cpSync(join(primary, D), join(plain, D), {recursive: true}); cpSync(join(primary, 'osgk'), join(plain, 'osgk'));
  expect(p, run(plain).out.trim() === `kit ${join(real(plain), D, 'bin/osgk.mjs')}`, `outside a repository: ${run(plain).out}${run(plain).err}`);
  // the warning: quiet for a clean primary on its branch; named for uncommitted changes under the kit, and for a primary off the default branch
  expect(p, W.governingKitWarning({kit: join(primary, D), cwd: linked}) === null, `a clean primary warned: ${W.governingKitWarning({kit: join(primary, D), cwd: linked})}`);
  expect(p, W.governingKitWarning({kit: join(primary, D), cwd: primary}) === null, 'a clean primary run in its own checkout warned');
  expect(p, W.governingKitWarning({kit: join(linked, D), cwd: linked}) === null, 'a linked worktree running its own kit warned');
  writeFileSync(join(primary, D, 'templates', 'dirty.txt'), 'x\n');
  const w1 = W.governingKitWarning({kit: join(primary, D), cwd: linked});
  expect(p, /osgk \(warning\)/.test(w1 ?? '') && /uncommitted changes under /.test(w1), `a dirty kit: ${w1}`);
  const w1p = W.governingKitWarning({kit: join(primary, D), cwd: primary});
  expect(p, /osgk \(warning\)/.test(w1p ?? '') && /uncommitted changes under /.test(w1p), `a dirty kit run in the primary checkout itself: ${w1p}`);
  const real2 = join(K, 'bin/osgk.mjs');
  rmSync(join(primary, D, 'templates', 'dirty.txt'));
  git(primary, 'remote', 'add', 'origin', primary); git(primary, 'update-ref', 'refs/remotes/origin/main', 'HEAD'); git(primary, 'symbolic-ref', 'refs/remotes/origin/HEAD', 'refs/remotes/origin/main');
  git(primary, 'checkout', '-q', '-b', 'other');
  const w2 = W.governingKitWarning({kit: join(primary, D), cwd: linked});
  expect(p, /not the default branch main/.test(w2 ?? '') && /is on other/.test(w2), `a primary off the default branch: ${w2}`);
  const w2p = W.governingKitWarning({kit: join(primary, D), cwd: primary});
  expect(p, /not the default branch main/.test(w2p ?? ''), `a primary off the default branch, run in the primary itself: ${w2p}`);
  // origin/HEAD unset: the default branch is what the origin reports (here the origin is the primary, on `other`, whose HEAD is `other`;
  // so ask a second repository whose HEAD is main), else the one local main/master
  git(primary, 'symbolic-ref', '--delete', 'refs/remotes/origin/HEAD');
  const orig = join(base, 'origin.git'); git(base, 'clone', '-q', '--bare', primary, orig); git(orig, 'symbolic-ref', 'HEAD', 'refs/heads/main');
  git(primary, 'remote', 'set-url', 'origin', orig);
  const w3 = W.governingKitWarning({kit: join(primary, D), cwd: linked});
  expect(p, /not the default branch main/.test(w3 ?? '') && /is on other/.test(w3), `origin/HEAD unset, default asked of the origin: ${w3}`);
  git(primary, 'remote', 'remove', 'origin');
  const w4 = W.governingKitWarning({kit: join(primary, D), cwd: linked});
  expect(p, /not the default branch main/.test(w4 ?? ''), `no origin, the one local main: ${w4}`);
  git(primary, 'checkout', '-q', 'main');
  expect(p, W.governingKitWarning({kit: join(primary, D), cwd: linked}) === null, 'origin/HEAD unset, primary on main: a warning');
  git(primary, 'checkout', '-q', 'other');
  git(primary, 'checkout', '-q', 'main');
  // end to end with the real osgk.mjs as the primary's kit: the warning goes to stderr and the command still runs
  cpSync(real2, join(primary, D, 'bin/osgk.mjs')); cpSync(join(K, 'bin/lib/kit-warning.mjs'), join(primary, D, 'bin/lib/kit-warning.mjs'));
  git(primary, 'add', '-A'); git(primary, 'commit', '-q', '-m', 'real osgk.mjs');
  writeFileSync(join(primary, D, 'templates', 'dirty.txt'), 'x\n');
  const e = run(linked, ['--help']);
  expect(p, e.status === 0 && /osgk \(warning\): the governing kit is the primary checkout's/.test(e.stderr) && /^usage: osgk /m.test(e.stdout), `end to end: ${e.status} ${e.stderr.slice(0, 200)}`);
  rmSync(join(primary, D, 'templates', 'dirty.txt'));
  const e2 = run(linked, ['--help']); expect(p, e2.status === 0 && !/warning/.test(e2.stderr), `a clean primary printed a warning: ${e2.stderr}`);
  return p;
});

// Governed cutover D4 (task 3.2): `osgk agents-block check --entry-files`, and the regeneration in change.complete's archive-change.
await group(38, 'agents-block check --entry-files: equal passes, an edited wrapper fails, a v1 default is skipped, a completion after a rule edit passes; archive-change regenerates', async () => {
  const p = [], I = await import(pathToFileURL(join(K, 'bin/install.mjs')).href), E = await import(pathToFileURL(join(K, 'bin/lib/entry-files.mjs')).href), D = I.DIR;
  const base = join(TMP, 'g38'), ident = {GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'};
  const git = (cwd, ...a) => spawnSync('git', ['-C', cwd, ...a], {encoding: 'utf8', env: cleanEnv(ident)});
  const cli = (cwd, ...a) => { const x = spawnSync(join(cwd, 'osgk'), ['agents-block', 'check', '--entry-files', ...a], {cwd, encoding: 'utf8', env: cleanEnv()}); return {...x, out: x.stdout, err: x.stderr}; };
  // v1 default: the default branch's tip has no <kit>/framework.md
  const v1 = join(base, 'v1'); mkdirSync(v1, {recursive: true}); git(v1, 'init', '-q', '-b', 'main'); writeFileSync(join(v1, 'README.md'), 'v1\n'); git(v1, 'add', '-A'); git(v1, 'commit', '-q', '-m', 'v1');
  let r = node('bin/install.mjs', ['--project', v1]); expect(p, r.status === 0, `the install: ${r.err}`);
  let c = cli(v1); expect(p, c.status === 0 && /skipped: the default main at \w+ holds no \.openspec-kit\/framework\.md/.test(c.out), `a v1 default: ${c.status} ${c.out}${c.err}`);
  // v2 default: install, commit, branch
  const proj = join(base, 'v2'); mkdirSync(proj, {recursive: true}); git(proj, 'init', '-q', '-b', 'main'); writeFileSync(join(proj, 'AGENTS.md'), '# Own\n\nKept.\n');
  r = node('bin/install.mjs', ['--project', proj]); expect(p, r.status === 0, `the install: ${r.err}`);
  git(proj, 'add', '-A'); git(proj, 'commit', '-q', '-m', 'v2'); git(proj, 'checkout', '-q', '-b', 'change/x');
  c = cli(proj); expect(p, c.status === 0 && /match the default branch/.test(c.out), `equal files: ${c.status} ${c.out}${c.err}`);
  writeFileSync(join(proj, 'osgk'), readFileSync(join(proj, 'osgk'), 'utf8') + '# hand edit\n');
  c = cli(proj); expect(p, c.status === 1 && /osgk differs from the default main/.test(c.err) && !/AGENTS\.md|osgk-session/.test(c.err), `an edited wrapper: ${c.status} ${c.err}`);
  git(proj, 'checkout', '-q', '--', 'osgk');
  // a rule edit mid-change: the kit edited and the block regenerated by hand, not yet at completion: fails, naming AGENTS.md
  const fw = join(proj, D, 'framework.md'); writeFileSync(fw, readFileSync(fw, 'utf8').replace('**One default route.**', '**One default route (edited).**'));
  const edited = E.writeEntryFiles(proj); expect(p, edited.join() === 'AGENTS.md', `writeEntryFiles after a rule edit changed ${edited.join()}`);
  c = cli(proj); expect(p, c.status === 1 && /AGENTS\.md differs from the default main/.test(c.err) && /holds no change archived since the default/.test(c.err), `a mid-change rule edit: ${c.status} ${c.err}`);
  // the completion: the change is archived in the tree and the files equal what the branch's kit renders: passes
  mkdirSync(join(proj, 'openspec/changes/archive/2026-01-01-x'), {recursive: true}); writeFileSync(join(proj, 'openspec/changes/archive/2026-01-01-x/proposal.md'), 'x\n');
  c = cli(proj); expect(p, c.status === 0, `a completion after a rule edit: ${c.status} ${c.err}`);
  // archived but the block hand-edited rather than regenerated: fails
  writeFileSync(join(proj, 'AGENTS.md'), readFileSync(join(proj, 'AGENTS.md'), 'utf8').replace('(edited)', '(hand edited)'));
  c = cli(proj); expect(p, c.status === 1 && /AGENTS\.md differs from the default main and from what this kit renders/.test(c.err), `an archived tree with a hand-edited block: ${c.status} ${c.err}`);
  expect(p, E.writeEntryFiles(proj).join() === 'AGENTS.md' && E.writeEntryFiles(proj).length === 0, 'regeneration is not idempotent');
  expect(p, readFileSync(join(proj, 'AGENTS.md'), 'utf8').startsWith('<!-- BEGIN OSGK STATIC RULES') && readFileSync(join(proj, 'AGENTS.md'), 'utf8').endsWith('# Own\n\nKept.\n'), 'the text outside the block was changed');
  // archive-change's regeneration: it rewrites the files from the worktree's kit; a worktree with no v2 kit is left alone
  const wt2 = join(base, 'v2-wt'); git(proj, 'worktree', 'add', '-q', wt2, '-b', 'change/y', 'main');
  writeFileSync(join(wt2, 'osgk'), readFileSync(join(wt2, 'osgk'), 'utf8') + '# drift\n'); writeFileSync(join(wt2, D, 'framework.md'), readFileSync(join(wt2, D, 'framework.md'), 'utf8').replace('**One default route.**', '**One default route (again).**'));
  const rg = E.regenerateEntryFiles(wt2); expect(p, rg.changed?.join() === 'osgk,AGENTS.md' && readFileSync(join(wt2, 'osgk'), 'utf8') === E.WRAPPER && /\(again\)/.test(readFileSync(join(wt2, 'AGENTS.md'), 'utf8')), `regeneration: ${JSON.stringify(rg)}`);
  expect(p, E.regenerateEntryFiles(wt2).changed.length === 0, 'a second regeneration changed files');
  const bare = join(base, 'bare'); mkdirSync(bare, {recursive: true}); expect(p, /holds no/.test(E.regenerateEntryFiles(bare).skipped ?? '') && readdirSync(bare).length === 0, 'a worktree with no v2 kit was not left alone');
  const src = readFileSync(join(K, 'bin/lib/complete-steps.mjs'), 'utf8'), integ = readFileSync(join(K, 'bin/lib/integrate.mjs'), 'utf8');
  expect(p, /regenerateEntryFiles\(wt\)/.test(src.slice(src.indexOf('function regenerated'), src.indexOf('// ---- archive-change'))) && !/isEntryFile\(p\)/.test(src) && !/isEntryFile/.test(integ), 'archive-change does not call the regeneration, or a tree check still exempts the entry files');
  return p;
});

// Governed cutover D5 (task 3.3): test-env build from a source that already holds v2; the manifest checks of distribution-boundary.
await group(39, 'test-env build with a v2 source replaces its kit with the kit under test and leaves the source alone; v1 and v2 both build', async () => {
  const p = [], I = await import(pathToFileURL(join(K, 'bin/install.mjs')).href), T = await import(pathToFileURL(join(K, 'bin/test-env.mjs')).href);
  const base = join(TMP, 'g39'), src = join(base, 'src'), D = I.DIR;
  const ident = {GIT_AUTHOR_NAME: 'o', GIT_AUTHOR_EMAIL: 'o@o', GIT_COMMITTER_NAME: 'o', GIT_COMMITTER_EMAIL: 'o@o'};
  const g = (dir, ...a) => spawnSync('git', ['-C', dir, ...a], {encoding: 'utf8', env: cleanEnv(ident)});
  mkdirSync(src, {recursive: true}); g(src, 'init', '-q', '-b', 'main'); writeFileSync(join(src, 'README.md'), '# A project on v2\n'); writeFileSync(join(src, 'AGENTS.md'), '# Own\n\nWords.\n');
  I.install(src); g(src, 'add', '-A'); g(src, 'commit', '-q', '-m', 'project with v2');
  const at = g(src, 'rev-parse', 'HEAD').stdout.trim(), state = () => g(src, 'status', '--porcelain', '--ignored').stdout + g(src, 'rev-parse', 'HEAD').stdout + readFileSync(join(src, D, 'bin/rule.mjs'), 'utf8');
  // the kit under test: this kit with one file changed
  const edited = join(base, 'edited'); cpSync(K, edited, {recursive: true, filter: f => !/\/(vendor|node_modules)(\/|$)/.test(f)});
  writeFileSync(join(edited, 'bin/rule.mjs'), readFileSync(join(edited, 'bin/rule.mjs'), 'utf8') + '// the kit under test\n');
  const piDir = join(base, 'pi'); mkdirSync(piDir, {recursive: true}); writeFileSync(join(piDir, 'trust.json'), JSON.stringify({[TMP]: true}));
  const stub = join(base, 'paseo'); writeFileSync(stub, `${SHEBANG}\nprocess.exit(2);\n`); chmodSync(stub, 0o755);
  const before = state(), dest = join(base, 'dest');
  const run = (kit) => { const e = {...process.env, PI_CODING_AGENT_DIR: piDir, OSGK_PASEO_CLI: stub}; const o = {}; for (const k of Object.keys(process.env)) if (/^(PI_|PASEO_|OSGK_)/.test(k)) delete e[k]; Object.assign(e, {PI_CODING_AGENT_DIR: piDir, OSGK_PASEO_CLI: stub});
    return spawnSync(process.execPath, [join(kit, 'bin/test-env.mjs'), 'build', '--source', src, '--at', at, '--dest', dest, '--json'], {encoding: 'utf8', env: e}); };
  const r = run(edited);
  expect(p, r.status === 0, `the build from a v2 source fails: ${r.stderr.split('\n').slice(0, 3).join(' | ')}`);
  if (r.status) return p;
  expect(p, readFileSync(join(dest, D, 'bin/rule.mjs'), 'utf8').endsWith('// the kit under test\n'), 'the throwaway project does not hold the kit under test');
  expect(p, !readFileSync(join(src, D, 'bin/rule.mjs'), 'utf8').endsWith('// the kit under test\n') && state() === before, 'the source was touched');
  expect(p, existsSync(join(dest, D, 'pi/test-guard.js')) && existsSync(join(dest, '.pi/extensions/osgk-test-guard.js')), 'the guard is not installed');
  expect(p, I.manifest(edited).every(m => existsSync(join(dest, D, m))), 'the installed kit lacks a manifest path');
  return p;
});

// fast-state-commands, task 4.1: the place's record files are found by one `grep -l`, and only the files it lists are read
await group(40, 'the record lookup: one search lists the files with an entry; with no search the answers are the same', async () => {
  const p = [], AD = await import(pathToFileURL(join(K, 'bin/lib/session-adapter.mjs')).href), root = join(TMP, 'g40-sessions'), place = '/g40/proj', dir = join(root, '--g40--');
  const mk = (id, reference) => fixtureSession(dir, {cwd: place, reference, id, states: reference ? [{label: null, profile: 'planner'}] : []});
  // four files in the folder's order: A holds r1, B holds no entry, C and D both hold r2 (D is later, so r2 resolves to D)
  const A = mk('a-1', 'r1'), B = mk('b-2', null), C = mk('c-3', 'r2'), D = mk('d-4', 'r2');
  const env = {...process.env, PI_CODING_AGENT_SESSION_DIR: root}, empty = join(TMP, 'g40-nopath'); mkdirSync(empty, {recursive: true});
  const ask = e => AD.withPaseoCache(() => ['r1', 'r2', 'r3'].map(r => AD.findSessionFile(r, place, e)));
  const withSearch = ask(env), without = ask({...env, PATH: empty});
  expect(p, withSearch[0] === A && withSearch[1] === D && withSearch[2] === null, `with the search: ${JSON.stringify(withSearch)}`);
  expect(p, JSON.stringify(withSearch) === JSON.stringify(without), `without the search (PATH empty): ${JSON.stringify(without)}`);
  // a place with no entry anywhere: grep exits 1 and the index is empty
  const none = join(TMP, 'g40-none'); fixtureSession(join(none, '--n--'), {cwd: place, reference: 'x', id: 'n-1', states: []});
  expect(p, AD.withPaseoCache(() => AD.findSessionFile('x', place, {...process.env, PI_CODING_AGENT_SESSION_DIR: none})) === null, 'no file matches: null');
  return p;
});

await group(41, 'a closed session is never asked through paseo logs or send: reply, log, record size and delivery read files or refuse', async () => {
  const p = [], AD = await import('./lib/session-adapter.mjs'), dir = join(TMP, 'g41'), home = join(dir, 'paseo-home');
  mkdirSync(join(home, 'agents', 'ws'), {recursive: true});
  writeFileSync(join(home, 'agents', 'ws', 'closed-1.json'), JSON.stringify({id: 'closed-1', archivedAt: '2026-12-01T00:00:00.000Z'}));
  writeFileSync(join(home, 'agents', 'ws', 'open-1.json'), JSON.stringify({id: 'open-1', archivedAt: null}));
  const stub = stubPaseo(join(dir, 'stub'), {'closed-1': {id: 'closed-1', reply: 'from paseo'}, 'open-1': {id: 'open-1', reply: 'open reply'}});
  const env = {...cleanEnv({PASEO_HOME: home, OSGK_PASEO_CLI: stub.bin})};
  const file = join(dir, 'rec.jsonl'); writeFileSync(file, 'x'.repeat(7));
  expect(p, AD.isClosed('closed-1', env) === true && AD.isClosed('open-1', env) === false && AD.isClosed('none', env) === false, 'isClosed: archived true, open and unknown false');
  expect(p, AD.hostLastReply('closed-1', null, env) === null, 'closed, no file: no reply');
  expect(p, AD.hostLog('closed-1', {full: true}, env) === '', 'closed: empty log');
  expect(p, AD.recordSize('closed-1', file, env) === 7 && AD.recordSize('closed-1', null, env) === null, 'closed: the file size, else null');
  const d = AD.deliver('closed-1', 'packet', env);
  expect(p, d.ok === false && d.detail === 'the session is closed', 'closed: delivery refused');
  expect(p, !stub.calls().some(c => c.includes('closed-1')), `closed: Paseo was called: ${JSON.stringify(stub.calls())}`);
  AD.deliver('closed-1', 'packet', env, {reopen: true});
  expect(p, stub.calls().some(c => c.includes('send') && c.includes('closed-1')), `reopen: the delivery reaches Paseo: ${JSON.stringify(stub.calls())}`);
  expect(p, AD.hostLastReply('open-1', null, env) === 'open reply' && AD.hostLog('open-1', {}, env).trim() === 'open reply', 'open: read through Paseo as before');
  return p;
});

rmSync(TMP, {recursive: true, force: true});
console.log(failures ? `${failures} problem${failures > 1 ? 's' : ''}` : '0 problems');
process.exit(failures ? 1 : 0);
