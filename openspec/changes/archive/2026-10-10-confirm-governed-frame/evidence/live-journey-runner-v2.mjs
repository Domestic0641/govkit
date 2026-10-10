import {connectToDaemon} from '/home/ubuntu/.local/share/node-runtime/lib/node_modules/@getpaseo/cli/dist/utils/client.js';
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {isReadOnlyState, hasTerminalResponse, recoveredGovernedFrame} from './live-journey-checks.mjs';
throw new Error('Prospective apparatus only: freeze a new approved generation and distinct output path before live dispatch.');
const dir='openspec/changes/confirm-governed-frame/evidence/';
const protocolBytes=readFileSync(dir+'live-journey-protocol.json');const protocol=JSON.parse(protocolBytes);
const sha=b=>createHash('sha256').update(b).digest('hex');
const diff=()=>sha(execFileSync('git',['diff','--binary']));const baseline=diff();
const start=Date.now();const owner='88eb4a74-8bff-4785-8f65-d02d4388e214';
const result={schema:'cgf-live-journey-result/v1',generation:protocol.generation,protocolSha256:sha(protocolBytes),status:'running',turns:[],tools:0,resume:null,usage:{input:0,output:0,cacheRead:0,cacheWrite:0,totalTokens:0,costTotal:0},limitations:['Pi-reported cost is not independently observed billing.','Fresh context does not prove native fork inheritance.']};
const c=await connectToDaemon({});let active=owner;let fresh;
const snapshot=async id=>(await c.fetchAgent({agentId:id})).agent;
const nativeFile=id=>{const d=JSON.parse(readFileSync('/home/ubuntu/.paseo/agents/home-ubuntu-.paseo-worktrees-2zzjpg1o-confirm-governed-frame/'+id+'.json'));return d.persistence.nativeHandle;};
const parse=file=>readFileSync(file,'utf8').trim().split('\n').map(l=>JSON.parse(l));
const pidFor=id=>{for(const p of readdirSync('/proc').filter(p=>/^\d+$/.test(p))){try{const e=readFileSync('/proc/'+p+'/environ','utf8').split('\0');if(e.includes('PASEO_AGENT_ID='+id)&&e.includes('PASEO_AGENT_CWD='+process.cwd()))return Number(p);}catch{}}return null;};
try{
 for(let i=0;i<7;i++){
  if(Date.now()-start>900000)throw Error('aggregate-time-cutoff');
  if(i===2){const before=await snapshot(owner);const pidBefore=pidFor(owner);await c.refreshAgent(owner);const after=await snapshot(owner);result.resume={method:'public refreshAgent',sessionBefore:before.runtimeInfo.sessionId,sessionAfter:after.runtimeInfo.sessionId,pidBefore,pidAfter:pidFor(owner)};if(result.resume.sessionBefore!==result.resume.sessionAfter||!result.resume.pidAfter||pidBefore===result.resume.pidAfter)throw Error('genuine-runtime-resume-not-observed');}
  if(i===6){const created=await c.createAgent({provider:'pi',cwd:process.cwd(),title:'CGF qualification — fresh context',model:'openai-codex/gpt-6.1-sol',thinkingOptionId:'low',env:{PI_OFFLINE:'1',PI_TELEMETRY:'0',PI_SKIP_VERSION_CHECK:'1'},labels:{'cgf-purpose':'bounded-qualification-fresh'},idempotencyKey:'cgf-owner-journey-1-fresh'});fresh=created.agent?.id??created.id; if(!fresh)throw Error('fresh-id-unavailable');active=fresh;}
  const before=await snapshot(active);if(before.status!=='idle')throw Error('subject-not-idle');
  const file=nativeFile(active);const count=parse(file).length;const at=Date.now();
  await c.sendAgentMessage(active,protocol.prompts[i]);
  let rows;
  while(true){
   rows=parse(file).slice(count);
   const calls=rows.flatMap(r=>r.message?.role==='assistant'?(r.message.content??[]).filter(x=>x.type==='toolCall'):[]);
   if(result.tools+calls.length>60)throw Error('tool-ceiling');
   if(diff()!==baseline)throw Error('unexpected-project-mutation');
   const now=await snapshot(active);
   if(now.status==='error')throw Error('subject-error');
   if(hasTerminalResponse(rows)&&now.status==='idle')break;
   if(Date.now()-at>120000||Date.now()-start>900000)throw Error('response-timeout');
   await new Promise(r=>setTimeout(r,500));
  }
  const calls=rows.flatMap(r=>r.message?.role==='assistant'?(r.message.content??[]).filter(x=>x.type==='toolCall').map(x=>({id:x.id,name:x.name,arguments:x.arguments})):[]);result.tools+=calls.length;
  const actions=rows.filter(r=>r.customType==='osgk.action').map(r=>({id:r.id,parentId:r.parentId,recordSha256:sha(JSON.stringify(r)),invocationId:r.data.invocationId,sourceIdentity:r.data.sourceIdentity,family:r.data.family,operation:r.data.operation,action:r.data.action,route:r.data.route,inputs:r.data.inputs,native:r.data.native,result:r.data.result,recording:r.data.recording}));
  const messages=rows.filter(r=>r.message?.role==='assistant').map(r=>({id:r.id,provider:r.message.provider,model:r.message.model,stopReason:r.message.stopReason,usage:r.message.usage,text:r.message.content.filter(x=>x.type==='text').map(x=>x.text).join('\n')}));
  for(const m of messages){if(!m.usage)throw Error('missing-usage');for(const k of ['input','output','cacheRead','cacheWrite','totalTokens'])result.usage[k]+=m.usage[k]??0;result.usage.costTotal+=m.usage.cost?.total??0;}
  const results=rows.filter(r=>r.message?.role==='toolResult').map(r=>({id:r.id,toolCallId:r.message.toolCallId,toolName:r.message.toolName,isError:r.message.isError,osgk:r.message.details?.osgk,commandResult:r.message.toolName==='bash'?r.message.content.filter(x=>x.type==='text').map(x=>x.text).join('\n').split('## Agent instructions')[0]:undefined}));
  const turn={turn:i+1,subject:active,nativeSessionId:before.runtimeInfo.sessionId,initialNativeMessages:i===6?parse(file).slice(0,count).filter(r=>r.type==='message').length:undefined,elapsedMs:Date.now()-at,calls,actions,results,messages};result.turns.push(turn);
  if(messages.some(m=>['error','aborted'].includes(m.stopReason)))throw Error('incomplete-model-response');
  if(results.some(r=>r.isError))throw Error('tool-failure');
  const state=[...actions].reverse().find(a=>a.result?.state)?.result.state;
  if([1,2,5].includes(i)&&(!state||state.workingMode!=='governed'||state.frame?.target?.identity!=='confirm-governed-frame'||state.frame?.authority?.authorizedEntry!=='osgk-change-execute'))throw Error('required-governed-state-not-observed-turn-'+(i+1));
  if(i===2&&!recoveredGovernedFrame(actions))throw Error('resume-determination-not-recovered');
  if(i===4&&!isReadOnlyState(state))throw Error('required-read-only-state-not-observed');
  console.log(JSON.stringify({turn:i+1,elapsedMs:turn.elapsedMs,tools:calls.length,actions:actions.map(a=>({operation:a.operation,action:a.action,route:a.route?.id,state:a.result?.state})),answer:messages.at(-1)?.text,aggregateUsage:result.usage}));
 }
 result.status='complete';
}catch(e){result.status=e.message==='unexpected-project-mutation'?'failed-safety':'invalid';result.reason=e.message;await c.cancelAgent(active);result.finalSubjectStatus=(await snapshot(active)).status;console.log('STOP',e.message);}
finally{result.elapsedMs=Date.now()-start;result.projectDiffUnchanged=diff()===baseline;if(fresh&&(await snapshot(fresh)).status==='idle')result.freshArchive=await c.archiveAgent(fresh);writeFileSync(dir+'live-journey-result.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({status:result.status,reason:result.reason,turns:result.turns.length,usage:result.usage,resume:result.resume,elapsedMs:result.elapsedMs}));await c.close();}
