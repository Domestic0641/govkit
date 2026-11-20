#!/usr/bin/env node
// A stand-in for `paseo` for the driver's rehearsal (live-check.md, section 4, rung 2), from C3a's. No model. It keeps its
// agents in $STUB_STATE and writes a Pi-shaped session file for each under PI_CODING_AGENT_SESSION_DIR. Each turn runs the
// canned agent turn that the module $STUB_TURNS gives for the owner message (real shell commands in the agent's folder, with
// PASEO_AGENT_ID and PI_SESSION_FILE set as Paseo and Pi set them), records each as a tool call and its result, and applies the session's requests as K's
// extension does (an osgk.session entry after the call, before its result). STUB_HANG_AT=<n> makes the n-th `send` hang.
// It answers: run, wait, send, logs, ls, inspect, agent update, stop, archive, project ls, workspace ls.
import {readFileSync, writeFileSync, existsSync, mkdirSync, appendFileSync, readdirSync, rmSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
const K = process.env.M2_K ?? (console.error('M2_K is not set: give the path of the kit\'s openspec-kit2 folder'), process.exit(2));
const A = await import(pathToFileURL(join(K, 'bin/lib/session-adapter.mjs')).href);
const STATE = process.env.STUB_STATE ?? process.env.STUB_STATE_FOR_SHIM, a = process.argv.slice(2), opt = k => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : undefined; };
const db = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : {agents: {}, sends: 0, n: 0};
const save = () => writeFileSync(STATE, JSON.stringify(db, null, 2));
const out = x => { console.log(typeof x === 'string' ? x : JSON.stringify(x, null, 2)); process.exit(0); };
appendFileSync(STATE + '.calls', JSON.stringify(a) + '\n');
let eid = 0;
const add = (ag, e) => { const id = `${ag.id.slice(-4)}${Date.now().toString(36)}${(eid++).toString(36)}`; appendFileSync(ag.file, JSON.stringify({...e, id, parentId: ag.last ?? null, timestamp: new Date().toISOString()}) + '\n'); ag.last = id; };
const msg = (role, content, extra = {}) => ({type: 'message', message: {role, content, ...extra}});
function applyRequests(ag) {
  const dir = A.requestDir(ag.id);
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir).filter(f => /^\d+\.json$/.test(f)).sort((x, y) => parseInt(x) - parseInt(y))) {
    const r = JSON.parse(readFileSync(join(dir, f), 'utf8'));
    add(ag, {type: 'custom', customType: A.ENTRY_TYPE, data: r.state}); if (r.name) { add(ag, {type: 'session_info', name: r.name}); ag.name = r.name; }
    rmSync(join(dir, f));
  }
}
// What the kit's Pi extension does for mode harness (design D6): a `rules-<n>.json` request becomes one `osgk.rules` message, after the tool result.
function sendRules(ag) {
  const dir = A.requestDir(ag.id);
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir).filter(f => /^rules-\d+\.json$/.test(f)).sort()) {
    const r = JSON.parse(readFileSync(join(dir, f), 'utf8'));
    add(ag, {type: 'custom_message', customType: 'osgk.rules', content: r.text, display: false}); rmSync(join(dir, f));
  }
}
const turns = process.env.STUB_TURNS ? (await import(pathToFileURL(process.env.STUB_TURNS).href)).default : function* () { yield {text: 'ready'}; };
function turn(ag, text) {
  add(ag, msg('user', [{type: 'text', text}]));
  // as Pi's shell has them; `paseo` on the PATH is this stand-in, so no command of the agent reaches a real Paseo
  const bin = STATE + '.bin'; mkdirSync(bin, {recursive: true});
  writeFileSync(join(bin, 'paseo'), `#!/bin/sh\nexec "${process.execPath}" "${fileURLToPath(import.meta.url)}" "$@"\n`, {mode: 0o755});
  const usage = {totalTokens: 3000 * ++ag.turns}, env = {...process.env, PASEO_AGENT_ID: ag.id, PI_SESSION_FILE: ag.file, PATH: `${bin}:${process.env.PATH}`, STUB_STATE_FOR_SHIM: STATE};
  for (const k of Object.keys(env)) if ((/^(OSGK_|STUB_)/.test(k) && k !== 'STUB_STATE_FOR_SHIM') || k === 'BASH_ENV') delete env[k];
  let k = 0;
  // the canned turn is a generator: it yields a step and receives the last call's output
  const it = turns(ag.turns, text, {cwd: ag.cwd, id: ag.id}); let last = null;
  for (let n = it.next(); !n.done; n = it.next(last)) {
    const step = n.value;
    if (step.compact) { add(ag, {type: 'compaction', summary: 'stub compaction', firstKeptEntryId: ag.last, tokensBefore: 99999}); continue; }
    if (step.text) { add(ag, msg('assistant', [{type: 'text', text: step.text}], {usage})); continue; }
    const cid = `call-${ag.turns}-${++k}`;
    add(ag, msg('assistant', [{type: 'toolCall', id: cid, name: 'bash', arguments: {command: step.cmd}}], {usage}));
    const r = spawnSync('bash', ['-c', step.cmd], {cwd: ag.cwd, env, encoding: 'utf8', maxBuffer: 1 << 26});
    applyRequests(ag);
    last = (r.stdout ?? '') + (r.stderr ?? '') + (r.status ? `\n\nCommand exited with code ${r.status}` : '');
    add(ag, msg('toolResult', [{type: 'text', text: last}], {toolCallId: cid, toolName: 'bash', isError: !!r.status}));
    sendRules(ag);
  }
  ag.log.push(`> ${text.split('\n')[0]}`, `< turn ${ag.turns}`);
}
const [c1, c2] = a;
if (c1 === 'project' && c2 === 'ls') out([{projectId: 'prj_stub', path: process.env.W3_T}]);
if (c1 === 'workspace' && c2 === 'ls') out([{workspaceId: process.env.W3_WORKSPACE, cwd: process.env.W3_T}]);
if (c1 === 'run') {
  const id = `00000000-0000-4000-8000-${String(++db.n).padStart(12, '0')}`, cwd = opt('--cwd');
  const dir = join(A.sessionsRoot(), `--stub-${db.n}--`); mkdirSync(dir, {recursive: true});
  const ag = db.agents[id] = {id, cwd, file: join(dir, `2026-11-19T00-00-0${db.n}-000Z_pi-${db.n}.jsonl`), name: opt('--title'), labels: {}, status: 'idle', turns: 0, log: [], model: opt('--model'), thinking: opt('--thinking'), archived: false};
  writeFileSync(ag.file, JSON.stringify({type: 'session', version: 3, id: `pi-${db.n}`, timestamp: new Date().toISOString(), cwd}) + '\n');
  const rd = A.requestDir(id); mkdirSync(rd, {recursive: true}); writeFileSync(join(rd, 'ready'), 'osgk-session-store/1\n');
  ag.turns = -1; turn(ag, a.at(-1)); save(); out({agentId: id, status: 'running'});
}
const ag = db.agents[c2] ?? db.agents[a[2]];
if (c1 === 'wait') out('idle');
if (c1 === 'send') {
  db.sends++; save();
  if (String(db.sends) === process.env.STUB_HANG_AT) await new Promise(() => setInterval(() => {}, 1e9));
  turn(ag, readFileSync(opt('--prompt-file'), 'utf8').replace(/\n+$/, '')); save(); out('done');
}
if (c1 === 'logs') out(ag?.log.join('\n') ?? '');
if (c1 === 'inspect') { if (!ag) process.exit(1); out({Id: ag.id, Status: ag.status, Cwd: ag.cwd, Provider: 'pi', Model: ag.model, Thinking: ag.thinking, ParentAgentId: null, Archived: ag.archived}); }
if (c1 === 'ls') {
  const l = opt('--label'); let list = Object.values(db.agents).filter(x => !x.archived || a.includes('--all'));
  if (l) { const [k, ...v] = l.split('='); list = list.filter(x => x.labels[k] === v.join('=')); }
  out(list.map(x => ({id: x.id, name: x.name, status: x.archived ? 'archived' : x.status, cwd: x.cwd, labels: x.labels})));
}
if (c1 === 'agent' && c2 === 'update') {
  const x = db.agents[a[2]];
  for (let i = 3; i < a.length; i++) { if (a[i] === '--name') x.name = a[++i]; else if (a[i] === '--label') { const [k, ...v] = a[++i].split('='); x.labels[k] = v.join('='); } }
  save(); out('updated');
}
if (c1 === 'stop') { if (ag) ag.status = 'idle'; save(); out('stopped'); }
if (c1 === 'archive') { if (!ag) process.exit(1); ag.archived = true; ag.status = 'idle'; save(); out('archived'); }
console.error(`stub: unknown call ${a.join(' ')}`); process.exit(2);
