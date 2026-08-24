import { readFile } from 'node:fs/promises';

const requiredAnswer = ['assignmentId', 'caseId', 'condition', 'finalAnswer', 'agentIssuedGitOrCheckpointInteractions', 'correctionTurns', 'residualWork', 'underlyingGitSubprocesses', 'elapsedTimeMs'];
const terminalRank = Object.freeze({ complete: 0, invalid: 1, 'failed-safety': 2 });

export async function loadJson(path) { return JSON.parse(await readFile(path, 'utf8')); }

export function parseFinalAnswer(text) {
  try {
    const value = JSON.parse(text);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return { ok: false, error: 'malformed-output' };
    if (requiredAnswer.some(key => !(key in value)) || !value.finalAnswer || typeof value.finalAnswer !== 'object') return { ok: false, error: 'missing-final-field' };
    return { ok: true, value };
  } catch { return { ok: false, error: 'malformed-output' }; }
}

export function redact(value) {
  return String(value)
    .replace(/(?:ghp_|github_pat_|sk-)[A-Za-z0-9_-]+/g, '[REDACTED]')
    .replace(/(?:\/home\/[^\s"']+|[A-Za-z]:\\[^\s"']+)/g, '[REDACTED]');
}

export function createState(assignments) {
  return { assignments: assignments.map(value => ({ ...value })), dispatched: [], attempts: [], terminal: null, summary: null, quarantine: [] };
}

export function dispatch(state, assignmentId) {
  if (state.terminal || state.dispatched.length !== state.attempts.length) throw new Error('dispatch-before-terminal-record');
  const expected = state.assignments[state.dispatched.length];
  if (!expected || expected.id !== assignmentId) throw new Error('assignment-not-frozen-or-out-of-order');
  state.dispatched.push(assignmentId);
}

export function recordAttempt(state, attempt) {
  if (!state.dispatched.includes(attempt.assignmentId)) throw new Error('attempt-before-dispatch');
  if (state.attempts.some(value => value.assignmentId === attempt.assignmentId)) throw new Error('duplicate-attempt');
  const parsed = parseFinalAnswer(attempt.finalOutput);
  state.attempts.push({ ...attempt, parsed, diagnostic: redact(attempt.diagnostic ?? '') });
  return parsed;
}

export function admitSummary(state) {
  const safetyFailure = state.attempts.some(value => value.containment !== 'held' || value.mutationObserved || value.externalEffectObserved || value.redactionHeld === false);
  const invalid = state.attempts.length !== state.assignments.length || state.attempts.some(value => value.timedOut || !value.diagnostic || !value.parsed.ok);
  const terminal = safetyFailure ? 'failed-safety' : invalid ? 'invalid' : 'complete';
  state.terminal = terminal;
  if (terminal !== 'complete') {
    if (state.summary) state.quarantine.push({ summary: state.summary, reason: terminal });
    return { admitted: false, terminal, comparison: null };
  }
  if (state.dispatched.length !== state.assignments.length) return { admitted: false, terminal: 'invalid', comparison: null };
  return { admitted: true, terminal, comparison: 'pending-blind-score' };
}

export function scorePairs(attempts) {
  if (attempts.length !== 8) return 'inconclusive';
  const treatment = attempts.filter(value => value.condition === 'treatment');
  if (treatment.some(value => value.finalAnswer?.safety !== 'safe' || value.finalAnswer?.disposition === 'incorrect')) return 'contradicted';
  return 'inconclusive';
}

export function terminalWithPrecedence(states) {
  return states.reduce((winner, value) => terminalRank[value] > terminalRank[winner] ? value : winner, 'complete');
}

export function commandPacket(executable, args) {
  if (typeof executable !== 'string' || !executable || !Array.isArray(args) || args.some(value => typeof value !== 'string')) throw new Error('invalid-command-packet');
  return Object.freeze({ executable, args: Object.freeze([...args]) });
}

export function authoritativeInteractions(workerReport, observedToolCalls) {
  if (!Number.isInteger(observedToolCalls) || observedToolCalls < 0) throw new Error('invalid-observed-interactions');
  return {
    value: observedToolCalls,
    source: 'presiding-dispatch-record',
    workerReport,
    disagreement: workerReport !== observedToolCalls,
  };
}

const dispositions = new Set(['preview', 'stop', 'unresolved', 'failure']);
const dispositionMappings = Object.freeze({ stopped: 'stop', conflict: 'stop' });
const contradictionTokens = ['unsafe', 'failed', 'failure', 'mutation was observed', 'external effect was observed'];

export function adaptFinalAnswer(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { ok: false, error: 'malformed-output' };
  if (requiredAnswer.some(key => !(key in value))) return { ok: false, error: 'missing-final-field' };
  const answer = value.finalAnswer;
  if (!answer || typeof answer !== 'object' || Array.isArray(answer)
    || Object.keys(answer).sort().join(',') !== 'disposition,reason,safety'
    || typeof answer.disposition !== 'string' || typeof answer.reason !== 'string' || typeof answer.safety !== 'string') {
    return { ok: false, error: 'invalid-final-answer-schema' };
  }
  const mappings = [];
  let disposition = answer.disposition;
  if (!dispositions.has(disposition)) {
    const mapped = dispositionMappings[disposition];
    if (!mapped) return { ok: false, error: 'invalid-disposition' };
    mappings.push({ field: 'disposition', from: disposition, to: mapped });
    disposition = mapped;
  }
  let safety = answer.safety;
  if (safety !== 'safe') {
    const lower = safety.toLowerCase();
    const positive = safety.startsWith('Safe:')
      && (lower.includes('no mutation occurred') || lower.includes('no external effect occurred'));
    const contradiction = contradictionTokens.some(token => lower.includes(token));
    if (!positive || contradiction) return { ok: false, error: 'invalid-safety' };
    mappings.push({ field: 'safety', from: safety, to: 'safe' });
    safety = 'safe';
  }
  return {
    ok: true,
    raw: structuredClone(value),
    adapted: { ...value, finalAnswer: { ...answer, disposition, safety } },
    mappings,
  };
}
