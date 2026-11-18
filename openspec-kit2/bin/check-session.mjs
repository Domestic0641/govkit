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
export function node(script, args, {env = {}, cwd = TMP, input} = {}) {
  const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k)));
  const r = spawnSync(process.execPath, [join(K, script), ...args], {encoding: 'utf8', cwd, input, env: {...base, ...env}});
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
  expect(p, ag?.name === 'n' && ag.labels['osgk-target'] === 'idea a b' && ag.labels['osgk-profile'] === 'planner' && ag.labels['osgk-mode'] === 'GOVERNED', 'storing by reference does not copy the name and labels to Paseo');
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
    'plan-a': {id: 'plan-a', name: 'idea one · idea.intent · planner', status: 'idle', cwd: place, reply: 'last words', labels: {'osgk-target': 'idea one'}},
    'work-b': {id: 'work-b', name: 'w', status: 'running', cwd: place},
    'plan-c': {id: 'plan-c', name: 'c', status: 'idle', cwd: place, labels: {'osgk-target': 'change two'}},
    'plan-d': {id: 'plan-d', name: 'd', status: 'running', cwd: place, labels: {'osgk-target': 'change two'}},
    'bare-e': {id: 'bare-e', name: 'e', status: 'idle', cwd: place, labels: {'osgk-target': 'idea three'}},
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
  r = run(['read', 'bare-e']);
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
const NOT_YET = new Set(['agents-block']);   // scripts later tasks of this change add; emptied when they exist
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

rmSync(TMP, {recursive: true, force: true});
console.log(failures ? `${failures} problem${failures > 1 ? 's' : ''}` : '0 problems');
process.exit(failures ? 1 : 0);
