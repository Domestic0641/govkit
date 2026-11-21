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
 const session=sharedPrelude(h=>h.call('establish',semantic('direct')));
 for(const interruption of ['abort','timeout'])for(const attempted of [false,true]) {
  const {h}=await session();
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

test('bash tool schema does not claim there is no default timeout',()=>{
 const h=harness();
 const text=[h.tool.description,h.tool.parameters.properties.timeout.description];
 for(const description of text) {
  assert.doesNotMatch(description,/no default timeout/i);
  assert.match(description,/provider may apply a default/i);
  assert.match(description,/explicit timeout for long-running commands/i);
 }
 assert.match(h.tool.description,/Run calls one at a time/);
});

test('native bash timeout report names its limit and source',async()=>{
 const session=sharedPrelude(h=>h.call('establish',semantic('direct')));
 const assistantCall=(h,id,args)=>h.manager.appendMessage({role:'assistant',content:[{type:'toolCall',id,name:'bash',arguments:args}],api:'openai-responses',provider:'fixture',model:'fixture',usage:{input:0,output:0,cacheRead:0,cacheWrite:0,totalTokens:0,cost:{input:0,output:0,cacheRead:0,cacheWrite:0,total:0}},stopReason:'toolUse',timestamp:Date.now()});
 const cases=[
  {name:'call',store:{command:'exec sleep 30',timeout:0.05},source:'call',words:/\(set by the call\)/},
  {name:'injected',store:{command:'exec sleep 30'},source:'injected',words:/\(applied by the provider or another extension\)/},
  {name:'unknown',store:null,source:'unknown',words:/\(source unknown\)/},
 ];
 for(const item of cases) {
  const {h}=await session();
  const id='timeout-source-'+item.name;
  if(item.store)assistantCall(h,id,item.store);
  let failure;
  try{await h.tool.execute(id,{command:'exec sleep 30',timeout:0.05},undefined,undefined,h.ctx);}catch(error){failure=error;}
  assert.ok(failure);
  const details=failure.osgkNative;
  assert.equal(details.code,'osgk-native-timeout');
  assert.equal(details.diagnostic.nativeInterruption,'timeout');
  assert.equal(details.diagnostic.timeoutSeconds,0.05);
  assert.equal(details.diagnostic.timeoutSource,item.source);
  assert.match(details.fix,/^The Bash time limit was 0\.05 seconds /);
  assert.match(details.fix,item.words);
  assert.match(details.fix,/Do not rerun it/);
  assert.match(details.fix,/rerun the same `review-poll` command/);
  assert.match(failure.message,/The Bash time limit was 0\.05 seconds/);
 }
});

test('native bash abort report carries no timeout limit',async()=>{
 const {h}=await sharedPrelude(h=>h.call('establish',semantic('direct')))();
 const controller=new AbortController();controller.abort();
 let failure;
 try{await h.tool.execute('abort-no-limit',{command:'exec sleep 30',timeout:5},controller.signal,undefined,h.ctx);}catch(error){failure=error;}
 assert.ok(failure);
 const detail=failure.osgkNative.diagnostic;
 assert.equal(detail.nativeInterruption,'abort');
 assert.equal(detail.timeoutSeconds,undefined);
 assert.equal(detail.timeoutSource,undefined);
 assert.doesNotMatch(failure.osgkNative.fix,/time limit was/);
});
