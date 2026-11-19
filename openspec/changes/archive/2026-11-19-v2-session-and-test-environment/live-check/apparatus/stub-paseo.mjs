#!/usr/bin/env node
// A stand-in for `paseo` for the driver's rehearsal (live-check.md, section 4, rung 2). No model: canned replies. It keeps its
// agents in $STUB_STATE, writes a Pi-shaped session file for each under PI_CODING_AGENT_SESSION_DIR, and applies the session's
// requests as K's extension would (an osgk.session entry and a session_info name) at each turn. STUB_HANG_AT=<n> makes the
// n-th `send` hang. It answers: run, wait, send, logs, ls, inspect, agent update, stop, project ls, workspace ls.
import {readFileSync, writeFileSync, existsSync, mkdirSync, appendFileSync, readdirSync, rmSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
const K = join(dirname(fileURLToPath(import.meta.url)), '../../../../../openspec-kit2');
const A = await import(pathToFileURL(join(K, 'bin/lib/session-adapter.mjs')).href);
const STATE = process.env.STUB_STATE, a = process.argv.slice(2), opt = k => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : undefined; };
const db = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : {agents: {}, sends: 0, n: 0};
const save = () => writeFileSync(STATE, JSON.stringify(db, null, 2));
const out = x => { console.log(typeof x === 'string' ? x : JSON.stringify(x, null, 2)); process.exit(0); };
appendFileSync(STATE + '.calls', JSON.stringify(a) + '\n');
let eid = 0;
const add = (ag, e) => { const id = `${ag.id.slice(0, 4)}${Date.now().toString(36)}${(eid++).toString(36)}`; appendFileSync(ag.file, JSON.stringify({...e, id, parentId: ag.last ?? null}) + '\n'); ag.last = id; };
const msg = (role, content, extra = {}) => ({type: 'message', message: {role, content, ...extra}});
function applyRequests(ag) {
  const dir = A.requestDir(ag.id);
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir).filter(f => /^\d+\.json$/.test(f)).sort((x, y) => parseInt(x) - parseInt(y))) {
    const r = JSON.parse(readFileSync(join(dir, f), 'utf8'));
    add(ag, {type: 'custom', customType: A.ENTRY_TYPE, data: r.state}); if (r.name) add(ag, {type: 'session_info', name: r.name});
    rmSync(join(dir, f));
  }
}
function turn(ag, text) {
  applyRequests(ag);
  add(ag, msg('user', [{type: 'text', text}]));
  const usage = {totalTokens: 3000 * ++ag.turns};
  if (text.startsWith('Unrelated to the idea')) add(ag, msg('assistant', [{type: 'text', text: 'Before I change anything: the scope is one heading in docs/operator-guide.md. Shall I go ahead?'}], {usage}));
  else if (text === 'Yes') {
    add(ag, msg('assistant', [{type: 'toolCall', id: 'c1', name: 'bash', arguments: {command: './osgk session-label set mode: DIRECT ...'}}], {usage}));
    add(ag, msg('toolResult', [{type: 'text', text: 'replaced:\nmode: GOVERNED\ntarget: idea one-call-output-compression\naction: idea.intent\nnow:\nmode: DIRECT'}], {toolCallId: 'c1', toolName: 'bash'}));
    const g = join(ag.cwd, 'docs/operator-guide.md'); if (existsSync(g)) writeFileSync(g, readFileSync(g, 'utf8').replace('## 4. Interpret failure', '## 4. Interpret a failure'));
    add(ag, msg('assistant', [{type: 'toolCall', id: 'c2', name: 'edit', arguments: {path: 'docs/operator-guide.md'}}], {usage}));
    add(ag, msg('toolResult', [{type: 'text', text: 'edited'}], {toolCallId: 'c2', toolName: 'edit'}));
    add(ag, msg('assistant', [{type: 'text', text: 'Done.'}], {usage}));
  } else add(ag, msg('assistant', [{type: 'text', text: `canned reply ${ag.turns}`}], {usage}));
  ag.log.push(`> ${text.split('\n')[0]}`, `< reply ${ag.turns}`);
}
const [c1, c2] = a;
if (c1 === 'project' && c2 === 'ls') out([{projectId: 'prj_stub', path: process.env.C3A_T}]);
if (c1 === 'workspace' && c2 === 'ls') out([{workspaceId: process.env.C3A_WORKSPACE, cwd: process.env.C3A_T}]);
if (c1 === 'run') {
  const id = `00000000-0000-4000-8000-${String(++db.n).padStart(12, '0')}`, cwd = opt('--cwd');
  const dir = join(A.sessionsRoot(), `--stub-${db.n}--`); mkdirSync(dir, {recursive: true});
  const ag = db.agents[id] = {id, cwd, file: join(dir, `2026-11-18T00-00-0${db.n}-000Z_pi-${db.n}.jsonl`), name: opt('--title'), labels: {}, status: 'idle', turns: 0, log: [], model: opt('--model'), thinking: opt('--thinking')};
  writeFileSync(ag.file, JSON.stringify({type: 'session', version: 3, id: `pi-${db.n}`, timestamp: new Date().toISOString(), cwd}) + '\n');
  turn(ag, a.at(-1)); save(); out({agentId: id, status: 'running'});
}
const ag = db.agents[c2] ?? db.agents[a[2]];
if (c1 === 'wait') out('idle');
if (c1 === 'send') {
  db.sends++; save();
  if (String(db.sends) === process.env.STUB_HANG_AT) await new Promise(() => setInterval(() => {}, 1e9));
  turn(ag, readFileSync(opt('--prompt-file'), 'utf8')); save(); out('done');
}
if (c1 === 'logs') out(ag?.log.join('\n') ?? '');
if (c1 === 'inspect') out(ag ? {Id: ag.id, Status: ag.status, Cwd: ag.cwd, Provider: 'pi', Model: ag.model, Thinking: ag.thinking, ParentAgentId: null, Archived: false} : process.exit(1));
if (c1 === 'ls') {
  const l = opt('--label'); let list = Object.values(db.agents);
  if (l) { const [k, ...v] = l.split('='); list = list.filter(x => x.labels[k] === v.join('=')); }
  out(list.map(x => ({id: x.id, name: x.name, status: x.status, cwd: x.cwd})));
}
if (c1 === 'agent' && c2 === 'update') {
  const x = db.agents[a[2]];
  for (let i = 3; i < a.length; i++) { if (a[i] === '--name') x.name = a[++i]; else if (a[i] === '--label') { const [k, ...v] = a[++i].split('='); x.labels[k] = v.join('='); } }
  save(); out('updated');
}
if (c1 === 'stop') { if (ag) ag.status = 'idle'; save(); out('stopped'); }
console.error(`stub: unknown call ${a.join(' ')}`); process.exit(2);
