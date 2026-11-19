#!/usr/bin/env node
// The driver's rehearsal with no model (live-check.md, section 4, rung 3): the stub `paseo` of check-interface, a scratch
// checkout shaped like T2 and short limits. Run 1: S-1, with a stand-in that ends each turn; it must write every record
// of section 11. Run 2: SETUP-OK with the stub hanging on `inspect`; it must stop at its turn watchdog.
//   node rehearse.mjs [<scratch dir>]
import {spawn, execFileSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, readFileSync, writeFileSync, chmodSync, existsSync, readdirSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url)), K = resolve(HERE, '../../../../../openspec-kit2');
const S = resolve(process.argv[2] ?? mkdtempSync(join(tmpdir(), 'driver-rehearsal-')));
// The stub, taken from check-interface as it is (importing that file would run its checks).
const src = readFileSync(join(K, 'bin/check-interface.mjs'), 'utf8');
const body = src.slice(src.indexOf('export function stubPaseo'), src.indexOf('export const cleanEnv')).replace('export function', 'function');
const MODELS = [{id: 'claude-bridge/claude-sonnet-5-5', thinkingOptionIds: ['low', 'medium']}];
const stubPaseo = new Function('mkdirSync', 'writeFileSync', 'readFileSync', 'existsSync', 'chmodSync', 'join', 'MODELS', `${body}; return stubPaseo;`)(mkdirSync, writeFileSync, readFileSync, existsSync, chmodSync, join, MODELS);
const git = (cwd, ...a) => execFileSync('git', ['-C', cwd, ...a], {encoding: 'utf8'}).trim();

function scratch(n) {
  const root = join(S, `run${n}`), t2 = join(root, 'remote-exec-sessions'), wt = `${t2}-compress-command-output`;
  mkdirSync(t2, {recursive: true}); git(t2, 'init', '-q', '-b', 'main'); git(t2, 'commit', '-q', '--allow-empty', '-m', 'base');
  git(t2, 'checkout', '-q', '-b', 'change/compress-command-output'); git(t2, 'commit', '-q', '--allow-empty', '-m', 'change.propose → change.write: meaning written');
  git(t2, 'checkout', '-q', '--orphan', 'ideas'); git(t2, 'commit', '-q', '--allow-empty', '-m', 'idea.intent → idea.research: pursue now');
  git(t2, 'checkout', '-q', 'main'); git(t2, 'worktree', 'add', '-q', wt, 'change/compress-command-output');
  const stub = stubPaseo(join(root, 'paseo'), {projects: [{projectId: 'prj_1', name: 'remote-exec-sessions', kind: 'git', path: t2}]});
  const sess = join(root, 'sessions', 'x'); mkdirSync(sess, {recursive: true});
  // One session file, as Pi writes it during the run, so that the copy and the tool calls are exercised.
  const file = join(sess, 's.jsonl'), lines = [{type: 'session', cwd: t2}, {type: 'message', timestamp: 't1', message: {role: 'user', content: [{type: 'text', text: 'hello'}]}},
    {type: 'message', timestamp: 't2', message: {role: 'assistant', content: [{type: 'toolCall', name: 'bash', arguments: {command: './osgk session help'}}]}},
    {type: 'message', timestamp: 't3', message: {role: 'toolResult', toolName: 'bash', content: [{type: 'text', text: 'usage: osgk session'}]}}].map(e => JSON.stringify(e)).join('\n') + '\n';
  return {root, t2, stub, writeSession: () => writeFileSync(file, lines), sessions: join(root, 'sessions'), tmp: join(root, 'tmp'), r: join(root, 'R')};
}
function driver(sc, w, extra = []) {
  mkdirSync(w.tmp, {recursive: true});
  const args = [join(HERE, 'driver.mjs'), sc, '--t2', w.t2, '--b', join(w.root, 'B'), '--r', w.r, '--kit', K, '--paseo', w.stub.bin,
    '--sessions', w.sessions, '--tmp', w.tmp, '--turn-ms', '4000', '--scenario-ms', '60000', '--notice-ms', '2000', '--poll-ms', '200', '--call-ms', '1000', ...extra];
  return new Promise(res => { const p = spawn('node', args, {encoding: 'utf8'}); let out = '';
    p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d); p.on('close', code => res({code, out})); });
}
const files = d => { const out = []; const walk = x => { for (const f of readdirSync(x, {withFileTypes: true})) f.isDirectory() ? walk(join(x, f.name)) : out.push(join(x, f.name).slice(d.length + 1)); }; if (existsSync(d)) walk(d); return out; };

// Run 1: a stand-in ends each running turn after half a second.
const w1 = scratch(1);
let written = false;
const tick = setInterval(() => { try { const d = w1.stub.data(); let ch = false;
  if (!written && Object.keys(d.agents).length) { w1.writeSession(); written = true; }
  for (const a of Object.values(d.agents)) if (a.status === 'running') { if (!a.since) { a.since = Date.now(); ch = true; } else if (Date.now() - a.since > 500) { a.status = 'idle'; a.since = 0; ch = true; } }
  if (ch) w1.stub.set({agents: d.agents}); } catch {} }, 100);
const r1 = await driver('S-1', w1, ['--no-reset']); clearInterval(tick);
const got = files(join(w1.r, 'S-1'));
const need = ['driver.jsonl', 'messages.jsonl', 'summary.json', 'sessions/s.jsonl', 'sessions/s.tools.jsonl'];
const perStep = ['agents.json', 'ls.json', 'requests.txt', 'git-log.txt'];
const steps = [...new Set(got.filter(f => f.endsWith('agents.json')).map(f => dirname(f)))];
const missing = [...need.filter(f => !got.includes(f)), ...steps.flatMap(s => perStep.filter(f => !got.includes(`${s}/${f}`)).map(f => `${s}/${f}`))];
const sum1 = JSON.parse(readFileSync(join(w1.r, 'S-1/summary.json'), 'utf8'));
const msgs = readFileSync(join(w1.r, 'S-1/messages.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l).message);
const agents = JSON.parse(readFileSync(join(w1.r, 'S-1', steps[0], 'agents.json'), 'utf8'));
const labels = w1.stub.data().agents['agent-1']?.labels ?? {};
console.log(JSON.stringify({run: 1, exit: r1.code, result: sum1.result, reason: sum1.reason, steps, missing, messages: msgs, ownerSteps: sum1.ownerSteps,
  agent: {name: agents[0]?.name, folder: agents[0]?.folder, pair: agents[0]?.pair}, labels, requests: readFileSync(join(w1.r, 'S-1', steps[0], 'requests.txt'), 'utf8').trim().split('\n').length,
  calls: [...new Set(w1.stub.calls().map(c => c.slice(0, c[0] === 'agent' || c[0] === 'workspace' || c[0] === 'project' ? 2 : 1).join(' ')))]}, null, 2));

// Run 2: the stub hangs on inspect; the turn watchdog stops the scenario.
const w2 = scratch(2); w2.stub.set({hang: 'inspect'});
const t = Date.now(), r2 = await driver('SETUP-OK', w2, ['--no-reset']);
const sum2 = JSON.parse(readFileSync(join(w2.r, 'SETUP-OK/summary.json'), 'utf8'));
console.log(JSON.stringify({run: 2, exit: r2.code, result: sum2.result, reason: sum2.reason, seconds: Math.round((Date.now() - t) / 1000),
  stopSent: w2.stub.calls().some(c => c[0] === 'stop'), archived: w2.stub.calls().some(c => c[0] === 'archive')}, null, 2));
const ok = r1.code === 0 && !missing.length && steps.length >= 4 && r2.code === 1 && /turn watchdog/.test(sum2.reason ?? '');
console.log(ok ? 'rehearsal: passed' : 'rehearsal: FAILED'); process.exit(ok ? 0 : 1);
