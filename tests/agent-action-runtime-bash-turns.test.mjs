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

test('in-turn validation retires stale private preparation before the next request',async()=>{
 const observations=[];
 const session=sharedPrelude(async h=>{h.events.get('session_start')({reason:'startup'}, h.ctx);assert.ifError((await h.call('establish',semantic('governed'))).error);});
 for(const outcome of [false,true,'after']) {
  let fail=false;const {h}=await session({appendFailure:type=>fail&&type==='osgk.action'?outcome:false});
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
 const session=sharedPrelude(async h=>{h.events.get('session_start')({reason:'startup'},h.ctx);assert.ifError((await h.call('establish',semantic('governed'))).error);});
 for(const outcome of [false,true,'after']) {
  let failReceipt=false,failAction=false;
  const {h}=await session({appendFailure:type=>type==='osgk.cgf-delivery'&&failReceipt?true:type==='osgk.action'&&failAction?outcome:false});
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
