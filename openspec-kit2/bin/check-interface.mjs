// Checks for the session interface (design D12): the operations of `osgk session`, `model-roles` and the launch decision,
// the extension, the overview and the static check. Needs no model, no Paseo daemon and no network: Paseo is a stub
// (OSGK_PASEO_CLI) that logs each call in order, Pi's API a stand-in, and time is passed in. Every file is made in a
// temporary folder that is removed at the end.
// Usage: node bin/check-interface.mjs [<group number>…]   Exit 1 on any problem.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, chmodSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';

const K = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2).map(Number).filter(Boolean);
const TMP = mkdtempSync(join(tmpdir(), 'osgk-check-interface-'));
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
const MODELS = [{id: 'claude-bridge/claude-opus-5-5', thinkingOptionIds: ['low', 'medium', 'high']}, {id: 'claude-bridge/claude-sonnet-5-5', thinkingOptionIds: ['low', 'medium']}];
const imp = f => import(pathToFileURL(join(K, f)).href);

// The stub `paseo` (design D12): answers from a JSON file, logs each call in order, fails, hangs or writes noise when told.
// data: {agents: {id: {...}}, projects, workspaces, providers, models, fail: '<call prefix>', hang: '<call prefix>',
// run: 'ok' | 'error' | 'hang' | 'hang-create' | 'noise-create' | 'error-twice-create', cwdOverride}
export function stubPaseo(dir, data = {}) {
  mkdirSync(dir, {recursive: true});
  const file = join(dir, 'data.json'), log = join(dir, 'calls.log'), bin = join(dir, 'paseo');
  writeFileSync(file, JSON.stringify({agents: {}, projects: [], workspaces: [], providers: [{provider: 'pi', status: 'available'}], models: MODELS, runs: 0, ...data}));
  writeFileSync(bin, `#!/usr/bin/env node
const fs=require('fs');const a=process.argv.slice(2);fs.appendFileSync(${JSON.stringify(log)},JSON.stringify(a)+'\\n');
const F=${JSON.stringify(file)};const d=JSON.parse(fs.readFileSync(F,'utf8'));const save=()=>fs.writeFileSync(F,JSON.stringify(d));
const out=x=>{console.log(typeof x==='string'?x:JSON.stringify(x));process.exit(0)};const opt=n=>{const i=a.indexOf(n);return i>=0?a[i+1]:undefined};
const all=n=>a.flatMap((x,i)=>x===n?[a[i+1]]:[]);
if(d.fail&&a.join(' ').startsWith(d.fail)){process.stderr.write('stub failure\\n');process.exit(1)}
if(d.hang&&a.join(' ').startsWith(d.hang)){setInterval(()=>{},1000);return}
if(a[0]==='provider'&&a[1]==='ls')out(d.providers);
if(a[0]==='provider'&&a[1]==='models')out(d.models);
if(a[0]==='project'&&a[1]==='ls')out(d.projects);
if(a[0]==='project'&&a[1]==='create'){const p={projectId:'prj_'+(d.projects.length+1),name:require('path').basename(a[2]),kind:'git',path:a[2]};d.projects.push(p);save();out(p)}
if(a[0]==='workspace'&&a[1]==='ls')out(d.workspaces);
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
if(a[0]==='send'){const x=d.agents[a[1]];if(!x){process.stderr.write('not found\\n');process.exit(1)}(x.sent=x.sent||[]).push(fs.readFileSync(opt('--prompt-file'),'utf8'));if(x.archived)x.archived=false;x.status='running';save();out('sent')}
if(a[0]==='stop'){const x=d.agents[a[1]];if(x){x.status='idle';save()}out('stopped')}
if(a[0]==='archive'){const x=d.agents[a[1]];if(!x){process.exit(1)}x.archived=true;x.status='closed';save();out('archived')}
process.stderr.write('stub: unknown call '+a.join(' ')+'\\n');process.exit(2);
`);
  chmodSync(bin, 0o755);
  return {bin, data: () => JSON.parse(readFileSync(file, 'utf8')), set: x => writeFileSync(file, JSON.stringify({...JSON.parse(readFileSync(file, 'utf8')), ...x})),
    calls: () => existsSync(log) ? readFileSync(log, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse) : []};
}
export const cleanEnv = (env = {}) => ({...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|XDG_CONFIG_HOME$)/.test(k))), ...env});
export function node(script, args, {env = {}, cwd = TMP} = {}) {
  const r = spawnSync(process.execPath, [join(K, script), ...args], {encoding: 'utf8', cwd, env: cleanEnv(env)});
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
  expect(p, j?.pair?.thinking === 'medium' && j.settings.launchApproval.value === 'always-ask', '--json does not give the pair and the setting');
  r = node('bin/session.mjs', ['start', '--help'], {env});
  expect(p, r.status === 0 && r.out.startsWith('usage: ') && r.out.includes('--covered-by'), `session start --help: ${r.status}`);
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
  const start = (args, extra = {}, cwd = primary) => node('bin/session.mjs', ['start', ...args], {env: {...env, ...extra}, cwd});
  const ok = ['--profile', 'executor', '--target', 'change add-x', '--action', 'change.execute', '--approval', 'go ahead'];
  // Each code, from its own case.
  const cases = [
    ['unknown-option', [...ok, '--frobnicate', 'x']], ['bad-target', ['--profile', 'executor', '--target', 'add-x', '--action', 'change.execute', '--approval', 'y']],
    ['bad-profile', ['--profile', 'boss', '--target', 'change add-x', '--action', 'change.execute', '--approval', 'y']],
    ['bad-action', ['--profile', 'executor', '--target', 'change add-x', '--action', 'change.frob', '--approval', 'y']],
    ['missing-option', ['--profile', 'executor', '--target', 'change add-x', '--approval', 'y']],
    ['pair-unavailable', [...ok, '--model', 'claude-bridge/nope', '--thinking', 'low', '--pair-source', 'plan']],
    ['launch-not-approved', ok.slice(0, 6)], ['escalation-not-approved', [...ok, '--tier', 'first-line']],
    ['not-built', [...ok.slice(2), '--profile', 'reviewer']], ['not-built', [...ok, '--from-follow-up', 'f1']],
    ['place-not-registered', [...ok, '--place', tmp]], ['place-missing', [...ok, '--place', join(dir, 'nowhere')]],
    ['no-caller-reference', ok, {PASEO_AGENT_ID: ''}], ['host-memory', ok, {OSGK_SESSION_RESERVE_MIB: '999999999'}],
  ];
  for (const [code, args, extra] of cases) {
    const r = start(args, extra);
    expect(p, r.status === 1 && r.out.startsWith('refused\n') && has(r, code) && /packet \(for the owner/.test(r.out), `${code}: ${r.status} ${r.out.split('\n').slice(0, 3).join(' | ')}`);
  }
  expect(p, !stub.calls().some(c => ['run', 'send', 'workspace'].includes(c[0]) && c[1] !== 'ls'), 'a refused call made an effect');
  // no-profile: a role with no usable tier, from the project layer; launch-external; adapter-not-built.
  mkdirSync(join(wt, '.osgk'), {recursive: true});
  const layer = t => writeFileSync(join(wt, '.osgk', 'model-roles.yaml'), t);
  layer('version: 1\nroles:\n  worker:\n    default:\n      role: ghost\n');
  expect(p, has(start(ok, {}, wt), 'no-profile'), 'no-profile');
  layer('version: 1\nlaunch-approval: always-external\nroles: {}\n');
  let r = start(ok, {}, wt);
  expect(p, has(r, 'launch-external') && /\[osgk session start\] from caller-1/.test(r.out), 'launch-external gives the packet');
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
  // A misspelling that two options are as near to is not corrected.
  r = start([...ok, '--tie', 'default']);
  expect(p, has(r, 'unknown-option') && /--tie is not an option; remove it/.test(r.out), `--tie: ${r.out.split('\n')[1]}`);
  // The derived values: origin/HEAD unset and advertised is recorded; with no remote, default-branch-unknown.
  g(primary, 'remote', 'set-head', 'origin', '-d');
  r = start([...ok, '--profile', 'executor', '--frob', 'x']);
  expect(p, g(primary, 'symbolic-ref', '--short', 'refs/remotes/origin/HEAD').stdout.trim() === 'origin/main', 'origin/HEAD is not recorded from the remote');
  const lone = scratchRepo(join(dir, 'lone'), {remote: false});
  expect(p, has(start(ok, {}, lone.primary), 'default-branch-unknown'), 'no remote is not refused');
  // The packet's fields.
  const pk = r.out.slice(r.out.indexOf('[osgk session start]')).split('\n');
  const tip = g(primary, 'rev-parse', 'change/add-x').stdout.trim();
  for (const want of ['[osgk session start] from caller-1', 'target: change add-x', 'action: change.execute', 'branch: change/add-x', `commit: ${tip}`,
    `place: ${wt}`, 'approval: the owner\'s words: "go ahead"', 'pair: claude-bridge/claude-sonnet-5-5 medium (from role worker, tier default)', 'enter the action: ./osgk rule change.execute'])
    expect(p, pk.includes(want), `the packet lacks "${want}"`);
  // A start: the order of effects, the workspace made, the stored state and the name.
  const before = stub.calls().length;
  r = start([...ok, '--unit', 'u1', '--reason', 'fresh context', '--ceiling', '30']);
  expect(p, r.status === 0 && r.out.startsWith('started\nreference: agent-1\nname: change add-x · change.execute · executor'), `start: ${r.status} ${r.out.split('\n').slice(0, 3).join(' | ')} ${r.err}`);
  const order = stub.calls().slice(before).map(c => c.slice(0, 2).join(' ')).filter(c => !/^(provider|inspect|ls|logs)/.test(c) || c === 'inspect agent-1');
  const want = ['project ls', 'project create', 'project ls', 'workspace ls', 'workspace create', 'run --background', 'agent update', 'agent detach', 'inspect agent-1', 'send agent-1'];
  expect(p, JSON.stringify(order) === JSON.stringify(want), `the order of effects: ${order.join(', ')}`);
  let d = stub.data();
  expect(p, d.workspaces[0]?.name === 'change add-x · worktree' && d.workspaces[0].cwd === wt && d.agents['agent-1'].workspace === d.workspaces[0].workspaceId, 'the worktree\'s workspace is not made or used');
  expect(p, d.agents['agent-1'].labels['osgk-target'] === 'change-add-x' && d.agents['agent-1'].prompt === A.HOLD && /\[[0-9a-f]{8}\]$/.test(stub.calls().find(c => c[0] === 'run')[stub.calls().find(c => c[0] === 'run').indexOf('--title') + 1]), 'the launch: labels, holding prompt, title marker');
  expect(p, d.agents['agent-1'].sent?.[0]?.startsWith('[osgk session start] from caller-1') && d.agents['agent-1'].parent === null, 'the packet is not delivered, or the session is not detached');
  const st = A.pendingRequests('agent-1', {TMPDIR: tmp}).at(-1);
  expect(p, st?.name === 'change add-x · change.execute · executor' && st.state.profile === 'executor' && st.state.startedBy === 'caller-1' && st.state.label.action === 'change.execute'
    && st.state.pair.model === 'claude-bridge/claude-sonnet-5-5' && st.state.pair.source === 'role worker, tier default' && st.state.unit === 'u1' && st.state.reason === 'fresh context' && st.state.ceiling === 30, `the stored state: ${JSON.stringify(st)}`);
  // The overlap check: an open session with the same target, action and profile, and no unit; --unit lets a second one start.
  fixtureSession(sess, {cwd: wt, reference: 'agent-1', state: {label: {mode: 'GOVERNED', target: 'change add-x', action: 'change.execute'}, profile: 'executor', unit: 'u1'}});
  stub.set({agents: {...stub.data().agents, 'agent-1': {...stub.data().agents['agent-1'], status: 'idle'}}});
  r = start([...ok, '--unit', 'u1']);
  expect(p, has(r, 'overlap') && /agent-1/.test(r.out), `overlap: ${r.out.split('\n')[1]}`);
  r = start([...ok, '--unit', 'u2']);
  expect(p, r.status === 0 && stub.data().workspaces.length === 1, `a second unit, in the workspace found: ${r.status} ${first(r)}`);
  // --replaces closes the replaced session once the new one has started.
  r = start([...ok, '--replaces', 'agent-1']);
  expect(p, r.status === 0 && /replaced session: closed/.test(r.out) && stub.data().agents['agent-1'].archived, `--replaces: ${r.out}`);
  // A failed place check: the session is stopped and closed, nothing is delivered.
  stub.set({cwdOverride: primary});
  const n0 = stub.calls().length;
  r = start([...ok, '--unit', 'u3']);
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
  // A session with no target: the title, the task marked, no workspace named.
  writeFileSync(join(dir, 'task.txt'), 'Count the files.\n');
  r = start(['--profile', 'worker', '--title', 'count files', '--task-file', join(dir, 'task.txt'), '--task-by', 'owner', '--approval', 'y']);
  const titled = Object.values(stub.data().agents).at(-1);
  expect(p, r.status === 0 && titled.name === 'count files' && !titled.workspace && titled.sent[0].includes('task (written by the owner):\nCount the files.'), `a titled session: ${first(r)}`);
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
  expect(p, l.settings['launch-approval'].value === 'always-ask' && l.settings['session-adapter'].value === null, 'the defaults of the two settings');
  // Each layer overrides the one below, by whole tier.
  const host = {layer: 'host', where: 'h', text: 'version: 1\nlaunch-approval: ask-on-escalation\nroles:\n  worker:\n    default:\n      model: m/host\n      thinking: low\n'};
  const proj = {layer: 'project', where: 'p', text: 'version: 1\nroles:\n  worker:\n    default:\n      model: m/project\n      thinking: high\n'};
  const chg = {layer: 'change', where: 'c', text: 'version: 1\nsession-adapter: pi\nroles:\n  worker:\n    default:\n      model: m/change\n      thinking: low\n'};
  expect(p, pair(L(host), 'worker').pair?.model === 'm/host', 'the host layer does not override the kit');
  expect(p, pair(L(host, proj), 'worker').pair?.model === 'm/project', 'the project layer does not override the host');
  l = L(host, proj, chg);
  expect(p, pair(l, 'worker').pair?.model === 'm/change' && pair(l, 'worker').layer === 'change', 'the change layer does not override the project');
  expect(p, pair(l, 'worker', 'first-line').pair?.model.includes('opus') && pair(l, 'worker', 'first-line').layer === 'kit', 'another tier is replaced');
  expect(p, l.settings['launch-approval'].value === 'ask-on-escalation' && l.settings['launch-approval'].layer === 'host', 'launch-approval is not read from its layer');
  expect(p, M.adapterSetting(l, 'paseo').adapter === 'pi' && /set \(change\)/.test(M.adapterSetting(l, 'paseo').how), 'the adapter setting is not read from the layers');
  expect(p, M.adapterSetting(L(), 'paseo').how === 'detected' && A.detectedAdapter({PASEO_AGENT_ID: 'x'}) === 'paseo' && A.detectedAdapter({}) === null, 'the adapter is not detected when no layer sets it');
  // Refusals: a missing role, a cycle, a malformed layer, an unreadable layer, a bad setting.
  const cyc = {layer: 'host', where: 'h', text: 'version: 1\nroles:\n  worker:\n    default:\n      role: planner\n  planner:\n    default:\n      role: worker\n'};
  expect(p, /cyclic/.test(pair(L(cyc), 'worker').detail ?? ''), 'a cycle is not refused');
  expect(p, pair(L(), 'user-selected').reason === 'no-profile' && M.resolvePair(L(), 'ghost').reason === 'no-profile', 'a missing role is not refused');
  const bad = L({layer: 'project', where: 'p', text: 'version: 1\nroles:\n  worker:\n    default:\n      model: only\n'});
  expect(p, !bad.usable && pair(bad, 'worker').reason === 'no-profile' && bad.settings['launch-approval'].value === 'always-ask', 'a malformed layer is not refused');
  const unread = L(host, {layer: 'project', where: 'p', error: 'EACCES'});
  expect(p, !unread.usable && unread.settings['launch-approval'].value === 'always-ask', 'an unreadable layer does not give always-ask');
  expect(p, !L({layer: 'host', where: 'h', text: 'version: 1\nlaunch-approval: sometimes\nroles: {}\n'}).usable, 'a bad setting value is accepted');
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
  const rows = [
    ['always-external', {approval: 'yes'}, 'launch-external'],
    ['ask-on-escalation', {coveredBy: 'plan', tier: 'first-line'}, 'escalation-not-approved'],
    ['always-ask', {approval: 'yes', stronger: true}, 'escalation-not-approved'],
    ['always-ask', {approval: 'yes', tier: 'first-line', escalationApproval: 'go'}, true],
    ['always-ask', {approval: 'yes'}, true],
    ['always-ask', {coveredBy: 'plan'}, 'launch-not-approved'],
    ['ask-on-escalation', {coveredBy: 'plan'}, true],
    ['ask-on-escalation', {approval: 'yes'}, true],
    ['ask-on-escalation', {}, 'launch-not-approved'],
    ['always-ask', {}, 'launch-not-approved'],
    ['ask-on-escalation', {coveredBy: 'plan', pairSource: 'owner'}, 'launch-not-approved'],
    ['ask-on-escalation', {approval: 'use opus', pairSource: 'owner'}, true],
  ];
  for (const [s, call, want] of rows) {
    const r = D(s, call);
    expect(p, want === true ? r.start === true : r.start === false && r.code === want && r.fix, `${s} ${JSON.stringify(call)}: ${JSON.stringify(r)}`);
  }
  expect(p, O.stronger({model: 'a', thinking: 'high'}, {model: 'a', thinking: 'low'}) && !O.stronger({model: 'b', thinking: 'max'}, {model: 'a', thinking: 'low'}), 'stronger');
  return p;
});

rmSync(TMP, {recursive: true, force: true});
console.log(failures ? `${failures} problem${failures > 1 ? 's' : ''}` : '0 problems');
process.exit(failures ? 1 : 0);
