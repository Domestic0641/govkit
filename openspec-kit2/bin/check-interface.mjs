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
const imp = f => import(pathToFileURL(join(K, f)).href);

// The stub `paseo` (design D12): answers from a JSON file, logs each call in order, fails or hangs when told.
export function stubPaseo(dir, data = {}) {
  mkdirSync(dir, {recursive: true});
  const file = join(dir, 'data.json'), log = join(dir, 'calls.log'), bin = join(dir, 'paseo');
  writeFileSync(file, JSON.stringify({agents: {}, providers: [{provider: 'pi', status: 'available'}], models: [], ...data}));
  writeFileSync(bin, `#!/usr/bin/env node
const fs=require('fs');const a=process.argv.slice(2);fs.appendFileSync(${JSON.stringify(log)},JSON.stringify(a)+'\\n');
const d=JSON.parse(fs.readFileSync(${JSON.stringify(file)},'utf8'));
if(d.fail&&a.join(' ').startsWith(d.fail)){process.stderr.write('stub failure\\n');process.exit(1)}
if(d.hang&&a.join(' ').startsWith(d.hang)){setInterval(()=>{},1000);return}
if(a[0]==='provider'&&a[1]==='ls'){console.log(JSON.stringify(d.providers));process.exit(0)}
if(a[0]==='provider'&&a[1]==='models'){console.log(JSON.stringify(d.models));process.exit(0)}
process.stderr.write('stub: unknown call '+a.join(' ')+'\\n');process.exit(2);
`);
  chmodSync(bin, 0o755);
  return {bin, calls: () => existsSync(log) ? readFileSync(log, 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse) : []};
}
export const cleanEnv = (env = {}) => ({...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|XDG_CONFIG_HOME$)/.test(k))), ...env});
export function node(script, args, {env = {}, cwd = TMP} = {}) {
  const r = spawnSync(process.execPath, [join(K, script), ...args], {encoding: 'utf8', cwd, env: cleanEnv(env)});
  return {status: r.status, out: r.stdout, err: r.stderr};
}
const MODELS = [{id: 'claude-bridge/claude-opus-5-5', thinkingOptionIds: ['low', 'medium', 'high']}, {id: 'claude-bridge/claude-sonnet-5-5', thinkingOptionIds: ['low', 'medium']}];

// Group 1: usage, help, unknown options and exit codes (here, for model-roles; the session operations join with group 2+).
await group(1, 'usage and help: model-roles', async () => {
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
