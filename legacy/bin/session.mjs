// osgk session: the built part of the session interface (framework.md, command session; design D8). `read [<reference>]`
// reads one session without changing it; `find <target>` lists a target's sessions and names its planner session. The other
// operations, and `find` with no target, are refused as not built. Names no harness: the adapter does that.
// Usage: osgk session read [<reference>] [--json] | find "<idea <slug> | change <name>>" [--repo <path>] [--json]
// Exit codes: 0 done; 1 refused (one line: code, recovery class, fix); 2 unknown operation or option.
import {withContract, contractBlock} from './lib/contract.mjs';
import {git, branchTip, defaultRef} from './lib/git-store.mjs';
import {ownerTurnAfterAsk, askedOwner, caller, currentState, storedState, findSessionFile, hostSession, hostName, hostLastReply, hostByTarget} from './lib/session-adapter.mjs';
import {labelText, ownerProblem} from './lib/label.mjs';
import {loadRoles, adapterSetting, KEYS as ROLE_KEYS} from './lib/model-roles.mjs';
import {dirname as dirOf, join as joinPath} from 'node:path';
import {fileURLToPath as toPath} from 'node:url';

const KIT_ROOT = joinPath(dirOf(toPath(import.meta.url)), '..');
const NAME = process.env.OSGK_COMMAND ? `osgk ${process.env.OSGK_COMMAND}` : 'node bin/session.mjs';
export const START_USAGE = `${NAME} start --profile <profile> ( --target "<change <name> | idea <slug>>" --action <action id> | --title "<short title>" )
    [--model <provider/id> --thinking <level> --pair-source <plan|orchestration|owner>] [--tier <tier>] [--escalation-approval "<owner's words>"]
    [--approval "<owner's words>" | --covered-by "<owner act>"] [--place <path>] [--task-file <file> --task-by <owner|agent>]
    [--replaces <reference>] [--fresh-for "<ledger> #<n>"] [--direction "route <commit> | follow-up <id>"] [--unit <name>] [--reason "<text>"] [--restart-reason "<text>"] [--key <review key>] [--wait] [--ceiling <minutes>] [--json]`;
const USAGE = `usage: ${NAME} read [<reference>] [--json] | find ["<idea <slug> | change <name>>"] [--repo <path>] [--json]
   or: ${START_USAGE}
   or: ${NAME} send <reference> ( --text-file <file> --by <owner|agent> | --target "<target>" --action <action id> ) [--wait] [--json]
   or: ${NAME} return [--target "<target>" [--commit <sha>] [--action <action id> [--approval "<owner's words>" | --covered-by "<owner act>"]]] [--text-file <file> --by <owner|agent>] [--json]
   or: ${NAME} wait <reference>... [--ceiling <minutes>] [--json]
   or: ${NAME} close [<reference>] [--owner-words "<owner's words>"] [--after-wait] [--json]
   or: ${NAME} branch <reference> <start's options without --profile> [--json] (--help prints this)`;
const NOT_BUILT = [];
const NO_RECORD = 'not found: the session has stored no state';

// One session, as `read` returns it. `me` is the caller, whose session file is known.
// {reply: false} leaves out the last reply (lastReply undefined), which costs a read of the session's log.
export function readSession(reference, me = caller(), env = process.env, {reply = true} = {}) {
  const self = me.reference === reference && !!me.file;
  const h = hostSession(reference, env, {listed: true});
  const file = self ? me.file : (h.state === 'missing' ? null : findSessionFile(reference, h.place, env));
  let state = self ? currentState(me, env).state : currentState({reference, file}, env).state;
  // C4 D6: a reviewer stores nothing; its profile, target and action are Paseo's label copy and its name, and it says so
  const reviewer = !state?.profile && h.state !== 'missing' && AD.hasLabel(reference, 'osgk-profile', 'reviewer', env) ? reviewerOf(reference, me, env) : null;
  if (reviewer) state = reviewer;
  return {
    reference, state: h.state, label: state?.label ?? null, profile: state?.profile ?? null,
    name: h.state === 'missing' ? null : hostName(reference, env), place: h.place ?? null,
    startedBy: state?.startedBy ?? h.parent ?? null, pair: h.pair ?? null, ...(state?.unit !== undefined ? {unit: state.unit} : {}),
    ...(state?.freshFor ? {freshFor: state.freshFor} : {}), ...(state?.replaces ? {replaces: state.replaces} : {}),
    ...(state?.coveredBy ? {coveredBy: state.coveredBy} : {}), ...(state?.restartReason ? {restartReason: state.restartReason} : {}), ...(state?.handedOff ? {handedOff: true} : {}),
    ...(reply ? {lastReply: h.state === 'idle' || h.state === 'closed' ? hostLastReply(reference, file, env) : null} : {}),
    record: reviewer ? REVIEWER_RECORD : file && (self || state) ? file : NO_RECORD,
  };
}
const REVIEWER_RECORD = 'none: a reviewer keeps no record; profile, target and action are read from Paseo\'s label copy and the session\'s name';
function reviewerOf(reference, me, env) {
  const m = /^reviewer · (\S+) · ((?:change|idea) \S+)/.exec(AD.hostName(reference, env) ?? '');
  return {profile: 'reviewer', label: m ? {mode: 'GOVERNED', target: m[2], action: m[1]} : null,
    startedBy: me.reference && AD.hasLabel(reference, 'osgk-started-by', me.reference, env) ? me.reference : null};
}
export function showSession(s) {
  return [`reference: ${s.reference}`, `state: ${s.state}`, `label:`, ...labelText(s.label).split('\n').map(l => `  ${l}`),
    `profile: ${s.profile ?? 'none'}`, `name: ${s.name ?? 'none'}`, `place: ${s.place ?? 'unknown'}`, `started by: ${s.startedBy ?? 'unknown'}`,
    `pair: ${s.pair ?? 'unknown'}`, ...(s.lastCommit ? [`last commit: ${s.lastCommit}`] : []), ...(s.actions?.length ? [`actions: ${s.actions.join(', ')}`] : []),
    `record: ${s.record}`, ...(s.lastReply ? ['last reply:', ...s.lastReply.split('\n').map(l => `  ${l}`)] : [])].join('\n');
}

// The sessions named by the Osgk-Session trailers of the target's commits, on its branch and on `ideas`, newest first.
export function trailerSessions(repo, target) {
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
// An open planner session of the target: running or idle, labelled for it, profile planner, and not marked closing.
export const openPlanner = (s, target, env = process.env, names = [target]) => (s.state === 'running' || s.state === 'idle') && (s.label?.target === target || names.includes(s.label?.target))
  && s.profile === 'planner' && !AD.marked(s.reference, 'closing', env);
// R2b O-2: the sessions this session started for the target (and its lineage) that no commit names yet, as Osgk-Session
// or Osgk-Started: the route commit names them, so that workers and reviewers are found from the commits. [] on any failure.
// Only the actions that start sessions for their work look (STARTERS): the others' routes read no session.
export const STARTERS = new Set(['idea.research', 'review.planning', 'change.execute', 'review.delivery', 'review.dispose']);
export function startedUnnamed(repo, target, me = caller(), env = process.env, action = null) {
  if (!me?.reference || !target || (action && !STARTERS.has(action))) return [];
  return AD.withPaseoCache(() => startedUnnamedNow(repo, target, me, env));
}
function startedUnnamedNow(repo, target, me, env) {
  try {
    const t = target.replace('/', ' ');
    const named = new Set((git(repo, ['log', '--all', '--format=%(trailers:key=Osgk-Session,valueonly,separator=%x1e)%x1e%(trailers:key=Osgk-Started,valueonly,separator=%x1e)'], {soft: true}) ?? '')
      .split(/[\x1e\n]/).map(l => l.trim().split(/\s+/)[1]).filter(Boolean));
    let names = [t]; try { names = AA.lineageOf(gitRun(repo, ['rev-parse', '--show-toplevel'])?.trim() || null, t).names; } catch {}
    // only the label copies no commit names are read, so a route whose sessions are all named reads none
    const refs = [...new Set(names.flatMap(n => hostByTarget(n, env, repo)))].filter(r => r !== me.reference && !named.has(r));
    return refs.map(r => readSession(r, me, env, {reply: false})).filter(s => s.startedBy === me.reference)
      .map(s => ({profile: s.profile ?? (['worker', 'executor', 'reviewer'].find(x => AD.hasLabel(s.reference, 'osgk-profile', x, env)) ?? 'session'), reference: s.reference}));
  } catch { return []; }
}
export function findSessions(target, repo = process.cwd(), me = caller(), env = process.env) {
  return AD.withPaseoCache(() => findSessionsNow(target, repo, me, env));
}
function findSessionsNow(target, repo, me, env) {
  // the lineage (C4 D1): a change and its idea are one target, so the sessions of each name are read
  let names = [target]; try { names = AA.lineageOf(gitRun(repo, ['rev-parse', '--show-toplevel'])?.trim() || null, target).names; } catch {}
  const fromCommits = names.flatMap(n => trailerSessions(repo, n));
  const refs = new Set([...fromCommits.map(s => s.reference), ...names.flatMap(n => hostByTarget(n, env, repo))]);
  const sessions = [...refs].map(ref => {
    const c = fromCommits.find(s => s.reference === ref);
    const s = readSession(ref, me, env, {reply: false});
    // C5 D5: a worker or executor launched moments ago may have no readable state yet; its label copy names the profile, so
    // execution-stop does not miss it (a planner still needs its request too: Sb task 1.2)
    const copied = s.profile ?? c?.profile ?? (s.state === 'missing' ? null : ['worker', 'executor'].find(x => AD.hasLabel(ref, 'osgk-profile', x, env)) ?? null);
    return {...s, profile: copied, lastCommit: c?.lastCommit ?? null, actions: c?.actions ?? [], foundBy: c ? 'commits' : 'label copy'};
  });
  // A session marked closing counts as closed, and the caller's lookup ignores the session its stored state replaces (Sb D1).
  const replaced = me?.reference ? (currentState(me, env).state?.replaces ?? null) : null;
  const planners = sessions.filter(s => openPlanner(s, target, env, names) && s.reference !== replaced);
  return {target, lineage: names, sessions, planner: planners.length === 1 ? planners[0].reference : null,
    plannerNote: planners.length === 1 ? null : planners.length ? `more than one planner session: ${planners.map(s => s.reference).join(', ')}` : 'no planner session is open'};
}

export function main() {
  const argv = process.argv.slice(2), json = argv.includes('--json');
  const ri = argv.indexOf('--repo'), repo = ri >= 0 ? argv[ri + 1] : process.cwd();
  const pos = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--repo');
  const [op, ...rest] = pos;
  const refuse = (line, code = 1) => { const c = json ? '' : contractBlock('session'); console.error(line + (c ? `\n${c}` : '')); process.exit(code); };
  const unknown = argv.find((a, i) => a.startsWith('--') && !['--json', '--repo', '--help'].includes(a));
  if (!op || op === 'help' || argv.includes('--help')) { console.log(withContract(USAGE, 'session')); process.exit(op || argv.includes('--help') ? 0 : 2); }
  if (OPS[op]) return OPS[op](argv.slice(argv.indexOf(op) + 1));
  if (unknown) refuse(`unknown option ${unknown}${didYouMean(unknown, USAGE)}\n${USAGE}`, 2);
  if (NOT_BUILT.includes(op)) refuse(`not-built (stop): osgk session ${op} is not built yet.`);
  if (op === 'read') {
    const me = caller(), ref = rest[0] ?? me.reference;
    if (!ref) refuse('no-session (stop): no reference was given and the caller\'s own cannot be read; pass the session\'s reference');
    const s = readSession(ref, me);
    // The contract first and the fields last, so that `| tail` keeps the fields (Sb D6, decision 5).
    const block = json ? null : contractBlock('session');
    console.log(json ? JSON.stringify(s, null, 2) : [block, showSession(s)].filter(Boolean).join('\n\n'));
    return;
  }
  if (op === 'find') {
    if (!rest.length) { let v; try { v = overview(repo); } catch (e) { refuse(`records-unreadable (stop): the overview cannot read the records: ${e.message}`); } console.log(json ? JSON.stringify(v, null, 2) : withContract(showOverview(v), 'session')); return; }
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

// ---- find with no target: the overview (design D5). Reads through state.mjs; stores nothing.
import {loadChanges, ideasRead, ideaSlugs, loadIdea} from './lib/state.mjs';
import {readLedgers} from './lib/ledger.mjs';
import {routeLeadsTo} from './lib/session-ops.mjs';
import {load as loadFramework} from './lib/framework.mjs';
import * as AA from './lib/action-admission.mjs';
const loadFw = () => loadFramework(joinPath(dirOf(toPath(import.meta.url)), '..'));
function statusOf(repo, kind, name) {
  let ledgers = [];
  try { ledgers = readLedgers(repo, {kind, name}).ledgers.filter(l => l.ledger === (kind === 'change' ? 'change-ledger' : 'idea-ledger')); } catch { return 'no route recorded'; }
  const routed = ledgers.flatMap(l => l.entries).filter(e => e.header.route && e.header.action).sort((a, b) => String(a.header.date).localeCompare(String(b.header.date)) || a.number - b.number);
  const last = routed.at(-1);
  if (!last) return 'no route recorded';
  return routeLeadsTo(last.header.action, last.header.route) ?? `${last.header.action} / ${last.header.route} (the route leads to no action in the catalogue)`;
}
export function overview(repo) {
  const top = git(repo, ['rev-parse', '--show-toplevel'], {soft: true})?.trim() ?? repo;
  const changes = loadChanges(top), ideas = ideasRead(top), entries = [];
  const active = changes.filter(c => c.state === 'active');
  if (ideas) for (const slug of ideaSlugs(top, ideas)) {
    const i = loadIdea(top, slug, {}, changes, ideas);
    if (!['not started', 'started'].includes(i.state)) continue;
    if (i.changes?.length === 1 && active.some(c => c.name === i.changes[0].name)) continue;   // carried on as its one change: listed as the change
    entries.push({kind: 'idea', name: slug});
  }
  for (const c of active) entries.push({kind: 'change', name: c.name});
  return {repository: top, entries: entries.map(e => {
    const f = findSessions(`${e.kind} ${e.name}`, top);
    const pl = f.planner ? f.sessions.find(s => s.reference === f.planner) : null;
    return {...e, status: statusOf(top, e.kind, e.name), planner: pl ? {reference: pl.reference, name: pl.name, state: pl.state, lastReply: pl.state === 'idle' || pl.state === 'closed' ? hostLastReply(pl.reference, [NO_RECORD, REVIEWER_RECORD].includes(pl.record) ? null : pl.record) : null} : null, plannerNote: f.plannerNote};
  })};
}
export function showOverview(v) {
  return [`repository: ${v.repository}`, ...(v.entries.length ? [] : ['nothing is underway']), ...v.entries.map(e => [``, `${e.kind} ${e.name}`, `  status: ${e.status}`,
    e.planner ? `  planner session: ${e.planner.name ?? e.planner.reference} (${e.planner.state}), open with: ${e.planner.reference}` : `  planner session: ${e.plannerNote}`,
    ...(e.planner?.lastReply ? ['  last reply:', ...e.planner.lastReply.split('\n').map(l => `    ${l}`)] : [])].join('\n'))].join('\n');
}

// ---- start (design D4) ----
import {existsSync, readFileSync, writeFileSync, mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {listFollowUps} from './lib/follow-ups.mjs';
import {readAt} from './lib/git-store.mjs';
import {resolve as resolvePath} from 'node:path';
import {claimPlanner, TargetBusy, parseStart, correctedCall, recoveryOf, deriveRepo, placeFor, composePacket, launchDecision, correctedArgs, stronger, PROFILES as ALL_PROFILES, actionIds, PAIR_SOURCES} from './lib/session-ops.mjs';
import {roleFor, resolvePair, TIERS} from './lib/model-roles.mjs';
import {checkAdmission} from './lib/admission.mjs';
import * as AD from './lib/session-adapter.mjs';
import {sessionName} from './lib/label.mjs';
import {withTargetLock} from './lib/target-lock.mjs';
import * as EX from './lib/execute.mjs';
import {acceptanceStands} from './lib/complete-steps.mjs';
import {worktreePlace} from './lib/change-place.mjs';

const gitRun = (dir, args) => git(dir, args, {soft: true});
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Every check of `start`, in one pass, before any effect. Returns {problems, plan} where plan holds what the effects need.
// `ownerDirection` (D10, internal, never a CLI option): the owner's words a hand-off records as the new planner's label direction.
export function startChecks(argv, {env = process.env, cwd = process.cwd(), ownerDirection = null, checkTurn = true} = {}) {
  const {items, options: o, problems} = parseStart(argv);
  const add = (code, fix, correct) => problems.push({code, fix, ...(correct ? {correct} : {})});
  if (o['from-follow-up'] !== undefined) add('bad-option', '--from-follow-up is resolved by `start` before its checks; this call reached them with it still given', {remove: '--from-follow-up'});
  if (!o.profile) add('missing-option', 'pass --profile <profile>', {add: ['--profile', '<profile>']});
  else if (o.profile === 'reviewer' && o['task-file'] === undefined) add('missing-option', 'a reviewer starts with its packet as the first prompt: pass --task-file <packet> --task-by agent (reviewer-dispatch writes it)', {add: ['--task-file', '<packet>']});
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
  // task 7.1 of change kit-breaking-defect-fixes: a reviewer may be started with the review key of its kind, so that the pair configured for that key (a change's own layer too) resolves
  if (o.key !== undefined && (!ROLE_KEYS.includes(o.key) || o.profile !== 'reviewer')) add('bad-option', `--key is one of ${ROLE_KEYS.join(', ')}, and only for a reviewer`);
  const rolePair = o.profile && ALL_PROFILES.includes(o.profile) ? resolvePair(loaded, roleFor(loaded, o.key !== undefined && ROLE_KEYS.includes(o.key) && o.profile === 'reviewer' ? o.key : o.profile), tier) : null;
  let pair = null, pairSource = null;
  if (!!o.model !== !!o.thinking) add('missing-option', '--model and --thinking go together');
  else if (o.model) {
    pair = {model: o.model, thinking: o.thinking};
    if (!o['pair-source']) add('missing-option', 'a named pair needs --pair-source plan, orchestration or owner', {add: ['--pair-source', '<plan|orchestration|owner>']});
    else if (o.action === 'execute.worker' && !['owner', 'orchestration'].includes(o['pair-source'])) add('bad-option', `a worker's pair comes from the owner's words or an agreed orchestration (--pair-source owner|orchestration), not ${o['pair-source']}; the plan's Executor pair line names the executor's pair only, and a model the Execution direction names for workers is an agreed orchestration (--pair-source orchestration). With neither, name no pair: the worker role's default is used`);
    else pairSource = o['pair-source'];
  } else if (rolePair) {
    if (!rolePair.ok) add('no-profile', `${rolePair.detail}; set the role in a settings layer, or name a pair (--model, --thinking, --pair-source)`);
    else { pair = rolePair.pair; pairSource = `role ${rolePair.role}, tier ${tier}`; }
  }
  if (pair) { const inv = AD.inventoryHas(pair, env, AD.providerFor(o.profile));
    if (!inv.ok && o.profile === 'reviewer' && inv.reason === 'provider-unavailable') add('reviewer-provider-missing', AD.providerMissing(inv.provider));
    else if (!inv.ok) add('pair-unavailable', `${pair.model} ${pair.thinking}: ${inv.reason}${inv.detail ? ` (${inv.detail})` : ''}; nothing is substituted: name an available pair or ask the owner`); }
  // K2 D11: one fixed rule; a roles layer that cannot be read refuses every launch
  if (!loaded.usable) add('roles-unreadable', `a model-roles layer cannot be read or is malformed (${loaded.reason}); correct the file, then start again`);
  const me = caller(env);
  // the owner's turn since the kit's ask (decision 1): read in the calling session, never the new one; a pass clears the ask, so a
  // validation (checkTurn false, the corrected call of showStart) never reads it
  const ownerTurn = checkTurn && typeof o.approval === 'string' && o.approval.trim() ? ownerTurnAfterAsk({me, key: 'launch', env}) : null;
  const decision = launchDecision({ownerTurn, approval: o.approval, coveredBy: o['covered-by'], escalationApproval: o['escalation-approval'], tier,
    pairSource: o['pair-source'], stronger: pair && rolePair?.ok && o.model ? stronger(pair, rolePair.pair) : false});
  if (!decision.start && decision.turn) askedOwner(me.reference, 'launch', env);
  if (!decision.start) add(decision.code, decision.fix, decision.code === 'launch-not-approved' ? {add: ['--approval', '"<owner\'s words>"'], ...(o['pair-source'] === 'owner' && o['covered-by'] !== undefined ? {remove: '--covered-by'} : {})} : decision.code === 'escalation-not-approved' ? {add: ['--escalation-approval', '"<owner\'s words>"']} : null);
  // The adapter, the caller and its label.
  const adapter = adapterSetting(loaded, AD.detectedAdapter(env));
  if (!AD.BUILT_ADAPTERS.includes(adapter.adapter)) add('adapter-not-built', `the session adapter is ${adapter.adapter ?? 'none'} (${adapter.how}); only ${AD.BUILT_ADAPTERS.join(', ')} is built`);
  if (!me.reference) add('no-caller-reference', 'the caller\'s own reference cannot be read; run the call from a session the kit can see');
  const myLabel = me.reference ? currentState(me, env).state?.label : null;
  if (target?.startsWith('change ') && myLabel?.target?.startsWith('change ') && myLabel.target !== target) add('label-names-another-change', `the caller's label names ${myLabel.target}, not ${target}; start it from a session of that change, or change your label with session-label`);
  // What is derived, and the place.
  const d = deriveRepo(gitRun, cwd);
  let where = {};
  if (d.problem) add(d.problem.code, d.problem.fix);
  else {
    if (!d.defaultBranch) add('default-branch-unknown', 'origin/HEAD is not set and the primary checkout has a detached HEAD; check out the default branch in the primary checkout, or give the repository a remote with a default branch');
    where = placeFor({profile: o.profile, target, place: o.place && resolvePath(cwd, o.place)}, d, gitRun, existsSync);
    for (const p of where.problems) add(p.code, p.fix);
    // K2 D9 item 7 (2b.5 Finding 7): the completion worker starts only on the owner's recorded yes
    if (o.action === 'change.complete' && o.profile === 'worker' && target?.startsWith('change ') && !acceptanceStands(worktreePlace(d.repo, target.slice(7)), target.slice(7)))
      add('no-acceptance', `the completion worker of ${target} starts only after the owner's yes: the change's ledger in ${worktreePlace(d.repo, target.slice(7))} records no acceptance entry with approved: yes later than a no. Ask the owner at owner-acceptance first`);
  }
  // The overlap check, among the target's sessions as `find` lists them.
  let restart = null;
  if (target && o.profile && me.reference && !d.problem) {
    const found = findSessions(target, d.repo, me, env).sessions;
    // C6 D9 return 1: an executor start is checked by the restart rule below, not by overlap
    const restarting = o.profile === 'executor' && o.action === 'change.execute' && target.startsWith('change ');
    const open = found.filter(s => (s.state === 'running' || s.state === 'idle') && s.reference !== o.replaces && !(restarting && s.profile === 'executor'));
    const ids = u => String(u ?? '').split(',').map(x => x.trim()).filter(Boolean), shares = (a, b) => o.action === 'execute.worker' ? ids(a).some(x => ids(b).includes(x)) : a === b;   // C5 D4: workers overlap on a shared task
    const same = open.filter(s => s.profile === o.profile && (o.profile === 'planner' || s.label?.action === o.action) && (o.unit === undefined || shares(s.unit, o.unit)));
    for (const s of same) add('overlap', `session ${s.reference} (${s.name ?? 'no name'}, ${s.state}) already has ${target}${o.profile === 'planner' ? '' : `, ${o.action}`} and profile ${o.profile}; pass --unit <name> for a second unit, --replaces ${s.reference}, or use that session`);
    // C6 D9 return 1: several executor starts under one plan passed. Refused while another executor of the change is in a turn;
    // a second or later start under the same --covered-by needs --restart-reason; an open idle or stopped executor is closed first.
    if (restarting) {
      const execs = found.filter(s => s.profile === 'executor' && s.label?.action === 'change.execute' && !['missing', 'closed'].includes(s.state));
      for (const s of execs.filter(s => s.state === 'running')) add('executor-in-turn', `executor ${s.reference} (${s.name ?? 'no name'}) of ${target} is in a turn; wait until its turn ends (osgk session wait ${s.reference}), then start again`);
      const earlier = found.filter(s => s.profile === 'executor' && s.state !== 'missing' && o['covered-by'] !== undefined && s.coveredBy === o['covered-by']);
      if (earlier.length && !String(o['restart-reason'] ?? '').trim()) add('restart-reason-needed', `${earlier.length === 1 ? 'an executor was' : `${earlier.length} executors were`} already started under "${o['covered-by']}" (${earlier.map(s => s.reference).join(', ')}); a restart needs --restart-reason "<text>", which is recorded and closes the earlier executor`, {add: ['--restart-reason', '"<text>"']});
      restart = {close: execs.filter(s => s.state !== 'running').map(s => s.reference), earlier: earlier.length};
    }
  }
  const adm = checkAdmission({env});
  if (adm.status === 'refused') add('host-memory', adm.reason === 'host-memory'
    ? `free memory ${adm.measured.memAvailableMib} MiB, pressure ${adm.measured.pressure}: not enough for one more session (${adm.failed.join(', ')}); close a session or wait` : `the admission settings cannot be read (${adm.detail})`);
  if (o.direction !== undefined && !(target && /^(route [0-9a-f]{7,40}|follow-up \S+)$/.test(o.direction))) add('bad-option', '--direction is "route <commit>" or "follow-up <id>", with --target (routes and follow-ups set it)');
  const label = target ? {mode: 'GOVERNED', target, action: o.action, ...(ownerDirection ? {direction: ownerDirection} : o.direction !== undefined ? {direction: o.direction} : {})} : null;
  // C5 D4: an execute.worker start composes the unit's packet from the plan's structured fields only, read in the worktree
  let unitPacketText = null;
  if (o.action === 'execute.worker' && target?.startsWith('change ')) {
    if (!o.unit) add('missing-option', 'execute.worker needs --unit <task>[,<task>…]', {add: ['--unit', '<tasks>']});
    else if (where.place) { const pk = EX.unitPacket(where.place, target.slice(7), o.unit); if (!pk.ok) add(pk.code, pk.message.replace(/^[^:]*: /, '')); else unitPacketText = EX.renderPacket(pk, {name: target.slice(7), here: false}); }
  }
  const packet = composePacket('start', {from: me.reference, target, action: o.action, title: target ? null : o.title, repo: d.repo, branch: where.branch,
    commit: where.commit, place: where.place, approval: o.approval, coveredBy: o['covered-by'], escalationApproval: o['escalation-approval'],
    pair, pairSource, task, taskBy: o['task-by'], unit: o.unit, unitPacket: unitPacketText,
    ...(ownerDirection && target ? {note: `handed on by ${me.reference}, which has no label; enter the action first: ./osgk ${o.action} ${o.action === 'review.dispose' && target.startsWith('idea ') ? '--idea ' : ''}${target.split(' ')[1]}`} : {})});
  return {problems, items, options: o, plan: {target, label, pair, pairSource, tier, me, d, where, task, adapter, packet, restart, handedOff: !!ownerDirection,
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
    // under the target lock (re-entered when a planner claim holds it): two starts at once find or make one workspace
    // task 3.6: a change's session on the primary checkout (the completion worker) joins the workspace that holds its planner
    const planner = !worktree && target.startsWith('change ') && o.profile !== 'planner' ? (findSessions(target, d.repo, me, env).planner
      ?? (me.reference && (({state: st}) => st?.profile === 'planner' && st?.label?.target === target)(currentState(me, env)) ? me.reference : null)) : null;
    const joined = planner ? AD.workspaceOfAgent(planner, env, {folder: d.primary, project: project.name}) : null;   // task 3.6a item 2: only on the place, in its project
    let ws = joined?.ok ? {ok: true, id: joined.id, made: false} : null;
    if (!ws) try { ws = withTargetLock(d.primary, target, () => AD.workspaceFor({project, folder: worktree ? where.place : d.primary, title: worktree ? `${target} · worktree` : target}, env), {env}); }
    catch (e) { if (!(e instanceof TargetBusy)) throw e; ws = {ok: false, code: 'target-busy', detail: e.message}; }
    if (!ws.ok) return {result: 'refused', problems: [{code: ws.code === 'workspace-ambiguous' ? 'place-ambiguous' : ws.code === 'target-busy' ? 'target-busy' : 'place-not-registered', fix: ws.detail}], packet};
    workspace = ws.id;
  } else {
    // D10 (3.7r2 case 13): the caller's own workspace on the place, in the checkout's project, else the folder's own
    const prj = me.reference ? AD.projectFor(d.primary, env, {make: false}) : null;
    const mine = prj?.ok ? AD.workspaceOfAgent(me.reference, env, {folder: where.place, project: prj.name}) : null;
    const ws = mine?.ok ? mine : AD.workspaceOfFolder(where.place, env);
    if (!ws.ok) return {result: 'refused', problems: [{code: ws.code === 'workspace-ambiguous' ? 'place-ambiguous' : 'place-not-registered', fix: ws.detail}], packet};
    workspace = ws.id;
  }
  const state = {label, profile: o.profile, startedBy: me.reference, pair: {...pair, source: plan.pairSource},
    ...(o.unit !== undefined ? {unit: o.unit} : {}), ...(o.reason !== undefined ? {reason: o.reason} : {}),
    ...(o.ceiling !== undefined ? {ceiling: Number(o.ceiling)} : {}), ...(o.replaces !== undefined ? {replaces: o.replaces} : {}),
    ...(o['fresh-for'] !== undefined ? {freshFor: o['fresh-for']} : {}), ...(o.pendingContext ? {pendingContext: o.pendingContext} : {}),
    ...(o.direction !== undefined && !plan.handedOff ? {pendingDirection: o.direction, directionToCheck: true} : {}), ...(plan.handedOff ? {handedOff: true} : {}),
    ...(plan.restart && o['covered-by'] !== undefined ? {coveredBy: o['covered-by']} : {}), ...(plan.restart && o['restart-reason'] !== undefined ? {restartReason: o['restart-reason']} : {})};
  // C6 D9 return 1: the change's open idle or stopped executor is closed first, so only one executor runs at a time
  const closedFirst = [];
  for (const ref of plan.restart?.close ?? []) {
    const why = `replaced by a restart: ${o['restart-reason'] ?? `a new executor start (${o['covered-by'] ?? 'no covered-by'})`}`;
    AD.mark(ref, 'closing', why, env);
    const c = closeOne(ref, readSession(ref, me, env), env);
    closedFirst.push(`${ref} ${c.result}${c.result === 'closed' ? ` (${why})` : `: ${c.reason}`}`);
  }
  // C4 D6: a reviewer starts on its packet, under its provider, and writes no request: it loads no K extension, so it keeps no record
  const reviewer = o.profile === 'reviewer';
  const l = AD.launch({workspace, place: where.place, title: name, pair, labels: AD.labelPairs(state), provider: AD.providerFor(o.profile), ...(reviewer ? {prompt: plan.task} : {})}, env);
  if (l.status === 'uncertain') return {result: 'uncertain', marker: l.marker, reference: l.reference ?? null, detail: l.detail, packet};
  const ref = l.reference;
  if (!reviewer) { const stored = AD.storeFor(ref, state, {name, env}); if (stored.warning) warnings.push(stored.warning); }
  const det = AD.detach(ref, env); if (det) warnings.push(det);
  const v = AD.verify(ref, {place: where.place, pair, profile: o.profile}, env);
  if (!v.ok) {
    const c = AD.stopAndArchive(ref, env);
    return {result: 'refused', problems: [{code: 'place-mismatch', fix: `the session ${ref} is not as intended (${v.detail}); it was ${c.ok ? 'stopped and closed' : `not closed: ${c.detail}`}, and nothing was delivered`}], packet, reference: ref};
  }
  const sent = reviewer ? {ok: true} : AD.deliver(ref, packet, env);
  if (!sent.ok) return {result: 'uncertain', reference: ref, marker: l.marker, detail: `the session started, but the packet's delivery ${sent.unknown ? 'has an unknown outcome' : `failed: ${sent.detail}`}`, packet};
  const out = {result: 'started', reference: ref, name, place: where.place, pair: `${pair.model} ${pair.thinking}`, workspace, warnings,
    ...(closedFirst.length ? {closedFirst} : {}), ...(state.restartReason !== undefined ? {restartReason: state.restartReason} : {})};
  // Sb D1: replacing the caller marks it closing only now that the fresh session started, and closes it when its turn ends
  // (the detached close of `session close` with no reference). A refused or uncertain start returned above, with no mark.
  // The close's reason is the start's owner words, which come only from --approval. A --covered-by text or a reset's
  // --reason is not the owner's words: the close then records none, and the fresh session's stored reason and replaces keep the trail.
  const words = o.approval;
  if (o.replaces && o.replaces === caller(env).reference) { const c = doClose(words ? ['--owner-words', words] : [], {env, replace: true}); out.replaced = `${c.result}${c.note ? `: ${c.note}` : ''}${c.reason ? ` (${c.reason})` : ''}${c.problems ? `: ${c.problems.join('; ')}` : ''}`; }
  else if (o.replaces) { const c = doClose([o.replaces, ...(o.approval ? ['--owner-words', o.approval] : [])], {env}); out.replaced = c.result === 'refused' ? `left: ${c.problems.join('; ')}` : `${c.result}${c.reason ? `: ${c.reason}` : ''}`; }
  return out;
}
export function showStart(r, items, {env = process.env, cwd = process.cwd(), after = []} = {}) {
  const lines = [r.result === 'exists' ? `exists: ${r.name ?? r.reference} (${r.reference}, ${r.state})` : r.result];
  if (r.result === 'exists') lines.push(`nothing was started: ${r.target} already has a planner session; send the work to it (osgk session send ${r.reference} …)`);
  if (r.result === 'started') lines.push(`reference: ${r.reference}`, `name: ${r.name}`, `place: ${r.place}`, `pair: ${r.pair}`,
    ...(r.replaced ? [`replaced session: ${r.replaced}`] : []), ...(r.closedFirst ?? []).map(c => `closed earlier executor: ${c}`),
    ...(r.restartReason !== undefined ? [`restart reason: ${r.restartReason}`] : []), ...r.warnings.map(w => `warning: ${w}`));
  if (r.result === 'uncertain') lines.push(`marker: ${r.marker}`, `reference: ${r.reference ?? 'unknown'}`, `detail: ${r.detail}`, 'settle it with: osgk session read <reference>');
  if (r.result === 'refused') {
    for (const p of r.problems) lines.push(`${p.code} (${recoveryOf(p.code)}): ${p.fix}`);
    const fixed = items ? correctedCall(`${NAME} start`, items, r.problems) : null;
    // the corrected call is printed only when it passes the checks of form that a start runs (owner-stops-by-turn, task 6.2); the
    // owner-turn check records or clears an ask, so it is never run for this validation
    let passes = false;
    if (fixed) {
      try {
        const args = correctedArgs(items, r.problems), holes = args.some(a => /^<.*>$/.test(a));
        // a placeholder stands for a value the reader supplies, so what only its absence causes is not a problem of the form
        const left = startChecks(args, {env, cwd, checkTurn: false}).problems.filter(p => !(holes && ['missing-option', 'bad-action', 'bad-profile', 'bad-target', 'bad-option', 'launch-not-approved'].includes(p.code)));
        passes = left.length === 0;
      } catch { passes = false; }
    }
    if (fixed && passes) lines.push(`corrected call: ${fixed}`);
  }
  if (r.result !== 'started' && r.packet) lines.push('', 'packet (for the owner, to start the session by hand):', r.packet);
  // the last line says the outcome, so a packet printed above it is never read as a started session (owner-stops-by-turn, task 6.3)
  const outcome = {started: 'result: started', exists: 'result: refused, session not started', refused: 'result: refused, session not started', uncertain: `result: uncertain, settle it with osgk session read ${r.reference ?? '<reference>'}`}[r.result];
  lines.push(...after);   // the wait lines come before it, so the result is the last line
  if (outcome) lines.push(outcome);
  return lines.join('\n');
}

// start's checks and effects. For --profile planner with a target, under the target lock (Sb D3), from the overlap check
// through the stored state, so that two starts never both claim the target. {c, r}.
// routing-adapter D4: `--from-follow-up <id>` starts a planner session for a committed, confirmed follow-up's target. It replaces
// --target and --task-file; the follow-up's `for:` gives the target, `--action` the entry action (idea.intent by default for a new idea,
// with --slug). Nothing starts when the entry action is not built, or when the target already has a planner session, open or closed.
// Returns {argv} to run as an ordinary start, or {r} when it ends here.
function existingPlanner(x, env) {
  const have = findSessions(x.target, x.repo, x.me, env).sessions.filter(s => s.profile === 'planner' && s.label?.target === x.target);
  const pick = have.find(s => openPlanner(s, x.target, env)) ?? have[0];
  return pick ? {result: 'exists', reference: pick.reference, name: pick.name ?? null, state: openPlanner(pick, x.target, env) ? 'open' : 'closed', target: x.target} : null;
}
function resolveFollowUp(argv, {env, cwd}) {
  const {items, options: o} = parseStart(argv), refused = (...problems) => ({r: {result: 'refused', problems}});
  const id = o['from-follow-up'];
  if (!id || !/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(id)) return refused({code: 'bad-option', fix: '--from-follow-up needs the follow-up\'s id'});
  const clash = ['target', 'task-file', 'task-by', 'title', 'direction'].filter(k => o[k] !== undefined);
  if (clash.length) return refused({code: 'bad-option', fix: `--from-follow-up replaces ${clash.map(k => '--' + k).join(', ')}; drop ${clash.length > 1 ? 'them' : 'it'}`});
  if (o.profile !== undefined && o.profile !== 'planner') return refused({code: 'bad-option', fix: `--from-follow-up starts a planner session, not ${o.profile}`});
  const repo = gitRun(cwd, ['rev-parse', '--show-toplevel'])?.trim();
  if (!repo) return refused({code: 'default-branch-unknown', fix: 'this folder is not in a Git checkout'});
  const row = listFollowUps({repo}).filter(x => x.id === id);
  const f = row.find(x => !x.uncommitted);
  if (!f) return refused(row.length ? {code: 'not-committed', fix: `follow-up ${id} is only a draft; commit it with the route that wrote it before it starts a session`} : {code: 'no-such-follow-up', fix: `no follow-up ${id} on the ideas branch or in the drafts`});
  if (f.status === 'unconfirmed') return refused({code: 'unconfirmed', fix: `follow-up ${id} is unconfirmed: ask the owner whether it is for ${f.for}, then point it with their words (osgk follow-up point ${id} "${f.for}" --owner "<words>")`});
  if (f.status !== 'open') return refused({code: 'not-open', fix: `follow-up ${id} is ${f.status}; only an open one starts a session`});
  let target = f.for;
  const fresh = /^new idea: /.test(f.for);
  if (fresh) {
    if (!o.slug || !NAME_RE.test(o.slug)) return refused({code: 'missing-option', fix: `follow-up ${id} is for ${f.for}; pass --slug <slug> (lowercase words joined by hyphens) for the new idea`});
    const ir = ideasRead(repo);
    if (ir && ['idea.md', 'ledger.md'].some(x => readAt(repo, ir.ref, `ideas/${o.slug}/${x}`) !== null)) return refused({code: 'bad-option', fix: `idea ${o.slug} already exists; choose another --slug`});
    target = `idea ${o.slug}`;
  } else if (o.slug !== undefined) return refused({code: 'bad-option', fix: `--slug names a new idea; follow-up ${id} is for ${f.for}`});
  const action = o.action ?? (fresh ? 'idea.intent' : null);
  if (!action) return refused({code: 'missing-option', fix: `pass --action <action id>, the action that starts for ${target} (rule routing.entry-action)`});
  if (!actionIds().includes(action)) return refused({code: 'bad-action', fix: `"${action}" is not an action of the catalogue`});
  if (!AA.ACTIONS.includes(action)) return refused({code: 'not-built', fix: `osgk ${action} is not built yet; nothing was started`});
  const me = caller(env), dir = mkdtempSync(joinPath(tmpdir(), 'osgk-followup-')), file = joinPath(dir, 'first-message.md');
  const words = f.authority && f.authority !== 'none yet' ? f.authority : 'none recorded';
  writeFileSync(file, [`Follow-up ${id} starts ${action} for ${target}.`, `summary: ${f.summary}`, `owner's words: ${words}`, '', f.body ?? ''].join('\n').replace(/\s+$/, '') + '\n');
  const drop = new Set(['--from-follow-up', '--slug', '--action', '--profile']);
  const rest = []; for (const [k, v] of items) { if (drop.has(k)) continue; rest.push(k); if (v !== undefined) rest.push(v); }
  // the launch's owner act is the caller's (--approval or --covered-by, passed through in `rest`); with neither, the follow-up taken now is the act (D4)
  const act = o.approval === undefined && o['covered-by'] === undefined ? ['--covered-by', `follow-up ${id} taken now`] : [];
  return {target, file, dir, repo, me, argv: ['--profile', 'planner', '--target', target, '--action', action, '--direction', `follow-up ${id}`, '--task-file', file, '--task-by', 'agent', ...act, ...rest]};
}
export function startRun(argv, {env = process.env, cwd = process.cwd(), ownerDirection = null} = {}) {
  if (parseStart(argv).options['from-follow-up'] !== undefined) {
    const x = resolveFollowUp(argv, {env, cwd});
    if (x.r) return {c: {items: [], options: {}, plan: {}}, r: x.r};
    try {
      return claimPlanner(x.repo, x.target, () => {
        const ex = existingPlanner(x, env);
        if (ex) return {c: {items: [], options: {}, plan: {}}, r: ex};
        return startRun(x.argv, {env, cwd});
      }, {env});
    } catch (e) {
      if (!(e instanceof TargetBusy)) throw e;
      return {c: {items: [], options: {}, plan: {}}, r: {result: 'refused', problems: [{code: 'target-busy', fix: e.message.replace(/^target-busy \(retry-safe\): /, '')}]}};
    } finally { rmSync(x.dir, {recursive: true, force: true}); }
  }
  const once = () => { const c = startChecks(argv, {env, cwd, ownerDirection}); return {c, r: c.problems.length ? {result: 'refused', problems: c.problems, packet: c.plan.packet} : startEffects(c, env)}; };
  const {options: o, items} = parseStart(argv);
  const repo = o.profile === 'planner' && /^(change|idea) \S+$/.test(o.target ?? '') ? gitRun(cwd, ['rev-parse', '--show-toplevel'])?.trim() : null;
  if (!repo) return once();
  try { return claimPlanner(repo, o.target, once, {env}); } catch (e) {
    if (!(e instanceof TargetBusy)) throw e;
    return {c: {items, options: o, plan: {}}, r: {result: 'refused', problems: [{code: 'target-busy', fix: e.message.replace(/^target-busy \(retry-safe\): /, '')}]}};
  }
}
function startMain(argv) {
  const json = argv.includes('--json');
  if (argv.includes('--help')) { console.log(withContract(`usage: ${START_USAGE}`, 'session')); process.exit(0); }
  const {c, r} = startRun(argv);
  if (r.result === 'started' && c.options.wait) r.wait = doWait([r.reference], {ceiling: c.options.ceiling ? Number(c.options.ceiling) : null});
  console.log(json ? JSON.stringify(r, null, 2) : showStart(r, c.items, {env: process.env, cwd: process.cwd(), after: r.wait ? Object.entries(r.wait).map(([k, w]) => `wait ${k}: ${w.result}${w.reason ? ` (${w.reason})` : ''}${w.lastReply ? `\nlast reply:\n${w.lastReply}` : ''}`) : []}));
  process.exit(r.result === 'started' || r.result === 'exists' ? 0 : 1);
}
// ---- return, send, wait, close, branch (design D5, D7) ----
const SLICE_MS = 30000, CALL_MS = 10 * 60000, STALL_MS = 5 * 60000, IDLE_WAIT_MS = 30000;
const clock = {now: () => Date.now(), sleep: ms => AD.sleepMs(ms)};
// Options of the form --name value, and the positional words. Unknown options are problems.
function opts(argv, valued, flags = ['--json']) {
  const o = {}, pos = [], bad = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (flags.includes(a)) o[a.slice(2)] = true;
    else if (valued.includes(a)) { if (argv[i + 1] === undefined || argv[i + 1].startsWith('--')) bad.push(`missing-option (retry-safe): ${a} needs a value`); else o[a.slice(2)] = argv[++i]; }
    else if (a.startsWith('--')) bad.push(`unknown-option (retry-safe): ${a} is not an option${nearest(a, [...valued, ...flags])}`);
    else pos.push(a);
  }
  return {o, pos, bad};
}
const nearest = (a, known) => { const n = known.filter(k => distanceOf(a, k) <= 2); return n.length === 1 ? `; did you mean ${n[0]}?` : ''; };
import {distance as distanceOf} from './lib/session-ops.mjs';
const sameRepo = (a, b) => !!a && !!b && AD.commonDir(a) === AD.commonDir(b);
// Waits up to `ms` for the harness to report the session idle. true when it did.
function waitIdle(reference, ms, env, c = clock) {
  const end = c.now() + ms;
  for (;;) {
    if (AD.hostSession(reference, env).state === 'idle') return true;
    if (c.now() >= end) return false;
    c.sleep(Math.min(500, Math.max(1, end - c.now())));
  }
}
// D7's four steps for a destination in a turn. {result: 'delivered'|'queued', note?}
export function deliverOrQueue(reference, delivery, env = process.env, c = clock) {
  const path = AD.queueDelivery(reference, delivery, env);
  if (AD.isBusy(reference, env)) return {result: 'queued'};
  const taken = AD.take(path);
  if (!taken) return {result: 'queued'};
  if (!waitIdle(reference, Number(env.OSGK_IDLE_WAIT_MS) || IDLE_WAIT_MS, env, c)) { AD.putBack(taken, path); return {result: 'queued', note: 'the harness did not report the session idle in time; the packet is delivered when it next settles'}; }
  const sent = AD.deliver(reference, delivery.packet, env);
  if (!sent.ok) { AD.putBack(taken, path); return {result: 'queued', note: `the delivery failed (${sent.detail}); the packet is delivered when the session next settles`}; }
  AD.dropTaken(taken);
  return {result: 'delivered'};
}

export function doReturn(argv, {env = process.env, cwd = process.cwd(), c = clock} = {}) {
  const {o, bad} = opts(argv, ['--target', '--commit', '--text-file', '--by', '--approval', '--covered-by', '--action', '--direction']);
  if (o.target !== undefined && !/^(idea|change) [a-z0-9]+(-[a-z0-9]+)*$/.test(o.target)) bad.push(`bad-target (retry-safe): "${o.target}" is not "idea <slug>" or "change <name>"`);
  if (o['text-file'] !== undefined && !['owner', 'agent'].includes(o.by)) bad.push('missing-option (retry-safe): --text-file needs --by owner or --by agent');
  const me = caller(env);
  if (!me.reference) bad.push('no-caller-reference (stop): the caller\'s own reference cannot be read');
  if (bad.length) return {result: 'refused', problems: bad};
  let text = null;
  if (o['text-file']) { try { text = readFileSync(resolvePath(cwd, o['text-file']), 'utf8'); } catch { return {result: 'refused', problems: [`missing-option (retry-safe): --text-file ${o['text-file']} cannot be read`]}; } }
  const repo = gitRun(cwd, ['rev-parse', '--show-toplevel'])?.trim() ?? cwd;
  const [kind, name] = (o.target ?? '').split(' ');
  const commit = o.commit ?? (o.target ? branchTip(repo, kind === 'change' ? `change/${name}` : 'ideas').tip : gitRun(repo, ['rev-parse', 'HEAD'])?.trim());
  // The packet names the target it goes to: a target-less return that falls back to its label's target (Sb D2) recomposes it.
  const compose = t => { const [k, n] = (t ?? '').split(' '), br = t ? (k === 'change' ? `change/${n}` : 'ideas') : null;
    return composePacket('return', {from: me.reference, target: t, action: o.action, repo, branch: br,
      commitOfResult: t === o.target ? commit : (o.commit ?? branchTip(repo, br).tip), task: text, taskBy: o.by, note: t ? null : 'this is a return to the session that started the sender'}); };
  // K3 D8: the completion worker has finished, and no answer is due: tell the planner to close it before it reports
  const closeNow = () => {
    const self = kind === 'change' && name ? readSession(me.reference, me, env, {reply: false}) : null;   // review finding 2: a worker that leaves out --action is still the completion worker its own label says
    if ((o.action ?? self?.label?.action) !== 'change.complete' || !self || self.profile !== 'worker') return null;
    const msg = gitRun(repo, ['show', '-s', '--format=%B', commit]) ?? '';
    if (!/^Osgk-Route: archived$/m.test(msg) || !/^Osgk-From: change\.complete$/m.test(msg)) return null;
    let ref = null; try { ref = defaultRef(repo); } catch { /* no default branch: not integrated */ }
    const local = ref ? ref.replace(/^origin\//, '') : null;
    if (!local || gitRun(repo, ['merge-base', '--is-ancestor', commit, `refs/heads/${local}`]) === null) return null;
    return `close now: the completion worker ${me.reference} has finished and no answer is due; run osgk session close ${me.reference} before you report to the owner`;
  };
  // The close-now line follows the packet's first line, so every message the kit delivers starts with its head and is never an owner turn.
  const packet = ((p, c) => { if (!c) return p; const at = p.indexOf('\n'); return at < 0 ? `${p}\n${c}` : `${p.slice(0, at)}\n${c}${p.slice(at)}`; })(compose(o.target), closeNow());
  const done = r => { AD.mark(me.reference, 'returned', new Date(c.now()).toISOString(), env); return {...r, packet}; };
  if (!o.target) return returnTo({o, me, repo, packet, done, env, cwd, c, compose});
  // A return to a target's planner session takes the target lock from its lookup through its reopen or fresh start (Sb D3).
  try { return claimPlanner(repo, o.target, () => returnTo({o, me, repo, packet, done, env, cwd, c}), {env}); } catch (e) {
    if (!(e instanceof TargetBusy)) throw e;
    return {result: 'refused', problems: [e.message], packet};
  }
}
function returnTo({o, me, repo, packet, done, env, cwd, c, compose}) {
  let dest;
  if (o.target) {
    const f = findSessions(o.target, repo, me, env);
    const open = f.sessions.filter(s => openPlanner(s, o.target, env, f.lineage));
    if (open.length > 1) return done({result: 'left-in-records', reason: `more than one session claims ${o.target}: ${open.map(s => s.reference).join(', ')}`});
    if (!open.length) {
      if (me.reference && f.sessions.some(s => s.reference === me.reference && s.profile === 'planner')) return done({result: 'self'});
      return done(bringBack({o, f, me, repo, packet, env, cwd}));
    }
    dest = open[0].reference;
  } else {
    const mine = readSession(me.reference, me, env);
    // D10 (3.7r2 amendment 5): a handed-off planner was started by the unlabelled session the owner spoke to; a return names its target
    if (mine.handedOff) return {result: 'refused', problems: ['return-target-needed (retry-safe): this planner session was handed the work by an unlabelled session, so a return with no target has no planner to go to; pass --target "<idea <slug>|change <name>>" (and --action) for the session it returns to'], packet};
    dest = mine.startedBy ?? null;
    // Sb D2: a target-less return whose destination is closed or missing goes to the planner of the caller's label's target
    const t = mine.label?.target ?? null;
    const gone = !dest || ['closed', 'missing'].includes(AD.hostSession(dest, env).state);
    if (gone && t && /^(idea|change) \S+$/.test(t)) {
      const p2 = compose(t), done2 = r => ({...done(r), packet: p2});
      try { return claimPlanner(repo, t, () => returnTo({o: {...o, target: t}, me, repo, packet: p2, done: done2, env, cwd, c}), {env}); }
      catch (e) { if (!(e instanceof TargetBusy)) throw e; return done({result: 'left-in-records', reason: e.message}); }
    }
    if (!dest) return done({result: 'left-in-records', reason: 'the caller\'s stored state names no session that started it'});
  }
  if (dest === me.reference) return done({result: 'self'});
  const h = AD.hostSession(dest, env);
  if (h.state === 'closed' || h.state === 'missing') return done({result: 'left-in-records', reason: `the destination ${dest} is ${h.state}`});
  if (!sameRepo(h.place, repo)) return done({result: 'left-in-records', reason: `the destination ${dest} works in another repository (${h.place})`});
  if (h.state === 'idle' && !AD.isBusy(dest, env)) {
    const sent = AD.deliver(dest, packet, env);
    return done(sent.ok ? {result: 'delivered', reference: dest} : {result: 'left-in-records', reason: `the harness refused the delivery: ${sent.detail}`});
  }
  const q = deliverOrQueue(dest, {packet, from: me.reference, kind: 'return'}, env, c);
  return done({...q, reference: dest});
}

// No planner session of the target is open (Sb D2): an effectively new correction routed to the action starts a fresh one,
// leaving the closed one closed; else the newest closed planner session in this repository is brought back with the packet;
// else, or when that fails, a fresh one in the named action; else left in the records. Under the caller's target lock.
function bringBack({o, f, me, repo, packet, env, cwd}) {
  const action = o.action ?? null, [kind, name] = o.target.split(' ');
  let note = null;
  if (action) {
    const field = loadFw().actions.find(a => a.id === action)?.fields.Context;
    const ctx = AA.contextOf(field, AA.contextLedgers(repo, {slug: kind === 'idea' ? name : null, change: kind === 'change' ? name : null}),
      {action, leadsTo: x => routeLeadsTo('review.dispose', x), used: k => f.sessions.some(s => s.profile === 'planner' && s.freshFor === k)});
    if (ctx.context === 'fresh') return fresh({o, action, packet, env, cwd, extra: ['--fresh-for', ctx.entry.key], note: `an effectively new correction (${ctx.entry.key}): the closed planner session stays closed`});
  }
  const closed = f.sessions.filter(s => s.profile === 'planner' && s.label?.target === o.target && s.reference !== me.reference
    && (s.state === 'closed' || AD.marked(s.reference, 'closing', env)) && sameRepo(s.cwd ?? AD.hostSession(s.reference, env).place, repo));
  if (closed.length) {
    const back = closed[0], sent = AD.deliver(back.reference, packet, env, {reopen: true}), h = sent.ok ? AD.hostSession(back.reference, env) : null;
    if (sent.ok && h && !['closed', 'missing'].includes(h.state)) { AD.unmark(back.reference, 'closing', env); return {result: 'reopened', reference: back.reference, name: back.name ?? null}; }
    note = `the closed planner session ${back.reference} could not be reopened: ${sent.ok ? `it is ${h?.state ?? 'unknown'} after the delivery` : sent.detail}`;
  }
  if (!action) return {result: 'left-in-records', reason: `no planner session of ${o.target} is open${note ? ` (${note})` : ''}, and no --action names the action a fresh one would enter`};
  return fresh({o, action, packet, env, cwd, extra: [], note, pending: note});
}
// pending: an Osgk-Context line stored with the fresh session for its first commit (D4 step 3; S §7).
function fresh({o, action, packet, env, cwd, extra, note, pending = null}) {
  const args = ['--profile', 'planner', '--target', o.target, '--action', action, ...extra, ...(note ? ['--reason', note] : []), ...(o.approval ? ['--approval', o.approval] : []), ...(o['covered-by'] ? ['--covered-by', o['covered-by']] : []), ...(o.direction ? ['--direction', o.direction] : [])];
  const chk = startChecks(args, {env, cwd});
  if (chk.problems.length) return {result: 'left-in-records', reason: `a fresh planner session cannot start: ${chk.problems.map(p => p.code).join(', ')}`, problems: chk.problems.map(p => `${p.code} (${recoveryOf(p.code)}): ${p.fix}`)};
  chk.plan.packet = packet;
  if (pending) chk.options.pendingContext = `fresh, ${pending}`;
  const r = startEffects(chk, env);
  return r.result === 'started' ? {result: 'started-fresh', reference: r.reference, name: r.name, ...(note ? {note} : {})} : {result: 'left-in-records', reason: `the fresh start was ${r.result}: ${r.detail ?? r.problems?.map(p => p.code).join(', ')}`};
}

export function doSend(argv, {env = process.env, cwd = process.cwd(), c = clock} = {}) {
  const {o, pos, bad} = opts(argv, ['--text-file', '--by', '--target', '--action'], ['--json', '--wait']);
  const ref = pos[0];
  if (!ref) bad.push('missing-option (retry-safe): send needs the session\'s reference');
  if (!!o['text-file'] === !!o.target) bad.push('missing-option (retry-safe): pass --text-file <file> --by <owner|agent>, or --target with --action');
  if (o['text-file'] && !['owner', 'agent'].includes(o.by)) bad.push('missing-option (retry-safe): --text-file needs --by owner or --by agent');
  if (o.target && (!/^(idea|change) [a-z0-9]+(-[a-z0-9]+)*$/.test(o.target) || !actionIds().includes(o.action ?? ''))) bad.push('bad-target (retry-safe): a route\'s packet needs a valid --target and --action');
  const me = caller(env);
  if (!me.reference) bad.push('no-caller-reference (stop): the caller\'s own reference cannot be read');
  if (bad.length) return {result: 'refused', problems: bad};
  let text = null;
  if (o['text-file']) { try { text = readFileSync(resolvePath(cwd, o['text-file']), 'utf8'); } catch { return {result: 'refused', problems: [`missing-option (retry-safe): --text-file ${o['text-file']} cannot be read`]}; } }
  const s = readSession(ref, me, env);
  if (s.state !== 'missing' && s.startedBy !== me.reference) return {result: 'refused', problems: [`not-started-by-caller (stop): ${ref} was not started by this session (started by ${s.startedBy ?? 'unknown'})`]};
  if (s.state === 'missing' || s.state === 'closed') return {result: 'not-delivered', reason: `the session is ${s.state}`};
  if (s.state === 'running' || AD.isBusy(ref, env)) return {result: 'not-delivered', reason: 'the session is in a turn'};
  const repo = gitRun(cwd, ['rev-parse', '--show-toplevel'])?.trim() ?? cwd;
  const [kind, name] = (o.target ?? '').split(' ');
  const packet = composePacket('send', {from: me.reference, target: o.target, action: o.action, repo,
    branch: o.target ? (kind === 'change' ? `change/${name}` : branchTip(repo, 'ideas').ref ? 'ideas' : null) : null,
    commit: o.target && kind === 'change' ? branchTip(repo, `change/${name}`).tip : null, task: text, taskBy: o.by});
  const sent = AD.deliver(ref, packet, env);
  if (!sent.ok) return {result: 'not-delivered', reason: `the harness cannot deliver into it: ${sent.detail}`};
  const r = {result: 'delivered', reference: ref};
  if (o.wait) r.wait = doWait([ref], {env, c, me});
  return r;
}

// wait: per reference, finished | running | stalled | failed. Time is passed in (`c`).
export function doWait(refs, {env = process.env, c = clock, me = caller(env), ceiling = null, callMs = CALL_MS, sliceMs = SLICE_MS} = {}) {
  const who = me.reference ?? 'owner', start = c.now(), out = {};
  for (const r of refs) AD.mark(r, `waiting-${who}`, '', env);
  try {
    let left = [...refs];
    for (;;) {
      for (const ref of [...left]) {
        const res = waitOnce(ref, {env, c, who, ceiling});
        if (res) { out[ref] = res; left = left.filter(x => x !== ref); }
      }
      if (!left.length) break;
      if (c.now() - start >= callMs) { for (const ref of left) out[ref] = {result: 'running'}; break; }
      c.sleep(Math.min(sliceMs, 2000, Math.max(1, callMs - (c.now() - start))));
    }
  } finally { for (const r of refs) AD.unmark(r, `waiting-${who}`, env); }
  for (const [ref, r] of Object.entries(out)) if (r.result === 'finished' || r.result === 'failed') {
    for (const p of AD.deliveries(who, env)) { const d = (() => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; } })(); if (d?.kind === 'notice' && d.from === ref) { try { unlinkSync(p); } catch {} } }
  }
  return out;
}
import {unlinkSync} from 'node:fs';
function waitOnce(ref, {env, c, who, ceiling}) {
  const h = AD.hostSession(ref, env);
  if (h.state === 'missing') return {result: 'failed', reason: 'the session is missing'};
  const file = findSessionFile(ref, h.place, env);
  const settling = AD.deliveries(ref, env).length > 0 || AD.marked(ref, 'settling', env);
  if ((h.state === 'idle' || h.state === 'closed') && !AD.isBusy(ref, env) && !settling) {
    AD.unmark(ref, `wait-${who}.json`, env);
    if (AD.endedInError(file)) return {result: 'failed', reason: 'the session ended in an error', lastReply: hostLastReply(ref, file, env)};
    return {result: 'finished', lastReply: hostLastReply(ref, file, env)};
  }
  const now = c.now(), size = AD.recordSize(ref, file, env);
  const rec = AD.readMark(ref, `wait-${who}.json`, env) ?? {since: now, size, grewAt: now};
  if (size !== rec.size) { rec.size = size; rec.grewAt = now; }
  AD.mark(ref, `wait-${who}.json`, rec, env);
  const stored = currentState({reference: ref, file}, env).state;
  const ceil = (ceiling ?? stored?.ceiling ?? null);
  if (ceil && now - rec.since >= ceil * 60000) { AD.stop(ref, env); AD.unmark(ref, `wait-${who}.json`, env); return {result: 'failed', reason: `still running at its ceiling of ${ceil} minutes; it was stopped`}; }
  if (now - rec.grewAt >= STALL_MS) return {result: 'stalled', reason: `the record has not grown for ${Math.round((now - rec.grewAt) / 60000)} minutes`};
  return null;
}

// close: F's four conditions; renames, stops, archives; the target's workspace when nothing is left open in it.
// An owner stop is a turn (owner-stops-by-turn, decision 1): a close on the owner's word passes when the owner has taken a turn since
// the kit asked (or, with no ask outstanding, on the owner's latest turn). The kit reads only that a turn exists, never what it says;
// `--owner-words` is the record of what the owner said, checked for form only. Returns the refusal text, or null on a pass.
function ownerTurnRefusal(me, key, code, question, env) {
  const t = AD.ownerTurnAfterAsk({me, key, env});
  if (t.pass) return null;
  AD.askedOwner(me.reference, key, env);
  const unread = t.readable ? '' : `this session's record could not be read (looked for ${t.looked}), so no owner turn can be found. `;
  return `${code}: ${unread}Ask the owner: ${question} On their answer, run the same call again with their words in --owner-words.`;
}
const sessionNamed = (ref, s) => `${s.name ? `${s.name} ` : ''}(${String(ref).slice(0, 8)})`;
function selfCloseCheck(me, s, words, env) {
  if (!words) return `self-close-unverified (owner-action): a planner session is closed on the owner's word that names it, and no --owner-words were given. Ask the owner: close this planner session ${sessionNamed(me.reference, s)}? On their answer, run the same call again with their words in --owner-words.`;
  const bad = ownerProblem(words);
  if (bad) return `bad-owner-words (retry-safe): --owner-words ${bad}`;
  return ownerTurnRefusal(me, `close-${me.reference}`, 'self-close-unverified (owner-action)', `close this planner session ${sessionNamed(me.reference, s)}?`, env);
}
export function doClose(argv, {env = process.env, cwd = process.cwd(), c = clock, replace = false} = {}) {
  const {o, pos, bad} = opts(argv, ['--owner-words'], ['--json', '--after-wait']);
  const me = caller(env);
  if (bad.length) return {result: 'refused', problems: bad};
  const ref = pos[0] ?? null;
  if (!ref) {
    if (!me.reference) return {result: 'refused', problems: ['no-caller-reference (stop): the caller\'s own reference cannot be read']};
    const mine = readSession(me.reference, me, env, {reply: false});
    if (mine.profile === 'planner' && !replace) { const bad = selfCloseCheck(me, mine, o['owner-words'] ?? '', env); if (bad) return {result: 'refused', problems: [bad]}; }
    AD.mark(me.reference, 'closing', o['owner-words'] ?? '', env);
    const s = readSession(me.reference, me, env);
    const child = spawn(process.execPath, [fileURLToPath(import.meta.url), 'close-self', me.reference, s.name ?? ''], {detached: true, stdio: 'ignore', env});
    child.unref();
    return {result: 'closed', reference: me.reference, note: 'the calling session is closed once this turn ends', ...(o['owner-words'] ? {reason: o['owner-words']} : {})};
  }
  const s = readSession(ref, me, env);
  if (s.state === 'missing') return {result: 'left', reference: ref, reason: 'the session is missing'};
  if (s.state === 'closed') return {result: 'already-closed', reference: ref};
  const words = o['owner-words'] ?? '';
  let turnRefusal = null;
  const named = () => { if (!words) return false; const bad = ownerProblem(words); if (bad) { turnRefusal = `bad-owner-words (retry-safe): --owner-words ${bad}`; return false; }
    turnRefusal = ownerTurnRefusal(me, `close-${ref}`, `not-closable (owner-action)`, `close the session ${sessionNamed(ref, s)}?`, env); return !turnRefusal; };
  const repo = gitRun(cwd, ['rev-parse', '--show-toplevel'])?.trim() ?? cwd;
  const myTarget = me.reference ? readSession(me.reference, me, env).label?.target ?? null : null;
  const ofMine = myTarget && s.label?.target === myTarget && ['worker', 'executor'].includes(s.profile)
    && findSessions(myTarget, repo, me, env).sessions.some(x => x.reference === ref && x.foundBy === 'commits');
  const mineStarted = s.startedBy && s.startedBy === me.reference && !s.handedOff;   // 3.7b Finding 6: a planner handed the work by an unlabelled session closes on the owner's words
  const why = mineStarted && (s.state === 'idle' || o['after-wait']) ? 'the caller started it' : ofMine && s.state === 'idle' ? 'a finished session of the caller\'s target'
    : named() ? (s.profile === 'planner' ? 'a planner session the owner\'s words name' : 'the owner\'s words name it') : null;
  if (s.state === 'running' && !(mineStarted && o['after-wait'])) return {result: 'refused', problems: [`running (stop): ${ref} is in a turn; close it when its turn ends, or pass --after-wait for a session you started whose wait ended badly`]};
  if (!why && turnRefusal) return {result: 'refused', problems: [turnRefusal]};
  if (!why) return {result: 'refused', problems: [`not-closable (owner-action): none of close's conditions holds for ${ref} (${s.profile ?? 'no profile'}, started by ${s.startedBy ?? 'unknown'}); the owner's words naming it (--owner-words) are needed`]};
  AD.mark(ref, 'closing', '', env);
  const r = closeOne(ref, s, env);
  return {...r, reason: why};
}
function closeOne(ref, s, env) {
  if (s.name && !s.name.startsWith('closed · ')) AD.rename(ref, `closed · ${s.name}`.slice(0, 120), env);
  const a = AD.stopAndArchive(ref, env);
  if (!a.ok) return {result: 'left', reference: ref, reason: a.detail};
  const out = {result: 'closed', reference: ref};
  if (s.profile === 'planner' && s.label?.target) {
    const d = deriveRepo(gitRun, s.place ?? process.cwd());
    const w = AD.archiveTargetWorkspaces(s.label.target, d.primary ?? s.place, env);
    out.workspace = w.archived.length ? `archived ${w.archived.join(', ')}` : `kept: ${w.left ?? 'none found'}`;
  }
  return out;
}
// The detached process of a close with no reference: waits for the caller's turn to end, then closes it.
function closeSelf(ref, name, env = process.env) {
  const end = Date.now() + 6 * 3600000;
  while (Date.now() < end) { if (AD.hostSession(ref, env).state === 'idle' && !AD.isBusy(ref, env)) break; AD.sleepMs(2000); }
  closeOne(ref, {name, ...readSession(ref, {reference: null}, env)}, env);
}
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {didYouMean} from './lib/suggest.mjs';

// branch: start's checks, then the adapter is asked to copy the session. The Paseo adapter cannot.
export function doBranch(argv, {env = process.env, cwd = process.cwd()} = {}) {
  const ref = argv[0] && !argv[0].startsWith('--') ? argv[0] : null;
  if (!ref) return {result: 'refused', problems: ['missing-option (retry-safe): branch needs the reference of the session to copy']};
  let rest = argv.slice(1), made = null;
  if (rest.includes('--profile')) return {result: 'refused', problems: ['bad-profile (retry-safe): branch takes the profile of the session it copies; remove --profile']};
  const me = caller(env), s = readSession(ref, me, env);
  if (s.state === 'missing') return {result: 'refused', problems: [`missing (stop): ${ref} is missing`]};
  if (ref !== me.reference && (s.startedBy !== me.reference || s.state !== 'idle')) return {result: 'refused', problems: [`not-copyable (stop): ${ref} is not the caller, nor an idle session the caller started`]};
  // routing-adapter D4: --from-follow-up resolves as `start --from-follow-up` does; a target that has a planner session already gets nothing
  if (rest.includes('--from-follow-up')) {
    const x = resolveFollowUp(['--profile', 'planner', ...rest], {env, cwd});
    if (x.r) return {result: 'refused', problems: x.r.problems.map(p => `${p.code} (${recoveryOf(p.code)}): ${p.fix}`)};
    made = x;
    const ex = existingPlanner(x, env);
    if (ex) { rmSync(x.dir, {recursive: true, force: true}); return {result: 'exists', reference: ex.reference, name: ex.name, state: ex.state, target: ex.target, note: `nothing was started: ${ex.target} already has a planner session`}; }
    rest = x.argv.slice(2);
  }
  try {
    const chk = startChecks(['--profile', s.profile ?? 'worker', ...rest], {env, cwd});
    if (chk.problems.length) return {result: 'refused', problems: chk.problems.map(p => `${p.code} (${recoveryOf(p.code)}): ${p.fix}`), packet: chk.plan.packet};
    return {result: 'cannot-branch', reason: 'the harness cannot copy a session\'s conversation; start a fresh session (sessions.context, "When neither can be done")', packet: chk.plan.packet};
  } finally { if (made) rmSync(made.dir, {recursive: true, force: true}); }
}

const showOp = (r) => {
  const lines = [r.result];
  for (const [k, v] of Object.entries(r)) {
    if (['result', 'packet', 'problems', 'wait'].includes(k) || v === undefined || v === null) continue;
    lines.push(`${k === 'lastReply' ? 'last reply' : k}: ${v}`);
  }
  for (const p of r.problems ?? []) lines.push(p);
  if (r.wait) for (const [ref, w] of Object.entries(r.wait)) lines.push(`wait ${ref}: ${w.result}${w.reason ? ` (${w.reason})` : ''}${w.lastReply ? `\nlast reply:\n${w.lastReply}` : ''}`);
  if (r.packet && !['delivered', 'started-fresh', 'self'].includes(r.result)) lines.push('', 'packet:', r.packet);
  return lines.join('\n');
};
const runOp = (fn, ok) => argv => {
  const json = argv.includes('--json');
  if (argv.includes('--help')) { console.log(withContract(USAGE, 'session')); process.exit(0); }
  const r = fn(argv.filter(a => a !== '--json'));
  console.log(json ? JSON.stringify(r, null, 2) : showOp(r));
  process.exit(ok.includes(r.result) ? 0 : 1);
};
// C5 D4: when an execute.worker session of a change stops, the wait prints its record check (the paths its record wrote
// against the paths its entries claim, and whether it returned), so the dispatching session has it before it reads the unit.
export function workerRecordCheck(ref, read = r => readSession(r)) {
  let s; try { s = read(ref); } catch { return null; }
  const target = s?.label?.target ?? '';
  if (s?.profile !== 'worker' || !s.unit || !/^change \S/.test(target) || !s.place) return null;
  try { return EX.renderRecordCheck(EX.recordCheck({wt: s.place, name: target.slice(7), reference: ref, unit: s.unit, file: typeof s.record === 'string' && s.record.startsWith('/') ? s.record : null})); } catch { return null; }
}
function waitMain(argv) {
  const {o, pos, bad} = opts(argv, ['--ceiling']);
  if (argv.includes('--help')) { console.log(withContract(USAGE, 'session')); process.exit(0); }
  if (!pos.length) bad.push('missing-option (retry-safe): wait needs one or more references');
  if (o.ceiling !== undefined && !/^[1-9]\d*$/.test(o.ceiling)) bad.push('missing-option (retry-safe): --ceiling is a whole number of minutes');
  if (bad.length) { console.log(o.json ? JSON.stringify({result: 'refused', problems: bad}) : ['refused', ...bad].join('\n')); process.exit(1); }
  const out = doWait(pos, {ceiling: o.ceiling ? Number(o.ceiling) : null});
  for (const [ref, w] of Object.entries(out)) if (w.result === 'finished' || w.result === 'failed') { const rc = workerRecordCheck(ref); if (rc) w.recordCheck = rc; }
  if (o.json) console.log(JSON.stringify(out, null, 2));
  else console.log(Object.entries(out).map(([ref, w]) => [`${ref}: ${w.result}`, ...(w.reason ? [`  reason: ${w.reason}`] : []), ...(w.lastReply ? ['  last reply:', ...w.lastReply.split('\n').map(l => `    ${l}`)] : []), ...(w.recordCheck ? [w.recordCheck] : [])].join('\n')).join('\n'));
  process.exit(Object.values(out).every(w => w.result === 'finished') ? 0 : 1);
}

// settled (internal; design D7, the second way): run by the extension at agent_settled, in a process of its own.
// First the deliveries waiting for this session, joined in order, sent when the harness reports it idle; else the notice.
export function doSettled(ref, {file = null, byPacket = false, aborted = false, env = process.env, c = clock} = {}) {
  try {
    const taken = [];
    for (const path of AD.deliveries(ref, env)) { const t = AD.take(path); if (t) taken.push([t, path]); }
    if (taken.length) {
      const packets = taken.map(([t]) => AD.readTaken(t)?.packet).filter(Boolean);
      if (!waitIdle(ref, Number(env.OSGK_IDLE_WAIT_MS) || IDLE_WAIT_MS, env, c)) { for (const [t, p] of taken) AD.putBack(t, p); return {result: 'queued', reason: 'the harness did not report the session idle in time'}; }
      const sent = AD.deliver(ref, packets.join('\n\n'), env);
      if (!sent.ok) { for (const [t, p] of taken) AD.putBack(t, p); return {result: 'queued', reason: sent.detail}; }
      for (const [t] of taken) AD.dropTaken(t);
      return {result: 'delivered', count: packets.length};
    }
    if (!byPacket) return {result: 'nothing'};
    return notice(ref, {file, aborted, env, c});
  } finally { AD.unmark(ref, 'settling', env); }
}
function notice(ref, {file, aborted, env, c}) {
  const st = currentState({reference: ref, file: file && file !== '-' ? file : findSessionFile(ref, AD.hostSession(ref, env).place, env)}, env).state;
  if (!st || st.profile === 'planner') return {result: 'none', reason: 'a planner session'};
  if (!st.startedBy) return {result: 'none', reason: 'no session started it'};
  if (AD.marked(ref, 'returned', env)) return {result: 'none', reason: 'it made a return'};
  if (AD.marked(ref, 'closing', env)) return {result: 'none', reason: 'it is being closed'};
  if (AD.marked(ref, `waiting-${st.startedBy}`, env)) return {result: 'none', reason: 'its caller is waiting for it'};
  const h = AD.hostSession(ref, env), f = findSessionFile(ref, h.place, env) ?? (file !== '-' ? file : null);
  const err = !aborted && AD.endedInError(f);
  const reply = hostLastReply(ref, f, env) ?? 'none';
  let dest = st.startedBy, hd = AD.hostSession(dest, env);
  if ((hd.state === 'closed' || hd.state === 'missing') && st.label?.target) {
    const repo = h.place ? (gitRun(h.place, ['rev-parse', '--show-toplevel'])?.trim() ?? h.place) : process.cwd();
    const fp = findSessions(st.label.target, repo, {reference: null}, env).planner;
    if (!fp || fp === ref) return {result: 'none', reason: 'the caller is closed and the target has no planner session'};
    dest = fp; hd = AD.hostSession(dest, env);
  } else if (hd.state === 'closed' || hd.state === 'missing') return {result: 'none', reason: `the caller is ${hd.state}`};
  const packet = [`[osgk session notice] from ${ref}`, `name: ${hostName(ref, env) ?? 'none'}`, `reference: ${ref}`,
    `its turn ended without a return${aborted ? '; the turn was aborted' : err ? '; the turn ended in an error' : ''}.`,
    'last reply:', reply.trimEnd(),
    'A notice is not a result.', `Read what the session did before acting: osgk session read ${ref}`, 'Do not start a second session for the same work.'].join('\n');
  if (hd.state === 'idle' && !AD.isBusy(dest, env)) {
    const sent = AD.deliver(dest, packet, env);
    if (sent.ok) return {result: 'delivered', to: dest, packet};
  }
  return {...deliverOrQueue(dest, {packet, from: ref, kind: 'notice'}, env, c), to: dest, packet};
}
const OPS = {
  settled: argv => { doSettled(argv[0], {file: argv[1], byPacket: argv[2] === 'packet', aborted: argv[3] === 'aborted'}); process.exit(0); },
  start: startMain,
  return: runOp(argv => doReturn(argv), ['delivered', 'queued', 'started-fresh', 'self']),
  send: runOp(argv => doSend(argv), ['delivered']),
  wait: waitMain,
  close: runOp(argv => doClose(argv), ['closed', 'already-closed']),
  branch: runOp(argv => doBranch(argv), ['exists']),
  'close-self': argv => closeSelf(argv[0], argv[1]),
};
if (process.argv[1] && resolvePath(process.argv[1]) === fileURLToPath(import.meta.url)) main();
