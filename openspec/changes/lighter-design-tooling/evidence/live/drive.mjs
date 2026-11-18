// The one driver of the live runs (protocol section 3.2). Writes only under R (default ~/.cache/osgk-work/w2-live/run-1, or $OSGK_RUN_ROOT).
// Usage: node drive.mjs prompt <run> <message file>
//        node drive.mjs compact <run>
// <run> is a folder name under R; R/<run>/meta.json holds {"model": "<provider/id>", "thinking": "<level>", "sessionId": "<uuid>"} and is
// written by the executor before the first turn (the assignment). The driver adds "sessionFile" after the first turn and "turns".
// It prints the turn number, the exit state and the byte length of the message; no message text.
// One Pi process per turn, from R/repo, under a 20-minute watchdog (`timeout 1200`), clean environment, the bridge as the only extension.
import {spawn, execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync, readdirSync, existsSync, createWriteStream, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {homedir} from 'node:os';

const R = process.env.OSGK_RUN_ROOT ?? join(homedir(), '.cache', 'osgk-work', 'w2-live', 'run-1');
const [verb, run, file] = process.argv.slice(2);
if (!['prompt', 'compact'].includes(verb) || !run || (verb === 'prompt' && !file)) { console.error('usage: drive.mjs prompt <run> <message file> | compact <run>'); process.exit(2); }
const runDir = join(R, run), metaPath = join(runDir, 'meta.json');
mkdirSync(runDir, {recursive: true});
const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
for (const k of ['model', 'thinking', 'sessionId']) if (!meta[k]) { console.error(`meta.json lacks ${k}`); process.exit(2); }
const turn = readdirSync(runDir).filter(n => /^t\d+\.jsonl$/.test(n)).length + 1, tag = String(turn).padStart(2, '0');
// The real pi, found before the environment is cleared (the first `pi` on the PATH that is not a stand-in).
const REAL_PI = process.env.OSGK_REAL_PI ?? execFileSync('bash', ['-c', 'command -v pi'], {encoding: 'utf8'}).trim();
const BRIDGE = join(homedir(), '.pi/agent/npm/node_modules/pi-claude-bridge/src/index.ts');
const sessions = join(R, 'sessions');
const sessionFile = meta.sessionFile ?? null;
const flag = sessionFile ? ['--session', sessionFile] : ['--session-id', meta.sessionId];
const args = ['-i', `HOME=${homedir()}`, `PATH=${join(R, 'aux', 'bin')}:${process.env.PATH}`, `LANG=${process.env.LANG ?? 'C.UTF-8'}`, 'TERM=xterm',
  'timeout', '1200', REAL_PI, '--no-extensions', '-e', BRIDGE, '--model', meta.model, '--thinking', meta.thinking,
  '--append-system-prompt', join(R, 'static.md'), '--session-dir', sessions, '--mode', 'rpc', ...flag];
const out = createWriteStream(join(runDir, `t${tag}.jsonl`));
const child = spawn('env', args, {cwd: join(R, 'repo'), stdio: ['pipe', 'pipe', 'pipe']});
let buf = '', state = 'running', done = false, bytes = 0, response = null, err = '';
const finish = s => { if (done) return; done = true; state = s; try { child.stdin.end(); } catch {} };
child.stderr.on('data', d => { err += d; });
const command = verb === 'prompt'
  ? (() => { const m = readFileSync(file, 'utf8'); bytes = Buffer.byteLength(m); return {id: 'c1', type: 'prompt', message: m}; })()
  : {id: 'c1', type: 'compact'};
child.stdout.on('data', d => {
  buf += d;                                   // split on LF only
  let i; while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i).replace(/\r$/, ''); buf = buf.slice(i + 1); if (!line) continue;
    out.write(line + '\n'); let o; try { o = JSON.parse(line); } catch { continue; }
    if (o.type === 'response' && o.id === 'c1') { response = o;
      if (!o.success) finish('error');
      else if (verb === 'prompt' && o.data?.disposition === 'handled') finish('handled');
      else if (verb === 'compact') finish('settled'); }
    if (verb === 'prompt' && o.type === 'agent_settled') finish('settled'); } });
child.stdin.write(JSON.stringify(command) + '\n');
const code = await new Promise(res => child.on('close', (c, s) => res(c ?? s)));
out.end();
if (!done) state = code === 124 ? 'watchdog' : 'exited-early';
else if (code === 124) state = state + '/watchdog';
// The session file, found by the session id after the first turn.
if (!meta.sessionFile) { const f = existsSync(sessions) ? readdirSync(sessions).find(n => n.includes(meta.sessionId) && n.endsWith('.jsonl')) : null; if (f) meta.sessionFile = join(sessions, f); }
meta.turns = turn; writeFileSync(metaPath, JSON.stringify(meta, null, 1));
if (verb === 'compact' && response) writeFileSync(join(runDir, `compact-${tag}.json`), JSON.stringify(response, null, 1));
if (err.trim()) writeFileSync(join(runDir, `t${tag}.stderr.txt`), err);
console.log(`turn ${turn} ${verb} state=${state} exit=${code}` + (verb === 'prompt' ? ` message_bytes=${bytes}` : '') +
  (verb === 'compact' && response?.success ? ` tokensBefore=${response.data?.tokensBefore} estimatedTokensAfter=${response.data?.estimatedTokensAfter} firstKeptEntryId=${response.data?.firstKeptEntryId}` : ''));
process.exit(state.startsWith('settled') && !state.includes('watchdog') ? 0 : 1);
