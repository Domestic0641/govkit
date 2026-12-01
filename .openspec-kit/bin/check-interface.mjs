// Checks for the session interface (design D12): the operations of `osgk session`, `model-roles` and the launch decision,
// the extension, the overview and the static check. Needs no model, no Paseo daemon and no network: Paseo is a stub
// (OSGK_PASEO_CLI) that logs each call in order, Pi's API a stand-in, and time is passed in. Every file is made in a
// temporary folder that is removed at the end.
// Usage: node bin/check-interface.mjs [<group number>…]   Exit 1 on any problem.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, chmodSync, readdirSync, appendFileSync} from 'node:fs';
import {homedir, tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fakePaseo} from './check-lib/fake-paseo.mjs';
import {openspecMemo} from './check-lib/openspec-memo.mjs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {writeRecord, appendRecord} from './check-lib/session-record.mjs';
import * as SA from './lib/session-adapter.mjs';
import {format} from 'node:util';
import * as SO from './lib/session-ops.mjs';

// A fixture CLI runs under the same node as the check, so it needs no `node` on PATH (design D4: every group
// builds what it reads).
const SHEBANG = `#!${process.execPath}`;
const K = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2).map(Number).filter(Boolean);
const TMP = mkdtempSync(join(tmpdir(), 'osgk-check-interface-'));
// No group reaches the live Paseo (a live `paseo ls` costs about 1.5 s a call): the checker's default is the fake Paseo, which a group's own OSGK_PASEO_CLI replaces.
const FAKE_PASEO = fakePaseo(join(TMP, 'fake-paseo')).bin; process.env.OSGK_PASEO_CLI = FAKE_PASEO;
// Likewise the real `openspec` (about 1 s a start) answers a repeated read once per run, through the stand-in of check-lib/openspec-memo.mjs; a group's own OSGK_OPENSPEC_CLI replaces it.
const MEMO_OPENSPEC = openspecMemo(join(TMP, 'openspec-memo')).bin; if (MEMO_OPENSPEC) process.env.OSGK_OPENSPEC_CLI = MEMO_OPENSPEC;
// Pi's session files are read from an empty fixture folder, never the real ~/.pi/agent/sessions (thousands of files): the default of every group, which a group's own PI_CODING_AGENT_SESSION_DIR replaces.
const FAKE_SESSIONS = join(TMP, 'pi-sessions'); mkdirSync(FAKE_SESSIONS, {recursive: true}); process.env.PI_CODING_AGENT_SESSION_DIR = FAKE_SESSIONS;
let failures = 0;
const OUTPUTS = [];   // the output of every operation the groups ran, for group 9
let currentGroup = 0;
async function group(n, name, fn) {
  if (only.length && !only.includes(n)) return;
  currentGroup = n; procSeen.clear();
  let problems;
  try { problems = (await fn()) ?? []; } catch (e) { problems = [`threw: ${e.stack?.split('\n').slice(0, 3).join(' | ') ?? e.message}`]; }
  failures += problems.length;
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${n}. ${name}${problems.length ? ` (${problems.length})` : ''}`);
  for (const p of problems) console.log(`       ${p}`);
}
const expect = (problems, ok, what) => { if (!ok) problems.push(what); };
const MODELS = [{id: 'claude-bridge/claude-opus-5-5', thinkingOptionIds: ['low', 'medium', 'high']}, {id: 'claude-bridge/claude-sonnet-5-5', thinkingOptionIds: ['low', 'medium']}];
const imp = f => import(pathToFileURL(join(K, f)).href);

// The stub `paseo` (design D12): answers from a JSON file, logs each call in order, fails, hangs or writes noise when told.
// data: {agents: {id: {...}}, projects, workspaces, providers, models, fail: '<call prefix>', hang: '<call prefix>',
// run: 'ok' | 'error' | 'hang' | 'hang-create' | 'noise-create' | 'error-twice-create', cwdOverride}
const REAL_HOME = homedir();
export function stubPaseo(dir, data = {}) {
  mkdirSync(dir, {recursive: true});
  const file = join(dir, 'data.json'), log = join(dir, 'calls.log'), bin = join(dir, 'paseo');
  writeFileSync(file, JSON.stringify({agents: {}, projects: [], workspaces: [], providers: [{provider: 'pi', status: 'available'}], models: MODELS, runs: 0, ...data}));
  writeFileSync(bin, `${SHEBANG}
const fs=require('fs');const a=process.argv.slice(2);fs.appendFileSync(${JSON.stringify(log)},JSON.stringify(a)+'\\n');
const F=${JSON.stringify(file)};const d=JSON.parse(fs.readFileSync(F,'utf8'));const save=()=>fs.writeFileSync(F,JSON.stringify(d));
const AD=require('path').join(require('path').join(process.env.HOME||'/nonexistent','.paseo'),'agents','stub');const files=()=>{if(!process.env.HOME||process.env.HOME===${JSON.stringify(REAL_HOME)}||process.env.PASEO_HOME)return;try{fs.mkdirSync(AD,{recursive:true});for(const x of Object.values(d.agents))fs.writeFileSync(require('path').join(AD,x.id+'.json'),JSON.stringify({id:x.id,workspaceId:x.workspace||null,archivedAt:x.archived?'2026-01-01T00:00:00Z':null}))}catch{}};files();process.on('exit',files);
const out=x=>{console.log(typeof x==='string'?x:JSON.stringify(x));process.exit(0)};const opt=n=>{const i=a.indexOf(n);return i>=0?a[i+1]:undefined};
const all=n=>a.flatMap((x,i)=>x===n?[a[i+1]]:[]);
if(d.fail&&a.join(' ').startsWith(d.fail)){process.stderr.write('stub failure\\n');process.exit(1)}
if(d.hang&&a.join(' ').startsWith(d.hang)){setInterval(()=>{},1000);return}
if(a[0]==='provider'&&a[1]==='ls')out(d.providers);
if(a[0]==='provider'&&a[1]==='models')out(d.models);
if(a[0]==='project'&&a[1]==='ls')out(d.projects);
if(a[0]==='project'&&a[1]==='create'){const p={projectId:'prj_'+(d.projects.length+1),name:require('path').basename(a[2]),kind:'git',path:a[2]};d.projects.push(p);save();out(p)}
if(a[0]==='workspace'&&a[1]==='ls')out(d.workspaces.filter(w=>!w.archived));
if(a[0]==='workspace'&&a[1]==='archive'){const w=d.workspaces.find(x=>x.workspaceId===a[2]);if(w)w.archived=true;save();out('archived')}
if(a[0]==='workspace'&&a[1]==='create'){const p=d.projects.find(x=>x.projectId===opt('--project'));const w={workspaceId:'wks_'+(d.workspaces.length+1),project:p&&p.name,name:opt('--title'),isolation:'local',cwd:opt('--path')};d.workspaces.push(w);save();out(w)}
const ag=Object.values(d.agents);
if(a[0]==='run'){d.runs++;const mode=Array.isArray(d.run)?(d.run[d.runs-1]||'ok'):(d.run||'ok');
  const make=()=>{const id='agent-'+(Object.keys(d.agents).length+1);const ws=d.workspaces.find(w=>w.workspaceId===opt('--workspace'));
    d.agents[id]={id,name:opt('--title'),cwd:d.cwdOverride||(ws&&d.wsOverridesCwd?ws.cwd:opt('--cwd')),provider:opt('--provider'),model:d.modelOverride||opt('--model'),thinking:opt('--thinking'),status:'running',workspace:opt('--workspace')||null,labels:Object.fromEntries(all('--label').map(l=>l.split('='))),parent:process.env.PASEO_AGENT_ID||null,prompt:a[a.length-1]};save();return id};
  if(mode==='error'){save();process.stderr.write('launch failed\\n');process.exit(1)}
  if(mode==='hang'){save();setInterval(()=>{},1000);return}
  if(mode==='hang-create'){make();setInterval(()=>{},1000);return}
  if(mode==='noise-create'){make();process.stderr.write('\\u001b[31mnoise\\u0000 unexpected\\n');process.exit(1)}
  if(mode==='twin-create'){make();make();process.stderr.write('lost\\n');process.exit(1)}
  out({agentId:make(),status:'running'})}
if(a[0]==='inspect'){const x=d.agents[a[1]];if(!x){process.stderr.write('not found\\n');process.exit(1)}out({Id:x.id,Name:x.name,Provider:x.provider||'pi',Model:x.model||'m',Thinking:x.thinking||'low',Status:x.status||'idle',Archived:!!x.archived,Cwd:x.cwd,ParentAgentId:x.parent||null})}
if(a[0]==='ls'){let l=ag;if(!a.includes('--all'))l=l.filter(x=>!x.archived);const i=a.indexOf('--label');if(i>=0){const [k,v]=a[i+1].split('=');l=l.filter(x=>(x.labels||{})[k]===v)}out(l.map(x=>({id:x.id,name:x.name,status:x.archived?'closed':x.status||'idle',cwd:x.cwd})))}
if(a[0]==='logs'){const x=d.agents[a[1]];out(x&&x.reply||'')}
if(a[0]==='agent'&&a[1]==='update'){const x=d.agents[a[2]]||(d.agents[a[2]]={id:a[2],labels:{}});for(let i=3;i<a.length;i++){if(a[i]==='--name')x.name=a[++i];else if(a[i]==='--label'){const [k,...v]=a[++i].split('=');(x.labels=x.labels||{})[k]=v.join('=')}}save();out('updated')}
if(a[0]==='agent'&&a[1]==='detach'){const x=d.agents[a[2]];if(x){x.parent=null;save()}out('detached')}
if(a[0]==='send'){const x=d.agents[a[1]];if(!x){process.stderr.write('not found\\n');process.exit(1)}(x.sent=x.sent||[]).push(fs.readFileSync(opt('--prompt-file'),'utf8'));if(x.archived&&!(d.sticky||[]).includes(x.id))x.archived=false;x.status='running';save();out('sent')}
if(a[0]==='stop'){const x=d.agents[a[1]];if(x){x.status='idle';save()}out('stopped')}
if(a[0]==='archive'){const x=d.agents[a[1]];if(!x){process.exit(1)}x.archived=true;x.status='closed';save();out('archived')}
process.stderr.write('stub: unknown call '+a.join(' ')+'\\n');process.exit(2);
`);
  chmodSync(bin, 0o755);
  return {bin, data: () => JSON.parse(readFileSync(file, 'utf8')), set: x => writeFileSync(file, JSON.stringify({...JSON.parse(readFileSync(file, 'utf8')), ...x})),
    calls: () => existsSync(log) ? readFileSync(log, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse) : []};
}
export const cleanEnv = (env = {}) => ({...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|XDG_CONFIG_HOME$)/.test(k))), OSGK_PASEO_CLI: FAKE_PASEO, ...(MEMO_OPENSPEC ? {OSGK_OPENSPEC_CLI: MEMO_OPENSPEC} : {}), PI_CODING_AGENT_SESSION_DIR: FAKE_SESSIONS, ...env});
// D7: the groups below call `bin/session.mjs`'s `main` in this process for a case whose claim is the operation's decision, packet or
// effects; the first call of each operation in a group still runs as a process (argv, exit code, stdout and stderr as a command).
// The call gets the same env, working directory and arguments; exit and console output are captured, and each is restored after.
const procSeen = new Set(), CONVERT = new Set([2, 4, 7]);
const inProcFor = args => CONVERT.has(currentGroup) && (procSeen.has(args[0]) || !procSeen.add(args[0]));
class ExitCalled extends Error {}
const SESSION_MAIN = (await imp('bin/session.mjs')).main;
function runMainInProc(script, args, env, cwd) {
  const was = {argv: process.argv, cwd: process.cwd(), env: {...process.env}, log: console.log, error: console.error, exit: process.exit};
  const out = [], err = []; let status = 0;
  process.argv = [process.execPath, join(K, script), ...args];
  for (const k of Object.keys(process.env)) delete process.env[k];
  Object.assign(process.env, env); process.chdir(cwd);
  console.log = (...a) => out.push(format(...a) + '\n'); console.error = (...a) => err.push(format(...a) + '\n');
  process.exit = c => { status = c ?? 0; throw new ExitCalled(); };
  try { SESSION_MAIN(); }
  catch (e) { if (!(e instanceof ExitCalled)) { err.push((e.stack ?? String(e)) + '\n'); status = 1; } }
  finally {
    process.argv = was.argv; process.chdir(was.cwd); console.log = was.log; console.error = was.error; process.exit = was.exit;
    for (const k of Object.keys(process.env)) delete process.env[k];
    Object.assign(process.env, was.env);
  }
  return {status, stdout: out.join(''), stderr: err.join('')};
}
// owner-stops-by-turn, task 6.1: a start, return or branch on --approval passes on the owner's turn in the calling session's record,
// so a caller that has none yet gets one owner message (a caller a case wrote its own record for is left as it is).
function ownerSaid(script, args, env, cwd) {
  if (script !== 'bin/session.mjs' || !['start', 'return', 'branch'].includes(args[0]) || !env.PASEO_AGENT_ID) return;
  const ref = env.PASEO_AGENT_ID, root = SA.sessionsRoot(env);
  const own = SA.findSessionFile(ref, null, env);
  // a message every call, dated just ahead, so an ask an earlier refused call left outstanding is answered by it
  const at = new Date(Date.now() + 2000).toISOString();
  if (own) { appendRecord(own, [{user: 'go', at}]); return; }
  writeRecord(join(root, `said-${ref}`, 'a.jsonl'), [{label: {mode: 'GOVERNED', target: 'change x', action: 'change.execute'}, reference: ref}, {user: 'go', at}], {cwd, id: `said-${ref}`});
}
export function node(script, args, {env = {}, cwd = TMP, inProc = false} = {}) {
  ownerSaid(script, args, cleanEnv(env), cwd);
  const r = inProc && script === 'bin/session.mjs' ? runMainInProc(script, args, cleanEnv(env), cwd)
    : spawnSync(process.execPath, [join(K, script), ...args], {encoding: 'utf8', cwd, env: cleanEnv(env)});
  if (/^bin\/(session|model-roles|osgk)\.mjs$/.test(script)) OUTPUTS.push({call: `${script} ${args.join(' ')}`, text: `${r.stdout ?? ''}\n${r.stderr ?? ''}`});
  return {status: r.status, out: r.stdout, err: r.stderr};
}


// A scratch repository: a bare remote with `main`, a primary checkout on `main`, and change `add-x` with its worktree.
const g = (dir, ...args) => spawnSync('git', ['-C', dir, ...args], {encoding: 'utf8', env: cleanEnv({GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'})});
export function scratchRepo(dir, {remote = true, change = 'add-x'} = {}) {
  const primary = join(dir, 'primary'), bare = join(dir, 'remote.git'), wt = join(dir, `wt-${change}`);
  mkdirSync(primary, {recursive: true});
  g(primary, 'init', '-q', '-b', 'main'); writeFileSync(join(primary, 'README'), 'x\n'); g(primary, 'add', '.'); g(primary, 'commit', '-qm', 'base');
  if (remote) { spawnSync('git', ['init', '-q', '--bare', '-b', 'main', bare]); g(primary, 'remote', 'add', 'origin', bare); g(primary, 'push', '-q', 'origin', 'main'); g(primary, 'fetch', '-q', 'origin'); }
  g(primary, 'branch', `change/${change}`); g(primary, 'worktree', 'add', '-q', wt, `change/${change}`);
  return {primary, wt, bare};
}
// A Pi session file holding one osgk.session state, so that `read` finds the session's label and profile.
export function fixtureSession(root, {cwd, reference, state}) {
  const dir = join(root, cwd.replace(/[/]/g, '-')); mkdirSync(dir, {recursive: true});
  const lines = [{type: 'session', version: 3, id: reference, timestamp: '2026-11-18T00:00:00.000Z', cwd},
    {type: 'custom', customType: 'osgk.session', id: 'e1', parentId: null, data: {schema: 'osgk-session/v1', reference, ...state}}];
  writeFileSync(join(dir, `x_${reference}.jsonl`), lines.map(l => JSON.stringify(l)).join('\n') + '\n');
}
const first = r => (r.out + r.err).split('\n')[0];
const has = (r, code) => new RegExp(`^${code} \\(`, 'm').test(r.out);

// Group 1: usage, help, unknown options and exit codes (here, for model-roles; the session operations join with group 2+).
await group(1, 'usage and help: model-roles and session', async () => {
  const p = [], home = join(TMP, 'g1-home'), stub = stubPaseo(join(TMP, 'g1-paseo'), {models: MODELS});
  mkdirSync(home, {recursive: true});
  const env = {HOME: home, OSGK_PASEO_CLI: stub.bin};
  let r = node('bin/model-roles.mjs', [], {env});
  expect(p, r.status === 2 && r.out.trim() === (await imp('bin/lib/contract.mjs')).withContract(r.out.split('\n')[0], 'model-roles').trim(), `no arguments: ${r.status}`);
  r = node('bin/model-roles.mjs', ['--help'], {env});
  expect(p, r.status === 0 && r.out.startsWith('usage: '), `--help: ${r.status}`);
  r = node('bin/osgk.mjs', ['model-roles', '--help'], {env});
  expect(p, r.status === 0 && r.out.startsWith('usage: osgk model-roles '), `osgk model-roles --help does not name the command: ${r.out.split('\n')[0]}`);
  for (const [args, code] of [[['--frob', 'x'], 'unknown-option'], [['--profile'], 'missing-option'], [['--profile', 'nobody'], 'bad-profile'],
    [['--profile', 'worker', '--tier', 'top'], 'bad-option'], [['--profile', 'worker', '--key', 'k'], 'bad-option'],
    [['--profile', 'worker', '--target', 'export'], 'bad-target'], [['--profile', 'worker', '--model', 'm'], 'missing-option']]) {
    r = node('bin/model-roles.mjs', args, {env});
    expect(p, r.status === 2 && r.err.startsWith(`${code} (retry-safe)`) && /\nusage: /.test(r.err), `${args.join(' ')}: ${r.status} ${r.err.split('\n')[0]}`);
  }
  r = node('bin/model-roles.mjs', ['--profile', 'worker'], {env});
  expect(p, r.status === 0 && /pair: claude-bridge\/claude-sonnet-5-5 medium/.test(r.out) && /in the live inventory: yes/.test(r.out), `worker resolves: ${r.status} ${r.out}`);
  r = node('bin/model-roles.mjs', ['--profile', 'worker', '--model', 'claude-bridge/no-such-model', '--thinking', 'low'], {env});
  expect(p, r.status === 1 && /no \(model-unavailable\)/.test(r.out) && /no-such-model/.test(r.out), `an unavailable named pair: ${r.status}`);
  r = node('bin/model-roles.mjs', ['--profile', 'worker', '--json'], {env});
  let j = null; try { j = JSON.parse(r.out); } catch {}
  expect(p, j?.pair?.thinking === 'medium' && j.settings.adapter && !('launchApproval' in j.settings) && !/launch-approval/.test(r.out + r.err), '--json does not give the pair and the adapter setting, or names launch-approval');
  // K2 D11, amendment 3: a layer with the old key is read; model-roles names it on standard error only
  { const xdg = join(TMP, 'g2-xdg'); mkdirSync(join(xdg, 'osgk'), {recursive: true});
    writeFileSync(join(xdg, 'osgk', 'model-roles.yaml'), 'version: 1\nlaunch-approval: always-ask\nroles: {}\n');
    const o = node('bin/model-roles.mjs', ['--profile', 'worker'], {env: {...env, XDG_CONFIG_HOME: xdg}});
    expect(p, o.status === 0 && o.err.includes('launch-approval is ignored by v2 (v1 still reads it): set in the host layer') && !/launch-approval/.test(o.out), `the ignored-key note: ${o.status} ${o.err} ${o.out}`); }
  r = node('bin/session.mjs', ['start', '--help'], {env});
  expect(p, r.status === 0 && r.out.startsWith('usage: ') && r.out.includes('--covered-by'), `session start --help: ${r.status}`);
  for (const op of ['send', 'return', 'wait', 'close', 'branch', 'read', 'find']) {
    r = node('bin/session.mjs', [op, '--help'], {env});
    expect(p, r.status === 0 && r.out.startsWith('usage: ') && r.out.includes(` ${op} `), `session ${op} --help: ${r.status} ${first(r)}`);
  }
  for (const op of ['send', 'return', 'close', 'wait']) {
    r = node('bin/session.mjs', [op, '--frob'], {env: {...env, PASEO_AGENT_ID: 'me'}});
    expect(p, r.status === 1 && /unknown-option \(retry-safe\): --frob/.test(r.out), `session ${op} --frob: ${r.status} ${first(r)}`);
  }
  r = node('bin/osgk.mjs', ['session', 'wait', '--help'], {env});
  expect(p, r.status === 0 && r.out.startsWith('usage: osgk session '), `osgk session wait --help: ${first(r)}`);
  r = node('bin/session.mjs', ['frob'], {env});
  expect(p, r.status === 2 && /unknown operation/.test(r.err), `an unknown operation: ${r.status}`);
  r = node('bin/session.mjs', [], {env});
  expect(p, r.status === 2 && r.out.startsWith('usage: '), `no operation: ${r.status}`);
  return p;
});

// Group 2: start (design D4): each refusal, several at once, the corrected call, what is derived, the packet, the order
// of effects, a failed place check, --replaces, the name and the stored state, the overlap check, the workspaces.
await group(2, 'start: refusals, the corrected call, derived values, the packet, the order of effects, the workspaces', async () => {
  const p = [], dir = join(TMP, 'g2'), {primary, wt} = scratchRepo(dir), home = join(dir, 'home'), tmp = join(dir, 'tmp'), sess = join(dir, 'sessions');
  for (const d of [home, tmp, sess]) mkdirSync(d, {recursive: true});
  const stub = stubPaseo(join(dir, 'paseo'));
  const env = {HOME: home, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: stub.bin, PASEO_AGENT_ID: 'caller-1',
    OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0', OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '5000'};
  const start = (args, extra = {}, cwd = primary) => node('bin/session.mjs', ['start', ...args], {env: {...env, ...extra}, cwd, inProc: inProcFor(['start'])});
  const ok = ['--profile', 'executor', '--target', 'change add-x', '--action', 'change.execute', '--approval', 'go ahead'];
  // Each code, from its own case.
  const cases = [
    ['unknown-option', [...ok, '--frobnicate', 'x']], ['bad-target', ['--profile', 'executor', '--target', 'add-x', '--action', 'change.execute', '--approval', 'y']],
    ['bad-profile', ['--profile', 'boss', '--target', 'change add-x', '--action', 'change.execute', '--approval', 'y']],
    ['bad-action', ['--profile', 'executor', '--target', 'change add-x', '--action', 'change.frob', '--approval', 'y']],
    ['missing-option', ['--profile', 'executor', '--target', 'change add-x', '--approval', 'y']],
    ['pair-unavailable', [...ok, '--model', 'claude-bridge/nope', '--thinking', 'low', '--pair-source', 'plan']],
    ['launch-not-approved', ok.slice(0, 6)], ['escalation-not-approved', [...ok, '--tier', 'first-line']],
    ['missing-option', [...ok.slice(2), '--profile', 'reviewer']], ['reviewer-provider-missing', [...ok.slice(2), '--profile', 'reviewer']],   // C4 D6: built; this stub lists no pi-reviewer
    ['place-not-registered', [...ok, '--place', tmp]], ['place-missing', [...ok, '--place', join(dir, 'nowhere')]],
    ['no-caller-reference', ok, {PASEO_AGENT_ID: ''}], ['host-memory', ok, {OSGK_SESSION_RESERVE_MIB: '999999999'}],
  ];
  for (const [code, args, extra] of cases) {
    const r = start(args, extra);
    expect(p, r.status === 1 && r.out.startsWith('refused\n') && has(r, code) && /packet \(for the owner/.test(r.out), `${code}: ${r.status} ${r.out.split('\n').slice(0, 3).join(' | ')}`);
  }
  const ff = start([...ok, '--from-follow-up', 'f1']);
  expect(p, ff.status === 1 && has(ff, 'bad-option'), `--from-follow-up with --target: ${ff.status} ${first(ff)}`);
  expect(p, !stub.calls().some(c => ['run', 'send', 'workspace'].includes(c[0]) && c[1] !== 'ls'), 'a refused call made an effect');
  // no-profile: a role with no usable tier, from the project layer; the old key ignored, a broken layer (K2 D11); adapter-not-built.
  mkdirSync(join(wt, '.osgk'), {recursive: true});
  const layer = t => writeFileSync(join(wt, '.osgk', 'model-roles.yaml'), t);
  layer('version: 1\nroles:\n  worker:\n    default:\n      role: ghost\n');
  expect(p, has(start(ok, {}, wt), 'no-profile'), 'no-profile');
  let r;
  for (const v of [null, 'always-external', 'always-ask', 'sometimes']) {   // null: the no-key default, a covered launch starts
    layer(`version: 1\n${v ? `launch-approval: ${v}\n` : ''}roles: {}\n`); r = start([...ok.slice(0, 6), '--covered-by', 'the approved meaning of change add-x', '--place', join(dir, 'nowhere')], {}, wt);   // refused only for the place: nothing made
    expect(p, has(r, 'place-missing') && !has(r, 'launch-external') && !has(r, 'launch-not-approved') && !has(r, 'roles-unreadable') && !/launch-approval/.test(r.out + r.err), `the old key (${v ?? 'none'}) is ignored, with no note from session: ${first(r)}`);
  }
  layer('version: 1\nroles:\n  worker:\n    default:\n      model: only\n');
  r = start([...ok, '--model', 'claude-bridge/claude-sonnet-5-5', '--thinking', 'medium', '--pair-source', 'plan'], {}, wt);
  expect(p, /^roles-unreadable \(owner-action\): .*layer-malformed/m.test(r.out), `a malformed layer refuses the launch: ${first(r)}`);
  layer('version: 1\nsession-adapter: pi\nroles: {}\n');
  expect(p, has(start(ok, {}, wt), 'adapter-not-built'), 'adapter-not-built');
  rmSync(join(wt, '.osgk'), {recursive: true});
  // label-names-another-change: the caller's own label, pending in its request folder.
  const A = await imp('bin/lib/session-adapter.mjs');
  A.leaveRequest('caller-1', {state: {schema: 'osgk-session/v1', reference: 'caller-1', label: {mode: 'GOVERNED', target: 'change other', action: 'change.write'}}}, {TMPDIR: tmp});
  expect(p, has(start(ok), 'label-names-another-change'), 'label-names-another-change');
  rmSync(A.requestDir('caller-1', {TMPDIR: tmp}), {recursive: true});
  // Three problems at once, with one corrected call that keeps every value.
  r = start(['--profle', 'executor', '--target', 'change add-x', '--model', 'claude-bridge/claude-opus-5-5', '--thinking', 'low']);
  const lines = r.out.split('\n'), probs = lines.filter(l => /^[a-z-]+ \((retry-safe|owner-action|stop)\): /.test(l));
  const fixed = lines.find(l => l.startsWith('corrected call: '));
  expect(p, probs.length >= 3 && fixed?.includes('--profile executor') && fixed.includes('--target "change add-x"') && fixed.includes('--model claude-bridge/claude-opus-5-5 --thinking low')
    && fixed.includes('--action <action id>') && fixed.includes('--pair-source'), `three problems and a corrected call: ${probs.length} ${fixed}`);
  // owner-stops-by-turn, task 6.2: an owner-named pair with --covered-by is refused, and the corrected call swaps it for --approval
  r = start(['--profile', 'executor', '--target', 'change add-x', '--action', 'change.execute', '--model', 'claude-bridge/claude-opus-5-5', '--thinking', 'low', '--pair-source', 'owner', '--covered-by', 'change.execute entered for change add-x']);
  const own = r.out.split('\n').find(l => l.startsWith('corrected call: '));
  expect(p, /launch-not-approved/.test(r.out) && own && own.includes('--approval "<owner\'s words>"') && !own.includes('--covered-by'), `6.2 an owner-named pair with --covered-by: ${r.out.slice(0, 600)}`);
  // owner-stops-by-turn, task 6.3: the last line of a refused start says it, also when a packet is printed above
  r = start(['--profile', 'executor', '--target', 'change add-x', '--action', 'change.execute', '--approval', 'go ahead', '--model', 'claude-bridge/nope', '--thinking', 'low', '--pair-source', 'plan']);
  expect(p, /packet \(for the owner/.test(r.out) && r.out.trimEnd().split('\n').at(-1) === 'result: refused, session not started', `6.3 the last line of a refused start with a packet: ${r.out.trimEnd().split('\n').slice(-3).join(' | ')}`);
  // review 39 line 10: an existing planner is a refusal in the result line, and the result is last, after any wait lines
  { const S = await imp('bin/session.mjs'), ex = S.showStart({result: 'exists', reference: 'r-1', name: 'n', state: 'idle', target: 'idea x'}, null, {after: ['wait r-1: idle']}).trimEnd().split('\n'),
      st = S.showStart({result: 'started', reference: 'r-1', name: 'n', place: '/p', pair: 'm low', warnings: []}, null, {after: ['wait r-1: idle']}).trimEnd().split('\n');
    expect(p, ex.at(-1) === 'result: refused, session not started' && ex.at(-2) === 'wait r-1: idle' && st.at(-1) === 'result: started' && st.at(-2) === 'wait r-1: idle', `the result line of exists and of a wait: ${ex.slice(-2)} | ${st.slice(-2)}`); }
  // A misspelling that two options are as near to is not corrected.
  r = start([...ok, '--tie', 'default']);
  expect(p, has(r, 'unknown-option') && /--tie is not an option; remove it/.test(r.out), `--tie: ${r.out.split('\n')[1]}`);
  // The derived values: origin/HEAD unset and advertised is recorded; with no remote, default-branch-unknown.
  g(primary, 'remote', 'set-head', 'origin', '-d');
  r = start([...ok, '--profile', 'executor', '--frob', 'x']);
  expect(p, g(primary, 'symbolic-ref', '--short', 'refs/remotes/origin/HEAD').stdout.trim() === 'origin/main', 'origin/HEAD is not recorded from the remote');
  const lone = scratchRepo(join(dir, 'lone'), {remote: false});
  const d6 = SO.deriveRepo((c, a) => { const x = g(c, ...a); return x.status === 0 ? x.stdout : null; }, lone.primary);
  expect(p, d6.defaultBranch === 'main' && !has(start([...ok, '--frob', 'x'], {}, lone.primary), 'default-branch-unknown'), `no remote: the primary checkout's branch is not taken as the default (Sb D6): ${JSON.stringify(d6.defaultBranch)}`);
  g(lone.primary, 'checkout', '-q', '--detach');
  expect(p, has(start(ok, {}, lone.primary), 'default-branch-unknown'), 'no remote and a detached primary HEAD is not refused');
  g(lone.primary, 'checkout', '-q', 'main');
  // The packet's fields.
  const pk = r.out.slice(r.out.indexOf('[osgk session start]')).split('\n');
  const tip = g(primary, 'rev-parse', 'change/add-x').stdout.trim();
  for (const want of ['[osgk session start] from caller-1', 'target: change add-x', 'action: change.execute', 'branch: change/add-x', `commit: ${tip}`,
    `place: ${wt}`, 'approval: the owner\'s words: "go ahead"', 'pair: claude-bridge/claude-sonnet-5-5 medium (from role worker, tier default)', 'enter the action: ./osgk rule change.execute'])
    expect(p, pk.includes(want), `the packet lacks "${want}"`);
  // A start: the order of effects, the workspace made, the stored state and the name.
  const before = stub.calls().length;
  r = start([...ok, '--unit', 'u1', '--reason', 'fresh context', '--ceiling', '30']);
  expect(p, r.status === 0 && r.out.startsWith('started\nreference: agent-1\nname: executor · change.execute · change add-x'), `start: ${r.status} ${r.out.split('\n').slice(0, 3).join(' | ')} ${r.err}`);
  const order = stub.calls().slice(before).map(c => c.slice(0, 2).join(' ')).filter(c => !/^(provider|inspect|ls|logs)/.test(c) || c === 'inspect agent-1');
  const want = ['project ls', 'project create', 'project ls', 'workspace ls', 'workspace create', 'run --background', 'agent update', 'agent detach', 'inspect agent-1', 'send agent-1'];
  expect(p, JSON.stringify(order) === JSON.stringify(want), `the order of effects: ${order.join(', ')}`);
  let d = stub.data();
  expect(p, d.workspaces[0]?.name === 'change add-x · worktree' && d.workspaces[0].cwd === wt && d.agents['agent-1'].workspace === d.workspaces[0].workspaceId, 'the worktree\'s workspace is not made or used');
  expect(p, d.agents['agent-1'].labels['osgk-target'] === 'change-add-x' && d.agents['agent-1'].prompt === A.HOLD && /\[[0-9a-f]{8}\]$/.test(stub.calls().find(c => c[0] === 'run')[stub.calls().find(c => c[0] === 'run').indexOf('--title') + 1]), 'the launch: labels, holding prompt, title marker');
  expect(p, d.agents['agent-1'].sent?.[0]?.startsWith('[osgk session start] from caller-1') && d.agents['agent-1'].parent === null, 'the packet is not delivered, or the session is not detached');
  const st = A.pendingRequests('agent-1', {TMPDIR: tmp}).at(-1);
  expect(p, st?.name === 'executor · change.execute · change add-x' && st.state.profile === 'executor' && st.state.startedBy === 'caller-1' && st.state.label.action === 'change.execute'
    && st.state.pair.model === 'claude-bridge/claude-sonnet-5-5' && st.state.pair.source === 'role worker, tier default' && st.state.unit === 'u1' && st.state.reason === 'fresh context' && st.state.ceiling === 30, `the stored state: ${JSON.stringify(st)}`);
  // The overlap check: an open session with the same target, action and profile, and no unit; --unit lets a second one start.
  // A worker's unit is a task of the plan, so the plan's tasks are written in the worktree (C6 D9: an executor follows the restart rule below).
  mkdirSync(join(wt, 'openspec/changes/add-x'), {recursive: true});
  writeFileSync(join(wt, 'openspec/changes/add-x/tasks.md'), '# Tasks\n\n## 1. Work\n\n- [ ] 1.1 A. Proof: node -e 1.\n- [ ] 1.2 B. Proof: node -e 1.\n- [ ] 1.3 C. Proof: node -e 1.\n');
  const wk = ['--profile', 'worker', '--target', 'change add-x', '--action', 'execute.worker', '--approval', 'go ahead'];
  r = start([...wk, '--unit', '1.1']);
  const w1 = (/^reference: (\S+)$/m.exec(r.out) ?? [])[1];
  expect(p, r.status === 0 && w1, `a worker start: ${r.status} ${first(r)}`);
  fixtureSession(sess, {cwd: wt, reference: w1, state: {label: {mode: 'GOVERNED', target: 'change add-x', action: 'execute.worker'}, profile: 'worker', unit: '1.1'}});
  stub.set({agents: {...stub.data().agents, [w1]: {...stub.data().agents[w1], status: 'idle'}}});
  r = start([...wk, '--unit', '1.1']);
  expect(p, has(r, 'overlap') && new RegExp(w1).test(r.out), `overlap: ${r.out.split('\n')[1]}`);
  r = start([...wk, '--unit', '1.2']);
  expect(p, r.status === 0 && stub.data().workspaces.length === 1, `a second unit, in the workspace found: ${r.status} ${first(r)}`);
  // --replaces closes the replaced session once the new one has started.
  r = start([...wk, '--unit', '1.1', '--replaces', w1]);
  expect(p, r.status === 0 && /replaced session: closed/.test(r.out) && stub.data().agents[w1].archived, `--replaces: ${r.out}`);
  // C6 D9 return 1: a second executor start closes the open idle executor first (agent-1, made above), so one runs at a time
  stub.set({agents: {...stub.data().agents, 'agent-1': {...stub.data().agents['agent-1'], status: 'idle'}}});
  r = start([...ok, '--unit', 'u2']);
  expect(p, r.status === 0 && /closed earlier executor: agent-1 closed \(replaced by a restart: /.test(r.out) && stub.data().agents['agent-1'].archived, `a second executor: ${r.out}`);
  // A failed place check: the session is stopped and closed, nothing is delivered.
  stub.set({cwdOverride: primary});
  const n0 = stub.calls().length;
  r = start([...wk, '--unit', '1.3']);   // a worker: the executor started above is in a turn (C6 D9)
  const after = stub.calls().slice(n0).map(c => c[0]), newest = Object.keys(stub.data().agents).at(-1);
  expect(p, r.status === 1 && has(r, 'place-mismatch') && stub.data().agents[newest].archived && !after.includes('send') && after.slice(after.lastIndexOf('inspect')).filter(c => !['inspect'].includes(c)).join(',') === 'stop,archive',
    `a failed place check: ${first(r)} ${after.join(',')}`);
  stub.set({cwdOverride: null});
  // Planner and idea sessions run in the primary checkout, in the target's workspace; two workspaces with one title refuse.
  r = start(['--profile', 'planner', '--target', 'idea new-thing', '--action', 'idea.intent', '--approval', 'y']);
  d = stub.data();
  expect(p, r.status === 0 && d.workspaces.some(w => w.name === 'idea new-thing' && w.cwd === primary), `idea planner: ${first(r)} ${r.out.split('\n')[3]}`);
  stub.set({workspaces: [...d.workspaces, {...d.workspaces.find(w => w.name === 'idea new-thing'), workspaceId: 'wks_dup'}]});
  r = start(['--profile', 'worker', '--target', 'idea new-thing', '--action', 'idea.research', '--approval', 'y']);
  expect(p, has(r, 'place-ambiguous') && /wks_dup/.test(r.out), `two workspaces share a title: ${r.out.split('\n')[1]}`);
  // A session with no target: the title, the task marked, in the folder's own workspace (the title-only fix, evidence 8.3).
  // With none on the folder (a target's workspace there does not count), refused place-not-registered and nothing made.
  writeFileSync(join(dir, 'task.txt'), 'Count the files.\n');
  const titledArgs = ['--profile', 'worker', '--title', 'count files', '--task-file', join(dir, 'task.txt'), '--task-by', 'owner', '--approval', 'y'];
  const nAgents = Object.keys(stub.data().agents).length, nWs = stub.data().workspaces.length;
  r = start(titledArgs);
  expect(p, has(r, 'place-not-registered') && Object.keys(stub.data().agents).length === nAgents && stub.data().workspaces.length === nWs, `a titled session, no workspace on the folder: ${first(r)}`);
  stub.set({workspaces: [...stub.data().workspaces, {workspaceId: 'wks_folder', project: 'primary', name: 'primary', isolation: 'local', cwd: primary}]});
  r = start(titledArgs);
  const titled = Object.values(stub.data().agents).at(-1);
  expect(p, r.status === 0 && titled.name === 'count files' && titled.workspace === 'wks_folder' && titled.sent[0].includes('task (written by the owner):\nCount the files.'), `a titled session: ${first(r)}`);
  return p;
});

// Group 3: a launch whose outcome is unknown (design D4): hung, killed, noisy; the marker; two attempts at most.
await group(3, 'start: a hung, killed or noisy launch, uncertain with the marker, two attempts at most', async () => {
  const p = [], dir = join(TMP, 'g3'), {primary} = scratchRepo(dir), tmp = join(dir, 'tmp'); mkdirSync(tmp);
  const run = (mode, extra = {}) => {
    const stub = stubPaseo(join(dir, `paseo-${JSON.stringify(mode).replace(/\W/g, '')}`), {run: mode});
    const r = node('bin/session.mjs', ['start', '--profile', 'planner', '--target', 'idea one', '--action', 'idea.intent', '--approval', 'y'],
      {env: {HOME: dir, TMPDIR: tmp, OSGK_PASEO_CLI: stub.bin, PASEO_AGENT_ID: 'c', OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0', OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '400', ...extra}, cwd: primary});
    return {r, d: stub.data(), runs: stub.calls().filter(c => c[0] === 'run').length};
  };
  let x = run('hang');
  expect(p, x.r.status === 1 && x.r.out.startsWith('uncertain\nmarker: ') && x.runs === 2 && /two attempts failed/.test(x.r.out) && /packet \(for the owner/.test(x.r.out), `a hung launch: ${first(x.r)} runs ${x.runs}`);
  x = run('hang-create');
  expect(p, x.r.status === 0 && x.runs === 1 && /^reference: agent-1$/m.test(x.r.out), `a launch killed after it made the session is adopted by its marker: ${first(x.r)}`);
  x = run('noise-create');
  expect(p, x.r.status === 0 && x.runs === 1, `a noisy failed launch that made the session: ${first(x.r)}`);
  x = run('twin-create');
  expect(p, x.r.status === 1 && x.r.out.startsWith('uncertain') && /2 sessions carry the marker/.test(x.r.out) && x.runs === 1, `two sessions with the marker: ${first(x.r)}`);
  x = run(['error', 'ok']);
  expect(p, x.r.status === 0 && x.runs === 2, `a launch that failed before a reference is tried once more: ${first(x.r)} runs ${x.runs}`);
  x = run('error');
  expect(p, x.r.status === 1 && x.runs === 2 && x.r.out.startsWith('uncertain'), `two attempts at most: runs ${x.runs}`);
  return p;
});

// A world for return, send, wait and close: a scratch repository, a stub, a sessions folder and sessions in both.
function world(name) {
  const dir = join(TMP, name), repo = scratchRepo(dir), tmp = join(dir, 'tmp'), sess = join(dir, 'sessions'), home = join(dir, 'home');
  for (const d of [tmp, sess, home]) mkdirSync(d, {recursive: true});
  const stub = stubPaseo(join(dir, 'paseo'));
  const env = {HOME: home, TMPDIR: tmp, PI_CODING_AGENT_SESSION_DIR: sess, OSGK_PASEO_CLI: stub.bin, OSGK_SESSION_COST_MIB: '0', OSGK_SESSION_RESERVE_MIB: '0',
    OSGK_SESSION_PRESSURE_LIMIT: '100', OSGK_PASEO_TIMEOUT_MS: '5000', OSGK_IDLE_WAIT_MS: '300', PATH: process.env.PATH};
  // agent(id, {cwd, status, state, reply, error}): a session in the stub and, with a state, its record.
  const agent = (id, {cwd = repo.primary, status = 'idle', state = null, reply = null, error = false, profile} = {}) => {
    const d = stub.data(), st = state ?? {};
    d.agents[id] = {id, name: st.label ? `${st.profile} · ${st.label.action} · ${st.label.target}` : id, cwd, status, provider: 'pi', model: 'm', thinking: 'low',
      labels: st.label ? {'osgk-target': st.label.target.replace(/ /g, '-'), 'osgk-profile': st.profile} : {}};
    stub.set({agents: d.agents});
    if (state) {
      const fdir = join(sess, cwd.replace(/[/]/g, '-')); mkdirSync(fdir, {recursive: true});
      const lines = [{type: 'session', version: 3, id, timestamp: '2026-11-18T00:00:00.000Z', cwd},
        {type: 'custom', customType: 'osgk.session', id: 'e1', parentId: null, data: {schema: 'osgk-session/v1', reference: id, ...state}},
        {type: 'message', id: 'e2', parentId: 'e1', message: {role: 'user', content: 'go'}},
        ...(reply ? [{type: 'message', id: 'e3', parentId: 'e2', message: {role: 'assistant', content: [{type: 'text', text: reply}], ...(error ? {stopReason: 'error'} : {})}}] : [])];
      writeFileSync(join(fdir, `x_${id}.jsonl`), lines.map(l => JSON.stringify(l)).join('\n') + '\n');
    }
  };
  const op = (who, args, cwd = repo.wt, extra = {}) => node('bin/session.mjs', args, {env: {...env, PASEO_AGENT_ID: who, ...extra}, cwd, inProc: inProcFor(args)});
  return {dir, repo, tmp, sess, stub, env, agent, op};
}
const planner = t => ({label: {mode: 'GOVERNED', target: t, action: 'review.delivery'}, profile: 'planner', startedBy: null});
const execState = (t, by) => ({label: {mode: 'GOVERNED', target: t, action: 'change.execute'}, profile: 'executor', startedBy: by});

// Group 4: return (design D5's table, D7's four steps).
await group(4, 'return: each row of the table, across worktrees, to the starter, to another repository, the four steps', async () => {
  const p = [], A = await imp('bin/lib/session-adapter.mjs'), S = await imp('bin/session.mjs');
  let w = world('g4a');
  w.agent('plan-1', {state: planner('change add-x')}); w.agent('exec-1', {cwd: w.repo.wt, status: 'running', state: execState('change add-x', 'plan-1')});
  let r = w.op('exec-1', ['return', '--target', 'change add-x']);
  const tip = g(w.repo.primary, 'rev-parse', 'change/add-x').stdout.trim();
  expect(p, r.status === 0 && r.out.startsWith('delivered') && w.stub.data().agents['plan-1'].sent?.[0].startsWith('[osgk session return] from exec-1') && w.stub.data().agents['plan-1'].sent[0].includes(`result: commit ${tip}`), `delivered across worktrees: ${first(r)}`);
  expect(p, A.marked('exec-1', 'returned', {TMPDIR: w.tmp}), 'the return marker is not written');
  // running with busy: queued, the file waits.
  w.stub.set({agents: {...w.stub.data().agents, 'plan-1': {...w.stub.data().agents['plan-1'], status: 'running', sent: []}}});
  A.mark('plan-1', 'busy', '', {TMPDIR: w.tmp});
  r = w.op('exec-1', ['return', '--target', 'change add-x']);
  expect(p, r.status === 0 && r.out.startsWith('queued') && A.deliveries('plan-1', {TMPDIR: w.tmp}).length === 1 && !w.stub.data().agents['plan-1'].sent.length, `queued: ${first(r)}`);
  // running, busy gone, the harness never reports idle: put back, queued with the note.
  A.unmark('plan-1', 'busy', {TMPDIR: w.tmp});
  for (const f of A.deliveries('plan-1', {TMPDIR: w.tmp})) rmSync(f);
  r = w.op('exec-1', ['return', '--target', 'change add-x']);
  expect(p, r.out.startsWith('queued') && /did not report the session idle/.test(r.out) && A.deliveries('plan-1', {TMPDIR: w.tmp}).length === 1, `not idle in time: ${r.out.split('\n').slice(0, 3).join(' | ')}`);
  for (const f of A.deliveries('plan-1', {TMPDIR: w.tmp})) rmSync(f);
  // running, busy gone, idle within the wait (time passed in): delivered.
  let t = 0, polls = 0;
  const c = {now: () => t, sleep: ms => { t += ms; if (++polls === 3) w.stub.set({agents: {...w.stub.data().agents, 'plan-1': {...w.stub.data().agents['plan-1'], status: 'idle'}}}); }};
  const q = S.deliverOrQueue('plan-1', {packet: 'P', from: 'exec-1', kind: 'return'}, {...w.env, OSGK_IDLE_WAIT_MS: '30000'}, c);
  expect(p, q.result === 'delivered' && w.stub.data().agents['plan-1'].sent.at(-1) === 'P' && !A.deliveries('plan-1', {TMPDIR: w.tmp}).length, `idle in time: ${JSON.stringify(q)}`);
  // The extension took the file first: the rename fails, queued, nothing sent by return.
  const path = A.queueDelivery('plan-1', {packet: 'Q'}, {TMPDIR: w.tmp}); const taken = A.take(path);
  expect(p, taken && A.take(path) === null, 'a delivery file can be taken twice');
  // self: the caller is the planner.
  r = w.op('plan-1', ['return', '--target', 'change add-x'], w.repo.primary);
  expect(p, r.out.startsWith('self'), `self: ${r.out.split('\n').slice(0,3).join(' | ')}`);
  // two planners claim the target.
  w.agent('plan-2', {state: planner('change add-x')});
  r = w.op('exec-1', ['return', '--target', 'change add-x']);
  expect(p, r.status === 1 && r.out.startsWith('left-in-records') && /more than one session claims/.test(r.out) && /packet:/.test(r.out), `two planners: ${first(r)}`);
  // to the starter, with no target; and the starter closed.
  w = world('g4b');
  w.agent('starter-1', {state: {label: null, profile: 'worker', startedBy: null}}); w.agent('work-1', {state: {label: null, profile: 'worker', startedBy: 'starter-1'}});
  writeFileSync(join(w.dir, 'r.txt'), 'done: 3 files\n');
  r = w.op('work-1', ['return', '--text-file', join(w.dir, 'r.txt'), '--by', 'agent']);
  expect(p, r.out.startsWith('delivered') && w.stub.data().agents['starter-1'].sent?.[0].includes('task (written by the agent):\ndone: 3 files'), `to the starter: ${r.out.split('\n').slice(0,3).join(' | ')}`);
  w.stub.set({agents: {...w.stub.data().agents, 'starter-1': {...w.stub.data().agents['starter-1'], archived: true}}});
  r = w.op('work-1', ['return']);
  expect(p, r.out.startsWith('left-in-records') && /is closed/.test(r.out), `starter closed: ${first(r)}`);
  // the starter closed, and the caller's label names a target: the return goes to that target's planner (Sb D2)
  w.agent('work-2', {state: {label: {mode: 'GOVERNED', target: 'idea one', action: 'research.execute'}, profile: 'worker', startedBy: 'starter-1'}});
  r = w.op('work-2', ['return']);
  expect(p, r.out.startsWith('left-in-records') && /no planner session of idea one is open/.test(r.out) && /^target: idea one$/m.test(r.out.slice(r.out.indexOf('packet'))), `starter closed, a labelled target (the packet names it, Change Review RF5): ${r.out.split('\n').slice(0, 3).join(' | ')}`);
  w.agent('lone-1', {state: {label: null, profile: 'worker', startedBy: null}});
  expect(p, w.op('lone-1', ['return']).out.startsWith('left-in-records'), 'no starter recorded');
  // another repository: its planner session is not counted for this one (task 2.1), so the return is left in the records as with no planner open.
  w = world('g4c'); const other = scratchRepo(join(w.dir, 'other'));
  w.agent('plan-o', {cwd: other.primary, state: planner('change add-x')}); w.agent('exec-o', {cwd: w.repo.wt, state: execState('change add-x', 'plan-o')});
  r = w.op('exec-o', ['return', '--target', 'change add-x']);
  expect(p, r.out.startsWith('left-in-records') && /no planner session of change add-x is open/.test(r.out), `another repository: ${first(r)} ${r.out.split('\n')[1]}`);
  w = world('g4d');
  w.agent('plan-1', {state: planner('change add-x')}); w.agent('exec-1', {cwd: w.repo.wt, state: execState('change add-x', 'plan-1')});
  w.stub.set({fail: 'send'});
  r = w.op('exec-1', ['return', '--target', 'change add-x']);
  expect(p, r.out.startsWith('left-in-records') && /refused the delivery/.test(r.out), `the harness refuses: ${first(r)}`);
  w.stub.set({fail: null});
  // Sb D2 (IF-4, Automated Evidence 4): the closed planner session is brought back with the packet, its closing mark removed.
  const archive = id => w.stub.set({agents: {...w.stub.data().agents, [id]: {...w.stub.data().agents[id], archived: true, status: 'closed'}}});
  archive('plan-1'); A.mark('plan-1', 'closing', '', w.env);
  r = w.op('exec-1', ['return', '--target', 'change add-x', '--action', 'review.delivery']);
  expect(p, r.out.startsWith('reopened') && !w.stub.data().agents['plan-1'].archived && w.stub.data().agents['plan-1'].sent?.at(-1).startsWith('[osgk session return] from exec-1') && !A.marked('plan-1', 'closing', w.env), `reopened: ${first(r)}`);
  // the reopen fails (the session stays closed after the delivery): a fresh one starts, the failure in its reason
  archive('plan-1'); w.stub.set({sticky: ['plan-1']});
  let n0 = Object.keys(w.stub.data().agents).length;
  r = w.op('exec-1', ['return', '--target', 'change add-x', '--action', 'review.delivery', '--approval', 'yes, a new planner']);
  expect(p, r.out.startsWith('started-fresh') && Object.keys(w.stub.data().agents).length === n0 + 1, `reopen fails, then fresh: ${first(r)}`);
  { const ref = (r.out.match(/^started-fresh (\S+)/m) ?? r.out.match(/reference: (\S+)/) ?? [])[1], st = ref ? A.pendingRequests(ref, w.env).at(-1)?.state : null;
    expect(p, /^fresh, the closed planner session plan-1 could not be reopened: /.test(st?.pendingContext ?? ''), `the failed reopen's line is not stored for the fresh session's first commit (D4 step 3, RF5): ${ref} ${JSON.stringify(st?.pendingContext)}`); }
  w.stub.set({sticky: []});
  // no earlier session (plan-1 and the fresh one gone from the harness and their records): fresh
  { const ag = w.stub.data().agents; for (const id of Object.keys(ag)) if (id !== 'exec-1') delete ag[id]; w.stub.set({agents: ag}); }
  // the effectively new correction: a fresh one, the closed one left closed
  w.agent('plan-n', {state: planner('change add-x')}); archive('plan-n');
  mkdirSync(join(w.repo.wt, 'openspec/changes/add-x'), {recursive: true});
  writeFileSync(join(w.repo.wt, 'openspec/changes/add-x/ledger.md'), 'entry: 7\nkind: review disposition\nrecord: change-ledger\naction: review.dispose\nroute: revise meaning\nauthority: owner: "plan-n can go"\ncoverage: effectively new\n\nbody\n');
  g(w.repo.wt, 'add', '-A'); g(w.repo.wt, 'commit', '-qm', 'ledger');
  n0 = Object.keys(w.stub.data().agents).length;
  r = w.op('exec-1', ['return', '--target', 'change add-x', '--action', 'change.propose', '--approval', 'yes, plan-n can go']);
  expect(p, r.out.startsWith('started-fresh') && w.stub.data().agents['plan-n'].archived && !w.stub.data().agents['plan-n'].sent && Object.keys(w.stub.data().agents).length === n0 + 1, `effectively new, then fresh: ${first(r)}`);
  { const ag = w.stub.data().agents; for (const id of Object.keys(ag)) if (id !== 'exec-1') delete ag[id]; w.stub.set({agents: ag}); }
  // no planner open: started-fresh by start's checks; refused by the launch decision: left-in-records with the packet.
  // no planner open and no --action: left-in-records with the reason, and nothing started (escalation after task 9.5).
  const before = Object.keys(w.stub.data().agents).length;
  r = w.op('exec-1', ['return', '--target', 'change add-x', '--approval', 'yes, a new planner']);
  expect(p, r.out.startsWith('left-in-records') && /no --action names the action/.test(r.out) && Object.keys(w.stub.data().agents).length === before, `no planner, no --action: ${first(r)}`);
  r = w.op('exec-1', ['return', '--target', 'change add-x', '--action', 'review.delivery']);
  expect(p, r.out.startsWith('left-in-records') && /launch-not-approved/.test(r.out) && /packet:/.test(r.out), `fresh start not approved: ${first(r)}`);
  r = w.op('exec-1', ['return', '--target', 'change add-x', '--action', 'review.delivery', '--approval', 'yes, a new planner']);
  const fresh = Object.values(w.stub.data().agents).find(a => a.prompt && a.cwd === w.repo.primary);
  expect(p, r.status === 0 && r.out.startsWith('started-fresh') && fresh?.sent?.[0].startsWith('[osgk session return] from exec-1'), `started-fresh: ${r.out.split('\n').slice(0, 2).join(' | ')}`);
  return p;
});

// Group 6: the extension (design D7, D8) with a fake Pi, and the internal `settled` against the stub.
await group(6, 'the extension: first state, busy, deliveries once and in order, the interleavings, the notice and its suppressions', async () => {
  const p = [], A = await imp('bin/lib/session-adapter.mjs'), S = await imp('bin/session.mjs'), X = (await imp('pi/session-store.js'));
  const w = world('g6'), E = {TMPDIR: w.tmp}, env = {...w.env};
  const set = (id, x) => w.stub.set({agents: {...w.stub.data().agents, [id]: {...w.stub.data().agents[id], ...x}}});
  // A fake Pi that records which of its members the extension touches.
  const fakePi = () => {
    const h = {}, used = new Set(), calls = [];
    const api = {on: (n, f) => { h[n] = f; }, appendEntry: (...a) => calls.push(['appendEntry', ...a]), setSessionName: (...a) => calls.push(['setSessionName', ...a]),
      sendUserMessage: (...a) => calls.push(['sendUserMessage', ...a]), exec: async (...a) => { calls.push(['exec', ...a]); return {code: 0}; }};
    const pi = new Proxy(api, {get: (t, k) => { used.add(k); return t[k]; }});
    return {pi, h, used, calls};
  };
  const ctx = entries => ({sessionManager: {getSessionId: () => 'x', getEntries: () => entries, getSessionFile: () => '/f.jsonl'}});
  let f = fakePi(); X.default(f.pi, {...E, PASEO_AGENT_ID: 'w-1'}, {node: 'NODE', script: 'SCRIPT'});
  await f.h.session_start({}, ctx([]));
  expect(p, f.calls.some(c => c[0] === 'appendEntry' && c[2].reference === 'w-1' && c[2].label === null), 'no first state is stored for a session that has none');
  f = fakePi(); X.default(f.pi, {...E, PASEO_AGENT_ID: 'w-1'}, {node: 'NODE', script: 'SCRIPT'});
  await f.h.session_start({}, ctx([{type: 'custom', customType: 'osgk.session', data: {}}]));
  expect(p, !f.calls.some(c => c[0] === 'appendEntry'), 'a first state is stored over an existing one');
  A.mark('w-1', 'returned', 'x', E);
  await f.h.before_agent_start({prompt: '[osgk session start] from boss\nx'}, ctx([]));
  expect(p, A.isBusy('w-1', E) && !A.marked('w-1', 'returned', E), 'busy is not written, or the last turn\'s return marker is kept');
  await f.h.agent_settled({aborted: false}, ctx([]));
  const ex = f.calls.find(c => c[0] === 'exec');
  expect(p, !A.isBusy('w-1', E) && ex && /nohup 'NODE' 'SCRIPT' 'settled' 'w-1' '\/f\.jsonl' 'packet' 'ended'/.test(ex[2][1]) && A.marked('w-1', 'settling', E), `settle: ${JSON.stringify(ex)}`);
  A.unmark('w-1', 'settling', E);
  f.calls.length = 0;
  await f.h.before_agent_start({prompt: 'the owner types'}, ctx([])); await f.h.agent_settled({}, ctx([]));
  expect(p, !f.calls.some(c => c[0] === 'exec'), 'a turn the owner started runs settled');
  A.queueDelivery('w-1', {packet: 'P'}, E);
  await f.h.before_agent_start({prompt: 'the owner types'}, ctx([])); await f.h.agent_settled({}, ctx([]));
  expect(p, f.calls.some(c => c[0] === 'exec'), 'a waiting delivery does not run settled');
  for (const x of A.deliveries('w-1', E)) rmSync(x); A.unmark('w-1', 'settling', E);
  expect(p, [...f.used].every(k => ['on', 'appendEntry', 'setSessionName', 'sendUserMessage', 'exec'].includes(k)), `the extension touches ${[...f.used].join(', ')}`);
  // Deliveries: sent once, joined in order; a second settle sends nothing.
  w.agent('plan-1', {state: planner('change add-x')});
  w.agent('w-1', {cwd: w.repo.wt, state: execState('change add-x', 'plan-1'), reply: 'half done'});
  A.queueDelivery('plan-1', {packet: 'first'}, E); A.queueDelivery('plan-1', {packet: 'second'}, E);
  let r = S.doSettled('plan-1', {env});
  expect(p, r.result === 'delivered' && w.stub.data().agents['plan-1'].sent?.join('|') === 'first\n\nsecond' && !A.deliveries('plan-1', E).length, `deliveries: ${JSON.stringify(r)}`);
  r = S.doSettled('plan-1', {env});
  expect(p, r.result === 'nothing' && w.stub.data().agents['plan-1'].sent.length === 1, 'a delivery is sent twice');
  // Interleavings of return's four steps with the extension's two.
  set('plan-1', {status: 'running', sent: []}); A.mark('plan-1', 'busy', '', E);
  let q = S.deliverOrQueue('plan-1', {packet: 'R1'}, env);            // busy seen: queued; then the extension settles
  A.unmark('plan-1', 'busy', E); set('plan-1', {status: 'idle'});
  r = S.doSettled('plan-1', {env});
  expect(p, q.result === 'queued' && r.result === 'delivered' && w.stub.data().agents['plan-1'].sent.join() === 'R1', `return first, settle second: ${q.result} ${r.result}`);
  set('plan-1', {sent: [], status: 'idle'});
  q = S.deliverOrQueue('plan-1', {packet: 'R2'}, env);                // busy gone and idle: return delivers; the settle finds nothing
  r = S.doSettled('plan-1', {env});
  expect(p, q.result === 'delivered' && r.result === 'nothing' && w.stub.data().agents['plan-1'].sent.join() === 'R2', `settle first, return second: ${q.result} ${r.result}`);
  set('plan-1', {status: 'running', sent: []});                        // the harness still reports running after the turn ended
  q = S.deliverOrQueue('plan-1', {packet: 'R3'}, env);
  expect(p, q.result === 'queued' && /did not report/.test(q.note) && A.deliveries('plan-1', E).length === 1, `still running: ${JSON.stringify(q)}`);
  r = S.doSettled('plan-1', {env});
  expect(p, r.result === 'queued' && A.deliveries('plan-1', E).length === 1, `the settle while still running keeps the file: ${JSON.stringify(r)}`);
  set('plan-1', {status: 'idle'}); r = S.doSettled('plan-1', {env});
  expect(p, r.result === 'delivered' && w.stub.data().agents['plan-1'].sent.join() === 'R3', 'the next settle does not deliver the kept packet');
  // The notice: to an idle caller; queued for a running one; each suppression; a closed caller with a target; an aborted turn.
  set('plan-1', {sent: [], status: 'idle'});
  r = S.doSettled('w-1', {byPacket: true, env});
  const n = w.stub.data().agents['plan-1'].sent?.[0] ?? '';
  expect(p, r.result === 'delivered' && n.startsWith('[osgk session notice] from w-1') && n.includes('half done') && n.includes('A notice is not a result.') && n.includes('osgk session read w-1') && n.includes('no second session') === false && n.includes('Do not start a second session'), `notice to an idle caller: ${JSON.stringify(r)}`);
  set('plan-1', {status: 'running', sent: []}); A.mark('plan-1', 'busy', '', E);
  r = S.doSettled('w-1', {byPacket: true, env});
  expect(p, r.result === 'queued' && A.deliveries('plan-1', E).length === 1 && !w.stub.data().agents['plan-1'].sent.length, `notice to a running caller: ${JSON.stringify(r)}`);
  // the caller's wait that returns finished removes the queued notice
  A.unmark('plan-1', 'busy', E); set('plan-1', {status: 'idle'}); set('w-1', {status: 'idle'});
  S.doWait(['w-1'], {env, me: {reference: 'plan-1'}, c: {now: () => 0, sleep: () => {}}});
  expect(p, !A.deliveries('plan-1', E).length, 'the finished wait does not remove the queued notice');
  for (const [mk, why] of [['returned', 'return'], ['closing', 'closed'], ['waiting-plan-1', 'waiting']]) {
    A.mark('w-1', mk, '', E); set('plan-1', {sent: [], status: 'idle'});
    r = S.doSettled('w-1', {byPacket: true, env});
    expect(p, r.result === 'none' && new RegExp(why).test(r.reason) && !w.stub.data().agents['plan-1'].sent.length, `suppressed by ${mk}: ${JSON.stringify(r)}`);
    A.unmark('w-1', mk, E);
  }
  expect(p, S.doSettled('plan-1', {byPacket: true, env}).result === 'none', 'a planner session sends a notice');
  w.agent('lone', {state: {label: null, profile: 'worker', startedBy: null}});
  expect(p, S.doSettled('lone', {byPacket: true, env}).result === 'none', 'a session nobody started sends a notice');
  w.agent('boss', {state: {label: null, profile: 'worker', startedBy: null}}); set('boss', {archived: true});
  w.agent('w-2', {cwd: w.repo.wt, state: execState('change add-x', 'boss'), reply: 'stopped'});
  set('plan-1', {sent: [], status: 'idle'});
  r = S.doSettled('w-2', {byPacket: true, aborted: true, env});
  expect(p, r.result === 'delivered' && r.to === 'plan-1' && /the turn was aborted/.test(w.stub.data().agents['plan-1'].sent?.[0] ?? ''), `closed caller, to the target's planner, aborted: ${JSON.stringify({...r, packet: undefined})}`);
  expect(p, !A.marked('w-2', 'settling', E), 'settling is left behind');
  return p;
});

// Group 7: send, wait, close and branch.
await group(7, 'send, wait (each result, two calls, the ceiling), close (each condition and result), branch', async () => {
  const p = [], A = await imp('bin/lib/session-adapter.mjs'), S = await imp('bin/session.mjs');
  const w = world('g7'), E = {TMPDIR: w.tmp};
  w.agent('me-1', {state: planner('change add-x')});
  w.agent('k-1', {cwd: w.repo.wt, state: execState('change add-x', 'me-1'), reply: 'all done'});
  writeFileSync(join(w.dir, 'm.txt'), 'Also fix the typo.\n');
  // send
  let r = w.op('me-1', ['send', 'k-1', '--text-file', join(w.dir, 'm.txt'), '--by', 'owner'], w.repo.primary);
  expect(p, r.status === 0 && r.out.startsWith('delivered') && w.stub.data().agents['k-1'].sent?.[0].includes("task (written by the owner):\nAlso fix the typo."), `send delivered: ${first(r)}`);
  r = w.op('me-1', ['send', 'k-1', '--target', 'change add-x', '--action', 'change.execute'], w.repo.primary);
  expect(p, r.out.startsWith('not-delivered') && /in a turn/.test(r.out), `send to a running session: ${first(r)}`);
  w.stub.set({agents: {...w.stub.data().agents, 'k-1': {...w.stub.data().agents['k-1'], status: 'idle'}}});
  r = w.op('me-1', ['send', 'k-1', '--target', 'change add-x', '--action', 'change.execute'], w.repo.primary);
  expect(p, r.out.startsWith('delivered') && w.stub.data().agents['k-1'].sent[1].includes('enter the action: ./osgk rule change.execute'), `a route's packet: ${first(r)}`);
  r = w.op('other-9', ['send', 'k-1', '--text-file', join(w.dir, 'm.txt'), '--by', 'agent'], w.repo.primary);
  expect(p, r.status === 1 && r.out.startsWith('refused') && /not-started-by-caller/.test(r.out), `send by another: ${first(r)}`);
  w.stub.set({agents: {...w.stub.data().agents, 'k-1': {...w.stub.data().agents['k-1'], status: 'idle'}}, fail: 'send'});
  r = w.op('me-1', ['send', 'k-1', '--text-file', join(w.dir, 'm.txt'), '--by', 'agent'], w.repo.primary);
  expect(p, r.out.startsWith('not-delivered') && /cannot deliver/.test(r.out), `send the harness refuses: ${first(r)}`);
  w.stub.set({fail: null});
  w.agent('k-gone', {state: execState('change add-x', 'me-1')}); w.stub.set({agents: {...w.stub.data().agents, 'k-gone': {...w.stub.data().agents['k-gone'], archived: true}}});
  expect(p, w.op('me-1', ['send', 'k-gone', '--text-file', join(w.dir, 'm.txt'), '--by', 'agent'], w.repo.primary).out.startsWith('not-delivered'), 'send to a closed session');
  // wait, with time passed in.
  const env = {...w.env};
  let t = 0, hook = () => {};
  const c = {now: () => t, sleep: ms => { t += ms; hook(); }};
  const set = (id, x) => w.stub.set({agents: {...w.stub.data().agents, [id]: {...w.stub.data().agents[id], ...x}}});
  set('k-1', {status: 'running'});
  let sawMark = false;
  hook = () => { sawMark ||= A.marked('k-1', 'waiting-me-1', E); if (t >= 60000) set('k-1', {status: 'idle'}); };
  A.queueDelivery('me-1', {packet: 'N', from: 'k-1', kind: 'notice'}, E);
  let out = S.doWait(['k-1'], {env, c, me: {reference: 'me-1'}});
  expect(p, out['k-1']?.result === 'finished' && out['k-1'].lastReply === 'all done' && sawMark && !A.marked('k-1', 'waiting-me-1', E), `finished: ${JSON.stringify(out)}`);
  expect(p, !A.deliveries('me-1', E).length, 'the queued notice is not removed by a finished wait');
  // running at the end of a call; continued over a second call, stalled from the first call's record size.
  t = 0; set('k-1', {status: 'running'}); hook = () => {};
  out = S.doWait(['k-1'], {env, c, me: {reference: 'me-1'}, callMs: 4 * 60000});
  expect(p, out['k-1']?.result === 'running', `running: ${JSON.stringify(out)}`);
  out = S.doWait(['k-1'], {env, c, me: {reference: 'me-1'}, callMs: 4 * 60000});
  expect(p, out['k-1']?.result === 'stalled' && t >= 5 * 60000 && t < 8 * 60000, `stalled over two calls at ${t}: ${JSON.stringify(out)}`);
  // two references in one call; a missing session; an error ending.
  w.agent('k-err', {state: execState('change add-x', 'me-1'), reply: 'boom', error: true});
  t = 0; out = S.doWait(['k-err', 'k-none'], {env, c, me: {reference: 'me-1'}});
  expect(p, out['k-err']?.result === 'failed' && /error/.test(out['k-err'].reason) && out['k-none']?.result === 'failed' && /missing/.test(out['k-none'].reason), `two references: ${JSON.stringify(out)}`);
  // the ceiling stops the session.
  A.unmark('k-1', 'wait-me-1.json', E); t = 0; set('k-1', {status: 'running'});
  let grow = 0; hook = () => { const f = join(w.sess, w.repo.wt.replace(/[/]/g, '-'), 'x_k-1.jsonl'); writeFileSync(f, readFileSync(f, 'utf8') + ' '.repeat(++grow)); };
  out = S.doWait(['k-1'], {env, c, me: {reference: 'me-1'}, ceiling: 3});
  expect(p, out['k-1']?.result === 'failed' && /ceiling/.test(out['k-1'].reason) && w.stub.calls().some(x => x[0] === 'stop' && x[1] === 'k-1'), `ceiling: ${JSON.stringify(out)}`);
  hook = () => {};
  // close: each condition and each result.
  set('k-1', {status: 'idle', name: 'executor · change.execute · change add-x'});
  r = w.op('me-1', ['close', 'k-1'], w.repo.primary);
  expect(p, r.status === 0 && r.out.startsWith('closed') && /the caller started it/.test(r.out) && w.stub.data().agents['k-1'].name === 'closed · executor · change.execute · change add-x' && w.stub.data().agents['k-1'].archived, `close, condition 1: ${first(r)}`);
  expect(p, w.op('me-1', ['close', 'k-1'], w.repo.primary).out.startsWith('already-closed'), 'already-closed');
  expect(p, w.op('me-1', ['close', 'k-zzz'], w.repo.primary).out.startsWith('left'), 'left for a missing session');
  // condition 2: a finished executor of the caller's target, named by the target's commits.
  w.agent('k-2', {cwd: w.repo.wt, state: execState('change add-x', 'someone-else')});
  g(w.repo.wt, 'commit', '-q', '--allow-empty', '-m', 'route', '-m', 'Osgk-Target: change/add-x\nOsgk-Session: executor k-2\nOsgk-From: change.execute');
  r = w.op('me-1', ['close', 'k-2'], w.repo.primary);
  expect(p, r.out.startsWith('closed') && /caller's target/.test(r.out), `close, condition 2: ${r.out.split('\n').join(' | ')}`);
  // a running session is refused; --after-wait closes one the caller started.
  w.agent('k-3', {state: execState('change add-x', 'me-1'), status: 'running'});
  r = w.op('me-1', ['close', 'k-3'], w.repo.primary);
  expect(p, r.status === 1 && r.out.startsWith('refused') && /in a turn/.test(r.out), `a running session: ${first(r)}`);
  r = w.op('me-1', ['close', 'k-3', '--after-wait'], w.repo.primary);
  expect(p, r.out.startsWith('closed') && w.stub.calls().some(x => x[0] === 'stop' && x[1] === 'k-3'), `--after-wait: ${first(r)}`);
  // owner-stops-by-turn, task 2.1: a close on the owner's word passes on an owner turn (its time, never its words) of the caller's record.
  const PAST = '2026-11-20T10:00:00.000Z', soon = () => new Date(Date.now() + 120000).toISOString();
  const sayTo = (id, text, at) => { const f = join(w.sess, w.repo.primary.replace(/[/]/g, '-'), `x_${id}.jsonl`), ls = readFileSync(f, 'utf8').trimEnd().split('\n');
    appendFileSync(f, JSON.stringify({type: 'message', id: `m${ls.length}`, parentId: JSON.parse(ls.at(-1)).id, timestamp: at, message: {role: 'user', content: [{type: 'text', text}]}}) + '\n'); };
  sayTo('me-1', 'close stray, and close plan-x, the old planner', PAST);
  // conditions 3 and 4: the owner's words; none holds: refused.
  w.agent('plan-x', {state: planner('change add-x')}); w.agent('stray', {state: {label: null, profile: 'worker', startedBy: 'nobody'}});
  expect(p, w.op('me-1', ['close', 'plan-x'], w.repo.primary).out.startsWith('refused'), 'a planner without the owner\'s words');
  expect(p, w.op('me-1', ['close', 'stray'], w.repo.primary).out.startsWith('refused'), 'no condition holds');
  r = w.op('me-1', ['close', 'stray', '--owner-words', 'yes close stray'], w.repo.primary);
  expect(p, r.out.startsWith('closed') && /owner's words name it/.test(r.out), `condition 4: ${first(r)}`);
  w.stub.set({workspaces: [{workspaceId: 'wks_t', project: 'primary', name: 'change add-x', cwd: w.repo.primary}, {workspaceId: 'wks_main', project: 'primary', name: 'primary', cwd: w.repo.primary}], projects: [{projectId: 'prj_1', name: 'primary', path: w.repo.primary}]});
  r = w.op('me-1', ['close', 'plan-x', '--owner-words', 'close plan-x, the old planner'], w.repo.primary);
  expect(p, r.out.startsWith('closed') && /planner session the owner's words name/.test(r.out) && /workspace: kept: /.test(r.out), `condition 3, workspace kept while me-1 is open: ${r.out.split('\n').join(' | ')}`);
  // the caller itself: closed once its turn ends, by a process that outlives the call; then the workspace is archived.
  set('k-err', {archived: true});
  // a planner closes itself on the owner's turn: given first it passes at once; after a refusal it passes once the owner has answered.
  const refusedSelf = (who, what, args) => { const q = w.op(who, args, w.repo.primary); expect(p, q.out.startsWith('refused') && /self-close-unverified \(owner-action\)/.test(q.out) && !A.marked(who, 'closing', E) && !w.stub.data().agents[who].archived, `self-close ${what}: ${first(q)}`); return q; };
  w.agent('me-4', {state: planner('change add-x')}); sayTo('me-4', 'close this planner', PAST);
  let q = w.op('me-4', ['close', '--owner-words', 'yes'], w.repo.primary);
  expect(p, q.out.startsWith('closed') && /once this turn ends/.test(q.out) && A.marked('me-4', 'closing', E), `2.1 (a) a direction given first, no ask outstanding, words "yes": ${first(q)}`);
  w.agent('me-5', {state: planner('change add-x')});
  refusedSelf('me-5', 'with no words', ['close']);
  q = refusedSelf('me-5', 'with no owner turn yet', ['close', '--owner-words', 'yes']);
  expect(p, /Ask the owner: close this planner session/.test(q.out) && /me-5/.test(q.out) && !!A.readMark('me-5', 'owner-asked', E)?.['close-me-5'], `2.1 (b) the refusal asks, naming the session, and records the ask: ${q.out.split('\n').join(' | ')}`);
  sayTo('me-5', '[osgk session ab12cd34 from executor] yes close me-5 now', soon());
  refusedSelf('me-5', 'after the ask, with only a kit message since', ['close', '--owner-words', 'yes']);
  sayTo('me-5', 'ok, close it', soon());
  q = w.op('me-5', ['close', '--owner-words', 'ok, close it'], w.repo.primary);
  expect(p, q.out.startsWith('closed') && A.readMark('me-5', 'owner-asked', E)?.['close-me-5'] === undefined, `2.1 (b) after an owner message: closed, and the ask is cleared: ${first(q)}`);
  // closing another planner: refused with an ask, closed after an owner turn
  w.agent('plan-y', {state: planner('change other')}); w.agent('me-6', {state: planner('change add-x')});
  q = w.op('me-6', ['close', 'plan-y', '--owner-words', 'close it'], w.repo.primary);
  expect(p, q.out.startsWith('refused') && /not-closable \(owner-action\)/.test(q.out) && /Ask the owner/.test(q.out) && !w.stub.data().agents['plan-y'].archived, `2.1 (c) another planner, no owner turn: ${first(q)}`);
  sayTo('me-6', 'yes, close it', soon());
  q = w.op('me-6', ['close', 'plan-y', '--owner-words', 'close it'], w.repo.primary);
  expect(p, q.out.startsWith('closed') && w.stub.data().agents['plan-y'].archived, `2.1 (c) another planner after an owner turn: ${first(q)}`);
  set('me-6', {archived: true});
  r = w.op('me-1', ['close'], w.repo.primary);
  expect(p, r.out.startsWith('refused') && /self-close-unverified/.test(r.out), `no words: ${first(r)}`);
  r = w.op('me-1', ['close', '--owner-words', 'Yes, close me-1 now'], w.repo.primary);
  let closedSelf = false;
  for (let i = 0; i < 40 && !closedSelf; i++) { spawnSync('sleep', ['0.25']); closedSelf = !!w.stub.data().agents['me-1'].archived; }
  expect(p, r.out.startsWith('closed') && /once this turn ends/.test(r.out) && closedSelf && A.marked('me-1', 'closing', E), `the caller itself: ${first(r)} ${closedSelf}`);
  let archivedWs = false;
  for (let i = 0; i < 20 && !archivedWs; i++) { spawnSync('sleep', ['0.25']); archivedWs = !!w.stub.data().workspaces[0].archived; }
  expect(p, archivedWs, 'the target\'s workspace is not archived when its planner closes with nothing left open');
  // an unlabelled open agent in the target's workspace: nothing is archived, and the reason is given (L7, RF5).
  w.stub.set({workspaces: w.stub.data().workspaces.map(x => ({...x, archived: false}))});
  w.agent('loose'); set('loose', {workspace: 'wks_t'});
  let ar = A.archiveTargetWorkspaces('change add-x', w.repo.primary, w.env);
  expect(p, ar.archived.length === 0 && /loose/.test(ar.left ?? '') && !w.stub.data().workspaces[0].archived, `an unlabelled open agent: ${JSON.stringify(ar)}`);
  set('loose', {archived: true});
  ar = A.archiveTargetWorkspaces('change add-x', w.repo.primary, w.env);
  expect(p, ar.archived.includes('wks_t') && !ar.left, `archived once the agent is closed: ${JSON.stringify(ar)}`);
  // task 3.6a item 5: the only workspace on the primary checkout is the folder's own (renamed by an earlier kit); it is never archived
  w.stub.set({workspaces: [{workspaceId: 'wks_t', project: 'primary', name: 'change add-x', cwd: w.repo.primary}]});
  ar = A.archiveTargetWorkspaces('change add-x', w.repo.primary, w.env);
  expect(p, ar.archived.length === 0 && /folder's own workspace/.test(ar.left ?? '') && !w.stub.data().workspaces[0].archived, `the folder's own workspace: ${JSON.stringify(ar)}`);
  // branch: start's refusals first; then cannot-branch with the packet.
  w.agent('b-1', {cwd: w.repo.wt, state: execState('change add-x', 'boss')});
  r = w.op('boss', ['branch', 'b-1', '--target', 'change add-x', '--action', 'change.execute']);
  expect(p, r.out.startsWith('refused') && /launch-not-approved/.test(r.out), `branch refused by start's checks: ${first(r)}`);
  r = w.op('boss', ['branch', 'b-1', '--target', 'change add-x', '--action', 'change.execute', '--approval', 'y', '--unit', 'b']);
  expect(p, r.status === 1 && r.out.startsWith('cannot-branch') && /\[osgk session start\]/.test(r.out), `cannot-branch: ${r.out.split('\n').slice(0, 2).join(' | ')}`);
  return p;
});

// Group 8: the overview, from a scratch repository with two ideas and two changes (and one merged change, not listed).
await group(8, 'the overview: two ideas and two changes, the status from the ledger, the planner session, nothing stored', async () => {
  const p = [], R = await imp('bin/lib/records.mjs'), F = await imp('bin/lib/framework.mjs'), cat = R.catalogue();
  const w = world('g8'), repo = w.repo.primary;
  const doc = F.load(K), act = doc.actions.find(a => a.routes.some(r => r.to && doc.actions.some(b => b.id === r.to))), route = act.routes.find(r => doc.actions.some(b => b.id === r.to));
  const spec = (record, kind, target, extra = {}) => ({record, kind, target, fields: {action: act.id, route: route.name, date: '2026-11-01', session: 's', source: 'x', purpose: 'y', authority: 'none needed', base: 'abc1234', summary: 'one line'},
    props: Object.fromEntries(cat.def(record, kind).props.map(q => [q.name, q.values[0] ?? 'v'])), ...extra});
  const put = (branch, path, text) => { g(repo, 'checkout', '-q', branch); mkdirSync(join(repo, dirname(path)), {recursive: true}); writeFileSync(join(repo, path), text); g(repo, 'add', '.'); g(repo, 'commit', '-qm', `add ${path}`); g(repo, 'checkout', '-q', 'main'); };
  g(repo, 'worktree', 'remove', '--force', w.repo.wt);
  // "no default branch" needs no origin/HEAD either: a host whose init.defaultBranch is main gives the bare remote a HEAD
  // of its own, and the fetch then records origin/HEAD (design D4: the group builds the state it reads).
  if (spawnSync('git', ['-C', repo, 'symbolic-ref', '-q', 'refs/remotes/origin/HEAD']).status === 0) g(repo, 'remote', 'set-head', 'origin', '--delete');
  const onBranch = g(repo, 'symbolic-ref', '--short', 'HEAD').stdout.trim(); g(repo, 'checkout', '-q', '--detach');   // R2b D2.9: a detached primary checkout gives no default
  let r = w.op('anyone', ['find'], repo);
  expect(p, r.status === 1 && /^records-unreadable \(stop\): .*default branch unknown/.test(r.err), `no default branch: ${first(r)}`);
  g(repo, 'checkout', '-q', onBranch);
  g(repo, 'remote', 'set-head', 'origin', 'main');
  let led = R.appendEntry(cat, null, {...spec('change-ledger', 'origin', {change: 'add-x'}), props: {...spec('change-ledger', 'origin', {}).props, idea: 'none'}}).text;
  put('change/add-x', 'openspec/changes/add-x/ledger.md', led);
  g(repo, 'branch', 'change/add-y'); put('change/add-y', 'openspec/changes/add-y/proposal.md', 'p\n');
  g(repo, 'branch', 'change/old'); put('change/old', 'old.txt', 'o\n'); g(repo, 'merge', '-q', '--no-edit', 'change/old'); g(repo, 'push', '-q', 'origin', 'main');
  g(repo, 'checkout', '-q', '--orphan', 'ideas'); g(repo, 'rm', '-rqf', '.'); g(repo, 'commit', '-q', '--allow-empty', '-m', 'ideas'); g(repo, 'checkout', '-q', 'main');
  for (const slug of ['one-a', 'two-b']) put('ideas', `ideas/${slug}/idea.md`, R.appendEntry(cat, null, {...spec('idea', 'intent', {idea: slug}), props: {}}).text);
  w.agent('plan-x', {state: planner('change add-x'), reply: 'waiting for review'});
  const before = spawnSync('find', [w.tmp, w.sess, '-type', 'f'], {encoding: 'utf8'}).stdout;
  r = w.op('anyone', ['find', '--json'], repo);
  let v = null; try { v = JSON.parse(r.out); } catch {}
  const names = v?.entries.map(e => `${e.kind} ${e.name}`).sort().join(', ');
  expect(p, r.status === 0 && names === 'change add-x, change add-y, idea one-a, idea two-b', `the entries: ${names ?? first(r)}`);
  const x = v?.entries.find(e => e.name === 'add-x'), y = v?.entries.find(e => e.name === 'add-y');
  expect(p, x?.status === route.to && y?.status === 'no route recorded', `the status: ${x?.status} / ${y?.status}`);
  expect(p, x?.planner?.reference === 'plan-x' && x.planner.lastReply === 'waiting for review' && x.planner.state === 'idle' && y?.planner === null && y.plannerNote === 'no planner session is open', `the planner session: ${JSON.stringify(x?.planner)}`);
  expect(p, v?.repository === repo, `the repository: ${v?.repository}`);
  r = w.op('anyone', ['find'], repo);
  expect(p, r.status === 0 && /^repository: /.test(r.out) && /open with: plan-x/.test(r.out) && /Contract \(framework\.md, command session\)/.test(r.out), `the text: ${first(r)}`);
  expect(p, spawnSync('find', [w.tmp, w.sess, '-type', 'f'], {encoding: 'utf8'}).stdout === before, 'the overview stored something');
  return p;
});

// Group 5: model-roles and the launch decision (design D3).
await group(5, 'model-roles and the launch decision: layers, tiers, references, refusals, settings, v1 shapes', async () => {
  const p = [], M = await imp('bin/lib/model-roles.mjs'), O = await imp('bin/lib/session-ops.mjs'), A = await imp('bin/lib/session-adapter.mjs');
  const kit = readFileSync(join(K, 'config/model-roles.yaml'), 'utf8');
  const L = (...more) => M.loadRoles({layers: [{layer: 'kit', where: 'kit', text: kit}, ...more]});
  const pair = (l, prof, tier) => M.resolvePair(l, M.roleFor(l, prof), tier);
  // The kit's defaults and the profiles they serve.
  let l = L();
  for (const [prof, model, th] of [['planner', 'opus', 'low'], ['reviewer', 'opus', 'low'], ['stage-1-change-review', 'opus', 'low'], ['stage-1-plan-review', 'opus', 'medium'], ['worker', 'sonnet', 'medium'], ['executor', 'sonnet', 'medium']]) {
    const r = pair(l, prof);
    expect(p, r.ok && r.pair.model.includes(model) && r.pair.thinking === th && r.layer === 'kit', `kit default for ${prof}: ${JSON.stringify(r)}`);
  }
  expect(p, pair(l, 'planner', 'first-line').pair?.thinking === 'medium' && pair(l, 'worker', 'first-line').pair?.model.includes('opus'), 'first-line tiers');
  const ex = pair(l, 'worker', 'extraordinary');
  expect(p, ex.ok && ex.role === 'planner' && ex.pair.thinking === 'low', `extraordinary is not the planner's pair: ${JSON.stringify(ex)}`);
  expect(p, !('launch-approval' in l.settings) && l.settings['session-adapter'].value === null && !l.ignored.length, 'the default of the adapter setting; no launch setting');
  // Each layer overrides the one below, by whole tier.
  const host = {layer: 'host', where: 'h', text: 'version: 1\nlaunch-approval: ask-on-escalation\nroles:\n  worker:\n    default:\n      model: m/host\n      thinking: low\n'};
  const proj = {layer: 'project', where: 'p', text: 'version: 1\nroles:\n  worker:\n    default:\n      model: m/project\n      thinking: high\n'};
  const chg = {layer: 'change', where: 'c', text: 'version: 1\nsession-adapter: pi\nroles:\n  worker:\n    default:\n      model: m/change\n      thinking: low\n'};
  expect(p, pair(L(host), 'worker').pair?.model === 'm/host', 'the host layer does not override the kit');
  expect(p, pair(L(host, proj), 'worker').pair?.model === 'm/project', 'the project layer does not override the host');
  l = L(host, proj, chg);
  expect(p, pair(l, 'worker').pair?.model === 'm/change' && pair(l, 'worker').layer === 'change', 'the change layer does not override the project');
  expect(p, pair(l, 'worker', 'first-line').pair?.model.includes('opus') && pair(l, 'worker', 'first-line').layer === 'kit', 'another tier is replaced');
  expect(p, l.usable && l.ignored.join() === 'host', `the old key is ignored and named by its layer: ${l.ignored}`);
  expect(p, M.adapterSetting(l, 'paseo').adapter === 'pi' && /set \(change\)/.test(M.adapterSetting(l, 'paseo').how), 'the adapter setting is not read from the layers');
  expect(p, M.adapterSetting(L(), 'paseo').how === 'detected' && A.detectedAdapter({PASEO_AGENT_ID: 'x'}) === 'paseo' && A.detectedAdapter({}) === null, 'the adapter is not detected when no layer sets it');
  // Refusals: a missing role, a cycle, a malformed layer, an unreadable layer, a bad setting.
  const cyc = {layer: 'host', where: 'h', text: 'version: 1\nroles:\n  worker:\n    default:\n      role: planner\n  planner:\n    default:\n      role: worker\n'};
  expect(p, /cyclic/.test(pair(L(cyc), 'worker').detail ?? ''), 'a cycle is not refused');
  expect(p, pair(L(), 'user-selected').reason === 'no-profile' && M.resolvePair(L(), 'ghost').reason === 'no-profile', 'a missing role is not refused');
  const bad = L({layer: 'project', where: 'p', text: 'version: 1\nroles:\n  worker:\n    default:\n      model: only\n'});
  expect(p, !bad.usable && pair(bad, 'worker').reason === 'no-profile', 'a malformed layer is not refused');
  const unread = L(host, {layer: 'project', where: 'p', error: 'EACCES'});
  expect(p, !unread.usable, 'an unreadable layer is usable');
  expect(p, L({layer: 'host', where: 'h', text: 'version: 1\nlaunch-approval: sometimes\nroles: {}\n'}).usable, 'an unknown value of the old key is not ignored');
  // The layers read from disk: a missing optional file is no fault; the change layer is read at the branch tip.
  const home = join(TMP, 'g5-home'); mkdirSync(join(home, '.config', 'osgk'), {recursive: true});
  writeFileSync(join(home, '.config', 'osgk', 'model-roles.yaml'), host.text);
  const disk = M.loadRoles({kit: K, repo: join(TMP, 'none'), change: 'add-x', env: {HOME: home}, show: () => chg.text});
  expect(p, disk.usable && disk.layers.length === 3 && pair(disk, 'worker').pair?.model === 'm/change', `layers from disk: ${disk.reason} ${disk.layers}`);
  expect(p, M.hostPath({XDG_CONFIG_HOME: '/x', HOME: '/h'}) === '/x/osgk/model-roles.yaml' && M.hostPath({XDG_CONFIG_HOME: 'rel', HOME: '/h'}) === '/h/.config/osgk/model-roles.yaml', 'the host path');
  // v1 shapes: a host file with tiers and no workflows; a change overlay with workflows lists and a change-reviewer role.
  const v1host = {layer: 'host', where: 'h', text: 'version: 1\nroles:\n  planner:\n    default:\n      model: v1/planner\n      thinking: medium\n  plan-reviewer:\n    default:\n      model: v1/pr\n      thinking: high\n  worker:\n    default:\n      model: v1/worker\n      thinking: low\n'};
  const v1chg = {layer: 'change', where: 'c', text: 'version: 1\nroles:\n  change-reviewer:\n    workflows:\n      - stage-1-change-review\n    default:\n      model: v1/cr\n      thinking: high\n  worker:\n    workflows:\n      - planner\n    default:\n      model: v1/chg-worker\n      thinking: low\n'};
  l = L(v1host, v1chg);
  expect(p, l.usable && pair(l, 'planner').pair?.model === 'v1/planner' && pair(l, 'stage-1-plan-review').pair?.model === 'v1/pr', 'a v1 host file does not apply by role name');
  expect(p, pair(l, 'stage-1-change-review').pair?.model === 'v1/planner', 'a higher layer\'s workflows list or change-reviewer role is used');
  expect(p, pair(l, 'executor').pair?.model === 'v1/chg-worker', 'the change overlay does not set the worker\'s tier');
  // The live inventory: exact id and thinking option; nothing substituted.
  const stub = stubPaseo(join(TMP, 'g5-paseo'), {models: MODELS}), env = {OSGK_PASEO_CLI: stub.bin, PATH: process.env.PATH};
  expect(p, A.inventoryHas({model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium'}, env).ok, 'a listed pair is not found');
  expect(p, A.inventoryHas({model: 'claude-bridge/claude-sonnet-5-5', thinking: 'high'}, env).reason === 'thinking-unsupported', 'an unlisted thinking option is accepted');
  expect(p, A.inventoryHas({model: 'claude-sonnet-5-5', thinking: 'low'}, env).reason === 'model-unavailable', 'a model is matched by something other than its exact id');
  const down = stubPaseo(join(TMP, 'g5-paseo-down'), {providers: [{provider: 'pi', status: 'unavailable'}]});
  expect(p, A.inventoryHas({model: 'x', thinking: 'low'}, {...env, OSGK_PASEO_CLI: down.bin}).reason === 'provider-unavailable', 'an unavailable provider');
  const broken = stubPaseo(join(TMP, 'g5-paseo-broken'), {fail: 'provider'});
  expect(p, A.inventoryHas({model: 'x', thinking: 'low'}, {...env, OSGK_PASEO_CLI: broken.bin}).reason === 'inventory-unreadable', 'an unreadable inventory');
  // Each row of D3's table, and the owner-named pair.
  const D = O.launchDecision;
  // K2 D11: one fixed rule
  const rows = [
    [{coveredBy: 'plan', tier: 'first-line'}, 'escalation-not-approved'],
    [{approval: 'yes', stronger: true}, 'escalation-not-approved'],
    [{approval: 'yes', tier: 'first-line', escalationApproval: 'go'}, true],
    [{approval: 'yes'}, true],
    [{coveredBy: 'plan'}, true],
    [{}, 'launch-not-approved'],
    [{coveredBy: 'plan', pairSource: 'owner'}, 'launch-not-approved'],
    [{approval: 'use opus', pairSource: 'owner'}, true],
  ];
  for (const [call, want] of rows) {
    const r = D(call);
    expect(p, want === true ? r.start === true : r.start === false && r.code === want && r.fix && !/setting/.test(r.fix), `${JSON.stringify(call)}: ${JSON.stringify(r)}`);
  }
  expect(p, O.stronger({model: 'a', thinking: 'high'}, {model: 'a', thinking: 'low'}) && !O.stronger({model: 'b', thinking: 'max'}, {model: 'a', thinking: 'low'}), 'stronger');
  return p;
});

// Group 10: the install: the manifest's new paths, and the new commands run from an installed copy in a scratch project.
await group(10, 'the install: the new paths in the manifest, and session help, model-roles and a refused start from an installed copy', async () => {
  const p = [], I = await imp('bin/install.mjs'), A = await imp('bin/lib/session-adapter.mjs'), m = I.manifest();
  for (const path of ['config/', 'bin/model-roles.mjs', 'bin/lib/', 'pi/session-store.js', 'bin/session.mjs'])
    expect(p, m.includes(path), `the manifest lacks ${path}`);
  for (const f of ['config/model-roles.yaml', 'config/session-admission.yaml', 'bin/lib/model-roles.mjs', 'bin/lib/admission.mjs', 'bin/lib/session-ops.mjs'])
    expect(p, m.some(x => x === f || (x.endsWith('/') && f.startsWith(x))), `the manifest does not cover ${f}`);
  const w = world('g10'), proj = w.repo.primary;
  let r = node('bin/install.mjs', ['--project', proj]);
  expect(p, r.status === 0, `the install: ${first(r)}`);
  const run = (args, extra = {}) => { const x = spawnSync(join(proj, 'osgk'), args, {cwd: proj, encoding: 'utf8', env: {...w.env, ...extra}}); return {status: x.status, out: x.stdout ?? '', err: x.stderr ?? ''}; };
  for (const f of ['config/model-roles.yaml', 'bin/lib/session-ops.mjs', 'bin/lib/admission.mjs', 'bin/model-roles.mjs'])
    expect(p, existsSync(join(proj, I.DIR, f)), `the installed copy lacks ${f}`);
  r = run(['session', 'help']);
  expect(p, r.status === 0 && r.out.startsWith('usage: osgk session ') && /osgk session wait/.test(r.out) && /Contract \(framework\.md, command session\)/.test(r.out), `osgk session help: ${r.status} ${first(r)}`);
  r = run(['model-roles', '--profile', 'worker']);
  expect(p, r.status === 0 && /^pair: /m.test(r.out), `osgk model-roles --profile worker: ${r.status} ${first(r)}`);
  r = run(['session', 'start', '--profile', 'worker', '--target', 'change add-x', '--action', 'change.execute'], {PASEO_AGENT_ID: 'me-1'});
  expect(p, r.status === 1 && r.out.startsWith('refused') && /launch-not-approved/.test(r.out) && !w.stub.calls().some(c => c[0] === 'run'), `a refused start: ${r.status} ${first(r)}`);
  // test-env (task 5.3): a fixture commit and remote; reset to it; check there, one commit later, and with another remote.
  const src = join(w.dir, 'src'); mkdirSync(src, {recursive: true}); writeFileSync(join(src, 'README.md'), '# p\n');
  g(src, 'init', '-q', '-b', 'main'); g(src, 'add', '-A'); g(src, 'commit', '-qm', 'source');
  const dest = join(w.dir, 'te'), piDir = join(w.dir, 'pi'); mkdirSync(piDir, {recursive: true}); writeFileSync(join(piDir, 'trust.json'), JSON.stringify({[w.dir]: true}));
  w.stub.set({projects: [{projectId: 'prj_te', name: 'te', path: dest}], workspaces: [{workspaceId: 'wks_te', project: 'te', name: 'te', cwd: dest}]});
  const te = (...a) => node('bin/test-env.mjs', a, {env: {...w.env, PI_CODING_AGENT_DIR: piDir}});
  r = te('build', '--source', src, '--at', 'HEAD', '--dest', dest);
  expect(p, r.status === 0, `test-env build: ${first(r)}`);
  const origin = join(w.dir, 'te-origin.git'); spawnSync('git', ['init', '-q', '--bare', '-b', 'main', origin]);
  g(dest, 'remote', 'add', 'origin', origin); g(dest, 'push', '-q', 'origin', 'main'); g(dest, 'remote', 'set-head', 'origin', 'main');
  mkdirSync(join(dest, '.osgk'), {recursive: true}); writeFileSync(join(dest, '.osgk/model-roles.yaml'), 'version: 1\nsession-adapter: paseo\nlaunch-approval: ask-on-escalation\nroles: {}\n');
  g(dest, 'add', '-A'); g(dest, 'commit', '-qm', 'fixture');
  r = te('check', '--dest', dest);
  expect(p, r.status === 1 && /FAIL no remote/.test(r.out) && /FAIL the checkout is at its built commit/.test(r.out), `check before the fixture is recorded: ${r.out.split('\n').filter(l => l.startsWith('FAIL')).join(' / ')}`);
  r = te('record-fixture', '--dest', dest, '--json');
  const fx = (() => { try { return JSON.parse(r.out); } catch { return null; } })();
  expect(p, r.status === 0 && fx?.commit === g(dest, 'rev-parse', 'HEAD').stdout.trim() && fx.remote?.url === origin, `record-fixture: ${first(r)}`);
  r = te('check', '--dest', dest);
  expect(p, r.status === 0 && /ok   the checkout is at its fixture commit/.test(r.out) && /ok   only the fixture's remote/.test(r.out) && /ok   the settings file reads \(session-adapter paseo\)/.test(r.out) && r.err.includes('launch-approval is ignored by v2 (v1 still reads it)') && !/launch-approval/.test(r.out), `check at the fixture: ${r.out.split('\n').filter(l => /FAIL|settings/.test(l)).join(' / ')}`);
  writeFileSync(join(dest, 'later.txt'), 'x'); g(dest, 'add', '-A'); g(dest, 'commit', '-qm', 'one later');
  r = te('check', '--dest', dest);
  expect(p, r.status === 1 && /FAIL the checkout is at its fixture commit/.test(r.out), 'check passes one commit after the fixture');
  const tmp2 = join(w.dir, 'te-tmp'); A.leaveRequest('agent-te', {state: {label: null}}, {TMPDIR: tmp2});
  fixtureSession(join(w.dir, 'te-sess'), {cwd: dest, reference: 'agent-te', state: {label: null, profile: 'worker'}});
  r = node('bin/test-env.mjs', ['reset', '--dest', dest, '--json'], {env: {...w.env, PI_CODING_AGENT_SESSION_DIR: join(w.dir, 'te-sess'), TMPDIR: tmp2}});
  expect(p, r.status === 0 && g(dest, 'rev-parse', 'HEAD').stdout.trim() === fx?.commit && !existsSync(A.requestDir('agent-te', {TMPDIR: tmp2})), `reset to the fixture commit: ${first(r)}`);
  r = te('check', '--dest', dest);
  expect(p, r.status === 0, `check after the reset: ${r.out.split('\n').filter(l => l.startsWith('FAIL')).join(' / ')}`);
  g(dest, 'remote', 'set-url', 'origin', join(w.dir, 'elsewhere.git'));
  r = te('check', '--dest', dest);
  expect(p, r.status === 1 && /FAIL only the fixture's remote/.test(r.out), 'check passes with a remote the fixture did not record');
  writeFileSync(join(dest, '.osgk/model-roles.yaml'), 'version: 7\n'); g(dest, 'remote', 'set-url', 'origin', origin);
  r = te('check', '--dest', dest);
  expect(p, r.status === 1 && /FAIL the settings file reads/.test(r.out), 'check passes with a malformed settings file');
  return p;
});

// Group 9: no harness name (design D12): F's rules and commands outside their Kit source, but for the two passages
// "What planning inspected" names; the checked scripts; and the output of every operation the other groups ran.
export const HARNESS = /paseo|PASEO_|\bPI_|\bPi\b|Claude Code/;
export function harnessInF(text) {
  const hits = [];
  for (const sec of text.split(/\n(?=## [a-z][a-z0-9.-]* · )/).slice(1)) {
    const id = sec.match(/^## ([a-z][a-z0-9.-]*) · /)[1];
    const k = sec.indexOf('**Kit source:**'), body = k >= 0 ? sec.slice(0, k) : sec;
    for (const para of body.split(/\n\s*\n/)) {
      if (!new RegExp(HARNESS.source, 'i').test(para) || !HARNESS.test(para)) continue;
      if (id === 'kit-update' && /the Pi adapter's compatibility check/.test(para) && !HARNESS.test(para.replace(/the Pi adapter's compatibility check/g, ''))) continue;
      if (id === 'worktree' && !HARNESS.test(para.split('\n').filter(l => !l.startsWith('**Not built yet.**')).join('\n'))) continue;
      hits.push(`${id}: ${para.trim().split('\n')[0].slice(0, 90)}`);
    }
  }
  return hits;
}
export const CHECKED = () => ['osgk.mjs', 'session.mjs', 'session-label.mjs', 'model-roles.mjs', 'given.mjs', 'follow-up.mjs', 'agents-block.mjs', 'reviewer-dispatch.mjs'].map(f => `bin/${f}`)
  .concat(readdirSync(join(K, 'bin/lib')).filter(f => f.endsWith('.mjs') && f !== 'session-adapter.mjs' && !/^adapter-.+\.mjs$/.test(f)).map(f => `bin/lib/${f}`));
await group(9, 'no harness name: F outside its Kit source, the checked scripts, and every operation\'s output', async () => {
  const p = [];
  for (const h of harnessInF(readFileSync(join(K, 'framework.md'), 'utf8'))) p.push(`F names a harness: ${h}`);
  for (const f of CHECKED()) readFileSync(join(K, f), 'utf8').split('\n').forEach((l, i) => { if (HARNESS.test(l)) p.push(`${f}:${i + 1} names a harness: ${l.trim().slice(0, 90)}`); });
  // the output: temporary paths (the stub lives at …/paseo) and the adapter-not-built refusal, which names the adapter
  // setting's value, are not a harness name in the text.
  const seen = new Set();
  for (const o of OUTPUTS) for (const l of o.text.split('\n')) {
    const t = l.split(TMP).join('<tmp>').replace(/<tmp>\S*/g, '<tmp>');
    if (/^adapter-not-built \(stop\)/.test(t) || !HARNESS.test(t)) continue;
    const key = `${o.call.split(' ').slice(0, 2).join(' ')}: ${t.trim().slice(0, 90)}`;
    if (!seen.has(key)) { seen.add(key); p.push(`the output of ${key}`); }
  }
  // the check itself: a harness name added to a scratch copy of one rule of F is found and the rule named.
  const F = readFileSync(join(K, 'framework.md'), 'utf8'), at = F.indexOf('\n## context-rules · ');
  const planted = F.slice(0, at) + F.slice(at).replace('\n\n', '\n\nStart it with paseo run.\n\n');
  expect(p, harnessInF(planted).some(h => h.startsWith('context-rules: ')) && !harnessInF(F).some(h => h.startsWith('context-rules: ')), 'a harness name planted in context-rules is not found and named');
  expect(p, OUTPUTS.length > 50 || only.length, `only ${OUTPUTS.length} operation outputs were seen`);
  return p;
});

// Group 11 (routing-adapter D6; Automated Evidence 6): the entry table `osgk help` prints is cutover-adapter A2's table.
await group(11, 'osgk help prints the entry table of A2, each action marked built or not built', async () => {
  const p = [], doc = readFileSync(join(K, 'docs/cutover-adapter.md'), 'utf8');
  const a2 = doc.slice(doc.indexOf('## A2'), doc.indexOf('## A3'));
  const rows = a2.split('\n').filter(l => /^\| .*\| `[a-z.-]+` \|/.test(l)).map(l => l.split('|').slice(1, 4).map(c => c.trim().replace(/`/g, '')));
  const ET = await import(pathToFileURL(join(K, 'bin/lib/entry-table.mjs')).href);
  expect(p, rows.length === 8 && JSON.stringify(rows) === JSON.stringify(ET.ENTRY_ROWS), `the table in A2 differs from entry-table.mjs: ${JSON.stringify(rows).slice(0, 200)}`);
  const notOwner = [...a2.matchAll(/Not entered on owner direction[^:]*:([^\n]*)/g)][0]?.[1] ?? '';
  expect(p, JSON.stringify([...notOwner.matchAll(/`([a-z.-]+)`/g)].map(m => m[1]).slice(0, 5)) === JSON.stringify(ET.NOT_OWNER_ENTRIES), `A2's "Not entered" list differs: ${notOwner.slice(0, 160)}`);
  const r = spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), 'help'], {encoding: 'utf8'});
  const built = ['idea.intent', 'idea.research', 'idea.propose-sequence', 'change.propose', 'research.execute', 'review.planning', 'change.execute', 'review.delivery', 'change.complete'];   // C6 built change.complete
  for (const [, , action] of ET.ENTRY_ROWS) {
    const line = r.stdout.slice(r.stdout.indexOf('Owner intent')).split('\n').find(l => l.startsWith(`  ${action} `));
    expect(p, !!line && line.includes(built.includes(action) ? ' built ' : 'not built'), `help marks ${action} wrongly: ${line}`);
  }
  expect(p, r.stdout.includes('Not entered on owner direction: ' + ET.NOT_OWNER_ENTRIES.join(', ')), 'help lacks the "Not entered" line');
  return p;
});

// R2b D2.1 (Automated Evidence 2): --help and help on every command and action print the usage and exit 0; an unknown command
// or option names the nearest known one within edit distance 2
await group(12, '--help and help on every command and action; "did you mean" for an unknown command and an unknown option', async () => {
  const p = [], OS = await imp('bin/osgk.mjs'), AC = await imp('bin/action.mjs');
  const cwd = join(TMP, 'g12-repo'); mkdirSync(cwd, {recursive: true}); spawnSync('git', ['init', '-q', cwd]);
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k)));
  for (const c of [...Object.keys(OS.COMMANDS), ...OS.ACTION_IDS]) for (const h of ['--help', 'help']) {
    const r = spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), c, h], {cwd, env, encoding: 'utf8', timeout: 20000});
    const out = `${r.stdout}${r.stderr}`;
    expect(p, r.status === 0 && /usage:/.test(r.stdout) && out.includes('(--help prints this)'), `osgk ${c} ${h}: exit ${r.status}, ${out.split('\n')[0].slice(0, 140)}`);
  }
  // R2b round 1 (s-1 hits 13 and 19): --help after a subcommand is a usage request, and add's usage names the note's headings
  for (const h of ['--help', 'help']) {
    const sub = spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), 'follow-up', 'add', h], {cwd, env, encoding: 'utf8', timeout: 20000});
    expect(p, sub.status === 0 && /usage:/.test(sub.stdout) && sub.stdout.includes('## Primary target, ## Why it matters') && !/unknown option/.test(sub.stderr), `osgk follow-up add ${h}: exit ${sub.status}, ${`${sub.stdout}${sub.stderr}`.split('\n')[0].slice(0, 140)}`);
  }
  const top = spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), '--help'], {cwd, env, encoding: 'utf8'});
  expect(p, top.status === 0 && top.stdout.split('\n')[0].includes('(--help prints this'), `osgk --help: ${top.stdout.split('\n')[0]}`);
  const cmd = spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), 'worktre', 'path', 'x'], {cwd, env, encoding: 'utf8'});
  expect(p, cmd.status === 2 && cmd.stderr.startsWith('unknown-command (retry-safe): "worktre" is not an osgk command (did you mean worktree?)'), `an unknown command: exit ${cmd.status}, ${cmd.stderr.split('\n')[0]}`);
  const far = spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), 'zzzzzz'], {cwd, env, encoding: 'utf8'});
  expect(p, far.status === 2 && !far.stderr.includes('did you mean'), `a command far from every known one: ${far.stderr.split('\n')[0]}`);
  let e = null; try { AC.main(['change.execute', 'alpha', '--wher', 'here'], env); } catch (x) { e = x; }
  expect(p, e && e.exit === 2 && e.message.startsWith('unknown option "--wher" (did you mean --where?)'), `an unknown option: ${e?.message.split('\n')[0]}`);
  e = null; try { AC.main(['change.execute', '--route', 'tasks done', '--wher', 'here'], env); } catch (x) { e = x; }
  expect(p, e && e.exit === 2 && e.message.startsWith('unexpected argument "--wher" (did you mean --where?)'), `an unknown route option: ${e?.message.split('\n')[0]}`);
  const opt = spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), 'worktree', 'verify', 'x', '--rep', '.'], {cwd, env, encoding: 'utf8'});
  expect(p, opt.status === 2 && opt.stderr.startsWith('unknown argument "--rep" (did you mean --repo?)'), `an unknown option of a command: exit ${opt.status}, ${opt.stderr.split('\n')[0]}`);
  return p;
});

// R2b D2.2 (Automated Evidence 3): every option in a usage line that takes a value shows its form, <…> or a|b
export function formProblems(usage) {
  const bad = [];
  for (const line of usage.split('\n').filter(l => /^\s*(usage:|or:|osgk |node )/.test(l))) {
    const t = line.replace(/\(--help prints this[^)]*\)/, '').split(/\s+/);
    for (let i = 0; i < t.length - 1; i++) {
      const o = t[i].replace(/^[[(]+/, ''), v = t[i + 1];
      if (!/^--[a-z][a-z0-9-]*$/.test(o) || /^[[(|]|^--|^\.\.\.|^…$/.test(v) || /[\])]$/.test(t[i]) || v === '|') continue;
      if (!/^"?</.test(v) && !/^[a-z0-9-]+(\|[a-z0-9-]+)+[\])]*$/.test(v) && `${o} ${v}` !== '--reset fresh') bad.push(`${o} ${v}`);   // `fresh` is the one value --reset takes
    }
  }
  return bad;
}
await group(13, 'usage lines: every option that takes a value shows its form', async () => {
  const p = [], OS = await imp('bin/osgk.mjs');
  const cwd = join(TMP, 'g13-repo'); mkdirSync(cwd, {recursive: true}); spawnSync('git', ['init', '-q', cwd]);
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k)));
  for (const c of [...Object.keys(OS.COMMANDS), 'change.execute']) {
    const r = spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), c, '--help'], {cwd, env, encoding: 'utf8', timeout: 20000});
    const bad = formProblems(r.stdout);
    expect(p, !bad.length, `osgk ${c}: options without a value form: ${bad.join('; ')}`);
  }
  expect(p, formProblems('usage: osgk x --file path --kind <k> [--json]').join() === '--file path', 'the form check misses a bare value');
  return p;
});

rmSync(TMP, {recursive: true, force: true});
console.log(failures ? `${failures} problem${failures > 1 ? 's' : ''}` : '0 problems');
process.exit(failures ? 1 : 0);
