import { randomBytes } from 'node:crypto';
import { realpath } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';

export const TITLE_LIMIT = 200;
export const HOLD = 'OSGK session-handoff launch. Take no action and reply only ready; your task arrives in the next message.';

/** Validate exact inventory IDs; never resolve aliases or substitute a pair. */
export async function validatePair({ run, provider, model, thinking }) {
  const providers = JSON.parse(await run(['provider', 'ls', '--json']));
  if (!Array.isArray(providers) || !providers.some(p => p.provider === provider && p.status === 'available')) {
    return { ok: false, reason: 'provider-unavailable' };
  }
  const models = JSON.parse(await run(['provider', 'models', provider, '--json']));
  if (!Array.isArray(models)) throw new Error('invalid-model-inventory');
  const validIds = models.map(m => m.id);
  const found = models.find(m => m.id === model);
  if (!found) return { ok: false, reason: 'model-unavailable', validIds };
  if (!Array.isArray(found.thinkingOptionIds) || !found.thinkingOptionIds.includes(thinking)) {
    return { ok: false, reason: 'thinking-unsupported', validIds, thinkingOptionIds: found.thinkingOptionIds ?? [] };
  }
  return { ok: true, validIds };
}

/** Session kinds shown in titles: `<Kind> #<n> [<marker>]`. The change name and handoff prose stay out of the title. */
export const KINDS = ['Plan', 'Execute', 'Complete', 'Review', 'Work', 'Improvement', 'Roadmap'];
const KIND_BY_ENTRY = { 'osgk-change-initiate': 'Plan', 'osgk-plan-review': 'Plan', 'osgk-change-update': 'Plan', 'osgk-change-review': 'Plan',
  'osgk-change-execute': 'Execute', 'osgk-change-complete': 'Complete',
  'osgk-improvement-capture': 'Improvement', 'osgk-roadmap-develop': 'Roadmap' };
export const kindForEntry = entry => KIND_BY_ENTRY[entry] ?? 'Work';

/** Keep the attempt marker intact; without a number the title is `<Kind> [<marker>]`. */
export function buildTitle({ kind = 'Work', number, marker = randomBytes(4).toString('hex'), limit = TITLE_LIMIT }) {
  if (!/^[a-f0-9]{8}$/.test(marker)) throw new Error('invalid-launch-marker');
  if (!KINDS.includes(kind)) throw new Error('invalid-session-kind');
  const title = `${kind}${Number.isInteger(number) ? ` #${number}` : ''} [${marker}]`;
  if (title.length > Math.min(TITLE_LIMIT, limit)) throw new Error('title-cannot-fit');
  return { title, marker };
}

const expandHome = path => typeof path === 'string' && path.startsWith('~/') ? join(homedir(), path.slice(2)) : path;

/** The listing narrows candidates; only inspection establishes an adoptable identity. */
export async function identityMatches(observed, { id, cwd, provider, model, thinking }) {
  try {
    return observed.Id === id && observed.Archived === false && observed.Provider === provider &&
      observed.Model === model && observed.Thinking === thinking && typeof observed.Cwd === 'string' &&
      await realpath(observed.Cwd) === await realpath(cwd);
  } catch { return false; }
}

/** Only the reviewed local 0.11.2 validation signature proves a pre-send title rejection. */
export function isTitleRejection(error, title) {
  if (!Number.isInteger(error?.status) || error.status <= 0 || error.signal || error.killed ||
      error.code === 'ETIMEDOUT' || typeof title !== 'string' || title.trim().length <= TITLE_LIMIT) return false;
  try {
    const envelope = JSON.parse(String(error.stderr || error.stdout));
    if (Object.keys(envelope).some(k => k !== 'error')) return false;
    const body = envelope.error;
    if (!body || Object.keys(body).some(k => !['code', 'message', 'details'].includes(k)) ||
        body.code !== 'AGENT_CREATE_FAILED' || !body.message.startsWith('Failed to create agent: ')) return false;
    const issues = JSON.parse(body.message.slice('Failed to create agent: '.length));
    if (!Array.isArray(issues) || issues.length !== 1) return false;
    const issue = issues[0];
    return Object.keys(issue).length === 6 && Object.keys(issue).every(k =>
      ['origin', 'code', 'maximum', 'inclusive', 'path', 'message'].includes(k)) &&
      issue.origin === 'string' && issue.code === 'too_big' && issue.maximum === 200 && issue.inclusive === true &&
      JSON.stringify(issue.path) === '[\"config\",\"title\"]' &&
      issue.message === 'Too big: expected string to have <=200 characters';
  } catch { return false; }
}

/** Display-only number: sessions of this kind already listed for this cwd, archived included, plus one. */
async function nextSessionNumber(run, cwd, kind) {
  try {
    const entries = JSON.parse(await run(['ls', '--all', '--json']));
    if (!Array.isArray(entries)) return null;
    const here = await realpath(cwd); let count = 0;
    for (const entry of entries) {
      if (typeof entry.name !== 'string' || !entry.name.startsWith(`${kind} #`)) continue;
      try { if (await realpath(expandHome(entry.cwd)) === here) count++; } catch { /* missing or unresolvable cwd: not a match */ }
    }
    return count + 1;
  } catch { return null; }
}

/** Start at most twice, reconciling every uncertain result before any correction. */
export async function launchSession({ run, provider, model, thinking, workspaceId, cwd, kind = 'Work',
  marker, title: submittedTitle, limit = TITLE_LIMIT, paseoLabels = [] }) {
  const validation = await validatePair({ run, provider, model, thinking });
  if (!validation.ok) return { status: 'refused', ...validation, attempts: [] };
  const number = await nextSessionNumber(run, cwd, kind);
  const built = buildTitle({ kind, number, marker, limit });
  let title = submittedTitle ?? built.title;
  const attempts = [];
  const result = (status, reason, extra = {}) => ({ status, reason, marker: built.marker, titleNumber: number, attempts, ...extra });
  for (let n = 1; n <= 2; n++) {
    const args = ['run', '--background', '--json', '--workspace', workspaceId, '--title', title,
      '--provider', provider, '--model', model, '--thinking', thinking, ...paseoLabels.flatMap(pair => ['--label', pair])];
    const attempt = { n, title, args, error: null, classification: null, correction: null, adoptedSessionId: null };
    attempts.push(attempt);
    let error; let id;
    try {
      const started = JSON.parse(await run([...args, HOLD]));
      if (typeof started.agentId !== 'string' || !started.agentId) throw new Error('start-identity-unavailable');
      id = started.agentId;
    } catch (caught) { error = caught; attempt.error = String(caught.message ?? caught); }
    if (error) {
      let candidates;
      try {
        const entries = JSON.parse(await run(['ls', '--all', '--json']));
        if (!Array.isArray(entries)) throw new Error('invalid-session-inventory');
        candidates = [];
        for (const entry of entries) {
          if (typeof entry.name !== 'string' || !entry.name.includes(`[${built.marker}]`)) continue;
          if (typeof entry.cwd !== 'string') throw new Error('candidate-cwd-missing');
          if (await realpath(expandHome(entry.cwd)) === await realpath(cwd)) candidates.push(entry);
        }
      } catch { return result('ambiguous', 'launch-outcome-unknown'); }
      if (candidates.length > 1) return result('refused', 'launch-duplicate-observed', { observedSessions: candidates });
      if (candidates.length === 1) {
        id = candidates[0].id;
        try {
          const observed = JSON.parse(await run(['inspect', id, '--json']));
          if (!await identityMatches(observed, { id, cwd, provider, model, thinking })) return result('ambiguous', 'launch-outcome-unknown');
          attempt.adoptedSessionId = id; attempt.classification = 'adopted';
          return result('launched', 'session-adopted', { sessionId: id, observed });
        } catch { return result('ambiguous', 'launch-outcome-unknown'); }
      }
      if (n === 2) { attempt.classification = 'retry-failed'; return result('refused', 'title-retry-exhausted'); }
      if (!isTitleRejection(error, title)) { attempt.classification = 'ambiguous'; return result('ambiguous', 'start-unproved-no-retry'); }
      attempt.classification = 'pre-creation-title-rejection';
      const shortened = buildTitle({ kind, number, marker: built.marker, limit }).title;
      if (shortened.length >= title.length || shortened.length > Math.min(TITLE_LIMIT, limit)) return result('refused', 'title-cannot-shorten');
      attempt.correction = 'shorten-label'; title = shortened;
      continue;
    }
    try {
      const observed = JSON.parse(await run(['inspect', id, '--json']));
      if (!await identityMatches(observed, { id, cwd, provider, model, thinking })) {
        return result('refused', 'observed-pair-mismatch', { sessionId: id, observed });
      }
      attempt.classification = 'started';
      return result('launched', 'session-started', { sessionId: id, observed });
    } catch { return result('ambiguous', 'launch-outcome-unknown', { sessionId: id }); }
  }
}
