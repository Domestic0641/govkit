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

test('confirmation continuity: oversize compact entry with a failing command is a native failure and adopts no state',async(t)=>{
 if(process.platform==='win32'){t.skip('60 KB CLI argument exceeds Windows process command-line limit');return;}
 const large={workingMode:'governed',frame:{...semantic('governed').frame,authority:{...semantic('governed').frame.authority,provenance:['x'.repeat(60000)]}}};
 const session=sharedPrelude(async h=>assert.ifError((await h.call('establish',semantic('direct'))).error));
 for(const [branch,returnedFailure] of [['thrown (Pi 0.84.4)',false],['returned (Pi 1.x)',true]]) await t.test(branch,async()=>{
  const {h}=await session({returnedFailure});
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
 const session=sharedPrelude(async h=>assert.ifError((await h.call('establish',semantic('direct'))).error));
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
  const {h}=await session();
  const faults={discovery,discoveryFailures:0,overflowReads:0,directories:new Set(),outputPaths:new Set()};
  let observed;
  fsFaults.continuity=faults;
  try {
   observed=await continuityCommand(h,command,undefined,update=>{
    if(update?.details?.fullOutputPath)faults.outputPaths.add(update.details.fullOutputPath);
   });
  } finally {fsFaults.continuity=null;}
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
