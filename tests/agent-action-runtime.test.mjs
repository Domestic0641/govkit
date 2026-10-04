import { classifyResult, familyCatalog, renderFamilyAction } from '../.openspec-kit/lib/agent-action-runtime/governance-family.mjs';
import assert from 'node:assert/strict';
import { mkdtempSync, cpSync, mkdirSync, writeFileSync, symlinkSync } from 'node:fs';
import { readFile, rm, writeFile, chmod, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomUUID, createHash } from 'node:crypto';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import test, { after } from 'node:test';
import { validateFrame, validateWorkingState, validateWorkingStateInput, validateWorkingRecord } from '../.openspec-kit/lib/agent-action-runtime/contracts.mjs';
import { dispatchAction, finiteRegistry } from '../.openspec-kit/lib/agent-action-runtime/interfaces.mjs';
import { renderControlReturnFooter, renderConfirmationHeader } from '../.openspec-kit/lib/agent-action-runtime/render.mjs';
import { resolveRoute } from '../.openspec-kit/lib/agent-action-runtime/routes.mjs';
import { renderAgentCliResult } from '../.openspec-kit/lib/agent-action-runtime/interfaces.mjs';
import { loadAction } from '../.openspec-kit/lib/agent-action-runtime/action.mjs';
import { sessionPath } from '../.openspec-kit/lib/agent-action-runtime/session.mjs';
import { observationPath, readWorkingSession } from '../.openspec-kit/lib/agent-action-runtime/working-session.mjs';
import { parseReadableYaml, renderReadableYaml } from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';
import { classifyPlacement, qualifyTarget, targetCatalog, selectedTargetEvidence, selectedTargetEvidenceFromCatalog } from '../.openspec-kit/lib/agent-action-runtime/targets.mjs';

const source=resolve('.'), fixture=mkdtempSync(join(tmpdir(),'osgk-cws-')), runtime=mkdtempSync(join(tmpdir(),'osgk-cws-private-'));
cpSync(join(source,'.openspec-kit'),join(fixture,'.openspec-kit'),{recursive:true});
cpSync(join(source,'.agents'),join(fixture,'.agents'),{recursive:true});
for(const identity of ['confirm-governed-frame','target-a','target-b']) {
  mkdirSync(join(fixture,'openspec/changes',identity),{recursive:true});
  writeFileSync(join(fixture,'openspec/changes',identity,'.openspec.yaml'),'schema: spec-driven\n');
}
mkdirSync(join(fixture,'roadmaps/cli-agent-actions'),{recursive:true}); writeFileSync(join(fixture,'roadmaps/cli-agent-actions/roadmap.md'),'# Roadmap\n');
mkdirSync(join(fixture,'improvements/features/scope'),{recursive:true}); writeFileSync(join(fixture,'improvements/features/scope/improvement.md'),'# Improvement\n');
execFileSync('git',['init','-b','change/confirm-governed-frame'],{cwd:fixture});
execFileSync('git',['config','user.name','Test'],{cwd:fixture}); execFileSync('git',['config','user.email','test@example.com'],{cwd:fixture});
mkdirSync(join(fixture,'openspec/changes/archive/2026-09-01-retired'),{recursive:true});writeFileSync(join(fixture,'openspec/changes/archive/2026-09-01-retired/.openspec.yaml'),'schema: spec-driven\n');
mkdirSync(join(fixture,'roadmaps/target-a'),{recursive:true});writeFileSync(join(fixture,'roadmaps/target-a/roadmap.md'),'# Same name\n');
execFileSync('git',['add','.'],{cwd:fixture}); execFileSync('git',['commit','-m','Fixture'],{cwd:fixture});
execFileSync('git',['checkout','-b','change/branch-only'],{cwd:fixture});mkdirSync(join(fixture,'openspec/changes/branch-only'),{recursive:true});writeFileSync(join(fixture,'openspec/changes/branch-only/.openspec.yaml'),'schema: spec-driven\n');execFileSync('git',['add','.'],{cwd:fixture});execFileSync('git',['commit','-m','Branch-only marker'],{cwd:fixture});execFileSync('git',['checkout','change/confirm-governed-frame'],{cwd:fixture});
after(async()=>{await Promise.all([rm(fixture,{recursive:true,force:true}),rm(runtime,{recursive:true,force:true})]);});
const frame=(authorizedEntry='osgk-change-review',target='confirm-governed-frame')=>({schema:'osgk-governed-frame/v5',target:{kind:'change',identity:target},authority:{authorizedEntry,provenance:['Owner.']}});
const input=(mode='governed',next=frame())=>mode==='governed'?{workingMode:mode,frame:{target:next.target,authority:next.authority}}:{workingMode:mode};
function parseResult(output){try{return JSON.parse(output);}catch{throw new Error(output);}}
function client(){const id=randomUUID(); const env={...process.env,CODEX_THREAD_ID:id,PASEO_AGENT_ID:id,XDG_RUNTIME_DIR:runtime};const binding={user:String(process.getuid()),repository:fixture,worktree:fixture,codexThread:id,paseoAgent:id};return {env,binding,render(args=[],value){const r=spawnSync(process.execPath,[join(fixture,'.openspec-kit/bin/osgk.mjs'),'governance.confirm-frame',...args],{cwd:fixture,env,input:value===undefined?undefined:JSON.stringify(value),encoding:'utf8'});assert.equal(r.status,0,r.stderr);return r.stdout;},call(args=[],value){const started=performance.now();const r=spawnSync(process.execPath,[join(fixture,'.openspec-kit/bin/osgk.mjs'),'governance.confirm-frame',...args,'--json'],{cwd:fixture,env,input:typeof value==='string'?value:value===undefined?undefined:JSON.stringify(value),encoding:'utf8'});return {status:r.status,value:parseResult(r.stdout||r.stderr),output:r.stdout||r.stderr,elapsedMs:performance.now()-started};}};}
const record=api=>readWorkingSession(api.binding,api.env);
const note=api=>readFile(observationPath(api.binding,api.env),'utf8');
function establish(api,mode='governed',next=frame()){const a=api.call();assert.equal(a.status,0,a.output);const r=api.call(['establish','--state','-'],input(mode,next));assert.equal(r.status,0,r.output);return r;}

test('current state union rejects scope, frame leakage, old contracts and mechanical tokens',()=>{
  for(const mode of ['governed','operate','direct','read-only']){const state=validateWorkingStateInput(input(mode));assert.equal(state.schema,'osgk-working-state/v1');assert.equal(state.workingMode,mode);assert.deepEqual(validateWorkingState(state),state);}
  for(const bad of [{workingMode:'unknown'},{workingMode:'direct',scope:'approved'},{workingMode:'operate',frame:frame()},{...input(),generation:0},{...input(),schema:'osgk-working-state/v1'},input('governed',{...frame(),authority:{grant:'old'}})])assert.throws(()=>validateWorkingStateInput(bad));
  assert.deepEqual(validateWorkingStateInput(input('governed',frame(null))).frame,frame(null));
});

test('confirmation writes only declared note; inheritance leaves accepted record and project bytes unchanged',async t=>{
  const api=client();const first=api.call();assert.equal(first.status,0,first.output);assert.equal(first.value.procedure,'A');assert.equal(await record(api),null);assert.ok(await note(api));
  establish(api);const path=sessionPath(api.binding,api.env);const before=await readFile(path);const metadata=await stat(path);const inherited=api.call();assert.equal(inherited.value.procedure,'B');assert.deepEqual(await readFile(path),before);assert.equal((await stat(path)).mtimeMs,metadata.mtimeMs);assert.equal(execFileSync('git',['status','--porcelain=v1'],{cwd:fixture,encoding:'utf8'}),'');
  assert.ok(inherited.value.effects);t.diagnostic(JSON.stringify({cliCalls:5,renderedBytes:Buffer.byteLength(api.render()),elapsedMs:inherited.elapsedMs}));
});

test('reset clears semantic state, returns A and fresh note; replacement requires establishment context',async()=>{
  const api=client();establish(api);const before=await record(api);assert.equal(api.call(['establish','--state','-'],input('operate')).value.code,'establish-observation-required');const cleared=api.call(['reset']);assert.equal(cleared.status,0,cleared.output);assert.equal(cleared.value.procedure,'A');const empty=await record(api);assert.equal(empty.state,null);assert.ok(empty.generation>before.generation);validateWorkingRecord(empty);
  const after=api.call(['establish','--state','-'],input('direct'));assert.equal(after.status,0,after.output);assert.equal((await record(api)).state.workingMode,'direct');assert.equal(JSON.parse(await note(api)).generation,(await record(api)).generation);
  // Freshness mechanics permit a sequential transition; they do not exempt workflow answers from confirmation.
  assert.equal(api.call(['reset']).status,0);assert.equal(api.call(['establish','--state','-'],input('governed',frame(null))).status,0);assert.equal((await record(api)).state.frame.authority.authorizedEntry,null);
  const rendered=api.render(['reset']);assert.equal((await record(api)).state,null);assert.equal(JSON.parse(await note(api)).procedure,'A');assert.ok(rendered.includes((await readFile(join(fixture,'.openspec-kit/config/agent-actions/procedures/governance-establish-state.md'),'utf8')).split('## Common\n')[1].trim()));
});

test('generation conflicts cover stale reset, stale establishment and absent-present-absent',async()=>{
  const api=client();api.call();const emptyNote=await note(api);assert.equal(api.call(['establish','--state','-'],input('operate')).status,0);await writeFile(observationPath(api.binding,api.env),emptyNote);assert.notEqual(api.call(['reset']).status,0);api.call();assert.equal(api.call(['reset']).status,0);await writeFile(observationPath(api.binding,api.env),emptyNote);assert.notEqual(api.call(['establish','--state','-'],input('direct')).status,0);assert.equal((await record(api)).state,null);
});

test('two establishments from one empty observation admit at most one complete state',async()=>{
  const api=client();api.call();const invoke=value=>new Promise(resolveResult=>{const child=spawn(process.execPath,[join(fixture,'.openspec-kit/bin/osgk.mjs'),'governance.confirm-frame','establish','--state','-','--json'],{cwd:fixture,env:api.env});let out='',err='';child.stdout.on('data',chunk=>out+=chunk);child.stderr.on('data',chunk=>err+=chunk);child.on('close',status=>resolveResult({status,value:JSON.parse(out||err)}));child.stdin.end(JSON.stringify(value));});
  const results=await Promise.all([invoke(input('operate')),invoke(input('direct'))]);assert.deepEqual(results.map(r=>r.status).sort(),[0,1]);const saved=await record(api);assert.equal(saved.generation,1);assert.ok(['operate','direct'].includes(saved.state.workingMode));validateWorkingRecord(saved);
});

test('malformed, missing, unsafe and wrong-bound notes refuse mutation; distinct sessions stay isolated',async()=>{
  const api=client();api.call();const path=observationPath(api.binding,api.env),original=await note(api);for(const bytes of ['{bad',JSON.stringify({...JSON.parse(original),binding:{...api.binding,codexThread:'other'}})]){await writeFile(path,bytes);assert.notEqual(api.call(['establish','--state','-'],input('direct')).status,0);assert.equal(await record(api),null);}
  await writeFile(path,original);await chmod(path,0o644);assert.notEqual(api.call(['establish','--state','-'],input('direct')).status,0);await chmod(path,0o600);await rm(path);assert.notEqual(api.call(['establish','--state','-'],input('direct')).status,0);
  const other=client();establish(other,'read-only');assert.equal(await record(api),null);assert.equal((await record(other)).state.workingMode,'read-only');
});

test('wrong-bound, malformed and unsafe current records stop without rewriting record or note',async()=>{
  const api=client();establish(api,'direct');const path=sessionPath(api.binding,api.env),original=await readFile(path,'utf8'),priorNote=await note(api);
  for(const bytes of [JSON.stringify({...JSON.parse(original),binding:{...api.binding,paseoAgent:'foreign'}}),JSON.stringify({...JSON.parse(original),core:{...JSON.parse(original).core,worktree:'/foreign'}}),'{bad']){await writeFile(path,bytes);assert.notEqual(api.call().status,0);assert.equal(await readFile(path,'utf8'),bytes);assert.equal(await note(api),priorNote);}
  await writeFile(path,original);await chmod(path,0o644);assert.notEqual(api.call().status,0);assert.equal(await readFile(path,'utf8'),original);assert.equal(await note(api),priorNote);await chmod(path,0o600);
});

test('old private record and note remain untouched; fresh synthetic fixture session establishes normally',async()=>{
  const api=client();establish(api);const path=sessionPath(api.binding,api.env),old=JSON.stringify({...await record(api),schema:'osgk-governed-frame-record/v6'});await writeFile(path,old);const noteBefore=await note(api);for(const args of [[],['reset'],['establish','--state','-']]){const result=api.call(args,input('direct'));assert.notEqual(result.status,0);assert.equal(result.value.code,'unsupported-private-schema');assert.equal(await readFile(path,'utf8'),old);assert.equal(await note(api),noteBefore);}
  // Fixture identities are synthetic test clients; production recovery requires an owner-started genuine harness session.
  const fresh=client();establish(fresh,'operate');assert.equal((await record(fresh)).state.workingMode,'operate');assert.equal(await readFile(path,'utf8'),old);
});

test('malformed input does not consume observation; lost output recovers actual persisted state',async()=>{
  const api=client();api.call();const before=await note(api);assert.notEqual(api.call(['establish','--state','-'],'{bad').status,0);assert.equal(await note(api),before);assert.equal(api.call(['establish','--state','-'],input('read-only')).status,0);assert.equal(api.call().value.state.workingMode,'read-only');assert.notEqual(api.call(['establish','--state','-'],input('direct')).status,0);
});

test('post-persistence note refresh failure reports actual state and ordinary confirmation recovers',async()=>{
  const api=client();api.call();const path=join(fixture,'.openspec-kit/lib/agent-action-runtime/working-confirm.mjs'),original=await readFile(path,'utf8');
  // Fault only this disposable copy at the real post-persist write boundary.
  assert.ok(original.includes('await io.writeNote('));
  try{await writeFile(path,original.replace('await io.writeNote(',"if(status==='established') throw Object.assign(new Error('fixture-note-write-failure'),{code:'fixture-note-write-failure'}); await io.writeNote("));api.call();const r=api.call(['establish','--state','-'],input('operate'));assert.notEqual(r.status,0);assert.equal(r.value.code,'working-state-persisted-context-unavailable');assert.match(r.value.fix,/Known outcome: established/u);assert.ok(r.value.fix.endsWith(await renderFamilyAction(fixture,(await loadAction(fixture)).action,'failure-established')));assert.equal((await record(api)).state.workingMode,'operate');assert.equal(JSON.parse(await note(api)).generation,0);}finally{await writeFile(path,original);}
  const fresh=api.call();assert.equal(fresh.status,0,fresh.output);assert.equal(fresh.value.state.workingMode,'operate');assert.equal(JSON.parse(await note(api)).generation,(await record(api)).generation);assert.equal(api.call(['reset']).status,0);
});

test('reset output failure preserves cleared state and normal confirmation does not restore the prior frame',async()=>{
  const api=client();const path=join(fixture,'.openspec-kit/lib/agent-action-runtime/working-confirm.mjs'),original=await readFile(path,'utf8');const boundary='async function render(root, result, facts, selected, presentations) {';assert.ok(original.includes(boundary));
  try{await writeFile(path,original.replace(boundary,`${boundary}\n  if(result.status==='cleared') throw new Error('fixture-reset-render-failure');`));establish(api);const r=api.call(['reset']);assert.notEqual(r.status,0);assert.equal(r.value.code,'working-state-persisted-context-unavailable');assert.match(r.value.fix,/Known outcome: cleared/u);assert.ok(r.value.fix.endsWith(await renderFamilyAction(fixture,(await loadAction(fixture)).action,'failure-cleared')));assert.equal((await record(api)).state,null);}finally{await writeFile(path,original);}
  const before=await record(api),fresh=api.call();assert.equal(fresh.status,0,fresh.output);assert.equal(fresh.value.procedure,'A');assert.equal(fresh.value.state,null);assert.equal((await record(api)).generation,before.generation);
});

test('snapshots project only live governed frame and never revive cleared history',async()=>{
  const api=client();assert.notEqual(api.call(['snapshot']).status,0);for(const mode of ['operate','direct','read-only']){establish(api,mode);assert.notEqual(api.call(['snapshot']).status,0);assert.equal(api.call(['reset']).status,0);}
  assert.equal(api.call(['establish','--state','-'],input()).status,0);const snapshot=api.call(['snapshot']);assert.equal(snapshot.status,0,snapshot.output);const bytes=await readFile(snapshot.value.path);assert.equal(createHash('sha256').update(bytes).digest('hex'),snapshot.value.sha256);assert.deepEqual(parseReadableYaml(bytes.toString()),{schema:'osgk-governed-frame-snapshot/v3',frame:frame()});assert.equal(api.call(['reset']).status,0);assert.notEqual(api.call(['snapshot']).status,0);assert.deepEqual(await readFile(snapshot.value.path),bytes);await rm(join(fixture,'.osgk'),{recursive:true,force:true});
});

test('actual A–E profiles deliver declared sections and compact healthy exclusions',async()=>{
  const {action:definition}=await loadAction(fixture);
  for(const [letter,mode] of [['A',null],['B','governed'],['C','operate'],['D','direct'],['E','read-only']]){
    const api=client();if(mode)establish(api,mode);
    const result=api.call();assert.equal(result.status,0,result.output);assert.equal(result.value.procedure,letter);
    const output=api.render();const route=classifyResult(result.value);
    assert.ok(output.includes(await renderFamilyAction(fixture,definition,route)));
    const reminder="At any step, ask if the user's intent or permission is unclear.";
    if(letter==='A'){assert.equal(output.split(reminder).length,2);assert.ok(output.indexOf('Use this procedure when starting work')<output.indexOf(reminder));assert.ok(output.indexOf(reminder)<output.indexOf('1. Read the user'));}
    else assert.ok(!output.includes(reminder));
    assert.deepEqual(JSON.parse(await note(api)).facts.map(fact=>fact.definition),definition.procedures[letter].facts);
    assert.doesNotMatch(output,/\{\{[^}]+\}\}|After confirmation|Continuation reminder/u);
    if(mode)assert.doesNotMatch(output,/## Facts|target\.catalog|### Working-mode transition approval|## Continue or stop/u);
    else assert.match(output,/\| kind \| identity \| status \| path \| source/u);
  }
});

test('catalog exposes branch-only, archived and same-name different-kind evidence; partial sources cannot prove newness',async()=>{
  const catalog=await targetCatalog(fixture);const branch=catalog.candidates.find(row=>row.identity==='branch-only');assert.equal(branch.status,'branch-only');assert.equal(branch.kind,'change');assert.equal(qualifyTarget({kind:'change',identity:'branch-only'},catalog,'osgk-change-execute').existing,true);assert.throws(()=>qualifyTarget({kind:'change',identity:'retired'},catalog,null),/archived-target/u);assert.deepEqual(catalog.candidates.filter(row=>row.identity==='target-a').map(row=>row.kind).sort(),['change','roadmap']);
  for(const target of [{kind:'change',identity:'branch-only'},{kind:'change',identity:'retired'},{kind:'change',identity:'target-a'},{kind:'roadmap',identity:'target-a'},{kind:'improvement',identity:'not-created'}])assert.deepEqual(await selectedTargetEvidence(fixture,target),selectedTargetEvidenceFromCatalog(target,catalog));
  const directory=join(fixture,'roadmaps/unsafe-marker');mkdirSync(directory);symlinkSync(join(fixture,'roadmaps/target-a/roadmap.md'),join(directory,'roadmap.md'));
  try{const partial=await targetCatalog(fixture);assert.equal(partial.coverage.complete,false);assert.ok(partial.coverage.sources.some(row=>row.status==='partial'));assert.throws(()=>qualifyTarget({kind:'roadmap',identity:'new-roadmap'},partial,null),/coverage-incomplete/u);await assert.rejects(selectedTargetEvidence(fixture,{kind:'roadmap',identity:'unsafe-marker'}),/unsafe-target-source/u);}finally{await rm(directory,{recursive:true,force:true});}
});

test('selected-target drift refuses establishment but unrelated artifacts do not invalidate observation',async()=>{
  const api=client();api.call();const path=join(fixture,'openspec/changes/appeared');mkdirSync(path);await writeFile(join(path,'.openspec.yaml'),'schema: spec-driven\n');
  try{const drift=api.call(['establish','--state','-'],input('governed',frame('osgk-change-initiate','appeared')));assert.notEqual(drift.status,0);assert.equal(drift.value.code,'selected-target-source-changed');assert.equal(await record(api),null);}finally{await rm(path,{recursive:true,force:true});}
  api.call();const unrelated=join(fixture,'openspec/changes/target-b/design.md');await writeFile(unrelated,'# Unrelated plan\n');try{assert.equal(api.call(['establish','--state','-'],input()).status,0);}finally{await rm(unrelated);}
});

test('a finite second action remains declarative and cannot dispatch unknown operations or effects',async()=>{
  const id='fixture.inspect';const contract={id,inputSchema:'fixture-input/v1',resultSchema:'fixture-result/v1',failureRoute:'fixture-stop',permittedEffects:['session-read'],requireBaseSelection:false,schemaPaths:[],definitionKeys:['schema','id','purpose','inputSchema','resultSchema','consumer','facts','mechanicalFacts','permittedEffects','failureRoute','operations','failureFixes'],listDefinitionKeys:['facts','mechanicalFacts','permittedEffects'],buildSubmission:()=>({interface:'fixture'}),validateInput:value=>value,validateResult:value=>value,render:{confirmation:value=>JSON.stringify(value)}};
  const path=join(fixture,`.openspec-kit/config/agent-actions/${id}.yaml`);const definition=`schema: osgk-agent-action/v1\nid: ${id}\npurpose: Test finite shared action boundary.\ninputSchema: fixture-input/v1\nresultSchema: fixture-result/v1\nconsumer: fixture\nfacts: []\nmechanicalFacts: []\npermittedEffects: ["session-read"]\nfailureRoute: fixture-stop\noperations:\n  retrieve: {"options":[],"effects":["session-read"],"facts":[]}\nfailureFixes: {}\n`;
  await writeFile(path,definition);const registry=finiteRegistry([contract],'action');let called=0;const handlers=new Map([[id,async args=>{called++;return {operation:args[0]};}]]);
  try{assert.equal((await loadAction(fixture,id,{actionRegistry:registry})).action.id,id);assert.deepEqual(await dispatchAction([id],registry,handlers,fixture),{operation:'retrieve'});await assert.rejects(dispatchAction([id,'execute'],registry,handlers,fixture),/unsupported-agent-action-operation/u);await assert.rejects(dispatchAction(['fixture.unknown'],registry,handlers,fixture),/unknown-agent-action/u);assert.equal(called,1);await writeFile(path,definition.replace('permittedEffects: ["session-read"]','permittedEffects: ["project-write"]'));await assert.rejects(loadAction(fixture,id,{actionRegistry:registry}),/unsupported-action-effect/u);}finally{await rm(path);}
});

test('public acquisition and continuity never call lifecycle-readiness suppliers',async()=>{
  const path=join(fixture,'.openspec-kit/lib/governance-qualification/suppliers.mjs'),original=await readFile(path,'utf8');assert.ok(original.includes('const selected = new Set(operations);'));
  try{await writeFile(path,original.replace('const selected = new Set(operations);',"throw new Error('unexpected-lifecycle-supplier-call'); const selected = new Set(operations);"));const api=client();establish(api);assert.equal(api.call().status,0);assert.equal(api.call(['reset']).status,0);assert.equal(api.call(['establish','--state','-'],input('direct')).status,0);}finally{await writeFile(path,original);}
});

test('changed source procedure invalidates prior observation before establishment and reset',async()=>{
  const api=client();api.call();const path=join(fixture,'.openspec-kit/config/agent-actions/procedures/governance-establish-state.md'),original=await readFile(path,'utf8');
  try{await writeFile(path,`${original}\nChanged source context.\n`);const refused=api.call(['establish','--state','-'],input('direct'));assert.notEqual(refused.status,0);assert.equal(refused.value.code,'working-source-context-changed');assert.equal(await record(api),null);api.call();assert.equal(api.call(['establish','--state','-'],input('direct')).status,0);}finally{await writeFile(path,original);}
  api.call();const direct=join(fixture,'.openspec-kit/config/agent-actions/procedures/governance-confirm-direct.md'),before=await readFile(direct,'utf8');try{await writeFile(direct,`${before}\nChanged source context.\n`);const refused=api.call(['reset']);assert.notEqual(refused.status,0);assert.equal(refused.value.code,'working-source-context-changed');assert.equal((await record(api)).state.workingMode,'direct');api.call();assert.equal(api.call(['reset']).status,0);}finally{await writeFile(direct,before);}
});



test('obsolete qualification commands are refused without changing current state',async()=>{
  const api=client();establish(api,'read-only');const before=await record(api),priorNote=await note(api);for(const args of [['requalify'],['submit','--judgment','-'],['amend-authority','--if-generation','1','--amendment','-']])assert.notEqual(api.call(args,{}).status,0);assert.deepEqual(await record(api),before);assert.equal(await note(api),priorNote);
});

test('default placement requires actual symbolic remote-default evidence, even for a familiar primary branch name',async()=>{
  const directory=mkdtempSync(join(tmpdir(),'osgk-cws-default-'));try{execFileSync('git',['init','-b','main'],{cwd:directory});execFileSync('git',['-c','user.name=Test','-c','user.email=test@example.com','commit','--allow-empty','-m','Fixture'],{cwd:directory});assert.equal((await targetCatalog(directory)).defaultBranch,null);const head=execFileSync('git',['rev-parse','HEAD'],{cwd:directory,encoding:'utf8'}).trim();execFileSync('git',['update-ref','refs/remotes/origin/release-line',head],{cwd:directory});execFileSync('git',['symbolic-ref','refs/remotes/origin/HEAD','refs/remotes/origin/release-line'],{cwd:directory});assert.equal((await targetCatalog(directory)).defaultBranch,'release-line');}finally{await rm(directory,{recursive:true,force:true});}
});

test('invalid action declarations fail before public CLI state or note writes',async()=>{
  const api=client();establish(api,'direct');const before=await record(api),priorNote=await note(api);const path=join(fixture,'.openspec-kit/config/agent-actions/governance.confirm-frame.yaml'),original=await readFile(path,'utf8'),definition=parseReadableYaml(original);
  const unsafeProcedures={...definition.procedures,A:{...definition.procedures.A,path:'../../outside.md'}};
  const variants=[renderReadableYaml({...definition,permittedEffects:['project-write']}),renderReadableYaml({...definition,procedures:unsafeProcedures}),`${original}\nunknownDeclaration: true\n`];
  try{for(const text of variants){assert.notEqual(text,original);await writeFile(path,text);for(const args of [[],['reset'],['establish','--state','-']])assert.notEqual(api.call(args,input('operate')).status,0);assert.deepEqual(await record(api),before);assert.equal(await note(api),priorNote);const fresh=client();assert.notEqual(fresh.call().status,0);assert.equal(await record(fresh),null);await assert.rejects(note(fresh),{code:'ENOENT'});}}finally{await writeFile(path,original);}
});



test('placement classification exposes branch mismatch and preserves deferred topology', () => {
  const catalog = { schema: 'osgk-target-catalog/v1', candidates: [{ kind: 'roadmap', identity: 'cli-agent-actions', existing: true }, { kind: 'change', identity: 'confirm-governed-frame', existing: true }], defaultBranch: 'main' };
  const roadmap = { kind: 'roadmap', identity: 'cli-agent-actions' };
  assert.deepEqual(classifyPlacement(roadmap, catalog, 'change/confirm-governed-frame', qualifyTarget(roadmap, catalog, 'osgk-roadmap-develop')), { status: 'mismatch', currentBranch: 'change/confirm-governed-frame', requiredBranch: 'main' });
  const change = { kind: 'change', identity: 'confirm-governed-frame' };
  assert.equal(classifyPlacement(change, catalog, 'change/confirm-governed-frame').status, 'matched');
  assert.equal(classifyPlacement({ kind: 'change', identity: 'new-change' }, catalog, 'main').status, 'change-initiate-creation');
  assert.equal(classifyPlacement({ kind: 'improvement', identity: 'scope' }, catalog, 'main').status, 'deferred-improvement-topology');
});

test('owner-entry compatibility is exact for every target state', () => {
  const catalog = { schema: 'osgk-target-catalog/v1', candidates: [
    { kind: 'roadmap', identity: 'existing-roadmap', existing: true },
    { kind: 'improvement', identity: 'existing-improvement', existing: true },
    { kind: 'change', identity: 'existing-change', existing: true },
  ], defaultBranch: 'main' };
  const entries = ['osgk-roadmap-develop', 'osgk-improvement-capture', 'osgk-change-initiate', 'osgk-plan-review', 'osgk-change-execute', 'osgk-change-review', 'osgk-change-complete', 'osgk-change-update', 'direct-work', 'osgk-manage-documentation'];
  const cases = [
    ['roadmap', 'existing-roadmap', ['osgk-roadmap-develop']],
    ['roadmap', 'new-roadmap', ['osgk-roadmap-develop']],
    ['improvement', 'existing-improvement', ['osgk-improvement-capture']],
    ['improvement', 'new-improvement', ['osgk-improvement-capture']],
    ['change', 'existing-change', ['osgk-change-initiate', 'osgk-plan-review', 'osgk-change-execute', 'osgk-change-review', 'osgk-change-complete']],
    ['change', 'new-change', ['osgk-change-initiate']],
  ];
  for (const [kind, identity, permitted] of cases) {
    const target = { kind, identity };
    assert.doesNotThrow(() => qualifyTarget(target, catalog, null));
    for (const entry of entries) {
      if (permitted.includes(entry)) assert.doesNotThrow(() => qualifyTarget(target, catalog, entry), `${kind}:${identity}:${entry}`);
      else assert.throws(() => qualifyTarget(target, catalog, entry), /target-entry-incompatible/u, `${kind}:${identity}:${entry}`);
    }
  }
  assert.throws(() => validateFrame({ ...frame(), target: { kind: 'direct-work', identity: 'README' } }), /frame-invalid/u);
});


test('every canonical entry resolves metadata and establishes one initial handoff with JSON/agent parity',async()=>{
  const governance=await readFile(join(fixture,'.openspec-kit/standards/governed-routing.md'),'utf8');
  const table=governance.split('##### Entry routes\n')[1].split(/^#{1,5} /mu)[0];
  const rows=table.split('\n').filter(line=>line.includes('| [`osgk-'));
  assert.equal(rows.length,7);
  for(const row of rows){
    const [purpose,target,cell]=row.split('|').slice(1,-1).map(value=>value.trim());
    const [,id,locator]=cell.match(/^\[`([^`]+)`\]\(([^)]+)\)$/u);
    assert.ok(target);
    const route=await resolveRoute(fixture,id);
    assert.equal(route.route,id);assert.equal(route.path,locator.slice(6));assert.equal(route.purpose,purpose.trim());assert.ok(route.displayName);
    const kind=id==='osgk-roadmap-develop'?'roadmap':id==='osgk-improvement-capture'?'improvement':'change';
    const identity=kind==='roadmap'?'cli-agent-actions':kind==='improvement'?'scope':'confirm-governed-frame';
    const next={schema:'osgk-governed-frame/v5',target:{kind,identity},authority:{authorizedEntry:id,provenance:['Owner.']}};
    const api=client();const result=establish(api,'governed',next);
    assert.equal(result.value.state.frame.authority.authorizedEntry,id);
    assert.ok(result.value.renderedAgent.includes(`Selected entry skill: ${route.path}`));
    assert.ok(result.value.renderedAgent.includes(`Authorized entry: ${id}`));
    assert.equal(renderAgentCliResult(result.value),result.value.renderedAgent);
    const markdown=client();assert.equal(markdown.call().status,0);
    assert.equal(markdown.render(['establish','--state','-'],input('governed',next)),result.value.renderedAgent);
    const saved=await record(api);assert.deepEqual(saved.state.frame,next);assert.ok(!('route' in saved)&&!('handoff' in saved));
    const before=await readFile(sessionPath(api.binding,api.env));const continued=api.call();
    assert.equal(continued.value.renderedAgent,undefined);assert.deepEqual(await readFile(sessionPath(api.binding,api.env)),before);
    // Read-only continuation keeps the originating entry; no current-phase routing field is added.
    assert.deepEqual(continued.value.state.frame,next);
  }
});

test('null entry emits no lifecycle handoff and non-governed establishment has no route',async()=>{
  const api=client();const result=establish(api,'governed',frame(null));
  assert.ok(result.value.renderedAgent.includes('Authorized entry: none'));
  assert.ok(result.value.renderedAgent.includes('No workflow entry is authorized'));
  assert.doesNotMatch(result.value.renderedAgent,/\.agents\/skills\//u);
  assert.equal(renderAgentCliResult(result.value),result.value.renderedAgent);
  api.call();assert.equal(api.call(['reset']).status,0);
  const direct=api.call(['establish','--state','-'],input('direct'));assert.equal(direct.status,0,direct.output);
  assert.doesNotMatch(direct.value.renderedAgent,/Initial next action/u);
});

test('route resolution refuses unsupported routes, unsafe skill sources and inconsistent canonical locators',async()=>{
  await assert.rejects(resolveRoute(fixture,'osgk-not-a-route'),{code:'route-unsupported'});
  const id='osgk-plan-review',path=join(fixture,`.agents/skills/${id}/SKILL.md`),original=await readFile(path,'utf8');
  try{
    await writeFile(path,original.replace(`name: ${id}`,'name: osgk-change-review'));
    await assert.rejects(resolveRoute(fixture,id),{code:'route-source-invalid'});
    await rm(path);await assert.rejects(resolveRoute(fixture,id),{code:'route-source-invalid'});
    symlinkSync(join(source,`.agents/skills/${id}/SKILL.md`),path);
    await assert.rejects(resolveRoute(fixture,id),{code:'route-source-invalid'});
  }finally{await rm(path,{force:true});await writeFile(path,original);}
  const governancePath=join(fixture,'.openspec-kit/standards/governed-routing.md'),governance=await readFile(governancePath,'utf8');
  try{
    await writeFile(governancePath,governance.replace(`../../.agents/skills/${id}/SKILL.md`,'../../outside/SKILL.md'));
    await assert.rejects(resolveRoute(fixture,id),{code:'route-source-invalid'});
    const api=client();assert.equal(api.call().status,0);
    const refused=api.call(['establish','--state','-'],input('governed',frame(id)));
    assert.notEqual(refused.status,0);assert.equal(refused.value.code,'route-source-invalid');assert.equal(await record(api),null);
  }finally{await writeFile(governancePath,governance);}
});

// Delivery/freshness of canonical sections, not a prose-quality assertion.
test('establishment and healthy continuation use different source actions; restoration has no workflow cursor',async()=>{
  const {action:definition}=await loadAction(fixture);
  const laterWorkflow={workflow:'osgk-change-review',gate:'Preflight'}; // workflow-owned context, never a frame field
  for(const mode of ['governed','operate','direct','read-only']){
    const api=client();const initial=establish(api,mode,frame('osgk-change-execute'));
    assert.match(initial.value.renderedAgent,/Action: governance.after-establishment/u);
    const before=await readFile(sessionPath(api.binding,api.env));
    assert.match(api.render(),new RegExp(`Action: governance.continue-${mode}`,'u'));
    assert.deepEqual(await readFile(sessionPath(api.binding,api.env)),before);
    const cleared=api.call(['reset']);assert.equal(cleared.value.state,null);
    const restored=api.call(['establish','--state','-'],input(mode,frame('osgk-change-execute')));
    assert.equal(restored.status,0,restored.output);
    assert.equal(laterWorkflow.workflow,'osgk-change-review');
    if(mode==='governed'){
      assert.ok(restored.value.renderedAgent.includes(await renderFamilyAction(fixture,definition,'established-governed-entry')));
      assert.equal(restored.value.state.frame.authority.authorizedEntry,'osgk-change-execute');
      assert.deepEqual(Object.keys(restored.value.state.frame).sort(),['authority','schema','target']);
    }
    assert.ok(restored.value.renderedAgent.includes(await renderFamilyAction(fixture,definition,classifyResult(restored.value),{placement:''})));
  }
});

test('branch facts retain healthy state; fresh establishment guards approved replacement',async()=>{
  const originalBranch='change/confirm-governed-frame';
  for(const mode of ['governed','operate','direct','read-only']){
    const api=client();establish(api,mode);const path=sessionPath(api.binding,api.env),before=await readFile(path),saved=await record(api);
    try{
      execFileSync('git',['checkout','change/branch-only'],{cwd:fixture,stdio:'pipe'});
      assert.equal(api.call(['reset']).value.code,'stale-working-observation');
      const result=api.call();assert.equal(result.status,0,result.output);assert.equal(result.value.status,'observed');
      assert.equal(result.value.procedure,{governed:'B',operate:'C',direct:'D','read-only':'E'}[mode]);
      assert.deepEqual(result.value.state,saved.state);assert.equal(result.value.recovery,undefined);assert.deepEqual(await readFile(path),before);
      const prepared=api.call(['establish']);assert.equal(prepared.status,0,prepared.output);assert.equal(prepared.value.status,'prepared');assert.equal(prepared.value.procedure,'A');
      assert.deepEqual(await readFile(path),before);assert.deepEqual(prepared.value.state,saved.state);
      assert.equal(renderAgentCliResult(prepared.value),prepared.value.renderedAgent);
      const replacement=api.call(['establish','--state','-'],input('direct'));assert.equal(replacement.status,0,replacement.output);
      assert.equal((await record(api)).generation,saved.generation+1);assert.equal((await record(api)).core.branch,'change/branch-only');
    }finally{execFileSync('git',['checkout',originalBranch],{cwd:fixture,stdio:'pipe'});}
  }
});

test('prepared replacement refuses stale branch, generation and source; same-target approval provenance persists',async()=>{
  const api=client();establish(api);const path=sessionPath(api.binding,api.env),before=await readFile(path);
  api.call(['establish']);const old=await note(api);
  try{
    execFileSync('git',['checkout','change/branch-only'],{cwd:fixture,stdio:'pipe'});
    assert.equal(api.call(['establish','--state','-'],input('direct')).value.code,'stale-working-observation');assert.deepEqual(await readFile(path),before);
  }finally{execFileSync('git',['checkout','change/confirm-governed-frame'],{cwd:fixture,stdio:'pipe'});}
  // Restoring the observed context cannot restore a consumed generation.
  api.call(['establish']);const next=frame('osgk-change-execute');next.authority.provenance=['User requested review.','User confirmed execution for this target.'];
  const result=api.call(['establish','--state','-'],input('governed',next));assert.equal(result.status,0,result.output);
  assert.deepEqual(result.value.state.frame.authority.provenance,next.authority.provenance);
  await writeFile(observationPath(api.binding,api.env),old);
  assert.equal(api.call(['establish','--state','-'],input('operate')).value.code,'stale-working-observation');
  const rulesPath=join(fixture,'.openspec-kit/standards/governed-routing.md'),rules=await readFile(rulesPath,'utf8');
  api.call(['establish']);
  try{await writeFile(rulesPath,rules+'\nFixture source revision.\n');assert.equal(api.call(['establish','--state','-'],input('direct')).value.code,'working-source-context-changed');}
  finally{await writeFile(rulesPath,rules);}
  assert.deepEqual((await record(api)).state.frame,next);
});

test('empty recorded state obtains current branch facts without an accepted-state write',async()=>{
  const api=client();establish(api,'operate');api.call(['reset']);const path=sessionPath(api.binding,api.env),before=await readFile(path);
  try{
    execFileSync('git',['checkout','change/branch-only'],{cwd:fixture,stdio:'pipe'});
    const result=api.call();assert.equal(result.value.status,'observed');assert.equal(result.value.state,null);assert.equal(result.value.procedure,'A');assert.deepEqual(await readFile(path),before);
    assert.equal(api.call(['reset']).status,0);assert.deepEqual(await readFile(path),before);
    assert.equal(api.call(['establish','--state','-'],input('read-only')).status,0);
  }finally{execFileSync('git',['checkout','change/confirm-governed-frame'],{cwd:fixture,stdio:'pipe'});}
});

test('mode-aligned footer and header require truthful frame and authority inputs',()=>{
  for(const mode of ['governed','operate','direct','read-only']){
    const state=validateWorkingStateInput(input(mode));const disposition={kind:'Complete',workingMode:mode,authorityEvidence:'Approved bounded action.',recommendedNextAction:'None',reason:'Requested result delivered.'};
    const rendered=renderControlReturnFooter({frame:state.frame,disposition});
    assert.match(rendered,new RegExp(`Working mode:\\*\\* ${mode.toUpperCase()}`));
    assert.equal(rendered.includes('**Target:**'),mode==='governed');
    assert.equal(rendered.includes('**Authorized workflow:**'),mode==='governed');
    if(mode==='governed')assert.ok(rendered.includes('Owner.'));
    assert.ok(renderConfirmationHeader({result:{state}}).includes(mode.toUpperCase()));
    assert.doesNotMatch(rendered,/Approved scope|Phase:|Change \/ roadmap|prompt-driven/u);
    assert.throws(()=>renderControlReturnFooter({frame:mode==='governed'?null:frame(),disposition}));
  }
  assert.throws(()=>renderControlReturnFooter({disposition:{kind:'Complete',workingMode:'direct',recommendedNextAction:'None',reason:'Done'}}));
  assert.throws(()=>renderControlReturnFooter({frame:frame(),disposition:{kind:'Complete',workingMode:'change-driven',recommendedNextAction:'None',reason:'Done'}}));
});


test('public footer accepts null frame for non-governed modes and rejects conflicting frame',async()=>{
  const api=client(),framePath=join(runtime,'footer-frame.json'),dispositionPath=join(runtime,'footer-disposition.json');
  const disposition={kind:'Complete',workingMode:'operate',authorityEvidence:'Owner requested the operation.',recommendedNextAction:'None',reason:'Operation completed.'};
  await writeFile(framePath,'null');await writeFile(dispositionPath,JSON.stringify(disposition));
  const result=api.call(['render-footer','--frame',framePath,'--disposition',dispositionPath]);
  assert.equal(result.status,0,result.output);assert.equal(result.value.rendered,renderControlReturnFooter({disposition}));
  assert.equal(await record(api),null);
  await writeFile(framePath,JSON.stringify(frame()));
  assert.notEqual(api.call(['render-footer','--frame',framePath,'--disposition',dispositionPath]).status,0);
});

test('reset rechecks branch under lock after selected-source validation',async()=>{
  const api=client(),path=join(fixture,'.openspec-kit/lib/agent-action-runtime/working-confirm.mjs'),original=await readFile(path,'utf8');
  const boundary="if (priorObservation.sourceIdentity !== await sourceIdentity(root, priorSelected)) fail('working-source-context-changed', STALE);";
  assert.ok(original.includes(boundary));
  try{
    const injected="\n      if(operation==='reset') { const {execFileSync}=await import('node:child_process'); execFileSync('git',['checkout','change/confirm-governed-frame'],{cwd:root,stdio:'pipe'}); }";
    await writeFile(path,original.replace(boundary,boundary+injected));establish(api);
    execFileSync('git',['checkout','change/branch-only'],{cwd:fixture,stdio:'pipe'});api.call();
    const before=await readFile(sessionPath(api.binding,api.env));
    assert.equal(api.call(['reset']).value.code,'stale-working-observation');
    assert.deepEqual(await readFile(sessionPath(api.binding,api.env)),before);
  }finally{await writeFile(path,original);execFileSync('git',['checkout','change/confirm-governed-frame'],{cwd:fixture,stdio:'pipe'});}
});

test('finite routes independently preserve precedence, mode/nullability and established result selection',()=>{
  const state=mode=>validateWorkingStateInput(input(mode));
  assert.equal(classifyResult({status:'prepared',state:state('governed')}),'prepared');
  assert.throws(()=>classifyResult({status:'reassessment-required',state:state('governed')}));
  assert.equal(classifyResult({status:'observed',state:null}),'empty');
  assert.equal(classifyResult({status:'cleared',state:null}),'empty');
  assert.equal(classifyResult({status:'no-op',state:null}),'empty');
  assert.equal(classifyResult({status:'observed',state:state('governed')}),'governed-entry');
  assert.equal(classifyResult({status:'observed',state:validateWorkingStateInput(input('governed',frame(null)))}),'governed-discussion');
  for(const mode of ['operate','direct','read-only'])assert.equal(classifyResult({status:'observed',state:state(mode)}),mode);
  assert.equal(classifyResult({status:'established',state:state('governed')}),'established-governed-entry');
  assert.throws(()=>classifyResult({status:'unknown',state:null}));
});

test('catalog is actual CLI source inspection without binding or any private storage creation',async()=>{
  const privateRoot=join(runtime,'catalog-never-created');
  const env={...process.env,XDG_RUNTIME_DIR:privateRoot};delete env.CODEX_THREAD_ID;delete env.PASEO_AGENT_ID;
  const invoke=args=>spawnSync(process.execPath,[join(fixture,'.openspec-kit/bin/osgk.mjs'),'governance.confirm-frame','catalog',...args],{cwd:fixture,env,encoding:'utf8'});
  const all=invoke(['--json']);assert.equal(all.status,0,all.stderr);const result=JSON.parse(all.stdout);
  assert.deepEqual(Object.keys(result.actions),['governance.establish-frame','governance.continue-governed','governance.continue-operate','governance.continue-direct','governance.continue-read-only','governance.after-establishment','governance.recover-result']);
  assert.deepEqual(result.operations.catalog.effects,[]);assert.deepEqual(result.effectContracts.pure.writes,[]);
  for(const id of Object.keys(result.actions)){
    const one=invoke(['--action',id,'--json']);assert.equal(one.status,0,one.stderr);const selected=JSON.parse(one.stdout);
    assert.deepEqual(Object.keys(selected.actions),[id]);assert.equal(selected.actions[id].source,await readFile(join(fixture,result.actions[id].path),'utf8'));
    assert.deepEqual(selected.actions[id].incoming.map(route=>route.name),Object.entries(result.routes).filter(([,r])=>r.action===id).map(([name])=>name));
  }
  for(const args of [['--action','unknown'],['--action','governance.after-establishment','--workflow','Review'],['--continuation-kind','restored']])assert.notEqual(invoke(args).status,0);
  await assert.rejects(stat(privateRoot),{code:'ENOENT'});
});

test('already-empty reset has no accepted write or generation-zero bookkeeping record',async()=>{
  const api=client();api.call();const empty=api.call(['reset']);assert.equal(empty.value.status,'no-op');assert.equal(await record(api),null);
  establish(api,'direct');api.call(['reset']);const path=sessionPath(api.binding,api.env),bytes=await readFile(path),metadata=await stat(path);
  const result=api.call(['reset']);assert.equal(result.value.status,'no-op');assert.deepEqual(await readFile(path),bytes);assert.equal((await stat(path)).mtimeMs,metadata.mtimeMs);
});

test('family rejects unknown selectors, unsafe sections/rules and undeclared edges before session effects',async()=>{
  const path=join(fixture,'.openspec-kit/config/agent-actions/governance.confirm-frame.yaml'),original=await readFile(path,'utf8'),definition=parseReadableYaml(original);
  const mutations=[d=>{d.routes.operate.variant='untrusted';},d=>{d.actions['governance.continue-direct'].outgoing[0].destination='arbitrary-executor';},d=>{d.actions['governance.continue-operate'].rules[0].anchor='missing-anchor';},d=>{d.actions['governance.continue-direct'].sections.push('Missing');}];
  try{for(const mutate of mutations){const d=structuredClone(definition);mutate(d);await writeFile(path,renderReadableYaml(d));const api=client();assert.notEqual(api.call().status,0);assert.equal(await record(api),null);await assert.rejects(note(api),{code:'ENOENT'});}}finally{await writeFile(path,original);}
  const {action}=await loadAction(fixture);await assert.rejects(renderFamilyAction(fixture,action,'arbitrary-action'));
});

test('a write attempt with uncertain completion never reports known unchanged',async()=>{
  const api=client();api.call();
  const path=join(fixture,'.openspec-kit/lib/agent-action-runtime/working-session.mjs'),original=await readFile(path,'utf8');
  const boundary='await atomicPrivateWrite(dirname(path), path, `${JSON.stringify(value, null, 2)}\\n`);';
  assert.ok(original.includes(boundary));
  try{
    await writeFile(path,original.replace(boundary,`${boundary}\n        throw Object.assign(new Error('fixture-write-return-lost'), {code:'fixture-write-return-lost'});`));
    api.call();const result=api.call(['establish','--state','-'],input('operate'));
    assert.notEqual(result.status,0);assert.match(result.value.fix,/Known outcome: uncertain/u);
    assert.doesNotMatch(result.value.fix,/Known outcome: unchanged/u);
    assert.equal((await record(api)).state.workingMode,'operate');
  }finally{await writeFile(path,original);}
});


test('recovery instructions come only from declared sources and preserve diagnostic outcomes',async()=>{
  const {action}=await loadAction(fixture);
  const check=async(result,code,outcome)=>{
    assert.notEqual(result.status,0);assert.equal(result.value.code,code);
    const body=await renderFamilyAction(fixture,action,`failure-${outcome}`);
    const specific=action.failureFixes[code];
    assert.ok(result.value.fix.endsWith(body));
    assert.equal(result.value.fix.split('Action: governance.recover-result').length,2);
    const prefix=result.value.fix.slice(0,-body.length);
    assert.ok(prefix.startsWith(`Diagnostic: ${code}.`));
    assert.ok(prefix.includes(`Known outcome: ${outcome}.`));
    if(specific)assert.ok(prefix.endsWith(specific+'\n\n'));
    else assert.equal(prefix.split('\n').length,2);
  };
  const api=client();establish(api,'operate');
  await check(api.call(['establish','--state','-'],input('direct')),'establish-observation-required','unchanged');
  const path=sessionPath(api.binding,api.env),original=await readFile(path,'utf8'),priorNote=await note(api);
  await writeFile(path,JSON.stringify({...JSON.parse(original),generation:JSON.parse(original).generation+1}));
  await check(api.call(['reset']),'stale-working-observation','unchanged');await writeFile(path,original);
  await check(api.call(['missing-operation']),'unsupported-agent-action-operation','unchanged');
  await writeFile(path,JSON.stringify({...JSON.parse(original),schema:'osgk-governed-frame-record/v6'}));
  await check(api.call(),'unsupported-private-schema','incompatible');
  assert.equal(await note(api),priorNote);await writeFile(path,original);
  await assert.rejects(resolveRoute(fixture,'missing-route'),error=>error.code==='route-unsupported'&&!error.fix);
  for(const name of ['working-session','routes'])assert.doesNotMatch(await readFile(join(source,`.openspec-kit/lib/agent-action-runtime/${name}.mjs`),'utf8'),/\bfix:|Run .*governance\.confirm-frame|Stop dependent/u);
  const manifest=join(fixture,'.openspec-kit/config/agent-actions/governance.confirm-frame.yaml'),bytes=await readFile(manifest,'utf8');
  try{await writeFile(manifest,'invalid fixture source');const failed=api.call();assert.notEqual(failed.status,0);assert.doesNotMatch(failed.value.fix,/Action: governance.recover-result/u);assert.match(failed.value.fix,/[Nn]o session state or observation note was changed/u);assert.equal(await readFile(path,'utf8'),original);assert.equal(await note(api),priorNote);}finally{await writeFile(manifest,bytes);}
});
