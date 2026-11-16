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
 const session=sharedPrelude(async h=>{h.events.get('session_start')({reason:'startup'},h.ctx);assert.ifError((await h.call('establish',semantic('governed'))).error);});
 for(const outcome of [false,true,'after']) {
  let fail=false;const {h}=await session({appendFailure:type=>fail&&type==='osgk.action'?outcome:false});
  await beforeTurn(h,'Synthetic approved mode change');
  fail=true;const current=await h.call('establish',semantic('operate'));assert.ifError(current.error);
  const messages=h.manager.buildSessionContext().messages;
  const continued=(await h.events.get('context')({messages},h.ctx)).messages;
  assert.equal(continued.filter(m=>m.customType==='osgk.cgf').length,0);
  const reminders=continued.filter(m=>JSON.stringify(m.content).includes('Governance context for this response'));
  assert.equal(reminders.length,0);
  const lost=messages.filter(m=>!(m.role==='toolResult'&&m.toolCallId===current.id));
  const next=await h.events.get('context')({messages:lost},h.ctx);
  assertUnavailable(next.messages.find(m=>m.customType==='osgk.cgf').content,'osgk-context-binding-changed','state-result-mismatch');
 }
});

test('native compaction of the current state result continues without reminder or failure',async()=>{
 const h=harness();const state=await compacted(h);
 const messages=h.manager.buildSessionContext().messages;assert.ok(!messages.some(m=>m.role==='toolResult'&&m.toolCallId===state.id));
 const before=['osgk.action','osgk.cgf-delivery','osgk.cgf-failed'].map(type=>count(h,type));
 for(let i=0;i<2;i++) {
  const next=(await h.events.get('context')({messages},h.ctx)).messages;
  assert.equal(next.filter(m=>m.customType==='osgk.cgf').length,0);
  assert.equal(reminderOnly(next).length,0);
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
  'worktree changed':{cause:'session-or-worktree-changed',records:1,results:1,errored:false,async setup(h){const alias=join(tmpdir(),'cgf-alias-'+(nextSerial()));await symlink(fixture,alias,process.platform==='win32'?'junction':'dir');h.ctx.cwd=alias;h.cleanup=()=>rm(alias,{force:true});}},
  'delivery entry missing':{cause:'retained-entry-missing',records:1,results:1,errored:false,setup(h){const branch=h.manager.getBranch.bind(h.manager);h.manager.getBranch=()=>branch().filter(e=>e.customType!=='osgk.cgf-delivery');}},
 };
 const original=await readFile(path,'utf8');
 // The lost-result variant establishes differently; every other variant shares one real establish.
 const session=sharedPrelude(async h=>{h.events.get('session_start')({reason:'startup'},h.ctx);const state=await h.call('establish',semantic('governed'));assert.ifError(state.error);return state;});
 for(const [name,variant] of Object.entries(variants)) {
  const shared=!variant.options;
  const {h,value}=shared?await session():{h:harness()};
  try {
   const state=await compacted(h,variant.options,shared?value:null);await variant.setup?.(h,state);
   const branch=h.manager.getBranch();
   assert.equal(branch.filter(e=>e.customType==='osgk.action'&&e.data?.native?.toolCallId===state.id).length,variant.records,name);
   const results=branch.filter(e=>e.message?.role==='toolResult'&&e.message.toolCallId===state.id);
   assert.equal(results.length,variant.results,name);assert.equal(results.every(e=>e.message.isError===true),variant.errored,name);
   const messages=h.manager.buildSessionContext().messages.filter(m=>!(variant.drop&&m.role==='toolResult'&&m.toolCallId===state.id));
   assert.ok(!messages.some(m=>m.role==='toolResult'&&m.toolCallId===state.id),name);
   const next=(await h.events.get('context')({messages},h.ctx)).messages;
   if(name==='source changed') {
    assert.equal(next.filter(m=>m.customType==='osgk.cgf').length,0);
    assert.equal(reminderOnly(next).length,0);
    assert.equal(count(h,'osgk.cgf-failed'),0);
   } else {
    assertUnavailable(next.find(m=>m.customType==='osgk.cgf')?.content??'','osgk-context-binding-changed',variant.cause);
    const failure=h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-failed').at(-1)?.data;
    assert.equal(failure?.diagnostic,'osgk-context-binding-changed',name);assert.equal(failure?.cause,variant.cause,name);
   }
  } finally {await writeFile(path,original);await h.cleanup?.();}
 }
});
