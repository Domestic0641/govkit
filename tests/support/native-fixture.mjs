// Shared Pi SDK fixture for the agent-action-runtime test files: one disposable Git
// checkout, an isolated agent directory and the native Bash harness. Each test file
// that imports it builds its own copy, so the files run alone and in parallel.
import {createRequire,syncBuiltinESMExports} from 'node:module';
import assert from 'node:assert/strict';
import test, {after, mock} from 'node:test';
import fs from 'node:fs';
import {mkdtemp,cp,mkdir,writeFile,readFile,rm,symlink,access,realpath,open} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve,dirname} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {execFileSync,spawnSync} from 'node:child_process';
import {loadAction,serveAction,telemetryProjection,actionSourceIdentity} from '../../.openspec-kit/lib/agent-action-runtime/action.mjs';
import {validateWorkingStateInput,validateActionInvocation,validatePublicSchemaValue} from '../../.openspec-kit/lib/agent-action-runtime/contracts.mjs';
import {instructionSection,instructionPresent,factPresenters} from '../../.openspec-kit/lib/agent-action-runtime/template.mjs';
import {targetCatalog,qualifyTarget,qualifySelectedTarget,selectedTargetEvidence,classifyPlacement} from '../../.openspec-kit/lib/agent-action-runtime/targets.mjs';
import {familyCatalog,renderAction,renderWithinTurnReminder,withinTurnReminderSource} from '../../.openspec-kit/lib/agent-action-runtime/governance-family.mjs';
import {projectHistory} from '../../.openspec-kit/lib/agent-action-runtime/working-session.mjs';
import {nativeContext} from '../../.openspec-kit/lib/agent-action-runtime/session.mjs';
import {parseReadableYaml,renderReadableYaml} from '../../.openspec-kit/lib/agent-action-runtime/yaml.mjs';
import {resolveRoute} from '../../.openspec-kit/lib/agent-action-runtime/routes.mjs';
import {collectSelectedFacts} from '../../.openspec-kit/lib/agent-action-runtime/facts.mjs';
import {renderControlReturnFooter,nestInstructionHeadings} from '../../.openspec-kit/lib/agent-action-runtime/render.mjs';
const UNAVAILABLE=/Automatic Governance instructions are unavailable \((osgk-[a-z-]+)(?:: ([a-z-]+))?\)/;
// Delivered failures name their real code and, for binding changes, cause.
const assertUnavailable=(text,code,cause,message)=>{const m=UNAVAILABLE.exec(String(text));assert.ok(m,message??'no delivered failure');assert.equal(m[1],code,message);if(cause)assert.equal(m[2],cause,message);};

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
const fsFaults={continuity:null,settingsRead:null,settingsTransports:null};
const nativeMkdtempSync=fs.mkdtempSync;
mock.method(fs,'mkdtempSync',function(prefix,...args) {
 const directory=nativeMkdtempSync.call(this,prefix,...args);
 if(fsFaults.settingsTransports&&String(prefix).includes('osgk-confirmation-'))fsFaults.settingsTransports.push(directory);
 return directory;
});
const nativeReadFileSync=fs.readFileSync, nativeReaddirSync=fs.readdirSync;
mock.method(fs,'readFileSync',function(path,...args) {
 if(String(path)===fsFaults.settingsRead)throw Object.assign(new Error('Synthetic private settings EACCES'),{code:'EACCES'});
 if(fsFaults.continuity && /[\\/]pi-bash-[^\\/]+\.log$/.test(String(path))) {
  fsFaults.continuity.overflowReads++;fsFaults.continuity.outputPaths.add(String(path));
  throw Object.assign(new Error('Synthetic overflow EACCES'),{code:'EACCES'});
 }
 return nativeReadFileSync.call(this,path,...args);
});
mock.method(fs,'readdirSync',function(path,...args) {
 if(fsFaults.continuity && /[\\/]osgk-confirmation-[^\\/]+$/.test(String(path))) {
  fsFaults.continuity.directories.add(String(path));
  if(fsFaults.continuity.discovery && fsFaults.continuity.discoveryFailures++===0) throw Object.assign(new Error('Synthetic discovery EACCES'),{code:'EACCES'});
 }
 return nativeReaddirSync.call(this,path,...args);
});
syncBuiltinESMExports();
after(()=>{mock.restoreAll();syncBuiltinESMExports();});
const {registerActionBash,confirmationFailureDetails,nativeFailureOf}=await createJiti(import.meta.url).import(join(fixture,'.openspec-kit/pi/package/extensions/index.ts'));
const {SessionManager,SettingsManager,createBashTool,getAgentDir}=await import(pathToFileURL(join(piRoot,'dist/index.js')).href);
const loadedSystemPrompt=await readFile(join(fixture,'AGENTS.md'),'utf8');
let serial=0;
const nextSerial=()=>++serial;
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
// Cases that differ only in the command or the injected fault share one real prelude. The first case keeps the live
// adapter and copies its session file right after the prelude; later cases reopen that copy with their own harness
// options and a startup event, so the prelude's `confirm-frame` call runs once. Use it only where the prelude builds
// state the cases do not claim; a case that claims the establishing adapter's own in-memory state stays live.
function sharedPrelude(prelude) {
 let copy=null,value;
 const copyOf=source=>{
  const file=join(fixture,'sessions-'+nextSerial(),'prelude.jsonl');
  fs.mkdirSync(dirname(file),{recursive:true});fs.copyFileSync(source,file);return file;
 };
 return async(options={}) => {
  if(copy) {
   const h=harness({...options,existingManager:SessionManager.open(copyOf(copy))});
   h.events.get('session_start')({reason:'startup'},h.ctx);
   return {h,value};
  }
  const h=harness(options);value=await prelude(h);copy=copyOf(h.manager.getSessionFile());
  return {h,value};
 };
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
const count=(h,type)=>h.manager.getBranch().filter(e=>e.customType===type).length;
const reminderOnly=messages=>messages.filter(m=>String(JSON.stringify(m.content)).includes('Governance context for this response'));
// `established` is a governed `establish` result already in this session, from `sharedPrelude`.
async function compacted(h,options={},established=null) {
 if(!established)h.events.get('session_start')({reason:'startup'},h.ctx);
 const state=established??await h.call('establish',semantic('governed'),options);assert.ifError(state.error);
 if(options.lostResult)h.manager.appendMessage({role:'toolResult',toolCallId:state.id,toolName:'bash',content:[{type:'text',text:'Synthetic errored result'}],isError:true,timestamp:Date.now()});
 await beforeTurn(h,'Continue with current scope');
 const user=h.manager.getBranch().findLast(e=>e.message?.role==='user');
 h.manager.appendCompaction('Synthetic incomplete summary: original state and scope are omitted.',user.id,3000);
 return state;
}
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
  fsFaults.settingsRead=null;fsFaults.settingsTransports=null;
  for(const path of [globalPath,projectPath,globalShell,projectShell])await rm(path,{force:true});
 }
}
// Line-ending tolerance: each migrated reader gives the LF result for CR LF input.
const crlf=text=>text.replaceAll('\n','\r\n');
export {sharedPrelude,root,fixture,isolatedAgentDir,capturedCalls,fsFaults,piRoot,dependencyLinkType,registerActionBash,confirmationFailureDetails,nativeFailureOf,SessionManager,SettingsManager,createBashTool,getAgentDir,loadedSystemPrompt,semantic,returnedFailureBash,harness,beforeTurn,assistantQuestion,nextSerial,count,reminderOnly,compacted,continuityCommand,withShellSettings,assertUnavailable,UNAVAILABLE,crlf};
