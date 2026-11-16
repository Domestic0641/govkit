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

test('selected target remains available on an unborn checked-out branch',async()=>{
 const repo=await realpath(await mkdtemp(join(tmpdir(),'cgf-unborn-tree-')));
 try {
  execFileSync('git',['init','-b','main',repo],{stdio:'ignore'});
  const marker=join(repo,'improvements/features/new-idea/improvement.md');
  await mkdir(dirname(marker),{recursive:true});await writeFile(marker,'# New idea\n');
  const evidence=await selectedTargetEvidence(repo,{kind:'improvement',identity:'new-idea'});
  assert.equal(evidence.existing,true);
  assert.equal(evidence.active[0].observedBranch,'main');
 } finally {await rm(repo,{recursive:true,force:true});}
});

test('local catalog includes other worktree uncommitted markers, provenance, archives and incomplete roots',async()=>{
 const repo=await realpath(await mkdtemp(join(tmpdir(),'cgf-local-trees-')));
 const git=(...args)=>execFileSync('git',args,{cwd:repo,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
 const file=async(base,path,text)=>{await mkdir(dirname(join(base,path)),{recursive:true});await writeFile(join(base,path),text);};
 const other=join(repo,'other checkout'),detached=join(repo,'detached checkout'),missing=join(repo,'missing checkout');
 try {
  git('init','-b','main');
  await file(repo,'roadmaps/base/roadmap.md','# Base strategy\n');git('add','.');git('commit','-m','base');
  git('symbolic-ref','refs/remotes/origin/HEAD','refs/remotes/origin/main');
  git('worktree','add','-b','topic-without-convention',other);
  git('worktree','add','--detach',detached);git('worktree','add','-b','missing-topic',missing);
  await file(other,'improvements/features/new-idea/improvement.md','# Other tree title\n');
  await file(detached,'improvements/bugs/detached-idea/improvement.md','# Detached idea\n');
  const before=git('status','--porcelain');const catalog=await targetCatalog(repo);assert.equal(catalog.coverage.complete,true);
  assert.equal(git('status','--porcelain'),before);
  const row=catalog.candidates.find(row=>row.identity==='new-idea');assert.equal(row.title,'Other tree title');
  assert.equal(row.sources[0].worktreeRoot,other);assert.equal(row.sources[0].observedBranch,'topic-without-convention');
  assert.equal(catalog.candidates.filter(row=>row.identity==='base').length,1);
  const text=factPresenters['target-catalog'](catalog);
  assert.ok(text.includes('new-idea [topic-without-convention]'));assert.ok(text.includes('detached-idea [detached worktree]'));
  assert.ok(text.includes('- base\n'));
  assert.ok((await selectedTargetEvidence(repo,{kind:'improvement',identity:'new-idea'})).existing);
  await file(other,'improvements/archive/2026-10-01-new-idea/improvement.md','# Archived idea\n');
  assert.ok((await selectedTargetEvidence(repo,{kind:'improvement',identity:'new-idea'})).archived);
  const archivedCatalog=await targetCatalog(repo);assert.throws(()=>qualifyTarget({kind:'improvement',identity:'new-idea'},archivedCatalog,'osgk-improvement-capture'),{code:'archived-target-requires-owning-route'});
  const gitFile=await readFile(join(other,'.git'),'utf8');
  // Open the existing owned fixture file: Git marks it hidden on Windows,
  // where an O_CREAT overwrite is refused. Preserve attributes and permissions.
  const replaceGitFile=async text=>{const handle=await open(join(other,'.git'),'r+');try{await handle.truncate(0);await handle.writeFile(text);}finally{await handle.close();}};
  const foreign=join(repo,'foreign repository');await mkdir(foreign);
  execFileSync('git',['init','-b','main',foreign],{stdio:'ignore'});
  try {
   await replaceGitFile(`gitdir: ${join(foreign,'.git')}\n`);
   const refused=await targetCatalog(repo);assert.equal(refused.coverage.complete,false);
   assert.ok(refused.coverage.sources.some(source=>source.diagnostic==='foreign-target-worktree'));
  }finally{await replaceGitFile(gitFile);}
  await symlink(process.platform==='win32'?join(other,'improvements/features/new-idea'):'missing',join(other,'improvements/features/unsafe'),dependencyLinkType);
  const unsafe=await targetCatalog(repo);assert.equal(unsafe.coverage.complete,false);
  await assert.rejects(selectedTargetEvidence(repo,{kind:'improvement',identity:'unsafe'}),{code:'selected-target-source-unavailable'});
  await rm(join(other,'improvements/features/unsafe'));
  await rm(missing,{recursive:true,force:true});const afterRemoval=git('status','--porcelain');const incomplete=await targetCatalog(repo);
  assert.equal(incomplete.coverage.complete,true);assert.ok(incomplete.coverage.sources.some(s=>s.source.includes('missing checkout')&&s.status==='absent'&&s.diagnostic==='registered-worktree-not-present'));
  assert.ok(factPresenters['target-catalog'](incomplete).includes('1 registered worktree is no longer present locally'));
  assert.ok((await selectedTargetEvidence(repo,{kind:'improvement',identity:'new-idea'})).archived,'known absent root must not prevent checking available worktree archives');
  assert.equal(git('status','--porcelain'),afterRemoval,'discovery must not mutate the current checkout');
 }finally{await rm(repo,{recursive:true,force:true});}
});

test('compact target labels prefer actual local own branch and retain detached or unknown placement',()=>{
 const source=branch=>({source:'worktree:/'+(branch??'detached'),worktreeRoot:'/worktree',observedBranch:branch,status:'active',path:'marker'});
 const row=(identity,sources,more={})=>({kind:'change',identity,status:'active',onDefaultBranch:false,sources,...more});
 const value={defaultInspected:true,coverage:{complete:true,sources:[]},candidates:[
  row('shared',[source('main'),source('topic')],{onDefaultBranch:true}),
  row('own',[source('other'),source('change/own')]),
  row('fallback',[source('z-topic'),source('a-topic')]),row('detached',[source(null)]),row('unknown',[])]};
 const text=factPresenters['target-catalog'](value);
 assert.ok(text.includes('- shared\n'));assert.ok(text.includes('- own [change/own]'));
 assert.ok(!text.includes('z-topic'));assert.ok(text.includes('- fallback [a-topic]'));
 assert.ok(text.includes('- detached [detached worktree]'));assert.ok(text.includes('- unknown [placement unconfirmed]'));
});

test('fetched origin default does not establish target presence in the available default checkout',async()=>{
 const repo=await realpath(await mkdtemp(join(tmpdir(),'cgf-default-alias-')));
 const git=(...args)=>execFileSync('git',args,{cwd:repo,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
 try{
  git('init','-b','main');
  await writeFile(join(repo,'base'),'base');git('add','.');git('commit','-m','base');const before=git('rev-parse','HEAD');
  git('switch','-c','topic');await mkdir(join(repo,'improvements/features/shared'),{recursive:true});await writeFile(join(repo,'improvements/features/shared/improvement.md'),'# Shared idea\n');git('add','.');git('commit','-m','shared');
  git('update-ref','refs/remotes/origin/main',git('rev-parse','HEAD'));git('symbolic-ref','refs/remotes/origin/HEAD','refs/remotes/origin/main');git('switch','main');assert.equal(git('rev-parse','HEAD'),before);
  const value=await targetCatalog(repo);
  assert.ok(!value.candidates.some(r=>r.identity==='shared'));assert.equal(value.defaultInspected,true);
  assert.equal(value.defaultRefs.length,0);
 }finally{await rm(repo,{recursive:true,force:true});}
});

test('single frame selectors share canonical rules and native qualification stays independent',async()=>{
 const {runConfirmFrame}=await import('../.openspec-kit/config/agent-actions/governance/command.mjs');
 const loaded=await loadAction(fixture),rules=await readFile(join(fixture,'.openspec-kit/templates/agents-block.md'),'utf8');
 const kernel=nestInstructionHeadings(instructionSection(rules,'frame-decision-rules',true));
 for(const id of ['governance.establish-frame','governance.continue-frame']) {
  const action=loaded.action.actions[id],body=await renderAction(fixture,action);
  assert.deepEqual(action.facts,['git.branch','git.branch-target','worktree.identity']);assert.equal(body.split(kernel).length-1,0);assert.ok(body.includes('AGENTS.md#frame-decision-rules'));assert.ok(body.includes('Canonical worktree (`worktree.identity`) path'),id+' submission step names the canonical worktree');
  assert.deepEqual(action.rules.filter(r=>r.delivery==='reference').map(r=>r.anchor),id==='governance.establish-frame'?['frame-decision-rules']:['frame-decision-rules','working-mode-guidance']);
  if(id.startsWith('governance.continue-')) {
   assert.equal(action.procedure,'.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md');
   const procedure=nestInstructionHeadings((await readFile(join(fixture,action.procedure),'utf8')).trim().replace(/\]\((?:\.\.\/)+AGENTS.md#/gu,'](AGENTS.md#'));
   assert.equal(body.split(procedure).length-1,1);
   for(const mode of ['governed','operate','direct','read-only']) {
    const fragment=nestInstructionHeadings(instructionSection(rules,mode+'-working-mode',true));
    assert.equal(body.split(fragment).length-1,0,'mode policy is referenced, never inserted');
    assert.equal(body.includes('AGENTS.md#continue-'+mode),false,'generic action references conditional obligations, not individual mode sections');
   }
  }
 }
 assert.equal(loaded.action.actions['governance.resolve-frame'],undefined);
 const counts={catalog:0,selected:0};
 const options={native:{verified:false,reason:'No-model single frame selection fixture'},collectors:{'target.catalog':()=>{counts.catalog++;assert.fail('unrelated catalog');},'target.selected':async()=>{counts.selected++;return selectedTargetEvidence(fixture,semantic('governed').frame.target);}}};
 const fresh=await runConfirmFrame(['retrieve'],fixture,()=>assert.fail(),options);
 assert.equal(fresh.invocation.action,'governance.establish-frame');assert.equal(counts.catalog,0);
 const h=harness();const refused=await h.call('establish');assert.ok(refused.error);assert.equal(refused.record,undefined);
 const validated=await runConfirmFrame(['establish'],fixture,async()=>semantic('governed'),options);
 assert.equal(counts.catalog,0);assert.equal(counts.selected,2);assert.equal(validated.invocation.action,'governance.after-validation');
 assert.ok(validated.invocation.rechecks.some(r=>r.definition==='target.selected'&&r.before===r.after));
 const invalid=semantic('governed');invalid.frame.target.identity='missing-target';
 await assert.rejects(runConfirmFrame(['establish'],fixture,async()=>invalid,options));
 assert.equal(counts.catalog,0);assert.equal(counts.selected,3,'each submitted target qualifies selected evidence');
});

test('delivered native batches preserve identical occurrences after valid retirement',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);await beforeTurn(h);
 const submitted=await h.call('establish --mode read-only');assert.equal(submitted.error,undefined);
 const before=h.manager.getBranch().filter(e=>e.customType==='osgk.action'&&e.data.native.origin==='pre-model').length;
 const first=h.manager.appendMessage({role:'user',content:'Do not mutate files.',timestamp:Date.now()});
 const second=h.manager.appendMessage({role:'user',content:'Do not mutate files.',timestamp:Date.now()});assert.notEqual(first,second);
 const messages=h.manager.buildSessionContext().messages;
 const projected=await h.events.get('context')({messages},h.ctx);
 assert.equal(projected.messages.filter(m=>m.role==='user'&&m.content==='Do not mutate files.').length,2);
 assert.equal(projected.messages.filter(m=>m.customType==='osgk.cgf'&&m.content.includes('Automatic pre-model Governance context')).length,2);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.action'&&e.data.native.origin==='pre-model').length,before+2);
 await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.action'&&e.data.native.origin==='pre-model').length,before+2);
});

test('final responses create no repeat body and queued answers each get ordinary projection',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);await beforeTurn(h);
 assistantQuestion(h,'Synthetic failed final response','error');
 let projected=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
 assert.equal(projected.messages.filter(m=>m.customType==='osgk.cgf').length,0);
 assistantQuestion(h);projected=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
 assert.equal(projected.messages.filter(m=>m.customType==='osgk.cgf').length,0);
 for(let i=0;i<2;i++) {
  h.manager.appendMessage({role:'user',content:'target-a',timestamp:Date.now()});
  projected=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
  assert.equal(projected.messages.filter(m=>m.customType==='osgk.cgf').length,1);
 }
 assert.equal(h.manager.getBranch().filter(e=>e.customType==='osgk.cgf-question-consumed').length,0);
});

test('continuation cannot silently lose its current validated state result',async()=>{
 const h=harness();h.events.get('session_start')({reason:'startup'},h.ctx);
 const state=await h.call('establish',semantic('governed'));assert.ifError(state.error);await beforeTurn(h,'Synthetic continued governed work');
 const stripped=h.manager.buildSessionContext().messages.filter(m=>!(m.role==='toolResult'&&m.toolCallId===state.id));
 const next=await h.events.get('context')({messages:stripped},h.ctx);
 assertUnavailable(next.messages.find(m=>m.customType==='osgk.cgf')?.content,'osgk-context-binding-changed','state-result-mismatch','missing current state must block, not silently continue with only policy');
});

test('source-owned reminder renders unchanged fields and binds passive source integrity',async()=>{
 const path=join(fixture,withinTurnReminderSource),original=await readFile(path,'utf8');
 const identity=await actionSourceIdentity(fixture,await loadAction(fixture));
 assert.ok((await loadAction(fixture)).sourcePaths.includes(withinTurnReminderSource));
 for(const mode of ['direct','operate','read-only','governed']) {
  const text=await renderWithinTurnReminder(fixture,{state:validateWorkingStateInput(semantic(mode))});
  assert.match(text,/^Governance context for this response/);
  assert.match(text,/Working mode:\*\*/);
  assert.doesNotMatch(text,/^##|Roadmap:|Authority evidence:/m);
  assert.ok(text.includes('](AGENTS.md#working-mode-guidance)'));
  assert.equal(text.includes('**Target:**'),mode==='governed');
 }
 const pending=await renderWithinTurnReminder(fixture,{selectedAction:'governance.establish-frame'});
 assert.ok(pending.includes('](.openspec-kit/config/agent-actions/governance/procedures/establish-frame.md)'));
 assert.doesNotMatch(pending,/^##/m);
 assert.equal(await renderWithinTurnReminder(fixture,{}),null);
 const h=harness();await h.call('establish',semantic('direct'));await beforeTurn(h);
 try {
  await writeFile(path,original+'\n<!-- disposable source mutation -->\n');
  assert.notEqual(await actionSourceIdentity(fixture,await loadAction(fixture)),identity);
  const context=await h.events.get('context')({messages:h.manager.buildSessionContext().messages},h.ctx);
  assert.equal(reminderOnly(context.messages).length,0,'the passive source is bound but never delivered');
  assert.equal(count(h,'osgk.cgf-failed'),0);
  for(const invalid of [original.replace('## Common','## Other'),original+'\n## Common\nDuplicate',original.replace('{{state-header}}','{{unknown}}'),original.replace('{{state-header}}','{{state-header}} {{state-header}}')]) {
   await writeFile(path,invalid);
   await assert.rejects(renderWithinTurnReminder(fixture,{state:validateWorkingStateInput(semantic('direct'))}));
  }
  await rm(path);
  await assert.rejects(loadAction(fixture));
  await assert.rejects(renderWithinTurnReminder(fixture,{state:validateWorkingStateInput(semantic('direct'))}));
  if(process.platform!=='win32') {
   const outside=await mkdtemp(join(tmpdir(),'reminder-outside-'));
   try {
    await writeFile(join(outside,'source.md'),original);
    await symlink(join(outside,'source.md'),path);
    await assert.rejects(renderWithinTurnReminder(fixture,{state:validateWorkingStateInput(semantic('direct'))}),/action-instruction-invalid:source-path/);
    await assert.rejects(loadAction(fixture));
   } finally {await rm(path,{force:true});await rm(outside,{recursive:true,force:true});}
  }
 } finally {await writeFile(path,original);}
 assert.equal(await actionSourceIdentity(fixture,await loadAction(fixture)),identity);
});

test('selected evidence refuses a real checkout branch change between collection and validation',async()=>{
 const {runConfirmFrame}=await import('../.openspec-kit/config/agent-actions/governance/command.mjs');
 const git=(...args)=>execFileSync('git',args,{cwd:fixture,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
 const original=git('symbolic-ref','--short','HEAD');let collected=0;
 try {
  await assert.rejects(runConfirmFrame(['establish'],fixture,async()=>semantic('governed'),{native:{verified:false,reason:'Disposable checkout branch drift'},collectors:{
   'target.catalog':()=>assert.fail('no full catalog'),
   'target.selected':async()=>{
    const evidence=await selectedTargetEvidence(fixture,semantic('governed').frame.target);
    if(++collected===1)git('switch','-c','selected-checkout-drift');
    return evidence;
   },
  }}),error=>error.code==='selected-target-source-changed'&&error.invocation.result.determination===null&&error.invocation.rechecks.some(check=>check.definition==='target.selected'&&check.before!==check.after));
 } finally {git('switch',original);git('branch','-D','selected-checkout-drift');}
});

test('target identity errors keep their code and bounded recovery guidance',async()=>{
 const {runConfirmFrame,commandFailure}=await import('../.openspec-kit/config/agent-actions/governance/command.mjs');
 const tail='List valid targets with ./osgk actions facts --fact target.catalog.\nCorrect the identity and resubmit once; this counts as new evidence.';
 for(const [branch,hintFails,identity,code] of [
  ['change/confirm-governed-frame',false,'change/confirm-governed-frame','frame-target-invalid'],
  ['main',false,'change/confirm-governed-frame','frame-target-invalid'],
  ['change/confirm-governed-frame',true,'change/confirm-governed-frame','frame-target-invalid'],
  ['change/confirm-governed-frame',false,'missing-target','target-entry-incompatible'],
  ['change/confirm-governed-frame',true,'missing-target','target-entry-incompatible'],
 ]) {
  const state=semantic('governed');state.frame.target.identity=identity;
  const collectors={'git.branch':()=>branch};
  if(hintFails)collectors['git.branch-target']=()=>{throw Object.assign(new Error('unavailable'),{code:'EACCES'});};
  await assert.rejects(runConfirmFrame(['establish'],fixture,async()=>state,{native:{verified:false,reason:'Recovery fixture'},collectors}),error=>{
   assert.equal(error.code,code);
   const hint=branch==='change/confirm-governed-frame'&&!hintFails?'Current branch target: change confirm-governed-frame (use --target confirm-governed-frame)\n':'';
   assert.equal(commandFailure(error).fix,hint+tail);
   assert.equal(error.invocation.action,null);return true;
  });
 }
});

test('Establish and Continue deliver branch target evidence through fact presentation',async()=>{
 const {runConfirmFrame}=await import('../.openspec-kit/config/agent-actions/governance/command.mjs');
 const fresh=await runConfirmFrame(['retrieve'],fixture,()=>assert.fail(),{native:{verified:false,reason:'Render fixture'}});
 assert.match(fresh.renderedAgent,/Current branch target: change confirm-governed-frame \(use --target confirm-governed-frame\)/);
 const h=harness();await h.call('establish',semantic('operate'));
 const continued=await h.call();assert.ifError(continued.error);
 assert.match(continued.result.content[0].text,/Current branch target: change confirm-governed-frame \(use --target confirm-governed-frame\)/);
 // CR-2 Decision 5: both selectors serve the session checkout fact and name it in the submission step.
 const checkout=await realpath(fixture);
 for(const [id,served] of [['governance.establish-frame',fresh.renderedAgent],['governance.continue-frame',continued.result.content[0].text]]) {
  assert.ok(served.includes('Canonical worktree (`worktree.identity`)'),id+' serves the canonical worktree fact');
  assert.ok(served.includes(checkout),id+' serves the fixture checkout path');
  assert.ok(served.includes('Canonical worktree (`worktree.identity`) path'),id+' names the canonical worktree in its submission step');
 }
});

test('provenance content guidance appears once in template, effective root and Continue render',async()=>{
 const guidance='Write provenance when you establish a GOVERNED frame or change its target or authorized entry.';
 const sentence='An approval, restriction or reaffirmation within the same target and entry is not a reason to resubmit or rewrite provenance.';
 for(const path of ['.openspec-kit/templates/agents-block.md','AGENTS.md']){
  const text=(await readFile(join(root,path),'utf8')).replace(/\r\n/g,'\n');
  assert.equal(text.split(guidance).length-1,1,path);
  assert.equal(instructionSection(text,'authority-provenance',true).split(guidance).length-1,1,path+' section');
 }
 const loaded=await loadAction(root),body=await renderAction(root,loaded.action.actions['governance.continue-frame']);
 assert.equal(body.split(sentence).length-1,1);
});

test('roadmap placement defers to its isolated lane while change placement still requires its branch', () => {
 const catalog = {schema:'osgk-target-catalog/v1',defaultBranch:'main',candidates:[
  {kind:'roadmap',identity:'strategy',status:'active'},
  {kind:'change',identity:'delivery',status:'active'}
 ]};
 const roadmap = {kind:'roadmap',identity:'strategy'};
 assert.equal(qualifyTarget(roadmap,catalog,'osgk-roadmap-develop').requiredBranch,'main');
 assert.deepEqual(classifyPlacement(roadmap,catalog,'change/delivery'),{
  status:'roadmap-isolated-workspace',currentBranch:'change/delivery',requiredBranch:null
 });
 assert.deepEqual(classifyPlacement({kind:'change',identity:'delivery'},catalog,'main'),{
  status:'mismatch',currentBranch:'main',requiredBranch:'change/delivery'
 });
 assert.deepEqual(classifyPlacement({kind:'improvement',identity:'opportunity'},catalog,'main'),{
  status:'deferred-improvement-topology',currentBranch:'main',requiredBranch:null
 });
});

test('roadmap-isolated-workspace placement passes the strict confirmation result schema', () => {
 const schema = JSON.parse(fs.readFileSync(new URL('../.openspec-kit/config/agent-actions/schemas/working-confirmation-result.schema.json', import.meta.url)));
 const placementSchema = schema.properties.placement;
 const catalog = {schema:'osgk-target-catalog/v1',defaultBranch:'main',candidates:[{kind:'roadmap',identity:'strategy',status:'active'}]};
 const placement = classifyPlacement({kind:'roadmap',identity:'strategy'},catalog,'change/delivery');
 assert.doesNotThrow(() => validatePublicSchemaValue(placement, placementSchema));
 assert.throws(() => validatePublicSchemaValue({...placement,status:'arbitrary'}, placementSchema), /judgment-schema-invalid/);
});

test('archived completion qualification admits only archive-only owning-branch changes',()=>{
 const target={kind:'change',identity:'resume-canary'};
 const evidence={...target,localOnly:true,existing:false,archived:true,active:[],archives:[{observedBranch:'change/resume-canary'}]};
 assert.deepEqual(qualifySelectedTarget(target,evidence,'osgk-change-complete'),{existing:true,requiredBranch:'change/resume-canary'});
 const refused=(t,e,entry='osgk-change-complete')=>assert.throws(()=>qualifySelectedTarget(t,e,entry),{code:'archived-target-requires-owning-route'});
 assert.deepEqual(qualifySelectedTarget(target,evidence,'osgk-change-execute'),{existing:true,requiredBranch:'change/resume-canary'});
 assert.deepEqual(qualifySelectedTarget(target,evidence,'osgk-change-review'),{existing:true,requiredBranch:'change/resume-canary'});
 for(const entry of ['osgk-change-initiate','osgk-plan-review','osgk-change-update',null])refused(target,evidence,entry);
 for(const observedBranch of ['main','change/other',undefined])refused(target,{...evidence,archives:[{observedBranch}]});
 refused(target,{...evidence,existing:true,active:[{observedBranch:'change/resume-canary'}]});
 refused(target,{...evidence,archives:[...evidence.archives,{observedBranch:'main'}]});
 for(const kind of ['roadmap','improvement'])refused({...target,kind},{...evidence,kind});
});

test('native establish admits archived completion only on the owning branch',async()=>{
 const run=args=>execFileSync('git',args,{cwd:fixture,encoding:'utf8'}).trim();
 const branch=run(['branch','--show-current']);
 const archived='openspec/changes/archive/2026-01-01-resume-canary';
 const value={workingMode:'governed',frame:{target:{kind:'change',identity:'resume-canary'},authority:{authorizedEntry:'osgk-change-complete',provenance:['Synthetic fixture owner direction; not authentic approval.']}}};
 try {
  run(['checkout','-b','change/resume-canary']);
  await mkdir(join(fixture,archived),{recursive:true});
  await writeFile(join(fixture,archived,'.openspec.yaml'),'schema: spec-driven\n');
  const admitted=await harness().call('establish',value);
  assert.ifError(admitted.error);
  assert.equal(admitted.record.result.placement.status,'matched');
  run(['checkout',branch]);
  const refused=await harness().call('establish',value);
  assert.ok(refused.error);
  assert.match(refused.error.message,/archived-target-requires-owning-route/);
 } finally {
  run(['checkout',branch]);
  await rm(join(fixture,archived),{recursive:true,force:true});
  run(['branch','-D','change/resume-canary']);
 }
});

for (const stop of ['archive divergence', 'post-archive whitespace', 'validation failure', 'archive warning', 'integration above C']) {
 test(`archived completion entry admits recovery shape: ${stop}`,()=>{
  // Governance deliberately does not inspect stop records or ancestry; receiving
  // Completion owns those checks, including the above-C recovery shape.
  const target={kind:'change',identity:'resume-canary'};
  const evidence={...target,localOnly:true,existing:false,archived:true,active:[],archives:[{observedBranch:'change/resume-canary'}]};
  assert.deepEqual(qualifySelectedTarget(target,evidence,'osgk-change-complete'),{existing:true,requiredBranch:'change/resume-canary'});
 });
}

test('yaml and template readers give the same result for CR LF input',async()=>{
 const yaml=await readFile(join(root,'.openspec-kit/config/agent-actions/facts.yaml'),'utf8');
 assert.deepEqual(parseReadableYaml(crlf(yaml)),parseReadableYaml(yaml));
 const rules=await readFile(join(root,'.openspec-kit/templates/agents-block.md'),'utf8');
 assert.equal(instructionSection(crlf(rules),'frame-decision-rules',true),instructionSection(rules,'frame-decision-rules',true));
 assert.ok(instructionPresent(crlf(rules),rules));
});

test('route resolution gives the same result for a CR LF checkout',async()=>{
 const crlfRoot=await mkdtemp(join(tmpdir(),'cgf-crlf-route-'));
 try{
  for(const path of ['.openspec-kit/templates/agents-block.md','.agents/skills/osgk-change-execute/SKILL.md']){
   await mkdir(dirname(join(crlfRoot,path)),{recursive:true});
   await writeFile(join(crlfRoot,path),crlf(await readFile(join(root,path),'utf8')));
  }
  assert.deepEqual(await resolveRoute(crlfRoot,'osgk-change-execute'),await resolveRoute(root,'osgk-change-execute'));
 }finally{await rm(crlfRoot,{recursive:true,force:true});}
});

test('Git-derived facts and targets give the same result when Git output ends lines with CR LF',async()=>{
 const shim=await mkdtemp(join(tmpdir(),'cgf-crlf-git-'));
 const realGit=execFileSync('which',['git'],{encoding:'utf8'}).trim();
 const previousPath=process.env.PATH;
 const observe=async()=>{
  const facts=await collectSelectedFacts({root:fixture,ids:['git.branch','git.head','git.changes','repository.identity']});
  return {facts:facts.map(({definition,value})=>({definition,value})),catalog:await targetCatalog(fixture)};
 };
 try{
  const expected=await observe();
  // The shim keeps Git's exit status so failing queries still fail.
  // NUL-separated (-z) output is not line text and keeps its form.
  await writeFile(join(shim,'git'),`#!/bin/sh\nfor a in "$@"; do [ "$a" = -z ] && exec '${realGit}' "$@"; done\nout=$('${realGit}' "$@"; s=$?; printf x; exit $s)\nstatus=$?\nprintf '%s' "\${out%x}" | sed 's/$/\r/'\nexit $status\n`,{mode:0o755});
  process.env.PATH=shim+':'+previousPath;
  assert.deepEqual(await observe(),expected);
 }finally{process.env.PATH=previousPath;await rm(shim,{recursive:true,force:true});}
});

test('AE-5 archived own-branch admission covers exactly complete, execute and review',()=>{
 const target={kind:'change',identity:'resume-canary'};
 const evidence={...target,localOnly:true,existing:false,archived:true,active:[],archives:[{observedBranch:'change/resume-canary'}]};
 const catalog={schema:'osgk-target-catalog/v1',candidates:[]};
 for(const entry of ['osgk-change-complete','osgk-change-execute','osgk-change-review']){
  const qualification=qualifySelectedTarget(target,evidence,entry);
  assert.deepEqual(qualification,{existing:true,requiredBranch:'change/resume-canary'},entry);
  assert.equal(classifyPlacement(target,catalog,'change/resume-canary',qualification).status,'matched',entry);
  assert.equal(classifyPlacement(target,catalog,'main',qualification).status,'mismatch',entry);
 }
 const refused=(entry,{t=target,e=evidence}={})=>assert.throws(()=>qualifySelectedTarget(t,e,entry),{code:'archived-target-requires-owning-route'},`${entry}`);
 for(const entry of ['osgk-change-initiate','osgk-plan-review','osgk-change-update',null])refused(entry);
 for(const observedBranch of ['main','change/other',undefined]){
  for(const entry of ['osgk-change-complete','osgk-change-execute','osgk-change-review'])refused(entry,{e:{...evidence,archives:[{observedBranch}]}});
 }
 refused('osgk-change-execute',{e:{...evidence,existing:true,active:[{observedBranch:'change/resume-canary'}]}});
 refused('osgk-change-review',{e:{...evidence,existing:true,active:[]}});
 refused('osgk-change-execute',{e:{...evidence,archives:[...evidence.archives,{observedBranch:'main'}]}});
 refused('osgk-change-review',{e:{...evidence,archives:[]}});
 for(const kind of ['roadmap','improvement']){
  for(const entry of ['osgk-change-complete','osgk-change-execute','osgk-change-review'])refused(entry,{t:{...target,kind},e:{...evidence,kind}});
 }
});
