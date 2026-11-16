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
