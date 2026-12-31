// `govkit measure <plan>`: what the work on a plan cost, read after the fact from the hosts' session logs (pi: ~/.pi/agent/sessions;
// Claude Code: ~/.claude/projects; Antigravity: ~/.gemini/antigravity-cli/brain). The sessions are every log in the plan worktree's own
// folders, and those Paseo's agent files (<PASEO_HOME or ~/.paseo>/agents) or the ledger link to the plan; elsewhere only a log such a session
// names, or whose first message names a ledger worker, is opened. The same reading gives the
// plan's cost line at completion and in status. `--recent <n>` lists accepted changes against their scope. Nothing is written.
import {readFileSync, readdirSync, openSync, readSync, closeSync} from 'node:fs';
import {StringDecoder} from 'node:string_decoder';
import {join, basename} from 'node:path';
import {homedir} from 'node:os';
import {parseLedger, readLedger} from './records.mjs';
import {blockersOf} from './finding-core.mjs';
import {parseReadableYaml} from './yaml.mjs';
import {primaryTop, defaultOrHead} from './inputs.mjs';
import {git, readAt, commitOf} from './git-store.mjs';
import {readRecord} from './store.mjs';
import {trailersWhere, defaultName} from './plan-state.mjs';
import {worktreeDir, planLedger, changeFile} from './paths.mjs';
import {parsePlan, FACTORS} from './plan.mjs';
import {targetOf} from './target.mjs';
import {hv, firstLine} from './target-core.mjs';
import {stripOwnerAnnotation} from './complete-core.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {agentsDir, readAgent, idOfFile} from './session.mjs';
import {EFFORTS} from './profiles.mjs';
import {hands, checkouts, isOut} from './hand-store.mjs';

const ROLES = ['planning', 'reviews', 'tasks', 'research', 'other'], KEYS = ['input', 'output', 'cache-read', 'cache-write', 'cache-write-1h'];
// A model name carries the effort it ran at; a price is per model, the same at every effort. Longest first, so `-xhigh` is not read as `-high`.
const EFFORT_SUFFIX = new RegExp(`-(${[...EFFORTS].sort((a, b) => b.length - a.length).join('|')})$`);
const UNIT_ROLE = {planning: 'planning', tasks: 'tasks', research: 'research', 'plan-review': 'reviews', 'delivery-review': 'reviews'};
// {models: {<name>: {input, output, 'cache-read', 'cache-write'}}, date, source} from config/prices.yaml (dollars per million tokens).
export function loadPrices(kitRoot) {
  const doc = parseReadableYaml(readFileSync(join(kitRoot, 'config', 'prices.yaml'), 'utf8')) ?? {}, models = {};
  for (const [name, p] of Object.entries(doc.models ?? {})) {
    models[name] = {};
    for (const k of KEYS) { const n = Number(p?.[k]); models[name][k] = Number.isFinite(n) ? n : null; }
  }
  return {models, date: doc.date == null ? null : String(doc.date), source: doc.source == null ? null : String(doc.source)};
}
// The kit's verbs besides `help` (govkit.mjs reads them here), a shell command's call of one, and the tag of a message no owner typed.
export const VERBS = 'next advance framework start rule standard hotspots items assess priorities hand loop models deliver-check level measure follow-up finding research install update version release status name isolation'.split(' ');
const KIT_CALL = new RegExp(`(?:bin/govkit|govkit\\.mjs)["']?\\s+(${VERBS.join('|')}|help)(?![\\w-])`, 'g');
const NOT_OWNER = /<(paseo-[a-z-]+|agent-[a-z-]+|system-[a-z-]+|task-notification|local-command-[a-z-]+)\b/;
const handsIn = text => [...text.matchAll(/\/hand\/([a-z-]+-\d{14}(?:-\d+)?)\//g)].map(m => m[1]);
const handIn = text => handsIn(text)[0];
const roleOfHand = id => UNIT_ROLE[/^(.+?)-\d{14}/.exec(id)?.[1]] ?? 'other';
const textOf = c => typeof c === 'string' ? c : (Array.isArray(c) ? c.filter(x => x?.type === 'text').map(x => x.text).join('\n') : '');
const ZERO = () => ({input: 0, cacheWrite: 0, cacheWrite1h: 0, cacheRead: 0, output: 0});
const addTokens = (sum, t) => { for (const k of Object.keys(sum)) sum[k] += t[k] ?? 0; return sum; };
// cacheWrite is every cache write; cacheWrite1h is the part of it kept for an hour (a log without the split has none).
const usageOf = u => ({input: u.input ?? u.input_tokens, output: u.output ?? u.output_tokens, cacheRead: u.cacheRead ?? u.cache_read_input_tokens ?? u.cache_read_tokens,
  cacheWrite: u.cacheWrite ?? u.cache_creation_input_tokens, cacheWrite1h: u.cache_creation?.ephemeral_1h_input_tokens});

// One log line of any host as {time, user (the text of a message the user sent, or null), turn: {key, model, usage} or null}.
function eventOf(x, host) {
  if (host === 'antigravity') return {time: x.created_at, user: x.type === 'USER_INPUT' ? textOf(x.content) : null, turn: x.type === 'PLANNER_RESPONSE' && x.model ? {key: x.step_index, model: x.model, usage: x} : null};
  const m = x.message ?? {};
  const user = m.role === 'user' && (host === 'pi' || x.type === 'user') && !x.isMeta && !x.isCompactSummary && !(Array.isArray(m.content) && m.content.some(c => c?.type === 'tool_result'));
  return {time: x.timestamp ?? m.timestamp, user: user ? textOf(m.content) : null, turn: m.role === 'assistant' && m.usage && m.model !== '<synthetic>' ? {key: m.id, model: m.model, usage: m.usage} : null};
}

// A Claude log line's tool calls and their results, into `calls` by id: {at, verbs, failed, codes (refusals), passed (milestones)}; no text is kept.
function addCalls(calls, content, at) {
  for (const b of Array.isArray(content) ? content : []) {
    if (b.type === 'tool_use') calls[b.id] ??= {at, verbs: [...String(b.input?.command ?? '').matchAll(KIT_CALL)].map(m => m[1]), failed: false, codes: [], passed: []};
    const call = b.type === 'tool_result' && calls[b.tool_use_id];
    if (!call || call.answered) continue;   // a compacted session logs old results again, blanked: the first one stands
    call.answered = true;
    const text = call.verbs.length ? textOf(b.content) : '';
    call.codes = [...text.matchAll(/^([a-z][a-z-]*) \((?:retry-safe|stop|blocked)\):/gm)].map(m => m[1]);
    call.failed = Boolean(b.is_error) && !call.codes.length;
    if (call.verbs.includes('advance')) call.passed = [...text.matchAll(/^(Plan approved for|Delivered) plan (\S+)\./gm)].map(m => `${m[1]} ${m[2]}`);
  }
}

// One session file: {id, host, model (the last), turns, tokens, byModel, owner (the owner's messages after the first, which is the request), opening (the first), calls, shown (words of each turn's last text), hands (every hand its user messages name), times, first, last}, or null.
function readSession(file, host) {
  let text; try { text = readFileSync(file, 'utf8'); } catch { return null; }
  let id = null, model = '', turns = 0, owner = 0, opening = null, shown = 0, said = 0;
  const byModel = {}, seen = new Set(), times = [], calls = {}, hands = new Set();
  for (const line of text.split('\n')) {
    let x; try { x = JSON.parse(line); } catch { continue; }
    if (x.type === 'session' && x.id) id = x.id;
    const {time, user, turn} = eventOf(x, host), at = new Date(time ?? NaN).getTime();
    if (Number.isFinite(at)) times.push(at);
    if (user !== null) { if (opening === null) opening = user; else if (!NOT_OWNER.test(user)) owner++; shown += said; said = 0; for (const h of handsIn(user)) hands.add(h); }
    if (host === 'claude') addCalls(calls, x.message?.content, at);
    if (host === 'claude' && x.type === 'assistant' && x.message?.model !== '<synthetic>') said = textOf(x.message?.content).split(/\s+/).filter(Boolean).length || said;
    if (!turn || (turn.key != null && seen.has(turn.key))) continue;
    if (turn.key != null) seen.add(turn.key);
    turns++; model = turn.model ?? model;
    addTokens(byModel[model || 'unknown'] ??= ZERO(), usageOf(turn.usage));
  }
  if (!turns) return null;
  times.sort((a, b) => a - b);
  const iso = t => t === undefined ? null : new Date(t).toISOString();
  return {id, host, model, turns, tokens: Object.values(byModel).reduce(addTokens, ZERO()), byModel, owner, opening: opening ?? '', calls, shown: shown + said, hands: [...hands], times, first: iso(times[0]), last: iso(times.at(-1))};
}
const list = (dir, ext = '') => { try { return readdirSync(dir).filter(f => f.endsWith(ext)); } catch { return []; } };
const files = dir => list(dir, '.jsonl').map(f => join(dir, f));
const piDir = (home, path) => join(home, '.pi', 'agent', 'sessions', `--${path.replace(/^\//, '').replace(/\//g, '-')}--`);
const claudeDir = (home, path) => join(home, '.claude', 'projects', path.replace(/[/.]/g, '-'));
const HOSTS = [[piDir, 'pi'], [claudeDir, 'claude']];

// A log's first user message, read in 64 KB pieces and no further than that; '' when there is none.
function openingOf(file, host) {
  const piece = Buffer.alloc(65536), decoder = new StringDecoder('utf8'); let fd, rest = '', got = 1;
  try {
    for (fd = openSync(file, 'r'); got;) {
      got = readSync(fd, piece); const lines = (rest + (got ? decoder.write(piece.subarray(0, got)) : '\n')).split('\n'); rest = lines.pop();
      for (const line of lines) { let x; try { x = JSON.parse(line); } catch { continue; } const {user} = eventOf(x, host); if (user !== null) return user; }
    }
  } catch { /* unreadable: no opening */ } finally { if (fd !== undefined) closeSync(fd); }
  return '';
}
// The agents of a plan: all that ran in its worktree, those in the top folder labelled with it, and any the ledger names.
function agentsOf(root, {name, worktree, top, ids}) {
  const enc = path => path.slice(1).replace(/\//g, '-'), found = [];
  for (const dir of list(root)) for (const f of list(join(root, dir), '.json')) {
    const inTree = dir === enc(worktree);
    if (!inTree && dir !== enc(top) && !ids.has(basename(f, '.json'))) continue;
    const a = readAgent(join(root, dir, f));
    if (!a) continue;
    const own = inTree || a.plan === name;
    if (own || ids.has(a.agentId) || ids.has(a.native)) found.push({...a, inTree, own});
  }
  return found;
}

// {cost: dollars for the models that have a price (null when none has), unpriced: {model: tokens}}.
function priceOf(byModel, prices) {
  let cost = null; const unpriced = {};
  for (const [model, t] of Object.entries(byModel)) {
    const p = prices.models[model.split('/').at(-1).replace(EFFORT_SUFFIX, '')];
    if (!p || KEYS.some(k => typeof p[k] !== 'number')) { unpriced[model] = t; continue; }
    cost += (t.input * p.input + t.output * p.output + t.cacheRead * p['cache-read'] + (t.cacheWrite - t.cacheWrite1h) * p['cache-write'] + t.cacheWrite1h * p['cache-write-1h']) / 1e6;
  }
  return {cost, unpriced};
}
// What a worker used, from its session log, read as `measure` reads it: the session, in the folder the worker ran in, whose first message names the hand.
// {model, tokens, cost (dollars, or null when a model has no price)}, or null when no log is found.
export function workerFromLog(ctx, {id, dir}) {
  const home = ctx.env?.HOME ?? homedir();
  const logs = HOSTS.flatMap(([dirOf, host]) => files(dirOf(home, dir)).map(f => [f, host]));
  let resumed = null; // a resumed hand is named by a later message of a session that an earlier hand opened
  for (const [f, host] of [...logs, []]) {
    const read = f ? readSession(f, host) : null, opens = read?.opening.includes(`/hand/${id}/`);
    if (read?.hands.includes(id)) resumed ??= read;
    const s = opens ? read : f ? null : resumed;
    if (!s) continue;
    const {cost, unpriced} = priceOf(s.byModel, loadPrices(ctx.kitRoot));
    return {model: s.model, tokens: s.tokens, cost: Object.keys(unpriced).length ? null : cost};
  }
  return null;
}
// Time between successive events of all sessions, leaving out gaps over 5 minutes (waiting).
export const activeMs = times => [...times].sort((a, b) => a - b).reduce((sum, t, i, all) => i && t - all[i - 1] <= 300000 ? sum + t - all[i - 1] : sum, 0);
const n = x => x.toLocaleString('en-US'), usd = x => x === null ? 'unpriced' : `$${x.toFixed(2)}`;
const span = ms => { const m = Math.round(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}m` : `${m}m`; };

// The effort counts of the plan's Claude planner sessions, each tool call once by its id; null when there is none.
function effortOf(sessions, name) {
  if (!sessions.length) return null;
  const calls = Object.values(Object.assign({}, ...sessions.map(s => s.calls))), zero = () => ({planning: 0, build: 0, review: 0});
  const reached = mark => Math.min(...calls.filter(c => c.passed.includes(`${mark} ${name}`)).map(c => c.at));
  const planned = reached('Plan approved for'), delivered = reached('Delivered'), commands = zero(), toolCalls = zero(), refusals = {};
  for (const c of calls) {
    const phase = c.at <= planned ? 'planning' : c.at <= delivered ? 'build' : 'review';
    toolCalls[phase]++; commands[phase] += c.verbs.length;
    for (const code of c.codes) refusals[code] = (refusals[code] ?? 0) + 1;
  }
  return {commands, toolCalls, failures: calls.filter(c => c.failed).length, refusals, wordsShown: sessions.reduce((a, s) => a + s.shown, 0)};
}
const phases = counts => Object.values(counts).join('/'), refused = e => Object.entries(e.refusals).map(([code, c]) => `${code} ${c}`).join(', ') || 'none';
const defaultTip = repo => { const local = `refs/heads/${defaultName(repo)}`; return commitOf(repo, local) ? local : defaultOrHead(repo); };
const recordAt = (repo, ref, path) => readAt(repo, ref, path) ?? readRecord(repo, path);   // records branch: archived plans
const entriesOf = text => { try { return parseLedger(text ?? '').entries; } catch { return []; } };   // unreadable ledger: no entries
const countKind = (entries, kind) => entries.filter(e => hv(e, 'kind') === kind).length;
const isCheckEntry = e => hv(e, 'level') === 'check' || (/^## What was corrected$/m.test(e.body) && /^## Checked against$/m.test(e.body) && /^## Findings$/m.test(e.body));
export function planReviewCounts(entries) {
  const prs = entries.filter(e => hv(e, 'kind') === 'plan-review');
  if (prs.some(e => !hv(e, 'level'))) return {full: prs.length, checks: null};
  const checks = prs.filter(isCheckEntry).length;
  return {full: prs.length - checks, checks};
}
const planReviewWords = (full, checks) => checks != null ? `plan-review ${full} · plan-check ${checks}` : full != null ? `plan-review ${full} (total)` : 'plan-review unknown';
const unfiledTag = c => c > 0 ? ` (+${c} unfiled)` : '';
// Finished review hands not matched 1-to-1 to a filed ledger entry of the same kind whose `base` matches `h.head` by SHA prefix.
function unfiledReviewCounts(repo, name, entries) {
  const seen = new Set(), finished = [];
  for (const {d, h} of hands(checkouts(repo))) {
    if (!h || h.plan !== name || (h.unit !== 'plan-review' && h.unit !== 'delivery-review') || isOut(h)) continue;
    const key = h.id ?? d;
    if (seen.has(key)) continue;
    seen.add(key);
    finished.push(h);
  }
  const countUnfiled = unit => {
    const pool = entries.filter(e => hv(e, 'kind') === unit), used = new Set();
    let unfiled = 0;
    for (const h of finished.filter(x => x.unit === unit)) {
      const head = h.head || '';
      const i = pool.findIndex((e, idx) => { const b = hv(e, 'base'); return !used.has(idx) && !!head && !!b && (head.startsWith(b) || b.startsWith(head)); });
      if (i >= 0) used.add(i); else unfiled++;
    }
    return unfiled;
  };
  return {planReview: countUnfiled('plan-review'), deliveryReview: countUnfiled('delivery-review')};
}
// The sessions of a plan with their cost, and the figures `measure` prints; null when the plan has no ledger.
function planSessions(ctx, t, given) {
  const top = primaryTop(ctx.repo), home = ctx.env?.HOME ?? homedir(), prices = loadPrices(ctx.kitRoot);
  const text = given ?? (readLedger(top, t.name) || readLedger(ctx.repo, t.name) || recordAt(ctx.repo, defaultTip(ctx.repo), planLedger(t.name)));
  if (!text) return null;
  const entries = entriesOf(text), ledgerIds = new Set(entries.map(e => hv(e, 'session')).filter(Boolean)), reviews = entries.filter(e => /review$/.test(hv(e, 'kind'))).length;
  const ledgerHands = new Set(entries.map(e => /^(\S+-\d{14}(?:-\d+)?)/.exec(hv(e, 'worker'))?.[1]).filter(Boolean));
  const worktree = join(top, worktreeDir(t.name));
  const agents = agentsOf(agentsDir(ctx.env), {name: t.name, worktree, top, ids: ledgerIds});
  // The ledger names a session by Paseo's id or by the host's own: {host's id: the ledger's}.
  const named = new Map([...ledgerIds].map(id => [agents.find(a => a.agentId === id)?.native || id, id]));
  const logs = [], wanted = new Set([...ledgerIds, ...agents.map(a => a.native)].filter(Boolean));
  for (const dir of new Set([worktree, top, ...agents.map(a => a.cwd).filter(Boolean)])) for (const [dirOf, host] of HOSTS) for (const f of files(dirOf(home, dir))) {
    if (dir !== worktree && !wanted.has(idOfFile(f)) && !ledgerHands.has(handIn(openingOf(f, host)))) continue;
    const s = readSession(f, host);
    if (s) logs.push({...s, id: s.id ?? idOfFile(f), inTree: dir === worktree});
  }
  for (const a of agents.filter(a => a.host === 'antigravity' && a.native)) {
    const s = readSession(join(home, '.gemini', 'antigravity-cli', 'brain', a.native, '.system_generated', 'logs', 'transcript.jsonl'), 'antigravity');
    if (s) logs.push({...s, id: a.native, inTree: a.inTree});
  }
  const linked = logs.map(s => {
    const a = agents.find(x => x.native === s.id), opened = s.hands.find(h => ledgerHands.has(h)) ?? handIn(s.opening);
    const hand = a?.hand ?? (s.inTree || ledgerHands.has(opened) ? opened : null) ?? null, inLedger = named.has(s.id);
    const role = UNIT_ROLE[a?.unit] ?? (hand ? roleOfHand(hand) : inLedger ? 'planning' : 'other');
    return {...s, agent: a, hand, role, inLedger, own: s.inTree || Boolean(a?.own) || ledgerHands.has(hand)};
  }).filter(s => s.own || s.inLedger);
  // The claude-bridge host also logs each pi session in Claude Code's folder: that copy is not counted twice.
  const pi = linked.filter(s => s.host === 'pi');
  const found = linked.filter(s => s.host !== 'claude' || s.agent || !pi.some(p => (s.hand && p.hand === s.hand) || (s.opening && p.opening === s.opening)));
  // A ledger session from outside is an intake session shared with other changes when this change has a planning session of its own.
  const planner = found.some(s => s.own && s.role === 'planning') || agents.some(a => a.own && a.unit === 'planning');
  const shared = found.filter(s => !s.own && planner);
  // What should be there and is not: the change's agents, the ledger's sessions and its workers.
  const unread = agents.filter(a => a.own && !found.some(s => s.id === a.native));
  const missing = [...unread.map(a => `${a.provider} session ${a.native || a.agentId}${a.unit ? ` (${a.unit})` : ''}: ${a.host ? 'no log or usage found' : 'provider not read'}`),
    ...[...named].filter(([native, id]) => !found.some(s => s.id === native) && !unread.some(a => a.agentId === id || a.native === native)).map(([, id]) => `planning session ${id}`),
    ...[...ledgerHands].filter(h => !found.some(s => s.hand === h || s.hands.includes(h)) && !unread.some(a => a.hand === h)).map(h => `worker ${h}`)];
  const rows = found.filter(s => !shared.includes(s)).sort((a, b) => String(a.first).localeCompare(String(b.first))).map(s => ({...s, ...priceOf(s.byModel, prices)}));
  const sum = some => some.reduce((a, s) => s.cost === null ? a : a + s.cost, null);
  const byRole = ROLES.filter(r => rows.some(s => s.role === r)).map(r => [r, sum(rows.filter(s => s.role === r))]);
  const unpriced = {};
  for (const [model, tokens] of rows.flatMap(s => Object.entries(s.unpriced))) addTokens(unpriced[model] ??= ZERO(), tokens);
  const times = rows.flatMap(s => s.times).sort((a, b) => a - b), elapsed = times.length ? times.at(-1) - times[0] : 0;
  const planners = rows.filter(s => s.role === 'planning'), ownerMsgs = planners.reduce((a, s) => a + s.owner, 0);
  const effort = effortOf(planners.filter(s => s.host === 'claude'), t.name);
  const notCounted = [...planners.filter(s => s.host !== 'claude').map(s => `${s.host} planner ${String(s.id).slice(0, 8)}`),
    ...unread.filter(a => a.unit === 'planning').map(a => `${a.provider} planner ${String(a.native || a.agentId).slice(0, 8)}`)];
  const unfiledReviews = unfiledReviewCounts(ctx.repo, t.name, entries);
  return {entries, effort, notCounted, prices, rows, total: sum(rows), byRole, unpriced, elapsed, active: activeMs(times), ownerMsgs, reviews, unfiledReviews, missing, shared: shared.map(s => s.id)};
}

const priced = ({total, unpriced}) => {
  const models = Object.keys(unpriced).join(', ');
  return total === null ? `unknown (no price for ${models})` : `about ${usd(total)} at list prices${models ? ` (not counting ${models}: no price)` : ''}`;
};
const inSessions = rows => `${rows.length} session${rows.length === 1 ? '' : 's'}`;
const costLine = m => m?.rows.length ? `cost so far: ${priced(m)} in ${inSessions(m.rows)} over ${span(m.elapsed)} (${span(m.active)} active), from the hosts' session logs${m.missing.length ? ` · not found: ${m.missing.length}` : ''}` : 'cost so far: not recorded';
// The plan's cost line: what its sessions cost at list prices, read from the hosts' logs.
export const planCostLine = (ctx, t) => costLine(planSessions(ctx, t));

// Owner stops: the distinct owner words of the approval and completion entries and of `words`, the kit's own markers left out.
export function ownerStops(entries, words) {
  const said = entries.filter(e => /^(approval|completion)$/.test(hv(e, 'kind'))).map(e => hv(e, 'authority'));
  return new Set([...said, words].map(stripOwnerAnnotation).filter(w => w && !/^(auto-(approved|merge)\b|\(written by)/.test(w))).size;
}
const reviewRoundsLine = (entries, u = {}) => `${planReviewWords(planReviewCounts(entries).full, planReviewCounts(entries).checks)}${unfiledTag(u.planReview ?? 0)} · delivery-review ${countKind(entries, 'delivery-review')}${unfiledTag(u.deliveryReview ?? 0)}`;
// The six lines of one measurement, as `measure` prints them and a completion entry records them.
function recordLines(m, entries, words, note = '') {
  const ran = m.rows.length > 0, e = m.effort;
  return [`- Cost: ${ran ? `${priced(m)} in ${inSessions(m.rows)}${note}` : 'not recorded (no session log found)'}${m.missing.length ? ` · not found: ${m.missing.join('; ')}` : ''}`,
    `- Time: ${ran ? `${span(m.elapsed)} elapsed, ${span(m.active)} active` : 'not recorded'}`,
    `- Owner: stops ${ownerStops(entries, words)} · messages ${ran ? m.ownerMsgs : 'not counted'} · words shown ${e ? `up to ${n(e.wordsShown)}` : 'not counted'}`,
    `- Review rounds: ${reviewRoundsLine(entries, m.unfiledReviews)}`,
    `- Kit commands: ${e ? `planning/build/review ${phases(e.commands)} · refusals ${refused(e)}` : 'not counted'}${m.notCounted.length ? ` · not counted: ${m.notCounted.join('; ')}` : ''}`,
    `- Tool calls: ${e ? `planning/build/review ${phases(e.toolCalls)} · failures ${e.failures}` : 'not counted'}`];
}
// The measurement at acceptance, `words` being the owner's: the lines to record and the closing cost line. A failure is recorded, never thrown.
export function acceptanceRecord(ctx, t, {text, words}) {
  try { const m = planSessions(ctx, t, text); return {cost: costLine(m), lines: recordLines(m, m.entries, words, ', up to acceptance')}; }
  catch (err) { return {cost: `cost so far: unknown (${firstLine(err)})`, lines: [`- Cost: not recorded (${firstLine(err)})`]}; }
}
// The recorded lines of a completion entry, read back (minutes, dollars); null when it holds no measurement.
export function readRecorded(entry) {
  const line = key => new RegExp(`^- ${key}: (.*)$`, 'm').exec(entry.body)?.[1] ?? '';
  if (!line('Review rounds')) return null;
  const figure = (key, re) => { const x = re.exec(line(key)); return x && Number(x[1]); };
  const minutes = kind => { const x = new RegExp(`(?:(\\d+)h)?(\\d+)m ${kind}`).exec(line('Time')); return x && Number(x[1] ?? 0) * 60 + Number(x[2]); };
  return {cost: figure('Cost', /\$([\d.]+)/), partial: /not counting|not found/.test(line('Cost')), elapsed: minutes('elapsed'), active: minutes('active'), stops: figure('Owner', /stops (\d+)/),
    planReviews: figure('Review rounds', /plan-review (\d+)/), planChecks: figure('Review rounds', /plan-check (\d+)/), deliveryReviews: figure('Review rounds', /delivery-review (\d+)/)};
}

// The latest accepted changes by the default branch's completion commits, newest first: {name, commit, text (the ledger), plan, recorded (its figures, or null)}.
function acceptedChanges(repo, count) {
  const ref = defaultTip(repo), found = new Map();
  trailersWhere(repo, ref, '^Govkit-Action: completion$', c => {
    const name = /^plan (\S+)$/.exec(c.target ?? '')?.[1];
    if (name && c.route === 'accepted' && !found.has(name)) found.set(name, c.commit);
    return found.size >= count;
  });
  return [...found].map(([name, commit]) => {
    const text = recordAt(repo, ref, planLedger(name)), plan = recordAt(repo, ref, changeFile(name));
    const entry = entriesOf(text).findLast(e => hv(e, 'kind') === 'completion');
    return {name, commit, text, plan, recorded: entry ? readRecorded(entry) : null};
  });
}
// A change's size: what its completion commit changed outside plans/, and its plan's tasks and ratings; null when either cannot be read.
function scopeOf(repo, {commit, plan}) {
  const stat = git(repo, ['diff', '--numstat', '-M', `${commit}^1`, commit, '--', ':(top)', ':(top,exclude)plans'], {soft: true});
  let p = null; try { p = plan && parsePlan(plan); } catch { /* an unreadable plan: scope unknown */ }
  const ratings = FACTORS.map(f => p?.ratings?.[f]?.rating);
  if (stat === null || ratings.some(r => !r)) return null;
  const changed = stat.split('\n').filter(Boolean).map(l => l.split('\t'));
  // git gives "-" for the lines of a binary file.
  const lines = changed.reduce((sum, [added, removed]) => sum + (Number(added) || 0) + (Number(removed) || 0), 0);
  return {files: changed.length, lines, tasks: p.tasks.length, ratings};
}
const counted = (c, word) => `${n(c)} ${word}${c === 1 ? '' : 's'}`;
const scopeWords = s => s ? `scope: ${counted(s.files, 'file')}, ${counted(s.lines, 'line')}, ${counted(s.tasks, 'task')}, ${FACTORS.map((f, i) => `${f} ${s.ratings[i]}`).join(', ')}` : 'scope unknown';
// A change's figures: as recorded at acceptance, else measured now from its ledger and the logs.
function figuresOf(ctx, {name, text, recorded}) {
  if (recorded) {
    if (recorded.planChecks == null && recorded.planReviews != null && text) {
      const pr = planReviewCounts(entriesOf(text));
      if (pr.checks != null && pr.full + pr.checks === recorded.planReviews) return {name, ...recorded, planReviews: pr.full, planChecks: pr.checks};
    }
    return {name, ...recorded};
  }
  const m = text ? planSessions(ctx, {name}, text) : null;
  if (!m) return {name};
  const minutes = ms => m.rows.length ? Math.round(ms / 60000) : null, pr = planReviewCounts(m.entries);
  return {name, cost: m.total, partial: m.missing.length > 0 || Object.keys(m.unpriced).length > 0, elapsed: minutes(m.elapsed), active: minutes(m.active), stops: ownerStops(m.entries, ''),
    planReviews: pr.full, planChecks: pr.checks, deliveryReviews: countKind(m.entries, 'delivery-review')};
}
function blockerLines(changes) {
  const unread = [], all = [];
  for (const c of changes) {
    try { if (!c.text) throw 0; parseLedger(c.text); all.push(...blockersOf(parseLedger, c.text).map(b => ({change: c.name, ...b}))); }
    catch { unread.push(c.name); }
  }
  const cut = s => s.length > 110 ? `${s.slice(0, 109)}…` : s;
  const lines = [['plan-review', 'plan reviews'], ['delivery-review', 'delivery reviews']].flatMap(([kind, label]) => {
    const list = all.filter(b => b.kind === kind), counts = {};
    for (const b of list) counts[b.reason] = (counts[b.reason] ?? 0) + 1;
    const byReason = Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([r, c]) => `${r} ${c}`).join(', ');
    return [`Blocking findings of ${label}: ${list.length}${list.length ? ` (${byReason})` : ''}`, ...list.map(b => cut(`- ${b.change} ${b.id} ${b.reason}: ${b.text}`))];
  });
  return [...lines, ...(unread.length ? [`Not read, no ledger: ${unread.join(', ')}`] : []), ''];
}
function recentReport(ctx, count) {
  const known = (x, show = String) => x == null ? 'unknown' : show(x), minutes = x => known(x, v => `${v}m`);
  const changes = acceptedChanges(ctx.repo, count), rows = changes.map(change => {
    const c = figuresOf(ctx, change), scope = scopeOf(ctx.repo, change);
    const rate = c.active != null && scope?.lines ? `${Math.round(100 * c.active / scope.lines)} active minutes per 100 lines` : 'active minutes per 100 lines unknown';
    return `${c.name}: cost ${known(c.cost, usd)}${c.cost != null && c.partial ? ' (incomplete)' : ''} · elapsed ${minutes(c.elapsed)} · active ${minutes(c.active)} · stops ${known(c.stops)} · ${planReviewWords(c.planReviews, c.planChecks)} · delivery-review ${known(c.deliveryReviews)} · ${scopeWords(scope)} · ${rate}`;
  });
  return {output: [...(rows.length ? rows : ['no accepted changes']), '', ...blockerLines(changes), 'A direct override leaves no ledger, so it is not listed here.'].join('\n') + '\n'};
}

const tokenWords = t => `in ${n(t.input)} · cache-write ${n(t.cacheWrite)} (1h ${n(t.cacheWrite1h)}) · cache-read ${n(t.cacheRead)} · out ${n(t.output)}`;
export function measure(ctx, {name, json = false, recent}) {
  if (recent !== undefined) return recentReport(ctx, recent);
  const t = targetOf(name), m = planSessions(ctx, t);
  if (!m) throw refuse('no-such-plan', 'retry-safe', `there is no plan ledger for ${t.name}; measure reads a plan's records.`, NOTHING_WRITTEN);
  const {prices, rows, total, byRole, unpriced, elapsed, active, ownerMsgs, reviews, unfiledReviews, missing, shared, effort, notCounted} = m, pr = planReviewCounts(m.entries);
  if (json) return {output: JSON.stringify({plan: t.name, sessions: rows.map(({opening: _o, calls: _c, shown: _s, times: _t, agent: _a, byModel: _b, ...s}) => s), effort, effortNotCounted: notCounted, total, byRole: Object.fromEntries(byRole), unpriced, elapsedMs: elapsed, activeMs: active, ownerMessages: ownerMsgs, reviewEntries: reviews, planReviews: pr.full, planChecks: pr.checks, unfiledReviews, missing, shared}, null, 2) + '\n'};
  const out = [`measure: ${t.name} · prices ${prices.date ?? 'undated'} (at list prices)`, ''];
  for (const s of rows) out.push(`${s.role.padEnd(9)} ${String(s.id).slice(0, 8)} ${String(s.model).replace(/^claude-/, '').padEnd(14)} ${String(s.turns).padStart(4)} turns · ${tokenWords(s.tokens)} · ${usd(s.cost)}`);
  out.push('', `total: ${usd(total)} in ${inSessions(rows)}${Object.keys(unpriced).length ? ' (the models below have no price and are not in it)' : ''}`,
    ...Object.entries(unpriced).map(([model, tokens]) => `not priced: ${model}: ${tokenWords(tokens)}`),
    `share: ${byRole.map(([r, c]) => `${r} ${c === null || !total ? 'unpriced' : `${Math.round(100 * c / total)}% (${usd(c)})`}`).join(' · ')}`,
    '', ...recordLines(m, m.entries, ''));
  if (shared.length) out.push('', `shared, not counted: ${shared.map(id => String(id).slice(0, 8)).join(', ')}`);
  return {output: out.join('\n') + '\n'};
}
