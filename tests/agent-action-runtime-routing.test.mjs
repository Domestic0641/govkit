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

test('existing shared serving can serve a disposable non-Governance action without another engine',async()=>{
 const loaded=await loadAction(fixture);
 const result=await serveAction({root:fixture,loaded:{...loaded,action:{...loaded.action,id:'fixture.inspect'}},operation:'inspect',native:{verified:false,reason:'Disposable fixture'},resolveResult:async()=>({action:'fixture.inspect',facts:[],inputs:{},result:{schema:'osgk-action-invocation-result/v1',kind:'instructions-served',determination:null,effects:[]},renderedAgent:'Action: fixture.inspect\nDisposable pure instruction fixture.\n'})});
 assert.equal(result.invocation.family,'fixture.inspect');
 assert.equal(result.invocation.result.determination,null);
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
