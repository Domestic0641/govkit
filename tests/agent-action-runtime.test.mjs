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
import { parseReadableYaml } from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';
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

test('reset clears semantic state, returns A and fresh note; establishment cannot overwrite nonempty state',async()=>{
  const api=client();establish(api);const before=await record(api);assert.notEqual(api.call(['establish','--state','-'],input('operate')).status,0);const cleared=api.call(['reset']);assert.equal(cleared.status,0,cleared.output);assert.equal(cleared.value.procedure,'A');const empty=await record(api);assert.equal(empty.state,null);assert.ok(empty.generation>before.generation);validateWorkingRecord(empty);
  const after=api.call(['establish','--state','-'],input('direct'));assert.equal(after.status,0,after.output);assert.equal((await record(api)).state.workingMode,'direct');assert.equal(JSON.parse(await note(api)).generation,(await record(api)).generation);
  // Freshness mechanics permit a sequential transition; they do not exempt workflow answers from confirmation.
  assert.equal(api.call(['reset']).status,0);assert.equal(api.call(['establish','--state','-'],input('governed',frame(null))).status,0);assert.equal((await record(api)).state.frame.authority.authorizedEntry,null);
  const rendered=api.render(['reset']);assert.equal((await record(api)).state,null);assert.equal(JSON.parse(await note(api)).procedure,'A');assert.ok(rendered.includes((await readFile(join(fixture,'.openspec-kit/config/agent-actions/procedures/governance-establish-state.md'),'utf8')).trim()));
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
  try{await writeFile(path,original.replace('await io.writeNote(',"if(status==='established') throw Object.assign(new Error('fixture-note-write-failure'),{code:'fixture-note-write-failure'}); await io.writeNote("));api.call();const r=api.call(['establish','--state','-'],input('operate'));assert.notEqual(r.status,0);assert.equal(r.value.code,'working-state-persisted-context-unavailable');assert.equal((await record(api)).state.workingMode,'operate');assert.equal(JSON.parse(await note(api)).generation,0);}finally{await writeFile(path,original);}
  const fresh=api.call();assert.equal(fresh.status,0,fresh.output);assert.equal(fresh.value.state.workingMode,'operate');assert.equal(JSON.parse(await note(api)).generation,(await record(api)).generation);assert.equal(api.call(['reset']).status,0);
});

test('reset output failure preserves cleared state and normal confirmation does not restore the prior frame',async()=>{
  const api=client();const path=join(fixture,'.openspec-kit/lib/agent-action-runtime/working-confirm.mjs'),original=await readFile(path,'utf8');const boundary='async function render(root, result, facts, selected, presentations) {';assert.ok(original.includes(boundary));
  try{await writeFile(path,original.replace(boundary,`${boundary}\n  if(result.status==='cleared') throw new Error('fixture-reset-render-failure');`));establish(api);const r=api.call(['reset']);assert.notEqual(r.status,0);assert.equal(r.value.code,'working-state-persisted-context-unavailable');assert.equal((await record(api)).state,null);}finally{await writeFile(path,original);}
  const before=await record(api),fresh=api.call();assert.equal(fresh.status,0,fresh.output);assert.equal(fresh.value.procedure,'A');assert.equal(fresh.value.state,null);assert.equal((await record(api)).generation,before.generation);
});

test('snapshots project only live governed frame and never revive cleared history',async()=>{
  const api=client();assert.notEqual(api.call(['snapshot']).status,0);for(const mode of ['operate','direct','read-only']){establish(api,mode);assert.notEqual(api.call(['snapshot']).status,0);assert.equal(api.call(['reset']).status,0);}
  assert.equal(api.call(['establish','--state','-'],input()).status,0);const snapshot=api.call(['snapshot']);assert.equal(snapshot.status,0,snapshot.output);const bytes=await readFile(snapshot.value.path);assert.equal(createHash('sha256').update(bytes).digest('hex'),snapshot.value.sha256);assert.deepEqual(parseReadableYaml(bytes.toString()),{schema:'osgk-governed-frame-snapshot/v3',frame:frame()});assert.equal(api.call(['reset']).status,0);assert.notEqual(api.call(['snapshot']).status,0);assert.deepEqual(await readFile(snapshot.value.path),bytes);await rm(join(fixture,'.osgk'),{recursive:true,force:true});
});

test('actual A–E render complete selected procedures with scoped rules and completion',async()=>{
  const api=client();const cases=[['A',null],['B','governed'],['C','operate'],['D','direct'],['E','read-only']];
  const rules=await readFile(join(fixture,'.openspec-kit/standards/governed-routing.md'),'utf8');
  const definition=parseReadableYaml(await readFile(join(fixture,'.openspec-kit/config/agent-actions/governance.confirm-frame.yaml'),'utf8'));
  function section(title){const lines=rules.split('\n'),start=lines.findIndex(line=>/^#+ /u.test(line)&&line.replace(/^#+ /u,'')===title);assert.ok(start>=0,title);const depth=lines[start].match(/^#+/u)[0].length;let end=start+1;while(end<lines.length&&!new RegExp(`^#{1,${depth}} `,'u').test(lines[end]))end++;return lines.slice(start,end).join('\n').trim();}
  for(const [letter,mode] of cases){
    if(mode)assert.equal(api.call(['establish','--state','-'],input(mode)).status,0);
    const result=api.call();assert.equal(result.status,0,result.output);assert.equal(result.value.procedure,letter);
    const rendered=api.render();
    assert.deepEqual(JSON.parse(await note(api)).facts.map(fact=>fact.definition),definition.procedures[letter].facts);
    assert.doesNotMatch(rendered,new RegExp(api.binding.codexThread,'u'));
    const body=(await readFile(join(fixture,definition.procedures[letter].path),'utf8')).trim();
    const intro=section('Confirmation procedure introduction').replace(/^## [^\n]+\n+/u,'');
    assert.equal(rendered.split(intro).length-1,1);assert.ok(rendered.indexOf(intro)<rendered.indexOf(body));
    assert.equal(rendered.split(body).length-1,1);
    const titles=mode?[`${mode.toUpperCase()} working mode`,'Working-mode transition approval']:['Determine the current working mode and governed frame','Establish a governed frame'];
    for(const title of titles){const slice=section(title),depth=slice.match(/^#+/u)[0].length;assert.equal(rendered.split(slice.replace(/^(#{2,6}) /gmu,(_match,hashes)=>`${'#'.repeat(Math.min(6,hashes.length+3-depth))} `)).length-1,1,title);}
    assert.doesNotMatch(rendered,/\{\{[^}]+\}\}/u);
    if(mode){
      assert.doesNotMatch(rendered,/## Facts|target\.catalog/u);
      assert.ok(rendered.indexOf('## After confirmation')>rendered.indexOf('## Rules'));
      assert.equal(api.call(['reset']).status,0);
    }else{
      assert.ok(rendered.includes(definition.procedures.A.factPurpose));
      assert.match(rendered,/\| kind \| identity \| status \| path \| source/u);
      assert.ok(!rendered.includes('## After confirmation'));
    }
  }
});

 test('acquisition covers target kinds without hint and rejects incompatible entry before persistence',async()=>{
  const api=client();const submit=(kind,identity,authorizedEntry)=>api.call(['establish','--state','-'],{workingMode:'governed',frame:{target:{kind,identity},authority:{authorizedEntry,provenance:['Owner.']}}});
  for(const [kind,identity,entry] of [['roadmap','cli-agent-actions','osgk-roadmap-develop'],['roadmap','new-roadmap','osgk-roadmap-develop'],['improvement','scope','osgk-improvement-capture'],['improvement','new-improvement','osgk-improvement-capture'],['change','confirm-governed-frame','osgk-change-review'],['change','new-change','osgk-change-initiate']]){const result=api.call();assert.equal(result.status,0,result.output);assert.equal(result.value.procedure,'A');const accepted=submit(kind,identity,entry);assert.equal(accepted.status,0,accepted.output);assert.equal(api.call(['reset']).status,0);}
  const bad=submit('change','not-created','osgk-change-execute');assert.notEqual(bad.status,0);assert.equal((await record(api)).state,null);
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

test('shared clarification and continuation sources guard establishment and continuing-mode reset',async()=>{
  const path=join(fixture,'.openspec-kit/standards/workflow-rules.md');
  const original=await readFile(path,'utf8');
  for(const title of ['Questions during confirmation','Continuation reminder','Continue or stop'])for(const mode of [null,'direct']){
    const api=client();if(mode)establish(api,mode);else api.call();
    const before=await record(api);
    try{
      await writeFile(path,original.replace(`## ${title}\n`,`## ${title}\n\nFixture shared-rule revision.\n`));
      const refused=mode?api.call(['reset']):api.call(['establish','--state','-'],input('direct'));
      assert.notEqual(refused.status,0);assert.equal(refused.value.code,'working-source-context-changed');assert.deepEqual(await record(api),before);
      assert.equal(api.call().status,0);
      const fresh=mode?api.call(['reset']):api.call(['establish','--state','-'],input('direct'));
      assert.equal(fresh.status,0,fresh.output);
    }finally{await writeFile(path,original);}
  }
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
  const variants=[original.replace(/^permittedEffects:.*$/mu,'permittedEffects: ["project-write"]'),original.replace(/^procedures:.*$/mu,`procedures: ${JSON.stringify(unsafeProcedures)}`),`${original}\nunknownDeclaration: true\n`];
  try{for(const text of variants){assert.notEqual(text,original);await writeFile(path,text);for(const args of [[],['reset'],['establish','--state','-']])assert.notEqual(api.call(args,input('operate')).status,0);assert.deepEqual(await record(api),before);assert.equal(await note(api),priorNote);const fresh=client();assert.notEqual(fresh.call().status,0);assert.equal(await record(fresh),null);await assert.rejects(note(fresh),{code:'ENOENT'});}}finally{await writeFile(path,original);}
});

test('rule, schema and valid action changes invalidate pending establishment without accepting state',async()=>{
  const cases=[['.openspec-kit/standards/governed-routing.md',text=>text.replace('## Determine the current working mode and governed frame','## Determine the current working mode and governed frame\n\nFixture source change.')],['.openspec-kit/standards/governed-routing.md',text=>text.replace('##### Entry routes\n','##### Entry routes\n\nFixture route-table context.\n')],['.openspec-kit/lib/agent-action-runtime/routes.mjs',text=>text+'\n// Fixture route source change.\n'],['.openspec-kit/config/agent-actions/schemas/working-state.schema.json',text=>JSON.stringify({...JSON.parse(text),title:'Fixture source change'})],['.openspec-kit/config/agent-actions/governance.confirm-frame.yaml',text=>text.replace(/^purpose:.*$/mu,'purpose: "Fixture source change."')]];
  for(const [relative,mutate] of cases){const api=client();assert.equal(api.call().status,0);const path=join(fixture,relative),original=await readFile(path,'utf8'),priorNote=await note(api);try{const changed=mutate(original);assert.notEqual(changed,original);await writeFile(path,changed);const result=api.call(['establish','--state','-'],input('direct'));assert.notEqual(result.status,0);assert.equal(result.value.code,'working-source-context-changed',result.output);assert.equal(await record(api),null);assert.equal(await note(api),priorNote);}finally{await writeFile(path,original);}}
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
    assert.ok(result.value.renderedAgent.includes(route.instruction));
    assert.ok(result.value.renderedAgent.includes(`${route.displayName} (${id})`));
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
  assert.ok(result.value.renderedAgent.includes('Authorized workflow: none'));
  assert.ok(result.value.renderedAgent.includes('Initial next action: do not enter a lifecycle workflow.'));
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
test('all modes share canonical completion instructions across establishment and continuation',async()=>{
  const rules=await readFile(join(fixture,'.openspec-kit/standards/governed-routing.md'),'utf8');
  const shared=await readFile(join(fixture,'.openspec-kit/standards/workflow-rules.md'),'utf8');
  const sharedBody=title=>shared.split(`## ${title}\n`)[1].split(/^## /mu)[0].trim();
  const take=title=>rules.split(`### ${title}\n`)[1].split(/^#{1,3} /mu)[0].trim();
  for(const mode of ['governed','operate','direct','read-only']){
    const api=client();const initial=establish(api,mode);
    const before=await readFile(sessionPath(api.binding,api.env));
    const continued=api.render();
    for(const body of [take('Finish confirmation'),take(`${mode.toUpperCase()} instructions`),sharedBody('Continuation reminder')]){
      assert.equal(initial.value.renderedAgent.split(body).length-1,1);
      assert.equal(continued.split(body).length-1,1);
    }
    for(const output of [initial.value.renderedAgent,continued]){
      assert.ok(!output.includes(sharedBody('Continue or stop')));
      assert.ok(output.includes('(workflow-rules.md#continue-or-stop)'));
    }
    for(const other of ['governed','operate','direct','read-only'].filter(value=>value!==mode)){
      assert.ok(!continued.includes(`### ${other.toUpperCase()} instructions`));
    }
    assert.deepEqual(await readFile(sessionPath(api.binding,api.env)),before);
  }
});

test('mode instruction changes refuse stale establishment and continuing reset',async()=>{
  const path=join(fixture,'.openspec-kit/standards/governed-routing.md');
  const original=await readFile(path,'utf8');
  for(const mode of [null,'governed','operate','direct','read-only']){
    const api=client();if(mode)establish(api,mode);else api.call();
    const before=await record(api);
    const title=`### ${(mode??'direct').toUpperCase()} instructions`;
    try{
      await writeFile(path,original.replace(title,`${title}\n\nFixture instruction revision.`));
      const result=mode?api.call(['reset']):api.call(['establish','--state','-'],input('direct'));
      assert.notEqual(result.status,0);assert.equal(result.value.code,'working-source-context-changed');
      assert.deepEqual(await record(api),before);
    }finally{await writeFile(path,original);}
  }
});


test('branch drift returns reassessment without clearing authority, then guarded reset establishes',async()=>{
  const originalBranch='change/confirm-governed-frame';
  for(const mode of ['governed','operate','direct','read-only']){
    const api=client();establish(api,mode);const path=sessionPath(api.binding,api.env);
    const before=await readFile(path);const saved=await record(api);
    try{
      execFileSync('git',['checkout','change/branch-only'],{cwd:fixture,stdio:'pipe'});
      // The old continuation observation cannot authorize recovery reset.
      const premature=api.call(['reset']);assert.equal(premature.value.code,'stale-working-observation');
      assert.deepEqual(await readFile(path),before);
      const reassess=api.call();assert.equal(reassess.status,0,reassess.output);
      assert.equal(reassess.value.status,'reassessment-required');assert.equal(reassess.value.procedure,'A');
      assert.deepEqual(reassess.value.state,saved.state);
      assert.deepEqual(reassess.value.recovery,{previousBranch:originalBranch,currentBranch:'change/branch-only'});
      assert.deepEqual(await readFile(path),before);
      assert.equal(JSON.parse(await note(api)).procedure,'A');
      assert.equal(renderAgentCliResult(reassess.value),reassess.value.renderedAgent);
      assert.equal(api.render(),reassess.value.renderedAgent);
      assert.equal(api.call(['snapshot']).value.code,'working-context-reassessment-required');
      assert.equal(api.call(['establish','--state','-'],input('direct')).value.code,'working-context-reassessment-required');
      assert.deepEqual(await readFile(path),before);
      const reset=api.call(['reset']);assert.equal(reset.status,0,reset.output);
      assert.equal(reset.value.state,null);assert.equal(reset.value.procedure,'A');
      assert.equal((await record(api)).core.branch,'change/branch-only');
      assert.equal((await record(api)).generation,saved.generation+1);
      const established=api.call(['establish','--state','-'],input('direct'));
      assert.equal(established.status,0,established.output);assert.equal(api.call().value.procedure,'D');
    }finally{execFileSync('git',['checkout',originalBranch],{cwd:fixture,stdio:'pipe'});}
  }
});

test('reassessment refuses branch reversal, generation drift and changed recovery instructions',async()=>{
  const api=client();establish(api);const path=sessionPath(api.binding,api.env),before=await readFile(path);
  const rulesPath=join(fixture,'.openspec-kit/standards/governed-routing.md'),rules=await readFile(rulesPath,'utf8');
  try{
    execFileSync('git',['checkout','change/branch-only'],{cwd:fixture,stdio:'pipe'});api.call();
    execFileSync('git',['checkout','change/confirm-governed-frame'],{cwd:fixture,stdio:'pipe'});
    assert.equal(api.call(['reset']).value.code,'stale-working-observation');assert.deepEqual(await readFile(path),before);
    assert.equal(api.call().value.procedure,'B');
    execFileSync('git',['checkout','change/branch-only'],{cwd:fixture,stdio:'pipe'});api.call();
    await writeFile(path,JSON.stringify({...await record(api),generation:(await record(api)).generation+1}));
    assert.equal(api.call(['reset']).value.code,'stale-working-observation');api.call();
    await writeFile(rulesPath,rules.replace('## Reassess changed branch context','## Reassess changed branch context\n\nFixture recovery revision.'));
    assert.equal(api.call(['reset']).value.code,'working-source-context-changed');
    assert.deepEqual((await record(api)).state,JSON.parse(before).state);
  }finally{await writeFile(rulesPath,rules);execFileSync('git',['checkout','change/confirm-governed-frame'],{cwd:fixture,stdio:'pipe'});}
});

test('empty recorded state can reconcile branch drift without inventing previous authority',async()=>{
  const api=client();establish(api,'operate');api.call(['reset']);
  try{
    execFileSync('git',['checkout','change/branch-only'],{cwd:fixture,stdio:'pipe'});
    const result=api.call();assert.equal(result.value.status,'reassessment-required');assert.equal(result.value.state,null);
    assert.equal(api.call(['reset']).status,0);assert.equal(api.call(['establish','--state','-'],input('read-only')).status,0);
  }finally{execFileSync('git',['checkout','change/confirm-governed-frame'],{cwd:fixture,stdio:'pipe'});}
});

test('mode-aligned footer and header require truthful frame and authority inputs',()=>{
  assert.throws(()=>renderConfirmationHeader({result:{status:'reassessment-required',state:validateWorkingStateInput(input())}}),/working-context-reassessment-required/u);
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
