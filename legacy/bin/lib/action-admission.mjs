// Admission, the label check and the planner-session lookup (C3b design D3). A library: F says admission is never
// agent-facing, so it has no `osgk` entry. It reads; it writes nothing. A refusal is {ok: false, code, kind, message}, where
// `kind` is `stop` or `owner-action`, and says the exact state and what would admit it. Names no harness.
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {git, readAt, revParse, isAncestor} from './git-store.mjs';
import {readFollowUp} from './follow-ups.mjs';
import {parseRecord, get, numberOf} from './records.mjs';
import {ideasRead} from './state.mjs';

export const ACTIONS = ['idea.intent', 'idea.research', 'idea.propose-sequence', 'change.propose', 'research.execute', 'change.write', 'review.planning', 'review.worker', 'change.execute', 'execute.worker', 'review.delivery', 'change.complete', 'review.dispose'];
// Actions whose card renders and whose route is checked, but which no command runs: reviewer-dispatch works them (C4 D7).
export const DISPATCHED = {'review.worker': 'reviewer-dispatch'};
// The actions whose target is a change (C4 D1): their command takes a change name, not an idea slug.
export const CHANGE_ACTIONS = ['change.write', 'review.planning', 'change.execute', 'execute.worker', 'review.delivery', 'change.complete'];
export const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const refuse = (code, kind, message, extra = {}) => ({ok: false, code, kind, message: `${code} (${kind}): ${message}`, ...extra});

// ---- the lineage (C4 design D1): a change and the idea its change-ledger origin entry names are one target for the label
// check, the planner-session lookup and the target lock. Returns {names: [the target, then the others], key: the idea's
// name when there is one (the lock and the lookup's name), idea, change}. An idea's lineage holds every change whose origin
// entry, at the tip of change/<name>, names it. Reads; never throws on a missing branch or record.
const originIdea = (repo, name) => {
  // a finished change's branch is renamed archive/change/<name> by the cleanup: it is still the idea's change (task 5.1 of change kit-breaking-defect-fixes)
  const tip = git(repo, ['rev-parse', '--verify', '--quiet', `refs/heads/change/${name}^{commit}`], {soft: true})?.trim() || git(repo, ['rev-parse', '--verify', '--quiet', `refs/heads/archive/change/${name}^{commit}`], {soft: true})?.trim();
  // after the archive (C6 D1) the ledger is in the change's one archived folder
  const archived = () => (git(repo, ['ls-tree', '-d', '--name-only', tip, 'openspec/changes/archive/'], {soft: true}) ?? '').split('\n').filter(p => p.endsWith(`-${name}`) && /\/\d{4}-\d{2}-\d{2}-/.test(p));
  const text = tip ? readAt(repo, tip, `openspec/changes/${name}/ledger.md`) ?? (a => a.length === 1 ? readAt(repo, tip, `${a[0]}/ledger.md`) : null)(archived()) : null;
  const o = text ? parseRecord(text).entries.find(e => get(e, 'kind') === 'origin') : null;
  const idea = o ? String(get(o, 'idea') ?? '').trim() : '';
  return SLUG.test(idea) ? idea : null;
};
export function lineageOf(repo, target) {
  const t = String(target ?? ''), m = t.match(/^(idea|change) (\S+)$/);
  if (!m || !repo) return {names: [t], key: t, idea: null, change: null};
  try {
    if (m[1] === 'change') {
      const idea = originIdea(repo, m[2]);
      return {names: idea ? [t, `idea ${idea}`] : [t], key: idea ? `idea ${idea}` : t, idea, change: m[2]};
    }
    const names = ref => (git(repo, ['for-each-ref', `--format=%(refname:lstrip=${ref.split("/").length})`, `${ref}/`], {soft: true}) ?? '').split('\n').filter(Boolean);
    const changes = [...new Set([...names('refs/heads/change'), ...names('refs/heads/archive/change')])].filter(n => originIdea(repo, n) === m[2]);
    return {names: [t, ...changes.map(n => `change ${n}`)], key: t, idea: m[2], change: null};
  } catch { return {names: [t], key: t, idea: m[1] === 'idea' ? m[2] : null, change: m[1] === 'change' ? m[2] : null}; }
}

// ---- the label check (D3, first table)
// label: the session's label or null. Returns {ok: true, rewrite} or a refusal. A refusal writes nothing.
export function labelCheck(label, {action, target, route = false, lineage = [target]}) {   // lineage: the names a label may hold for this target (C4 D1)
  if (!label) return route ? refuse('no-label', 'stop', `this session has no label, so it is not in ${action}. Start the action first: ./osgk ${action} <idea slug>. Nothing was written.`) : {ok: true, rewrite: false};
  if (label.mode === 'GOVERNED' && (label.target === target || lineage.includes(label.target))) {
    if (!route) return {ok: true, rewrite: label.action !== action};
    if (label.action === action) return {ok: true, rewrite: false};
    return refuse('label-elsewhere', 'owner-action', `this session is in ${label.action} for ${target}, not in ${action}. Start ${action} first. Nothing was written.`, {label});
  }
  const shown = label.mode === 'GOVERNED' ? `GOVERNED, target ${label.target}, action ${label.action}` : label.mode === 'DIRECT' ? `DIRECT, scope ${label.scope}` : `OPERATE, operation ${label.operation}`;
  return refuse('label-elsewhere', 'owner-action', `this session is labelled ${shown}. A command does not switch a session to another target. After the owner's yes, clear the label (./osgk session-label clear) and run the command again. Nothing was written.`, {label});
}

// ---- where the command runs
const real = p => { try { return realpathSync(p); } catch { return resolve(p); } };
export function worktreeList(repo) {
  return git(repo, ['worktree', 'list', '--porcelain']).split('\n\n').map(b => b.trim()).filter(Boolean).map(block => {
    const lines = block.split('\n'), field = k => lines.find(l => l.startsWith(`${k} `))?.slice(k.length + 1) ?? null;
    const branch = field('branch');
    return {path: real(field('worktree')), bare: lines.includes('bare'), branch: branch ? branch.replace(/^refs\/heads\//, '') : null};
  });
}
// The checkout the command runs in, the primary checkout, and which of them it is.
export function placement(cwd) {
  const top = git(cwd, ['rev-parse', '--show-toplevel'], {soft: true})?.trim();
  if (!top) return {top: null, primary: null, where: 'none'};
  const list = worktreeList(top), primary = list[0]?.path ?? real(top), here = real(top);
  const wt = list.find(w => w.path === here);
  return {top: here, primary, where: here === primary ? 'primary' : 'worktree', branch: wt?.branch ?? null};
}

// ---- the action's Context (F's Context field; a contingency reads the latest review disposition's coverage)
// fieldText: the action's Context field. ledgers: {'idea-ledger': text|null, 'change-ledger': text|null}. A missing entry reads
// `same` (schema §6a). opts (Sb D1 step 3): `action`, the action the Context belongs to: only a review disposition whose route
// leads to it is read (the open item routed to it, S §6b); `leadsTo(route)`, the action a route of review.dispose leads to;
// `used(key)`, whether a planner session of the target records `<ledger> #<n>` as `freshFor`: such an entry reads `same`.
// Returns {context, entry: {ledger, n, coverage, authority, key} | null}.
export function contextOf(fieldText, ledgers = {}, {action = null, leadsTo = null, used = () => false} = {}) {
  const t = String(fieldText ?? '').trim();
  if (['same', 'fresh', 'fork'].includes(t)) return {context: t, entry: null};
  if (t === 'either') return {context: 'same', entry: null};   // either (schema §6a): the step or route that hands the work on chooses here or apart. Sb built idea.research's hand-on, which runs research.execute through its own command; C5 builds execution's, so a built command still reads it as same.
  const m = t.match(/^by\s+(.+?)\s*›\s*review disposition\.coverage\s*→\s*(.+)$/);
  if (!m) return {context: 'same', entry: null};
  const map = Object.fromEntries(m[2].split('|').map(p => p.split(':').map(s => s.trim())).filter(p => p.length === 2));
  let latest = null;
  for (const id of [...m[1].matchAll(/`([^`]+)`/g)].map(x => x[1])) {
    const text = ledgers[id]; if (!text) continue;
    for (const e of parseRecord(text).entries) {
      if (get(e, 'kind') !== 'review disposition') continue;
      if (action && leadsTo && leadsTo(String(get(e, 'route') ?? '').trim()) !== action) continue;
      const n = Number(numberOf(e));
      if (!latest || n > latest.n) latest = {ledger: id, n, coverage: get(e, 'coverage'), authority: get(e, 'authority') ?? null, key: `${id} #${n}`};
    }
  }
  if (!latest || !map[latest.coverage]) return {context: 'same', entry: latest};
  const context = map[latest.coverage];
  if (context === 'fresh' && used(latest.key)) return {context: 'same', entry: latest, usedUp: true};
  return {context, entry: latest};
}
export const resolveContext = (fieldText, ledgers = {}, opts = {}) => contextOf(fieldText, ledgers, opts).context;
// The ledgers a Context field names, each from its place (Sb D1 step 3): the idea ledger at the ideas tip, the change ledger
// at the tip of change/<name>. A missing one is null.
export function contextLedgers(repo, {slug, change = null}) {
  const ideas = ideasRead(repo);
  const tip = change ? git(repo, ['rev-parse', '--verify', '--quiet', `refs/heads/change/${change}^{commit}`], {soft: true})?.trim() : null;
  return {'idea-ledger': ideas && slug ? readAt(repo, ideas.ref, `ideas/${slug}/ledger.md`) : null,
    'change-ledger': tip ? readAt(repo, tip, `openspec/changes/${change}/ledger.md`) : null};
}

// ---- admission from the records (D3, second table)
const entries = text => text ? parseRecord(text).entries : [];
const kinds = text => entries(text).map(e => get(e, 'kind'));
// The records admission reads at one `ideas` tip.
function readIdea(repo, slug) {
  const ideas = ideasRead(repo);
  if (!ideas) return {tip: null, idea: null, ledger: null};
  return {tip: ideas.tip, idea: readAt(repo, ideas.ref, `ideas/${slug}/idea.md`), ledger: readAt(repo, ideas.ref, `ideas/${slug}/ledger.md`)};
}
// The tip of change/<name> is review.dispose's revise objective commit (its Osgk-From and Osgk-Route trailers)
export function reviseObjectiveAt(repo, name) {
  const msg = git(repo, ['log', '-1', '--format=%B', `refs/heads/change/${name}`], {soft: true});
  return !!msg && /^Osgk-From: review\.dispose$/m.test(msg) && /^Osgk-Route: revise objective$/m.test(msg);
}
// What the records require for each action. Returns null when admitted, else a refusal.
export function recordsRequire(action, slug, {idea, ledger}, {reopened = () => false} = {}) {
  if (!SLUG.test(slug ?? '')) return refuse('invalid-slug', 'stop', `"${slug ?? ''}" is not an idea slug: lowercase words joined by hyphens.`);
  const iKinds = kinds(idea), lKinds = kinds(ledger), intent = iKinds.includes('intent');
  if (action === 'idea.intent') {
    // C6 D6: an idea closed only as became is reopened while the change it became stands at review.dispose's revise objective
    const ds = entries(ledger).filter(e => get(e, 'kind') === 'disposition');
    const names = ds.map(e => /^change (\S+)/.exec(get(e, 'target') ?? '')?.[1]);
    if (ds.length && ds.every(e => get(e, 'outcome') === 'became') && names.every(Boolean) && reopened(names.at(-1))) return null;
    if (lKinds.includes('disposition')) return refuse('idea-closed', 'stop', `idea ${slug} has a disposition entry in its ledger, so it is closed. A new idea needs a new slug.`);
    return null;
  }
  if (!intent) return refuse('no-intent', 'stop', `idea ${slug} has no committed intent entry at the ideas tip. ${action} is admitted once idea.intent has committed one (./osgk idea.intent ${slug}).`);
  if (action === 'change.propose' && !lKinds.includes('sequencing decision') && !iKinds.includes('sequence'))
    return refuse('no-sequencing', 'stop', `idea ${slug} has neither a sequencing decision entry in its ledger nor a sequence entry. change.propose is admitted once idea.propose-sequence has committed one (./osgk idea.propose-sequence ${slug}).`);
  return null;
}

// ---- the owner's direction (R2a D3): checked at a session's first labelled start only, for a direction a route or a follow-up gave.
// direction: `route <commit>` or `follow-up <id>`. The words of an owner's own direction are recorded, never verified here.
const trailers = msg => Object.fromEntries(msg.split('\n').map(l => /^(Osgk-[A-Za-z]+): (.*)$/.exec(l)).filter(Boolean).map(m => [m[1], m[2].trim()]));
export function directionCheck(repo, {direction, target, action}) {
  const bad = why => refuse('direction-unverified', 'stop', `this session's direction "${direction}" does not support starting ${action} for ${target}: ${why}. Nothing was written.`);
  const m = /^(route|follow-up) (\S+)$/.exec(String(direction ?? ''));
  if (!m) return bad('it is neither "route <commit>" nor "follow-up <id>"');
  const ideas = ideasRead(repo);
  if (m[1] === 'follow-up') {
    const text = ideas ? readAt(repo, ideas.ref, `follow-ups/${m[2]}.md`) : null;
    if (text === null) return bad(`no committed follow-up ${m[2]} on the ideas branch`);
    let f; try { f = readFollowUp(text, m[2]); } catch { return bad(`follow-up ${m[2]} cannot be read`); }
    if (!['open', 'done'].includes(f.status)) return bad(`follow-up ${m[2]} is ${f.status || 'unreadable'}, not confirmed`);
    const fresh = target.startsWith('idea ') && f.for.startsWith('new idea:');
    if (f.for !== target && !fresh) return bad(`follow-up ${m[2]} is for ${f.for}`);
    // a "new idea:" follow-up supports only the idea this start's --slug creates, not one that already has records (RF5)
    if (fresh && ideas && ['idea.md', 'ledger.md'].some(x => readAt(repo, ideas.ref, `ideas/${target.slice(5)}/${x}`) !== null)) return bad(`follow-up ${m[2]} is for a new idea, but ${target} already exists`);
    return null;
  }
  if (!/^[0-9a-f]{7,40}$/.test(m[2])) return bad('the commit id is not a hash');
  const sha = revParse(repo, m[2]);
  if (!sha) return bad(`commit ${m[2]} does not exist`);
  const refs = [ideas?.ref, target.startsWith('change ') ? `refs/heads/change/${target.slice(7)}` : null].filter(Boolean);
  if (!refs.some(r => revParse(repo, r) && isAncestor(repo, sha, r))) return bad(`commit ${m[2]} is not on the ideas branch${target.startsWith('change ') ? ` or ${target.replace(' ', '/')}` : ''}`);
  const t = trailers(git(repo, ['log', '-1', '--format=%B', sha]));
  const routed = t['Osgk-To'] === action && t['Osgk-Target'] === target.replace(' ', '/');
  const sent = t['Osgk-Destination'] === `${target} ${action}`;
  if (!routed && !sent) return bad(`commit ${m[2]} does not route to ${action} for ${target} (its Osgk-To is ${t['Osgk-To'] ?? 'absent'}, Osgk-Target ${t['Osgk-Target'] ?? 'absent'}, Osgk-Destination ${t['Osgk-Destination'] ?? 'absent'})`);
  return null;
}

// Admits a start or a route. opts: {cwd, action, slug, change, route, routes, context, worked, read}. `worked`: this session
// has worked the target before. `read(repo, slug)` may be given by a check. Returns {ok: true, tip, place, context} or a refusal.
export function admit({cwd = process.cwd(), action, slug, change = null, route = null, routes = null, contextField = 'same', worked = false, read = readIdea, leadsTo = null, used = () => false, direction = null}) {
  if (!ACTIONS.includes(action)) return refuse('not-built', 'stop', `${action} is not one of the actions built: ${ACTIONS.join(', ')}.`);
  if (route !== null && routes && !routes.includes(route)) return refuse('no-such-route', 'stop', `${action} has no route "${route}". Its routes: ${routes.map(r => `"${r}"`).join(', ')}.`);
  const place = placement(cwd);
  if (!place.top) return refuse('not-a-checkout', 'stop', `${cwd} is not in a Git checkout. Run the command from the project's primary checkout.`);
  if (place.where !== 'primary') {
    const ok = action === 'change.propose' && change && place.branch === `change/${change}`;
    if (!ok) return refuse('wrong-checkout', 'stop', `this command runs in ${place.top} (branch ${place.branch ?? 'detached'}), which is not the primary checkout ${place.primary}.${action === 'change.propose' ? ` change.propose may also run from the worktree of change/${change ?? '<name>'}.` : ''} Run it from ${place.primary}.`);
  }
  const before = read(place.primary, slug);
  const r = recordsRequire(action, slug, before, {reopened: name => reviseObjectiveAt(place.primary, name)});
  if (r) return r;
  const context = resolveContext(contextField, {...contextLedgers(place.primary, {slug, change}), 'idea-ledger': before.ledger}, {action, leadsTo, used});
  if (context !== 'same' && worked) return refuse('needs-fresh-session', 'stop', `${action} for idea ${slug} needs a ${context} session (its Context reads ${context}), and this session has already worked the target. Starting one is the session layer's.`);
  if (direction) { const d = directionCheck(place.primary, {direction: direction.text, target: direction.target, action}); if (d) return d; }
  const after = read(place.primary, slug);
  if (after.tip !== before.tip) return refuse('changed', 'stop', `the ideas tip moved from ${before.tip ?? 'none'} to ${after.tip ?? 'none'} while admission read it. Run the command again.`);
  return {ok: true, tip: before.tip, place, context, records: before};
}

// ---- the planner-session lookup (D3): after admission, before the label is written
// find(target): C3a's `find` result {planner, sessions}. me: the calling session's reference.
export function plannerLookup(target, me, find, {lineage = null} = {}) {   // lineage (C4 D1): look up under the idea's name
  const f = find(lineage?.key ?? target);
  if (!f.planner || f.planner === me) return {ok: true, planner: f.planner ?? null, self: f.planner === me};
  return refuse('planner-session-open', 'owner-action', `${target} has an open planner session, ${f.planner}. Continue the work there, or close it after the owner's yes and run the command again.`, {planner: f.planner});
}
