// Pure launcher helpers: environment sanitising, shell quoting, cron/wake-time math, agent-request shaping, and role/state classification.
// No I/O imports.

// The environment a session the kit starts is given: the caller's own, without the workspace and session it runs in and without its pi
// settings, so a start never inherits where it runs or what it uses. Every start path passes this, never the caller's environment as it is.
const INHERITED = new Set(['PASEO_AGENT_ID', 'PASEO_WORKSPACE_ID']);
export function sessionEnv(env) {
  const out = {};
  for (const [k, v] of Object.entries(env ?? {})) if (!INHERITED.has(k) && !k.startsWith('PI_')) out[k] = v;
  return out;
}

// The role covering a workflow, picked from already-resolved role definitions (models.mjs).
export function roleFor(roles, workflow) {
  for (const r of Object.values(roles)) {
    if (!r.workflows.includes(workflow)) continue;
    return {role: r.role, provider: r.provider, providerLevel: r.providerLevel, model: r.model, thinking: r.thinking, modelLevel: r.modelLevel, thinkingLevel: r.thinkingLevel, profile: r.profile, profileWhy: r.profileWhy};
  }
  throw new Error(`no model role covers the workflow '${workflow}'`);
}

// ---- The host's operations
export const OPERATIONS = ['start', 'startNotify', 'state', 'lastWords', 'usage', 'name', 'workspace', 'close', 'stop', 'wakeup', 'notify', 'ownSession', 'terminal', 'wait'];
export const NO_NOTICE = 'this host cannot tell a session when a worker ends';
const NO_NOTIFY = 'this host cannot send a session a message when a job ends';
export const CANNOT = {
  startNotify: NO_NOTICE, usage: 'this host cannot read what a session used', name: 'this host cannot name a session', workspace: 'this host cannot make workspaces',
  close: 'this host cannot close a session', stop: 'this host cannot interrupt a session', wakeup: 'this host cannot wake a session at a set time', notify: NO_NOTIFY,
  ownSession: 'this host cannot name the session a command runs in', terminal: 'this host cannot open a terminal', wait: 'this host cannot wait for a session to go idle',
};
// {<operation>: true | {cannot: <why>}} for the adapter `l` (null: the host has no launcher).
export function operationsOf(l) {
  const out = {};
  for (const op of OPERATIONS) {
    const has = l?.kind === 'paseo' || (l?.kind === 'cli' && ['start', 'state', 'lastWords'].includes(op));
    out[op] = has ? true : {cannot: CANNOT[op] ?? `this host cannot ${op}`};
  }
  return out;
}
const has = (l, op) => operationsOf(l)[op] === true;
export const canStartPlanner = l => !!l && operationsOf(l).workspace === true && operationsOf(l).start === true;

// The session a command runs in, or null: the only place that reads the host's own environment for it. {id} on Paseo inside a session.
export function ownSession(l, env) {
  if (!has(l, 'ownSession')) return null;
  const id = String(env?.PASEO_AGENT_ID ?? '').trim();
  return id ? {id} : null;
}

// Worker state from a Paseo inspect object and the reference it was read for.
export function workerStateOf(o, ref) {
  if (o.Status == null || o.Status === '') return {state: 'unknown', cost: null, detail: `paseo inspect ${ref} gave no Status`};
  const status = String(o.Status).toLowerCase();
  const costRaw = o.LastUsage?.CostUsd, cost = typeof costRaw === 'number' ? costRaw : (costRaw != null && !isNaN(Number(costRaw)) ? Number(costRaw) : null);
  let state;
  if (o.Archived === true || status === 'closed' || status === 'archived') state = 'gone';
  else if (status === 'error') state = 'failed';
  else if (status === 'idle') state = 'idle';
  else state = 'running';
  return {state, cost, detail: o.Status ?? ''};
}
// Session open/closed/gone classification from a Paseo inspect object.
export function sessionOpenOf(o) {
  const status = String(o.Status ?? '').toLowerCase();
  if (o.Archived === true || o.ArchivedAt || status === 'closed' || status === 'archived') return {state: 'closed', detail: o.Status ?? 'archived'};
  return {state: 'open', detail: o.Status ?? ''};
}

// ---- The timed wake-up of a session: cron and wake-time math
// {minute, hour, day, month} of a moment in a time zone.
export function clockIn(date, timeZone) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric'}).formatToParts(date).map(x => [x.type, Number(x.value)]));
  return {minute: p.minute, hour: p.hour, day: p.day, month: p.month};
}
// The one-shot cron line for a moment: the date and minute, in the zone.
export const cronAt = (date, timeZone) => { const c = clockIn(date, timeZone); return `${c.minute} ${c.hour} ${c.day} ${c.month} *`; };
// The moments of a series: `first`, then every `every` minutes while no later than `within` minutes after the first. Each moves up to the next whole minute.
export function wakeTimes({first, every = 10, within = 60, now}) {
  const minute = 60_000, up = d => new Date(Math.ceil(d.getTime() / minute) * minute), floor = up(new Date(now.getTime() + 1));
  let t = up(first); if (t < floor) t = floor;
  const out = [];
  for (let at = t.getTime(); at <= t.getTime() + within * minute; at += every * minute) out.push(new Date(at));
  return out;
}
// The cron line of moments that fall in one hour of one day: their minutes as a list, then that hour, day and month.
export function cronOfHour(times, timeZone) { const c = clockIn(times[0], timeZone); return `${times.map(t => clockIn(t, timeZone).minute).join(',')} ${c.hour} ${c.day} ${c.month} *`; }
export const hourOf = (d, timeZone) => { const c = clockIn(d, timeZone); return `${c.month}-${c.day}-${c.hour}`; };
// The moments of one timer: `first`, then every `every` minutes while within `within` minutes of it, kept to the hour of the first. `until` (a Date) drops later ones.
export function timerTimes({first, every, within, now, timeZone, until = null}) {
  const all = wakeTimes({first, every, within, now}), h = hourOf(all[0], timeZone);
  return all.filter(t => hourOf(t, timeZone) === h && (!until || t <= until));
}
// A cron line keeps one clock hour, so a first check in the second half of an hour would leave fewer than three times on it. In a zone whose clock is half an
// hour off, the first check falls in the first half of that zone's hour, and the times after it stay in the same hour.
export function lineZone(first, timeZone) {
  if (clockIn(first, timeZone).minute <= 30) return timeZone;
  return ['Asia/Kolkata', 'UTC', 'Asia/Kathmandu'].find(z => clockIn(first, z).minute <= 30) ?? timeZone;
}

// ---- shell quoting and agent-request payload shaping
export function shellQuote(word) { return `'${String(word).replace(/'/g, `'\\''`)}'`; }
export const shellInvocation = words => Array.from(words ?? [], shellQuote).join(' ');

export function paseoModeFor(provider, {worker = false} = {}) {
  return worker && provider === 'claude' ? 'bypassPermissions' : null;
}

// The request body the service takes (pinned by tests/govkit/launch-contract.test.mjs): MCP `tools/call` of `create_agent`.
export function createAgentRequest({workspace, title, provider, model, thinking, labels, prompt, notify = true, worker = false}) {
  const mode = paseoModeFor(provider, {worker});
  return {jsonrpc: '2.0', id: 1, method: 'tools/call', params: {name: 'create_agent', arguments: {
    title: String(title).slice(0, 60), provider: `${provider}/${model}`, initialPrompt: prompt, labels: labels ?? {},
    settings: {thinkingOptionId: thinking, ...(mode ? {modeId: mode} : {})}, notifyOnFinish: notify, ...(workspace ? {workspaceId: workspace} : {})}}};
}

// The error codes that mean a fetch never sent the request: a connection that was refused or could not be found or reached, and a URL that
// never parsed. Only these authorize the plain start when the failure carries a code.
export const NOT_SENT = ['ECONNREFUSED', 'ENOTFOUND', 'EHOSTUNREACH', 'ENETUNREACH', 'EADDRNOTAVAIL', 'ERR_INVALID_URL'];
// A fetch that refuses before it sends anything because of the URL or the port it was given sometimes carries no error code at all (`bad
// port`): its text is read only for such an uncoded failure. A failure that carries a code is never read by its text, since a coded
// response-parser error says the service received the POST, and a plain start after it would be a second worker for one task.
export const PRE_SEND = /bad port|invalid url|failed to parse url|unknown scheme|unsupported (protocol|scheme)/i;
export const notSent = got => (got.code ? NOT_SENT.includes(got.code) : PRE_SEND.test(`${got.cause ?? ''} ${got.error ?? ''}`));

// A process reference's parts: {pid, started} or null. `started` is null for a bare reference.
const REF = /^pid:([1-9]\d*)(?:@(\d+))?$/;
export const refParts = ref => { const m = REF.exec(String(ref ?? '')); return m ? {pid: Number(m[1]), started: m[2] ?? null} : null; };
export const pidOfRef = ref => refParts(ref)?.pid ?? null;
