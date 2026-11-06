#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { sessionHandoff, handoffResult } from '../lib/session-handoff/index.mjs';
import { coverageRefusal } from '../lib/session-handoff/review.mjs';

const USAGE = 'Usage: session-handoff.mjs profile (--entry <e> | --kind plan|change)'
  + ' | start --kind plan|change --coverage new|effectively-new (a bounded round is reviewed in the presiding session and is not dispatched) --round <n> [--owner-decision <ref> | --owner-request <words>] [--model <m> --thinking <t>] [--baseline <sha>] [--feedback-file <f>] [--choice local|external]'
  + ' | start --entry <osgk-skill> [--model <m> --thinking <t>] --approval-source <s> --owner-words <w> --handoff <h> [--feedback-file <f>]'
  + ' | start --entry osgk-change-initiate --target <name> [--model <m> --thinking <t>] --approval-source <s> --owner-words <w> --handoff <h> (from any checkout; launches in the change worktree, or the default workspace when none exists)'
  + ' | start --entry osgk-improvement-capture|osgk-roadmap-develop --target <name> [--model <m> --thinking <t>] --approval-source <s> --owner-words <w> --handoff <h>'
  + ' | start --work --task-file <f> --model <m> --thinking <t> --approval-source <s> --owner-words <w> --handoff <h>'
  + ' | close-source --agent <id>'
  + ' | mark-planner'
  + ' | <operation> --implementation manual --packet-file <f>; start also accepts --tier <tier> --escalation-approval <words>'
  + '. start blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s.';
const FLAGS = { '--coverage': 'coverage', '--round': 'round', '--owner-decision': 'ownerDecision', '--owner-request': 'ownerRequest', '--implementation': 'implementation', '--packet-file': 'packetFile', '--request-file': 'requestFile',
  '--kind': 'reviewKind', '--entry': 'entry', '--model': 'model', '--thinking': 'thinking', '--provider': 'provider',
  '--baseline': 'baseline', '--feedback-file': 'feedbackFile', '--choice': 'choice', '--approval-source': 'approvalSource',
  '--owner-words': 'ownerWords', '--handoff': 'handoff', '--task-file': 'taskFile', '--tier': 'tier', '--agent': 'agent', '--escalation-approval': 'escalationApproval',
  '--fresh-planner': 'freshPlanner', '--target': 'target' };

/** Repository, branch, change and checkpoint come from the current worktree, never from the caller. */
export function deriveTarget(cwd = process.cwd()) {
  const git = (...args) => execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8' }).trim();
  const branch = git('branch', '--show-current');
  return { repository: git('rev-parse', '--show-toplevel'), branch, change: branch.startsWith('change/') ? branch.slice(7) : null,
    checkpoint: git('rev-parse', 'HEAD') };
}

export async function main(args = process.argv.slice(2), cwd = process.cwd()) {
  const [operation, ...rest] = args;
  const flags = {};
  let packet = '';
  const labelOf = (flagImplementation, kind, entry, work) => flagImplementation ?? (kind ? 'paseo-review' : entry || work || ['close-source', 'mark-planner'].includes(operation) ? 'paseo' : 'manual');
  let implementation = 'manual';
  try {
    const work = rest.includes('--work');
    if (work) rest.splice(rest.indexOf('--work'), 1);
    // Parse leniently: keep the first problem so the coverage refusal can still come first.
    let problem = null;
    for (let i = 0; i < rest.length; i += 2) {
      const key = FLAGS[rest[i]];
      if (!key) { problem ??= ['unknown-option', rest[i]]; if (Object.hasOwn(FLAGS, rest[i + 1])) i -= 1; continue; }
      if (!rest[i + 1] || Object.hasOwn(FLAGS, rest[i + 1])) { problem ??= ['option-missing-value', rest[i]]; i -= 1; continue; }
      if (Object.hasOwn(flags, key)) { problem ??= ['duplicate-option', rest[i]]; continue; }
      flags[key] = rest[i + 1];
    }
    implementation = labelOf(flags.implementation, flags.reviewKind, flags.entry, work);
    if (operation === 'start' && implementation === 'paseo-review') {
      const refusal = coverageRefusal({ ...(flags.requestFile ? JSON.parse(await readFile(flags.requestFile, 'utf8')) : {}), ...flags });
      if (refusal) return refusal;
    }
    if (problem) {
      return handoffResult(implementation, 'refused', problem[0], packet, { option: problem[1], usage: USAGE,
        recovery: `Fix or remove ${problem[1]}; supported options are in usage. Do not change --coverage or any recorded review value to get past this.` });
    }
    if (operation === 'profile') {
      return await sessionHandoff('profile', { ...deriveTarget(cwd), entry: flags.entry, reviewKind: flags.reviewKind });
    }
    // Paseo packets are composed from fields; only manual takes a free packet.
    if (implementation === 'manual' && !flags.packetFile) throw new Error('packet-file-required');
    if (flags.packetFile) packet = await readFile(flags.packetFile, 'utf8');
    const request = flags.requestFile ? JSON.parse(await readFile(flags.requestFile, 'utf8')) : {};
    const derived = implementation === 'manual' ? {} : deriveTarget(cwd);
    const fields = Object.fromEntries(['coverage', 'round', 'ownerDecision', 'ownerRequest', 'reviewKind', 'entry', 'model', 'thinking', 'provider', 'baseline', 'choice', 'tier', 'escalationApproval', 'agent', 'freshPlanner', 'target']
      .filter(key => flags[key]).map(key => [key, flags[key]]));
    if (work) { fields.work = true; fields.task = flags.taskFile ? await readFile(flags.taskFile, 'utf8') : ''; }
    if (flags.feedbackFile) fields.feedback = await readFile(flags.feedbackFile, 'utf8');
    if (flags.approvalSource || flags.ownerWords || flags.handoff) {
      fields.approval = { source: flags.approvalSource, ownerWords: flags.ownerWords, handoff: flags.handoff };
    }
    if (implementation === 'paseo-review' && !fields.choice && !request.choice) fields.choice = 'local';
    return await sessionHandoff(operation, { ...request, ...derived, ...fields, implementation, packet });
  } catch (error) {
    return handoffResult(implementation, 'refused', error.message, packet);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await main();
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  if (result.status === 'refused') process.exitCode = 1;
}
