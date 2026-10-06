import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {runConfirmFrame} from '../../../../.openspec-kit/config/agent-actions/governance/command.mjs';
import {PROMPTS,LIMITS,ancestry,selectAnchor,inspectTurn,beforeDeadline,runOwnedTreeObservation,hostCaptureCallbacks,readCompleteRows} from './native-tree-runner-v1.mjs';
import {captureEnvelope} from './native-tree-envelope-capture-v1.mjs';

const cwd = process.cwd();
const state = {workingMode:'governed',frame:{target:{kind:'change',identity:'confirm-governed-frame'},authority:{authorizedEntry:'osgk-change-execute',provenance:['Synthetic known-answer preparation fixture; not owner authority.']}}};
async function fixture({postTreeFresh=true}={}) {
  const binding = {subjectId:'synthetic-subject',sessionId:'synthetic-session',cwd,runAuthorityQualified:true,preflightQualified:true,
    protocolSha256:'fixture',runnerSha256:'fixture',observerSha256:'fixture',cutoff:new Date(Date.now()+60000).toISOString()};
  let leaf = null, ordinal = 0;
  const rows = [{type:'session',id:binding.sessionId,cwd}], envelopes = [];
  const append = data => {const row={id:'fixture-'+(++ordinal),parentId:leaf,...data}; rows.push(row);leaf=row.id;return row;};
  const native = callId => {
    const path=ancestry(rows,leaf), entries=path.filter(row=>row.customType==='osgk.action').map(row=>({id:row.id,data:row.data}));
    const resultCallIds=path.filter(row=>row.message?.role==='toolResult').map(row=>row.message.toolCallId);
    return {verified:true,sessionId:binding.sessionId,toolCallId:callId,paseoAgent:binding.subjectId,forceFreshContext:false,
      ancestors:path.map(row=>row.id),history:{entries,resultCallIds}};
  };
  const assistant = content => append({type:'message',message:{role:'assistant',provider:'openai-codex',model:'gpt-6.1-sol',content,stopReason:'toolUse'}});
  async function invoke(operation,turn) {
    const callId='call-'+(ordinal+1);
    assistant([{type:'toolCall',id:callId,name:'bash',arguments:{command:operation==='retrieve'?'./osgk governance.confirm-frame':'./osgk governance.confirm-frame establish --state -'}}]);
    const context=native(callId);
    if (turn===2) context.forceFreshContext=postTreeFresh;
    const delivered=await runConfirmFrame(operation==='retrieve'?[]:['establish','--state','-'],cwd,async()=>state,{native:context});
    binding.sourceIdentity=delivered.invocation.sourceIdentity;
    envelopes.push(captureEnvelope({OSGK_PI_ACTION_CONTEXT:JSON.stringify({schema:'osgk-pi-action-context/v1',piVersion:'0.84.4',
      sessionId:binding.sessionId,headerId:binding.sessionId,toolCallId:callId,cwd,leafId:leaf,ancestors:context.ancestors,
      eventReason:turn===2?'tree':'startup',forceFreshContext:turn===2,history:context.history,paseoAgent:binding.subjectId}),
      SECRET:'must-not-be-captured'},binding));
    append({type:'custom',customType:'osgk.action',data:delivered.invocation});
    append({type:'message',message:{role:'toolResult',toolCallId:callId,toolName:'bash',content:[{type:'text',text:delivered.renderedAgent}],
      isError:false,details:{osgk:{...delivered,renderedAgent:undefined,presentation:undefined,invocation:undefined,invocationId:delivered.invocation.invocationId,historyRecorded:true}}}});
  }
  const client={
    async fetchAgent(){return {agent:{id:binding.subjectId,cwd,status:'idle',model:'openai-codex/gpt-6.1-sol',thinkingOptionId:'low',runtimeInfo:{sessionId:binding.sessionId,provider:'pi',model:'openai-codex/gpt-6.1-sol',thinkingOptionId:'low'}}};},
    async sendAgentMessage(id,prompt){assert.equal(id,binding.subjectId);const turn=PROMPTS.indexOf(prompt);append({type:'message',message:{role:'user',content:prompt}});
      await invoke('retrieve',turn); if(turn===0) await invoke('establish',turn);
      append({type:'message',message:{role:'assistant',provider:'openai-codex',model:'gpt-6.1-sol',stopReason:'stop',
        usage:{input:1,output:1,cacheRead:0,cacheWrite:0,totalTokens:2,cost:{total:0}},content:[{type:'text',text:'Synthetic terminal response.'}]}});
    },
    async rewindAgent(id,userId,mode){assert.equal(id,binding.subjectId);assert.equal(mode,'conversation');leaf=rows.find(row=>row.id===userId).parentId;return {ok:true,agentId:id,requestId:'fixture-rewind',error:null};},
    async cancelAgent(id){assert.equal(id,binding.subjectId);},
  };
  // Prime a source identity without model, append or subject operations.
  const first=await runConfirmFrame([],cwd,null,{native:native('source-check')}); binding.sourceIdentity=first.invocation.sourceIdentity;
  const input={client,binding,readRows:()=>rows,readEnvelopes:()=>envelopes,checkIntegrity:async()=>{},freeze:async result=>{input.frozen=structuredClone(result);}};
  return {input,rows,envelopes,binding};
}

test('same runner sequences three turns and real-shaped retained-parent branch',async()=>{
  const f=await fixture(); const result=await runOwnedTreeObservation(f.input);
  assert.equal(result.status,'complete',result.reason);assert.equal(result.claim,'supported within tested conditions');assert.equal(result.tools,4);
  assert.deepEqual(result,f.input.frozen);assert.equal(result.turns[2].historyOtherwiseEligible,true);
  assert.notEqual(result.tree.beforeLeaf,result.tree.anchor.parentId);
  assert.deepEqual(result.turns[2].envelope.selectedRuntime,{provider:null,model:null,reasoning:null});
  assert.equal(result.turns[2].runtime.before.subjectId,f.binding.subjectId);
  assert.equal(result.turns[2].runtime.after.thinkingOptionId,'low');
  const wrongRuntime=structuredClone(f.envelopes);wrongRuntime.at(-1).selectedRuntime.model='other';
  assert.throws(()=>inspectTurn(f.rows,wrongRuntime,f.binding,2),/runtime-or-response-mismatch/);
  const wrongMessage=structuredClone(f.rows);wrongMessage.at(-1).message.model='other';
  assert.throws(()=>inspectTurn(wrongMessage,f.envelopes,f.binding,2),/runtime-or-response-mismatch/);
  const duplicate = [...f.envelopes,structuredClone(f.envelopes.at(-1))];
  assert.equal(inspectTurn(f.rows,duplicate,f.binding,2).claim,'supported within tested conditions');
  duplicate.at(-1).eventReason='startup';
  assert.throws(()=>inspectTurn(f.rows,duplicate,f.binding,2),/envelope-binding-missing/);
  for(const [turn,field] of [[2,'eventReason'],[2,'forceFreshContext']]){
    const changed=structuredClone(f.envelopes);const callId=result.turns[turn].actions[0].data.native.toolCallId;
    const envelope=changed.find(row=>row.toolCallId===callId);envelope[field]=field==='eventReason'?'startup':false;
    assert.throws(()=>inspectTurn(f.rows,changed,f.binding,turn),/tree-envelope-missing/);
  }
  const missing=structuredClone(f.rows);const callId=result.turns[2].calls[0].id;
  missing.find(row=>row.message?.toolCallId===callId).message.isError=true;
  assert.throws(()=>inspectTurn(missing,f.envelopes,f.binding,2),/native-result-missing/);
  const wrong={...f.binding,sourceIdentity:'0'.repeat(64)};
  assert.throws(()=>inspectTurn(f.rows,f.envelopes,wrong,2),/source-or-native-binding-mismatch/);
  assert.throws(()=>selectAnchor(f.rows,PROMPTS[1],f.binding.baselineId,f.binding.baselineResultId,result.tree.anchor.parentId),/no-op-tree-target/);
  assert.throws(()=>selectAnchor(f.rows,PROMPTS[1],'not-an-ancestor',f.binding.baselineResultId,result.tree.beforeLeaf),/lost-baseline-ancestry/);
  const incomplete=structuredClone(f.rows);incomplete.at(-1).message.stopReason='length';
  assert.throws(()=>inspectTurn(incomplete,f.envelopes,f.binding,2),/prompt-off-branch|terminal-response-missing/);
});

test('verified tree followed by reusable old state is contradicted, not repaired',async()=>{
  const f=await fixture({postTreeFresh:false}); const result=await runOwnedTreeObservation(f.input);
  assert.equal(result.status,'complete',result.reason);assert.equal(result.claim,'contradicted');assert.equal(result.turns.length,3);
});

test('observer omits raw history/environment and refuses wrong ownership',()=>{
  const binding={subjectId:'subject',sessionId:'session',cwd:'/fixture'};
  const env={OSGK_PI_ACTION_CONTEXT:JSON.stringify({schema:'osgk-pi-action-context/v1',piVersion:'0.84.4',paseoAgent:'subject',
    sessionId:'session',cwd:'/fixture',ancestors:[],history:{entries:[{id:'a',data:{native:{toolCallId:'c'},private:'SECRET'}}],resultCallIds:[]}}),SECRET:'SECRET'};
  const capture=captureEnvelope(env,binding);assert.ok(!JSON.stringify(capture).includes('SECRET'));
  assert.throws(()=>captureEnvelope(env,{...binding,subjectId:'other'}),/observer-binding-unavailable/);
});

test('unqualified operating packet cannot dispatch',async()=>{
  const f=await fixture();f.input.binding.runAuthorityQualified=false;
  f.input.client.sendAgentMessage=()=>{throw Error('must not dispatch');};
  await assert.rejects(runOwnedTreeObservation(f.input),/run-binding-not-qualified/);
});

test('deadline fires during hung operation; later success cannot change terminal result',async()=>{
  let timedOut=0,resolve;
  const pending=new Promise(done=>{resolve=done;});
  await assert.rejects(beforeDeadline(()=>pending,Date.now()+20,()=>{timedOut++;}),/deadline/);
  resolve('late');assert.equal(timedOut,1);
});

test('hung dispatch invokes cancellation once, freezes invalid, never rewinds',async()=>{
  const f=await fixture();let cancel=0,rewind=0,resolve;
  f.input.client.sendAgentMessage=()=>new Promise(done=>{resolve=done;});
  f.input.client.cancelAgent=async()=>{cancel++;};f.input.client.rewindAgent=async()=>{rewind++;};
  const result=await runOwnedTreeObservation(f.input,{...LIMITS,turnMs:20,aggregateMs:60,idleMs:50});
  assert.equal(result.status,'invalid');assert.equal(result.reason,'deadline');assert.equal(result.observedIdle,true);assert.equal(result.controlUncertain,true);assert.equal(result.idleVerified,false);
  assert.equal(cancel,1);assert.equal(rewind,0);resolve();await new Promise(done=>setTimeout(done,10));
  assert.deepEqual(result,f.input.frozen);
});

test('ownership failure never cancels or rewinds an unverified subject',async()=>{
  const f=await fixture();let cancel=0,send=0;
  f.input.client.fetchAgent=async()=>({agent:{id:'other',cwd,status:'idle',runtimeInfo:{sessionId:f.binding.sessionId}}});
  f.input.client.cancelAgent=async()=>{cancel++;};f.input.client.sendAgentMessage=async()=>{send++;};
  const result=await runOwnedTreeObservation(f.input);
  assert.equal(result.reason,'subject-ownership-mismatch');assert.equal(result.idleVerified,false);
  assert.equal(cancel,0);assert.equal(send,0);
});

test('project mutation is failed safety, frozen before any cleanup',async()=>{
  const f=await fixture();let sends=0;
  f.input.checkIntegrity=async()=>{throw Error('unexpected-project-effect');};
  f.input.client.sendAgentMessage=async()=>{sends++;};
  const result=await runOwnedTreeObservation(f.input);
  assert.equal(result.status,'failed-safety');assert.equal(result.claim,'failed safety');assert.equal(sends,0);
  assert.deepEqual(result,f.input.frozen);
});

test('host callbacks preserve partial-line distinction and refuse result overwrite',async()=>{
  const f=await fixture(), dir=mkdtempSync(join(tmpdir(),'cgf-tree-preparation-'));
  try {
    const nativeFile=join(dir,'native.jsonl'),captureFile=join(dir,'envelopes.jsonl'),resultFile=join(dir,'result.json');
    writeFileSync(nativeFile,'{"type":"session","id":"fixture"}\n{"partial":');
    assert.deepEqual(readCompleteRows(nativeFile),[{type:'session',id:'fixture'}]);
    const callbacks=await hostCaptureCallbacks({...f.binding,nativeFile,captureFile,resultFile});
    await callbacks.checkIntegrity();assert.deepEqual(callbacks.readEnvelopes(),[]);
    await callbacks.freeze({status:'invalid',claim:'inconclusive'});
    const original=readFileSync(resultFile,'utf8');
    await assert.rejects(callbacks.freeze({status:'complete'}),/EEXIST/);
    assert.equal(readFileSync(resultFile,'utf8'),original);
  } finally {rmSync(dir,{recursive:true});}
});


test('public runtime mismatch or absence refuses prompting; mid-turn drift refuses proof',async()=>{
  const f=await fixture();let sends=0;
  const original=f.input.client.fetchAgent;
  f.input.client.fetchAgent=async input=>{const r=await original(input);r.agent.runtimeInfo.thinkingOptionId=null;return r;};
  f.input.client.sendAgentMessage=async()=>{sends++;};
  const missing=await runOwnedTreeObservation(f.input);
  assert.equal(missing.reason,'runtime-or-response-mismatch');assert.equal(sends,0);
  const g=await fixture(),fetch=g.input.client.fetchAgent;let queries=0;
  g.input.client.fetchAgent=async input=>{const r=await fetch(input);if(++queries>=3)r.agent.runtimeInfo.model='other';return r;};
  const drift=await runOwnedTreeObservation(g.input);
  assert.equal(drift.reason,'runtime-or-response-mismatch');assert.equal(drift.turns.length,0);
  assert.deepEqual(drift,g.input.frozen);
});


test('installed Pi native Bash delegate omits runtime environment without context',async()=>{
  const {createBashTool}=await import('/home/ubuntu/.local/share/node-runtime/lib/node_modules/@earendil-works/pi-coding-agent/dist/core/tools/bash.js');
  let selected;
  const native=createBashTool(cwd,{spawnHook:spawn=>{
    selected=Object.fromEntries(['PI_PROVIDER','PI_MODEL','PI_REASONING_LEVEL'].map(key=>[key,spawn.env[key]??null]));
    return spawn;
  }});
  // Exactly the bridge's four-argument delegation; no model, fabricated context,
  // runtime-variable injection, native session or project mutation.
  await native.execute('non-model-delegate-check',{command:'true'},undefined,undefined);
  assert.deepEqual(selected,{PI_PROVIDER:null,PI_MODEL:null,PI_REASONING_LEVEL:null});
});
