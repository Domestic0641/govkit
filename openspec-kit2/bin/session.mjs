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
const USAGE = `usage: ${NAME} read [<reference>] [--json] | find "<idea <slug> | change <name>>" [--repo <path>] [--json]`;
const NOT_BUILT = ['start', 'branch', 'send', 'return', 'wait', 'close'];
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
    startedBy: state?.startedBy ?? h.parent ?? null, pair: h.pair ?? null,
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
main();
