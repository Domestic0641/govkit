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
