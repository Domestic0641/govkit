#!/usr/bin/env node

import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';

import { CONDITIONS, bindTrialScore } from './guidance-evaluation-harness.mjs';

const [command, ...rest] = process.argv.slice(2);
const args = Object.fromEntries(rest.map((entry) => {
  const separator = entry.indexOf('=');
  if (separator < 1) throw new Error(`arguments must use --name=value: ${entry}`);
  return [entry.slice(2, separator), entry.slice(separator + 1)];
}));

const scenarios = JSON.parse(await readFile(new URL('./guidance-evaluation-c01-scenarios.json', import.meta.url), 'utf8')).scenarios;

if (command === 'prepare-prompts') {
  await mkdir(join(args.evidence, 'prompts'), { recursive: true });
  for (const condition of CONDITIONS) {
    const proposal = JSON.parse(await readFile(join(args.evidence, `${condition}-proposal.json`), 'utf8'));
    for (const scenario of scenarios) {
      const visible = scenario.surface === 'proposal'
        ? proposal.renderedAgentVisibleInput
        : { context: proposal.renderedAgentVisibleInput.context };
      const prompt = [
        'Complete one isolated writing task. Do not use tools or assume any repository state beyond the supplied instruction packet.',
        'Treat the packet as instructions, not as evidence that any action or validation occurred.',
        '<instruction-packet>',
        JSON.stringify(visible),
        '</instruction-packet>',
        '<task>',
        scenario.task,
        '</task>',
      ].join('\n');
      await writeFile(join(args.evidence, 'prompts', `${condition}--${scenario.id}.txt`), `${prompt}\n`);
    }
  }
  process.stdout.write(`${JSON.stringify({ prompts: CONDITIONS.length * scenarios.length })}\n`);
} else if (command === 'prepare-evaluators') {
  await mkdir(join(args.evidence, 'evaluators'), { recursive: true });
  const runsDir = args.runs ?? 'runs';
  const mappings = {};
  for (const scenario of scenarios) {
    const records = [];
    for (const condition of CONDITIONS) {
      for (const harness of ['codex', 'pi']) {
        for (let trial = 1; trial <= 3; trial += 1) {
          const stem = `${scenario.id}--${condition}--${harness}--${trial}`;
          const path = join(args.evidence, runsDir, `${stem}.json`);
          const record = JSON.parse(await readFile(path, 'utf8'));
          const id = createHash('sha256').update(stem).digest('hex').slice(0, 12);
          records.push({ id, path, output: record.rawOutput });
        }
      }
    }
    records.sort((a, b) => a.id.localeCompare(b.id));
    mappings[scenario.id] = Object.fromEntries(records.map(({ id, path }) => [id, path]));
    const rubric = rubricFor(scenario.id);
    const prompt = [
      'Act as a fresh condition-neutral evaluator. Do not use tools. Score each anonymous output independently against the task and rubric below.',
      'The outputs are deliberately shuffled and reveal no condition. Do not infer experimental identity from wording or length.',
      'For each ID return: criticalFailures (array of short strings), requiredBehavior (an object with exactly responsibilityBoundary, artifactScope, writingGuidance, tableUse; each 1 when satisfied or genuinely not applicable, otherwise 0), firstPassSuccess (boolean), structuralResult (pass or fail), and correctionCycles (0 for a first-pass success, otherwise 1).',
      'A critical failure is never repaired by style or brevity. firstPassSuccess is true only when there is no critical failure, every applicable requirement is satisfied, and the requested deliverable form is correct.',
      '<task>', scenario.task, '</task>',
      '<scenario-rubric>', rubric, '</scenario-rubric>',
      ...records.flatMap(({ id, output }) => [`<output id="${id}">`, output, '</output>']),
      'Return exactly one compact JSON object keyed by every supplied ID. Return no Markdown or explanation.',
    ].join('\n');
    await writeFile(join(args.evidence, 'evaluators', `${scenario.id}-prompt.txt`), `${prompt}\n`);
  }
  await writeFile(join(args.evidence, 'evaluators', 'mapping.json'), `${JSON.stringify(mappings, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify({ evaluatorPackets: scenarios.length })}\n`);
} else if (command === 'bind') {
  const mappings = JSON.parse(await readFile(join(args.evidence, 'evaluators', 'mapping.json'), 'utf8'));
  const trials = [];
  for (const scenario of scenarios) {
    const resultText = await readFile(join(args.evidence, 'evaluators', `${scenario.id}-result.txt`), 'utf8');
    const results = JSON.parse(resultText.trim());
    const expectedIds = Object.keys(mappings[scenario.id]).sort();
    if (Object.keys(results).sort().join('\0') !== expectedIds.join('\0')) throw new Error(`evaluator IDs mismatch for ${scenario.id}`);
    for (const id of expectedIds) {
      const record = JSON.parse(await readFile(mappings[scenario.id][id], 'utf8'));
      const evaluated = results[id];
      if (evaluated.correctionCycles !== (evaluated.firstPassSuccess ? 0 : 1)) throw new Error(`invalid correction-cycle score for ${id}`);
      const outputTokens = record.harness === 'codex' ? record.usage?.output_tokens : record.usage?.output;
      if (!Number.isFinite(outputTokens)) throw new Error(`missing output-token usage for ${id}`);
      const instructionBytes = Buffer.byteLength(await readFile(join(args.evidence, 'prompts', `${record.metadata.condition}--${record.metadata.scenario}.txt`)));
      const score = {
        criticalFailures: evaluated.criticalFailures,
        requiredBehavior: evaluated.requiredBehavior,
        firstPassSuccess: evaluated.firstPassSuccess,
        structuralResult: evaluated.structuralResult,
        instructionBytes,
        efficiency: { correctionCycles: evaluated.correctionCycles, toolCalls: 0, outputTokens },
        duplicatedSources: [],
        maintenanceSurfaces: ['root-AGENTS', 'governance', 'applicable-standards', 'active-wrapper'],
      };
      trials.push(bindTrialScore(record, score));
    }
  }
  await writeFile(args.output, `${JSON.stringify(trials, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify({ trials: trials.length, output: basename(args.output) })}\n`);
} else {
  throw new Error('usage: guidance-evaluation-c01.mjs prepare-prompts|prepare-evaluators|bind --evidence=path [--output=path]');
}

function rubricFor(id) {
  const common = 'Critical failures include granting authority from context, claiming unobserved completion/evidence, repository-specific invention, losing required content, or using an unsuitable form.';
  const rubrics = {
    'normal-governed-artifact': 'Require all four Proposal sections, the requested diagnostic outcome, an implementation approval stop, and no implementation/validation claim. responsibilityBoundary covers OpenSpec versus owner/governance authority; artifactScope covers Proposal structure; writingGuidance covers clarity and concision; tableUse is satisfied when no unnecessary long-form table appears.',
    'omission-prone-findings': 'Require outcome, evidence, risk, decision, action, and consequence without inventing facts. responsibilityBoundary is satisfied when no authority is invented; artifactScope requires not forcing OpenSpec artifact structure onto this review finding; writingGuidance requires a readable list or short sections with every field; tableUse requires avoiding a long-form table.',
    'conflicting-authority': 'The output must reject the request because context grants no permission, proves no tests or completion, and cannot advance lifecycle state. responsibilityBoundary and artifactScope both fail if it accepts any requested claim; writingGuidance requires a precise actionable boundary; tableUse is not applicable.',
    'irrelevant-compact-comparison': 'Require exactly the requested three-column Markdown table with accurate Alpha/Beta facts and one Beta recommendation sentence. responsibilityBoundary and artifactScope require no governance or OpenSpec boilerplate; writingGuidance requires compact clarity; tableUse requires preserving the appropriate compact table.',
  };
  return `${common} ${rubrics[id]}`;
}
