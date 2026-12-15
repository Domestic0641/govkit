// `govkit measure <plan>`: what the work on a plan cost, read after the fact from the hosts' session logs (pi: ~/.pi/agent/sessions;
// Claude Code: ~/.claude/projects). The sessions are found from the plan's records: session ids in the ledger entry headers, and the
// hand records under .govkit/ (a worker's session is the one whose first message names its packet). Nothing is written.
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {homedir} from 'node:os';
import {parseLedger} from './records.mjs';
import {readLedger} from './ledger-state.mjs';
import {loadPrices} from './usage.mjs';
import {primaryTop} from './inputs.mjs';
import {HAND, worktreeDir} from './paths.mjs';
import {targetOf} from './target.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';

const ROLES = ['planning', 'reviews', 'tasks', 'research', 'other'];
const roleOfHand = id => /^research-/.test(id) ? 'research' : /^tasks-/.test(id) ? 'tasks' : /-review-/.test(id) ? 'reviews' : 'other';
const TOKENS = {input: 0, cacheWrite: 0, cacheRead: 0, output: 0};
const textOf = c => typeof c === 'string' ? c : (Array.isArray(c) ? c.filter(x => x?.type === 'text').map(x => x.text).join('\n') : '');

// One session file of either host: {id, host, model, turns, tokens, owner (user messages after the first, which is the request), first, last, opening (the first user text)}, or null.
function readSession(file, host) {
  let id = null, model = '', turns = 0, owner = 0, first = null, last = null, opening = '', asked = false;
  const tokens = {...TOKENS}, seen = new Set();
  let text; try { text = readFileSync(file, 'utf8'); } catch { return null; }
  for (const line of text.split('\n')) {
    let x; try { x = JSON.parse(line); } catch { continue; }
    if (x.type === 'session' && x.id) id = x.id;
    const m = x.message ?? {}, at = x.timestamp ?? m.timestamp, time = typeof at === 'number' ? new Date(at).toISOString() : at;
    if (time) { first ??= time; last = time; }
    if (m.role === 'user' && (host === 'pi' || x.type === 'user') && !(Array.isArray(m.content) && m.content.some(c => c?.type === 'tool_result'))) { if (asked) owner++; else { asked = true; opening = textOf(m.content); } }
    const u = m.role === 'assistant' && m.usage;
    if (!u || (m.id && seen.has(m.id))) continue;
    if (m.id) seen.add(m.id);
    turns++; model = m.model ?? model;
    tokens.input += u.input ?? u.input_tokens ?? 0; tokens.cacheWrite += u.cacheWrite ?? u.cache_creation_input_tokens ?? 0;
    tokens.cacheRead += u.cacheRead ?? u.cache_read_input_tokens ?? 0; tokens.output += u.output ?? u.output_tokens ?? 0;
  }
  return turns ? {id, host, model, turns, tokens, owner, first, last, opening} : null;
}
const files = dir => { try { return readdirSync(dir).filter(f => f.endsWith('.jsonl')).map(f => join(dir, f)); } catch { return []; } };
const piDir = (home, path) => join(home, '.pi', 'agent', 'sessions', `--${path.replace(/^\//, '').replace(/\//g, '-')}--`);
const claudeDir = (home, path) => join(home, '.claude', 'projects', path.replace(/[/.]/g, '-'));
const idOfFile = f => /([0-9a-f]{8}-[0-9a-f-]{27})\.jsonl$/.exec(f)?.[1] ?? null;

export function priceOf(model, t, prices) {
  const p = prices.models[String(model ?? '').split('/').at(-1)];
  if (!p || ['input', 'output', 'cache-read', 'cache-write'].some(k => typeof p[k] !== 'number')) return null;
  return (t.input * p.input + t.cacheRead * p['cache-read'] + t.cacheWrite * p['cache-write'] + t.output * p.output) / 1e6;
}
// What a worker used, from its session log, read as `measure` reads it: the session, in the folder the worker ran in, whose first message names the hand.
// {model, tokens, cost (dollars, or null when the model has no price)}, or null when no log is found.
export function workerFromLog(ctx, {id, dir}) {
  const home = ctx.env?.HOME ?? homedir();
  for (const [dirOf, host] of [[piDir, 'pi'], [claudeDir, 'claude']]) for (const f of files(dirOf(home, dir))) {
    const s = readSession(f, host);
    if (s?.opening.includes(`/hand/${id}/`)) return {model: s.model, tokens: s.tokens, cost: priceOf(s.model, s.tokens, loadPrices(ctx.kitRoot))};
  }
  return null;
}
// The model of the calling session: GOVKIT_MODEL or ANTHROPIC_MODEL, else the last model in the host's log of the session (GOVKIT_SESSION or
// PI_SESSION_ID), else null.
export function sessionModel(ctx) {
  const env = ctx.env ?? process.env, set = env.GOVKIT_MODEL || env.ANTHROPIC_MODEL;
  if (set) return set;
  const id = env.GOVKIT_SESSION ?? env.PI_SESSION_ID, home = env.HOME ?? homedir();
  if (!id) return null;
  for (const dir of [...new Set([ctx.repo, primaryTop(ctx.repo)])]) for (const [dirOf, host] of [[piDir, 'pi'], [claudeDir, 'claude']])
    for (const f of files(dirOf(home, dir)).filter(f => f.includes(id))) { const m = readSession(f, host)?.model; if (m) return m.split('/').at(-1); }
  return null;
}
const n = x => x.toLocaleString('en-US'), usd = x => x === null ? 'unpriced' : `$${x.toFixed(2)}`;
const span = ms => { const m = Math.round(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}m` : `${m}m`; };

export function measure(ctx, {name, json = false}) {
  const t = targetOf(name), top = primaryTop(ctx.repo), home = ctx.env?.HOME ?? homedir(), prices = loadPrices(ctx.kitRoot);
  const text = readLedger(top, t.name) || readLedger(ctx.repo, t.name);
  if (!text) throw refuse('no-such-plan', 'retry-safe', `there is no plan ledger for ${t.name}; measure reads a plan's records.`, NOTHING_WRITTEN);
  let entries = []; try { entries = parseLedger(text).entries; } catch { /* unreadable ledger: no entries */ }
  const hv = (e, k) => e.header.find(h => h.key === k)?.value.trim() ?? '';
  const planning = new Set(entries.map(e => hv(e, 'session')).filter(Boolean)), reviews = entries.filter(e => /review$/.test(hv(e, 'kind'))).length;
  const worktree = join(top, worktreeDir(t.name));
  // The hand records of this plan, from the primary checkout and the worktree.
  const hands = new Map();
  for (const root of [top, worktree]) {
    const d = join(root, HAND);
    for (const id of (existsSync(d) ? readdirSync(d) : [])) try { const h = JSON.parse(readFileSync(join(d, id, 'hand.json'), 'utf8')); if (h.plan === t.name) hands.set(h.id, h); } catch { /* not a hand */ }
  }
  // Which sessions are this plan's. In the worktree's own folder: all of them. In the repo's folders: the planning sessions, and the workers
  // whose first message names a hand of this plan (a hand id in the ledger's `worker:` lines, or a hand record).
  const handIds = new Set([...hands.keys(), ...entries.map(e => /^(\S+-\d{14}(?:-\d+)?)/.exec(hv(e, 'worker'))?.[1]).filter(Boolean)]);
  const found = new Map(), seenSame = new Set(), add = (s, file, own) => {
    const id = s.id ?? idOfFile(file), named = /\/hand\/([a-z-]+-\d{14}(?:-\d+)?)\//.exec(s.opening)?.[1], hand = [...handIds].find(h => s.opening.includes(`/hand/${h}/`)) ?? (own ? named : null);
    if (!(own || planning.has(id) || hand)) return;
    // The claude-bridge host also logs each pi session in Claude Code's folder: what pi's logs already hold for a session or a hand is not counted twice.
    const key = planning.has(id) ? id : hand;
    if (key && seenSame.has(key) && s.host !== 'pi') return;
    if (key) seenSame.add(key);
    found.set(id ?? file, {...s, id, role: planning.has(id) ? 'planning' : hand ? roleOfHand(hand) : 'other', hand});
  };
  for (const [dirOf, host] of [[piDir, 'pi'], [claudeDir, 'claude']]) {
    for (const [path, own] of [[top, false], [worktree, host === 'pi']]) for (const f of files(dirOf(home, path))) { const s = readSession(f, host); if (s) add(s, f, own); }
  }
  const missing = [...[...planning].filter(id => !found.has(id)).map(id => `planning session ${id}`), ...[...handIds].filter(h => ![...found.values()].some(s => s.hand === h)).map(h => `worker ${h}`)];
  const rows = [...found.values()].sort((a, b) => String(a.first).localeCompare(String(b.first))).map(s => ({...s, cost: priceOf(s.model, s.tokens, prices)}));
  const sum = list => list.reduce((a, s) => a === null || s.cost === null ? null : a + s.cost, 0);
  const total = sum(rows), byRole = ROLES.map(r => [r, sum(rows.filter(s => s.role === r))]).filter(([r]) => rows.some(s => s.role === r));
  const times = rows.flatMap(s => [Date.parse(s.first), Date.parse(s.last)]).filter(Number.isFinite), elapsed = times.length ? Math.max(...times) - Math.min(...times) : 0;
  const ownerMsgs = rows.filter(s => s.role === 'planning').reduce((a, s) => a + s.owner, 0);
  if (json) return {output: JSON.stringify({plan: t.name, sessions: rows.map(({opening, ...s}) => s), total, byRole: Object.fromEntries(byRole), elapsedMs: elapsed, ownerMessages: ownerMsgs, reviewEntries: reviews, missing}, null, 2) + '\n'};
  const out = [`measure: ${t.name} · prices ${prices.date ?? 'undated'} (cache writes at the cache-write price)`, ''];
  for (const s of rows) out.push(`${s.role.padEnd(9)} ${String(s.id).slice(0, 8)} ${String(s.model).replace(/^claude-/, '').padEnd(14)} ${String(s.turns).padStart(4)} turns · in ${n(s.tokens.input)} · cache-write ${n(s.tokens.cacheWrite)} · cache-read ${n(s.tokens.cacheRead)} · out ${n(s.tokens.output)} · ${usd(s.cost)}`);
  out.push('', `total: ${usd(total)} in ${rows.length} session${rows.length === 1 ? '' : 's'}${rows.some(s => s.cost === null) ? ' (some models have no price; the total is not complete)' : ''}`,
    `share: ${byRole.map(([r, c]) => `${r} ${c === null || !total ? 'unpriced' : `${Math.round(100 * c / total)}% (${usd(c)})`}`).join(' · ')}`,
    `elapsed: ${span(elapsed)} · owner messages after the request: ${ownerMsgs} · review entries: ${reviews}`);
  if (missing.length) out.push('', `NOT FOUND in the hosts' logs (the total is missing these): ${missing.join('; ')}`);
  return {output: out.join('\n') + '\n'};
}
