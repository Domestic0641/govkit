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
import {sharedPrelude,root,fixture,isolatedAgentDir,capturedCalls,fsFaults,piRoot,dependencyLinkType,registerActionBash,confirmationFailureDetails,nativeFailureOf,SessionManager,SettingsManager,createBashTool,getAgentDir,loadedSystemPrompt,semantic,returnedFailureBash,harness,beforeTurn,assistantQuestion,nextSerial,count,reminderOnly,compacted,continuityCommand,withShellSettings,assertUnavailable,UNAVAILABLE,crlf} from './support/native-fixture.mjs';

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
  const directories=[];fsFaults.settingsTransports=directories;
  await set({shellPath:join(isolatedAgentDir,'nonexistent-bash')});
  const invalid=await continuityCommand(h,command);assert.ok(invalid.error);assert.match(invalid.error.message,/shell|bash|not found|does not exist/i);
  for(const [scope,path,kind] of [['global',globalPath,'parse'],['project',projectPath,'parse'],['global',globalPath,'read']]) {
   await set({shellPath:globalShell});
   if(kind==='parse')await writeFile(path,'{ private malformed settings');else fsFaults.settingsRead=path;
   const refused=await continuityCommand(h,command);assert.ok(refused.error);
   assert.equal(refused.error.message,`osgk-bash-settings-unreadable: ${scope} settings ${kind} error. Recovery: owner-action. Ask the owner to repair the named Pi settings file.`);
   fsFaults.settingsRead=null;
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
  await set({shellPath:globalShell});const h=harness(),directories=[];fsFaults.settingsTransports=directories;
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
 const session=sharedPrelude(h=>h.call('establish',semantic('direct')));
 for(const [field,value,cause,phase,present]of cases){
  const {h}=await session();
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
