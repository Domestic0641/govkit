import './support/git-isolation.mjs';
import {createRequire,syncBuiltinESMExports} from 'node:module';
import assert from 'node:assert/strict';
import test, {after, mock} from 'node:test';
import fs from 'node:fs';
import {mkdtemp,cp,mkdir,writeFile,readFile,rm,symlink,access,realpath,open} from 'node:fs/promises';
const UNAVAILABLE=/Automatic Governance instructions are unavailable \((osgk-[a-z-]+)(?:: ([a-z-]+))?\)/;
// Delivered failures name their real code and, for binding changes, cause.
const assertUnavailable=(text,code,cause,message)=>{const m=UNAVAILABLE.exec(String(text));assert.ok(m,message??'no delivered failure');assert.equal(m[1],code,message);if(cause)assert.equal(m[2],cause,message);};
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

const capturedCalls=[];
const root=resolve('.');
const fixture=await realpath(await mkdtemp(join(tmpdir(),'cgf-native-')));
const previousAgentDir=process.env.PI_CODING_AGENT_DIR;
const isolatedAgentDir=join(fixture,'isolated-agent');
await mkdir(isolatedAgentDir);
process.env.PI_CODING_AGENT_DIR=isolatedAgentDir;
after(async()=>{
 if(previousAgentDir===undefined)delete process.env.PI_CODING_AGENT_DIR;
 else process.env.PI_CODING_AGENT_DIR=previousAgentDir;
 if(process.env.CGF_FIXTURE_BUNDLE_PATH) execFileSync('git',['bundle','create',process.env.CGF_FIXTURE_BUNDLE_PATH,'HEAD'],{cwd:fixture});
 if(process.env.CGF_CAPTURE_PATH) await writeFile(process.env.CGF_CAPTURE_PATH,JSON.stringify({schema:'cgf-native-fixture-capture/v1',kind:'non-model SDK fixtures with synthetic native tool results and authored direction',fixtureCommit:execFileSync('git',['rev-parse','HEAD'],{cwd:fixture,encoding:'utf8'}).trim(),calls:capturedCalls},null,2)+'\n');
 await rm(fixture,{recursive:true,force:true});
});
await cp(join(root,'.openspec-kit'),join(fixture,'.openspec-kit'),{recursive:true});
await cp(join(root,'osgk'),join(fixture,'osgk'));
await cp(join(root,'AGENTS.md'),join(fixture,'AGENTS.md'));
await cp(join(root,'.agents'),join(fixture,'.agents'),{recursive:true});
for(const id of ['confirm-governed-frame','target-a']) {
 await mkdir(join(fixture,'openspec/changes',id),{recursive:true});
 await writeFile(join(fixture,'openspec/changes',id,'.openspec.yaml'),'schema: spec-driven\n');
}
for(const [kind,path] of [['roadmap','roadmaps/strategy/roadmap.md'],['improvement','improvements/features/opportunity/improvement.md']]) {
 await mkdir(dirname(join(fixture,path)),{recursive:true});await writeFile(join(fixture,path),'# '+kind+'\n');
}
execFileSync('git',['init','-b','change/confirm-governed-frame'],{cwd:fixture,stdio:'ignore'});
execFileSync('git',['add','.'],{cwd:fixture});
execFileSync('git',['commit','-m','Disposable non-model CGF fixture'],{cwd:fixture,stdio:'ignore'});
// Resolve this checkout's installed dependencies, not the primary checkout's.
const piRoot=resolve(dirname(fileURLToPath(import.meta.resolve('@earendil-works/pi-coding-agent'))),'..');
const typeboxRoot=resolve(dirname(createRequire(join(piRoot,'package.json')).resolve('typebox')),'..');
const dependencyLinkType=process.platform==='win32'?'junction':'dir';
await mkdir(join(fixture,'node_modules','@earendil-works'),{recursive:true});
await symlink(piRoot,join(fixture,'node_modules/@earendil-works/pi-coding-agent'),dependencyLinkType);
await symlink(typeboxRoot,join(fixture,'node_modules/typebox'),dependencyLinkType);
const {createJiti}=await import(pathToFileURL(join(piRoot,'node_modules/jiti/lib/jiti.mjs')).href);
// Install before Jiti imports the extension so its named fs imports see the
// interceptor. Faults are enabled only around one native command below.
let continuityFsFault=null;
let settingsReadFault=null, settingsTransports=null;
const nativeMkdtempSync=fs.mkdtempSync;
mock.method(fs,'mkdtempSync',function(prefix,...args) {
 const directory=nativeMkdtempSync.call(this,prefix,...args);
 if(settingsTransports&&String(prefix).includes('osgk-confirmation-'))settingsTransports.push(directory);
 return directory;
});
const nativeReadFileSync=fs.readFileSync, nativeReaddirSync=fs.readdirSync;
mock.method(fs,'readFileSync',function(path,...args) {
 if(String(path)===settingsReadFault)throw Object.assign(new Error('Synthetic private settings EACCES'),{code:'EACCES'});
 if(continuityFsFault && /[\\/]pi-bash-[^\\/]+\.log$/.test(String(path))) {
  continuityFsFault.overflowReads++;continuityFsFault.outputPaths.add(String(path));
  throw Object.assign(new Error('Synthetic overflow EACCES'),{code:'EACCES'});
 }
 return nativeReadFileSync.call(this,path,...args);
});
mock.method(fs,'readdirSync',function(path,...args) {
 if(continuityFsFault && /[\\/]osgk-confirmation-[^\\/]+$/.test(String(path))) {
  continuityFsFault.directories.add(String(path));
  if(continuityFsFault.discovery && continuityFsFault.discoveryFailures++===0) throw Object.assign(new Error('Synthetic discovery EACCES'),{code:'EACCES'});
 }
 return nativeReaddirSync.call(this,path,...args);
});
syncBuiltinESMExports();
after(()=>{mock.restoreAll();syncBuiltinESMExports();});
const {registerActionBash,confirmationFailureDetails,nativeFailureOf}=await createJiti(import.meta.url).import(join(fixture,'.openspec-kit/pi/package/extensions/index.ts'));
const {SessionManager,SettingsManager,createBashTool,getAgentDir}=await import(pathToFileURL(join(piRoot,'dist/index.js')).href);
const loadedSystemPrompt=await readFile(join(fixture,'AGENTS.md'),'utf8');
let serial=0;
const semantic=mode=>mode==='governed'?{workingMode:mode,frame:{target:{kind:'change',identity:'confirm-governed-frame'},authority:{authorizedEntry:'osgk-change-execute',provenance:['Synthetic fixture owner direction; not authentic approval.']}}}:{workingMode:mode};
// Converts Pi 0.84.4's thrown non-zero exit into Pi 1.x's returned `isError` result.
const returnedFailureBash=(cwd,options)=>{
 const native=createBashTool(cwd,options);
 return {...native,async execute(...args) {
  try {return await native.execute(...args);}
  catch(error) {if(/Command exited with code \d+$/.test(error.message))return {content:[{type:'text',text:error.message}],isError:true,details:{wrapped:'details'},structuredContent:{wrapped:'structuredContent'}};throw error;}
 }};
};
function harness({appendFailure=false,ephemeral=false,existingManager=null,projectTrusted=true,returnedFailure=false}={}) {
 const manager=existingManager??(ephemeral?SessionManager.inMemory(fixture):SessionManager.create(fixture,join(fixture,'sessions-'+(++serial))));
 if(!ephemeral) manager.appendMessage({role:'assistant',content:[{type:'text',text:'Synthetic persistence fixture; no model.'}],api:'openai-responses',provider:'fixture',model:'fixture',usage:{input:0,output:0,cacheRead:0,cacheWrite:0,totalTokens:0,cost:{input:0,output:0,cacheRead:0,cacheWrite:0,total:0}},stopReason:'stop',timestamp:Date.now()});
 const events=new Map(),tools=new Map();
 registerActionBash({on:(name,fn)=>events.set(name,fn),registerTool:tool=>tools.set(tool.name,tool),appendEntry:(type,data)=>{const failure=typeof appendFailure==='function'?appendFailure(type):appendFailure;if(failure===true)throw Error('Synthetic refused native append');manager.appendCustomEntry(type,data);if(failure==='after')throw Error('Synthetic listener failure after append');}},returnedFailure?returnedFailureBash:undefined);
 const ctx={cwd:fixture,sessionManager:manager,getSystemPrompt:()=>loadedSystemPrompt,isProjectTrusted:()=>projectTrusted};
 return {manager,events,tool:tools.get('bash'),ctx,async call(operation='',value,options={}) {
   const id='native-fixture-call-'+(++serial);
   const quote=value=>"'"+String(value).replaceAll("'", "'\"'\"'")+"'";
   const flags=value===undefined?[]:['--mode',value.workingMode];
   if(value?.frame) {
    flags.push('--target',value.frame.target.identity,'--entry',value.frame.authority.authorizedEntry,'--provenance',value.frame.authority.provenance.join('\n'));
    if(value.frame.target.roadmap)flags.push('--roadmap',value.frame.target.roadmap);
   }
   const command=`./osgk governance.confirm-frame ${operation} ${flags.map(quote).join(' ')}${options.suffix??''}`;
   let result,error;
   try {result=await this.tool.execute(id,{command,timeout:process.platform==='win32'?30:10},undefined,undefined,ctx);}catch(e){error=e;}
   let terminalPersistenceFailure=null;
   if(!options.lostResult) {
     try {manager.appendMessage({role:'toolResult',toolCallId:id,toolName:'bash',content:[{type:'text',text:result?.content?.[0]?.text??error?.message??''}],isError:Boolean(error)||result?.isError===true,timestamp:Date.now()});}
     catch(failure) {terminalPersistenceFailure=failure.code??failure.message;}
   }
   capturedCalls.push({toolCallId:id,operation:operation||'retrieve',authoredInput:value??null,syntheticAppendFailure:appendFailure,terminalPersistenceFailure,syntheticSourceDrift:Boolean(options.sourceDrift),invocationRecord:manager.getBranch().filter(e=>e.type==='custom'&&e.customType==='osgk.action'&&e.data?.native?.toolCallId===id).at(-1)?.data??null,terminalResultOmitted:Boolean(options.lostResult),stdout:result?.content?.[0]?.text??'',error:error?.message??null,structuredResult:result?.details?.osgk??error?.osgk??null});
   return {id,result,error,record:manager.getBranch().filter(e=>e.type==='custom'&&e.customType==='osgk.action'&&e.data?.native?.toolCallId===id).at(-1)?.data};
 }};
}
async function beforeTurn(h, prompt = 'Synthetic owner direction') {
 const prepared = await h.events.get('before_agent_start')({prompt}, h.ctx);
 assert.equal(prepared,undefined,'CGF must not return a persistent chat message');
 h.manager.appendMessage({role:'user',content:prompt,timestamp:Date.now()});
 const projection = await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
 const message = projection.messages.findLast(m=>m.role==='custom'&&m.customType==='osgk.cgf');
 return message?{message}:undefined; // Inspect projection, never append it to history.
}
function assistantQuestion(h, text = 'Which target should I use?', stopReason = 'stop') {
 return h.manager.appendMessage({role:'assistant',content:[{type:'text',text}],api:'openai-responses',provider:'fixture',model:'fixture',usage:{input:0,output:0,cacheRead:0,cacheWrite:0,totalTokens:0,cost:{input:0,output:0,cacheRead:0,cacheWrite:0,total:0}},stopReason,timestamp:Date.now()});
}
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

test('four-mode semantic union rejects scope, frame leaks and approval tokens',()=>{
 for(const mode of ['governed','operate','direct','read-only'])assert.equal(validateWorkingStateInput(semantic(mode)).workingMode,mode);
 for(const value of [{workingMode:'unknown'},{workingMode:'direct',scope:'approved'},{...semantic('governed'),generation:2},{workingMode:'operate',frame:semantic('governed').frame}])assert.throws(()=>validateWorkingStateInput(value));
});
test('minimal definitions and safe sources share one pure renderer',async()=>{
 const {action,sourcePaths}=await loadAction(fixture);
 assert.equal(Object.keys(action.actions).length,3);assert.ok(sourcePaths.includes('.openspec-kit/config/agent-actions/governance/command.mjs'));
 for(const child of Object.values(action.actions)) {
  assert.ok(Array.isArray(child.facts));
  const text=await renderAction(fixture,child);assert.ok(text.trim().length);assert.ok(!text.startsWith('Action:'));
  if(child.id==='governance.after-validation') {assert.deepEqual(child.rules.map(r=>({anchor:r.anchor,delivery:r.delivery})),[{anchor:'working-mode-guidance',delivery:'reference'}]);assert.ok(!text.includes('#working-mode-guidance-common'));assert.ok(!text.includes('semantically validated'));assert.ok(!text.includes('{{placement}}'));}
  if(child.id.startsWith('governance.continue-'))for(const rule of child.rules.filter(r=>r.delivery==='reference'))assert.ok(text.includes(rule.anchor));
 }
 assert.ok(!sourcePaths.some(path=>path.endsWith('governance.confirm-frame.yaml')));
 assert.equal(Object.keys((await familyCatalog(fixture,action)).actions).length,3);
 const child=join(fixture,'.openspec-kit/config/agent-actions/governance/continue-frame.yaml'),original=await readFile(child,'utf8');
 try {await writeFile(child,original.replace('governance.continue-frame','governance.resolve-frame'));await assert.rejects(loadAction(fixture),/action-child-family-mismatch/);}finally{await writeFile(child,original);}
 const pure=spawnSync(process.execPath,[join(fixture,'.openspec-kit/bin/osgk.mjs'),'actions','catalog','--json'],{cwd:fixture,encoding:'utf8',env:{...process.env,OSGK_PI_ACTION_CONTEXT:'malformed'}});
 assert.equal(pure.status,0,pure.stderr);
 assert.equal(execFileSync('git',['status','--porcelain'],{cwd:fixture,encoding:'utf8'}).trim(),'?? node_modules/');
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
test('matching resume/reload can continue; new/fork/tree remain fresh',async()=>{
 const h=harness();await h.call('establish',semantic('governed'));await h.call('establish',semantic('direct'));
 const direct=await h.call();assert.match(direct.result.content[0].text,/## Selected action\n\ngovernance.continue-frame/);
 h.events.get('session_tree')({}, h.ctx);const tree=await h.call();assert.match(tree.result.content[0].text,/## Selected action\n\ngovernance.establish-frame/);
 await h.call('establish',semantic('operate'));h.events.get('session_start')({reason:'resume'}, h.ctx);
 assert.match((await h.call()).result.content[0].text,/## Selected action\n\ngovernance.continue-frame/);
 h.events.get('session_start')({reason:'reload'}, h.ctx);assert.match((await h.call()).result.content[0].text,/## Selected action\n\ngovernance.continue-frame/);
 h.events.get('session_start')({reason:'new'}, h.ctx);assert.match((await h.call()).result.content[0].text,/## Selected action\n\ngovernance.establish-frame/);
 await h.call('establish',semantic('operate'));h.events.get('session_start')({reason:'fork'}, h.ctx);assert.match((await h.call()).result.content[0].text,/## Selected action\n\ngovernance.establish-frame/);
 h.events.get('session_before_fork')({});assert.match((await h.call()).result.content[0].text,/## Selected action\n\ngovernance.establish-frame/);
});
test('missing or failed native history does not refuse a valid current determination',async()=>{
 const failed=harness({appendFailure:true});
 const result=await failed.call('establish',semantic('read-only'));assert.ifError(result.error);
 assert.equal(result.result.details.osgk.determination.workingMode,'read-only');
 assert.equal(result.result.details.osgk.historyRecorded,'unknown');
 assert.match((await failed.call()).result.content[0].text,/## Selected action\n\ngovernance.establish-frame/);
 failed.events.get('session_start')({reason:'resume'}, failed.ctx);assert.match((await failed.call()).result.content[0].text,/## Selected action\n\ngovernance.establish-frame/);
 const ephemeral=harness({ephemeral:true});assert.ifError((await ephemeral.call('establish',semantic('operate'))).error);
 assert.match((await ephemeral.call()).result.content[0].text,/## Selected action\n\ngovernance.establish-frame/);
});
test('lost native result, duplicate identity, source drift, malformed records and cross-worktree exclude reuse',async()=>{
 const h=harness();const established=await h.call('establish',semantic('governed'));
 const records=h.manager.getBranch().filter(e=>e.customType==='osgk.action').map(e=>({id:e.id,data:e.data}));
 const options={sessionId:h.manager.getSessionId(),worktree:fixture,resultCallIds:[established.id],sourceIdentity:established.record.sourceIdentity};
 assert.equal(projectHistory(records,options).determination.workingMode,'governed');
 for(const change of [{resultCallIds:[]},{worktree:'/another-worktree'},{sessionId:'different-session'},])assert.equal(projectHistory(records,{...options,...change}).available,false);
 assert.equal(projectHistory(records,{...options,sourceIdentity:'0'.repeat(64)}).determination,null);
 assert.equal(projectHistory([...records,{...records[0],id:'duplicate'}],options).available,false);
 assert.equal(projectHistory([{id:'torn',data:{schema:'osgk-action-invocation/v1'}}],options).available,false);
 assert.throws(()=>validateActionInvocation({...established.record,inputs:{rawCommand:'secret'}}));
 const lost=await h.call('',undefined,{lostResult:true});assert.ifError(lost.error);
 assert.match((await h.call()).result.content[0].text,/## Selected action\n\ngovernance.establish-frame/);
});
test('source-change reset is projected, reported once and cleared by a later determination',async()=>{
 const h=harness(),initial=await h.call();assert.ifError(initial.error);
 assert.equal(initial.record.result.sourceChangeReset,undefined);
 assert.ok(!initial.result.content[0].text.includes('kit source changed'));
 const established=await h.call('establish',semantic('governed'));assert.ifError(established.error);
 const sourcePath=join(fixture,'.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md');
 const source=await readFile(sourcePath,'utf8');
 try {
  await writeFile(sourcePath,source+'\nSynthetic source B.\n');
  const reset=await h.call();assert.ifError(reset.error);
  assert.deepEqual(reset.record.result.sourceChangeReset,{from:established.record.sourceIdentity,to:reset.record.sourceIdentity});
  assert.equal(reset.record.route.id,'fresh');
  assert.match(reset.result.content[0].text,/Working mode:\*\* not established\nWorking state was cleared because the kit source changed/);
  assert.match(reset.result.content[0].text,new RegExp(established.record.sourceIdentity.slice(0,8)+'.*'+reset.record.sourceIdentity.slice(0,8)));
  assert.match(reset.result.content[0].text,/grants no permission/);
  assert.equal(reset.result.content[0].text.includes(established.record.sourceIdentity),false);
  assert.equal(reset.result.content[0].text.includes(reset.record.sourceIdentity),false);
  const later=await h.call('establish',semantic('governed'));assert.ifError(later.error);
  const continued=await h.call();assert.ifError(continued.error);
  assert.equal(continued.record.result.sourceChangeReset,undefined);
  assert.ok(!continued.result.content[0].text.includes('kit source changed'));
  assert.equal(continued.record.result.state.workingMode,'governed');
 } finally {await writeFile(sourcePath,source);}
});
test('historical null state retires the reset reason after another source change',async()=>{
 const h=harness();assert.ifError((await h.call('establish',semantic('read-only'))).error);
 const path=join(fixture,'.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md');
 const source=await readFile(path,'utf8');
 try {
  await writeFile(path,source+'\nSynthetic source B.\n');
  const reset=await h.call();assert.ifError(reset.error);
  assert.ok(reset.record.result.sourceChangeReset);
  assert.equal(reset.record.result.state,null);
  await writeFile(path,source+'\nSynthetic source C.\n');
  const entries=h.manager.getBranch().filter(e=>e.customType==='osgk.action').map(e=>({id:e.id,data:e.data}));
  const projection=projectHistory(entries,{sessionId:h.manager.getSessionId(),worktree:fixture,resultCallIds:entries.map(e=>e.data.native.toolCallId),sourceIdentity:await actionSourceIdentity(fixture,await loadAction(fixture))});
  assert.equal(projection.available,true);
  assert.equal(projection.determination,null);
  assert.equal(projection.sourceChangeReset,null);
  const next=await h.call();assert.ifError(next.error);
  assert.equal(next.record.result.sourceChangeReset,undefined);
  assert.equal(next.record.result.state,null);
  assert.doesNotMatch(next.result.content[0].text,/kit source changed/);
 } finally {await writeFile(path,source);}
});
test('retired operations fail clearly and pure inspection has no session effects',()=>{
 // This direct, unbridged CLI fixture must not borrow the invoking agent's
 // call/worktree-bound context or private completion transport.
 const env={...process.env};
 delete env.OSGK_PI_ACTION_CONTEXT;
 delete env.OSGK_PI_CONFIRMATION_TRANSPORT;
 for(const op of ['reset','snapshot','verify-snapshot']) {
  const x=spawnSync(process.execPath,[join(fixture,'.openspec-kit/bin/osgk.mjs'),'governance.confirm-frame',op],{cwd:fixture,encoding:'utf8',env});
  assert.notEqual(x.status,0);assert.match(x.stderr,/obsolete-confirm-frame-operation/);
 }
 assert.throws(()=>renderControlReturnFooter({frame:null,disposition:{kind:'Complete',workingMode:'governed',reason:'x',recommendedNextAction:'x',authorityEvidence:'fixture'}}));
});
test('unbridged and malformed adapters use fresh current checks without invented Pi IDs',async()=>{
 for(const raw of [undefined,'{bad','x'.repeat(65537)]) {
  const context=await nativeContext(fixture,{...(raw?{OSGK_PI_ACTION_CONTEXT:raw}:{})});assert.equal(context.verified,false);
 }
 const h=harness();const result=await h.call('establish',{workingMode:'bad'});assert.ok(result.error);
 assert.equal(result.record,undefined);assert.match(result.error.message,/establishment-mode-invalid/);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.action').length,0);
});

test('current determination survives post-append ambiguity, and stale preparation is rejected',async()=>{
 const ambiguous=harness({appendFailure:'after'});
 const good=await ambiguous.call('establish',semantic('operate'));assert.ifError(good.error);
 assert.equal(good.result.details.osgk.historyRecorded,'unknown');
 assert.ok(ambiguous.manager.getBranch().some(e=>e.customType==='osgk.action'));
 assert.match((await ambiguous.call()).result.content[0].text,/## Selected action\n\ngovernance.establish-frame/);
 const h=harness();await h.call();
 const path=join(fixture,'.openspec-kit/config/agent-actions/governance/continue-frame.yaml'),original=await readFile(path,'utf8');
 try {
  await writeFile(path,original+'# Synthetic source drift\n');
  const stale=await h.call('establish',semantic('direct'),{sourceDrift:true});assert.ok(stale.error);assert.match(stale.error.message,/working-source-context-changed/);
 } finally {await writeFile(path,original);}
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
test('existing shared serving can serve a disposable non-Governance action without another engine',async()=>{
 const loaded=await loadAction(fixture);
 const result=await serveAction({root:fixture,loaded:{...loaded,action:{...loaded.action,id:'fixture.inspect'}},operation:'inspect',native:{verified:false,reason:'Disposable fixture'},resolveResult:async()=>({action:'fixture.inspect',facts:[],inputs:{},result:{schema:'osgk-action-invocation-result/v1',kind:'instructions-served',determination:null,effects:[]},renderedAgent:'Action: fixture.inspect\nDisposable pure instruction fixture.\n'})});
 assert.equal(result.invocation.family,'fixture.inspect');
 assert.equal(result.invocation.result.determination,null);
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
 await new Promise(resolve=>setTimeout(resolve,100));
 assert.throws(()=>process.kill(pid,0),/ESRCH/);
 assert.ok(Date.now()-started<5000);
});
test('all three target kinds retain compatible entry checks and mismatches refuse',async()=>{
 for(const [kind,identity,entry] of [['change','confirm-governed-frame','osgk-change-execute'],['roadmap','strategy','osgk-roadmap-develop'],['improvement','opportunity','osgk-improvement-capture']]) {
  const h=harness(),value={workingMode:'governed',frame:{target:{kind,identity},authority:{authorizedEntry:entry,provenance:['Synthetic current owner direction.']}}};
  assert.ifError((await h.call('establish',value)).error);
  const {runConfirmFrame}=await import('../.openspec-kit/config/agent-actions/governance/command.mjs');
  const wrong={...value,frame:{...value.frame,authority:{...value.frame.authority,authorizedEntry:kind==='change'?'osgk-roadmap-develop':'osgk-change-execute'}}};
  await assert.rejects(runConfirmFrame(['establish'],fixture,async()=>wrong,{native:{verified:false,reason:'Explicit-kind compatibility fixture'}}));
 }
});
test('native anchor ordering and declared single-execution concurrency refuse ambiguity',async()=>{
 const h=harness(),first=await h.call('establish',semantic('governed')),second=await h.call('establish',semantic('direct'));
 const branch=h.manager.getBranch(),entries=branch.filter(e=>e.customType==='osgk.action').map(e=>({id:e.id,data:e.data}));
 const options={sessionId:h.manager.getSessionId(),worktree:fixture,resultCallIds:[first.id,second.id],sourceIdentity:first.record.sourceIdentity,ancestorIds:branch.map(e=>e.id)};
 assert.equal(projectHistory(entries,options).determination.workingMode,'direct');
 assert.equal(projectHistory([...entries].reverse(),options).available,false);
 const pending=h.tool.execute('native-overlap-first',{command:'sleep 0.1'},undefined,undefined,h.ctx);
 await assert.rejects(h.tool.execute('native-overlap-second',{command:'true'},undefined,undefined,h.ctx),/overlap-unsupported/);
 await pending;
});

test('one command descriptor drives reachable routes and pure projection',async()=>{
 const {command,selectRoute}=await import('../.openspec-kit/config/agent-actions/governance/command.mjs');
 const {action,catalog,effects}=await loadAction(fixture);
 const projected=await familyCatalog(fixture,action,null,catalog,effects);
 for(const route of command.routes) {
  const context=route.id==='prepared'?{status:'prepared',state:null}:route.id==='fresh'?{status:'observed',state:null}:route.id.startsWith('validated-')?{status:'established',state:validateWorkingStateInput(semantic(route.id.slice(10)))}:{status:'observed',state:validateWorkingStateInput(semantic(route.id.slice(9)))};
  assert.equal(selectRoute(context),route);
  assert.deepEqual(projected.command.routes.find(r=>r.id===route.id),{id:route.id,description:route.description,action:route.action});
 }
 const invalid=semantic('governed');invalid.frame.authority.authorizedEntry=null;assert.throws(()=>validateWorkingStateInput(invalid));
 assert.ok(!Object.values(action.actions).some(a=>'variants' in a||'handler' in a||'outgoing' in a));
});
test('routing and action assembly reuse facts; consequential recheck is explicit',async()=>{
 const {runConfirmFrame}=await import('../.openspec-kit/config/agent-actions/governance/command.mjs');
 const counts={};
 const collect=(id,fn)=>async()=>{counts[id]=(counts[id]??0)+1;return fn();};
 const collectors={
  'repository.identity':collect('repository.identity',()=>fixture),
  'worktree.identity':collect('worktree.identity',()=>fixture),
  'git.branch':collect('git.branch',()=> 'change/confirm-governed-frame'),
 };
 const options={collectors,native:{verified:false,reason:'Non-model collector fixture'}};
 const retrieved=await runConfirmFrame(['retrieve'],fixture,()=>assert.fail('retrieve reads no state'),options);
 for(const id of Object.keys(collectors))assert.equal(counts[id],1,id);
 assert.equal(retrieved.invocation.facts.filter(f=>f.definition==='git.branch').length,1);
 assert.ok(!retrieved.invocation.facts.some(f=>['runtime.pi-paseo','session.binding'].includes(f.definition)));
 assert.equal(retrieved.invocation.route.id,'fresh');assert.deepEqual(retrieved.invocation.rechecks,[]);
 for(const id of Object.keys(counts))counts[id]=0;
 const submitted=await runConfirmFrame(['establish'],fixture,async()=>semantic('direct'),options);
 for(const id of Object.keys(collectors))assert.equal(counts[id],2,id+' baseline and consequential recheck');
 assert.equal(submitted.invocation.facts.some(f=>f.definition==='target.catalog'),false);
 assert.equal(submitted.invocation.rechecks.length,3);
 assert.equal(submitted.invocation.action,'governance.after-validation');
 const changing={...collectors,'git.branch':async()=>counts.changed=(counts.changed??0)+1,};
 // A changed branch value cannot silently replace the original observation.
 let n=0;changing['git.branch']=async()=>++n===1?'change/confirm-governed-frame':'change/other';
 await assert.rejects(runConfirmFrame(['establish'],fixture,async()=>semantic('direct'),{...options,collectors:changing}),e=>e.code==='current-facts-changed'&&e.invocation.action===null&&e.invocation.rechecks.some(r=>r.definition==='git.branch'&&r.before!==r.after&&r.reason&&r.beforeObservedAt&&r.afterObservedAt));
});
test('typed failures select no recovery action and adapter reports actual write outcomes',async()=>{
 const h=harness();const bad=await h.call('establish',{workingMode:'bad'});
 assert.ok(bad.error);assert.equal(bad.record,undefined);
 const failure=JSON.parse(bad.error.message.split('\n\nCommand exited')[0]);assert.equal(failure.status,'error');assert.deepEqual(failure.effects,[]);assert.match(failure.knownOutcome,/before semantic serving/);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.action').length,0);
 assert.ok(!bad.error.message.includes('Action: governance.recover-result'));
 const good=await h.call('establish',semantic('read-only'));
 assert.equal(good.record.action,'governance.after-validation');
 assert.equal(good.record.effects[0].attempted,false);
 assert.equal(good.result.details.osgk.effects[0].attempted,true);
 assert.equal(good.result.details.osgk.effects[0].outcome,'performed');
 assert.equal(good.result.details.osgk.effects[0].durability,'unknown');
 const fault=harness({appendFailure:'after'});const valid=await fault.call('establish',semantic('operate'));
 assert.equal(valid.result.details.osgk.determination.workingMode,'operate');
 assert.equal(valid.result.details.osgk.effects[0].outcome,'uncertain');
 for(const op of ['catalog','render-header','render-footer']) {
  const result=spawnSync(process.execPath,[join(fixture,'.openspec-kit/bin/osgk.mjs'),'governance.confirm-frame',op],{cwd:fixture,encoding:'utf8'});assert.notEqual(result.status,0);
 }
});


test('declared rules are served as bodies or deduplicated references and anchors fail closed',async()=>{
 const loaded=await loadAction(fixture);
 for(const action of Object.values(loaded.action.actions)) {
  const rendered=await renderAction(fixture,action,action.inputs?{placement:'Fixture placement'}:{});
  for(const rule of action.rules.filter(rule=>rule.delivery==='include')) {
   const section=instructionSection(await readFile(join(fixture,rule.path),'utf8'),rule.anchor,true);
   const delivered=nestInstructionHeadings(section);
   assert.equal(rendered.split(delivered).length-1,1,action.id+' included '+rule.anchor);
  }
  for(const rule of action.rules.filter(rule=>rule.delivery==='reference')) {
   const locator=rule.path === '.openspec-kit/templates/agents-block.md' ? 'AGENTS.md#'+rule.anchor : rule.path.replace('.openspec-kit/','../../../../')+'#'+rule.anchor;
   assert.equal(rendered.split(']('+locator+')').length-1,1,action.id+' '+rule.anchor);
  }
 }
 const declared=loaded.action.actions['governance.continue-frame'];
 const reference={path:'.openspec-kit/templates/agents-block.md',anchor:'governed-working-mode',delivery:'reference'};
 const original={...declared,rules:[reference]};
 const continuation=loaded.action.actions['governance.continue-frame'];assert.equal(continuation.rules.filter(r=>r.delivery==='include').length,0);assert.equal(continuation.rules.length,2);
 const locator='AGENTS.md#governed-working-mode';
 const baseline=await renderAction(fixture,original);
 const referenceBody=instructionSection(await readFile(join(fixture,'.openspec-kit/templates/agents-block.md'),'utf8'),'frame-decision-rules',true);
 assert.ok(!baseline.includes(referenceBody));
 assert.ok(baseline.includes(locator));
 const included=await renderAction(fixture,{...original,rules:[{...reference,delivery:'include'}]});
 const modeSection=nestInstructionHeadings(instructionSection(await readFile(join(fixture,reference.path),'utf8'),reference.anchor,true));
 assert.equal(included.split(modeSection).length-1,1);
 const removed=await renderAction(fixture,{...original,rules:original.rules.filter(r=>r.anchor!=='governed-working-mode')});
 assert.ok(!removed.includes(locator));assert.notEqual(baseline,removed);
 const duplicates=await renderAction(fixture,{...original,rules:[...original.rules,original.rules.at(-1)]});
 assert.equal(duplicates,baseline);
 const path=join(fixture,original.declaration),source=await readFile(path,'utf8');
 try {await writeFile(path,source.replace('anchor: "frame-decision-rules"','anchor: "not-a-real-anchor"'));await assert.rejects(loadAction(fixture),/missing.*anchor|anchor.*missing|instruction.*section/);}
 finally {await writeFile(path,source);}
});

test('owner visible-fact edit preserves continuation route without command edits',async()=>{
 const path=join(fixture,'.openspec-kit/config/agent-actions/governance/continue-frame.yaml');
 const original=await readFile(path,'utf8'),commandPath=join(fixture,'.openspec-kit/config/agent-actions/governance/command.mjs'),commandSource=await readFile(commandPath,'utf8');
 const before=harness();await before.call('establish',semantic('governed'));const baseline=await before.call();
 try {
  await writeFile(path,original.replaceAll('\r\n','\n').replace('facts:\n  - "git.branch"\n  - "git.branch-target"\n  - "worktree.identity"','facts: []'));
  const edited=harness();assert.ifError((await edited.call('establish',semantic('governed'),{sourceDrift:true})).error);
  const changed=await edited.call('',undefined,{sourceDrift:true});assert.ifError(changed.error);
  assert.equal(changed.record.route.id,baseline.record.route.id);assert.equal(changed.record.action,baseline.record.action);
  assert.ok(!changed.result.content[0].text.includes('## Facts'));
  assert.ok(baseline.result.content[0].text.includes('change/confirm-governed-frame'));
  assert.ok(baseline.result.content[0].text.includes('## Facts'));
  assert.equal(await readFile(commandPath,'utf8'),commandSource);
 } finally {await writeFile(path,original);}
 assert.equal(await readFile(path,'utf8'),original);
});

test('operate and read-only continuations have native SDK capture examples',async()=>{
 for(const mode of ['operate','read-only']) {
  const h=harness();assert.ifError((await h.call('establish',semantic(mode))).error);
  const next=await h.call();assert.ifError(next.error);assert.equal(next.record.route.id,'continue-'+mode);
 }
});

test('exposed structural schemas match current native records and reject malformed nested shapes',async()=>{
 const require=createRequire(import.meta.url),schema=require('../.openspec-kit/config/agent-actions/schemas/action-invocation.schema.json');
 const resultSchema=require('../.openspec-kit/config/agent-actions/schemas/action-invocation-result.schema.json');
 const historySchema=require('../.openspec-kit/config/agent-actions/schemas/action-history-context.schema.json');
 const h=harness(),call=await h.call('establish',semantic('governed'));assert.ifError(call.error);
 validatePublicSchemaValue(call.record,schema);validateActionInvocation(call.record);validatePublicSchemaValue(call.record.result,resultSchema);
 for(const change of [r=>r.native.sessionId=42,r=>r.facts[0].sha256='bad',r=>r.rechecks[0].reason=42,r=>r.output.bytes=-1,r=>r.recording.extra=true,r=>r.route.observations=[42],r=>r.result.extra=true]) {
  const invalid=structuredClone(call.record);change(invalid);assert.throws(()=>validatePublicSchemaValue(invalid,schema));assert.throws(()=>validateActionInvocation(invalid));
 }
 const cross=structuredClone(call.record);cross.native.resultRef.toolCallId='different-call';
 validatePublicSchemaValue(cross,schema);assert.throws(()=>validateActionInvocation(cross));
 const entries=h.manager.getBranch().filter(e=>e.customType==='osgk.action').map(e=>({id:e.id,data:e.data}));
 const projection=projectHistory(entries,{sessionId:h.manager.getSessionId(),worktree:fixture,resultCallIds:[call.id],sourceIdentity:call.record.sourceIdentity});
 validatePublicSchemaValue(projection,historySchema);
 assert.throws(()=>validatePublicSchemaValue({...projection,priorDeterminationRef:{entryId:42,invocationId:'valid'}},historySchema));
 const bad=await h.call('establish',{workingMode:'bad'});assert.equal(bad.record,undefined);assert.match(bad.error.message,/establishment-mode-invalid/);
});


test('reopened matching native session resumes through the existing history validator',async()=>{
 const original=harness();assert.ifError((await original.call('establish',semantic('governed'))).error);
 const resumed=harness({existingManager:SessionManager.open(original.manager.getSessionFile())});
 resumed.events.get('session_start')({reason:'resume'}, resumed.ctx);
 const continued=await resumed.call();assert.ifError(continued.error);assert.equal(continued.record.action,'governance.continue-frame');
 assert.equal(continued.record.native.sessionId,original.manager.getSessionId());
});

test('replacement continuity projection preserves verified history and rejects every broken binding',async()=>{
 const h=harness();const call=await h.call('establish',semantic('governed'));assert.ifError(call.error);
 const branch=h.manager.getBranch();const entries=branch.filter(e=>e.customType==='osgk.action').map(e=>({id:e.id,data:e.data}));
 const options={sessionId:h.manager.getSessionId(),worktree:fixture,resultCallIds:[call.id],sourceIdentity:call.record.sourceIdentity,ancestorIds:branch.map(e=>e.id),forceFreshContext:false};
 assert.equal(projectHistory(entries,options).determination.frame.target.identity,'confirm-governed-frame');
 for(const [label,patch] of [['new/session mismatch',{sessionId:'new-session'}],['worktree mismatch',{worktree:'/different'}],['source mismatch',{sourceIdentity:'0'.repeat(64)}],['missing terminal',{resultCallIds:[]}],['foreign branch',{ancestorIds:[]}],['explicit fork/tree/switch',{forceFreshContext:true}]]) {
  assert.equal(projectHistory(entries,{...options,...patch}).determination,null,label);
 }
 assert.equal(projectHistory([...entries,{...entries[0],id:'duplicate-invocation'}],options).determination,null);
 assert.equal(projectHistory([{id:'malformed',data:{}}],options).determination,null);
 const invalid=semantic('governed');invalid.frame.target.identity='missing-existing-target';
 const beforeErrors=h.manager.getBranch().filter(e=>e.customType==='osgk.action').length;
 const error=await h.call('establish',invalid);assert.equal(error.record,undefined);assert.match(error.error.message,/target-entry-incompatible/);
 const later=h.manager.getBranch();const records=later.filter(e=>e.customType==='osgk.action').map(e=>({id:e.id,data:e.data}));
 assert.equal(records.length,beforeErrors,'target refusal creates no action history');
 assert.equal(projectHistory(records,{...options,ancestorIds:later.map(e=>e.id),resultCallIds:[call.id]}).determination.frame.target.identity,'confirm-governed-frame');
});

test('replacement startup reuses verified persisted matching session',async()=>{
 const original=harness();assert.ifError((await original.call('establish',semantic('governed'))).error);
 const replacement=harness({existingManager:SessionManager.open(original.manager.getSessionFile())});
 replacement.events.get('session_start')({reason:'startup'}, replacement.ctx);
 const observed=await replacement.call();assert.ifError(observed.error);
 assert.equal(replacement.manager.getSessionId(),original.manager.getSessionId());
 assert.notEqual(observed.record.route.id,'fresh');
 assert.equal(observed.record.result.state.frame.target.identity,'confirm-governed-frame');
});

test('selected target recheck binds marker bytes without catalog or title collection',async()=>{
 const {runConfirmFrame}=await import('../.openspec-kit/config/agent-actions/governance/command.mjs');
 const target=semantic('governed').frame.target;
 const baseline=await selectedTargetEvidence(fixture,target);let collected=0;
 const options={native:{verified:false,reason:'Target recheck fixture'},collectors:{
  'target.catalog':()=>assert.fail('Exact establishment must not collect a catalog'),
  'target.selected':async()=>++collected===1?baseline:selectedTargetEvidence(fixture,target),
 }};
 const passed=await runConfirmFrame(['establish'],fixture,async()=>semantic('governed'),options);
 const check=passed.invocation.rechecks.find(r=>r.definition==='target.selected');
 assert.equal(collected,2);assert.equal(check.before,check.after);
 assert.ok(check.reason&&check.beforeObservedAt&&check.afterObservedAt);
 assert.ok(!passed.invocation.facts.some(f=>f.definition==='target.catalog'));
 const marker=join(fixture,'openspec/changes/confirm-governed-frame/.openspec.yaml'),source=await readFile(marker,'utf8');
 try {
  await writeFile(marker,source+'# changed at same path\n');collected=0;
  await assert.rejects(runConfirmFrame(['establish'],fixture,async()=>semantic('governed'),options),error=>{
   const refused=error.invocation.rechecks.find(r=>r.definition==='target.selected');
   return error.code==='selected-target-source-changed'&&error.invocation.action===null&&refused.before!==refused.after&&Boolean(refused.reason);
  });
 }finally {await writeFile(marker,source);}
});

test('confirmation entry and literal procedure have one owner with no retired-anchor consumers',async()=>{
 const template=await readFile(join(root,'.openspec-kit/templates/agents-block.md'),'utf8');
 const agents=await readFile(join(root,'AGENTS.md'),'utf8');
 assert.equal(agents.slice(agents.indexOf('<!-- BEGIN OPENSPEC GOVERNANCE KIT -->'),agents.indexOf('<!-- END OPENSPEC GOVERNANCE KIT -->')+'<!-- END OPENSPEC GOVERNANCE KIT -->'.length),template.trim());
 const loaded=await loadAction(fixture),action=loaded.action.actions['governance.establish-frame'];
 assert.deepEqual(action.rules.map(rule=>rule.anchor),['frame-decision-rules']);
 assert.ok(!(loaded.action.actions['governance.resolve-frame']));
 const source=await readFile(join(fixture,action.procedure),'utf8'),served=await renderAction(fixture,action);
 assert.ok(served.includes(nestInstructionHeadings(source.trim().replace(/\]\((?:\.\.\/)+AGENTS.md#/gu,'](AGENTS.md#'))),'complete canonical procedure is delivered');
 assert.doesNotMatch(source,/Governance clarification:/,'retired marker is not a current interface');
 const {readdir}=await import('node:fs/promises');
 const paths=['AGENTS.md','.openspec-kit/templates/agents-block.md','.openspec-kit/standards/workflow-rules.md','.openspec-kit/standards/governed-routing.md','.openspec-kit/lib/agent-action-runtime/governance-family.mjs'];
 for(const name of await readdir(join(root,'.agents/skills')))if(name.startsWith('osgk-'))paths.push('.agents/skills/'+name+'/SKILL.md');
 for(const path of paths)assert.doesNotMatch(await readFile(join(root,path),'utf8'),/questions-during-confirmation|clarification-reminder|work-during-confirmation|none — discussion\/inspection only/);
});


test('local catalog omits unchecked-out refs and leaves their archive evidence unknown',async()=>{
 const repo=await realpath(await mkdtemp(join(tmpdir(),'cgf-target-list-')));
 const git=(...args)=>execFileSync('git',args,{cwd:repo,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
 const file=async(path,text)=>{await mkdir(dirname(join(repo,path)),{recursive:true});await writeFile(join(repo,path),text);};
 try {
  git('init','-b','main');
  await file('openspec/changes/ref-only/.openspec.yaml','schema: spec-driven\n');
  await file('openspec/changes/archive/2026-10-01-hidden/.openspec.yaml','schema: spec-driven\n');
  await file('roadmaps/strategy/roadmap.md','# Strategy title\n');
  git('add','.');git('commit','-m','ref markers');
  const before=git('rev-parse','HEAD');git('update-ref','refs/remotes/example/topic',before);
  git('symbolic-ref','refs/remotes/origin/HEAD','refs/remotes/origin/main');git('branch','change/ref-only',before);
  await rm(join(repo,'openspec/changes'),{recursive:true});
  git('add','-A');git('commit','-m','remove local markers');
  await file('openspec/changes/hidden/.openspec.yaml','schema: spec-driven\n');
  await file('openspec/changes/hidden/proposal.md','# Local <title> | safe\n');
  const catalog=await targetCatalog(repo);
  assert.ok(!catalog.candidates.some(row=>row.identity==='ref-only'));
  const row=catalog.candidates.find(row=>row.identity==='hidden');
  assert.equal(row.conflict,false);assert.equal(row.onDefaultBranch,true);
  assert.equal(row.title,'Local <title> | safe');assert.equal(row.sources.length,1);
  const evidence=await selectedTargetEvidence(repo,{kind:'change',identity:'hidden'});
  assert.equal(evidence.existing,true);assert.equal(evidence.archived,false);assert.equal(evidence.localOnly,true);
  assert.ok(evidence.active.every(source=>source.worktreeRoot===repo&&/^[a-f0-9]{64}$/.test(source.markerSha256)));
  assert.ok(!catalog.coverage.sources.some(source=>source.source.startsWith('refs/')));
  const rendered=factPresenters['target-catalog'](catalog);assert.ok(rendered.includes('unseen archives are unknown'));
  assert.ok(!rendered.includes('ref-only'));
  await file('openspec/changes/archive/2026-10-01-hidden/.openspec.yaml','schema: spec-driven\n');
  const conflict=await targetCatalog(repo);
  assert.throws(()=>qualifyTarget({kind:'change',identity:'hidden'},conflict,'osgk-change-initiate'),{code:'archived-target-requires-owning-route'});
 } finally {await rm(repo,{recursive:true,force:true});}
});

test('identifier display separates packet classes and distinguishes confirmed default from actual or unknown placement',()=>{
 const base={status:'active',sources:[]};
 const value={candidates:[{...base,kind:'change',identity:'in-main',onDefaultBranch:true,ownBranchExists:true,ownBranch:'change/in-main'},
 {...base,kind:'change',identity:'own-only',onDefaultBranch:false,ownBranchExists:true,ownBranch:'change/own-only',sources:[{source:'worktree:/own',worktreeRoot:'/own',observedBranch:'change/own-only',status:'active',path:'openspec/changes/own-only/.openspec.yaml'}]},
 {...base,kind:'improvement',identity:'bug',path:'improvements/bugs/bug/improvement.md',title:'Not printed',conflict:true},
 {...base,kind:'improvement',identity:'feature',path:'improvements/features/feature/improvement.md'},
 {...base,kind:'change',identity:'archived',status:'archived',conflict:true}],coverage:{complete:true,sources:[]},defaultInspected:true};
 const text=factPresenters['target-catalog'](value);
 assert(text.includes('- in-main\n'));assert(!text.includes('[change/in-main]'));assert(text.includes('- own-only [change/own-only]'));
 assert(text.includes('#### Bugs\n\n- bug'));assert(text.includes('#### Features\n\n- feature'));assert(!text.includes('Not printed'));assert(!text.includes('CONFLICT'));assert(!text.includes('- archived'));
 value.candidates[1].onDefaultBranch=null;value.defaultInspected=false;
 const unknown=factPresenters['target-catalog'](value);assert(unknown.includes('[change/own-only]'));assert(unknown.includes('Default-branch coverage is unconfirmed'));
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
 const reminders=filtered.filter(m=>m.role==='user'&&JSON.stringify(m.content).includes('Governance context for this response'));assert.equal(reminders.length,1,'one compact reminder within the turn');
 const reminderText=JSON.stringify(reminders[0].content);assert.match(reminderText,/Governance context for this response/);assert.match(reminderText,/Working mode:\*\* GOVERNED/);
 assert.doesNotMatch(reminderText,/Selected action|Continue or Modify Working State/);
 assert.equal(all.filter(m=>m.customType==='osgk.cgf').length,0);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-delivery').length,2);
 assert.deepEqual(filtered.filter(m=>m.customType!=='osgk.cgf'&&!JSON.stringify(m.content).includes('Governance context for this response')),all.filter(m=>m.customType!=='osgk.cgf'));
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

test('repeated replies and quoted or errored questions are all ordinary inputs',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);await beforeTurn(h);assistantQuestion(h);
 assert.match((await beforeTurn(h,'unclear')).message.content,/governance.establish-frame/);assistantQuestion(h,'Which workflow do you authorize?');
 assert.match((await beforeTurn(h,'Change Review')).message.content,/governance.establish-frame/);
 for(const [text,reason] of [['Which workflow gate?','stop'],['> Governance clarification: Which target?','stop'],['Governance clarification: Which target?','error']]) {
  assistantQuestion(h,text,reason);assert.match((await beforeTurn(h,'answer')).message.content,/governance.establish-frame/);
 }
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-question-consumed').length,0);
});

test('ordinary replies retain discontinuity and actual append uncertainty protections',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);assert.ifError((await h.call('establish',semantic('governed'))).error);
 for(const reason of ['new','fork']) {
  h.events.get('session_start')({reason},h.ctx);assistantQuestion(h);assert.match((await beforeTurn(h,'answer')).message.content,/governance.establish-frame/);
 }
 h.events.get('session_tree')({},h.ctx);assert.match((await beforeTurn(h,'answer')).message.content,/governance.establish-frame/);
 const failed=harness({appendFailure:'after'});failed.events.get('session_start')({reason:'startup'},failed.ctx);assistantQuestion(failed);
 assertUnavailable((await beforeTurn(failed,'answer')).message.content,'osgk-context-receipt-uncertain');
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
  assert.deepEqual(toolRequests.map(reminderCount),[0,1,1],'later requests retain fresh or established qualified context');
  assert.match(JSON.stringify(toolRequests[1].messages),/Working mode:\*\* not established/);
  assert.match(JSON.stringify(toolRequests[1].messages),/Establish Working State procedure/);
  assert.match(JSON.stringify(toolRequests[2].messages),/Working mode:\*\* READ-ONLY/);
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

test('historical question-consumption entries are ignored and preserved without new writes',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);await beforeTurn(h);const question=assistantQuestion(h);
 const data={schema:'historical-only-fixture',questionId:question};const id=h.manager.appendCustomEntry('osgk.cgf-question-consumed',data);
 assert.match((await beforeTurn(h,'ordinary answer')).message.content,/governance.establish-frame/);
 assert.match((await beforeTurn(h,'another answer')).message.content,/governance.establish-frame/);
 const entries=h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-question-consumed');assert.equal(entries.length,1);assert.equal(entries[0].id,id);assert.deepEqual(entries[0].data,data);
});

test('answers and new restrictions get ordinary instructions without granting authority',async()=>{
 for(const mode of ['governed','read-only']) {
  const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);await beforeTurn(h);assistantQuestion(h);
  assert.match((await beforeTurn(h,mode==='governed'?'confirmed':'unrelated new request')).message.content,/governance.establish-frame/);
  assert.ok(!h.manager.getBranch().some(e=>e.customType==='osgk.action'&&e.data.result.determination));
  assert.ifError((await h.call('establish',semantic(mode))).error);
  assert.match((await beforeTurn(h,'next message')).message.content,/governance.continue-frame/);
 }
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);await beforeTurn(h);assistantQuestion(h);
 assert.match((await beforeTurn(h,'No. Stop dependent work.')).message.content,/governance.establish-frame/);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-question-consumed').length,0);
});

test('question formatting grants no bypass while source drift and lost delivery require fresh qualification',async()=>{
 for(const text of ['```text\nGovernance clarification: Which target?\n```','Governance clarification: Which target?\nNot a terminal question.','Governance clarification: '+ 'x'.repeat(4096)+'?']) {
  const h=harness();h.events.get('session_start')({reason:'startup'}, h.ctx);await beforeTurn(h);assistantQuestion(h,text);assert.match((await beforeTurn(h,'answer')).message.content,/governance.establish-frame/);
 }
 const h=harness();h.events.get('session_start')({reason:'startup'}, h.ctx);await beforeTurn(h);assistantQuestion(h);
 const path=join(fixture,'.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md'),original=await readFile(path,'utf8');
 try {await writeFile(path,original+'\nSynthetic drift.\n');assert.match((await beforeTurn(h,'answer')).message.content,/governance.establish-frame/);}finally{await writeFile(path,original);}
 const lost=harness();lost.events.get('session_start')({reason:'startup'}, lost.ctx);await lost.events.get('before_agent_start')({prompt:'lost preparation'},lost.ctx);
 lost.manager.appendMessage({role:'user',content:'lost preparation',timestamp:Date.now()});assistantQuestion(lost);assert.match((await beforeTurn(lost,'answer')).message.content,/governance.establish-frame/);
});

test('private receipts fail closed on loss/duplicates/append uncertainty and reopen',async()=>{
 const {nativeDeliveries}=await import('../.openspec-kit/lib/agent-action-runtime/confirmation.mjs');
 let fail=false;const h=harness({appendFailure:type=>fail&&type==='osgk.cgf-delivery'?'after':false});h.events.get('session_start')({reason:'startup'}, h.ctx);
 await beforeTurn(h);assert.ifError((await h.call('establish',semantic('governed'))).error);fail=true;
 const projection=await beforeTurn(h);assertUnavailable(projection.message.content,'osgk-automatic-preparation-unavailable');
 const reopened=harness({existingManager:SessionManager.open(h.manager.getSessionFile())});reopened.events.get('session_start')({reason:'startup'}, reopened.ctx);
 assert.match((await beforeTurn(reopened)).message.content,/governance.establish-frame/);
 const receipts=reopened.manager.getBranch().filter(e=>e.customType==='osgk.cgf-delivery');assert.ok(receipts.length);
 const latest=receipts.at(-1);reopened.manager.appendCustomEntry('osgk.cgf-delivery',latest.data);
 assert.ok(!nativeDeliveries(reopened.manager.getBranch()).includes(latest.data.deliveryId));
 assert.ok(!nativeDeliveries([{...latest,data:{...latest.data,bodyBytes:65537}}]).length);
 const missing=harness();missing.events.get('session_start')({reason:'startup'}, missing.ctx);await beforeTurn(missing);await missing.call('establish',semantic('operate'));
 await missing.events.get('before_agent_start')({prompt:'lost request projection'},missing.ctx);missing.manager.appendMessage({role:'user',content:'lost request projection',timestamp:Date.now()});assistantQuestion(missing,'Synthetic interrupted processing.');
 const recovered=harness({existingManager:SessionManager.open(missing.manager.getSessionFile())});recovered.events.get('session_start')({reason:'startup'}, recovered.ctx);
 assert.match((await beforeTurn(recovered)).message.content,/governance.establish-frame/);
});


// Gate 1: actual native bash invocation versus request-only hook projection.
// Rewind the same SessionManager to the exact baseline leaf between transports;
// this is synthetic mechanical evidence, never an owner/model transcript.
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
test('in-turn validation retires stale private preparation before the next request',async()=>{
 const observations=[];
 for(const outcome of [false,true,'after']) {
  let fail=false;const h=harness({appendFailure:type=>fail&&type==='osgk.action'?outcome:false});
  h.events.get('session_start')({reason:'startup'}, h.ctx);
  assert.ifError((await h.call('establish',semantic('governed'))).error);
  const prepared=await beforeTurn(h,'Synthetic explicit OPERATE transition; no model.');
  assert.match(prepared.message.content,/governance.continue-frame/);
  const receipts=h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-delivery').length;
  // Ordinary tools retain the valid preparation, and projection does not append chat.
  const ordinary=await h.tool.execute('synthetic-before-transition',{command:'git status --porcelain'},undefined,undefined,h.ctx);
  assert.ok(ordinary);assert.equal((await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx)).messages.filter(m=>m.customType==='osgk.cgf').length,0);
  assert.ifError((await h.call()).error); // Retrieval is observation, not a new determination.
  assert.equal((await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx)).messages.filter(m=>m.customType==='osgk.cgf').length,0);
  fail=true;const established=await h.call('establish',semantic('operate'));assert.ifError(established.error);
  assert.equal(established.result.details.osgk.determination.workingMode,'operate');
  const next=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
  observations.push({appendOutcome:outcome,initialContext:prepared.message.content,toolCommand:'establish --mode',toolResult:established.result.content[0].text,subsequentCGFContexts:next.messages.filter(m=>m.customType==='osgk.cgf'),receiptsBefore:receipts,receiptsAfter:h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-delivery').length});
  if(process.env.CGF_RETIREMENT_PATH)await writeFile(process.env.CGF_RETIREMENT_PATH,JSON.stringify({kind:'synthetic native SDK hooks and real CLI; no model',observations},null,2)+'\n');
  assert.equal(next.messages.filter(m=>m.customType==='osgk.cgf').length,0,'old GOVERNED preparation must not follow a valid OPERATE result');
  assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-delivery').length,receipts,'retirement writes no new receipt');
  assert.equal(h.manager.getBranch().filter(e=>e.type==='custom_message'&&e.customType==='osgk.cgf').length,0);
  fail=false;const later=await beforeTurn(h,'Synthetic later owner input');
  assert.match(later.message.content,outcome===false?/governance.continue-frame/:/governance.establish-frame/,'uncertain recording still forces fresh next turn');
 }
});


test('valid oversize determination retires preparation without claiming reusable history',{skip:process.platform==='win32'?'Oversized CLI input exceeds Windows process command-line limit before serving':false},async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'}, h.ctx);
 const prepared=await beforeTurn(h,'Synthetic oversize test');assert.ok(prepared.message);
 const value=semantic('governed');value.frame.authority.provenance=['Synthetic non-approval large input. '.repeat(1700)];
 const valid=await h.call('establish',value);assert.ifError(valid.error);
 assert.equal(valid.result.details.osgk.determination.workingMode,'governed');
 assert.equal(valid.result.details.osgk.historyRecorded,false);
 const projection=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
 assert.equal(projection.messages.filter(m=>m.customType==='osgk.cgf').length,0);
 assert.match((await beforeTurn(h,'Synthetic following turn')).message.content,/governance.establish-frame/);
});


test('fresh manual recovery retires failure guidance without validating a determination',async()=>{
 for(const outcome of [false,true,'after']) {
  let failReceipt=false,failAction=false;
  const h=harness({appendFailure:type=>type==='osgk.cgf-delivery'&&failReceipt?true:type==='osgk.action'&&failAction?outcome:false});
  h.events.get('session_start')({reason:'startup'},h.ctx);
  assert.ifError((await h.call('establish',semantic('governed'))).error);
  failReceipt=true;assertUnavailable((await beforeTurn(h)).message.content,'osgk-automatic-preparation-unavailable');
  failReceipt=false;failAction=true;
  const refused=await h.call('establish');assert.ok(refused.error);assert.equal(refused.record,undefined);
  const full=await h.call();assert.ifError(full.error);
  assert.equal(full.result.details.osgk.kind,'instructions-served');assert.equal(full.result.details.osgk.determination,null);
  const next=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
  assert.equal(next.messages.filter(m=>m.customType==='osgk.cgf').length,0,'exact delivered manual result supersedes failure, not recording uncertainty');
  failAction=false;assistantQuestion(h);
  assert.ok((await beforeTurn(h,'Synthetic answer')).message,'prior failure/unknown recording cannot revive a question');
  assert.ok((await beforeTurn(h,'Synthetic unrelated input')).message);
 }
});

test('selected target remains available on an unborn checked-out branch',async()=>{
 const repo=await realpath(await mkdtemp(join(tmpdir(),'cgf-unborn-tree-')));
 try {
  execFileSync('git',['init','-b','main',repo],{stdio:'ignore'});
  const marker=join(repo,'improvements/features/new-idea/improvement.md');
  await mkdir(dirname(marker),{recursive:true});await writeFile(marker,'# New idea\n');
  const evidence=await selectedTargetEvidence(repo,{kind:'improvement',identity:'new-idea'});
  assert.equal(evidence.existing,true);
  assert.equal(evidence.active[0].observedBranch,'main');
 } finally {await rm(repo,{recursive:true,force:true});}
});

test('local catalog includes other worktree uncommitted markers, provenance, archives and incomplete roots',async()=>{
 const repo=await realpath(await mkdtemp(join(tmpdir(),'cgf-local-trees-')));
 const git=(...args)=>execFileSync('git',args,{cwd:repo,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
 const file=async(base,path,text)=>{await mkdir(dirname(join(base,path)),{recursive:true});await writeFile(join(base,path),text);};
 const other=join(repo,'other checkout'),detached=join(repo,'detached checkout'),missing=join(repo,'missing checkout');
 try {
  git('init','-b','main');
  await file(repo,'roadmaps/base/roadmap.md','# Base strategy\n');git('add','.');git('commit','-m','base');
  git('symbolic-ref','refs/remotes/origin/HEAD','refs/remotes/origin/main');
  git('worktree','add','-b','topic-without-convention',other);
  git('worktree','add','--detach',detached);git('worktree','add','-b','missing-topic',missing);
  await file(other,'improvements/features/new-idea/improvement.md','# Other tree title\n');
  await file(detached,'improvements/bugs/detached-idea/improvement.md','# Detached idea\n');
  const before=git('status','--porcelain');const catalog=await targetCatalog(repo);assert.equal(catalog.coverage.complete,true);
  assert.equal(git('status','--porcelain'),before);
  const row=catalog.candidates.find(row=>row.identity==='new-idea');assert.equal(row.title,'Other tree title');
  assert.equal(row.sources[0].worktreeRoot,other);assert.equal(row.sources[0].observedBranch,'topic-without-convention');
  assert.equal(catalog.candidates.filter(row=>row.identity==='base').length,1);
  const text=factPresenters['target-catalog'](catalog);
  assert.ok(text.includes('new-idea [topic-without-convention]'));assert.ok(text.includes('detached-idea [detached worktree]'));
  assert.ok(text.includes('- base\n'));
  assert.ok((await selectedTargetEvidence(repo,{kind:'improvement',identity:'new-idea'})).existing);
  await file(other,'improvements/archive/2026-10-01-new-idea/improvement.md','# Archived idea\n');
  assert.ok((await selectedTargetEvidence(repo,{kind:'improvement',identity:'new-idea'})).archived);
  const archivedCatalog=await targetCatalog(repo);assert.throws(()=>qualifyTarget({kind:'improvement',identity:'new-idea'},archivedCatalog,'osgk-improvement-capture'),{code:'archived-target-requires-owning-route'});
  const gitFile=await readFile(join(other,'.git'),'utf8');
  // Open the existing owned fixture file: Git marks it hidden on Windows,
  // where an O_CREAT overwrite is refused. Preserve attributes and permissions.
  const replaceGitFile=async text=>{const handle=await open(join(other,'.git'),'r+');try{await handle.truncate(0);await handle.writeFile(text);}finally{await handle.close();}};
  const foreign=join(repo,'foreign repository');await mkdir(foreign);
  execFileSync('git',['init','-b','main',foreign],{stdio:'ignore'});
  try {
   await replaceGitFile(`gitdir: ${join(foreign,'.git')}\n`);
   const refused=await targetCatalog(repo);assert.equal(refused.coverage.complete,false);
   assert.ok(refused.coverage.sources.some(source=>source.diagnostic==='foreign-target-worktree'));
  }finally{await replaceGitFile(gitFile);}
  await symlink(process.platform==='win32'?join(other,'improvements/features/new-idea'):'missing',join(other,'improvements/features/unsafe'),dependencyLinkType);
  const unsafe=await targetCatalog(repo);assert.equal(unsafe.coverage.complete,false);
  await assert.rejects(selectedTargetEvidence(repo,{kind:'improvement',identity:'unsafe'}),{code:'selected-target-source-unavailable'});
  await rm(join(other,'improvements/features/unsafe'));
  await rm(missing,{recursive:true,force:true});const afterRemoval=git('status','--porcelain');const incomplete=await targetCatalog(repo);
  assert.equal(incomplete.coverage.complete,true);assert.ok(incomplete.coverage.sources.some(s=>s.source.includes('missing checkout')&&s.status==='absent'&&s.diagnostic==='registered-worktree-not-present'));
  assert.ok(factPresenters['target-catalog'](incomplete).includes('1 registered worktree is no longer present locally'));
  assert.ok((await selectedTargetEvidence(repo,{kind:'improvement',identity:'new-idea'})).archived,'known absent root must not prevent checking available worktree archives');
  assert.equal(git('status','--porcelain'),afterRemoval,'discovery must not mutate the current checkout');
 }finally{await rm(repo,{recursive:true,force:true});}
});


test('compact target labels prefer actual local own branch and retain detached or unknown placement',()=>{
 const source=branch=>({source:'worktree:/'+(branch??'detached'),worktreeRoot:'/worktree',observedBranch:branch,status:'active',path:'marker'});
 const row=(identity,sources,more={})=>({kind:'change',identity,status:'active',onDefaultBranch:false,sources,...more});
 const value={defaultInspected:true,coverage:{complete:true,sources:[]},candidates:[
  row('shared',[source('main'),source('topic')],{onDefaultBranch:true}),
  row('own',[source('other'),source('change/own')]),
  row('fallback',[source('z-topic'),source('a-topic')]),row('detached',[source(null)]),row('unknown',[])]};
 const text=factPresenters['target-catalog'](value);
 assert.ok(text.includes('- shared\n'));assert.ok(text.includes('- own [change/own]'));
 assert.ok(!text.includes('z-topic'));assert.ok(text.includes('- fallback [a-topic]'));
 assert.ok(text.includes('- detached [detached worktree]'));assert.ok(text.includes('- unknown [placement unconfirmed]'));
});

test('fetched origin default does not establish target presence in the available default checkout',async()=>{
 const repo=await realpath(await mkdtemp(join(tmpdir(),'cgf-default-alias-')));
 const git=(...args)=>execFileSync('git',args,{cwd:repo,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
 try{
  git('init','-b','main');
  await writeFile(join(repo,'base'),'base');git('add','.');git('commit','-m','base');const before=git('rev-parse','HEAD');
  git('switch','-c','topic');await mkdir(join(repo,'improvements/features/shared'),{recursive:true});await writeFile(join(repo,'improvements/features/shared/improvement.md'),'# Shared idea\n');git('add','.');git('commit','-m','shared');
  git('update-ref','refs/remotes/origin/main',git('rev-parse','HEAD'));git('symbolic-ref','refs/remotes/origin/HEAD','refs/remotes/origin/main');git('switch','main');assert.equal(git('rev-parse','HEAD'),before);
  const value=await targetCatalog(repo);
  assert.ok(!value.candidates.some(r=>r.identity==='shared'));assert.equal(value.defaultInspected,true);
  assert.equal(value.defaultRefs.length,0);
 }finally{await rm(repo,{recursive:true,force:true});}
});

test('single frame selectors share canonical rules and native qualification stays independent',async()=>{
 const {runConfirmFrame}=await import('../.openspec-kit/config/agent-actions/governance/command.mjs');
 const loaded=await loadAction(fixture),rules=await readFile(join(fixture,'.openspec-kit/templates/agents-block.md'),'utf8');
 const kernel=nestInstructionHeadings(instructionSection(rules,'frame-decision-rules',true));
 for(const id of ['governance.establish-frame','governance.continue-frame']) {
  const action=loaded.action.actions[id],body=await renderAction(fixture,action);
  assert.deepEqual(action.facts,['git.branch','git.branch-target','worktree.identity']);assert.equal(body.split(kernel).length-1,0);assert.ok(body.includes('AGENTS.md#frame-decision-rules'));assert.ok(body.includes('Canonical worktree (`worktree.identity`) path'),id+' submission step names the canonical worktree');
  assert.deepEqual(action.rules.filter(r=>r.delivery==='reference').map(r=>r.anchor),id==='governance.establish-frame'?['frame-decision-rules']:['frame-decision-rules','working-mode-guidance']);
  if(id.startsWith('governance.continue-')) {
   assert.equal(action.procedure,'.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md');
   const procedure=nestInstructionHeadings((await readFile(join(fixture,action.procedure),'utf8')).trim().replace(/\]\((?:\.\.\/)+AGENTS.md#/gu,'](AGENTS.md#'));
   assert.equal(body.split(procedure).length-1,1);
   for(const mode of ['governed','operate','direct','read-only']) {
    const fragment=nestInstructionHeadings(instructionSection(rules,mode+'-working-mode',true));
    assert.equal(body.split(fragment).length-1,0,'mode policy is referenced, never inserted');
    assert.equal(body.includes('AGENTS.md#continue-'+mode),false,'generic action references conditional obligations, not individual mode sections');
   }
  }
 }
 assert.equal(loaded.action.actions['governance.resolve-frame'],undefined);
 const counts={catalog:0,selected:0};
 const options={native:{verified:false,reason:'No-model single frame selection fixture'},collectors:{'target.catalog':()=>{counts.catalog++;assert.fail('unrelated catalog');},'target.selected':async()=>{counts.selected++;return selectedTargetEvidence(fixture,semantic('governed').frame.target);}}};
 const fresh=await runConfirmFrame(['retrieve'],fixture,()=>assert.fail(),options);
 assert.equal(fresh.invocation.action,'governance.establish-frame');assert.equal(counts.catalog,0);
 const h=harness();const refused=await h.call('establish');assert.ok(refused.error);assert.equal(refused.record,undefined);
 const validated=await runConfirmFrame(['establish'],fixture,async()=>semantic('governed'),options);
 assert.equal(counts.catalog,0);assert.equal(counts.selected,2);assert.equal(validated.invocation.action,'governance.after-validation');
 assert.ok(validated.invocation.rechecks.some(r=>r.definition==='target.selected'&&r.before===r.after));
 const invalid=semantic('governed');invalid.frame.target.identity='missing-target';
 await assert.rejects(runConfirmFrame(['establish'],fixture,async()=>invalid,options));
 assert.equal(counts.catalog,0);assert.equal(counts.selected,3,'each submitted target qualifies selected evidence');
});

test('delivered native batches preserve identical occurrences after valid retirement',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);await beforeTurn(h);
 const submitted=await h.call('establish --mode read-only');assert.equal(submitted.error,undefined);
 const before=h.manager.getBranch().filter(e=>e.customType==='osgk.action'&&e.data.native.origin==='pre-model').length;
 const first=h.manager.appendMessage({role:'user',content:'Do not mutate files.',timestamp:Date.now()});
 const second=h.manager.appendMessage({role:'user',content:'Do not mutate files.',timestamp:Date.now()});assert.notEqual(first,second);
 const messages=h.manager.buildSessionContext().messages;
 const projected=await h.events.get('context')({messages},h.ctx);
 assert.equal(projected.messages.filter(m=>m.role==='user'&&m.content==='Do not mutate files.').length,2);
 assert.equal(projected.messages.filter(m=>m.customType==='osgk.cgf'&&m.content.includes('Automatic pre-model Governance context')).length,2);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.action'&&e.data.native.origin==='pre-model').length,before+2);
 await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.action'&&e.data.native.origin==='pre-model').length,before+2);
});

test('final responses create no repeat body and queued answers each get ordinary projection',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);await beforeTurn(h);
 assistantQuestion(h,'Synthetic failed final response','error');
 let projected=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
 assert.equal(projected.messages.filter(m=>m.customType==='osgk.cgf').length,0);
 assistantQuestion(h);projected=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
 assert.equal(projected.messages.filter(m=>m.customType==='osgk.cgf').length,0);
 for(let i=0;i<2;i++) {
  h.manager.appendMessage({role:'user',content:'target-a',timestamp:Date.now()});
  projected=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
  assert.equal(projected.messages.filter(m=>m.customType==='osgk.cgf').length,1);
 }
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-question-consumed').length,0);
});

test('manual recovery requires exact outgoing result and retained source binding after retirement',async()=>{
 const h=harness({appendFailure:type=>type==='osgk.cgf-delivery'});h.events.get('session_start')({reason:'startup'},h.ctx);
 assertUnavailable((await beforeTurn(h)).message.content,'osgk-automatic-preparation-unavailable');
 const manual=await h.call();assert.equal(manual.error,undefined);
 const original=h.manager.buildSessionContext().messages;
 const altered=original.map(m=>m.role==='toolResult'&&m.toolCallId===manual.id?{...m,content:[{type:'text',text:'Replaced result'}]}:m);
 let projected=await h.events.get('context')({messages:altered},h.ctx);
 assert.ok(projected.messages.some(m=>m.customType==='osgk.cgf'));
 const fresh=await h.call();assert.equal(fresh.error,undefined);
 projected=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
 assert.ok(!projected.messages.some(m=>m.customType==='osgk.cgf'));
 const path=join(fixture,'.openspec-kit/config/agent-actions/governance/procedures/establish-frame.md'),saved=await readFile(path,'utf8');
 try {
  await writeFile(path,saved+'\nSynthetic changed instruction source.\n');
  const failures=h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-failed').length;
  projected=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
  assert.ok(!projected.messages.some(m=>m.customType==='osgk.cgf'));
  assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-failed').length,failures,'candidate drift adds no failure; prior recording uncertainty remains');
 } finally {await writeFile(path,saved);}
});


test('generated stable policy has one owner and refuses ambiguous or drifting managed entry',async(t)=>{
 const {managedEntryOutputs}=await import('../.openspec-kit/bin/generate-agent-action-catalog.mjs');
 const agentsPath=join(fixture,'AGENTS.md'),original=await readFile(agentsPath,'utf8');
 const outputs=await managedEntryOutputs(fixture);
 const lf=text=>text.replaceAll('\r\n','\n');
 assert.equal(lf(outputs['AGENTS.md']),lf(original));
 assert.deepEqual(Object.keys(outputs), ['AGENTS.md'], 'authored template is never a generator output');
 const canonical=await readFile(join(fixture,'.openspec-kit/templates/agents-block.md'),'utf8');
 for(const anchor of ['frame-decision-rules','working-mode-guidance'])assert.equal(
  instructionSection(original.split('<!-- END OPENSPEC GOVERNANCE KIT -->')[0],anchor,true),
  instructionSection(canonical.split('<!-- END OPENSPEC GOVERNANCE KIT -->')[0],anchor,true));
 for(const action of Object.values((await loadAction(fixture)).action.actions)){
  const body=await renderAction(fixture,action);
  assert.ok(action.rules.every(r=>r.delivery==='reference'));
  for(const rule of action.rules){assert.ok(body.includes('AGENTS.md#'+rule.anchor));instructionSection(original,rule.anchor,true);}
  assert.doesNotMatch(body,/^#{1,6} (Frame Decision Rules|Working mode guidance common|Continue (GOVERNED|OPERATE|DIRECT|READ-ONLY))$/mu);
 }
 try {
  await writeFile(agentsPath,original+'\n<!-- BEGIN OPENSPEC GOVERNANCE KIT -->\n');
  await assert.rejects(managedEntryOutputs(fixture),/managed-block-ambiguous/);
  await writeFile(agentsPath,original.replace('## OpenSpec Governance Kit','## Changed managed entry'));
  assert.equal((await managedEntryOutputs(fixture))['AGENTS.md'], original, 'normal generation refreshes the root copy');
  process.argv.push('--check');
  try {await assert.rejects(managedEntryOutputs(fixture),/managed-entry-drift/);} finally {process.argv.pop();}
  await rm(agentsPath);
  await t.test('symbolic managed-entry source is refused',async(linkTest)=>{
   try{await symlink(join(fixture,'.openspec-kit/templates/agents-block.md'),agentsPath);}
   catch(error){if(process.platform==='win32'&&error.code==='EPERM'){linkTest.skip('File symlink privilege unavailable; no machine policy change');return;}throw error;}
   await assert.rejects(managedEntryOutputs(fixture),/managed-entry-source-invalid/);
  });
 } finally {await rm(agentsPath,{force:true});await writeFile(agentsPath,original);}
});


test('a session without the loaded managed block blocks continuing context and fresh projection',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);await beforeTurn(h);
 h.ctx.getSystemPrompt=()=>'';
 const next=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
 assertUnavailable(next.messages.find(m=>m.customType==='osgk.cgf').content,'osgk-context-binding-changed','system-prompt-missing');
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-failed').at(-1).data.diagnostic,'osgk-context-binding-changed');
 assertUnavailable((await beforeTurn(h,'new input without kernel')).message.content,'osgk-context-binding-changed','system-prompt-missing');
});

test('cancelled delivered batch is not replayed or certified as healthy',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);await beforeTurn(h);
 for(const content of ['Stop mutation.','Keep publication paused.'])h.manager.appendMessage({role:'user',content,timestamp:Date.now()});
 h.ctx.signal={aborted:true};
 const failed=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
 assertUnavailable(failed.messages.find(m=>m.customType==='osgk.cgf').content,'osgk-context-receipt-uncertain');
 const count=h.manager.getBranch().filter(e=>e.customType==='osgk.action').length;
 h.ctx.signal={aborted:false};await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.action').length,count,'failed observed occurrences are not prepared again');
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-delivery').length,1,'cancelled batch has no successful delivery receipts');
});

test('continuation cannot silently lose its current validated state result',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);
 const state=await h.call('establish',semantic('governed'));assert.ifError(state.error);await beforeTurn(h,'Synthetic continued governed work');
 const stripped=h.manager.buildSessionContext().messages.filter(m=>!(m.role==='toolResult'&&m.toolCallId===state.id));
 const next=await h.events.get('context')({messages:stripped},h.ctx);
 assertUnavailable(next.messages.find(m=>m.customType==='osgk.cgf')?.content,'osgk-context-binding-changed','state-result-mismatch','missing current state must block, not silently continue with only policy');
});

test('current-state binding rejects modified, duplicated or errored outgoing results',async()=>{
 for(const variant of ['modified','duplicate','error']) {
  const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);
  const established=await h.call('establish',semantic('direct'));assert.ifError(established.error);await beforeTurn(h,'Continue within approved fixture scope');
  const messages=h.manager.buildSessionContext().messages;const result=messages.find(m=>m.role==='toolResult'&&m.toolCallId===established.id);
  const altered=variant==='duplicate'?[...messages,result]:messages.map(m=>m===result?variant==='error'?{...m,isError:true}:{...m,content:[{type:'text',text:'Changed state result'}]}:m);
  const next=await h.events.get('context')({messages:altered},h.ctx);
  assertUnavailable(next.messages.find(m=>m.customType==='osgk.cgf').content,'osgk-context-binding-changed','state-result-mismatch');
 }
});

test('new validated mode, including uncertain recording, must remain visible rather than old state',async()=>{
 for(const outcome of [false,true,'after']) {
  let fail=false;const h=harness({appendFailure:type=>fail&&type==='osgk.action'?outcome:false});h.events.get('session_start')({reason:'startup'},h.ctx);
  assert.ifError((await h.call('establish',semantic('governed'))).error);await beforeTurn(h,'Synthetic approved mode change');
  fail=true;const current=await h.call('establish',semantic('operate'));assert.ifError(current.error);
  const messages=h.manager.buildSessionContext().messages;
  const continued=(await h.events.get('context')({messages},h.ctx)).messages;
  assert.equal(continued.filter(m=>m.customType==='osgk.cgf').length,0);
  const reminders=continued.filter(m=>JSON.stringify(m.content).includes('Governance context for this response'));
  assert.equal(reminders.length,outcome===false?1:0);
  if(reminders.length)assert.match(JSON.stringify(reminders[0].content),/Working mode:\*\* OPERATE/);
  const lost=messages.filter(m=>!(m.role==='toolResult'&&m.toolCallId===current.id));
  const next=await h.events.get('context')({messages:lost},h.ctx);
  assertUnavailable(next.messages.find(m=>m.customType==='osgk.cgf').content,'osgk-context-binding-changed','state-result-mismatch');
 }
});

const count=(h,type)=>h.manager.getBranch().filter(e=>e.customType===type).length;
const reminderOnly=messages=>messages.filter(m=>String(JSON.stringify(m.content)).includes('Governance context for this response'));
async function compacted(h,options={}) {
 h.events.get('session_start')({reason:'startup'},h.ctx);
 const state=await h.call('establish',semantic('governed'),options);assert.ifError(state.error);
 if(options.lostResult)h.manager.appendMessage({role:'toolResult',toolCallId:state.id,toolName:'bash',content:[{type:'text',text:'Synthetic errored result'}],isError:true,timestamp:Date.now()});
 await beforeTurn(h,'Continue with current scope');
 const user=h.manager.getBranch().findLast(e=>e.message?.role==='user');
 h.manager.appendCompaction('Synthetic incomplete summary: original state and scope are omitted.',user.id,3000);
 return state;
}

test('native compaction of the current state result keeps one record-qualified reminder',async()=>{
 const h=harness();const state=await compacted(h);
 const messages=h.manager.buildSessionContext().messages;assert.ok(!messages.some(m=>m.role==='toolResult'&&m.toolCallId===state.id));
 const before=['osgk.action','osgk.cgf-delivery','osgk.cgf-failed'].map(type=>count(h,type));
 for(let i=0;i<2;i++) {
  const next=(await h.events.get('context')({messages},h.ctx)).messages;
  assert.equal(next.filter(m=>m.customType==='osgk.cgf').length,0);
  const reminders=reminderOnly(next);assert.equal(reminders.length,1);
  assert.match(JSON.stringify(reminders[0].content),/Working mode:\*\* GOVERNED/);
 }
 assert.deepEqual(['osgk.action','osgk.cgf-delivery','osgk.cgf-failed'].map(type=>count(h,type)),before);
});

test('native compaction fails closed unless the single native record and every other check qualify',async()=>{
 const path=join(fixture,'.openspec-kit/config/agent-actions/governance/continue-frame.yaml');
 const variants={
  'no record':{cause:'state-result-mismatch',records:0,results:1,errored:false,setup(h,state){const branch=h.manager.getBranch.bind(h.manager);h.manager.getBranch=()=>branch().filter(e=>!(e.customType==='osgk.action'&&e.data?.native?.toolCallId===state.id));}},
  'one mismatched record':{cause:'state-result-mismatch',records:1,results:1,errored:false,setup(h,state){const branch=h.manager.getBranch.bind(h.manager);h.manager.getBranch=()=>branch().map(e=>e.customType==='osgk.action'&&e.data?.native?.toolCallId===state.id?{...e,data:{...e.data,result:{...e.data.result,state:semantic('operate')}}}:e);}},
  'duplicate records':{cause:'state-result-mismatch',records:2,results:1,errored:false,setup(h,state){h.manager.appendCustomEntry('osgk.action',state.record);}},
  'one errored result':{cause:'state-result-mismatch',records:1,results:1,errored:true,options:{lostResult:true}},
  'result in the kept range':{cause:'state-result-mismatch',records:1,results:1,errored:false,setup(h){h.manager.appendCompaction('Synthetic summary keeping everything.',h.manager.getBranch()[0].id,3000);},drop:true},
  'kernel missing':{cause:'system-prompt-missing',records:1,results:1,errored:false,setup(h){h.ctx.getSystemPrompt=()=>'';}},
  'source changed':{records:1,results:1,errored:false,async setup(){await writeFile(path,(await readFile(path,'utf8'))+'# Synthetic source drift\n');}},
  'session changed':{cause:'session-or-worktree-changed',records:1,results:1,errored:false,setup(h){h.manager.getSessionId=()=>'different-session';}},
  'worktree changed':{cause:'session-or-worktree-changed',records:1,results:1,errored:false,async setup(h){const alias=join(tmpdir(),'cgf-alias-'+(++serial));await symlink(fixture,alias,process.platform==='win32'?'junction':'dir');h.ctx.cwd=alias;h.cleanup=()=>rm(alias,{force:true});}},
  'delivery entry missing':{cause:'retained-entry-missing',records:1,results:1,errored:false,setup(h){const branch=h.manager.getBranch.bind(h.manager);h.manager.getBranch=()=>branch().filter(e=>e.customType!=='osgk.cgf-delivery');}},
 };
 const original=await readFile(path,'utf8');
 for(const [name,variant] of Object.entries(variants)) {
  const h=harness();
  try {
   const state=await compacted(h,variant.options);await variant.setup?.(h,state);
   const branch=h.manager.getBranch();
   assert.equal(branch.filter(e=>e.customType==='osgk.action'&&e.data?.native?.toolCallId===state.id).length,variant.records,name);
   const results=branch.filter(e=>e.message?.role==='toolResult'&&e.message.toolCallId===state.id);
   assert.equal(results.length,variant.results,name);assert.equal(results.every(e=>e.message.isError===true),variant.errored,name);
   const messages=h.manager.buildSessionContext().messages.filter(m=>!(variant.drop&&m.role==='toolResult'&&m.toolCallId===state.id));
   assert.ok(!messages.some(m=>m.role==='toolResult'&&m.toolCallId===state.id),name);
   const next=(await h.events.get('context')({messages},h.ctx)).messages;
   if(name==='source changed') {
    assert.equal(next.filter(m=>m.customType==='osgk.cgf').length,0);
    assert.match(JSON.stringify(reminderOnly(next)),/Candidate rules have not been adopted/);
    assert.match(JSON.stringify(reminderOnly(next)),/unexpected, outside scope, unattributed or uncertain, stop dependent work/);
    assert.equal(count(h,'osgk.cgf-failed'),0);
   } else {
    assertUnavailable(next.find(m=>m.customType==='osgk.cgf')?.content??'','osgk-context-binding-changed',variant.cause);
    const failure=h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-failed').at(-1)?.data;
    assert.equal(failure?.diagnostic,'osgk-context-binding-changed',name);assert.equal(failure?.cause,variant.cause,name);
   }
  } finally {await writeFile(path,original);await h.cleanup?.();}
 }
});

test('uncertain recording after native compaction shows no qualified reminder',async()=>{
 const h=harness({appendFailure:type=>type==='osgk.action'?'after':false});const state=await compacted(h);
 assert.notEqual(state.result.details.osgk.historyRecorded,true);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.action'&&e.data?.native?.toolCallId===state.id).length,1);
 const next=(await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx)).messages;
 assert.equal(reminderOnly(next).length,0);
});

test('owner message after native compaction continues the record-qualified state',async()=>{
 const h=harness();await compacted(h);
 const projected=await beforeTurn(h,'Next owner message');
 assert.ok(projected,'next owner message receives a projection');
 assert.doesNotMatch(projected.message.content,/Establish Working State/);
 assert.match(projected.message.content,/## Selected action\n\ngovernance.continue-frame/);
 assert.match(projected.message.content,/Working mode:\*\* GOVERNED/);
 const next=(await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx)).messages;
 assert.equal(next.filter(m=>m.customType==='osgk.cgf').length,0);
 assert.equal(reminderOnly(next).length,1);
});

test('qualified manual recovery clears missing-state failure without reviving an old frame',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);
 const state=await h.call('establish',semantic('governed'));assert.ifError(state.error);await beforeTurn(h,'Continue within existing scope');
 const withoutState=()=>h.manager.buildSessionContext().messages.filter(m=>!(m.role==='toolResult'&&m.toolCallId===state.id));
 assert.ok((await h.events.get('context')({messages:withoutState()},h.ctx)).messages.some(m=>m.customType==='osgk.cgf'));
 const manual=await h.call();assert.ifError(manual.error);assert.equal(manual.result.details.osgk.kind,'instructions-served');assert.equal(manual.result.details.osgk.state,null,'uncertain history does not reconstruct or authorize the old frame');
 for(let i=0;i<2;i++)assert.equal((await h.events.get('context')({messages:withoutState()},h.ctx)).messages.filter(m=>m.customType==='osgk.cgf').length,0,'fresh qualified manual instructions supersede missing-state notice');
 await beforeTurn(h,'Ordinary next input');
 assert.equal((await h.events.get('context')({messages:withoutState()},h.ctx)).messages.filter(m=>m.customType==='osgk.cgf').length,0,'fresh qualification remains usable on later ordinary input');
});


test('parser and target-source safety bytes bind identity and refuse stale instructions',async()=>{
 for(const name of ['yaml','safe-files']) {
  const loaded=await loadAction(fixture),before=await actionSourceIdentity(fixture,loaded);
  assert.equal(await actionSourceIdentity(fixture,loaded),before);
  const h=harness();const delivered=await h.call();assert.ifError(delivered.error);
  const path=join(fixture,'.openspec-kit/lib/agent-action-runtime',name+'.mjs'),original=await readFile(path);
  try {
   await writeFile(path,Buffer.concat([original,Buffer.from('\n// Synthetic source-only drift\n')]));
   assert.notEqual(await actionSourceIdentity(fixture,loaded),before,name);
   const stale=await h.call('establish',semantic('direct'),{sourceDrift:true});
   assert.ok(stale.error,name);assert.match(stale.error.message,/working-source-context-changed/u);
   assert.ok(!stale.record||stale.record.result.kind==='error','no successful stale invocation');
  } finally {await writeFile(path,original);}
  assert.equal(await actionSourceIdentity(fixture,loaded),before);
 }
});


// Confirmation continuity: actual native Bash and existing SessionManager,
// no model calls, no diagnostic latch perturbation or alternate confirmation engine.
async function continuityCommand(h, command, signal, onUpdate) {
 const id='continuity-fixture-'+(++serial);
 let result,error;
 try {result=await h.tool.execute(id,{command,timeout:10},signal,onUpdate,h.ctx);}catch(e){error=e;}
 h.manager.appendMessage({role:'toolResult',toolCallId:id,toolName:'bash',content:[{type:'text',text:result?.content?.[0]?.text??error?.message??''}],isError:Boolean(error)||result?.isError===true,timestamp:Date.now()});
 const actions=h.manager.getBranch().filter(e=>e.customType==='osgk.action'&&e.data?.native?.toolCallId===id);
 return {id,result,error,actions};
}
// The native discovery result supplies the executable; no host path is assumed.
async function withShellSettings(t,run) {
 const globalPath=join(isolatedAgentDir,'settings.json'),projectPath=join(fixture,'.pi/settings.json');
 await mkdir(dirname(projectPath),{recursive:true});
 const discovered=await createBashTool(fixture).execute('shell-discovery',{command:'printf "%s" "$BASH"',timeout:10});
 const executable=discovered.content[0].text;
 const globalShell=join(isolatedAgentDir,'global-bash'),projectShell=join(isolatedAgentDir,'project-bash');
 try {
  try {await symlink(executable,globalShell,'file');await symlink(executable,projectShell,'file');}
  catch(error) {if(process.platform==='win32'&&['EPERM','EACCES'].includes(error.code)){t.skip('Distinct executable symlinks require separately qualified Windows privileges');return;}throw error;}
  const set=async(global={},project={})=>{
   await writeFile(globalPath,JSON.stringify(global));await writeFile(projectPath,JSON.stringify(project));
  };
  await run({globalPath,projectPath,globalShell,projectShell,set});
 } finally {
  settingsReadFault=null;settingsTransports=null;
  for(const path of [globalPath,projectPath,globalShell,projectShell])await rm(path,{force:true});
 }
}
test('shell settings: persisted selection follows public trust/precedence and refreshes current context',async(t)=>{
 await withShellSettings(t,async({globalShell,projectShell,set})=>{
  const h=harness();
  for(const [global,project,trusted,expected] of [
   [{shellPath:globalShell},{},true,globalShell],
   [{shellPath:globalShell},{shellPath:projectShell},true,projectShell],
   [{shellPath:globalShell},{shellPath:projectShell},false,globalShell],
   [{shellPath:projectShell},{},true,projectShell],
  ]) {
   await set(global,project);h.ctx.isProjectTrusted=()=>trusted;
   const publicSettings=SettingsManager.create(h.ctx.cwd,getAgentDir(),{projectTrusted:trusted});
   assert.deepEqual(publicSettings.drainErrors(),[]);assert.equal(publicSettings.getShellPath(),expected);
   const observed=await continuityCommand(h,'printf "%s" "$BASH"');assert.ifError(observed.error);
   assert.equal(observed.result.content[0].text,expected);
  }
  const other=join(fixture,'shell-other-project');await mkdir(join(other,'.pi'),{recursive:true});
  await writeFile(join(other,'.pi/settings.json'),JSON.stringify({shellPath:globalShell}));
  h.ctx.cwd=other;
  const current=await continuityCommand(h,'printf "%s" "$BASH"');assert.ifError(current.error);
  assert.equal(current.result.content[0].text,globalShell);
 });
});
test('shell settings: absence discovers natively, explicit invalid path and applicable load errors refuse and recover',async(t)=>{
 await withShellSettings(t,async({globalPath,projectPath,globalShell,set})=>{
  const h=harness(),marker=join(fixture,'refused-shell-command');
  await set();
  const expected=await createBashTool(fixture).execute('default-shell',{command:'printf "%s" "$BASH"',timeout:10});
  const absent=await continuityCommand(h,'printf "%s" "$BASH"');assert.ifError(absent.error);
  assert.equal(absent.result.content[0].text,expected.content[0].text);
  const command=`printf executed > '${marker}'`;
  const directories=[];settingsTransports=directories;
  await set({shellPath:join(isolatedAgentDir,'nonexistent-bash')});
  const invalid=await continuityCommand(h,command);assert.ok(invalid.error);assert.match(invalid.error.message,/shell|bash|not found|does not exist/i);
  for(const [scope,path,kind] of [['global',globalPath,'parse'],['project',projectPath,'parse'],['global',globalPath,'read']]) {
   await set({shellPath:globalShell});
   if(kind==='parse')await writeFile(path,'{ private malformed settings');else settingsReadFault=path;
   const refused=await continuityCommand(h,command);assert.ok(refused.error);
   assert.equal(refused.error.message,`osgk-bash-settings-unreadable: ${scope} settings ${kind} error. Recovery: owner-action. Ask the owner to repair the named Pi settings file.`);
   settingsReadFault=null;
   await assert.rejects(access(marker),/ENOENT/);
   await set({shellPath:globalShell});
   const recovered=await continuityCommand(h,'printf recovered');assert.ifError(recovered.error);assert.equal(recovered.result.content[0].text,'recovered');
  }
  await set({shellPath:globalShell});await writeFile(projectPath,'{ untrusted malformed settings');h.ctx.isProjectTrusted=()=>false;
  assert.ifError((await continuityCommand(h,'printf excluded')).error);
  assert.ok(directories.length>=8);for(const directory of directories)await assert.rejects(access(directory),/ENOENT/);
  await assert.rejects(access(marker),/ENOENT/);
 });
});
test('shell settings: configured native calls preserve correlation, pinned runtime and failure/cancellation cleanup',async(t)=>{
 await withShellSettings(t,async({globalShell,set})=>{
  await set({shellPath:globalShell});const h=harness(),directories=[];settingsTransports=directories;
  const marker=join(fixture,'construction-refused-command');
  h.ctx.isProjectTrusted=()=>{throw Error('Synthetic trust construction failure');};
  const failed=await continuityCommand(h,`printf executed > '${marker}'`);assert.match(failed.error.message,/Synthetic trust construction failure/);
  await assert.rejects(access(marker),/ENOENT/);h.ctx.isProjectTrusted=()=>true;
  const confirmed=await h.call('establish',semantic('read-only'));assert.ifError(confirmed.error);
  assert.equal(confirmed.record.native.toolCallId,confirmed.id);assert.equal(confirmed.record.native.sessionId,h.manager.getSessionId());
  assert.equal(confirmed.result.details.osgk.historyRecorded,true);
  const runtime=await continuityCommand(h,'openspec --version');assert.ifError(runtime.error);assert.equal(runtime.result.content[0].text.trim(),'1.14.1');
  const shadowDir=join(isolatedAgentDir,'shadow-bin'),shadowMarker=join(fixture,'shadow-openspec-ran');
  await mkdir(shadowDir);
  await writeFile(join(shadowDir,'openspec'),`#!/bin/sh\nprintf shadow > '${shadowMarker}'\n`,{mode:0o755});
  const previousPath=process.env.PATH;
  process.env.PATH=shadowDir+(process.platform==='win32'?';':':')+previousPath;
  const guard=join(fixture,'.openspec-kit/lib/openspec-runtime/bash-init.sh');
  const guardSource=await readFile(guard);
  const contract=join(fixture,'.openspec-kit/config/openspec-compatibility.json');
  const contractSource=await readFile(contract);
  try {
   const pinned=await continuityCommand(h,'openspec --version');assert.ifError(pinned.error);assert.equal(pinned.result.content[0].text.trim(),'1.14.1');
   await rm(guard);
   const missing=await continuityCommand(h,'openspec --version');assert.ok(missing.error);
   await writeFile(guard,guardSource);
   const invalidContract=JSON.parse(contractSource);invalidContract.requiredOpenSpecVersion='0.0.0';
   await writeFile(contract,JSON.stringify(invalidContract));
   const refused=await continuityCommand(h,'openspec --version');assert.ok(refused.error);
   await assert.rejects(access(shadowMarker),/ENOENT/);
  } finally {
   if(previousPath===undefined)delete process.env.PATH;else process.env.PATH=previousPath;
   await writeFile(guard,guardSource);await writeFile(contract,contractSource);
  }
  const ordinary=await continuityCommand(h,'printf configured-error; exit 7');assert.match(ordinary.error.message,/configured-error/);assert.match(ordinary.error.message,/code 7/);
  const controller=new AbortController();controller.abort();
  const cancelled=await continuityCommand(h,'sleep 30',controller.signal);assert.match(cancelled.error.message,/Command aborted/);
  assert.ifError((await continuityCommand(h,'printf after-cancel')).error);
  assert.ok(directories.length>=9);for(const directory of directories)await assert.rejects(access(directory),/ENOENT/);
 });
});
test('confirmation continuity: admitted standalone and obscured canonical outcomes remain correlated',async(t)=>{
 const establish='./osgk governance.confirm-frame establish --mode read-only';
 for(const [name,command] of [
  ['standalone',establish],['extra output',establish+'; printf extra'],
  ['redirection',establish+' > /dev/null'],['unchanged tee',establish+' | tee /dev/null'],
  ['indirect',"sh -c '"+establish+"' > /dev/null"],
 ]) await t.test(name,async()=>{
  const h=harness();assert.ifError((await h.call('establish',semantic('direct'))).error);
  const observed=await continuityCommand(h,command);assert.ifError(observed.error);
  assert.equal(observed.actions.length,1);assert.equal(observed.actions[0].data.result.determination.workingMode,'read-only');
  assert.equal(observed.result.details.osgk.historyRecorded,true);assert.equal(observed.result.details.osgk.historyDurability,'unknown');
  const next=await h.call();assert.ifError(next.error);assert.equal(next.record.result.state.workingMode,'read-only');assert.equal(next.record.action,'governance.continue-frame');
 });
});
test('confirmation continuity: literal provenance survives hidden output and textual mention has no attempt',async()=>{
 const h=harness();await h.call('establish',semantic('direct'));
 const mention=await continuityCommand(h,"printf '%s' './osgk governance.confirm-frame establish --mode read-only'");
 assert.ifError(mention.error);assert.equal(mention.actions.length,0);
 for(const flags of ['--help','--help --json']) {const help=await continuityCommand(h,'./osgk governance.confirm-frame '+flags);assert.ifError(help.error);assert.equal(help.actions.length,0);}
 assert.equal((await h.call()).record.action,'governance.continue-frame');
 const literal="Fixture only: $(not-a-command) `literal` 'quoted' ; & |";
 const quote=v=>"'"+v.replaceAll("'", "'\"'\"'")+"'";
 const command='./osgk governance.confirm-frame establish --mode governed --target confirm-governed-frame --entry osgk-change-execute --provenance '+quote(literal)+' > /dev/null';
 const result=await continuityCommand(h,command);assert.ifError(result.error);assert.deepEqual(result.actions[0].data.result.state.frame.authority.provenance,[literal]);
});
test('confirmation continuity: multiple and incomplete attempts prevent obsolete state across reopen',async(t)=>{
 for(const [name,command] of [
  ['multiple','./osgk governance.confirm-frame establish --mode read-only; ./osgk governance.confirm-frame establish --mode operate'],
  ['interrupted',`node --input-type=module -e "import {beginConfirmationAttempt} from './.openspec-kit/lib/agent-action-runtime/interfaces.mjs'; await beginConfirmationAttempt(process.cwd()); process.exit(7)"`],
 ]) await t.test(name,async()=>{
  const h=harness();await h.call('establish',semantic('direct'));
  const result=await continuityCommand(h,command);assert.ok(result.error);assert.match(result.error.message,/attempt-unresolved/);assert.equal(result.actions.length,0);
  assert.ok(h.manager.getBranch().some(e=>e.customType==='osgk.cgf-failed'));
  const reopened=harness({existingManager:SessionManager.open(h.manager.getSessionFile())});reopened.events.get('session_start')({reason:'startup'},reopened.ctx);
  for(const retained of [h,reopened]) {const next=await retained.call();assert.ifError(next.error);assert.equal(next.record.action,'governance.establish-frame');assert.equal(next.record.result.state,null);}
 });
});
test('confirmation continuity: unrelated errors preserve exact state in retained and reopened adapters',async(t)=>{
 for(const [mode,command] of [['direct','exit 1'],['direct','exit 7'],['governed',"printf 'no-match\n' | grep '^absent$'"]]) await t.test(mode+' '+command,async()=>{
  const h=harness();const first=await h.call('establish',semantic(mode));assert.ifError(first.error);
  const failed=await continuityCommand(h,command);assert.ok(failed.error);assert.match(failed.error.message,/Command exited with code/);assert.equal(failed.actions.length,0);
  const reopened=harness({existingManager:SessionManager.open(h.manager.getSessionFile())});reopened.events.get('session_start')({reason:'startup'},reopened.ctx);
  for(const adapter of [h,reopened]) {const next=await adapter.call();assert.ifError(next.error);assert.equal(next.record.action,'governance.continue-frame');assert.deepEqual(next.record.result.state,first.record.result.state);}
 });
});
test('nativeFailureOf: returned isError becomes an error, success and thrown failures are unchanged',()=>{
 const thrown=new Error('thrown');
 assert.equal(nativeFailureOf({content:[{type:'text',text:'Command exited with code 1'}],isError:true},undefined).message,'Command exited with code 1');
 assert.equal(nativeFailureOf({content:[{type:'text',text:'ok'}]},undefined),undefined);
 assert.equal(nativeFailureOf({content:[],isError:false},undefined),undefined);
 assert.equal(nativeFailureOf({content:[{type:'text',text:'ignored'}],isError:true},thrown),thrown);
});
test('confirmation continuity: chained failing command is a native failure and adopts no state',async(t)=>{
 const branches=[['thrown (Pi 0.84.4)',false],['returned (Pi 1.x)',true]];
 for(const [branch,returnedFailure] of branches) for(const prior of [false,true]) await t.test(`${branch}, ${prior?'with':'without'} an earlier frame`,async()=>{
  const h=harness({returnedFailure});
  if(prior)assert.ifError((await h.call('establish',semantic('direct'))).error);
  const failed=await h.call('establish',semantic('read-only'),{suffix:'; false'});
  assert.ok(failed.error,branch+': the chained failure must surface as a thrown tool error');
  assert.match(failed.error.message,/The bash command failed, so the working state is not confirmed/,branch);
  assert.match(failed.error.message,/as its own bash call/,branch);
  assert.doesNotMatch(failed.error.message,/Working mode/,branch+': no success text');
  const reopened=harness({existingManager:SessionManager.open(h.manager.getSessionFile())});reopened.events.get('session_start')({reason:'startup'},reopened.ctx);
  for(const adapter of [h,reopened]) {
   const next=await adapter.call();assert.ifError(next.error);
   assert.equal(next.record.action,'governance.establish-frame',branch);assert.equal(next.record.result.state,null,branch);
  }
  // The following turn must not raise a binding mismatch for the failed result.
  await assert.doesNotReject(beforeTurn(h),branch+': no osgk-context-binding-changed');
 });
});
test('confirmation continuity: oversize compact entry with a failing command is a native failure and adopts no state',async(t)=>{
 if(process.platform==='win32'){t.skip('60 KB CLI argument exceeds Windows process command-line limit');return;}
 const large={workingMode:'governed',frame:{...semantic('governed').frame,authority:{...semantic('governed').frame.authority,provenance:['x'.repeat(60000)]}}};
 for(const [branch,returnedFailure] of [['thrown (Pi 0.84.4)',false],['returned (Pi 1.x)',true]]) await t.test(branch,async()=>{
  const h=harness({returnedFailure});
  assert.ifError((await h.call('establish',semantic('direct'))).error);
  const before=h.manager.getBranch().filter(e=>e.customType==='osgk.action').length;
  const failed=await h.call('establish',large,{suffix:'; false'});
  assert.ok(failed.error,branch+': the chained failure must surface as a thrown tool error');
  assert.match(failed.error.message,/The bash command failed, so the working state is not confirmed/,branch);
  assert.doesNotMatch(failed.error.message,/Working mode/,branch+': no success text');
  assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.action').length,before,branch+': oversize entry is never recorded');
  const next=await h.call();assert.ifError(next.error);
  assert.equal(next.record.action,'governance.establish-frame',branch);assert.equal(next.record.result.state,null,branch);
 });
});
test('confirmation continuity: ordinary returned failure is unchanged and preserves the frame',async()=>{
 const h=harness({returnedFailure:true});
 const first=await h.call('establish',semantic('direct'));assert.ifError(first.error);
 const failed=await continuityCommand(h,'exit 7');
 assert.ifError(failed.error);assert.equal(failed.result.isError,true,'returned branch');assert.match(failed.result.content[0].text,/Command exited with code 7/);
 assert.deepEqual(failed.result.details,{wrapped:'details'});assert.deepEqual(failed.result.structuredContent,{wrapped:'structuredContent'});assert.equal(failed.actions.length,0);
 const next=await h.call();assert.ifError(next.error);assert.equal(next.record.action,'governance.continue-frame');assert.deepEqual(next.record.result.state,first.record.result.state);
});
test('confirmation continuity: tee cannot turn qualified parser refusal into success',async()=>{
 const h=harness();await h.call('establish',semantic('direct'));
 const rejected=await continuityCommand(h,'./osgk governance.confirm-frame establish --mode nonsense 2>&1 | tee /dev/null');
 assert.ok(rejected.error);assert.match(rejected.error.message,/establishment-mode-invalid/);assert.equal(rejected.actions.length,0);
 const next=await h.call();assert.ifError(next.error);assert.equal(next.record.action,'governance.continue-frame');assert.equal(next.record.result.state.workingMode,'direct');
});


test('confirmation continuity: unrecorded changed determination leaves surviving native uncertainty',async()=>{
 let refuse=false;
 const h=harness({appendFailure:type=>refuse&&type==='osgk.action'});
 await h.call('establish',semantic('direct'));refuse=true;
 const changed=await h.call('establish',semantic('read-only'));assert.ifError(changed.error);assert.equal(changed.result.details.osgk.historyRecorded,'unknown');
 assert.ok(h.manager.getBranch().some(e=>e.customType==='osgk.cgf-failed'&&e.data.diagnostic==='osgk-confirmation-attempt-unresolved'));
 const reopened=harness({existingManager:SessionManager.open(h.manager.getSessionFile())});reopened.events.get('session_start')({reason:'startup'},reopened.ctx);
 const next=await reopened.call();assert.ifError(next.error);assert.equal(next.record.action,'governance.establish-frame');assert.equal(next.record.result.state,null);
});


test('confirmation continuity: overflow and discovery failures cannot revive an old frame',async(t)=>{
 const flood=`node -e "process.stdout.write('x'.repeat(100000))"`;
 const change='./osgk governance.confirm-frame establish --mode read-only';
 const incomplete=`node --input-type=module -e "import {beginConfirmationAttempt} from './.openspec-kit/lib/agent-action-runtime/interfaces.mjs'; await beginConfirmationAttempt(process.cwd()); process.stdout.write('x'.repeat(100000))"`;
 for(const [name,command,expected,discovery] of [
  ['completed with unreadable overflow',change+'; '+flood,'read-only',false],
  ['incomplete with unreadable overflow',incomplete,null,false],
  ['completed with unreadable attempt directory',change,null,true],
  ['ordinary overflow output',flood,'direct',false],
  ['ordinary overflow error',flood+'; exit 7','direct',false],
 ]) await t.test(name,async()=>{
  const h=harness();assert.ifError((await h.call('establish',semantic('direct'))).error);
  const faults={discovery,discoveryFailures:0,overflowReads:0,directories:new Set(),outputPaths:new Set()};
  let observed;
  continuityFsFault=faults;
  try {
   observed=await continuityCommand(h,command,undefined,update=>{
    if(update?.details?.fullOutputPath)faults.outputPaths.add(update.details.fullOutputPath);
   });
  } finally {continuityFsFault=null;}
  if(observed.result?.details?.fullOutputPath)faults.outputPaths.add(observed.result.details.fullOutputPath);
  try {
   if(expected===null) {
    assert.ok(observed.error);assert.match(observed.error.message,/attempt-unresolved/);
    assert.ok(h.manager.getBranch().some(e=>e.customType==='osgk.cgf-failed'));
   } else if(name==='ordinary overflow error') {
    assert.ok(observed.error);assert.match(observed.error.message,/Command exited with code 7/);
   } else assert.ifError(observed.error);
   assert.equal(observed.actions.length,expected==='read-only'?1:0);
   assert.equal(faults.overflowReads,0,'confirmation recognition must not read Pi full stdout');
   assert.equal(faults.directories.size,1,'private discovery was attempted');
   for(const dir of faults.directories)await assert.rejects(access(dir),{code:'ENOENT'});
   if(expected==='direct') {
    assert.ok(!h.manager.getBranch().some(e=>e.customType==='osgk.cgf-failed'));
    const text=observed.result?.content?.[0]?.text??observed.error.message;
    assert.match(text,/x{100}/);assert.match(text,/Full output:/);
   }
   const reopened=harness({existingManager:SessionManager.open(h.manager.getSessionFile())});
   reopened.events.get('session_start')({reason:'startup'},reopened.ctx);
   for(const adapter of [h,reopened]) {
    const next=await adapter.call();assert.ifError(next.error);
    assert.equal(next.record.action,expected===null?'governance.establish-frame':'governance.continue-frame');
    assert.equal(next.record.result.state?.workingMode??null,expected);
   }
  } finally {for(const path of faults.outputPaths)await rm(path,{force:true});}
 });
});


test('explicit fresh confirmation retires the candidate-source reminder binding',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);
 assert.ifError((await h.call('establish',semantic('governed'))).error);
 await beforeTurn(h,'Continue the authorized fixture work');
 const path=join(fixture,'.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md'),saved=await readFile(path,'utf8');
 try {
  await writeFile(path,saved+'\nCandidate source B.\n');
  const candidate=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
  assert.match(JSON.stringify(reminderOnly(candidate.messages)),/Working mode:\*\* GOVERNED/);
  const fresh=await h.call();assert.ifError(fresh.error);
  assert.equal(fresh.record.result.state,null);
  assert.ok(fresh.record.result.sourceChangeReset);
  const adopted=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
  assert.equal(reminderOnly(adopted.messages).length,0,'fresh-source result cannot be followed by the prior frame');
  assert.equal(adopted.messages.filter(m=>m.customType==='osgk.cgf').length,0);
  assert.ifError((await h.call('establish',semantic('direct'))).error);
 } finally {await writeFile(path,saved);}
});

test('source-owned reminder renders unchanged fields and binds passive source integrity',async()=>{
 const path=join(fixture,withinTurnReminderSource),original=await readFile(path,'utf8');
 const identity=await actionSourceIdentity(fixture,await loadAction(fixture));
 assert.ok((await loadAction(fixture)).sourcePaths.includes(withinTurnReminderSource));
 for(const mode of ['direct','operate','read-only','governed']) {
  const text=await renderWithinTurnReminder(fixture,{state:validateWorkingStateInput(semantic(mode))});
  assert.match(text,/^Governance context for this response/);
  assert.match(text,/Working mode:\*\*/);
  assert.doesNotMatch(text,/^##|Roadmap:|Authority evidence:/m);
  assert.ok(text.includes('](AGENTS.md#working-mode-guidance)'));
  assert.equal(text.includes('**Target:**'),mode==='governed');
 }
 const pending=await renderWithinTurnReminder(fixture,{selectedAction:'governance.establish-frame'});
 assert.ok(pending.includes('](.openspec-kit/config/agent-actions/governance/procedures/establish-frame.md)'));
 assert.doesNotMatch(pending,/^##/m);
 assert.equal(await renderWithinTurnReminder(fixture,{}),null);
 const h=harness();await h.call('establish',semantic('direct'));await beforeTurn(h);
 const expected=await renderWithinTurnReminder(fixture,{state:validateWorkingStateInput(semantic('direct')),includeCandidateNotice:true});
 try {
  await writeFile(path,original+'\n<!-- disposable source mutation -->\n');
  assert.notEqual(await actionSourceIdentity(fixture,await loadAction(fixture)),identity);
  const context=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
  assert.ok(JSON.stringify(context.messages).includes('Governance context for this response'));
  assert.match(JSON.stringify(reminderOnly(context.messages)),/Candidate rules have not been adopted/);
  assert.equal(count(h,'osgk.cgf-failed'),0);
  assert.equal(reminderOnly(context.messages)[0].content[0].text,expected,'retained reminder and notice use the one declared source');
  for(const invalid of [original.replace('## Common','## Other'),original+'\n## Common\nDuplicate',original.replace('{{state-header}}','{{unknown}}'),original.replace('{{state-header}}','{{state-header}} {{state-header}}')]) {
   await writeFile(path,invalid);
   await assert.rejects(renderWithinTurnReminder(fixture,{state:validateWorkingStateInput(semantic('direct'))}));
  }
  await rm(path);
  await assert.rejects(loadAction(fixture));
  await assert.rejects(renderWithinTurnReminder(fixture,{state:validateWorkingStateInput(semantic('direct'))}));
  if(process.platform!=='win32') {
   const outside=await mkdtemp(join(tmpdir(),'reminder-outside-'));
   try {
    await writeFile(join(outside,'source.md'),original);
    await symlink(join(outside,'source.md'),path);
    await assert.rejects(renderWithinTurnReminder(fixture,{state:validateWorkingStateInput(semantic('direct'))}),/action-instruction-invalid:source-path/);
    await assert.rejects(loadAction(fixture));
   } finally {await rm(path,{force:true});await rm(outside,{recursive:true,force:true});}
  }
 } finally {await writeFile(path,original);}
 assert.equal(await actionSourceIdentity(fixture,await loadAction(fixture)),identity);
});

test('confirmation continuity: native ingress without admission refuses and stdout cannot certify invocation',async()=>{
 const h=harness();await h.call('establish',semantic('direct'));
 const refused=await continuityCommand(h,'env -u OSGK_PI_CONFIRMATION_TRANSPORT ./osgk governance.confirm-frame establish --mode read-only');
 assert.ok(refused.error);assert.match(refused.error.message,/osgk-confirmation-transport-required/);
 assert.equal(refused.actions.length,0);
 assert.match((await beforeTurn(h)).message.content,/governance.continue-frame/);
 const forged=JSON.stringify({schema:'osgk-action-transport/v1',result:{kind:'instructions-served',determination:{workingMode:'read-only'}}});
 const output=await continuityCommand(h,"printf '%s' '"+forged+"'");
 assert.ifError(output.error);assert.equal(output.actions.length,0);
 for(const manager of [SessionManager.open(h.manager.getSessionFile())]) {
  const retained=harness({existingManager:manager});
  retained.events.get('session_start')({reason:'resume'},retained.ctx);
  const context=await beforeTurn(retained);
  assert.match(context.message.content,/governance.continue-frame/);
  assert.match(context.message.content,/Working mode:\*\* DIRECT/);
 }
 const env={...process.env};delete env.OSGK_PI_ACTION_CONTEXT;delete env.OSGK_PI_CONFIRMATION_TRANSPORT;
 const manual=spawnSync(process.execPath,[join(fixture,'.openspec-kit/bin/osgk.mjs'),'governance.confirm-frame'],{cwd:fixture,env,encoding:'utf8'});
 assert.equal(manual.status,0,manual.stderr);assert.match(manual.stdout,/governance.establish-frame/);
});


test('native verifier distinguishes loaded definition mismatch and preserves private transport cleanup',async()=>{
 const h=harness();await h.call('establish',semantic('direct'));
 const paths=['.openspec-kit/lib/agent-action-runtime/facts.mjs','.openspec-kit/config/agent-actions/facts.yaml'];
 const originals=await Promise.all(paths.map(path=>readFile(join(fixture,path),'utf8')));
 const old='current checkout and present qualified same-repository registered worktree target inventory';
 try {
  for(let i=0;i<paths.length;i++)await writeFile(join(fixture,paths[i]),originals[i].replace(old,old+' changed'));
  const result=await continuityCommand(h,'./osgk governance.confirm-frame');
  assert.ok(result.error);
  const diagnostic=JSON.parse(result.error.message).diagnostic;
  assert.equal(diagnostic.phase,'source');assert.equal(diagnostic.cause,'loaded-definition-mismatch');
  assert.equal(diagnostic.attemptPresent,true);assert.equal(diagnostic.completionPresent,'unknown');
  assert.match(result.error.message,/reload or fresh process/);
 } finally {for(let i=0;i<paths.length;i++)await writeFile(join(fixture,paths[i]),originals[i]);}
});

test('private transport cleanup failure preserves the primary finite diagnostic',{skip:process.platform==='win32'?'POSIX permission fault injection':false},async()=>{
 const h=harness();await h.call('establish',semantic('direct'));
 const path=join(fixture,'cleanup-failure-path.txt');
 let directory;
 try {
  const observed=await continuityCommand(h,`printf '%s' "$OSGK_PI_CONFIRMATION_TRANSPORT" > '${path}'; printf x > "$OSGK_PI_CONFIRMATION_TRANSPORT/sentinel"; chmod 000 "$OSGK_PI_CONFIRMATION_TRANSPORT"`);
  directory=await readFile(path,'utf8');
  assert.ok(observed.error);
  assert.equal(observed.error.osgk?.diagnostic?.cause,'discovery-unavailable');
  assert.equal(observed.error.osgk?.diagnostic?.attemptPresent,'unknown');
  assert.equal(observed.error.osgkCleanup?.code,'osgk-confirmation-attempt-unresolved');
  assert.equal(JSON.parse(observed.error.message).diagnostic.cause,'discovery-unavailable');
  assert.match(JSON.parse(observed.error.message).cleanup.knownOutcome,/Private confirmation transport cleanup failed/);
 } finally {
  if(!directory)directory=await readFile(path,'utf8').catch(()=>null);
  if(directory&&fs.existsSync(directory)){fs.chmodSync(directory,0o700);fs.rmSync(directory,{recursive:true,force:true});}
  await rm(path,{force:true});
 }
});

test('private transport cleanup failure does not report an action as cleanly delivered',{skip:process.platform==='win32'?'POSIX permission fault injection':false},async()=>{
 const h=harness();await h.call('establish',semantic('direct'));
 const path=join(fixture,'cleanup-success-path.txt');
 let directory;
 try {
  const observed=await continuityCommand(h,`./osgk governance.confirm-frame >/dev/null; printf '%s' "$OSGK_PI_CONFIRMATION_TRANSPORT" > '${path}'; chmod 0555 "$OSGK_PI_CONFIRMATION_TRANSPORT"`);
  directory=await readFile(path,'utf8');
  assert.ok(observed.error);
  assert.equal(observed.error.osgk?.code,'osgk-confirmation-attempt-unresolved');
  assert.match(observed.error.osgk?.knownOutcome??'',/earlier result or native effect may exist/);
  assert.equal(observed.actions.length,1);
 } finally {
  if(!directory)directory=await readFile(path,'utf8').catch(()=>null);
  if(directory&&fs.existsSync(directory)){fs.chmodSync(directory,0o700);fs.rmSync(directory,{recursive:true,force:true});}
  await rm(path,{force:true});
 }
});

test('diagnostics keep unknown presence distinct from absent and redact arbitrary causes',()=>{
 const result=confirmationFailureDetails({phase:'secret path',cause:'private token',attemptPresent:null});
 assert.equal(result.diagnostic.attemptPresent,'unknown');assert.equal(result.diagnostic.completionPresent,'unknown');
 assert.equal(result.diagnostic.cause,'verification-unavailable');assert.equal(result.diagnostic.historyDurability,'unknown');
 assert.doesNotMatch(JSON.stringify(result),/secret path|private token/);
});

test('inspection namespace help and parser refusals preserve otherwise qualified native history',async()=>{
 const h=harness();await h.call('establish',semantic('direct'));
 for(const command of ['./osgk actions --help','./osgk actions catalog --help','./osgk actions invalid','./osgk actions facts --fact','./osgk actions catalog --unsupported']) {
  const result=await continuityCommand(h,command);
  assert.equal(result.actions.length,0);
  if(command.endsWith('--help')) {assert.ifError(result.error);assert.match(result.result.content[0].text,/Usage:/);}
  else {assert.ok(result.error);assert.match(result.error.message,/rejected before semantic serving/);assert.match(result.error.message,/actions --help/);}
  const next=await h.call();assert.ifError(next.error);assert.equal(next.record.action,'governance.continue-frame');
 }
 for(const command of ['./osgk governance.confirm-frame --invalid-native-qualification-control','./osgk governance.confirm-frame reset','./osgk governance.confirm-frame retrieve --unsupported']) {
  const result=await continuityCommand(h,command);
  assert.equal(result.actions.length,0);
  assert.ok(result.error);
  assert.match(result.error.message,/rejected before semantic serving/);
  assert.match(result.error.message,/governance\.confirm-frame --help/);
  const next=await h.call();assert.ifError(next.error);assert.equal(next.record.action,'governance.continue-frame');
 }
});


test('native interruption distinguishes seconds timeout and abort before and after a private attempt',async(t)=>{
 for(const interruption of ['abort','timeout'])for(const attempted of [false,true]) {
  const h=harness();await h.call('establish',semantic('direct'));
  const controller=new AbortController();
  const begin=`node --input-type=module -e "import {beginConfirmationAttempt} from './.openspec-kit/lib/agent-action-runtime/interfaces.mjs'; await beginConfirmationAttempt(process.cwd())"; printf 'attempt-ready\\n'; `;
  const command=(attempted?begin:'')+'exec sleep 30';
  if(interruption==='abort'&&!attempted)controller.abort();
  const update=partial=>{if(interruption==='abort'&&attempted&&partial.content?.some(item=>item.text?.includes('attempt-ready')))controller.abort();};
  let failure;
  try{await h.tool.execute('interruption-'+interruption+'-'+attempted,{command,timeout:interruption==='timeout'?(attempted?2:0.05):5},controller.signal,update,h.ctx);}catch(error){failure=error;}
  assert.ok(failure);
  const detail=failure.osgk?.diagnostic??failure.osgkNative?.diagnostic;
  assert.equal(detail.nativeInterruption,interruption);
  assert.equal(detail.attemptPresent,attempted);
  assert.equal(detail.completionPresent,false);
  if(attempted){assert.equal(detail.cause,'completion-missing');assert.equal(detail.semanticValidated,'unknown');}
  else assert.equal(detail.semanticValidated,false);
 }
});


test('private verifier reports finite established causes without inventing completion or state',async()=>{
 const cases=[
  ['sessionId','other-session','session-mismatch','attempt','unknown'],
  ['toolCallId','other-call','tool-call-mismatch','attempt','unknown'],
  ['worktree','/other-worktree','worktree-mismatch','attempt','unknown'],
  ['sourceIdentity','0'.repeat(64),'source-mismatch','source','unknown'],
  ['result',null,'completion-missing','completion',false],
  ['result','not JSON','invalid-json','completion',true],
  ['result',JSON.stringify({schema:'wrong'}),'completion-mismatch','completion',true],
  ['result',{oversize:true},'invalid-transport-file','completion',true],
 ];
 for(const [field,value,cause,phase,present]of cases){
  const h=harness();await h.call('establish',semantic('direct'));
  const body=`import {beginConfirmationAttempt} from './.openspec-kit/lib/agent-action-runtime/interfaces.mjs';
import {readdir,readFile,writeFile} from 'node:fs/promises';import {join} from 'node:path';
await beginConfirmationAttempt(process.cwd());
const dir=join(process.env.OSGK_PI_CONFIRMATION_TRANSPORT,(await readdir(process.env.OSGK_PI_CONFIRMATION_TRANSPORT))[0]);
const field=${JSON.stringify(field)},value=${JSON.stringify(value)};
if(field==='result'){if(value!==null)await writeFile(join(dir,'result.json'),value.oversize?'x'.repeat(256*1024+1):value);}
else{const path=join(dir,'attempt.json'),attempt=JSON.parse(await readFile(path,'utf8'));attempt[field]=value;await writeFile(path,JSON.stringify(attempt));}`;
  const observed=await continuityCommand(h,"node --input-type=module <<'JS'\n"+body+"\nJS");
  assert.ok(observed.error,cause);assert.equal(observed.actions.length,0);
  const diagnostic=JSON.parse(observed.error.message).diagnostic;
  assert.equal(diagnostic.cause,cause);assert.equal(diagnostic.phase,phase);
  assert.equal(diagnostic.attemptPresent,true);assert.equal(diagnostic.completionPresent,present);
  assert.equal(diagnostic.semanticValidated,'unknown');
  const next=await h.call();assert.ifError(next.error);assert.equal(next.record.result.state,null);
 }
});


test('selected evidence refuses a real checkout branch change between collection and validation',async()=>{
 const {runConfirmFrame}=await import('../.openspec-kit/config/agent-actions/governance/command.mjs');
 const git=(...args)=>execFileSync('git',args,{cwd:fixture,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
 const original=git('symbolic-ref','--short','HEAD');let collected=0;
 try {
  await assert.rejects(runConfirmFrame(['establish'],fixture,async()=>semantic('governed'),{native:{verified:false,reason:'Disposable checkout branch drift'},collectors:{
   'target.catalog':()=>assert.fail('no full catalog'),
   'target.selected':async()=>{
    const evidence=await selectedTargetEvidence(fixture,semantic('governed').frame.target);
    if(++collected===1)git('switch','-c','selected-checkout-drift');
    return evidence;
   },
  }}),error=>error.code==='selected-target-source-changed'&&error.invocation.result.determination===null&&error.invocation.rechecks.some(check=>check.definition==='target.selected'&&check.before!==check.after));
 } finally {git('switch',original);git('branch','-D','selected-checkout-drift');}
});


test('target identity errors keep their code and bounded recovery guidance',async()=>{
 const {runConfirmFrame,commandFailure}=await import('../.openspec-kit/config/agent-actions/governance/command.mjs');
 const tail='List valid targets with ./osgk actions facts --fact target.catalog.\nCorrect the identity and resubmit once; this counts as new evidence.';
 for(const [branch,hintFails,identity,code] of [
  ['change/confirm-governed-frame',false,'change/confirm-governed-frame','frame-target-invalid'],
  ['main',false,'change/confirm-governed-frame','frame-target-invalid'],
  ['change/confirm-governed-frame',true,'change/confirm-governed-frame','frame-target-invalid'],
  ['change/confirm-governed-frame',false,'missing-target','target-entry-incompatible'],
  ['change/confirm-governed-frame',true,'missing-target','target-entry-incompatible'],
 ]) {
  const state=semantic('governed');state.frame.target.identity=identity;
  const collectors={'git.branch':()=>branch};
  if(hintFails)collectors['git.branch-target']=()=>{throw Object.assign(new Error('unavailable'),{code:'EACCES'});};
  await assert.rejects(runConfirmFrame(['establish'],fixture,async()=>state,{native:{verified:false,reason:'Recovery fixture'},collectors}),error=>{
   assert.equal(error.code,code);
   const hint=branch==='change/confirm-governed-frame'&&!hintFails?'Current branch target: change confirm-governed-frame (use --target confirm-governed-frame)\n':'';
   assert.equal(commandFailure(error).fix,hint+tail);
   assert.equal(error.invocation.action,null);return true;
  });
 }
});

test('Establish and Continue deliver branch target evidence through fact presentation',async()=>{
 const {runConfirmFrame}=await import('../.openspec-kit/config/agent-actions/governance/command.mjs');
 const fresh=await runConfirmFrame(['retrieve'],fixture,()=>assert.fail(),{native:{verified:false,reason:'Render fixture'}});
 assert.match(fresh.renderedAgent,/Current branch target: change confirm-governed-frame \(use --target confirm-governed-frame\)/);
 const h=harness();await h.call('establish',semantic('operate'));
 const continued=await h.call();assert.ifError(continued.error);
 assert.match(continued.result.content[0].text,/Current branch target: change confirm-governed-frame \(use --target confirm-governed-frame\)/);
 // CR-2 Decision 5: both selectors serve the session checkout fact and name it in the submission step.
 const checkout=await realpath(fixture);
 for(const [id,served] of [['governance.establish-frame',fresh.renderedAgent],['governance.continue-frame',continued.result.content[0].text]]) {
  assert.ok(served.includes('Canonical worktree (`worktree.identity`)'),id+' serves the canonical worktree fact');
  assert.ok(served.includes(checkout),id+' serves the fixture checkout path');
  assert.ok(served.includes('Canonical worktree (`worktree.identity`) path'),id+' names the canonical worktree in its submission step');
 }
});

test('provenance content guidance appears once in template, effective root and Continue render',async()=>{
 const guidance='Write provenance when you establish a GOVERNED frame or change its target or authorized entry.';
 const sentence='An approval, restriction or reaffirmation within the same target and entry is not a reason to resubmit or rewrite provenance.';
 for(const path of ['.openspec-kit/templates/agents-block.md','AGENTS.md']){
  const text=(await readFile(join(root,path),'utf8')).replace(/\r\n/g,'\n');
  assert.equal(text.split(guidance).length-1,1,path);
  assert.equal(instructionSection(text,'authority-provenance',true).split(guidance).length-1,1,path+' section');
 }
 const loaded=await loadAction(root),body=await renderAction(root,loaded.action.actions['governance.continue-frame']);
 assert.equal(body.split(sentence).length-1,1);
});


test('roadmap placement defers to its isolated lane while change placement still requires its branch', () => {
 const catalog = {schema:'osgk-target-catalog/v1',defaultBranch:'main',candidates:[
  {kind:'roadmap',identity:'strategy',status:'active'},
  {kind:'change',identity:'delivery',status:'active'}
 ]};
 const roadmap = {kind:'roadmap',identity:'strategy'};
 assert.equal(qualifyTarget(roadmap,catalog,'osgk-roadmap-develop').requiredBranch,'main');
 assert.deepEqual(classifyPlacement(roadmap,catalog,'change/delivery'),{
  status:'roadmap-isolated-workspace',currentBranch:'change/delivery',requiredBranch:null
 });
 assert.deepEqual(classifyPlacement({kind:'change',identity:'delivery'},catalog,'main'),{
  status:'mismatch',currentBranch:'main',requiredBranch:'change/delivery'
 });
 assert.deepEqual(classifyPlacement({kind:'improvement',identity:'opportunity'},catalog,'main'),{
  status:'deferred-improvement-topology',currentBranch:'main',requiredBranch:null
 });
});

test('roadmap-isolated-workspace placement passes the strict confirmation result schema', () => {
 const schema = JSON.parse(fs.readFileSync(new URL('../.openspec-kit/config/agent-actions/schemas/working-confirmation-result.schema.json', import.meta.url)));
 const placementSchema = schema.properties.placement;
 const catalog = {schema:'osgk-target-catalog/v1',defaultBranch:'main',candidates:[{kind:'roadmap',identity:'strategy',status:'active'}]};
 const placement = classifyPlacement({kind:'roadmap',identity:'strategy'},catalog,'change/delivery');
 assert.doesNotThrow(() => validatePublicSchemaValue(placement, placementSchema));
 assert.throws(() => validatePublicSchemaValue({...placement,status:'arbitrary'}, placementSchema), /judgment-schema-invalid/);
});


test('archived completion qualification admits only archive-only owning-branch changes',()=>{
 const target={kind:'change',identity:'resume-canary'};
 const evidence={...target,localOnly:true,existing:false,archived:true,active:[],archives:[{observedBranch:'change/resume-canary'}]};
 assert.deepEqual(qualifySelectedTarget(target,evidence,'osgk-change-complete'),{existing:true,requiredBranch:'change/resume-canary'});
 const refused=(t,e,entry='osgk-change-complete')=>assert.throws(()=>qualifySelectedTarget(t,e,entry),{code:'archived-target-requires-owning-route'});
 assert.deepEqual(qualifySelectedTarget(target,evidence,'osgk-change-execute'),{existing:true,requiredBranch:'change/resume-canary'});
 assert.deepEqual(qualifySelectedTarget(target,evidence,'osgk-change-review'),{existing:true,requiredBranch:'change/resume-canary'});
 for(const entry of ['osgk-change-initiate','osgk-plan-review','osgk-change-update',null])refused(target,evidence,entry);
 for(const observedBranch of ['main','change/other',undefined])refused(target,{...evidence,archives:[{observedBranch}]});
 refused(target,{...evidence,existing:true,active:[{observedBranch:'change/resume-canary'}]});
 refused(target,{...evidence,archives:[...evidence.archives,{observedBranch:'main'}]});
 for(const kind of ['roadmap','improvement'])refused({...target,kind},{...evidence,kind});
});


test('native establish admits archived completion only on the owning branch',async()=>{
 const run=args=>execFileSync('git',args,{cwd:fixture,encoding:'utf8'}).trim();
 const branch=run(['branch','--show-current']);
 const archived='openspec/changes/archive/2026-01-01-resume-canary';
 const value={workingMode:'governed',frame:{target:{kind:'change',identity:'resume-canary'},authority:{authorizedEntry:'osgk-change-complete',provenance:['Synthetic fixture owner direction; not authentic approval.']}}};
 try {
  run(['checkout','-b','change/resume-canary']);
  await mkdir(join(fixture,archived),{recursive:true});
  await writeFile(join(fixture,archived,'.openspec.yaml'),'schema: spec-driven\n');
  const admitted=await harness().call('establish',value);
  assert.ifError(admitted.error);
  assert.equal(admitted.record.result.placement.status,'matched');
  run(['checkout',branch]);
  const refused=await harness().call('establish',value);
  assert.ok(refused.error);
  assert.match(refused.error.message,/archived-target-requires-owning-route/);
 } finally {
  run(['checkout',branch]);
  await rm(join(fixture,archived),{recursive:true,force:true});
  run(['branch','-D','change/resume-canary']);
 }
});

for (const stop of ['archive divergence', 'post-archive whitespace', 'validation failure', 'archive warning', 'integration above C']) {
 test(`archived completion entry admits recovery shape: ${stop}`,()=>{
  // Governance deliberately does not inspect stop records or ancestry; receiving
  // Completion owns those checks, including the above-C recovery shape.
  const target={kind:'change',identity:'resume-canary'};
  const evidence={...target,localOnly:true,existing:false,archived:true,active:[],archives:[{observedBranch:'change/resume-canary'}]};
  assert.deepEqual(qualifySelectedTarget(target,evidence,'osgk-change-complete'),{existing:true,requiredBranch:'change/resume-canary'});
 });
}

// Line-ending tolerance: each migrated reader gives the LF result for CR LF input.
const crlf=text=>text.replaceAll('\n','\r\n');
test('yaml and template readers give the same result for CR LF input',async()=>{
 const yaml=await readFile(join(root,'.openspec-kit/config/agent-actions/facts.yaml'),'utf8');
 assert.deepEqual(parseReadableYaml(crlf(yaml)),parseReadableYaml(yaml));
 const rules=await readFile(join(root,'.openspec-kit/templates/agents-block.md'),'utf8');
 assert.equal(instructionSection(crlf(rules),'frame-decision-rules',true),instructionSection(rules,'frame-decision-rules',true));
 assert.ok(instructionPresent(crlf(rules),rules));
});
test('route resolution gives the same result for a CR LF checkout',async()=>{
 const crlfRoot=await mkdtemp(join(tmpdir(),'cgf-crlf-route-'));
 try{
  for(const path of ['.openspec-kit/templates/agents-block.md','.agents/skills/osgk-change-execute/SKILL.md']){
   await mkdir(dirname(join(crlfRoot,path)),{recursive:true});
   await writeFile(join(crlfRoot,path),crlf(await readFile(join(root,path),'utf8')));
  }
  assert.deepEqual(await resolveRoute(crlfRoot,'osgk-change-execute'),await resolveRoute(root,'osgk-change-execute'));
 }finally{await rm(crlfRoot,{recursive:true,force:true});}
});
test('Git-derived facts and targets give the same result when Git output ends lines with CR LF',async()=>{
 const shim=await mkdtemp(join(tmpdir(),'cgf-crlf-git-'));
 const realGit=execFileSync('which',['git'],{encoding:'utf8'}).trim();
 const previousPath=process.env.PATH;
 const observe=async()=>{
  const facts=await collectSelectedFacts({root:fixture,ids:['git.branch','git.head','git.changes','repository.identity']});
  return {facts:facts.map(({definition,value})=>({definition,value})),catalog:await targetCatalog(fixture)};
 };
 try{
  const expected=await observe();
  // The shim keeps Git's exit status so failing queries still fail.
  // NUL-separated (-z) output is not line text and keeps its form.
  await writeFile(join(shim,'git'),`#!/bin/sh\nfor a in "$@"; do [ "$a" = -z ] && exec '${realGit}' "$@"; done\nout=$('${realGit}' "$@"; s=$?; printf x; exit $s)\nstatus=$?\nprintf '%s' "\${out%x}" | sed 's/$/\r/'\nexit $status\n`,{mode:0o755});
  process.env.PATH=shim+':'+previousPath;
  assert.deepEqual(await observe(),expected);
 }finally{process.env.PATH=previousPath;await rm(shim,{recursive:true,force:true});}
});

test('AE-5 archived own-branch admission covers exactly complete, execute and review',()=>{
 const target={kind:'change',identity:'resume-canary'};
 const evidence={...target,localOnly:true,existing:false,archived:true,active:[],archives:[{observedBranch:'change/resume-canary'}]};
 const catalog={schema:'osgk-target-catalog/v1',candidates:[]};
 for(const entry of ['osgk-change-complete','osgk-change-execute','osgk-change-review']){
  const qualification=qualifySelectedTarget(target,evidence,entry);
  assert.deepEqual(qualification,{existing:true,requiredBranch:'change/resume-canary'},entry);
  assert.equal(classifyPlacement(target,catalog,'change/resume-canary',qualification).status,'matched',entry);
  assert.equal(classifyPlacement(target,catalog,'main',qualification).status,'mismatch',entry);
 }
 const refused=(entry,{t=target,e=evidence}={})=>assert.throws(()=>qualifySelectedTarget(t,e,entry),{code:'archived-target-requires-owning-route'},`${entry}`);
 for(const entry of ['osgk-change-initiate','osgk-plan-review','osgk-change-update',null])refused(entry);
 for(const observedBranch of ['main','change/other',undefined]){
  for(const entry of ['osgk-change-complete','osgk-change-execute','osgk-change-review'])refused(entry,{e:{...evidence,archives:[{observedBranch}]}});
 }
 refused('osgk-change-execute',{e:{...evidence,existing:true,active:[{observedBranch:'change/resume-canary'}]}});
 refused('osgk-change-review',{e:{...evidence,existing:true,active:[]}});
 refused('osgk-change-execute',{e:{...evidence,archives:[...evidence.archives,{observedBranch:'main'}]}});
 refused('osgk-change-review',{e:{...evidence,archives:[]}});
 for(const kind of ['roadmap','improvement']){
  for(const entry of ['osgk-change-complete','osgk-change-execute','osgk-change-review'])refused(entry,{t:{...target,kind},e:{...evidence,kind}});
 }
});
