#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { sessionHandoff, handoffResult } from '../lib/session-handoff/index.mjs';
import { coverageRefusal } from '../lib/session-handoff/review.mjs';
import { startProblems } from '../lib/session-handoff/paseo.mjs';
import { loadProfiles } from '../lib/session-handoff/profiles.mjs';

const USAGE = 'Usage: session-handoff.mjs profile (--entry <e> | --kind plan|change)'
  + ' | start --kind plan|change --coverage new|effectively-new (a bounded round is reviewed in the presiding session and is not dispatched) --round <n> [--owner-decision <ref> | --owner-request <words>] [--approval <owner words> (needed only under always-ask)] [--model <m> --thinking <t>] [--baseline <commit>] [--feedback-file <f>] [--choice local|external]'
  + ' | start --entry <osgk-skill> [--approval "<owner words>" (not needed under ask-on-escalation)] [--note <text>] [--model <m> --thinking <t>] [--feedback-file <f>]'
  + ' | start --entry osgk-change-initiate --target <name> [--approval "<owner words>" (not needed under ask-on-escalation)] (from any checkout; launches in the change worktree, or the default workspace when none exists)'
  + ' | start --entry osgk-improvement-capture|osgk-roadmap-develop --target <name> --approval "<owner words>"'
  + ' | start --work --task-file <f> --approval "<owner words>" (--model <m> --thinking <t> | --role <name>) [--workspace <path of an existing registered workspace>] [--task-source owner|agent] [--work-id <id>]'
  + ' | close-source --agent <id>'
  + ' | mark-planner [--work-id <id> [--replace]]'
  + ' | return --work-id <id> --packet-file <f> [--approval "<owner words>"] (sends a work-return packet to that identity\'s planner; change executors do not use it: escalate with start --entry osgk-plan-review, deliver with start --entry osgk-change-review)'
  + ' | review-poll --session <id> (after a pending review start; waits up to 600 s per call)'
  + ' | <operation> --implementation manual --packet-file <f>; start also accepts --tier <tier> --escalation-approval <words>; --help prints this text'
  + '. start blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s.'
  + ' A review start may return pending: run the returned review-poll command under the same limit until a final result; polling is not a retry.';
const FLAGS = { '--coverage': 'coverage', '--round': 'round', '--owner-decision': 'ownerDecision', '--owner-request': 'ownerRequest', '--implementation': 'implementation', '--packet-file': 'packetFile', '--request-file': 'requestFile',
  '--kind': 'reviewKind', '--entry': 'entry', '--model': 'model', '--thinking': 'thinking', '--provider': 'provider',
  '--baseline': 'baseline', '--feedback-file': 'feedbackFile', '--choice': 'choice', '--approval': 'approval', '--note': 'note', '--role': 'role',
  '--workspace': 'workspace', '--task-source': 'taskSource', '--task-file': 'taskFile', '--tier': 'tier', '--agent': 'agent',
  '--escalation-approval': 'escalationApproval', '--fresh-planner': 'freshPlanner', '--target': 'target', '--work-id': 'workId', '--session': 'sessionId' };
const RETIRED = new Set(['--approval-source', '--owner-words', '--handoff']);
const REVIEW_VALUES = new Set(['--coverage', '--round', '--owner-decision', '--owner-request']);

/** Repository, branch, change and checkpoint come from the current worktree, never from the caller. */
export function deriveTarget(cwd = process.cwd()) {
  const git = (...args) => execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8' }).trim();
  const branch = git('branch', '--show-current');
  return { repository: git('rev-parse', '--show-toplevel'), branch, change: branch.startsWith('change/') ? branch.slice(7) : null,
    checkpoint: git('rev-parse', 'HEAD') };
}

const quote = value => (/^[\w@%+=:,./-]+$/.test(value) ? value : `'${value.replaceAll("'", "'\\''")}'`);

/** Parse every argument, keeping all problems instead of the first. */
function parse(rest) {
  const flags = {}; const problems = []; const order = [];
  const add = (field, code, fix) => problems.push({ field, code, fix });
  for (let i = 0; i < rest.length; i += 2) {
    const flag = rest[i];
    const valueAt = () => (rest[i + 1] === undefined || Object.hasOwn(FLAGS, rest[i + 1]) || RETIRED.has(rest[i + 1]) || rest[i + 1] === '--work' ? undefined : rest[i + 1]);
    if (RETIRED.has(flag)) {
      add(flag, 'option-retired', `Use --approval "<owner words>" (optional --note); ${flag} is no longer accepted.`);
      order.push({ retired: flag, value: valueAt() });
      if (valueAt() === undefined) i -= 1;
      continue;
    }
    const key = FLAGS[flag];
    if (!key) { add(flag, 'unknown-option', `Remove ${flag}; supported options are in usage.`); if (valueAt() === undefined) i -= 1; continue; }
    if (valueAt() === undefined) { add(flag, 'option-missing-value', `Give ${flag} a value or remove it.`); i -= 1; continue; }
    if (Object.hasOwn(flags, key)) { add(flag, 'duplicate-option', `Pass ${flag} once.`); continue; }
    flags[key] = rest[i + 1]; order.push({ flag, value: rest[i + 1] });
  }
  return { flags, problems, order };
}

/** The caller's command with each fixable problem replaced by a placeholder; review values stay exactly as given. */
function correctedCommand({ operation, work, order, problems }) {
  const codes = new Set(problems.map(p => p.code));
  const removed = new Set(problems.filter(p => ['unknown-option', 'option-outside-work', 'task-source-invalid'].includes(p.code)).map(p => p.field));
  const parts = [operation, ...(work ? ['--work'] : [])]; const seen = new Set(); let approval;
  for (const { flag, retired, value } of order) {
    if (retired) { if (retired === '--owner-words' && value) approval ??= value; continue; }
    if (removed.has(flag) || seen.has(flag)) continue;
    seen.add(flag); parts.push(flag, quote(value));
  }
  if (approval && !seen.has('--approval')) parts.push('--approval', quote(approval));
  else if (!seen.has('--approval') && ['approval-missing', 'launch-confirmation-required'].some(code => codes.has(code))) parts.push('--approval', '"<owner words>"');
  if (codes.has('model-choice-required')) {
    const has = flag => seen.has(flag);
    if (has('--model') && has('--role')) parts.splice(parts.indexOf('--role'), 2);
    if (has('--model') && !has('--thinking')) parts.push('--thinking', '"<thinking>"');
    else if (has('--thinking') && !has('--model')) parts.push('--model', '"<model>"');
    else if (!has('--model') && !has('--role')) parts.push(...(work ? ['--role', '"<role>"'] : ['--model', '"<model>"', '--thinking', '"<thinking>"']));
  }
  if (codes.has('session-required')) parts.push('--session', '"<id>"');
  if (codes.has('review-identity-missing') && !seen.has('--baseline')) parts.push('--baseline', '"<commit>"');
  if (codes.has('work-task-required-without-entry') && !seen.has('--task-file')) parts.push('--task-file', '"<file>"');
  if (codes.has('non-change-target-required') || codes.has('initiate-target-invalid')) parts.push('--target', '"<name>"');
  return `node .openspec-kit/bin/session-handoff.mjs ${parts.join(' ')}`;
}

export async function main(args = process.argv.slice(2), cwd = process.cwd()) {
  // --help/-h count only where a flag could stand, not as the value of the option before it.
  if (args.some((arg, i) => (arg === '--help' || arg === '-h') && !(i > 0 && (Object.hasOwn(FLAGS, args[i - 1]) || RETIRED.has(args[i - 1]))))) return { status: 'help', usage: USAGE };
  const [operation, ...rest] = args;
  let packet = '';
  const labelOf = (flagImplementation, kind, entry, work) => flagImplementation ?? (operation === 'review-poll' ? 'paseo-review' : kind ? 'paseo-review' : entry || work || ['close-source', 'mark-planner', 'return'].includes(operation) ? 'paseo' : 'manual');
  let implementation = 'manual';
  try {
    const work = rest.includes('--work');
    if (work) rest.splice(rest.indexOf('--work'), 1);
    const replace = rest.includes('--replace');
    if (replace) rest.splice(rest.indexOf('--replace'), 1);
    const { flags, problems, order } = parse(rest);
    implementation = labelOf(flags.implementation, flags.reviewKind, flags.entry, work);
    let guard = null;
    const refuse = async list => {
      const [first] = list;
      return handoffResult(implementation, 'refused', first.code, packet, { option: first.field, problems: list,
        correctedCommand: correctedCommand({ operation, work, order, problems: list }), usage: USAGE, attempts: [],
        recovery: 'Fix every problem listed (or run correctedCommand with the placeholders filled) and retry under the same approval. Do not change --coverage, --round, --owner-decision, --owner-request or any recorded review value to get past this.', ...(guard ?? {}) });
    };
    const lifecycle = operation === 'start' && implementation === 'paseo';
    if (operation === 'start' && ['paseo', 'paseo-review'].includes(implementation)) {
      const add = (field, code, fix) => problems.push({ field, code, fix });
      if (flags.role !== undefined && (!work || flags.entry || flags.reviewKind)) add('--role', 'option-outside-work', '--role applies only to start --work without --entry; remove it.');
      if (flags.workId !== undefined && (!work || flags.entry || flags.reviewKind)) add('--work-id', 'option-outside-work', '--work-id applies only to start --work without --entry; remove it.');
      for (const [flag, field] of [['--workspace', 'workspace'], ['--task-source', 'taskSource']]) {
        if (!work && flags[field] !== undefined) add(flag, 'option-outside-work', `${flag} applies only to start --work; remove it.`);
      }
      if (flags.taskSource && !['owner', 'agent'].includes(flags.taskSource)) add('--task-source', 'task-source-invalid', 'Use --task-source owner or --task-source agent.');
      if (flags.baseline) {
        try { flags.baseline = execFileSync('git', ['-C', cwd, 'rev-parse', '--verify', '--end-of-options', `${flags.baseline}^{commit}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); }
        catch { add('--baseline', 'baseline-unknown', `--baseline ${flags.baseline} is not one unambiguous commit in this worktree; pass a longer or full commit ID.`); }
      }
      if (implementation === 'paseo-review') {
        const refusal = coverageRefusal({ ...(flags.requestFile ? JSON.parse(await readFile(flags.requestFile, 'utf8')) : {}), ...flags });
        if (refusal) { guard = { received: refusal.received, accepted: refusal.accepted, recovery: refusal.recovery }; add('--coverage', refusal.reason, 'correct the classification from the review record or stop for the owner'); }
      }
      if (problems.length && lifecycle) {
        // Other problems exist: add the form-level ones so the caller fixes everything in one pass.
        const derived = (() => { try { return deriveTarget(cwd); } catch { return {}; } })();
        const task = flags.taskFile ? await readFile(flags.taskFile, 'utf8').catch(() => null) : '';
        if (work && flags.taskFile && task === null) add('--task-file', 'task-file-unreadable', 'Give --task-file the path of a readable file.');
        const setting = flags.approval ? undefined : (await loadProfiles({ root: derived.repository ?? cwd, change: derived.change, env: process.env })).launchApproval;
        problems.push(...startProblems({ work, entry: flags.entry, target: flags.target, freshPlanner: flags.freshPlanner, approval: flags.approval ? { ownerWords: flags.approval } : undefined,
          model: flags.model, thinking: flags.thinking, role: flags.role, workId: flags.workId, task: task ?? '', change: derived.change, branch: derived.branch,
          checkpoint: derived.checkpoint, setting, identityExempt: Boolean(flags.workspace || (flags.entry === 'osgk-change-initiate' && flags.target !== undefined)) }));
      }
    }
    if (replace && !(operation === 'mark-planner' && flags.workId !== undefined)) {
      problems.push({ field: '--replace', code: 'option-outside-mark-planner-work', fix: '--replace applies only to mark-planner --work-id <id>; remove it.' });
    }
    if (operation === 'review-poll') {
      if (flags.sessionId === undefined) problems.push({ field: '--session', code: 'session-required', fix: 'Pass --session with the sessionId from the pending result.' });
      for (const key of Object.keys(flags).filter(name => !['sessionId', 'implementation'].includes(name))) {
        problems.push({ field: Object.keys(FLAGS).find(flag => FLAGS[flag] === key), code: 'unknown-option', fix: 'review-poll takes only --session.' });
      }
    }
    if (problems.length) return await refuse(problems);
    if (operation === 'profile') {
      return await sessionHandoff('profile', { ...deriveTarget(cwd), entry: flags.entry, reviewKind: flags.reviewKind });
    }
    // Paseo packets are composed from fields; only manual takes a free packet.
    if (implementation === 'manual' && !flags.packetFile) throw new Error('packet-file-required');
    if (flags.packetFile) {
      try { packet = await readFile(flags.packetFile, 'utf8'); }
      catch (error) {
        if (operation !== 'return') throw error;
        return await refuse([{ field: '--packet-file', code: 'return-packet-unreadable', fix: 'Pass --packet-file with the path of a readable, non-empty result file.' }]);
      }
    }
    // `return` composes its own packet around the file text; the helper never sends free text as-is.
    const returnText = operation === 'return' && implementation === 'paseo' ? packet : undefined;
    if (returnText !== undefined) packet = '';
    const request = flags.requestFile ? JSON.parse(await readFile(flags.requestFile, 'utf8')) : {};
    const workForm = ['mark-planner', 'return'].includes(operation) && flags.workId !== undefined;
    const derived = implementation === 'manual' ? {} : workForm ? { ...(() => { try { return deriveTarget(cwd); } catch { return {}; } })() } : deriveTarget(cwd);
    const fields = Object.fromEntries(['coverage', 'round', 'ownerDecision', 'ownerRequest', 'reviewKind', 'entry', 'model', 'thinking', 'provider', 'baseline', 'choice', 'tier', 'escalationApproval', 'agent', 'freshPlanner', 'target', 'role', 'workspace', 'taskSource', 'workId', 'sessionId']
      .filter(key => flags[key]).map(key => [key, flags[key]]));
    if (replace) fields.replace = true;
    if (operation === 'start') fields.argv = args;
    if (work) { fields.work = true; fields.task = flags.taskFile ? await readFile(flags.taskFile, 'utf8') : ''; }
    if (flags.feedbackFile) fields.feedback = await readFile(flags.feedbackFile, 'utf8');
    if (returnText !== undefined) fields.packetText = returnText;
    if (flags.approval || flags.note) fields.approval = { ...(flags.approval ? { ownerWords: flags.approval } : {}), ...(flags.note ? { note: flags.note } : {}) };
    if (implementation === 'paseo-review' && !fields.choice && !request.choice) fields.choice = 'local';
    const result = await sessionHandoff(operation, { ...request, ...derived, ...fields, implementation, packet });
    if (result.status === 'refused' && operation === 'start') {
      const list = result.problems ?? (result.reason === 'launch-confirmation-required'
        ? [{ field: '--approval', code: result.reason, fix: 'State the launch to the owner and pass their yes as --approval "<owner words>".' }]
        : [{ field: result.option ?? '--kind', code: result.reason, fix: result.reason === 'review-identity-missing'
          ? 'Run from the change worktree on its change branch; a change review also needs --baseline <commit>.' : (result.recovery ?? `Resolve ${result.reason} and retry.`) }]);
      if (list) return { ...result, problems: list, correctedCommand: correctedCommand({ operation, work, order, problems: list }), usage: USAGE, attempts: result.attempts ?? [] };
    }
    return result;
  } catch (error) {
    return handoffResult(implementation, 'refused', error.message, packet);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await main();
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  if (result.status === 'refused') process.exitCode = 1;
}
