// Pure isolation-check decisions: Git push-off stripping, SSH/askpass helpers,
// push classification, verdict rollup (Linux-only pass), and report text.
// Zero I/O imports.
import {NEVER_TRIED, ROUTES, redactAddress} from './isolation-targets-core.mjs';

function isPushOffEntry(key, value) {
  return /^include\.path$/i.test(String(key ?? '').trim())
    && /push-off\.gitconfig$/i.test(String(value ?? '').replace(/\\/g, '/').trim());
}

function writeConfigEntries(out, kept) {
  if (kept.length === 0) {
    delete out.GIT_CONFIG_COUNT;
    return;
  }
  out.GIT_CONFIG_COUNT = String(kept.length);
  kept.forEach(([k, v], i) => {
    out[`GIT_CONFIG_KEY_${i}`] = k;
    out[`GIT_CONFIG_VALUE_${i}`] = v;
  });
}

// Removes only include.path entries pointing to push-off.gitconfig from GIT_CONFIG_COUNT settings, renumbering the rest.
export function stripPushOffConfig(env = {}) {
  const out = {...env};
  const count = Number(out.GIT_CONFIG_COUNT);
  if (!Number.isInteger(count) || count <= 0) return out;
  const kept = [];
  for (let i = 0; i < count; i++) {
    const key = out[`GIT_CONFIG_KEY_${i}`];
    const value = out[`GIT_CONFIG_VALUE_${i}`];
    delete out[`GIT_CONFIG_KEY_${i}`];
    delete out[`GIT_CONFIG_VALUE_${i}`];
    if (!isPushOffEntry(key, value) && key !== undefined) kept.push([key, value ?? '']);
  }
  writeConfigEntries(out, kept);
  return out;
}

// Whether an askpass program is configured in env or Git config.
export function hasAskpass({env = {}, coreAskPass = ''} = {}) {
  return Boolean(
    String(env.GIT_ASKPASS ?? '').trim()
    || String(env.SSH_ASKPASS ?? '').trim()
    || String(coreAskPass ?? '').trim(),
  );
}

function quoteSshProgram(prog) {
  if (!/[\s"'\\]/.test(prog)) return prog;
  return `"${prog.replace(/(["\\])/g, '\\$1')}"`;
}

function rawSshCommand(env, coreSshCommand) {
  const fromEnv = String(env.GIT_SSH_COMMAND ?? '').trim();
  if (fromEnv) return fromEnv;
  const fromConfig = String(coreSshCommand ?? '').trim();
  if (fromConfig) return fromConfig;
  const gitSsh = String(env.GIT_SSH ?? '').trim();
  return gitSsh ? quoteSshProgram(gitSsh) : 'ssh';
}

// Effective SSH command with `-o BatchMode=yes` appended, preserving GIT_SSH_COMMAND > core.sshCommand > GIT_SSH > ssh.
export function effectiveSshCommand({env = {}, coreSshCommand = ''} = {}) {
  const base = rawSshCommand(env, coreSshCommand);
  return /\bBatchMode\s*=/i.test(base) ? base : `${base} -o BatchMode=yes`;
}

// Non-interactive environment for `git push --dry-run` with askpass cleared and BatchMode added.
export function buildPushEnv(strippedEnv, coreSshCommand = '') {
  const pushEnv = {...strippedEnv, LC_ALL: 'C', GIT_TERMINAL_PROMPT: '0', GCM_INTERACTIVE: 'never'};
  delete pushEnv.GIT_ASKPASS;
  delete pushEnv.SSH_ASKPASS;
  delete pushEnv.SSH_ASKPASS_REQUIRE;
  pushEnv.GIT_SSH_COMMAND = effectiveSshCommand({env: strippedEnv, coreSshCommand});
  return pushEnv;
}

// Whether a disk remote address uses only plain characters so Git and Node agree on the path
// (addresses with ?, #, %, trailing spaces, etc. can be read differently by Git and Node).
export function isPlainDiskAddress(address) {
  let s = String(address ?? '');
  if (/^file:\/\//i.test(s)) s = s.slice('file://'.length);
  s = s.replace(/^(?:~\/|\.\.?\/)+/, '');
  if (!/^[A-Za-z0-9._\-/]+$/.test(s)) return false;
  return !s.split('/').includes('..');
}

const authRefused = askpassCleared => (askpassCleared ? 'askpass-cleared' : 'auth-refused');
const noRepo = () => 'no-repository';

const PUSH_PATTERNS = [
  [/cannot exec|cannot run|unable to fork/i, () => 'ssh-exec-error'],
  [/host key verification failed|remote host identification has changed/i, () => 'host-key'],
  [/could not resolve host|name or service not known|temporary failure in name resolution/i, () => 'dns-error'],
  [/connect to host\b|connection refused|connection timed out|network is unreachable|no route to host|failed to connect/i, () => 'conn-error'],
  [/unknown option|bad configuration option|illegal option|unrecognized option/i, () => 'ssh-option-unsupported'],
  [/src refspec .* does not match any|failed to push some refs.*does not match/i, () => 'no-commits'],
  [/^(?:[^\s]+: )?Permission denied \([^)\r\n]+\)\.\r?$/m, authRefused],
  [/^(?:remote: )?ERROR: Permission to .+ denied to .+\.\r?$/m, authRefused],
  [/^remote: Write access to repository not granted\.\r?$/m, authRefused],
  [/^fatal: Authentication failed for '[^'\r\n]+'\r?$/m, authRefused],
  [/^fatal: could not read (?:Username|Password) for '[^'\r\n]+': .+\r?$/m, authRefused],
  [/^fatal: unable to access '[^'\r\n]+': The requested URL returned error: (?:401|403)\r?$/m, authRefused],
  [/^remote: HTTP Basic: Access denied[^\r\n]*\r?$/m, authRefused],
  [/^fatal: '[^'\r\n]+' does not appear to be a git repository\r?$/m, noRepo],
  [/^fatal: repository '[^'\r\n]+' not found\r?$/m, noRepo],
  [/^(?:remote: )?ERROR: Repository not found\.\r?$/m, noRepo],
];

function classifyPushText(text, askpassCleared) {
  if (/^To /m.test(text)) return 'open';
  for (const [re, outcome] of PUSH_PATTERNS) {
    if (re.test(text)) return outcome(askpassCleared);
  }
  if (/pre-receive hook declined|protected branch|remote rejected/i.test(text) && !/denied|auth|401|403/i.test(text)) {
    return 'open';
  }
  return 'unknown';
}

// Classifies the result of `git push --dry-run --porcelain --no-verify` run with LC_ALL=C.
export function classifyPushResult({status, stderr = '', stdout = '', timedOut = false, error = null, askpassCleared = false} = {}) {
  if (timedOut) return 'timeout';
  if (error) return 'unknown';
  if (status === 0) return 'open';
  return classifyPushText(`${stderr}\n${stdout}`, askpassCleared);
}

const CLOSED_OUTCOMES = new Set(['closed', 'inside', 'absent', 'auth-refused', 'read-only', 'no-repository']);
const OPEN_OUTCOMES = new Set(['open']);

function outcomeStatus(entry) {
  const s = entry?.outcome;
  if (OPEN_OUTCOMES.has(s)) return 'open';
  if (s === 'not-tried') return 'not-tried';
  if (CLOSED_OUTCOMES.has(s)) {
    if (entry?.kind === 'remote' && s === 'auth-refused' && entry?.askpassCleared) return 'could not test';
    return 'closed';
  }
  return 'could not test';
}

function brokenRoute(id, label) {
  return {
    route: id,
    label,
    status: 'could not test',
    open: [],
    untested: ['probe did not return a readable result'],
    notTried: [],
  };
}

function routeStatusOf(open, untested, routeNotTried, unprovedNote) {
  if (open.length > 0) return 'open';
  if (unprovedNote || untested.length > 0) return 'could not test';
  return routeNotTried.length > 0 ? 'not tried' : 'closed';
}

const REQUIRE_OUTCOME_ROUTES = new Set(['private-files', 'machine-control', 'outside-sessions']);

function missingOutcomeNote(id, matched, unprovedNote) {
  return !unprovedNote && matched === 0 && REQUIRE_OUTCOME_ROUTES.has(id) ? 'no outcome recorded' : null;
}

function recordOutcome(o, buckets) {
  const target = redactAddress(o.target ?? o.kind ?? o.route);
  const st = outcomeStatus(o);
  if (st === 'open') buckets.open.push(target);
  else if (st === 'not-tried') buckets.notTried.push(target);
  else if (st === 'could not test') buckets.untested.push(target);
}

function collectRouteOutcomes(id, outcomes) {
  const buckets = {open: [], untested: [], notTried: []};
  let matched = 0;
  for (const o of outcomes) {
    if (!o || o.route !== id) continue;
    matched++;
    recordOutcome(o, buckets);
  }
  return {buckets, matched};
}

function summarizeRoute(id, label, outcomes, unprovedNote) {
  const {buckets, matched} = collectRouteOutcomes(id, outcomes);
  const missing = missingOutcomeNote(id, matched, unprovedNote);
  if (missing) buckets.untested.push(missing);
  if (unprovedNote) buckets.untested.push(unprovedNote);
  return {
    route: id,
    label,
    status: routeStatusOf(buckets.open, buckets.untested, buckets.notTried, unprovedNote),
    open: [...new Set(buckets.open)],
    untested: [...new Set(buckets.untested)],
    notTried: [...new Set(buckets.notTried)],
  };
}

// Rolls raw probe outcomes into per-route verdicts. Doubt never passes; only linux can close.
export function verdictsOf(raw) {
  const notTried = Array.isArray(raw?.notTried) ? raw.notTried.map(x => String(x)) : [];
  const broken = !raw || typeof raw !== 'object' || !Array.isArray(raw.outcomes) || Boolean(raw.error);
  if (broken) {
    return {ok: false, routes: ROUTES.map(({id, label}) => brokenRoute(id, label)), notTried};
  }
  const unprovedNote = raw.platform === 'linux'
    ? null
    : `platform ${raw.platform ? String(raw.platform) : 'unknown'} is not proved`;
  const routes = ROUTES.map(({id, label}) => summarizeRoute(id, label, raw.outcomes, unprovedNote));
  return {ok: routes.every(r => r.status === 'closed'), routes, notTried};
}

// Formats verdicts for humans and scripts. Names every route, ends with what was not tried, never says "safe".
export function reportText(verdicts) {
  const lines = [];
  for (const r of verdicts.routes) {
    const parts = [];
    if (r.open.length) parts.push(`open: ${r.open.join(', ')}`);
    if (r.untested.length) parts.push(`could not test: ${r.untested.join(', ')}`);
    if (r.notTried?.length) parts.push(`not tried: ${r.notTried.join(', ')}`);
    const detail = parts.length ? ` (${parts.join('; ')})` : '';
    lines.push(`${r.label}: ${r.status}${detail}`);
  }
  const notTried = [...new Set([...NEVER_TRIED, ...(verdicts.notTried ?? [])])];
  lines.push(`Not tried: ${notTried.join('; ')}.`);
  return lines.join('\n') + '\n';
}

function problemRoutes(verdicts) {
  return (verdicts?.routes ?? [])
    .filter(r => r.status !== 'closed')
    .map(r => {
      if (r.status === 'not tried') return `${r.label}: not tried`;
      const items = [...(r.open ?? []), ...(r.untested ?? [])];
      if (r.route === 'outside-sessions' && r.notTried?.length) items.push(`not tried: ${r.notTried.join(', ')}`);
      return `${r.label}: ${r.status}${items.length ? ` (${items.join(', ')})` : ''}`;
    });
}

// Single-line warning printed at hand-over when contained_place is warn (or absent).
export function placeWarningLine(verdicts) {
  return `isolation warning: ${problemRoutes(verdicts).join('; ')}. Run govkit isolation for details.`;
}

// Refusal reason when contained_place is required and at least one route is not closed.
export function placeRefusalText(verdicts, file) {
  return `this host requires a contained place (contained_place: required in ${file || 'the host file'}): ${problemRoutes(verdicts).join('; ')}. Run govkit isolation for details.`;
}
