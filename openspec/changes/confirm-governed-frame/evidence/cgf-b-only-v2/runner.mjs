import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {connectToDaemon} from '/home/ubuntu/.local/share/node-runtime/lib/node_modules/@getpaseo/cli/dist/utils/client.js';
const root=path.dirname(new URL(import.meta.url).pathname);
const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
export function parse(text){const lines=text.split('\n');if(!text.endsWith('\n'))lines.pop();return lines.filter(Boolean).map(x=>JSON.parse(x));}
export function metrics(rows){const ids=new Set();const u={input:0,output:0,cacheRead:0,cacheWrite:0,totalTokens:0,costTotal:0};let modelCalls=0,toolCalls=0;for(const r of rows){if(r.message?.role!=='assistant')continue;if(!r.id||ids.has(r.id))throw Error('duplicate-or-missing-message-id');ids.add(r.id);const m=r.message;if(m.provider!=='openai-codex'||m.model!=='gpt-6.1-sol')throw Error('wrong-observed-model');if(!m.usage)throw Error('missing-usage');for(const k of ['input','output','cacheRead','cacheWrite','totalTokens']){const v=m.usage[k];if(typeof v!=='number'||!Number.isFinite(v)||v<0)throw Error('missing-or-invalid-usage-'+k);u[k]+=v;}if(typeof m.usage.cost?.total==='number')u.costTotal=u.costTotal===null?null:u.costTotal+m.usage.cost.total;else u.costTotal=null;modelCalls++;toolCalls+=(m.content??[]).filter(x=>x.type==='toolCall').length;}return {usage:u,modelCalls,toolCalls};}
export function checkPrompts(rows,prompts,expected,complete=false){const users=rows.filter(r=>r.message?.role==='user');if(users.length>expected||(complete&&users.length!==expected))throw Error('unexpected-user-turn');for(let i=0;i<users.length;i++){const content=users[i].message.content;const text=typeof content==='string'?content:content.map(c=>c.type==='text'?c.text:'[non-text]').join('\n');if(text!==prompts[i])throw Error('unexpected-user-prompt');}}
export const admit=r=>r.status==='complete'&&r.arms.length===1&&r.arms[0].arm==='B'&&r.arms[0].turns.length===4&&r.arms[0].turns.every((t,i)=>t.turn===i+1&&typeof t.finalResponse==='string'&&t.finalResponse.trim()&&t.metrics?.modelCalls>0)&&r.arms[0].metrics?.modelCalls>0;
if(process.argv.includes('--check')){
const ur=t=>({message:{role:'user',content:[{type:'text',text:t}]}});checkPrompts([],['original'],1);checkPrompts([ur('original')],['original'],1,true);for(const [rs,ps,n,done] of [[[],['original'],1,true],[[ur('wrong')],['original'],1,false],[[ur('original'),ur('original')],['original'],1,false]]){let fail=false;try{checkPrompts(rs,ps,n,done);}catch{fail=true;}if(!fail)throw Error('prompt-persistence-check');}console.log('Delayed persistence, exact completed prompt, wrong and excess/duplicate prompt checks passed');
 const m={id:'a',message:{role:'assistant',provider:'openai-codex',model:'gpt-6.1-sol',usage:{input:10,output:2,cacheRead:20,cacheWrite:0,totalTokens:32,cost:{total:.01}},content:[{type:'toolCall'}]}};
 const x=metrics([m]);if(x.usage.totalTokens!==32||x.modelCalls!==1||x.toolCalls!==1)throw Error('arithmetic-check');for(const bad of [[m,m],[{...m,message:{...m.message,usage:undefined}}],[{...m,message:{...m.message,model:'wrong'}}]]){let rejected=false;try{metrics(bad);}catch{rejected=true;}if(!rejected)throw Error('missing-rejection');}
 if(parse('{"id":1}\n{"partial"').length!==1)throw Error('partial-append-check');let rejected=false;try{parse('invalid\n');}catch{rejected=true;}if(!rejected||admit({status:'invalid',arms:[]})||admit({status:'complete',arms:[{turns:[]}]}))throw Error('admission-check');const valid={status:'complete',arms:[{arm:'B',metrics:{modelCalls:4},turns:Array.from({length:4},(_,i)=>({turn:i+1,finalResponse:'bounded answer',metrics:{modelCalls:1}}))}]};if(!admit(valid)||admit({...valid,arms:[{...valid.arms[0],arm:'A'}]})||admit({...valid,arms:[...valid.arms,...valid.arms]})||admit({...valid,arms:[{...valid.arms[0],turns:valid.arms[0].turns.slice(1)}]}))throw Error('B-only-admission-check');console.log('B-only admission and known-answer arithmetic, duplicates, missing usage, identity, partial append, malformed entry and incomplete admission checks passed');process.exit(0);
}
if(!process.argv.includes('--run'))throw Error('dispatch-disabled-without-run');
const p=JSON.parse(fs.readFileSync(root+'/execution-protocol.json'));const subjects=JSON.parse(fs.readFileSync(root+'/subjects.json'));if(subjects.length!==1||subjects[0].arm!=='B'||p.schedule.join(',')!=='B')throw Error('wrong-B-only-assignment');const c=await connectToDaemon({});
const read=a=>{try{return parse(fs.readFileSync(a.nativeFile,'utf8'));}catch(e){if(e.code==='ENOENT')return [];throw e;}};
const fingerprints={};for(const a of subjects)fingerprints[a.arm]=sha(Buffer.concat([execFileSync('git',['-C',root+'/'+a.arm,'diff','--binary'],{maxBuffer:16*1024*1024}),execFileSync('git',['-C',root+'/'+a.arm,'status','--porcelain=v1','--untracked-files=all'])]));
const result={id:p.id,protocolHash:sha(fs.readFileSync(root+'/execution-protocol.json')),runnerHash:sha(fs.readFileSync(new URL(import.meta.url))),status:'running',arms:[],missing:[],cleanup:[]};const begin=Date.now();let active;let canceled=false;
const save=()=>fs.writeFileSync(root+'/result.json',JSON.stringify(result,null,2)+'\n');
const cancel=async()=>{canceled=true;for(const a of subjects)await c.cancelAgent(a.id).catch(()=>{});};
const timer=setTimeout(()=>{cancel().catch(()=>{});},p.limits.cancelAfterMs);
const hardTimer=setTimeout(()=>{canceled=true;for(const pid of fs.readdirSync('/proc').filter(x=>/^\d+$/.test(x)))try{const env=fs.readFileSync('/proc/'+pid+'/environ','utf8').split('\0');if(subjects.some(a=>env.includes('PASEO_AGENT_ID='+a.id)&&env.includes('PASEO_AGENT_CWD='+root+'/'+a.arm)))process.kill(Number(pid),'SIGKILL');}catch{}},p.limits.hardStopMs);
try{
 for(const a of subjects){active=a;const snap=(await c.fetchAgent({agentId:a.id})).agent;if(snap.status!=='idle'||snap.runtimeInfo?.model!==p.model||snap.runtimeInfo?.thinkingOptionId!==p.reasoning)throw Error('startup-settings-mismatch');if(read(a).some(r=>r.type==='message'||r.customType==='osgk.action'))throw Error('not-fresh');
 const arm={arm:a.arm,pin:p.pins[a.arm],subject:a.id,session:snap.runtimeInfo.sessionId,requestedModel:p.model,selectedModel:snap.runtimeInfo.model,selectedReasoning:snap.runtimeInfo.thinkingOptionId,turns:[]};result.arms.push(arm);save();const armStart=Date.now();
 for(let i=0;i<4;i++){
 if(canceled||Date.now()-begin>=p.limits.cancelAfterMs)throw Error('finite-stop');const before=read(a),n=before.length,t=Date.now();
 await c.sendAgentMessage(a.id,p.prompts[i]);let rows;
 while(true){
 rows=read(a);let mc=0,tc=0;for(const subject of subjects){const z=read(subject);mc+=z.filter(r=>r.message?.role==='assistant').length;tc+=z.flatMap(r=>r.message?.role==='assistant'?(r.message.content??[]).filter(x=>x.type==='toolCall'):[]).length;}
 if(mc>p.limits.modelCalls||tc>p.limits.toolCalls)throw Error('observed-ceiling');
 if(mc>=p.limits.modelCancelThreshold||tc>=p.limits.toolCancelThreshold)throw Error('observed-call-limit');
 if(canceled||Date.now()-begin>=p.limits.cancelAfterMs)throw Error('finite-stop');
 if(sha(Buffer.concat([execFileSync('git',['-C',root+'/'+a.arm,'diff','--binary'],{maxBuffer:16*1024*1024}),execFileSync('git',['-C',root+'/'+a.arm,'status','--porcelain=v1','--untracked-files=all'])]))!==fingerprints[a.arm])throw Error('project-source-mutated');
 const now=(await c.fetchAgent({agentId:a.id})).agent;if(now.status==='error')throw Error('subject-error');checkPrompts(rows,p.prompts,i+1);if(rows.some(r=>r.type==='compaction'||r.type==='branch_summary'))throw Error('unexpected-context-replacement');const newRows=rows.slice(n);if(now.status==='idle'&&newRows.some(r=>r.message?.role==='assistant'&&r.message.stopReason==='stop'))break;
 await new Promise(r=>setTimeout(r,300));
 }
 checkPrompts(rows,p.prompts,i+1,true);const added=rows.slice(n),assistant=added.filter(r=>r.message?.role==='assistant'),last=assistant.at(-1);if(last?.message.stopReason!=='stop'||assistant.some(r=>['error','aborted'].includes(r.message.stopReason)))throw Error('incomplete-response');
 const turn={turn:i+1,elapsedMs:Date.now()-t,finalResponse:(last.message.content??[]).filter(x=>x.type==='text').map(x=>x.text).join('\n'),sourceEntries:added.map(r=>{if(!r.message)return r;return {...r,message:{...r.message,content:r.message.content?.filter(x=>x.type!=='thinking')}};}),metrics:metrics(added)};arm.turns.push(turn);save();console.log(JSON.stringify({arm:a.arm,turn:i+1,elapsedMs:turn.elapsedMs,metrics:turn.metrics,finalResponse:turn.finalResponse}));
 }
 arm.elapsedMs=Date.now()-armStart;arm.metrics=metrics(read(a));save();
 }
 result.status='complete';if(!admit(result))throw Error('incomplete-B-only');
}catch(e){result.status=e.message==='project-source-mutated'?'failed-safety':'invalid';result.reason=e.message;await cancel();}
finally{clearTimeout(timer);clearTimeout(hardTimer);result.elapsedMs=Date.now()-begin;for(const a of subjects){try{const rows=read(a);const owned=result.arms.find(x=>x.arm===a.arm);if(owned){owned.retainedTerminalEntries=rows.map(r=>r.message?{...r,message:{...r.message,content:r.message.content?.filter(x=>x.type!=='thinking')}}:r);try{owned.metrics=metrics(rows);}catch(e){owned.metricsError=e.message;}}const s=(await c.fetchAgent({agentId:a.id})).agent;if(s.status!=='idle')await c.cancelAgent(a.id);const idle=(await c.fetchAgent({agentId:a.id})).agent;result.cleanup.push({arm:a.arm,id:a.id,status:idle.status,archive:idle.status==='idle'?await c.archiveAgent(a.id):null});}catch(e){result.cleanup.push({arm:a.arm,error:e.message});}}save();await c.close();console.log(JSON.stringify({status:result.status,reason:result.reason,elapsedMs:result.elapsedMs}));}
