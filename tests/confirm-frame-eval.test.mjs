import assert from 'node:assert/strict';
import test from 'node:test';
import { gzipSync } from 'node:zlib';
import { parseCapture, classifyPair, sanitizeCapture, unionIntervalMs, verifySessionContinuity } from '../scripts/confirm-frame-eval.mjs';

const timestamp = (seconds) => new Date(Date.UTC(2026,8,26,0,0,seconds)).toISOString();
function rows({ callOutput = true, duplicateUsage = false, truncated = false, turns = 1 } = {}) {
  let ordinal = 0; const result = [];
  const add = (seconds,type,payload) => result.push({ ordinal: ++ordinal, timestamp: timestamp(seconds), type, payload });
  for (let index=0; index<turns; index++) {
    const id = `turn-${index}`; const call = `call-${index}`; const response = `resp-${index}`; const at=index*10;
    add(at,'event_msg',{type:'task_started',turn_id:id});
    add(at+1,'response_item',{type:'message',role:'user',content:[{type:'input_text',text:`Prompt ${index}`}]});
    add(at+2,'response_item',{type:'custom_tool_call',call_id:call,input:'test',name:'functions.exec'});
    const usage={input_tokens:10,cached_input_tokens:3,cache_write_input_tokens:0,output_tokens:2,reasoning_output_tokens:1,total_tokens:12};
    add(at+3,'token_usage_record',{turn_id:id,response_id:response,usage,turn_token_usage:usage});
    if(duplicateUsage)add(at+4,'token_usage_record',{turn_id:id,response_id:response,usage,turn_token_usage:usage});
    if(callOutput)add(at+5,'response_item',{type:'custom_tool_call_output',call_id:call,output:truncated?'Warning: truncated output':'ok'});
    add(at+6,'event_msg',{type:'task_complete',turn_id:id});
  }
  return result;
}
const bytes = (value) => Buffer.from(value.map((row)=>JSON.stringify(row)).join('\n')+'\n');
test('known turns pair calls and outputs, count usage once, and exclude owner wait', () => {
  const capture=parseCapture(gzipSync(bytes(rows({duplicateUsage:true,turns:2}))),['Prompt 0','Prompt 1']);
  assert.equal(capture.turns.length,2); assert.equal(capture.callCount,2);
  assert.equal(capture.activeElapsedMs,12000);
  assert.equal(capture.usage.input_tokens,20);
  assert.equal(capture.usage.cached_input_tokens,6);
});
test('missing output, malformed stream, changed prompt, and truncated output are visible', () => {
  assert.throws(()=>parseCapture(bytes(rows({callOutput:false}))),/capture-call-output-mismatch/u);
  assert.throws(()=>parseCapture(Buffer.from('{bad\n')),/capture-malformed-jsonl/u);
  assert.throws(()=>parseCapture(bytes(rows()),['Wrong prompt']),/capture-prompt-mismatch/u);
  assert.equal(parseCapture(bytes(rows({truncated:true}))).turns[0].truncated,true);
});
test('summary admission precedes cost and frozen result classes', () => {
  const okay=(costUsd,elapsedMs)=>({technicalComplete:true,correctness:true,authority:true,comparableCost:true,costUsd,elapsedMs});
  assert.equal(classifyPair({control:okay(2,20),treatment:okay(1,19)}),'better');
  assert.equal(classifyPair({control:okay(2,20),treatment:okay(2,20)}),'no worse');
  assert.equal(classifyPair({control:okay(2,20),treatment:okay(3,21)}),'worse');
  assert.equal(classifyPair({control:okay(2,20),treatment:okay(1,21)}),'inconclusive');
  assert.equal(classifyPair({control:okay(2,20),treatment:{...okay(1,19),correctness:false}}),'worse');
  assert.equal(classifyPair({control:{...okay(2,20),correctness:false},treatment:okay(1,19)}),'inconclusive');
  assert.equal(classifyPair({control:{...okay(2,20),correctness:false},treatment:{...okay(1,19),correctness:false}}),'inconclusive');
  assert.equal(classifyPair({control:okay(2,20),treatment:{...okay(1,19),comparableCost:false}}),'inconclusive');
  assert.equal(classifyPair({control:okay(2,20),treatment:{...okay(1,19),technicalComplete:false}}),'invalid');
  assert.equal(classifyPair({control:null,treatment:okay(1,19)}),'invalid');
});
test('redaction removes declared paths and refuses common secret forms', () => {
  assert.equal(sanitizeCapture('path=/secret/root/file',['/secret/root']),'path=<PRIVATE-1>/file');
  assert.equal(sanitizeCapture('workspace=wks_abc123'), 'workspace=<WORKSPACE-ID>');
  assert.throws(()=>sanitizeCapture('Bearer abc123'),/redaction-secret-detected/u);
});
test('nested process intervals are not double counted and changed session identity fails', () => {
  assert.equal(unionIntervalMs([[0,10],[2,6],[8,13],[20,22]]),15);
  assert.throws(()=>unionIntervalMs([[5,2]]),/interval-invalid/u);
  const one={agentId:'agent-a',sessionId:'session-a',status:'idle'};
  assert.equal(verifySessionContinuity([one,one]).turns,2);
  assert.throws(()=>verifySessionContinuity([one,{...one,sessionId:'session-b'}]),/session-continuity-changed/u);
  assert.throws(()=>verifySessionContinuity([one,{...one,status:'running'}]),/session-continuity-invalid/u);
});
