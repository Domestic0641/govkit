// Pure launcher helpers: environment sanitising, shell quoting, cron/wake-time math, and role/state classification.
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
    return {role: r.role, provider: r.provider, providerLevel: r.providerLevel, providerSource: r.providerSource ?? null, model: r.model, thinking: r.thinking, modelLevel: r.modelLevel, modelSource: r.modelSource ?? null, thinkingLevel: r.thinkingLevel, thinkingSource: r.thinkingSource ?? null, profile: r.profile, profileWhy: r.profileWhy};
  }
  throw new Error(`no model role covers the workflow '${workflow}'`);
}

// ---- The host's operations
export const OPERATIONS = ['start', 'state', 'lastWords', 'usage', 'name', 'workspace', 'close', 'stop', 'wakeup', 'notify', 'ownSession', 'wait'];
const NO_NOTIFY = 'this host cannot send a session a message when a job ends';
export const CANNOT = {
  usage: 'this host cannot read what a session used', name: 'this host cannot name a session', workspace: 'this host cannot make workspaces',
  close: 'this host cannot close a session', stop: 'this host cannot interrupt a session', wakeup: 'this host cannot wake a session at a set time', notify: NO_NOTIFY,
  ownSession: 'this host cannot name the session a command runs in', wait: 'this host cannot wait for a session to go idle',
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
export const has = (l, op) => operationsOf(l)[op] === true;
export const cannot = op => ({ok: false, cannot: true, why: CANNOT[op]});
export const firstLine = s => String(s ?? '').trim().split('\n')[0];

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

// The Paseo permission mode a session starts in, by harness and then by job; null where the harness has none to set. Both jobs get the same
// mode: no narrower mode let a review run a check and return (#526).
const PASEO_MODES = {claude: {review: 'auto', work: 'auto'}, antigravity: {review: 'full-access', work: 'full-access'}};
export const paseoModeFor = (provider, job) => (Object.hasOwn(PASEO_MODES, provider) ? PASEO_MODES[provider][job ?? 'work'] ?? null : null);

// What a hand-over says of the session's access, and what a review's packet tells the reviewer.
export const accessLine = (provider, job) => (job === 'review'
  ? `access: no start mode of ${provider} stops an edit and still lets a review run checks, so an edit is found when the review returns, and the review is refused; pushing with Git is switched off`
  : 'access: it can edit; pushing with Git is switched off');
export const REVIEW_ACCESS_RULE = '- Change no file of the project: a review that returns with one changed is refused. Run a check that would write files in a copy under the temporary folder.';

// ---- Pushing switched off: a Git settings file the started session includes. Every push address is sent to a scheme Git cannot use.
const PUSH_OFF = 'govkit-push-is-off://';
const quoted = s => `"${String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t')}"`;
// An address that may hold a credential is cut to its scheme: the shorter rule still matches it, and the credential is not copied.
const withoutCredential = address => {
  const m = /^((?:[\w.+-]+::)?([a-z][\w.+-]*):\/\/)([^/?#]*)(.*)$/is.exec(address);
  if (!m) return address;
  const [, head, scheme, authority, rest] = m, at = authority.lastIndexOf('@');
  const web = /^(https?|ftps?)$/i.test(scheme);
  return (web && (at >= 0 || rest.includes('?'))) || (at >= 0 && authority.slice(0, at).includes(':')) ? head : address;
};
const slashed = folder => (/[\\/]$/.test(folder) ? folder : `${folder}${folder.includes('\\') ? '\\' : '/'}`);
const fileUrl = folder => { const p = folder.replace(/\\/g, '/'); return `file://${p.startsWith('/') ? '' : '/'}${p}`; };

// The settings text. `remotes` are {url, pushurl} address lists; `temp` the forms of the temporary folder, whose addresses are let through.
// The block comes first: of two rules of one length Git takes the first. A `pushurl` ignores `pushInsteadOf`, so it takes `insteadOf`.
export function pushOffText({remotes = [], temp = []} = {}) {
  const lines = (key, addresses) => [...new Set(addresses.map(withoutCredential))].map(a => `\t${key} = ${quoted(a)}`);
  const all = kind => remotes.flatMap(r => r[kind] ?? []).filter(Boolean);
  const block = [`[url ${quoted(PUSH_OFF)}]`, '\tpushInsteadOf = ""', ...lines('pushInsteadOf', all('url')), ...lines('insteadOf', all('pushurl'))];
  const folders = temp.filter(f => f && !/^([a-z]:)?[\\/]*$/i.test(f)).map(slashed);
  const through = [...new Set(folders.flatMap(f => [f, fileUrl(f)]))].flatMap(a => [`[url ${quoted(a)}]`, `\tpushInsteadOf = ${quoted(a)}`]);
  return [...block, ...through].join('\n') + '\n';
}

// The environment that makes Git include `file`, counted on from the entries `env` already has.
export function pushOffEnv(file, env = {}) {
  const had = Number(env.GIT_CONFIG_COUNT), n = Number.isInteger(had) && had > 0 ? had : 0;
  return {GIT_CONFIG_COUNT: String(n + 1), [`GIT_CONFIG_KEY_${n}`]: 'include.path', [`GIT_CONFIG_VALUE_${n}`]: file};
}

// A process reference's parts: {pid, started} or null. `started` is null for a bare reference.
const REF = /^pid:([1-9]\d*)(?:@(\d+))?$/;
export const refParts = ref => { const m = REF.exec(String(ref ?? '')); return m ? {pid: Number(m[1]), started: m[2] ?? null} : null; };
export const pidOfRef = ref => refParts(ref)?.pid ?? null;
