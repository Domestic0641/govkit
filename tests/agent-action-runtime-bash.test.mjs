import './support/git-isolation.mjs';
import {createRequire,syncBuiltinESMExports} from 'node:module';
import assert from 'node:assert/strict';
import test, {after, mock} from 'node:test';
import fs from 'node:fs';
import {mkdtemp,cp,mkdir,writeFile,readFile,rm,symlink,access,realpath,open} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve,dirname} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {execFileSync,spawnSync} from 'node:child_process';
import {loadAction,serveAction,telemetryProjection,actionSourceIdentity} from '../.openspec-kit/lib/agent-action-runtime/action.mjs';
import {validateWorkingStateInput,validateActionInvocation,validatePublicSchemaValue} from '../.openspec-kit/lib/agent-action-runtime/contracts.mjs';
import {instructionSection,instructionPresent,factPresenters} from '../.openspec-kit/lib/agent-action-runtime/template.mjs';
import {targetCatalog,qualifyTarget,qualifySelectedTarget,selectedTargetEvidence,classifyPlacement} from '../.openspec-kit/lib/agent-action-runtime/targets.mjs';
import {familyCatalog,renderAction,renderWithinTurnReminder,withinTurnReminderSource} from '../.openspec-kit/lib/agent-action-runtime/governance-family.mjs';
import {projectHistory} from '../.openspec-kit/lib/agent-action-runtime/working-session.mjs';
import {nativeContext} from '../.openspec-kit/lib/agent-action-runtime/session.mjs';
import {parseReadableYaml,renderReadableYaml} from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';
import {resolveRoute} from '../.openspec-kit/lib/agent-action-runtime/routes.mjs';
import {collectSelectedFacts} from '../.openspec-kit/lib/agent-action-runtime/facts.mjs';
import {renderControlReturnFooter,nestInstructionHeadings} from '../.openspec-kit/lib/agent-action-runtime/render.mjs';
import {root,fixture,isolatedAgentDir,capturedCalls,fsFaults,piRoot,dependencyLinkType,registerActionBash,confirmationFailureDetails,nativeFailureOf,SessionManager,SettingsManager,createBashTool,getAgentDir,loadedSystemPrompt,semantic,returnedFailureBash,harness,beforeTurn,assistantQuestion,nextSerial,count,reminderOnly,compacted,continuityCommand,withShellSettings,assertUnavailable,UNAVAILABLE,crlf} from './support/native-fixture.mjs';

test('missing native context names Pi trust coverage without changing the no-Pi message', async t => {
 const root=await mkdtemp(join(tmpdir(),'osgk-native-trust-')),agent=join(root,'agent'),project=join(root,'workspaces','change');
 await mkdir(project,{recursive:true});await mkdir(agent);t.after(()=>rm(root,{recursive:true,force:true}));
 const noPi='Use the project-trusted Pi/Paseo bash wrapper; native correlation is unavailable.';
 assert.equal((await nativeContext(project,{HOME:root,PI_CODING_AGENT_DIR:agent})).reason,noPi);
 const env={HOME:root,PI_CODING_AGENT_DIR:agent,PI_SESSION_ID:'session'};
 let value=await nativeContext(project,env);assert.match(value.reason,/No saved Pi trust decision covers/);assert.match(value.reason,/\/trust/);
 await writeFile(join(agent,'trust.json'),JSON.stringify({[project]:false}));
 value=await nativeContext(project,env);assert.match(value.reason,/saved trust decision declines/);assert.match(value.reason,/Do not edit trust\.json/);
 await writeFile(join(agent,'trust.json'),JSON.stringify({[project]:true}));
 assert.match((await nativeContext(project,env)).reason,/extension did not load or bind/);
 await writeFile(join(agent,'trust.json'),'invalid');
 assert.equal((await nativeContext(project,env)).reason,noPi+' Pi trust could not be checked.');
 await writeFile(join(agent,'trust.json'),JSON.stringify({}));await writeFile(join(agent,'settings.json'),JSON.stringify({defaultProjectTrust:'always'}));
 assert.match((await nativeContext(project,env)).reason,/Pi trust covers/);
});

test('ordinary native bash round trip records typed result and one-call continuation',async()=>{
 const h=harness();
 const initial=await h.call();assert.ifError(initial.error);assert.equal(initial.result.details.osgk.kind,'instructions-served');
 assert.equal(initial.record.result.determination,null);
 assert.match(initial.result.content[0].text,/Working mode:\*\* not established/);
 const establish=await h.call('establish',semantic('governed'));assert.ifError(establish.error);
 assert.equal(establish.result.details.osgk.historyRecorded,true);
 const output=establish.result.content[0].text;
 assert.ok(output.indexOf('## Command result')<output.indexOf('## Selected action'));
 assert.ok(output.indexOf('## Selected action')<output.indexOf('## Agent instructions'));
 assert.ok(output.indexOf('History recorded: true')<output.indexOf('## Selected action'));
 assert.ok(output.indexOf('semantically validated')<output.indexOf('## Selected action'));
 assert.ok(!output.slice(output.indexOf('## Agent instructions')).includes('Referenced rules:'));
 assert.ok(!output.includes('Authority evidence:'));
 assert.equal(establish.record.result.determination.workingMode,'governed');
 assert.ok(Buffer.byteLength(JSON.stringify(establish.record))<=64*1024);
 const continued=await h.call();assert.ifError(continued.error);
 assert.match(continued.result.content[0].text,/## Selected action\n\ngovernance.continue-frame/);
 assert.equal(continued.record.result.kind,'instructions-served');
 assert.equal(continued.record.result.semanticApplicability,'not-recorded');
 assert.equal(continued.record.result.determination,null);
 assert.equal(continued.record.priorDeterminationRef.invocationId,establish.record.invocationId);
 assert.ok(!JSON.stringify(continued.record).includes('Synthetic persistence fixture'));
 assert.ok(!h.manager.buildSessionContext().messages.some(m=>m.customType==='osgk.action'));
 const reopened=SessionManager.open(h.manager.getSessionFile());
 assert.ok(reopened.getBranch().some(e=>e.customType==='osgk.action'));
});

test('compact limits and optional telemetry exclude private payload without network dependency',async(t)=>{
 const h=harness();const call=await h.call('establish',semantic('governed'));
 const projection=await telemetryProjection(call.record);
 assert.equal(projection.schema,'osgk-action-telemetry/v1');
 assert.ok(!JSON.stringify(projection).includes(fixture));
 assert.ok(!JSON.stringify(projection).includes('Synthetic fixture owner direction'));
 assert.equal((await telemetryProjection({bad:'record'})).available,false);
 assert.throws(()=>validateActionInvocation({...call.record,inputs:{determination:{...call.record.result.determination,frame:{...call.record.result.determination.frame,authority:{...call.record.result.determination.frame.authority,provenance:['x'.repeat(65536)]}}}}}));
 const envelope={schema:'osgk-pi-action-context/v1',piVersion:'0.84.4',sessionId:h.manager.getSessionId(),sessionFile:h.manager.getSessionFile(),headerId:h.manager.getHeader().id,toolCallId:'fixture-valid-call',cwd:fixture,leafId:null,ancestors:[],eventReason:'fixture',forceFreshContext:false,history:null,paseoAgent:null};
 assert.equal((await nativeContext(fixture,{OSGK_PI_ACTION_CONTEXT:JSON.stringify(envelope)})).verified,true);
 assert.equal((await nativeContext(fixture,{OSGK_PI_ACTION_CONTEXT:JSON.stringify({...envelope,cwd:'/another'})})).verified,false);
 const mismatchEnvelope=JSON.stringify({...envelope,cwd:isolatedAgentDir});
 const mismatch=await nativeContext(fixture,{OSGK_PI_ACTION_CONTEXT:mismatchEnvelope});
 assert.equal(mismatch.verified,false);
 assert.deepEqual(mismatch.checkoutMismatch,{sessionCwd:await realpath(isolatedAgentDir),root:fixture});
 assert.equal(mismatch.reason,`Checkout mismatch: this session is bound to ${await realpath(isolatedAgentDir)}, but this command ran in ${fixture}. Re-run governance commands from ${await realpath(isolatedAgentDir)}; keep worktree work in the worktree by command working directory.`);
 const malformed=await nativeContext(fixture,{OSGK_PI_ACTION_CONTEXT:JSON.stringify({...envelope,cwd:isolatedAgentDir,headerId:'wrong'})});
 assert.equal(malformed.reason,'Unverified native identity or worktree; establish fresh.');
 assert.equal(malformed.checkoutMismatch,undefined);
 const {runConfirmFrame}=await import('../.openspec-kit/config/agent-actions/governance/command.mjs');
 const rendered=await runConfirmFrame(['retrieve'],fixture,()=>assert.fail('retrieve reads no state'),{native:mismatch});
 assert.ok(rendered.renderedAgent.includes('History recorded: false. '+mismatch.reason));
 const transport=await mkdtemp(join(tmpdir(),'cgf-mismatch-'));
 const previousContext=process.env.OSGK_PI_ACTION_CONTEXT,previousTransport=process.env.OSGK_PI_CONFIRMATION_TRANSPORT;
 try {
  process.env.OSGK_PI_ACTION_CONTEXT=mismatchEnvelope;
  process.env.OSGK_PI_CONFIRMATION_TRANSPORT=transport;
  const {beginConfirmationAttempt}=await import('../.openspec-kit/lib/agent-action-runtime/interfaces.mjs');
  await assert.rejects(beginConfirmationAttempt(fixture),error=>{
   assert.equal(error.message,'osgk-confirmation-transport-unqualified');
   assert.equal(error.code,'osgk-confirmation-transport-unqualified');
   assert.equal(error.fix,mismatch.reason);
   return true;
  });
  assert.deepEqual(fs.readdirSync(transport),[]);
 } finally {
  if(previousContext===undefined)delete process.env.OSGK_PI_ACTION_CONTEXT;else process.env.OSGK_PI_ACTION_CONTEXT=previousContext;
  if(previousTransport===undefined)delete process.env.OSGK_PI_CONFIRMATION_TRANSPORT;else process.env.OSGK_PI_CONFIRMATION_TRANSPORT=previousTransport;
  await rm(transport,{recursive:true,force:true});
 }

 if(process.platform==='win32'){t.skip('60 KB CLI argument exceeds Windows process command-line limit; object bounds above remain checked, oversized native-shell cases require a supporting host');return;}
 const large=await h.call('establish',{workingMode:'governed',frame:{...semantic('governed').frame,authority:{...semantic('governed').frame.authority,provenance:['x'.repeat(60000)]}}});
 assert.ifError(large.error);
 assert.equal(large.result.details.osgk.determination.workingMode,'governed');
 assert.equal(large.result.details.osgk.historyRecorded,false);
 const beforeCount=h.manager.getBranch().filter(e=>e.customType==='osgk.action').length;
 const oversized=semantic('governed');oversized.frame.authority.provenance=['x'.repeat(65536)];
 const rejected=await h.call('establish',oversized);assert.ok(rejected.error);assert.equal(rejected.record,undefined);
 assert.match(rejected.error.message,/action-entry-too-large/);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.action').length,beforeCount,'oversized argv refuses before a new native append');
});

test('native disk failure and deferred persistence disclose ambiguity without invalidating current judgment',async()=>{
 const h=harness();
 await writeFile(join(fixture,'blocked-store-parent'),'Synthetic blocked native storage');
 h.manager.sessionFile=join(fixture,'blocked-store-parent/session.jsonl');
 const result=await h.call('establish',semantic('operate'));
 assert.ifError(result.error);
 assert.equal(result.result.details.osgk.determination.workingMode,'operate');
 assert.equal(result.result.details.osgk.historyRecorded,'unknown');
 assert.match((await h.call()).result.content[0].text,/## Selected action\n\ngovernance.establish-frame/);
 const deferredManager=SessionManager.create(fixture,join(fixture,'deferred-native'));
 deferredManager.appendCustomEntry('osgk.fixture',{synthetic:true});
 await assert.rejects(access(deferredManager.getSessionFile()),/ENOENT/);
 assert.ok(deferredManager.getBranch().some(e=>e.customType==='osgk.fixture'));
});

test('public native bash cancellation terminates a disposable child without a model',{skip:process.platform==='win32'?'POSIX $$ and kill(pid,0) cannot prove native child absence on Windows':false},async()=>{
 const h=harness(),controller=new AbortController();
 const pidPath=join(fixture,'native-stop.pid');
 const started=Date.now();
 const pending=h.tool.execute('native-stop-fixture',{command:`printf '%s' "$$" > '${pidPath}'; exec sleep 30`,timeout:5},controller.signal,undefined,h.ctx);
 for(let i=0;i<100;i++){try{await access(pidPath);break;}catch{await new Promise(resolve=>setTimeout(resolve,10));}}
 controller.abort();
 await assert.rejects(pending,/Command aborted/);
 const pid=Number(await readFile(pidPath,'utf8'));
 const abortedAt=Date.now();
 for(let gone=false;!gone;){
  try{process.kill(pid,0);}catch(error){assert.match(String(error),/ESRCH/);gone=true;}
  if(!gone){
   assert.ok(Date.now()-abortedAt<2000,`child ${pid} still running ${Date.now()-abortedAt} ms after cancellation`);
   await new Promise(resolve=>setTimeout(resolve,10));
  }
 }
 assert.ok(Date.now()-started<5000);
});

test('pre-model first-request context has truthful origin and fresh/direct/healthy behavior',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'}, h.ctx);
 const initial=await beforeTurn(h);
 assert.match(initial.message.content,/governance.establish-frame/);
 assert.match(initial.message.content,/AGENTS\.md#submission/);
 assert.doesNotMatch(initial.message.content,/--state <JSON>/);
 const auto=h.manager.getBranch().filter(e=>e.customType==='osgk.action').at(-1).data;
 assert.equal(auto.native.origin,'pre-model');assert.ok(auto.native.deliveryId);assert.ok(!Object.hasOwn(auto.native,'toolCallId'));
 assert.equal(auto.result.semanticApplicability,'not-recorded');
 assert.equal(h.manager.getBranch().filter(e=>e.message?.role==='toolResult').length,0);
 assert.equal((await h.call('establish',semantic('governed'))).record.result.determination.workingMode,'governed');
 const healthy=await beforeTurn(h,'Continue');assert.match(healthy.message.content,/governance.continue-frame/);
 assert.ok(healthy.message.content.includes("AGENTS.md#submission"));
 assert.match(healthy.message.content,/governance.confirm-frame establish/);
 const all=h.manager.buildSessionContext().messages;
 const filtered=(await h.events.get('context')({messages:all},h.ctx)).messages;
 assert.equal(filtered.filter(m=>JSON.stringify(m.content).includes('Governance context for this response')).length,0,'no reminder within the turn');
 assert.equal(all.filter(m=>m.customType==='osgk.cgf').length,0);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-delivery').length,2);
 assert.deepEqual(filtered,all.filter(m=>m.customType!=='osgk.cgf'),'outgoing messages equal native messages');
 const changed=await h.call('establish',semantic('operate'));assert.ifError(changed.error);
 assert.match((await beforeTurn(h,'Continue operating')).message.content,/governance.continue-frame/);
 const reopened=harness({existingManager:SessionManager.open(h.manager.getSessionFile())});reopened.events.get('session_start')({reason:'startup'}, reopened.ctx);
 assert.match((await beforeTurn(reopened)).message.content,/governance.continue-frame/);
});

test('natural answers get ordinary qualification with no consumption records after failure or interruption',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);await beforeTurn(h);assistantQuestion(h);
 const n=h.manager.getBranch().filter(e=>e.customType==='osgk.action').length;
 assert.match((await beforeTurn(h,'target-a')).message.content,/governance.establish-frame/);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.action').length,n+1);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-question-consumed').length,0);
 assert.equal((await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx)).messages.filter(m=>m.customType==='osgk.cgf').length,0);
 assert.ok((await h.call('establish',{workingMode:'unknown'})).error);
 assert.match((await beforeTurn(h,'Try again')).message.content,/governance.establish-frame/);
 const interrupted=harness();interrupted.events.get('session_start')({reason:'startup'},interrupted.ctx);await beforeTurn(interrupted);assistantQuestion(interrupted);
 await interrupted.events.get('before_agent_start')({prompt:'answer before native append'},interrupted.ctx);
 assert.match((await beforeTurn(interrupted,'after interruption')).message.content,/governance.establish-frame/);
});

test('real Pi SDK delivers CGF before first stream request and removes only old injected context',async()=>{
 const {createAgentSession,DefaultResourceLoader,ModelRuntime,SettingsManager}=await import(pathToFileURL(join(piRoot,'dist/index.js')).href);
 const agentDir=await mkdtemp(join(tmpdir(),'cgf-sdk-agent-'));
 const runtime=await ModelRuntime.create({authPath:join(agentDir,'auth.json'),modelsPath:join(agentDir,'models.json'),modelsStorePath:join(agentDir,'store.json'),allowModelNetwork:false});
 await runtime.setRuntimeApiKey('anthropic','synthetic-no-network-test-key');
 const model=runtime.getModel('anthropic','claude-opus-4-5');assert.ok(model);
 const settings=SettingsManager.inMemory({retry:{enabled:false},compaction:{enabled:false},packages:[]});
 const manager=SessionManager.create(fixture,join(agentDir,'sessions'));
 let failReceipt=false;
 const privateFactory=pi=>registerActionBash({...pi,appendEntry:(type,data)=>{if(failReceipt&&type==='osgk.cgf-delivery')throw Error('Synthetic refused projection receipt');pi.appendEntry(type,data);}});
 const loader=new DefaultResourceLoader({cwd:fixture,agentDir,settingsManager:settings,noExtensions:true,noSkills:true,noContextFiles:false,noPromptTemplates:true,noThemes:true,extensionFactories:[privateFactory]});
 await loader.reload();
 const {session}=await createAgentSession({cwd:fixture,agentDir,model,modelRuntime:runtime,settingsManager:settings,sessionManager:manager,resourceLoader:loader,tools:['read','bash'],thinkingLevel:'off'});
 const errors=[];await session.bindExtensions({onError:error=>errors.push(error)});
 const requests=[],messageEvents=[];let toolStep=null;
 session.subscribe(event=>{if(['message_start','message_end'].includes(event.type))messageEvents.push(event.message);});
 session.agent.streamFunction=(requested,context)=>{
  requests.push(JSON.parse(JSON.stringify(context)));
  const native=manager.getBranch();
  assert.ok(native.some(e=>e.customType==='osgk.action'&&e.data.native.origin==='pre-model'));
  const tools=[{type:'toolCall',id:'synthetic-read-boundary',name:'read',arguments:{path:'AGENTS.md'}},{type:'toolCall',id:'synthetic-state-boundary',name:'bash',arguments:{command:'./osgk governance.confirm-frame establish --mode read-only'}}];
  const tool=toolStep!==null?tools[toolStep++]:null;
  const message={role:'assistant',api:requested.api,provider:requested.provider,model:requested.id,content:tool?[tool]:[{type:'text',text:'Synthetic bounded response; no model dispatch.'}],stopReason:tool?'toolUse':'stop',timestamp:Date.now(),usage:{input:0,output:0,cacheRead:0,cacheWrite:0,totalTokens:0,cost:{input:0,output:0,cacheRead:0,cacheWrite:0,total:0}}};
  return {[Symbol.asyncIterator]:async function*(){yield {type:'done',reason:'stop',message};},result:async()=>message};
 };
 try {
  await session.prompt('Synthetic first input');await session.prompt('Synthetic next input');
  assert.equal(errors.length,0);assert.equal(requests.length,2,JSON.stringify(session.messages.at(-1)));
  for(const request of requests) assert.equal(request.messages.filter(m=>m.role==='user'&&Array.isArray(m.content)&&m.content.some(c=>c.type==='text'&&c.text.includes('Automatic pre-model Governance context'))).length,1);
  const branch=manager.getBranch();assert.equal(branch.filter(e=>e.type==='custom_message'&&e.customType==='osgk.cgf').length,0);
  assert.equal(branch.filter(e=>e.customType==='osgk.cgf-delivery').length,2);
  assert.ok(!messageEvents.some(m=>m.role==='custom'));
  assert.ok(!session.messages.some(m=>m.role==='custom'&&m.customType==='osgk.cgf'));
  const prepIndex=branch.findIndex(e=>e.customType==='osgk.action');const ownerIndex=branch.findIndex(e=>e.type==='message'&&e.message.role==='user');assert.ok(prepIndex<ownerIndex);
  assert.equal(branch.filter(e=>e.message?.role==='toolResult').length,0);
  const offset=requests.length;toolStep=0;
  await session.prompt('Synthetic bounded inspection. Restriction: no project mutation.');toolStep=null;
  const toolRequests=requests.slice(offset);assert.equal(toolRequests.length,3);
  const dynamicCount=request=>request.messages.filter(m=>m.role==='user'&&Array.isArray(m.content)&&m.content.some(c=>c.type==='text'&&c.text.includes('Automatic pre-model Governance context'))).length;
  assert.deepEqual(toolRequests.map(dynamicCount),[1,0,0],'one complete body at first request, zero complete bodies after tools');
  const reminderCount=request=>request.messages.filter(m=>m.role==='user'&&JSON.stringify(m.content).includes('Governance context for this response')).length;
  assert.deepEqual(toolRequests.map(reminderCount),[0,0,0],'later requests carry no injected reminder');
  const policy=await readFile(join(fixture,'.openspec-kit/templates/agents-block.md'),'utf8');
  for(const request of toolRequests) {
   for(const anchor of ['frame-decision-rules','working-mode-guidance'])assert.ok(instructionPresent(request.systemPrompt,instructionSection(policy,anchor,true)),'actual SDK stream context retains loaded canonical kernel');
   assert.ok(JSON.stringify(request.messages).includes('Restriction: no project mutation.'));
  }
  assert.ok(toolRequests[2].messages.some(m=>m.role==='toolResult'&&m.toolCallId==='synthetic-state-boundary'&&!m.isError&&JSON.stringify(m.content).includes('READ-ONLY')),'current validated mode result remains in actual third request');
  assert.equal(manager.getBranch().filter(e=>e.customType==='osgk.cgf-delivery').length,3,'tools introduce no second receipt');
  failReceipt=true;await session.prompt('Synthetic receipt failure');
  assert.equal(requests.length,6);assertUnavailable(JSON.stringify(requests.at(-1)),'osgk-automatic-preparation-unavailable');
  assert.ok(!messageEvents.some(m=>m.role==='custom'));
  assert.ok(!manager.buildSessionContext().messages.some(m=>m.role==='custom'&&m.customType==='osgk.cgf'));
  failReceipt=false;
  const priorRequests=requests.length;
  const priorAssemblies=manager.getBranch().filter(e=>e.customType==='osgk.action'&&e.data.native.origin==='pre-model').length;
  const originalStream=session.agent.streamFunction;let queued=false;
  session.agent.streamFunction=(requested,context)=>{
   if(!queued){queued=true;session.steer('Synthetic delivered restriction: no mutation.');}
   return originalStream(requested,context);
  };
  await session.prompt('Synthetic active-run steering fixture');
  assert.equal(requests.length,priorRequests+2,'direct steering produces another request without a new ordinary prompt');
  assert.equal(manager.getBranch().filter(e=>e.customType==='osgk.action'&&e.data.native.origin==='pre-model').length,priorAssemblies+2,'ordinary input and delivered steer each assemble once');
  assert.ok(JSON.stringify(requests.at(-1)).includes('Synthetic delivered restriction: no mutation.'));
  assert.ok(JSON.stringify(requests.at(-1)).includes('Automatic pre-model Governance context'));
  assert.equal(errors.length,0);
  if(process.env.CGF_VISIBILITY_PATH)await writeFile(process.env.CGF_VISIBILITY_PATH,JSON.stringify({kind:'Real Pi SDK with synthetic stream; no model request',requests,messageEvents,historyMessages:manager.buildSessionContext().messages,receipts:manager.getBranch().filter(e=>e.customType==='osgk.cgf-delivery')},null,2)+'\n');
 } finally {session.dispose();await rm(agentDir,{recursive:true,force:true});}
});

test('injected and manual confirmation have exact semantic parity at matched native baselines',async()=>{
 const pairs=[];
 for(const mode of ['fresh','governed','operate','direct','read-only']) {
  const h=harness();h.events.get('session_start')({reason:'startup'}, h.ctx);
  if(mode!=='fresh')assert.ifError((await h.call('establish',semantic(mode))).error);
  const leaf=h.manager.getLeafId();const baseline=h.manager.getBranch().map(e=>e.id);
  const manual=await h.call();assert.ifError(manual.error);
  h.manager.branch(leaf);
  assert.deepEqual(h.manager.getBranch().map(e=>e.id),baseline);
  const injected=await beforeTurn(h,'Synthetic parity input; no model or authentic approval.');
  const auto=h.manager.getBranch().filter(e=>e.customType==='osgk.action').at(-1).data;
  const manualText=manual.result.content[0].text, injectedText=injected.message.content;
  if(mode!=='fresh') {
   assert.ok(manualText.includes('AGENTS.md#submission'),'thin context references canonical typed submission');
   assert.ok(!manualText.includes('Confirmation submission contract'));
   assert.ok(!manualText.includes('### Governed target candidates'));
   assert.match(manualText,/governance.confirm-frame establish/,'thin context directs on-demand preparation');
  }
  const pair={mode,sessionId:h.manager.getSessionId(),baselineLeaf:leaf,baselineAncestors:baseline,
   manual:{command:'./osgk governance.confirm-frame',text:manualText,invocation:manual.record},
   injected:{text:injectedText,invocation:auto},redactions:[],kind:'synthetic native fixture; actual CLI and hook execution; no model'};
  pairs.push(pair);
  if(process.env.CGF_PARITY_PATH)await writeFile(process.env.CGF_PARITY_PATH,JSON.stringify({sourceCheckpoint:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),fixtureCommit:execFileSync('git',['rev-parse','HEAD'],{cwd:fixture,encoding:'utf8'}).trim(),pairs},null,2)+'\n');
  // Only this exact transport label and the single truthful recording line may
  // differ. Do not scrape arbitrary prefixes or normalize instruction content.
  const label='Automatic pre-model Governance context (not a tool invocation).\n\n';
  assert.ok(injectedText.startsWith(label),'transport prefix contains extra semantic guidance');
  const recording=text=>{
   const lines=text.split('\n');const indices=lines.flatMap((line,i)=>line.startsWith('History recorded: ')?[i]:[]);
   assert.equal(indices.length,1);const i=indices[0];assert.ok(i<lines.indexOf('## Selected action'));
   assert.ok(lines[i].startsWith('History recorded: true. '));
   const reason=lines[i];lines.splice(i,1);return {semantic:lines.join('\n'),reason};
  };
  const a=recording(manualText),b=recording(injectedText.slice(label.length));
  assert.equal(a.reason,'History recorded: true. Entry visible in native memory; Pi may defer disk persistence.');
  assert.equal(b.reason,'History recorded: true. Preparation visible in native memory; model-bound projection is separate, not provider acceptance or disk durability.');
  assert.deepEqual(auto.route,manual.record.route);
  assert.deepEqual(auto.output,manual.record.output);
  assert.deepEqual(auto.priorDeterminationRef,manual.record.priorDeterminationRef);
  assert.equal(b.semantic,a.semantic,'all command/state/action/instructions/facts/rules must match');
  assert.equal(manual.record.sourceIdentity,auto.sourceIdentity);
  assert.deepEqual(auto.result.state,manual.record.result.state);
  assert.deepEqual(auto.facts.map(({observedAt,...fact})=>fact),manual.record.facts.map(({observedAt,...fact})=>fact));
  pair.receipts=h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-delivery').map(e=>e.data);
  pair.metadataDifferences={recordingLines:[a.reason,b.reason],nativeOrigin:[manual.record.native,auto.native],invocationIdentity:'invocationId and creation timestamps',observationTimes:'observedAt differs; definition and value hashes equal',receipt:'injection alone records a bounded request-projection receipt'};
  assert.equal(h.manager.getBranch().filter(e=>e.type==='custom_message'&&e.customType==='osgk.cgf').length,0);
  if(process.env.CGF_PARITY_PATH)await writeFile(process.env.CGF_PARITY_PATH,JSON.stringify({sourceCheckpoint:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),fixtureCommit:execFileSync('git',['rev-parse','HEAD'],{cwd:fixture,encoding:'utf8'}).trim(),pairs},null,2)+'\n');
 }
});


// A turn can make several requests. Successful tool validation supersedes the
// initial preparation even when native append is uncertain; retrieval alone does not.
