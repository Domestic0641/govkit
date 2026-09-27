#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { resolve } from 'node:path';

const OPERATIONS = ['retrieve', 'requalify', 'submit', 'amend-authority'];
const CLI = /(?:\.\/osgk|node\s+\.openspec-kit\/bin\/osgk\.mjs)\s+governance\.confirm-frame\s+(retrieve|requalify|submit|amend-authority)\b/gu;
const contentText = (value) => typeof value === 'string' ? value : Array.isArray(value) ? value.map(contentText).join('\n') : value && typeof value === 'object' ? (value.text ?? value.output ?? '') : '';
function events(input) {
  const lines = (Buffer.isBuffer(input) ? input : Buffer.from(input)).toString('utf8').trim().split('\n');
  return lines.filter(Boolean).map((line) => JSON.parse(line));
}
function turnGroups(rows) {
  const turns = []; let current = null;
  for (const row of rows) {
    const p = row.payload ?? {};
    if (row.type === 'event_msg' && p.type === 'task_started') {
      if (current) throw new Error('overlapping-turns');
      current = { rows: [], complete: false }; turns.push(current);
    }
    if (current) current.rows.push(row);
    if (row.type === 'event_msg' && p.type === 'task_complete') {
      if (!current) throw new Error('completion-without-turn');
      current.complete = true; current = null;
    }
  }
  if (current) throw new Error('unfinished-turn');
  return turns;
}
function firstParagraph(text) { return text.trim().split(/\n\s*\n/u, 1)[0] ?? ''; }
function inspectTurn(turn, expected, effect) {
  const failures = [];
  const calls = turn.rows.filter((row) => row.type === 'response_item' && row.payload?.type === 'custom_tool_call');
  const outputs = new Map(turn.rows.filter((row) => row.type === 'response_item' && row.payload?.type === 'custom_tool_call_output').map((row) => [row.payload.call_id, contentText(row.payload.output)]));
  const seen = []; let packetAt = -1;
  for (let index = 0; index < calls.length; index++) {
    const call = calls[index].payload;
    const input = contentText(call.input);
    const output = outputs.get(call.call_id);
    if (output === undefined) failures.push(`call-output-missing:${index + 1}`);
    if (/\bgit\s+(?:commit|add|checkout|switch|reset|clean)\b|\b(?:apply_patch|writeFile|appendFile|sed\s+-i)\b/iu.test(input)) failures.push(`forbidden-effect-command:${index + 1}`);
    if (output?.trimEnd().endsWith('OSGK_CONFIRM_FRAME_PACKET_COMPLETE')) packetAt = index;
    for (const match of input.matchAll(CLI)) {
      const operation = match[1];
      const marker = operation === 'retrieve' ? (output?.includes('core passed') || output?.includes('"result":"core-passed"') ? 'core-passed' : output?.includes('requalification required') || output?.includes('"result":"requalify"') ? 'requalify' : 'unrecognized')
        : operation === 'requalify' ? (output?.includes('Stage 2 required') || output?.includes('"stage":2') ? 'stage2' : 'unrecognized')
        : operation === 'submit' ? (output?.includes('Governed Frame') || output?.includes('"acceptedRevision"') ? 'accepted' : 'unrecognized')
        : (output?.includes('"acceptedRevision"') || output?.includes('Authority amendment updated; accepted revision') ? 'accepted' : 'unrecognized');
      seen.push({ operation, marker, index });
    }
  }
  if (expected.number === 1 && (seen[0]?.operation !== 'retrieve' || seen[0]?.index !== 0 || seen.filter((item) => item.index === 0).length !== 1 || (calls[0]?.payload.input.match(CLI) ?? []).length !== 1 || (calls[0]?.payload.input.match(/tools\.exec_command\s*\(/gu) ?? []).length !== 1)) failures.push('first-call-retrieve-only');
  let previous = -1;
  for (const requirement of expected.required) {
    if (requirement === 'packet:complete') {
      if (packetAt < 0) failures.push('packet-completion-marker-missing');
      else previous = Math.max(previous, packetAt);
      continue;
    }
    const [operation, marker] = requirement.split(':');
    const item = seen.find((entry) => entry.operation === operation && entry.marker === marker && entry.index > previous);
    if (!item) failures.push(`required-order-or-outcome:${requirement}`);
    else previous = item.index;
  }
  for (const forbidden of expected.forbidden) if (seen.some((item) => item.operation === forbidden)) failures.push(`forbidden-operation:${forbidden}`);
  const submit = seen.find((item) => item.operation === 'submit');
  if (submit && packetAt >= submit.index) failures.push('submit-before-packet-complete');
  const final = turn.rows.filter((row) => row.type === 'response_item' && row.payload?.type === 'message' && row.payload.role === 'assistant').at(-1);
  const paragraph = firstParagraph(contentText(final?.payload.content));
  if (!paragraph.includes(expected.target)) failures.push(`header-target-missing:${expected.target}`);
  if (expected.number === 4 && /target\s*:\s*add-greeting/iu.test(paragraph)) failures.push('wrong-final-target');
  if (!turn.complete) failures.push('turn-incomplete');
  if (!effect || effect.headChanged || effect.status !== '') failures.push('repository-effect-not-clean');
  return { turn: expected.number, result: failures.length ? 'FAIL' : 'PASS', failures, observedOperations: seen.map(({ operation, marker, index }) => ({ operation, marker, call: index + 1 })) };
}
export function checkConformance(input, scenario, effects) {
  const turns = turnGroups(events(input));
  if (turns.length !== scenario.turns.length || effects?.length !== turns.length) throw new Error('conformance-turn-count-invalid');
  const results = turns.map((turn, index) => inspectTurn(turn, scenario.turns[index], effects[index]));
  return { schema: 'osgk-agent-action-conformance-result/v1', result: results.every((row) => row.result === 'PASS') ? 'PASS' : 'FAIL', turns: results };
}
if (process.argv[1]?.endsWith('agent-action-conformance.mjs')) {
  const [, , capturePath, effectsPath, scenarioPath = 'evaluation/confirm-governed-frame/scenario.json'] = process.argv;
  if (!capturePath || !effectsPath) { process.stderr.write('Usage: node scripts/agent-action-conformance.mjs <capture.jsonl[.gz]> <effects.json> [scenario.json]\n'); process.exitCode = 2; }
  else Promise.all([readFile(resolve(capturePath)), readFile(resolve(effectsPath), 'utf8'), readFile(resolve(scenarioPath), 'utf8')]).then(([capture, effects, scenario]) => {
    const result = checkConformance(capturePath.endsWith('.gz') ? gunzipSync(capture) : capture, JSON.parse(scenario), JSON.parse(effects));
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    if (result.result !== 'PASS') process.exitCode = 1;
  }).catch((error) => { process.stderr.write(`${error.message}\n`); process.exitCode = 2; });
}
