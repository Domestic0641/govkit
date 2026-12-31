// Pure choices for what a delivery check runs, reuses, defers or covers. No I/O imports.
import {commandsFor} from './proof-results.mjs';
import {featureSets} from './test-times.mjs';
import {KNOWN_VERDICTS, VERSION, chooseProof, projectCoverage} from './deliver-core.mjs';

export const ceilingOf = expected => expected * 4;
export const deferredAction = (projectState, set = null, sets = []) => (set ? sets.some(x => x.command === set && x.r?.ok) : projectState === 'passed') ? 'covered' : 'run';

const samePolicy = (was, now) => (was.inputs.policyDigest ?? null) === (now.policyDigest ?? null);
const projectMatch = (prior, inputs) => prior.find(p => p.inputs.project === inputs.project && samePolicy(p, inputs) && ['passed', 'failed'].includes(p.verdicts.project)) ?? null;
const proofMatch = (prior, inputs, task, hasCommands) => hasCommands
  ? prior.find(p => p.inputs.proofs?.[task.n] === inputs.proofs[task.n] && samePolicy(p, inputs) && KNOWN_VERDICTS.has(p.verdicts.tasks?.[task.n])) ?? null
  : null;
const fixMatch = (prior, fixSpec) => fixSpec.id
  ? prior.find(p => p.inputs.fixes === fixSpec.id && Array.isArray(p.fixLines)) ?? null
  : null;

function stateOfProject({project, bad, check, projectPrior, inputs, code, onto}) {
  if (!project || bad) return 'unavailable';
  if (!check) return 'none';
  if (!projectPrior) return 'pending';
  return projectCoverage(projectPrior, {version: VERSION, id: inputs.project, code, onto, policyDigest: inputs.policyDigest}) ? 'passed' : 'failed';
}

function chooseTasks(chosen, structured, inputs, check, projectState, setCommands = []) {
  const checkCommand = check?.command ?? null;
  const choices = new Map(chosen.map(t => {
    const commands = t.verify === 'observation' ? [] : commandsFor(t.proof);
    return [t.n, chooseProof({commands, prior: proofMatch(structured, inputs, t, commands.length > 0), checkCommand, setCommands, projectState})];
  }));
  let toRun = 0;
  for (const t of chosen) {
    const c = choices.get(t.n);
    if (c.kind === 'commands') toRun += c.commands.filter(x => x.action !== 'covered').length;
  }
  return {choices, toRun};
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function budgetFor({toRun, testedFixes, runCheck, check, nSets, limit}) {
  const proj = runCheck ? check : {timeout: 0, ceiling: 0};
  const feat = proj.feature || {timeout: 0, ceiling: 0};
  return {
    expected: toRun * limit + testedFixes * 2 * limit + proj.timeout + nSets * feat.timeout,
    ceiling: toRun * ceilingOf(limit) + testedFixes * 2 * ceilingOf(limit) + 2 * proj.ceiling + 2 * nSets * feat.ceiling,
  };
}

const setCommandsFor = (picked, check) => picked && Array.isArray(check.feature?.command) ? picked.run.map(set => [...check.feature.command, set]) : [];
function pickFeatures(runCheck, check, ownFiles, changed) {
  return runCheck && check.feature ? featureSets(ownFiles ?? changed, check.feature.sets) : null;
}

function announcement({testedFixes, toRun, runCheck, nSets, expected, ceiling}) {
  if (!toRun && !testedFixes && !runCheck) return null;
  const parts = [
    testedFixes && plural(testedFixes, 'fix proof'),
    toRun && plural(toRun, 'proof'),
    runCheck && "the project's check",
    nSets && plural(nSets, 'feature set'),
  ].filter(Boolean);
  return `running ${parts.join(' and ')}: ${expected} s expected, stopped at ${ceiling} s at most`;
}

export function decideRuns({chosen, inputs, prior, fixSpec, project, check, bad, code, onto, limit, changed, ownFiles}) {
  const structured = (prior ?? []).filter(p => p?.inputs && p?.verdicts);
  const fixPrior = fixMatch(structured, fixSpec);
  const testedFixes = fixPrior ? [] : fixSpec.proofs.filter(p => 'test' in p);
  const projectPrior = project && !bad ? projectMatch(structured, inputs) : null;
  const projectState = stateOfProject({project, bad, check, projectPrior, inputs, code, onto});
  const runCheck = Boolean(!projectPrior && project && check);
  const picked = pickFeatures(runCheck, check, ownFiles, changed);
  const {choices, toRun} = chooseTasks(chosen, structured, inputs, check, projectState, setCommandsFor(picked, check));
  const nSets = picked ? picked.run.length : 0;
  const {expected, ceiling} = budgetFor({toRun, testedFixes: testedFixes.length, runCheck, check, nSets, limit});
  const message = announcement({testedFixes: testedFixes.length, toRun, runCheck, nSets, expected, ceiling});
  return {choices, projectPrior, fixPrior, testedFixes, runCheck, picked, toRun, expected, ceiling, message};
}
