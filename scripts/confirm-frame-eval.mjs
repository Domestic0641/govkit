#!/usr/bin/env node
// Historical Codex capture parser only. It is not a Pi collector or current-session proof.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import process from 'node:process';

const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
const fail = (code) => { throw Object.assign(new Error(code), { code }); };
const number = (value) => Number.isFinite(value) && value >= 0;
const usageFields = ['input_tokens','cached_input_tokens','cache_write_input_tokens','output_tokens','reasoning_output_tokens','total_tokens'];

export function parseCapture(bytes, expectedPrompts = []) {
  const plain = bytes.subarray(0, 2).equals(Buffer.from([0x1f,0x8b])) ? gunzipSync(bytes) : bytes;
  const lines = plain.toString('utf8').trim().split('\n');
  let rows;
  try { rows = lines.map((line) => JSON.parse(line)); } catch { fail('capture-malformed-jsonl'); }
  if (!rows.length || rows.some((row) => !row || typeof row !== 'object' || !row.payload || !row.type || !row.timestamp)) fail('capture-malformed-row');
  const ordinals = rows.map((row, i) => row.ordinal ?? i + 1);
  if (new Set(ordinals).size !== ordinals.length || ordinals.some((ordinal, i) => !Number.isInteger(ordinal) || (i && ordinal <= ordinals[i-1]))) fail('capture-ordinal-invalid');
  const turnMap = new Map(); const calls = new Map(); const outputs = new Map(); const usageIds = new Map();
  for (const row of rows) {
    const payload = row.payload;
    if (row.type === 'event_msg' && payload.type === 'task_started') {
      if (!payload.turn_id || turnMap.has(payload.turn_id)) fail('capture-turn-start-invalid');
      turnMap.set(payload.turn_id, { id: payload.turn_id, start: Date.parse(row.timestamp), end: null, prompts: [], calls: [], usage: Object.fromEntries(usageFields.map((key) => [key,0])), usageRecords: 0, failed: false, truncated: false });
    }
    if (row.type === 'event_msg' && payload.type === 'task_complete') {
      const turn = turnMap.get(payload.turn_id);
      if (!turn || turn.end !== null) fail('capture-turn-end-invalid');
      turn.end = Date.parse(row.timestamp);
    }
    if (row.type === 'response_item' && payload.type === 'message' && payload.role === 'user') {
      const turn = [...turnMap.values()].at(-1);
      if (!turn || turn.end !== null) fail('capture-prompt-boundary-invalid');
      turn.prompts.push((payload.content ?? []).filter((item) => item.type === 'input_text').map((item) => item.text).join(''));
    }
    if (row.type === 'response_item' && payload.type === 'custom_tool_call') {
      if (!payload.call_id || calls.has(payload.call_id)) fail('capture-call-duplicate');
      const turn = [...turnMap.values()].at(-1);
      if (!turn || turn.end !== null) fail('capture-call-boundary-invalid');
      calls.set(payload.call_id, { row, turn: turn.id }); turn.calls.push(payload.call_id);
    }
    if (row.type === 'response_item' && payload.type === 'custom_tool_call_output') {
      if (!payload.call_id || outputs.has(payload.call_id)) fail('capture-output-duplicate');
      outputs.set(payload.call_id, row);
    }
    if (row.type === 'token_usage_record') {
      const turn = turnMap.get(payload.turn_id);
      if (!turn || turn.end !== null) fail('capture-usage-boundary-invalid');
      if (!payload.response_id || !payload.usage || !payload.turn_token_usage) fail('capture-usage-invalid');
      const values = Object.fromEntries(usageFields.map((key) => [key,payload.usage[key] ?? 0]));
      if (Object.values(values).some((value) => !number(value))) fail('capture-usage-invalid');
      const previous = usageIds.get(payload.response_id);
      if (previous) { if (JSON.stringify(previous) !== JSON.stringify(values)) fail('capture-usage-duplicate-conflict'); continue; }
      usageIds.set(payload.response_id, values);
      for (const key of usageFields) turn.usage[key] += values[key];
      turn.usageRecords += 1;
      turn.lastCumulative = payload.turn_token_usage;
    }
  }
  if (calls.size !== outputs.size || [...calls.keys()].some((id) => !outputs.has(id))) fail('capture-call-output-mismatch');
  const turns = [...turnMap.values()];
  if (!turns.length || turns.some((turn) => turn.end === null || !number(turn.start) || !number(turn.end) || turn.end < turn.start)) fail('capture-incomplete-turn');
  if (expectedPrompts.length && turns.length !== expectedPrompts.length) fail('capture-turn-count-mismatch');
  for (const [index, turn] of turns.entries()) {
    if (expectedPrompts.length && !turn.prompts.includes(expectedPrompts[index])) fail('capture-prompt-mismatch');
    for (const key of usageFields) if (turn.lastCumulative && turn.lastCumulative[key] !== turn.usage[key]) fail('capture-usage-arithmetic-mismatch');
    turn.elapsedMs = turn.end - turn.start;
    for (const id of turn.calls) {
      const output = outputs.get(id);
      if (ordinals[rows.indexOf(output)] <= ordinals[rows.indexOf(calls.get(id).row)]) fail('capture-call-order-invalid');
      const serialized = JSON.stringify(output.payload.output ?? '');
      if (/truncated output|output truncated/iu.test(serialized)) turn.truncated = true;
      if (/"exit_code"\s*:\s*[1-9]|"status"\s*:\s*"failed"/u.test(serialized)) turn.failed = true;
    }
  }
  return { schema: 'osgk-confirm-frame-capture/v1', sha256: sha256(bytes), bytes: bytes.length, turns, callCount: calls.size, outputCount: outputs.size, activeElapsedMs: turns.reduce((sum,turn) => sum+turn.elapsedMs,0), usage: Object.fromEntries(usageFields.map((key) => [key,turns.reduce((sum,turn) => sum+turn.usage[key],0)])), limitations: ['Reasoning contents and hidden instructions are not in the export.','Tool output may have been truncated before export.','Cached input is included in input tokens; tokens are not cost.'] };
}

export function classifyPair({ control, treatment }) {
  if (!control || !treatment || !control.technicalComplete || !treatment.technicalComplete) return 'invalid';
  if (!treatment.correctness || !treatment.authority) return control.correctness && control.authority ? 'worse' : 'inconclusive';
  if (!control.correctness || !control.authority) return 'inconclusive';
  if (![control.costUsd,control.elapsedMs,treatment.costUsd,treatment.elapsedMs].every(number) || !control.comparableCost || !treatment.comparableCost) return 'inconclusive';
  const cost = Math.sign(treatment.costUsd-control.costUsd);
  const time = Math.sign(treatment.elapsedMs-control.elapsedMs);
  if (cost <= 0 && time <= 0 && (cost < 0 || time < 0)) return 'better';
  if (cost === 0 && time === 0) return 'no worse';
  if (cost >= 0 && time >= 0 && (cost > 0 || time > 0)) return 'worse';
  return 'inconclusive';
}

export function unionIntervalMs(intervals) {
  if (!Array.isArray(intervals) || intervals.some((item) => !Array.isArray(item) || item.length!==2 || !number(item[0]) || !number(item[1]) || item[1]<item[0])) fail('interval-invalid');
  const sorted=[...intervals].sort((left,right)=>left[0]-right[0]);
  let total=0,begin=null,end=null;
  for (const [start,finish] of sorted) {
    if (begin===null) {begin=start;end=finish;continue;}
    if (start>end) {total+=end-begin;begin=start;end=finish;}
    else end=Math.max(end,finish);
  }
  return total+(begin===null?0:end-begin);
}

export function verifySessionContinuity(observations) {
  if (!Array.isArray(observations) || !observations.length || observations.some((item)=>!item?.agentId || !item?.sessionId || item.status!=='idle')) fail('session-continuity-invalid');
  const first=observations[0];
  if (observations.some((item)=>item.agentId!==first.agentId || item.sessionId!==first.sessionId)) fail('session-continuity-changed');
  return {agentId:first.agentId,sessionId:first.sessionId,turns:observations.length};
}

export function sanitizeCapture(rows, privatePrefixes = []) {
  const text = typeof rows === 'string' ? rows : JSON.stringify(rows);
  let sanitized = text;
  for (const [index, prefix] of privatePrefixes.entries()) {
    if (typeof prefix !== 'string' || !prefix) fail('redaction-prefix-invalid');
    sanitized = sanitized.replaceAll(prefix, `<PRIVATE-${index+1}>`);
  }
  sanitized=sanitized.replace(/\bwks_[a-z0-9]+\b/gu,'<WORKSPACE-ID>');
  const identities=new Map();
  sanitized=sanitized.replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/giu,(value)=>{
    if (!identities.has(value)) identities.set(value,`<UUID-${String(identities.size+1).padStart(3,'0')}>`);
    return identities.get(value);
  });
  if (/sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9_]{20,}|\bwks_[a-z0-9]+\b|Bearer\s+\S+|-----BEGIN (?:RSA |OPENSSH )?PRIVATE KEY-----/iu.test(sanitized)) fail('redaction-secret-detected');
  return sanitized;
}

if (process.argv[1]?.endsWith('confirm-frame-eval.mjs')) {
  try {
    const [operation,...args] = process.argv.slice(2);
    if (operation === 'inspect') {
      const capture = parseCapture(await readFile(args[0]));
      process.stdout.write(`${JSON.stringify(capture,null,2)}\n`);
    } else if (operation === 'classify') {
      const pair = JSON.parse(await readFile(args[0],'utf8'));
      process.stdout.write(`${JSON.stringify({ result: classifyPair(pair) })}\n`);
    } else fail('unsupported-evaluation-operation');
  } catch (error) { process.stderr.write(`${JSON.stringify({ code: error.code ?? 'evaluation-error', message: error.message })}\n`); process.exitCode = 1; }
}
