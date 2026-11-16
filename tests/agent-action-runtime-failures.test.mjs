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

test('confirmation continuity: multiple and incomplete attempts prevent obsolete state across reopen',async(t)=>{
 const session=sharedPrelude(async h=>assert.ifError((await h.call('establish',semantic('direct'))).error));
 for(const [name,command] of [
  ['multiple','./osgk governance.confirm-frame establish --mode read-only; ./osgk governance.confirm-frame establish --mode operate'],
  ['interrupted',`node --input-type=module -e "import {beginConfirmationAttempt} from './.openspec-kit/lib/agent-action-runtime/interfaces.mjs'; await beginConfirmationAttempt(process.cwd()); process.exit(7)"`],
 ]) await t.test(name,async()=>{
  const {h}=await session();
  const result=await continuityCommand(h,command);assert.ok(result.error);assert.match(result.error.message,/attempt-unresolved/);assert.equal(result.actions.length,0);
  assert.ok(h.manager.getBranch().some(e=>e.customType==='osgk.cgf-failed'));
  const reopened=harness({existingManager:SessionManager.open(h.manager.getSessionFile())});reopened.events.get('session_start')({reason:'startup'},reopened.ctx);
  for(const retained of [h,reopened]) {const next=await retained.call();assert.ifError(next.error);assert.equal(next.record.action,'governance.establish-frame');assert.equal(next.record.result.state,null);}
 });
});

test('confirmation continuity: unrelated errors preserve exact state in retained and reopened adapters',async(t)=>{
 const sessions={};
 for(const [mode,command] of [['direct','exit 1'],['direct','exit 7'],['governed',"printf 'no-match\n' | grep '^absent$'"]]) await t.test(mode+' '+command,async()=>{
  sessions[mode]??=sharedPrelude(async h=>{const first=await h.call('establish',semantic(mode));assert.ifError(first.error);return first;});
  const {h,value:first}=await sessions[mode]();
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
 const prior=sharedPrelude(async h=>assert.ifError((await h.call('establish',semantic('direct'))).error));
 const branches=[['thrown (Pi 0.84.4)',false],['returned (Pi 1.x)',true]];
 for(const [branch,returnedFailure] of branches) for(const hasPrior of [false,true]) await t.test(`${branch}, ${hasPrior?'with':'without'} an earlier frame`,async()=>{
  const h=hasPrior?(await prior({returnedFailure})).h:harness({returnedFailure});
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
