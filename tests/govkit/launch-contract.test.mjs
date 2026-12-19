// One contract for every adapter of the launcher (launch.mjs): each operation is either done or declared missing with a reason, and none throws; and the
// request the Paseo adapter sends to the local service is pinned. A fake `paseo` and a stub of the service (a child process: the launcher's call is
// synchronous, so the stub cannot share this process's event loop) are used; no real session starts.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, writeFileSync, readFileSync, chmodSync, existsSync, rmSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawn} from 'node:child_process';
import {startWorker, createAgentRequest, serviceAddress, operationsOf, OPERATIONS, ownSession, workerState, lastWords, usageOf, renameSession, ensureWorkspace, closeSession, stopSession, setWakeup, removeWakeup, notifySession, startTerminal, terminalState, stopTerminal, waitWorker, shellQuote, shellInvocation} from '../../govkit/bin/lib/launch.mjs';

const made = [];
after(() => { for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = () => { const d = mkdtempSync(join(tmpdir(), 'kit-contract-')); made.push(d); return d; };

const FAKE = `#!${process.execPath}
const fs = require('fs'), path = require('path'), dir = __dirname, argv = process.argv.slice(2);
fs.appendFileSync(path.join(dir, 'calls.jsonl'), JSON.stringify(argv) + '\\n');
const answers = JSON.parse(fs.readFileSync(path.join(dir, 'answers.json'), 'utf8'));
for (let n = argv.length; n > 0; n--) {
  const a = answers[argv.slice(0, n).join(' ')];
  if (!a) continue;
  if (a.out !== undefined) process.stdout.write(typeof a.out === 'string' ? a.out : JSON.stringify(a.out));
  if (a.err) process.stderr.write(a.err);
  process.exit(a.code ?? 0);
}
process.stderr.write('fake paseo: no answer for ' + argv.join(' ') + '\\n'); process.exit(2);
`;
const ANSWERS = {run: {out: {id: 'plain1'}}, 'agent detach': {out: {}}, archive: {out: {}}, stop: {out: {}}, inspect: {out: {Status: 'idle', Model: 'm', LastUsage: {InputTokens: 1, OutputTokens: 2, CachedTokens: 3}}}, logs: {out: 'words\n'},
  'agent update': {out: {}}, 'project ls': {out: [{projectId: 'p1', path: '/r'}]}, 'workspace ls': {out: [{workspaceId: 'w1', name: 't', cwd: '/r'}]}, 'heartbeat create': {out: {id: 'hb1'}}, 'schedule delete': {out: {}}, send: {out: {}},
  'terminal create': {out: {id: 't1', name: 'loop', cwd: '/r/wt', workspaceId: 'w1'}}, 'terminal ls': {out: [{id: 't1', name: 'loop', cwd: '/r/wt', workspaceId: 'w1'}]}, 'terminal send-keys': {out: {}}, 'terminal kill': {out: {terminalId: 't1', success: true}},
  wait: {out: {agentId: 'a', status: 'idle', message: 'Agent is idle.'}}};
function fakePaseo(over = {}) {
  const dir = tmp(), cli = join(dir, 'paseo');
  writeFileSync(cli, FAKE); chmodSync(cli, 0o755);
  writeFileSync(join(dir, 'answers.json'), JSON.stringify({...ANSWERS, ...over}));
  return {l: {kind: 'paseo', cli}, calls: () => existsSync(join(dir, 'calls.jsonl')) ? readFileSync(join(dir, 'calls.jsonl'), 'utf8').trim().split('\n').map(x => JSON.parse(x)) : []};
}

// The stub of the service: answers every POST with what `answer.json` says ({status, text}) and logs {url, headers, body} to requests.jsonl.
const SERVER = `const http = require('http'), fs = require('fs'), path = require('path'), dir = process.argv[1];
http.createServer((req, res) => { let b = ''; req.on('data', c => b += c); req.on('end', () => {
  fs.appendFileSync(path.join(dir, 'requests.jsonl'), JSON.stringify({method: req.method, url: req.url, headers: req.headers, body: b}) + '\\n');
  const a = JSON.parse(fs.readFileSync(path.join(dir, 'answer.json'), 'utf8'));
  res.writeHead(a.status ?? 200, {'content-type': a.type ?? 'application/json'}); res.end(a.text ?? '');
}); }).listen(0, '127.0.0.1', function () { console.log(this.address().port); });`;
async function service(answer) {
  const dir = tmp(), home = join(dir, 'home');
  mkdirSync(home);
  const set = a => writeFileSync(join(dir, 'answer.json'), JSON.stringify(a));
  set(answer);
  const child = spawn(process.execPath, ['-e', SERVER, dir], {stdio: ['ignore', 'pipe', 'inherit']});
  after(() => child.kill());
  const port = await new Promise(ok => child.stdout.once('data', d => ok(Number(String(d).trim()))));
  writeFileSync(join(home, 'config.json'), JSON.stringify({daemon: {listen: `127.0.0.1:${port}`}}));
  return {env: {PASEO_HOME: home}, port, stop: () => new Promise(ok => { child.once('exit', ok); child.kill(); }), set, home, requests: () => existsSync(join(dir, 'requests.jsonl')) ? readFileSync(join(dir, 'requests.jsonl'), 'utf8').trim().split('\n').map(x => JSON.parse(x)) : []};
}
const OK = {result: {structuredContent: {agentId: 'notified1', cwd: '/r/wt', workspaceId: 'w1'}, content: []}, jsonrpc: '2.0', id: 1};
const okAnswer = (over = {}) => ({text: JSON.stringify(OK), ...over});
const OPTS = {workspace: 'w1', cwd: '/r/wt', title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {'govkit-hand': 'h1'}, prompt: 'do it', logFile: null};

// ---- the contract: every operation of every adapter is done, or declared missing with a reason, and none throws
test('every adapter answers every operation: done when declared, otherwise missing with a reason, and none throws', async () => {
  const svc = await service(okAnswer());
  const quiet = tmp(), log = join(quiet, 'w.log');
  const paseo = fakePaseo().l, cli = {kind: 'cli', cli: '/bin/true'};
  const adapters = {paseo, cli};
  const calls = (l, env) => ({
    start: () => ({done: !!startWorker(l, {...OPTS, cwd: l.kind === 'cli' ? quiet : OPTS.cwd, logFile: log}).ref}),
    startNotify: () => { const r = startWorker(l, {...OPTS, cwd: l.kind === 'cli' ? quiet : OPTS.cwd, logFile: log, notify: 'planner', env}); return r.notice === true ? {done: true} : {done: false, why: r.noticeWhy}; },
    state: () => ({done: !!workerState(l, l.kind === 'cli' ? 'pid:1' : 'a').state}),
    lastWords: () => ({done: typeof lastWords(l, 'a', {logFile: log}) === 'string'}),
    usage: () => ({done: usageOf(l, 'a') !== null}),
    name: () => { const r = renameSession(l, 'a', 'planning · p'); return {done: r.ok === true, why: r.why}; },
    workspace: () => { const r = ensureWorkspace(l, {repo: '/r', path: '/r', title: 't'}); return {done: r.id !== null, why: r.why}; },
    close: () => { const r = closeSession(l, 'a'); return {done: r.ok === true, why: r.why}; },
    stop: () => { const r = stopSession(l, 'a'); return {done: r.ok === true, why: r.why}; },
    wakeup: () => { const r = setWakeup(l, {session: 's', first: new Date(Date.now() + 3_600_000), within: 0, prompt: 'p', name: 'n'}); const g = r.ok ? removeWakeup(l, r.ids) : r; return {done: r.ok === true && g.ok === true, why: r.why ?? g.why}; },
    notify: () => { const r = notifySession(l, 's', 'm', env); return {done: r.ok === true, why: r.why}; },
    ownSession: () => ({done: ownSession(l, {PASEO_AGENT_ID: 'me'}) !== null}),
    terminal: () => { const r = startTerminal(l, {workspace: 'w1', cwd: quiet, name: 'loop', command: 'true', env}); return {done: r.ok === true, why: r.why}; },
    wait: () => { const r = waitWorker(l, 'a', {timeout: 5, env}); return {done: r.ok === true, why: r.why}; },
  });
  for (const [name, l] of Object.entries(adapters)) {
    const ops = operationsOf(l), run = calls(l, svc.env);
    assert.deepEqual(Object.keys(run), OPERATIONS, 'the contract covers every operation');
    for (const op of OPERATIONS) {
      let out;
      assert.doesNotThrow(() => { out = run[op](); }, `${name}.${op} must not throw`);
      if (ops[op] === true) assert.equal(out.done, true, `${name}.${op} is declared and must be done`);
      else {
        assert.equal(out.done, false, `${name}.${op} is declared missing and must not claim to be done`);
        assert.match(ops[op].cannot, /^this host cannot /, `${name}.${op} says why`);
        if (out.why !== undefined) assert.ok(String(out.why).length > 0, `${name}.${op} answers with a reason`);
      }
    }
  }
});

// ---- the request to the service
test('the request to the service is pinned: path, caller, headers and the fields create_agent takes', async () => {
  const svc = await service(okAnswer()), {l, calls} = fakePaseo();
  assert.deepEqual(startWorker(l, {...OPTS, child: true, notify: 'planner', env: svc.env}), {ref: 'notified1', kind: 'paseo', notice: true});
  const [req] = svc.requests();
  assert.equal(svc.requests().length, 1);
  assert.equal(req.method, 'POST');
  assert.equal(req.url, '/mcp/agents?callerAgentId=planner');
  assert.equal(req.headers['content-type'], 'application/json');
  assert.equal(req.headers.accept, 'application/json, text/event-stream');
  assert.deepEqual(JSON.parse(req.body), {jsonrpc: '2.0', id: 1, method: 'tools/call', params: {name: 'create_agent', arguments: {
    title: 'T', provider: 'pi/a/m', initialPrompt: 'do it', labels: {'govkit-hand': 'h1'}, settings: {thinkingOptionId: 'low'}, notifyOnFinish: true, workspaceId: 'w1'}}});
  assert.deepEqual(calls(), [], 'no paseo command ran: not started twice, and not detached, which would cost the notice');
  assert.deepEqual(JSON.parse(req.body), createAgentRequest({workspace: 'w1', title: 'T', provider: 'pi', model: 'a/m', thinking: 'low', labels: {'govkit-hand': 'h1'}, prompt: 'do it'}));
  assert.ok(!('background' in createAgentRequest(OPTS).params.arguments), 'no background mark: the worker shows under its planner');
  assert.equal(createAgentRequest({...OPTS, title: 'x'.repeat(80)}).params.arguments.title.length, 60);
  assert.ok(!('workspaceId' in createAgentRequest({...OPTS, workspace: null}).params.arguments), 'no workspace: the caller\'s own');
});

const MODE_CASES = [
  {provider: 'claude', worker: true, mode: 'bypassPermissions'},
  {provider: 'claude', worker: false, mode: null},
  {provider: 'codex', worker: true, mode: null},
  {provider: 'claude-bridge', worker: true, mode: null},
  {provider: 'pi', worker: true, mode: null},
];

test('notice requests set bypass mode only for Claude workers', () => {
  const home = tmp();
  writeFileSync(join(home, 'config.json'), JSON.stringify({daemon: {listen: '127.0.0.1:1'}}));
  for (const {provider, worker, mode} of MODE_CASES) {
    const {l} = fakePaseo();
    let body;
    l.callService = (_node, args) => { body = JSON.parse(args.at(-1)); return {stdout: JSON.stringify({status: 200, text: JSON.stringify(OK)})}; };
    assert.equal(startWorker(l, {...OPTS, provider, worker, notify: 'planner', env: {PASEO_HOME: home}}).ref, 'notified1');
    const settings = body.params.arguments.settings;
    assert.equal(settings.modeId ?? null, mode, `${provider}, worker=${worker}`);
    if (!mode) assert.ok(!Object.hasOwn(settings, 'modeId'));
  }
});

for (const fallback of [false, true]) test(`${fallback ? 'notice refusal fallback' : 'direct start'} sets bypass mode only for Claude workers`, () => {
  const home = tmp();
  writeFileSync(join(home, 'config.json'), JSON.stringify({daemon: {listen: '127.0.0.1:1'}}));
  for (const {provider, worker, mode} of MODE_CASES) {
    const {l, calls} = fakePaseo();
    if (fallback) l.callService = () => ({stdout: JSON.stringify({status: 403, text: 'forbidden'})});
    const result = startWorker(l, {...OPTS, provider, worker, ...(fallback ? {notify: 'planner', env: {PASEO_HOME: home}} : {})});
    assert.equal(result.ref, 'plain1');
    if (fallback) assert.equal(result.notice, false);
    const args = calls().find(c => c[0] === 'run');
    const i = args.indexOf('--mode');
    if (mode) assert.deepEqual(args.slice(i, i + 2), ['--mode', mode], `${provider}, worker=${worker}`);
    else assert.equal(i, -1, `${provider}, worker=${worker}`);
  }
});

test('a start with the notice passes the service call the sanitized environment, not the caller\'s workspace, session or pi settings', () => {
  const {l} = fakePaseo();
  let seen = null;
  l.callService = (_node, _args, opts) => { seen = opts?.env; return {stdout: JSON.stringify({status: 200, text: JSON.stringify(OK)})}; };
  const home = tmp();
  writeFileSync(join(home, 'config.json'), JSON.stringify({daemon: {listen: '127.0.0.1:1'}}));
  const env = {PASEO_HOME: home, PASEO_AGENT_ID: 'caller', PASEO_WORKSPACE_ID: 'caller-ws', PI_MODEL: 'a/m', PI_REASONING_LEVEL: 'high', GOVKIT_TEST_KEEP: 'kept'};
  assert.equal(startWorker(l, {...OPTS, notify: 'planner', env}).ref, 'notified1');
  assert.deepEqual(seen, {PASEO_HOME: env.PASEO_HOME, GOVKIT_TEST_KEEP: 'kept'});
});

test('the address is read from where Paseo keeps it, and an answer sent as an event stream is read', async () => {
  const svc = await service(okAnswer({type: 'text/event-stream', text: `event: message\ndata: ${JSON.stringify(OK)}\n\n`}));
  assert.deepEqual(serviceAddress(svc.env), {ok: true, url: `http://127.0.0.1:${JSON.parse(readFileSync(join(svc.home, 'config.json'), 'utf8')).daemon.listen.split(':')[1]}/mcp/agents`});
  assert.equal(startWorker(fakePaseo().l, {...OPTS, notify: 'planner', env: svc.env}).ref, 'notified1');
  assert.equal(serviceAddress({PASEO_HOME: tmp()}).ok, false);
  assert.equal(serviceAddress({}).ok, false, 'a bare environment names no Paseo folder, so no service is called');
  assert.deepEqual(serviceAddress({HOME: svc.home.replace(/\/home$/, '')}).ok, false, 'HOME names a folder whose .paseo does not exist');
});

test('a worker started without the notice is detached as today; a refused notice falls back to the plain start and says why, once', async () => {
  const a = fakePaseo(), plain = startWorker(a.l, {...OPTS, child: true});
  assert.deepEqual(plain, {ref: 'plain1', kind: 'paseo'});
  assert.deepEqual(a.calls().map(c => c[0] + ' ' + (c[1] ?? '')).filter(x => /detach/.test(x)), ['agent detach']);
  for (const [name, answer, why] of [
    ['an HTTP refusal', {status: 403, text: 'forbidden'}, /refused the call \(HTTP 403: forbidden\)/],
    ['a tool error', okAnswer({text: JSON.stringify({jsonrpc: '2.0', id: 1, result: {isError: true, content: [{type: 'text', text: 'caller ceiling'}]}})}), /refused the call \(caller ceiling\)/],
    ['a protocol error', okAnswer({text: JSON.stringify({jsonrpc: '2.0', id: 1, error: {code: -32602, message: 'bad title'}})}), /refused the call \(bad title\)/]]) {
    const svc = await service(answer), b = fakePaseo(), r = startWorker(b.l, {...OPTS, child: true, notify: 'planner', env: svc.env});
    assert.equal(r.notice, false, name); assert.match(r.noticeWhy, why, name); assert.equal(r.ref, 'plain1', name);
    assert.equal(b.calls().filter(c => c[0] === 'run').length, 1, `${name}: the plain start ran once`);
    assert.equal(svc.requests().length, 1, `${name}: the service was asked once`);
    assert.ok(b.calls().some(c => c[0] === 'agent' && c[1] === 'detach'), `${name}: the plain worker is detached as today`);
  }
  const none = startWorker(fakePaseo().l, {...OPTS, notify: 'planner', env: {PASEO_HOME: tmp()}});
  assert.equal(none.notice, false); assert.match(none.noticeWhy, /Paseo's settings cannot be read/);
});

test('a service that cannot be reached falls back; a call that may have made a session is uncertain and nothing is started twice', async () => {
  const svc = await service(okAnswer());
  await svc.stop();   // the port is now free and nothing listens on it
  const a = fakePaseo(), r = startWorker(a.l, {...OPTS, notify: 'planner', env: svc.env});
  assert.equal(r.notice, false); assert.match(r.noticeWhy, /cannot be reached \(ECONNREFUSED\)/);
  for (const answer of [okAnswer({text: JSON.stringify({jsonrpc: '2.0', id: 1, result: {structuredContent: {}}})}), okAnswer({text: 'not json'}), {status: 502, text: 'bad gateway'}]) {
    const s = await service(answer), b = fakePaseo();
    assert.throws(() => startWorker(b.l, {...OPTS, notify: 'planner', env: s.env}), e => e.uncertain === true);
    assert.deepEqual(b.calls(), [], 'the plain start did not run after a call that may have made a session');
  }
});

test('a service call that fails before it is sent, with no error code of its own, falls back to the plain start instead of uncertain', () => {
  // A refused port (`bad port`) is refused by fetch itself, before anything reaches the service, and it carries no error code: nothing can
  // have been made, so the start is not uncertain and the plain start runs once.
  const home = tmp();
  writeFileSync(join(home, 'config.json'), JSON.stringify({daemon: {listen: '127.0.0.1:1'}}));
  const a = fakePaseo(), r = startWorker(a.l, {...OPTS, notify: 'planner', env: {PASEO_HOME: home}});
  assert.equal(r.notice, false, 'the notice is not given');
  assert.match(r.noticeWhy, /cannot be reached \((bad port|Invalid URL)\)/, 'the reason is said plainly');
  assert.equal(r.ref, 'plain1', 'the plain start made the session');
  assert.equal(a.calls().filter(c => c[0] === 'run').length, 1, 'the plain start ran once');
});

test('a coded failure that may have arrived after the call was sent stays uncertain, so nothing is started twice', () => {
  // A response-parser failure comes from the answer, so the service received the POST: Node reports "Invalid header value char" with an error
  // code of its own. Nothing in it shows the call was never made, and a plain start after it would be a second worker for one task.
  const home = tmp();
  writeFileSync(join(home, 'config.json'), JSON.stringify({daemon: {listen: '127.0.0.1:1'}}));
  for (const got of [
    {error: 'fetch failed', code: 'HPE_INVALID_HEADER_TOKEN', cause: 'Invalid header value char'},
    {error: 'Invalid header value char', code: 'UND_ERR_INVALID_HEADER', cause: ''},
    {error: 'fetch failed', code: 'ERR_INVALID_CHAR', cause: 'Invalid character in header content ["x-notice"]'}]) {
    const a = fakePaseo(), l = {...a.l, callService: () => ({stdout: JSON.stringify(got)})};
    assert.throws(() => startWorker(l, {...OPTS, notify: 'planner', env: {PASEO_HOME: home}}),
      e => e.uncertain === true, `${got.code}: an answer that cannot be read is uncertain, not unsent`);
    assert.deepEqual(a.calls(), [], `${got.code}: no plain start follows a call the service may have received`);
  }
});

test('a session the service made in another folder is archived and refused, as the plain start does', async () => {
  const svc = await service(okAnswer({text: JSON.stringify({...OK, result: {structuredContent: {agentId: 'wrong1', cwd: '/elsewhere'}}})})), {l, calls} = fakePaseo();
  assert.throws(() => startWorker(l, {...OPTS, notify: 'planner', env: svc.env}), /not in \/r\/wt; it was stopped and archived/);
  assert.deepEqual(calls()[0], ['archive', 'wrong1', '--force', '--json']);
});

test('plain pi started with a notice to give says it has none and starts as before', () => {
  const dir = tmp(), r = startWorker({kind: 'cli', cli: '/bin/true'}, {...OPTS, cwd: dir, logFile: join(dir, 'w.log'), notify: 'planner'});
  assert.equal(r.kind, 'cli'); assert.equal(r.notice, false); assert.match(r.noticeWhy, /^this host cannot tell a session/);
});

// ---- terminals and the queued notice
test('a terminal is created in the workspace and started with one short quoted line, then Enter', () => {
  const {l, calls} = fakePaseo();
  const command = shellInvocation(['node', 'govkit/bin/govkit.mjs', 'loop', 'run', 'my plan', "it's"]);
  assert.deepEqual(startTerminal(l, {workspace: 'w1', cwd: '/r/wt', name: 'loop · p', command}), {ok: true, id: 't1', cwd: '/r/wt'});
  assert.deepEqual(calls(), [
    ['terminal', 'create', '--workspace', 'w1', '--cwd', '/r/wt', '--name', 'loop · p', '--json'],
    ['terminal', 'send-keys', 't1', '--literal', command],
    ['terminal', 'send-keys', 't1', 'Enter'],
  ]);
  assert.equal(command, `'node' 'govkit/bin/govkit.mjs' 'loop' 'run' 'my plan' 'it'\\''s'`);
  assert.equal(shellQuote('a b'), "'a b'");
  assert.deepEqual(startTerminal({kind: 'cli', cli: '/bin/true'}, {cwd: '/r', name: 'n', command: 'true'}), {ok: false, cannot: true, why: 'this host cannot open a terminal'});
});

test('a terminal create that may have made one is uncertain; a terminal made but not typed into says so and keeps its id', () => {
  const timedOut = fakePaseo({'terminal create': {out: {id: ''}, code: 0}});
  assert.deepEqual(startTerminal(timedOut.l, {workspace: 'w1', cwd: '/r/wt', name: 'n', command: 'true'}), {ok: false, uncertain: true, why: 'paseo terminal create gave no terminal id'});
  assert.equal(timedOut.calls().length, 1, 'nothing is typed into a terminal with no id');
  const refused = fakePaseo({'terminal create': {out: {error: {message: 'no such workspace'}}, code: 1, err: 'Error: no such workspace'}});
  assert.deepEqual(startTerminal(refused.l, {workspace: 'w1', cwd: '/r/wt', name: 'n', command: 'true'}), {ok: false, why: 'no such workspace'});
  const untyped = fakePaseo({'terminal send-keys': {code: 1, err: 'terminal is read only'}});
  const r = startTerminal(untyped.l, {workspace: 'w1', cwd: '/r/wt', name: 'n', command: 'true'});
  assert.equal(r.ok, false); assert.equal(r.id, 't1'); assert.equal(r.created, true); assert.match(r.why, /not typed into it \(terminal is read only\)/);
  assert.deepEqual(startTerminal(fakePaseo().l, {cwd: '/r/wt', command: 'true'}), {ok: false, why: 'a terminal needs a name'});
});

test('a terminal is running while it is listed, gone when it is not, and unknown when the list cannot be read', () => {
  const a = fakePaseo();
  assert.equal(terminalState(a.l, 't1').state, 'running');
  assert.equal(terminalState(a.l, 'loop').state, 'running', 'a terminal can be found by its name');
  assert.equal(terminalState(fakePaseo({'terminal ls': {out: []}}).l, 't1').state, 'gone');
  assert.equal(terminalState(fakePaseo({'terminal ls': {code: 1, err: 'daemon down'}}).l, 't1').state, 'unknown');
  assert.equal(terminalState({kind: 'cli', cli: '/bin/true'}, 't1').state, 'unknown');
});

test('stopping a terminal kills it; one already gone counts as stopped; a refusal says why', () => {
  const a = fakePaseo();
  assert.deepEqual(stopTerminal(a.l, 't1'), {ok: true, did: true});
  assert.deepEqual(a.calls(), [['terminal', 'kill', 't1', '--json']]);
  const gone = fakePaseo({'terminal kill': {code: 1, err: 'Error: No terminal found matching: t1'}});
  assert.deepEqual(stopTerminal(gone.l, 't1'), {ok: true, did: false, state: 'gone'});
  const refused = fakePaseo({'terminal kill': {code: 1, err: 'Error: daemon refused the kill'}});
  assert.deepEqual(stopTerminal(refused.l, 't1'), {ok: false, why: 'Error: daemon refused the kill'});
  assert.deepEqual(stopTerminal({kind: 'cli', cli: '/bin/true'}, 't1'), {ok: false, cannot: true, why: 'this host cannot open a terminal'});
});

test('waiting for a worker reads the JSON status, since idle and timeout both exit 0', () => {
  // One wait call is held to a slice under the 60 second process limit: a 540 second budget is not one call, and an idle answer returns at once.
  const a = fakePaseo({wait: {out: {agentId: 'a', status: 'idle', message: 'Agent is idle.'}}});
  assert.deepEqual(waitWorker(a.l, 'a', {timeout: 540}), {ok: true, state: 'idle', detail: 'Agent is idle.'});
  assert.deepEqual(a.calls(), [['wait', 'a', '--timeout', '55', '--json']]);
  const timed = fakePaseo({wait: {out: {agentId: 'a', status: 'timeout', message: 'Agent wait timed out.'}}});
  assert.deepEqual(waitWorker(timed.l, 'a', {timeout: 5}), {ok: true, state: 'timeout', detail: 'Agent wait timed out.'});
  // A longer budget than one slice is spent in bounded calls: 55 s twice, then the 10 s left.
  const sliced = fakePaseo({wait: {out: {agentId: 'a', status: 'timeout', message: 'Agent wait timed out.'}}});
  assert.deepEqual(waitWorker(sliced.l, 'a', {timeout: 120}), {ok: true, state: 'timeout', detail: 'Agent wait timed out.'});
  assert.deepEqual(sliced.calls(), [['wait', 'a', '--timeout', '55', '--json'], ['wait', 'a', '--timeout', '55', '--json'], ['wait', 'a', '--timeout', '10', '--json']]);
  for (const [answer, state] of [['permission', 'permission'], ['error', 'error'], ['wedged', 'unknown']]) {
    assert.equal(waitWorker(fakePaseo({wait: {out: {agentId: 'a', status: answer}}}).l, 'a').state, state);
  }
  assert.deepEqual(waitWorker(fakePaseo({wait: {out: {}}}).l, 'a'), {ok: false, why: 'paseo wait gave no status'});
  assert.equal(waitWorker(fakePaseo({wait: {code: 1, err: 'Error: agent not found'}}).l, 'a').ok, false);
  assert.deepEqual(waitWorker({kind: 'cli', cli: '/bin/true'}, 'pid:1'), {ok: false, cannot: true, why: 'this host cannot wait for a session to go idle'});
});

test('a notice to a session is queued and does not wait, so an active turn is never interrupted or steered', () => {
  const a = fakePaseo();
  assert.deepEqual(notifySession(a.l, 'planner', 'The loop finished.'), {ok: true});
  assert.deepEqual(a.calls(), [['send', 'planner', '--behavior', 'queue', '--no-wait', 'The loop finished.']]);
});
