// Pure formatting, flags, verdicts and report assembly for delivery checks. No I/O imports.
import {formatFailureInventory} from './proof-results.mjs';
import {expectedMatches, how, indent, proofsByTask, keysOf, section, reuseSentence, mechanicalCheck, mechanicalCheckDocument, taskVerdicts, stateOfVerdicts, flagFor, fixProofLines} from './deliver-core.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {ceilingOf} from './delivery-choice-core.mjs';
import {assignmentOf, pathIn} from './plan.mjs';
import {findingsOf, idOf} from './finding-core.mjs';
import {parseLedger} from './records-core.mjs';
import {hv, collapse} from './target-core.mjs';
import {budgetLines, setTimeLine} from './test-times.mjs';
import {reviewLines} from './change-report-core.mjs';

const exitOk = (code, exp) => exp == null ? code === 0 : code === exp, outputOk = (text, exp) => exp === null || expectedMatches(text, exp);
export const verdictOf = (r, spec) => r.timedOut ? 'timed out' : exitOk(r.code, spec.exit) && outputOk(r.text, spec.expected) ? 'passed' : 'failed';
const flagText = (task, verdict) => { const out = []; flagFor(task, verdict, out); return out[0] ?? null; };
const specNote = spec => [spec.exit != null ? ` · expected exit ${spec.exit}` : '', spec.expected !== null ? ` · expected \`${spec.expected}\`` : ''].join('');
const failureOut = (x, root) => formatFailureInventory(x.text, {exit: x.code, root, truncated: x.truncated || x.timedOut});

export function runProofNode(task, spec, r, limit, root) {
  const verdict = verdictOf(r, spec), long = verdict === 'passed' && r.seconds > limit;
  const status = long ? `passed · ${r.seconds} s (expected ${limit} s)` : `${how(r, ceilingOf(limit))} · ${r.seconds} s`;
  return {
    text: `- task ${task.n} · \`${spec.command}\` · ${status}${specNote(spec)}\n${indent((verdict === 'passed' ? r.tail : failureOut(r, root)) || '(no output)')}`,
    results: [{task: task.n, kind: 'command', command: spec.command, exit: r.code, expected: spec.expected, expectedExit: spec.exit ?? null, verdict, seconds: r.seconds}],
    flag: flagText(task.n, verdict), ran: long ? {what: `proof \`${spec.command}\` of task ${task.n}`, seconds: r.seconds, expected: limit} : null,
  };
}
export const coveredProofNode = (task, spec, set = null) => ({
  text: `- task ${task.n} · \`${spec.command}\` · passed · covered by ${set ? `\`${set}\`` : "the project's check"}`,
  results: [{task: task.n, kind: 'command', command: spec.command, exit: 0, expected: spec.expected, expectedExit: spec.exit ?? null, verdict: 'passed'}], flag: null, ran: null,
});
export function reusedProofNode(task, prior) {
  const v = prior.verdicts.tasks[task.n], typed = (prior.proofResults ?? []).filter(x => Number(x.task) === task.n);
  return {
    text: proofsByTask(prior.proofs, keysOf(prior.mech)).get(task.n)?.text ?? `- task ${task.n} · ${v}`,
    results: typed.length ? typed.map(x => ({...x, task: task.n})) : [{task: task.n, kind: 'command', command: null, exit: null, expected: null, expectedExit: null, verdict: v}],
    flag: flagText(task.n, v), ran: null,
  };
}
export const observationProofNode = task => ({
  text: `- task ${task.n} · observation: not run by the command · Proof: ${collapse(task.proof)}`,
  results: [{task: task.n, kind: 'observation', command: null, exit: null, expected: null, expectedExit: null, verdict: 'observation'}], flag: flagText(task.n, 'observation'), ran: null,
});

export const passesRun = x => !x.timedOut && x.code === 0;
export const selectedProjectRun = (r, sets = []) => sets.find(x => !x.r.ok)?.r ?? r;
const failBlock = (x, root) => `\n${indent(failureOut(x, root))}`;
const featureLine = (x, feature, root) => `Feature set \`${x.command}\` ${x.r.ok ? 'passed' : `failed (${how(x.r, feature.ceiling)})`} · ${x.r.seconds} s${x.r.ok ? '' : failBlock(x.r, root)}`;
const timesOf = (r, got) => ({total: r.seconds, files: got?.files ?? {}, ...(got?.slowest ? {slowest: got.slowest} : {})});
const mainLine = (cmd, r, check, root) => `\`${cmd}\` ${passesRun(r) ? 'passed' : `failed (${how(r, check.ceiling)})`} · ${r.seconds} s${r.long ? ` (expected ${check.timeout} s)` : ''}${passesRun(r) ? '' : failBlock(r, root)}`;
const passLines = (picked, sets, check, times, root, load = null, prior = {}) => [
  setTimeLine({set: 'everyday', took: times.total, budget: check.timeout, last: prior?.everyday ?? null}),
  ...budgetLines({label: 'the everyday run', total: times.total, budget: check.timeout, times, load}),
  ...(picked ? [`Feature sets: ${picked.why}`] : []),
  ...sets.flatMap(x => {
    const label = x.set ?? x.command;
    return [
      featureLine(x, check.feature, root),
      ...(x.r.ok ? [setTimeLine({set: label, took: x.r.seconds, budget: check.feature.timeout, last: prior?.[label] ?? null}), ...budgetLines({label: `feature set ${label}`, total: x.r.seconds, budget: check.feature.timeout, times: x.got ?? null, load})] : []),
    ];
  }),
];
function formatRanProject({check, r, got, sets, picked, load = null, prior = {}, diagnostics, root}) {
  const ran1 = selectedProjectRun(r, sets), state = passesRun(ran1) ? 'passed' : ran1.timedOut ? 'timed out' : 'failed', times = timesOf(r, got);
  const under = [...(passesRun(r) ? passLines(picked, sets, check, times, root, load, prior) : []), ...reviewLines([r.text, ...sets.map(x => x.r.text)], {logPath: diagnostics?.path})];
  return {proj: mainLine(check.command.join(' '), r, check, root) + under.map(l => `\n    ${l}`).join(''), state, times, diagnostics, flag: flagText('project', state)};
}
export function projectResult({project, check, bad, projectPrior, runData}) {
  if (bad) return {proj: `not run: ${bad}`, state: 'not run', times: null, diagnostics: null, flag: 'project check not run: govkit.yaml is malformed'};
  if (projectPrior) { const state = projectPrior.verdicts.project; return {proj: String(projectPrior.project ?? '').replace(/^- Project check: /, ''), state, times: projectPrior.times ?? null, diagnostics: projectPrior.diagnostics ?? null, flag: flagText('project', state)}; }
  if (project && !check) return {proj: 'none declared', state: 'none declared', times: null, diagnostics: null, flag: null};
  return project ? formatRanProject({check, ...runData}) : {proj: 'not run (--no-project-check)', state: 'not run', times: null, diagnostics: null, flag: null};
}

const differsLine = e => `task ${hv(e, 'task')} (entry ${e.number}): ${collapse(section(e, 'Differs from the task')) || 'not said'}`;
const entryFindings = e => findingsOf(parseLedger, e.raw, e.number).filter(f => f.status === 'open' || f.status === 'note').map(f => `${idOf(f)} ${f.line.replace(/^- /, '')}`);
export function diffFromPlan({all, chosen, changed, entries}) {
  const named = all.flatMap(t => t.fresh ? assignmentOf(t, {actions: t.actions}).write : t.steps.map(s => s.file).filter(Boolean));
  const latest = chosen.map(t => entries.findLast(e => Number(hv(e, 'task')) === t.n)).filter(Boolean);
  const diffEs = latest.filter(e => !/^no\.?$/i.test(section(e, 'Differs from the task')));
  return {unplanned: changed.filter(f => !pathIn(f, named)), untouched: [...new Set(chosen.flatMap(t => t.steps.map(s => s.file).filter(f => f && !changed.includes(f))))], differs: diffEs.map(differsLine), differsFlags: diffEs.map(e => `differs from the task, task ${hv(e, 'task')}`), found: latest.flatMap(entryFindings)};
}
const orderFlags = ({proofNodes = [], unplanned = [], differsFlags = [], projectFlag = null, deferredNodes = []} = {}) =>
  [...new Set([...proofNodes.map(n => n.flag), unplanned.length ? `unplanned file (${unplanned.length})` : null, ...differsFlags, projectFlag, ...deferredNodes.map(n => n.flag)].filter(Boolean))];
export function fixOutcome({name, fixSpec, fixPrior, tried = []}) {
  if (fixPrior || !fixSpec.proofs.length) return {fixLines: fixPrior ? fixPrior.fixLines : []};
  const bad = tried.filter(x => !x.ok), body = bad.map(x => x.text).join('\n\n');
  return bad.length ? {fullText: `failed: ${name}\n${body}`, error: refuse('fix-unproven', 'retry-safe', body, NOTHING_WRITTEN)} : {fixLines: fixProofLines(fixSpec.proofs, tried)};
}
const isReusedTask = c => c.kind === 'reuse' || (c.kind === 'commands' && c.commands.some(x => x.action === 'covered'));
export const reuseAttribution = ({chosen, choices, projectPrior, head}) => {
  const reusedTasks = chosen.filter(t => isReusedTask(choices.get(t.n))).map(t => t.n), from = chosen.map(t => choices.get(t.n)).find(c => c.kind === 'reuse')?.prior ?? projectPrior;
  return {reusedTasks, from, reused: !!from, ranAt: from ? from.ranAt ?? from.head : head, runId: from?.runId ?? null};
};
const reuseLine = ({reused, ranAt, reusedTasks, projectPrior}) => !reused ? null : reuseSentence({since: ranAt, notRun: [reusedTasks.length && `the proofs of ${reusedTasks.length === 1 ? 'task' : 'tasks'} ${reusedTasks.join(', ')}`, projectPrior && "the project's check"].filter(Boolean).join(' and ')});

export function assembleReport({name, tasks, chosen, base, head, code, onto, project, inputs, keys, fixLines, report, codeSize, proofNodes, diff, projRes, reuse, projectPrior}) {
  const proofs = proofNodes.map(n => n.text), proofResults = proofNodes.flatMap(n => n.results), verdicts = {project: projRes.state, tasks: taskVerdicts(proofResults)};
  const before = proofNodes.filter(n => !n.afterProject), after = proofNodes.filter(n => n.afterProject), ran = [...before, ...after].map(n => n.ran).filter(Boolean);
  const flags = orderFlags({proofNodes: before, unplanned: diff.unplanned, differsFlags: diff.differsFlags, projectFlag: projRes.flag, deferredNodes: after});
  const reuseText = reuseLine({...reuse, projectPrior}), proofsText = proofs.length ? proofs.join('\n') : 'no task checked';
  const mech = mechanicalCheck({report, codeSize, reuse: reuseText, unplanned: diff.unplanned, untouched: diff.untouched, differs: diff.differs, found: diff.found, fixLines, project: projRes.proj, ran, keys, inputs, chosen, verdicts, state: projRes.state, code, onto, flags});
  return {proofs: proofsText, proofResults, verdicts, state: stateOfVerdicts(verdicts, project), ran, flags, mech, text: mechanicalCheckDocument({name, tasks, chosen, base, head, reuse: reuseText, proofs: proofsText, mech})};
}
