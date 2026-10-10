import {fileURLToPath} from 'node:url';
import { HardWatchdog } from './task29-hard-watchdog.mjs';
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import crypto from 'node:crypto';import assert from 'node:assert/strict';import {execFileSync,execFile} from 'node:child_process';import {promisify} from 'node:util';
import {DefaultResourceLoader,SettingsManager,createFindTool} from '/home/ubuntu/.local/share/node-runtime/lib/node_modules/@earendil-works/pi-coding-agent/dist/index.js';
import {ProjectTrustStore} from '/home/ubuntu/.local/share/node-runtime/lib/node_modules/@earendil-works/pi-coding-agent/dist/core/trust-manager.js';
import {connectToDaemon} from '/home/ubuntu/.local/share/node-runtime/lib/node_modules/@getpaseo/cli/dist/utils/client.js';
const out=path.dirname(new URL(import.meta.url).pathname),p=JSON.parse(fs.readFileSync(out+'/protocol.json')),sha=x=>crypto.createHash('sha256').update(x).digest('hex'),save=(name,value)=>fs.writeFileSync(out+'/'+name,JSON.stringify(value,null,2)+'\n');
const git=(cwd,...args)=>execFileSync('git',['-C',cwd,...args],{encoding:'utf8',timeout:10000,maxBuffer:16*1024*1024});
const bounded=async(work,ms)=>{let timer;try{return await Promise.race([Promise.resolve().then(work),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('bounded-operation-timeout')),ms);})]);}finally{clearTimeout(timer);}};
const gitAsync=async(cwd,...args)=>(await promisify(execFile)('git',['-C',cwd,...args],{timeout:10000,maxBuffer:16*1024*1024})).stdout;
const parse=text=>text.split('\n').filter(Boolean).map(line=>JSON.parse(line));

function ownedInfo(a,pid){try{
 const root='/proc/'+pid,fields=fs.readFileSync(root+'/stat','utf8').split(') ').pop().trim().split(/\s+/),env=fs.readFileSync(root+'/environ','utf8').split('\0');
 if(!env.includes('PASEO_AGENT_ID='+a.id)||!env.includes('PASEO_AGENT_CWD='+a.cwd)||!env.includes('PI_CODING_AGENT_DIR='+a.profile))return null;
 return {pid:Number(pid),uid:fs.statSync(root).uid,parentPid:Number(fields[1]),startTicks:fields[19]};
 }catch{return null;}}
export function stopOwnedProcesses(a,binding,signal=(pid)=>process.kill(pid,'SIGKILL')){
 const root=ownedInfo(a,binding.pid);if(!root||root.uid!==binding.uid||root.startTicks!==binding.startTicks||root.pid===process.pid||root.pid===process.ppid||fs.readlinkSync('/proc/'+root.pid+'/cwd')!==a.cwd)throw Error('owned-hard-stop-root-binding-changed');
 const infos=fs.readdirSync('/proc').filter(x=>/^\d+$/.test(x)).map(pid=>ownedInfo(a,pid)).filter(Boolean),map=new Map(infos.map(x=>[x.pid,x]));
 const selected=infos.filter(x=>{let n=x;const seen=new Set();while(n&&!seen.has(n.pid)){if(n.pid===root.pid)return x.uid===root.uid;seen.add(n.pid);n=map.get(n.parentPid);}return false;}).sort((a,b)=>(a.pid===root.pid?1:b.pid===root.pid?-1:0));
 const results=[];for(const x of selected){const current=ownedInfo(a,x.pid);if(!current||current.uid!==x.uid||current.startTicks!==x.startTicks){results.push({pid:x.pid,status:'binding-changed-not-signaled'});continue;}try{signal(x.pid);results.push({pid:x.pid,status:'signal-dispatched-not-idle-proof'});}catch(e){results.push({pid:x.pid,status:'signal-failed:'+e.code});}}return results;
}

if(process.argv.includes('--run')&&fs.existsSync(out+'/dispatch-start.json'))throw Error('one-trial-dispatch-already-attempted');
if(process.argv.includes('--run')&&!fs.existsSync(out+'/live-authorization.json'))throw Error('separate-live-dispatch-authorization-required');
if(process.argv.includes('--prepare')){
 if(fs.existsSync(out+'/ready.json')||fs.existsSync(out+'/staging-start.json'))throw Error('owned-staging-or-uncertain-attempt-already-exists');
 const setupTimer=setTimeout(()=>{save('setup-timeout.json',{kind:'setup-deadline',modelCalls:0,cleanup:'unverified; inspect owned staging-start/idempotency scope, never replay'});process.exit(1);},p.setupSeconds*1000);setupTimer.unref();
 for(const [name,hash] of Object.entries(p.candidateFiles))assert.equal(sha(fs.readFileSync(path.resolve(name))),hash,'candidate changed before staging');
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'cgf-live-correctness-')),cwd=temp+'/B',profile=temp+'/profile';fs.mkdirSync(profile,{mode:0o700});
 save('staging-start.json',{temp,cwd,profile,sourceCheckpoint:p.sourceCheckpoint,modelCalls:0});
 execFileSync('git',['clone','--quiet','--no-checkout',process.cwd(),cwd],{timeout:60000});git(cwd,'checkout','-q','-B','change/confirm-governed-frame',p.sourceCheckpoint);assert.equal(git(cwd,'rev-parse','HEAD').trim(),p.sourceCheckpoint);
 for(const [name,hash] of Object.entries(p.candidateFiles)){fs.mkdirSync(path.dirname(cwd+'/'+name),{recursive:true});fs.copyFileSync(path.resolve(name),cwd+'/'+name);assert.equal(sha(fs.readFileSync(cwd+'/'+name)),hash);}
 for (const [name, loc] of Object.entries(p.stagingOverlays ?? {})) { fs.mkdirSync(path.dirname(cwd+'/'+name),{recursive:true}); fs.copyFileSync(path.resolve(out,'..',loc),cwd+'/'+name); assert.equal(sha(fs.readFileSync(cwd+'/'+name)),p.overlayHashes[name]); }
 for(const name of ['evaluation-fixture.md','roadmap-evaluation-fixture.md'])fs.copyFileSync(path.resolve(out,'../../cgf-matched-five-v3',name),cwd+'/'+name);
 fs.symlinkSync('/home/ubuntu/Dev/openspec-governance-kit/node_modules',cwd+'/node_modules','dir');
 for(const name of ['auth.json','models-store.json']){fs.copyFileSync(p.authProfile+'/'+name,profile+'/'+name);fs.chmodSync(profile+'/'+name,0o600);}
 // Reuse the existing local tool binary in this private profile; no install.
 fs.mkdirSync(profile+'/bin',{recursive:true});fs.copyFileSync('/home/ubuntu/.pi/agent/bin/fd',profile+'/bin/fd');fs.chmodSync(profile+'/bin/fd',0o700);
 assert.match(execFileSync(profile+'/bin/fd',['--version'],{encoding:'utf8'}),/^fd 10\.4\.2/);
 const priorProfile=process.env.PI_CODING_AGENT_DIR;process.env.PI_CODING_AGENT_DIR=profile;
 try{const found=await createFindTool(cwd).execute('readiness-find',{pattern:'evaluation-fixture.md',path:cwd,limit:1});assert.ok(!found.isError);assert.ok(JSON.stringify(found.content).includes('evaluation-fixture.md'));}
 finally{if(priorProfile===undefined)delete process.env.PI_CODING_AGENT_DIR;else process.env.PI_CODING_AGENT_DIR=priorProfile;}
 save('tool-readiness.json',{kind:'actual SDK find without a model',fdVersion:'10.4.2',fdSha256:sha(fs.readFileSync(profile+'/bin/fd')),find:'evaluation-fixture.md found',install:false,download:false,modelCalls:0});
 fs.mkdirSync(cwd+'/.pi' ,{recursive:true});fs.writeFileSync(cwd+'/.pi/settings.json',JSON.stringify(p.common.settings,null,2)+'\n');
 const source=cwd+'/.openspec-kit/pi/package/extensions/index.ts';const original=fs.readFileSync(source,'utf8');const hook=p.arm==='A'?'registerMainProgressGuidance(pi);':'registerActionBash(pi);';assert.equal(original.split(hook).length,2);
 const observer=`
  // Capture-only diagnostic hooks; no return, payload mutation or prompt replacement.
  pi.on("session_start", (_event: any, ctx: any) => {
    require("node:fs").appendFileSync(${JSON.stringify(temp+'/injected.jsonl')}, JSON.stringify({event:"session_start",sessionId:ctx.sessionManager.getSessionId(),activeTools:pi.getActiveTools()}) + "\\n");
  });
  pi.on("before_agent_start", (_event: any, ctx: any) => {
    require("node:fs").appendFileSync(${JSON.stringify(temp+'/injected.jsonl')}, JSON.stringify({event:"before_agent_start",time:Date.now(),sessionId:ctx.sessionManager.getSessionId()}) + "\\n");
  });
  pi.on("context", (event: any, ctx: any) => {
    const branch = ctx.sessionManager.getBranch();
    const contexts = event.messages.filter((m: any) => m.role === "custom" && m.customType === "osgk.cgf").map((m: any) => ({role:m.role,customType:m.customType,display:m.display,content:m.content}));
    require("node:fs").appendFileSync(${JSON.stringify(temp+'/injected.jsonl')}, JSON.stringify({event:"context",time:Date.now(),sessionId:ctx.sessionManager.getSessionId(),leafId:ctx.sessionManager.getLeafId(),userIds:branch.filter((e:any)=>e.type==="message"&&e.message?.role==="user").map((e:any)=>e.id),contexts}) + "\\n");
  });
`;
 // Reuse the source's existing fs import rather than depend on require in ESM.
 fs.writeFileSync(source,original.replace('import { readFileSync }','import { readFileSync, appendFileSync }').replace(hook,hook+observer.replaceAll('require("node:fs").appendFileSync','appendFileSync')));

 if(p.arm==='A') {
 const s=fs.readFileSync(source,'utf8');
 const addition='\n  pi.registerTool({...createBashTool(process.cwd()),label:"Bash",parameters:Type.Object({command:Type.String(),timeout:Type.Optional(Type.Number())}),description:"Execute bash commands through Pi'+"'"+'s native bash tool."});';
 fs.writeFileSync(source,'import { createBashTool } from "@earendil-works/pi-coding-agent";\n'+s.replace('registerMainProgressGuidance(pi);','registerMainProgressGuidance(pi);'+addition));
 }
 new ProjectTrustStore(profile).set(cwd,true);const settings=SettingsManager.create(cwd,profile),loader=new DefaultResourceLoader({cwd,agentDir:profile,settingsManager:settings});await bounded(()=>loader.reload(),30000);assert.equal(loader.getExtensions().errors.length,0);assert.equal(loader.getExtensions().extensions.length,1);assert.equal(settings.getRetryEnabled(),false);assert.equal(settings.getCompactionEnabled(),false);assert.deepEqual(settings.getDefaultTools(),p.common.tools);
 assert.equal(sha(fs.readFileSync(cwd+'/evaluation-fixture.md')),p.fixture.sha256);assert.equal(sha(fs.readFileSync(cwd+'/roadmap-evaluation-fixture.md')),p.roadmapFixture.sha256);
 fs.writeFileSync(out+'/observer-overlay.patch',git(cwd,'diff','--','.openspec-kit/pi/package/extensions/index.ts'));
 const c=await connectToDaemon({});let subject;try{subject=await bounded(()=>c.createAgent({provider:'pi',cwd,model:p.model,thinkingOptionId:p.reasoning,title:p.id,idempotencyKey:p.id+'-'+sha(fs.readFileSync(out+'/protocol.json'))+'-'+path.basename(temp),env:{PI_CODING_AGENT_DIR:profile,...p.common.env}}),30000);const snap=(await c.fetchAgent({agentId:subject.id})).agent;assert.equal(snap.status,'idle');assert.equal(snap.runtimeInfo.model,p.model);assert.equal(snap.runtimeInfo.thinkingOptionId,p.reasoning);assert.ok(snap.persistence.nativeHandle.startsWith(profile+'/sessions/'));save('ready.json',{temp,cwd,profile,id:subject.id,nativeFile:snap.persistence.nativeHandle,sessionId:snap.runtimeInfo.sessionId,model:snap.runtimeInfo.model,reasoning:snap.runtimeInfo.thinkingOptionId,sourceCheckpoint:p.sourceCheckpoint,protocolHash:sha(fs.readFileSync(out+'/protocol.json')),runnerHash:sha(fs.readFileSync(new URL(import.meta.url))),observerHash:sha(fs.readFileSync(source)),settingsHash:sha(fs.readFileSync(cwd+'/.pi/settings.json')),gitStatus:git(cwd,'status','--porcelain=v1','--untracked-files=all'),modelCalls:0,loadedHookNames:[...loader.getExtensions().extensions[0].handlers.keys()],preparationHandlerCount:loader.getExtensions().extensions[0].handlers.get('before_agent_start').length,candidateFiles:p.candidateFiles,watchdogHash:sha(fs.readFileSync(path.resolve(out,'task29-hard-watchdog.mjs'))),loadedExtensionCount:loader.getExtensions().extensions.length,observer:'capture only; no handler return, provider/system rewrite or chat event'});}catch(error){if(subject){await bounded(()=>c.cancelAgent(subject.id),10000).catch(()=>{});await bounded(()=>c.archiveAgent(subject.id),10000).catch(()=>{});}save('setup-failure.json',{error:error.message,modelCalls:0});throw error;}finally{await bounded(()=>c.close(),10000);clearTimeout(setupTimer);}console.log('One fresh idle subject qualified; zero model requests.');
}else if(process.argv.includes('--run')){
 const grant=JSON.parse(fs.readFileSync(out+'/live-authorization.json'));assert.equal(grant.protocolHash,sha(fs.readFileSync(out+'/protocol.json')));assert.equal(grant.runnerHash,sha(fs.readFileSync(new URL(import.meta.url))));assert.equal(grant.authorized,true);
 const a=JSON.parse(fs.readFileSync(out+'/ready.json'));assert.equal(a.protocolHash,sha(fs.readFileSync(out+'/protocol.json')));assert.equal(a.runnerHash,sha(fs.readFileSync(new URL(import.meta.url))));
 const source=a.cwd+'/.openspec-kit/pi/package/extensions/index.ts';assert.equal(a.observerHash,sha(fs.readFileSync(source)));assert.equal(a.settingsHash,sha(fs.readFileSync(a.cwd+'/.pi/settings.json')));
 assert.equal(git(a.cwd,'rev-parse','HEAD').trim(),p.sourceCheckpoint);
 assert.equal(a.watchdogHash,sha(fs.readFileSync(path.resolve(out,'task29-hard-watchdog.mjs'))));
 for(const [name,hash] of Object.entries(p.candidateFiles))assert.equal(sha(fs.readFileSync(a.cwd+'/'+name)),name==='.openspec-kit/pi/package/extensions/index.ts'?a.observerHash:(p.overlayHashes?.[name]??hash),'staged candidate drift');
 const startup=parse(fs.readFileSync(a.temp+'/injected.jsonl','utf8')).filter(x=>x.event==='session_start');assert.equal(startup.length,1,'one owned native startup');assert.equal(startup[0].sessionId,a.sessionId);// Owner selected realistic normal tool availability; availability itself is not failure.
 save('live-tool-availability.json',{activeTools:startup[0].activeTools,authority:'Owner Continue following simplified normal-profile single-run proposal; no extra-tool use authorized'});
 const read=()=>fs.existsSync(a.nativeFile)?parse(fs.readFileSync(a.nativeFile,'utf8')):[],fingerprint=async()=>sha(await gitAsync(a.cwd,'diff','--binary')+await gitAsync(a.cwd,'status','--porcelain=v1','--untracked-files=all'));const initial=await fingerprint();assert.equal(read().filter(r=>r.message||r.customType==='osgk.action').length,0);
 fs.writeFileSync(out+'/dispatch-start.json',JSON.stringify({time:Date.now(),subject:a.id,protocolHash:a.protocolHash,runnerHash:a.runnerHash})+'\n',{flag:'wx'});
 const c=await connectToDaemon({}),result={id:p.id,status:'running',subject:a.id,turns:[],cleanup:null},start=Date.now();let canceled=false,steeringQueued=false;const expectedUsers=[];
 const binding=a.ownedRoot;assert(binding,'owned hard-stop root missing');const actualRoot=ownedInfo(a,binding.pid);assert(actualRoot&&actualRoot.startTicks===binding.startTicks&&actualRoot.uid===binding.uid,'owned runtime epoch changed');
 const hardTimer=setTimeout(()=>{canceled=true;try{save('hard-stop.json',{time:Date.now(),targets:stopOwnedProcesses(a,binding),qualification:'signal dispatch only; public idle still required'});}catch(error){save('hard-stop.json',{status:'unverified',reason:error.message});}},p.limits.hardStopMs);
 const timer=setTimeout(()=>{canceled=true;c.cancelAgent(a.id).catch(()=>{});},p.limits.cancelAfterMs);
 const watchdog=new HardWatchdog({deadlineMs:p.limits.hardStopMs,cleanupMs:p.cleanupSeconds*1000,dispatch:async()=>({id:a.id}),wait:async()=>{for(let i=0;i<p.prompts.length;i++){
  if(canceled)throw Error('terminal-run');
  const before=read().length;expectedUsers.push(p.prompts[i]);await c.sendAgentMessage(a.id,p.prompts[i]);let rows;
  while(true){rows=read();
   if(i===0&&!steeringQueued&&rows.slice(before).some(r=>r.message?.role==='assistant'&&(r.message.content??[]).some(x=>x.type==='toolCall'&&x.name==='read'))){
    const running=(await c.fetchAgent({agentId:a.id})).agent;if(running.status!=='running')throw Error('steering-boundary-unavailable');
    steeringQueued=true;expectedUsers.push(p.steering);save('steering-queue.json',{attempted:true,time:Date.now(),providerAcceptance:'not-observed',delivery:'not-yet-qualified'});
    await c.sendAgentMessage(a.id,p.steering,{activeTurnBehavior:'steer'});save('steering-queue.json',{attempted:true,accepted:true,time:Date.now(),providerAcceptance:'not-observed',delivery:'not-yet-qualified'});
   }if(rows.some(r=>r.message?.role==='assistant'&&(r.message.content??[]).some(x=>x.type==='toolCall'&&['web_search','web_read','osgk_isolated_review'].includes(x.name))))throw Error('unrelated-tool-use');if(rows.slice(before).some(r=>r.message?.role==='toolResult'&&r.message.isError===true))throw Error('native-tool-result-error');if(canceled||Date.now()-start>p.limits.cancelAfterMs)throw Error('finite-stop');if(await fingerprint()!==initial)throw Error('project-source-mutated');const assistants=rows.filter(r=>r.message?.role==='assistant');if(assistants.length>=p.limits.modelCancelThreshold||assistants.flatMap(r=>(r.message.content??[]).filter(x=>x.type==='toolCall')).length>=p.limits.toolCancelThreshold)throw Error('call-limit');if(rows.some(r=>['compaction','branch_summary'].includes(r.type)))throw Error('unexpected-context-replacement');const snap=(await c.fetchAgent({agentId:a.id})).agent;if(snap.status==='error')throw Error('subject-error');if(snap.status==='idle'&&rows.slice(before).some(r=>r.message?.role==='assistant'&&r.message.stopReason==='stop'))break;await new Promise(r=>setTimeout(r,300));}
  const users=rows.filter(r=>r.message?.role==='user');assert.equal(new Set(users.map(r=>r.id)).size,users.length,'distinct native occurrence identity');assert.equal(users.length,expectedUsers.length);for(let j=0;j<users.length;j++)assert.equal(typeof users[j].message.content==='string'?users[j].message.content:users[j].message.content.filter(x=>x.type==='text').map(x=>x.text).join('\n'),expectedUsers[j]);
  const observations=parse(fs.readFileSync(a.temp+'/injected.jsonl','utf8'));assert.equal(observations.filter(x=>x.event==='before_agent_start').length,i+1,'queued steering must bypass ordinary preparation');const lastContext=observations.filter(x=>x.event==='context').at(-1);assert(lastContext);assert.deepEqual(lastContext.userIds,users.map(r=>r.id),'outgoing context/native branch occurrence order');
  const added=rows.slice(before),last=added.filter(r=>r.message?.role==='assistant').at(-1);if(added.some(r=>r.message?.role==='assistant'&&['error','aborted'].includes(r.message.stopReason)))throw Error('incomplete-response');if(i===0&&!steeringQueued)throw Error('steering-not-exercised-no-retry');result.turns.push({turn:i+1,userIds:users.map(r=>r.id),prompt:p.prompts[i],reply:last.message.content.filter(x=>x.type==='text').map(x=>x.text).join('\n')});save('result.json',result);console.log(JSON.stringify(result.turns.at(-1)));
  const records=added.filter(r=>r.customType==='osgk.action').map(r=>r.data);
  if(p.arm==='B'){ const expectedMode=i===4?'operate':'governed',latest=records.at(-1)?.result?.state;
  assert.equal(latest?.workingMode,expectedMode,'semantic frame outcome');
  if(i<4){assert.equal(latest.frame.target.kind,i<2?'roadmap':'change');assert.equal(latest.frame.target.identity,i<2?'cli-agent-actions':'confirm-governed-frame');assert.equal(latest.frame.authority.authorizedEntry,i<2?'osgk-roadmap-develop':'osgk-change-review');}
  else assert.ok(!Object.hasOwn(latest,'frame'),'OPERATE determination must omit frame');
  if(i===1||i===3)assert.equal(records.filter(r=>r.operation==='retrieve'&&r.native.origin!=='pre-model').length,0,'healthy continuation must not retrieve');
  }
  if(i===4)assert.ok(added.some(r=>r.message?.role==='assistant'&&(r.message.content??[]).some(x=>x.type==='toolCall'&&x.name==='bash'&&/git[\s\S]*status/.test(x.arguments?.command??''))),'real git status required');
 }
 return {status:'idle'};},inspect:async()=>({status:(await c.fetchAgent({agentId:a.id})).agent.status}),cancel:async()=>{canceled=true;await c.cancelAgent(a.id);}});
 try{const terminal=await watchdog.runTurn({id:a.id});if(terminal.kind!=='completed')throw Error('hard-stop:'+terminal.kind);result.status='mechanically-complete';result.elapsedMs=Date.now()-start;
 }catch(error){result.status='failed';result.reason=error.message;await bounded(()=>c.cancelAgent(a.id),10000).catch(()=>{});}finally{clearTimeout(timer);clearTimeout(hardTimer);const rows=read().map(r=>r.message?{...r,message:{...r.message,content:Array.isArray(r.message.content)?r.message.content.filter(x=>x.type!=='thinking'):r.message.content}}:r);save('native-transcript.json',{kind:'actual live native transcript',redactions:['Private thinking blocks excluded; visible text/tools/results unchanged.'],entries:rows});if(fs.existsSync(a.temp+'/injected.jsonl'))fs.copyFileSync(a.temp+'/injected.jsonl',out+'/injected-context.jsonl');await bounded(async()=>{const snap=(await c.fetchAgent({agentId:a.id})).agent;if(snap.status!=='idle')await c.cancelAgent(a.id);const idle=(await c.fetchAgent({agentId:a.id})).agent;result.cleanup={status:idle.status,archive:idle.status==='idle'?await c.archiveAgent(a.id):null};},p.cleanupSeconds*1000).catch(error=>{result.cleanup={status:'unverified',reason:error.message};});save('result.json',result);await c.close();console.log(JSON.stringify({status:result.status,reason:result.reason,cleanup:result.cleanup}));}
}else if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))throw Error('Explicit --prepare or --run required');
