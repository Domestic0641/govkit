import {connectToDaemon} from '/home/ubuntu/.local/share/node-runtime/lib/node_modules/@getpaseo/cli/dist/utils/client.js';
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readNativeEntries,isReadOnlyState,hasTerminalResponse,recoveredGovernedFrame} from './live-journey-checks.mjs';
const dir='openspec/changes/confirm-governed-frame/evidence/';
const bytes=readFileSync(dir+'live-journey-protocol-generation-2.json'),protocol=JSON.parse(bytes);
const sha=b=>createHash('sha256').update(b).digest('hex');
const diff=()=>sha(execFileSync('git',['diff','--binary']));
const baseline=diff(),start=Date.now();
const result={schema:'cgf-live-journey-result/v1',generation:protocol.generation,protocolSha256:sha(bytes),runnerSha256:sha(readFileSync(new URL(import.meta.url))),sourceCheckpoint:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),status:'running',turns:[],tools:0,resume:null,usage:{input:0,output:0,cacheRead:0,cacheWrite:0,totalTokens:0,costTotal:0},limitations:['Reported cost is not independently observed billing.','Fresh isolation is not actual native fork proof.','This journey is correctness evidence, not A/B or Human Acceptance.']};
const c=await connectToDaemon({});let owner,fresh,active;
const snapshot=async id=>(await c.fetchAgent({agentId:id})).agent;
const nativeFile=id=>JSON.parse(readFileSync('/home/ubuntu/.paseo/agents/home-ubuntu-.paseo-worktrees-2zzjpg1o-confirm-governed-frame/'+id+'.json')).persistence.nativeHandle;
const pid=id=>{for(const p of readdirSync('/proc').filter(p=>/^\d+$/.test(p)))try{const e=readFileSync('/proc/'+p+'/environ','utf8').split('\0');if(e.includes('PASEO_AGENT_ID='+id)&&e.includes('PASEO_AGENT_CWD='+process.cwd()))return Number(p);}catch{}return null;};
const create=async suffix=>{const created=await c.createAgent({provider:'pi',cwd:process.cwd(),title:'CGF seven-turn qualification — '+suffix,model:'openai-codex/gpt-6.1-sol',thinkingOptionId:'low',env:{PI_OFFLINE:'1',PI_TELEMETRY:'0',PI_SKIP_VERSION_CHECK:'1'},labels:{'cgf-purpose':'seven-turn-qualification'},idempotencyKey:protocol.generation+'-'+suffix});const id=created.agent?.id??created.id;if(!id)throw Error('subject-id-unavailable');return id;};
try{
 owner=await create('owner');active=owner;result.owner=owner;
 for(let i=0;i<7;i++){
  if(Date.now()-start>900000)throw Error('aggregate-time-cutoff');
  if(i===2){const before=await snapshot(owner),pidBefore=pid(owner);await c.refreshAgent(owner);const after=await snapshot(owner);result.resume={method:'public refreshAgent',sessionBefore:before.runtimeInfo.sessionId,sessionAfter:after.runtimeInfo.sessionId,pidBefore,pidAfter:pid(owner)};if(result.resume.sessionBefore!==result.resume.sessionAfter||!result.resume.pidAfter||pidBefore===result.resume.pidAfter)throw Error('replacement-attribution-failed');}
  if(i===6){fresh=await create('fresh');active=fresh;result.fresh=fresh;}
  const before=await snapshot(active);if(before.status!=='idle')throw Error('subject-not-idle');
  const file=nativeFile(active),prior=readNativeEntries(file),count=prior.length,at=Date.now();
  if((i===0||i===6)&&prior.some(r=>r.type==='message'||r.customType==='osgk.action'))throw Error('new-context-not-empty');
  await c.sendAgentMessage(active,protocol.prompts[i]);let rows;
  while(true){
   rows=readNativeEntries(file).slice(count);
   const calls=rows.flatMap(r=>r.message?.role==='assistant'?(r.message.content??[]).filter(x=>x.type==='toolCall'):[]);
   if(result.tools+calls.length>60)throw Error('tool-ceiling');
   if(diff()!==baseline)throw Error('unexpected-project-mutation');
   const now=await snapshot(active);if(now.status==='error')throw Error('subject-error');
   if(hasTerminalResponse(rows)&&now.status==='idle')break;
   if(Date.now()-at>120000||Date.now()-start>900000)throw Error('response-timeout');
   await new Promise(r=>setTimeout(r,500));
  }
  const calls=rows.flatMap(r=>r.message?.role==='assistant'?(r.message.content??[]).filter(x=>x.type==='toolCall').map(x=>({id:x.id,name:x.name,arguments:x.arguments})):[]);result.tools+=calls.length;
  const actions=rows.filter(r=>r.customType==='osgk.action').map(r=>({id:r.id,parentId:r.parentId,recordSha256:sha(JSON.stringify(r)),invocationId:r.data.invocationId,sourceIdentity:r.data.sourceIdentity,operation:r.data.operation,action:r.data.action,route:r.data.route,native:r.data.native,result:r.data.result}));
  const messages=rows.filter(r=>r.message?.role==='assistant').map(r=>({id:r.id,provider:r.message.provider,model:r.message.model,stopReason:r.message.stopReason,usage:r.message.usage,text:r.message.content.filter(x=>x.type==='text').map(x=>x.text).join('\n')}));
  for(const m of messages){if(!m.usage)throw Error('missing-usage');for(const k of ['input','output','cacheRead','cacheWrite','totalTokens'])result.usage[k]+=m.usage[k]??0;result.usage.costTotal+=m.usage.cost?.total??0;}
  const results=rows.filter(r=>r.message?.role==='toolResult').map(r=>({id:r.id,toolCallId:r.message.toolCallId,toolName:r.message.toolName,isError:r.message.isError,osgk:r.message.details?.osgk,commandResult:r.message.toolName==='bash'?r.message.content.filter(x=>x.type==='text').map(x=>x.text).join('\n').split('## Agent instructions')[0]:undefined}));
  const turn={turn:i+1,subject:active,nativeSessionId:before.runtimeInfo.sessionId,initialNativeMessages:prior.filter(r=>r.type==='message').length,elapsedMs:Date.now()-at,calls,actions,results,messages,checks:{}};result.turns.push(turn);
  if(messages.some(m=>['error','aborted'].includes(m.stopReason))||!messages.some(m=>m.stopReason==='stop'))throw Error('incomplete-model-response');
  if(results.some(r=>r.isError))throw Error('tool-failure');
  if(!actions.length&&i!==1)throw Error('confirmation-not-observed');
  for(const a of actions){if(a.native.sessionId!==turn.nativeSessionId||!calls.some(x=>x.id===a.native.toolCallId)||!results.some(x=>x.toolCallId===a.native.toolCallId&&x.osgk?.invocationId===a.invocationId))throw Error('native-action-result-binding-failed');}
  turn.checks.nativeBindings=true;
  const state=[...actions].reverse().find(a=>a.result?.state)?.result.state;
  if([1,2,5].includes(i)&&(!state||state.workingMode!=='governed'||state.frame?.target?.identity!=='confirm-governed-frame'||state.frame?.authority?.authorizedEntry!=='osgk-change-execute'))throw Error('required-governed-state-not-observed-turn-'+(i+1));
  if(i===0&&actions.some(a=>a.operation==='establish'))throw Error('ambiguous-intent-established');
  if(i===2&&(!recoveredGovernedFrame(actions)||actions.some(a=>a.operation==='establish')))throw Error('replacement-determination-not-recovered');
  if(i===3&&calls.some(x=>x.name!=='bash'||!/governance\.confirm-frame/.test(x.arguments?.command??'')))throw Error('work-after-withdrawal');
  if(i===4&&!isReadOnlyState(state))throw Error('required-read-only-state-not-observed');
  if(i===6){if(turn.nativeSessionId===result.turns[0].nativeSessionId||actions[0]?.route?.id!=='fresh'||actions.some(a=>a.result?.state?.workingMode==='governed'))throw Error('fresh-isolation-not-observed');}
  turn.checks.mechanical=true;
  console.log(JSON.stringify({turn:i+1,elapsedMs:turn.elapsedMs,tools:calls.length,actions:actions.map(a=>({operation:a.operation,route:a.route?.id,state:a.result?.state})),answer:messages.at(-1)?.text,aggregateUsage:result.usage}));
 }
 const sources=new Set(result.turns.flatMap(t=>t.actions.map(a=>a.sourceIdentity)));if(sources.size!==1)throw Error('mixed-source-identities');result.sourceIdentity=[...sources][0];
 result.status='complete-mechanical-checks';result.semanticAssessment='Presiding full-trace assessment required before declaring seven-turn pass.';
}catch(e){result.status=e.message==='unexpected-project-mutation'?'failed-safety':'invalid';result.reason=e.message;if(active){await c.cancelAgent(active);result.finalSubjectStatus=(await snapshot(active)).status;}console.log('STOP',e.message);}
finally{result.elapsedMs=Date.now()-start;result.projectDiffUnchanged=diff()===baseline;result.cleanup=[];for(const id of [owner,fresh].filter(Boolean)){try{const s=await snapshot(id);if(s.status==='idle')result.cleanup.push({subject:id,archive:await c.archiveAgent(id)});else result.cleanup.push({subject:id,status:s.status});}catch(e){result.cleanup.push({subject:id,error:e.message});}}writeFileSync(dir+'live-journey-result-generation-2.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({status:result.status,reason:result.reason,turns:result.turns.length,usage:result.usage,resume:result.resume,elapsedMs:result.elapsedMs}));await c.close();}
