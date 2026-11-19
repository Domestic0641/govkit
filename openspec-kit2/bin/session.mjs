// osgk session: the built part of the session interface (framework.md, command session; design D8). `read [<reference>]`
// reads one session without changing it; `find <target>` lists a target's sessions and names its planner session. The other
// operations, and `find` with no target, are refused as not built. Names no harness: the adapter does that.
// Usage: osgk session read [<reference>] [--json] | find "<idea <slug> | change <name>>" [--repo <path>] [--json]
// Exit codes: 0 done; 1 refused (one line: code, recovery class, fix); 2 unknown operation or option.
import {withContract, contractBlock} from './lib/contract.mjs';
import {git, branchTip} from './lib/git-store.mjs';
import {caller, currentState, storedState, findSessionFile, hostSession, hostName, hostLastReply, hostByTarget} from './lib/session-adapter.mjs';
import {labelText} from './lib/label.mjs';
import {loadRoles, adapterSetting} from './lib/model-roles.mjs';
import {detectedAdapter} from './lib/session-adapter.mjs';
import {dirname as dirOf, join as joinPath} from 'node:path';
import {fileURLToPath as toPath} from 'node:url';

const KIT_ROOT = joinPath(dirOf(toPath(import.meta.url)), '..');
// The adapter in use (design D2): the settings layers' `session-adapter`, or detected from the caller's environment.
export function adapterNow(repo = process.cwd(), env = process.env) {
  const top = git(repo, ['rev-parse', '--show-toplevel'], {soft: true})?.trim() ?? null;
  return adapterSetting(loadRoles({kit: KIT_ROOT, repo: top, env}), detectedAdapter(env));
}

const NAME = process.env.OSGK_COMMAND ? `osgk ${process.env.OSGK_COMMAND}` : 'node bin/session.mjs';
export const START_USAGE = `${NAME} start --profile <profile> ( --target "<change <name> | idea <slug>>" --action <action id> | --title "<short title>" )
    [--model <provider/id> --thinking <level> --pair-source <plan|orchestration|owner>] [--tier <tier>] [--escalation-approval "<owner's words>"]
    [--approval "<owner's words>" | --covered-by "<owner act>"] [--place <path>] [--task-file <file> --task-by <owner|agent>]
    [--replaces <reference>] [--unit <name>] [--reason "<text>"] [--wait] [--ceiling <minutes>] [--json]`;
const USAGE = `usage: ${NAME} read [<reference>] [--json] | find "<idea <slug> | change <name>>" [--repo <path>] [--json]\n   or: ${START_USAGE}`;
const NOT_BUILT = ['branch', 'send', 'return', 'wait', 'close'];
const NO_RECORD = 'not found: the session has stored no state';

// One session, as `read` returns it. `me` is the caller, whose session file is known.
export function readSession(reference, me = caller()) {
  const self = me.reference === reference;
  const h = hostSession(reference);
  const file = self ? me.file : (h.state === 'missing' ? null : findSessionFile(reference, h.place));
  const state = self ? currentState(me).state : storedState(file);
  return {
    reference, state: h.state, label: state?.label ?? null, profile: state?.profile ?? null,
    name: h.state === 'missing' ? null : hostName(reference), place: h.place ?? null,
    startedBy: state?.startedBy ?? h.parent ?? null, pair: h.pair ?? null, ...(state?.unit !== undefined ? {unit: state.unit} : {}),
    lastReply: h.state === 'idle' || h.state === 'closed' ? hostLastReply(reference, file) : null,
    record: file && (self || state) ? file : NO_RECORD,
  };
}
export function showSession(s) {
  return [`reference: ${s.reference}`, `state: ${s.state}`, `label:`, ...labelText(s.label).split('\n').map(l => `  ${l}`),
    `profile: ${s.profile ?? 'none'}`, `name: ${s.name ?? 'none'}`, `place: ${s.place ?? 'unknown'}`, `started by: ${s.startedBy ?? 'unknown'}`,
    `pair: ${s.pair ?? 'unknown'}`, ...(s.lastCommit ? [`last commit: ${s.lastCommit}`] : []), ...(s.actions?.length ? [`actions: ${s.actions.join(', ')}`] : []),
    `record: ${s.record}`, ...(s.lastReply ? ['last reply:', ...s.lastReply.split('\n').map(l => `  ${l}`)] : [])].join('\n');
}

// The sessions named by the Osgk-Session trailers of the target's commits, on its branch and on `ideas`, newest first.
function trailerSessions(repo, target) {
  const [kind, name] = target.split(' ');
  const refs = [kind === 'change' ? branchTip(repo, `change/${name}`).ref : null, branchTip(repo, 'ideas').ref].filter(Boolean);
  if (!refs.length) return [];
  const esc = `${kind}/${name}`.replace(/[.*[\]^$\\]/g, '\\$&');
  const out = git(repo, ['log', '--format=%H%x1f%(trailers:key=Osgk-Session,valueonly,separator=%x1e)%x1f%(trailers:key=Osgk-From,valueonly,separator=%x1e)%x1d',
    `--grep=^Osgk-Target: ${esc}$`, ...refs, '--'], {soft: true}) ?? '';
  const seen = new Map();
  for (const rec of out.split('\x1d').map(r => r.trim()).filter(Boolean)) {
    const [commit, sessions, from] = rec.split('\x1f');
    for (const line of (sessions ?? '').split('\x1e').map(s => s.trim()).filter(Boolean)) {
      const [profile, reference] = line.split(/\s+/);
      if (!reference) continue;
      const s = seen.get(reference) ?? {reference, profile, lastCommit: commit, actions: []};
      for (const a of (from ?? '').split('\x1e').map(x => x.trim()).filter(Boolean)) if (!s.actions.includes(a)) s.actions.push(a);
      seen.set(reference, s);
    }
  }
  return [...seen.values()];
}
export function findSessions(target, repo = process.cwd(), me = caller()) {
  const fromCommits = trailerSessions(repo, target);
  const refs = new Set([...fromCommits.map(s => s.reference), ...hostByTarget(target)]);
  const sessions = [...refs].map(ref => {
    const c = fromCommits.find(s => s.reference === ref);
    const s = readSession(ref, me);
    return {...s, profile: s.profile ?? c?.profile ?? null, lastCommit: c?.lastCommit ?? null, actions: c?.actions ?? [], foundBy: c ? 'commits' : 'label copy'};
  });
  const planners = sessions.filter(s => (s.state === 'running' || s.state === 'idle') && s.label?.target === target && s.profile === 'planner');
  return {target, sessions, planner: planners.length === 1 ? planners[0].reference : null,
    plannerNote: planners.length === 1 ? null : planners.length ? `more than one planner session: ${planners.map(s => s.reference).join(', ')}` : 'no planner session is open'};
}

function main() {
  const argv = process.argv.slice(2), json = argv.includes('--json');
  const ri = argv.indexOf('--repo'), repo = ri >= 0 ? argv[ri + 1] : process.cwd();
  const pos = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--repo');
  const [op, ...rest] = pos;
  const refuse = (line, code = 1) => { const c = json ? '' : contractBlock('session'); console.error(line + (c ? `\n${c}` : '')); process.exit(code); };
  const unknown = argv.find((a, i) => a.startsWith('--') && !['--json', '--repo', '--help'].includes(a));
  if (!op || op === 'help' || argv.includes('--help')) { console.log(withContract(USAGE, 'session')); process.exit(op || argv.includes('--help') ? 0 : 2); }
  if (op === 'start') return startMain(argv.slice(argv.indexOf('start') + 1));
  if (unknown) refuse(`unknown option ${unknown}\n${USAGE}`, 2);
  if (NOT_BUILT.includes(op)) refuse(`not-built (stop): osgk session ${op} is not built yet.`);
  if (op === 'read') {
    const me = caller(), ref = rest[0] ?? me.reference;
    if (!ref) refuse('no-session (stop): no reference was given and the caller\'s own cannot be read; pass the session\'s reference');
    const s = {...readSession(ref, me), adapter: adapterNow()};
    console.log(json ? JSON.stringify(s, null, 2) : withContract(`${showSession(s)}\nadapter: ${s.adapter.adapter ?? 'none'} (${s.adapter.how})`, 'session'));
    return;
  }
  if (op === 'find') {
    if (!rest.length) refuse('not-built (stop): osgk session find with no target (the overview) is not built yet.');
    const target = rest.join(' ').trim();
    if (!/^(idea|change) [^\s/]+$/.test(target)) refuse(`bad-target (retry-safe): "${target}" is not "idea <slug>" or "change <name>"`);
    const f = findSessions(target, repo);
    if (json) { console.log(JSON.stringify(f, null, 2)); return; }
    const text = [`target: ${target}`, `planner session: ${f.planner ?? f.plannerNote}`, `sessions: ${f.sessions.length}`,
      ...f.sessions.map(s => `\n${showSession(s)}\nfound by: ${s.foundBy}`)].join('\n');
    console.log(withContract(text, 'session'));
    return;
  }
  refuse(`unknown operation "${op}"\n${USAGE}`, 2);
}

// ---- start (design D4) ----
import {existsSync, readFileSync} from 'node:fs';
import {resolve as resolvePath} from 'node:path';
import {parseStart, correctedCall, recoveryOf, deriveRepo, placeFor, composePacket, launchDecision, stronger, PROFILES as ALL_PROFILES, actionIds, PAIR_SOURCES} from './lib/session-ops.mjs';
import {roleFor, resolvePair, TIERS} from './lib/model-roles.mjs';
import {checkAdmission} from './lib/admission.mjs';
import * as AD from './lib/session-adapter.mjs';
import {sessionName} from './lib/label.mjs';

const gitRun = (dir, args) => git(dir, args, {soft: true});
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Every check of `start`, in one pass, before any effect. Returns {problems, plan} where plan holds what the effects need.
export function startChecks(argv, {env = process.env, cwd = process.cwd()} = {}) {
  const {items, options: o, problems} = parseStart(argv);
  const add = (code, fix, correct) => problems.push({code, fix, ...(correct ? {correct} : {})});
  if (o['from-follow-up'] !== undefined) add('not-built', '--from-follow-up starts a planner session for another target, which is not built yet (Sb); start with --target and --action', {remove: '--from-follow-up'});
  if (!o.profile) add('missing-option', 'pass --profile <profile>', {add: ['--profile', '<profile>']});
  else if (o.profile === 'reviewer') add('not-built', 'the profile reviewer needs read-only tools and the collection of its result, which are not built yet (C4)');
  else if (!ALL_PROFILES.includes(o.profile)) add('bad-profile', `"${o.profile}" is not a profile (${ALL_PROFILES.join(', ')})`);
  let target = null;
  if (o.target !== undefined && o.title !== undefined) add('bad-target', 'pass either --target with --action, or --title, not both');
  else if (o.target !== undefined) {
    const m = /^(change|idea) (\S+)$/.exec(o.target);
    if (!m || !NAME_RE.test(m[2])) add('bad-target', `"${o.target}" is not "change <name>" or "idea <slug>" (lowercase, hyphenated)`);
    else target = o.target;
    if (o.action === undefined) add('missing-option', 'a target needs --action <action id>', {add: ['--action', '<action id>']});
    else if (!actionIds().includes(o.action)) add('bad-action', `"${o.action}" is not an action of the catalogue`);
  } else if (o.title !== undefined) {
    if (!o.title.trim()) add('missing-option', '--title needs a short title');
    if (o.action !== undefined) add('bad-action', '--action goes with --target, not with --title', {remove: '--action'});
    if (o['task-file'] === undefined) add('missing-option', 'a session outside a route needs --task-file <file> --task-by <owner|agent>', {add: ['--task-file', '<file>']});
  } else add('missing-option', 'pass --target "<change <name> | idea <slug>>" with --action <action id>, or --title "<short title>"', {add: ['--target', '"<change <name> | idea <slug>>"']});
  let task = null;
  if (o['task-file'] !== undefined) {
    try { task = readFileSync(resolvePath(cwd, o['task-file']), 'utf8'); if (!task.trim()) add('missing-option', `${o['task-file']} is empty`); }
    catch { add('missing-option', `--task-file ${o['task-file']} cannot be read`); }
    if (!['owner', 'agent'].includes(o['task-by'])) add('missing-option', '--task-file needs --task-by owner or --task-by agent', o['task-by'] ? null : {add: ['--task-by', '<owner|agent>']});
  }
  if (o.tier !== undefined && !TIERS.includes(o.tier)) add('missing-option', `--tier is one of ${TIERS.join(', ')}`);
  if (o.ceiling !== undefined && !/^[1-9]\d*$/.test(o.ceiling)) add('missing-option', '--ceiling is a whole number of minutes');
  if (o.approval !== undefined && o['covered-by'] !== undefined) add('missing-option', 'pass --approval or --covered-by, not both');
  if (o['pair-source'] !== undefined && !PAIR_SOURCES.includes(o['pair-source'])) add('missing-option', `--pair-source is one of ${PAIR_SOURCES.join(', ')}`);
  // The pair, the inventory and the launch decision.
  const repoTop = gitRun(cwd, ['rev-parse', '--show-toplevel'])?.trim() ?? null;
  const loaded = loadRoles({kit: KIT_ROOT, repo: repoTop, change: target?.startsWith('change ') ? target.slice(7) : null, env});
  const tier = o.tier ?? 'default';
  const rolePair = o.profile && ALL_PROFILES.includes(o.profile) ? resolvePair(loaded, roleFor(loaded, o.profile), tier) : null;
  let pair = null, pairSource = null;
  if (!!o.model !== !!o.thinking) add('missing-option', '--model and --thinking go together');
  else if (o.model) {
    pair = {model: o.model, thinking: o.thinking};
    if (!o['pair-source']) add('missing-option', 'a named pair needs --pair-source plan, orchestration or owner', {add: ['--pair-source', '<plan|orchestration|owner>']});
    else pairSource = o['pair-source'];
  } else if (rolePair) {
    if (!rolePair.ok) add('no-profile', `${rolePair.detail}; set the role in a settings layer, or name a pair (--model, --thinking, --pair-source)`);
    else { pair = rolePair.pair; pairSource = `role ${rolePair.role}, tier ${tier}`; }
  }
  if (pair) { const inv = AD.inventoryHas(pair, env); if (!inv.ok) add('pair-unavailable', `${pair.model} ${pair.thinking}: ${inv.reason}${inv.detail ? ` (${inv.detail})` : ''}; nothing is substituted: name an available pair or ask the owner`); }
  const setting = loaded.settings['launch-approval'].value;
  const decision = launchDecision(setting, {approval: o.approval, coveredBy: o['covered-by'], escalationApproval: o['escalation-approval'], tier,
    pairSource: o['pair-source'], stronger: pair && rolePair?.ok && o.model ? stronger(pair, rolePair.pair) : false});
  if (!decision.start) add(decision.code, decision.fix, decision.code === 'launch-not-approved' ? {add: ['--approval', '"<owner\'s words>"']} : decision.code === 'escalation-not-approved' ? {add: ['--escalation-approval', '"<owner\'s words>"']} : null);
  // The adapter, the caller and its label.
  const adapter = adapterSetting(loaded, AD.detectedAdapter(env));
  if (!AD.BUILT_ADAPTERS.includes(adapter.adapter)) add('adapter-not-built', `the session adapter is ${adapter.adapter ?? 'none'} (${adapter.how}); only ${AD.BUILT_ADAPTERS.join(', ')} is built`);
  const me = caller(env);
  if (!me.reference) add('no-caller-reference', 'the caller\'s own reference cannot be read; run the call from a session the kit can see');
  const myLabel = me.reference ? currentState(me, env).state?.label : null;
  if (target?.startsWith('change ') && myLabel?.target?.startsWith('change ') && myLabel.target !== target) add('label-names-another-change', `the caller's label names ${myLabel.target}, not ${target}; start it from a session of that change, or change your label with session-label`);
  // What is derived, and the place.
  const d = deriveRepo(gitRun, cwd);
  let where = {};
  if (d.problem) add(d.problem.code, d.problem.fix);
  else {
    if (!d.defaultBranch) add('default-branch-unknown', 'origin/HEAD is not set and no remote advertises a default branch; give the repository a remote with a default branch');
    where = placeFor({profile: o.profile, target, place: o.place && resolvePath(cwd, o.place)}, d, gitRun, existsSync);
    for (const p of where.problems) add(p.code, p.fix);
  }
  // The overlap check, among the target's sessions as `find` lists them.
  if (target && o.profile && me.reference && !d.problem) {
    const open = findSessions(target, d.repo, me).sessions.filter(s => (s.state === 'running' || s.state === 'idle') && s.reference !== o.replaces);
    const same = open.filter(s => s.profile === o.profile && (o.profile === 'planner' || s.label?.action === o.action) && (o.unit === undefined || s.unit === o.unit));
    for (const s of same) add('overlap', `session ${s.reference} (${s.name ?? 'no name'}, ${s.state}) already has ${target}${o.profile === 'planner' ? '' : `, ${o.action}`} and profile ${o.profile}; pass --unit <name> for a second unit, --replaces ${s.reference}, or use that session`);
  }
  const adm = checkAdmission({env});
  if (adm.status === 'refused') add('host-memory', adm.reason === 'host-memory'
    ? `free memory ${adm.measured.memAvailableMib} MiB, pressure ${adm.measured.pressure}: not enough for one more session (${adm.failed.join(', ')}); close a session or wait` : `the admission settings cannot be read (${adm.detail})`);
  const label = target ? {mode: 'GOVERNED', target, action: o.action} : null;
  const packet = composePacket('start', {from: me.reference, target, action: o.action, title: target ? null : o.title, repo: d.repo, branch: where.branch,
    commit: where.commit, place: where.place, approval: o.approval, coveredBy: o['covered-by'], setting, escalationApproval: o['escalation-approval'],
    pair, pairSource, task, taskBy: o['task-by']});
  return {problems, items, options: o, plan: {target, label, pair, pairSource, tier, setting, me, d, where, task, adapter, packet,
    name: label ? sessionName(label, o.profile) : o.title?.trim().slice(0, 120)}};
}

// The effects of `start`, in D4's order. Returns the result object.
export function startEffects({options: o, plan}, env = process.env) {
  const {target, label, pair, me, d, where, packet, name} = plan;
  const warnings = [];
  let workspace = null;
  if (target) {
    const project = AD.projectFor(d.primary, env);
    if (!project.ok) return {result: 'refused', problems: [{code: 'place-not-registered', fix: `the harness project cannot be found or made: ${project.detail}`}], packet};
    const worktree = target.startsWith('change ') && where.place !== d.primary;
    const ws = AD.workspaceFor({project, folder: worktree ? where.place : d.primary, title: worktree ? `${target} · worktree` : target}, env);
    if (!ws.ok) return {result: 'refused', problems: [{code: ws.code === 'workspace-ambiguous' ? 'place-ambiguous' : 'place-not-registered', fix: ws.detail}], packet};
    workspace = ws.id;
  }
  const state = {label, profile: o.profile, startedBy: me.reference, pair: {...pair, source: plan.pairSource},
    ...(o.unit !== undefined ? {unit: o.unit} : {}), ...(o.reason !== undefined ? {reason: o.reason} : {}),
    ...(o.ceiling !== undefined ? {ceiling: Number(o.ceiling)} : {}), ...(o.replaces !== undefined ? {replaces: o.replaces} : {})};
  const l = AD.launch({workspace, place: where.place, title: name, pair, labels: AD.labelPairs(state)}, env);
  if (l.status === 'uncertain') return {result: 'uncertain', marker: l.marker, reference: l.reference ?? null, detail: l.detail, packet};
  const ref = l.reference;
  const stored = AD.storeFor(ref, state, {name, env});
  if (stored.warning) warnings.push(stored.warning);
  const det = AD.detach(ref, env); if (det) warnings.push(det);
  const v = AD.verify(ref, {place: where.place, pair}, env);
  if (!v.ok) {
    const c = AD.stopAndArchive(ref, env);
    return {result: 'refused', problems: [{code: 'place-mismatch', fix: `the session ${ref} is not as intended (${v.detail}); it was ${c.ok ? 'stopped and closed' : `not closed: ${c.detail}`}, and nothing was delivered`}], packet, reference: ref};
  }
  const sent = AD.deliver(ref, packet, env);
  if (!sent.ok) return {result: 'uncertain', reference: ref, marker: l.marker, detail: `the session started, but the packet's delivery ${sent.unknown ? 'has an unknown outcome' : `failed: ${sent.detail}`}`, packet};
  const out = {result: 'started', reference: ref, name, place: where.place, pair: `${pair.model} ${pair.thinking}`, workspace, warnings};
  if (o.replaces) out.replaced = closeReplaced(o.replaces, me, env);
  return out;
}
// --replaces: the replaced session is closed under close's conditions (filled in by task 4.4).
function closeReplaced(reference, me, env) {
  const h = AD.hostSession(reference, env);
  if (h.state === 'closed') return 'already-closed';
  if (h.state !== 'idle') return `left: it is ${h.state}`;
  const c = AD.stopAndArchive(reference, env);
  return c.ok ? 'closed' : `left: ${c.detail}`;
}

export function showStart(r, items) {
  const lines = [r.result];
  if (r.result === 'started') lines.push(`reference: ${r.reference}`, `name: ${r.name}`, `place: ${r.place}`, `pair: ${r.pair}`,
    ...(r.replaced ? [`replaced session: ${r.replaced}`] : []), ...r.warnings.map(w => `warning: ${w}`));
  if (r.result === 'uncertain') lines.push(`marker: ${r.marker}`, `reference: ${r.reference ?? 'unknown'}`, `detail: ${r.detail}`, 'settle it with: osgk session read <reference>');
  if (r.result === 'refused') {
    for (const p of r.problems) lines.push(`${p.code} (${recoveryOf(p.code)}): ${p.fix}`);
    const fixed = items ? correctedCall(`${NAME} start`, items, r.problems) : null;
    if (fixed) lines.push(`corrected call: ${fixed}`);
  }
  if (r.result !== 'started' && r.packet) lines.push('', 'packet (for the owner, to start the session by hand):', r.packet);
  return lines.join('\n');
}

function startMain(argv) {
  const json = argv.includes('--json');
  if (argv.includes('--help')) { console.log(withContract(`usage: ${START_USAGE}`, 'session')); process.exit(0); }
  const c = startChecks(argv);
  if (!c.problems.length && c.options.wait) c.problems.push({code: 'not-built', fix: '--wait is not built yet; start without it, then run osgk session wait'});
  const r = c.problems.length ? {result: 'refused', problems: c.problems, packet: c.plan.packet} : startEffects(c);
  console.log(json ? JSON.stringify(r, null, 2) : showStart(r, c.items));
  process.exit(r.result === 'started' ? 0 : 1);
}
main();
