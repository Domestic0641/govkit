// Checks for the v2 session, the record of rules held, the entry point, the static block, the install and the test
// environment (design D13). Needs no model, no Paseo daemon and no network: Paseo is a stub (OSGK_PASEO_CLI), Pi's API a
// stand-in, and every file is made in a temporary folder that is removed at the end.
// Usage: node bin/check-session.mjs [<group number>…]   Exit 1 on any problem.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, existsSync, rmSync, chmodSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';

const K = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2).map(Number).filter(Boolean);
const TMP = mkdtempSync(join(tmpdir(), 'osgk-check-session-'));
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
  writeFileSync(bin, `#!/usr/bin/env node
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
export const cleanEnv = (env = {}) => ({...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k))), ...env});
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
  expect(p, cleared.state.label === null && !cleared.name && cleared.state.name === 'idea export-formats · idea.research', 'clear changes the name or stores a label');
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
  expect(p, r.status === 0 && ag?.name === 'change add-export · review.planning' && ag.labels['osgk-action'] === 'review.planning', 'the Paseo copy of the name and labels is not written');
  const bad = stubPaseo(join(TMP, 'g1-label-paseo-bad'), {__fail: 'agent'});
  r = run(['set', 'mode: OPERATE', 'operation: release'], {PASEO_AGENT_ID: 'ses-1', OSGK_PASEO_CLI: bad.bin});
  expect(p, r.status === 0 && /not written/.test(r.out), 'a failed Paseo copy fails the write or is not reported');
  r = run(['frob']);
  expect(p, r.status === 2, 'an unknown verb does not exit 2');
  const {sessionName} = await import(pathToFileURL(join(K, 'bin/lib/label.mjs')).href);
  expect(p, sessionName({mode: 'GOVERNED', target: 'idea a', action: 'idea.intent'}, 'planner') === 'idea a · idea.intent · planner' && sessionName({mode: 'OPERATE', operation: 'o'}) === 'OPERATE · o', 'the name is not built as F says');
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
  const ctx = {sessionManager: {getSessionId: () => 'pi-id'}};
  expect(p, ['session_start', 'before_agent_start', 'tool_result', 'session_shutdown'].every(e => handlers[e]), 'an event handler is missing');
  await handlers.session_start({}, ctx);
  const dir = A.requestDir('agent-x', env);
  expect(p, VERSION === 'osgk-session-store/2', `the extension's version is not osgk-session-store/2: ${VERSION}`);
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
  expect(p, !/registerTool|registerCommand|sendMessage|exec\(/.test(src), 'the extension registers or sends something');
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
  const p = [], sessDir = join(TMP, 'g3-sessions'), place = '/work/proj';
  const gov = (target, profile = 'planner') => [{label: {mode: 'GOVERNED', target, action: 'idea.intent'}, profile, startedBy: 'boss'}];
  fixtureSession(join(sessDir, '--work-proj--'), {cwd: place, reference: 'plan-a', id: 's-a', states: gov('idea one')});
  fixtureSession(join(sessDir, '--work-proj--'), {cwd: place, reference: 'work-b', id: 's-b', states: gov('idea one', 'worker')});
  fixtureSession(join(sessDir, '--work-proj--'), {cwd: place, reference: 'plan-c', id: 's-c', states: gov('change two')});
  fixtureSession(join(sessDir, '--work-proj--'), {cwd: place, reference: 'plan-d', id: 's-d', states: gov('change two')});
  fixtureSession(join(sessDir, '--elsewhere--'), {cwd: '/elsewhere', reference: 'plan-a', id: 's-x', states: gov('idea wrong')});
  const agents = {
    'plan-a': {id: 'plan-a', name: 'idea one · idea.intent · planner', status: 'idle', cwd: place, reply: 'last words', labels: {'osgk-target': 'idea-one'}},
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
  expect(p, a?.state === 'idle' && a.label?.target === 'idea one' && a.profile === 'planner' && a.name === 'idea one · idea.intent · planner' && a.place === place && a.startedBy === 'boss' && a.pair === 'pi/m low' && a.lastReply === 'last words' && a.record.includes('s-a'),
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
  for (const op of ['start', 'branch', 'send', 'return', 'wait', 'close']) {
    r = node('bin/session.mjs', [op], {env});
    expect(p, r.status === 1 && r.err.startsWith(`not-built (stop): osgk session ${op} is not built yet.`), `${op} is not refused as not built`);
  }
  r = node('bin/session.mjs', ['find'], {env});
  expect(p, r.status === 1 && /^not-built \(stop\): osgk session find with no target/.test(r.err), 'find with no target is not refused as not built');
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
  r = osgk(['idea.intent']);
  expect(p, r.status === 1 && r.err.trim() === 'not-built (stop): osgk idea.intent is not built yet.', `an action id: ${r.status} ${r.err.trim()}`);
  r = osgk(['admission']);
  expect(p, r.status === 1 && r.err.trim() === 'not-built (stop): osgk admission is not built yet.', `an F command not built: ${r.status} ${r.err.trim()}`);
  r = osgk(['nonsense']);
  expect(p, r.status === 2 && r.err.startsWith('unknown-command (retry-safe)') && r.err.includes('usage: osgk'), `an unknown name: ${r.status} ${r.err.split('\n')[0]}`);
  if (!NOT_YET.has('session')) { r = osgk(['session', 'start']); expect(p, r.status === 1 && /^not-built \(stop\)/.test(r.err), `osgk session start is not refused as not built: ${r.err.split('\n')[0]}`); }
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
  expect(p, r.status === 1 && r.err.startsWith('header-from-label (retry-safe)') && r.err.includes('--action'), `--action in a session is not refused: ${r.err.split('\n')[0]}`);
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
  const kinds = new Set(status.map(f => f.startsWith('.openspec-kit2/') ? 'kit' : f));
  expect(p, [...kinds].sort().join() === ['.pi/extensions/osgk-session.js', 'AGENTS.md', 'kit', 'osgk'].sort().join(), `the install wrote other paths: ${[...kinds].join(', ')}`);
  const listed = I.manifest(), copied = status.filter(f => f.startsWith('.openspec-kit2/')).map(f => f.slice(15));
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
  const v1 = join(TMP, 'g8-v1'); mkdirSync(join(v1, '.openspec-kit'), {recursive: true}); spawnSync('git', ['-C', v1, 'init', '-q']);
  r = node('bin/install.mjs', ['--project', v1]);
  expect(p, r.status === 1 && /\.openspec-kit\//.test(r.err) && !existsSync(join(v1, 'osgk')), 'an install over v1 is not refused');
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
  const stub = join(TMP, 'g8-paseo'); writeFileSync(stub, `#!/usr/bin/env node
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
  expect(p, !/^\.openspec-kit\/|^\.agents\/skills\/osgk-|^\.pi\/extensions\/osgk\.ts$/m.test(tree) && /^\.agents\/skills\/openspec-own\/SKILL\.md$/m.test(tree) && /^osgk$/m.test(tree), `v1 is not removed exactly: ${tree.replace(/\n/g, ' ')}`);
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
  expect(p, r.status === 0 && !/FAIL/.test(r.out) && (r.out.match(/^ok /mg) ?? []).length === 13, `check fails on the fresh build: ${r.out}`);
  r = te('check', '--dest', dests[1]);
  expect(p, r.status === 1 && /FAIL a Paseo project exists/.test(r.out), 'check passes with no Paseo project');
  const planted = [
    ['a changed installed file', () => writeFileSync(join(dests[0], '.openspec-kit2/bin/rule.mjs'), '// changed\n', {flag: 'a'}), /FAIL the installed kit equals this kit: bin\/rule\.mjs/],
    ['a dirty work tree', () => writeFileSync(join(dests[0], 'stray.txt'), 'x'), /FAIL the work tree is clean: \?\? stray\.txt/],
    ['a restored v1 path', () => { mkdirSync(join(dests[0], '.pi/extensions'), {recursive: true}); writeFileSync(join(dests[0], '.pi/extensions/osgk.ts'), 'v1'); g(dests[0], 'add', '-A'); g(dests[0], 'commit', '-q', '-m', 'v1 back'); }, /FAIL no path of v1: \.pi\/extensions\/osgk\.ts/],
    ['an empty v1 folder, which Git does not track', () => mkdirSync(join(dests[0], '.agents/skills/osgk-plan'), {recursive: true}), /FAIL no path of v1: \.agents\/skills\/osgk-plan\//],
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
  const scan = ['osgk.mjs', 'session-label.mjs', 'session.mjs', 'given.mjs', 'follow-up.mjs', 'agents-block.mjs'].map(f => `bin/${f}`)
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

rmSync(TMP, {recursive: true, force: true});
console.log(failures ? `${failures} problem${failures > 1 ? 's' : ''}` : '0 problems');
process.exit(failures ? 1 : 0);
