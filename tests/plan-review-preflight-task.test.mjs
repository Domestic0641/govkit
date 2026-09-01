import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { loadManifest } from '../.openspec-kit/lib/governance-qualification/manifest.mjs';
import { complete, loadDefinition, parseCandidateYaml, prepare, RESULT_SCHEMA, STAGE1_REF } from '../.openspec-kit/lib/governance-tasks/plan-review-preflight.mjs';

const loaded=await loadManifest(resolve('.'));
const clock='2026-08-31T00:00:00.000Z';

test('definition and prepared packet have exactly five sections and minimal invocation', async()=>{
  const definition=await loadDefinition();
  assert.deepEqual(Object.keys(definition),['identity','objective','inputs','procedure','outputSchema']);
  assert.equal(definition.inputs.invocation.sourceClass,'governed-frame');
  const packet=await prepared();
  assert.deepEqual(Object.keys(packet),['identity','objective','inputs','procedure','outputSchema']);
  assert.deepEqual(packet.inputs.invocation,{sourceClass:'governed-frame',change:'example',reviewEntryProvenance:'automatic'});
  assert.deepEqual(Object.keys(packet.inputs),['invocation','mutationHandoff','qualification','checkpointInspection','diagnostics']);
  assert.equal(packet.inputs.mutationHandoff.sourceClass,'mutation-handoff');
  assert.equal(packet.inputs.checkpointInspection.sourceClass,'named-inspection');
  assert.equal(packet.inputs.diagnostics.length,0);
  assert.doesNotMatch(JSON.stringify(packet),/frameRef|observedAt|repositoryIdentity|tasks\.items|openspec\.runtime/);
});

test('prepare projects each declared input from a fresh report', async()=>{
  const packet=await prepared();
  const q=packet.inputs.qualification;
  assert.deepEqual(q.targetIdentity.facts['change.identity'].value,{requested:'example',status:'example',apply:'example'});
  assert.equal(q.planStructure.facts['plan.schema'].value.status,'spec-driven');
  assert.equal(q.planStructure.facts['plan.isPlanningComplete'].value,true);
  assert.equal(q.requiredPlanningObjects.facts['planning.documentationPlan'].value.present,true);
  assert.equal(q.requiredPlanningObjects.facts['planning.evidenceAcceptancePlan'].value.present,true);
  assert.equal(q.reviewerConfiguration.facts['reviewer.configuration'].value.status,'not-configured');
  const first=await prepared({observedAt:'2026-08-31T00:00:00.000Z'}),second=await prepared({observedAt:'2026-08-31T00:00:01.000Z'});
  assert.notStrictEqual(first,second);
});

test('prepare verifies checkpoint claims with named read-only Git inspection',async()=>{
  const current=spawnSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).stdout.trim();
  const base=spawnSync('git',['rev-parse','HEAD^'],{encoding:'utf8'}).stdout.trim();
  const workingTreeState=spawnSync('git',['status','--short'],{encoding:'utf8'}).stdout.trim()?'dirty':'clean';
  const mutationHandoff=handoff(); mutationHandoff.baseline={...mutationHandoff.baseline,immutableBase:base,currentCheckpoint:current,workingTreeState};
  const packet=await prepare({change:'example',reviewEntryProvenance:'automatic',mutationHandoff},{loaded,observations:await fixture(),observedAt:clock,root:resolve('.')});
  assert.equal(packet.inputs.checkpointInspection.value.agreement,true);
  assert(packet.inputs.checkpointInspection.value.commands.includes('git status --short'));
});

test('only activated diagnostics preserve provenance and limitations', async()=>{
  const observations=await fixture(); observations.status.value.changeName='other';
  const packet=await prepared({observations});
  const diagnostic=packet.inputs.diagnostics.find(item=>item.field==='change.identity');
  assert.equal(diagnostic.class,'conflict'); assert(diagnostic.sources.length); assert.match(diagnostic.limitation,/authoriz/);
  assert(packet.inputs.diagnostics.some(item=>item.code==='change_identity_conflict'));
  assert.doesNotMatch(JSON.stringify(packet.inputs.qualification.planStructure),/openspec\.runtime|openspec\.health|openspec\.templates|tasks\.progress/);
});

test('every admitted supplier failure class activates a diagnostic without broad report exposure', async()=>{
  for(const supplier of ['preflight','status','apply']){
    const observations=await fixture(); observations[supplier].status=1; observations[supplier].value=null;
    const packet=await prepared({observations}); assert(packet.inputs.diagnostics.length>0,supplier);
    assert(packet.inputs.diagnostics.some(item=>item.class==='unknown'||item.code==='supplier_failure'),supplier);
  }
});

test('prepare is read-only and rejects unsupported or malformed invocation',async()=>{
  const observations=await fixture(); const paths=[observations.status.value.artifactPaths.design.existingOutputPaths[0],observations.status.value.artifactPaths.proposal.existingOutputPaths[0]];
  const before=await Promise.all(paths.map(path=>readFile(path,'utf8'))); await prepared({observations}); const after=await Promise.all(paths.map(path=>readFile(path,'utf8'))); assert.deepEqual(after,before);
  await assert.rejects(prepare({change:'',reviewEntryProvenance:'automatic',mutationHandoff:handoff()}),/change must/);
  await assert.rejects(prepare({change:'example',reviewEntryProvenance:'manual',mutationHandoff:handoff()}),/reviewEntryProvenance/);
  await assert.rejects(prepare({change:'example',reviewEntryProvenance:'human',mutationHandoff:handoff(),extra:true}),/exactly/);
});

test('complete returns a valid canonical result unchanged',async()=>{
  const packet=await prepared(),result=validResult(); assert.strictEqual(complete(packet,result),result);
});

test('complete rejects only contract-integrity failures that could wrongly admit a result',async()=>{
  const packet=await prepared();
  const cases=[
    r=>{delete r.status;},r=>{r.identity.change='other';},r=>{r.reviewPacket.changedScope.changedPaths=['a','a'];},
    r=>{r.status='blocked';r.blockers=[];r.reviewPacket=null;r.stage1Mode='none';},r=>{r.reviewPacket=null;},
    r=>{r.stage1ProcedureRef='other';},r=>{r.coverage='unbounded';}
  ];
  for(const mutate of cases){const result=validResult();mutate(result);assert.throws(()=>complete(packet,result));}
});

test('candidate command has thin prepare and complete routes and rejects unsupported inputs',()=>{
  const cli='.openspec-kit/bin/plan-review-preflight-task.mjs';
  const bad=spawnSync(process.execPath,[cli,'prepare','--change','example','--unknown','x'],{encoding:'utf8'});assert.notEqual(bad.status,0);assert.match(bad.stderr,/Unsupported/);
  const source=spawnSync(process.execPath,['--check',cli],{encoding:'utf8'});assert.equal(source.status,0,source.stderr);
});

test('candidate YAML loader supports the fixed readable subset and rejects unsupported constructs',()=>{
  assert.deepEqual(parseCandidateYaml('name: candidate\nitems:\n  - one\n  - two\n'),{name:'candidate',items:['one','two']});
  assert.throws(()=>parseCandidateYaml('value: &anchor\n'),/unsupported YAML construct/);
  assert.throws(()=>parseCandidateYaml('a: one\na: two\n'),/duplicate key/);
});

test('translation trace is bidirectional, complete, canonical, and contains no invented machinery',async()=>{
  const trace=parseCandidateYaml(await readFile('tests/fixtures/plan-review-preflight/translation-trace.yaml','utf8'));
  const obligations=['eligibilityTargetRoadmapAuthorityRecord','runBaseTreeCheckpoints','reviewBaseline','implementedLabels','changedPathsEffects','affectedSurfaces','claimMap','limitationsUncertaintyOverlapDependencies','entryProvenance','failClosed','unboundedRequalification'];
  assert.deepEqual(Object.keys(trace.authoritativeToCandidate),obligations);
  assert.deepEqual(Object.keys(trace.candidateToAuthoritative),['step1','step2','step3','step4','step5','step6','step7']);
  for(const item of [...Object.values(trace.authoritativeToCandidate),...Object.values(trace.candidateToAuthoritative)])assert.match(item.canonicalReference,/^\.openspec-kit\//);
  const classes=Object.values(trace.authoritativeToCandidate).map(item=>item.sourceClass).join(' ');
  for(const name of ['governed-frame','mutation-handoff','qualification','named-inspection','agent-judgment'])assert(classes.includes(name),name);
  assert.equal(trace.authoritativeToCandidate.entryProvenance.sourceFields,'invocation.reviewEntryProvenance');
  assert.match(trace.authoritativeToCandidate.changedPathsEffects.sourceFields,/mutationHandoff\.changedScope/);
  assert.doesNotMatch(JSON.stringify(trace),/registry|orchestrat|persist|receipt|rule binding|generic engine/i);
});

test('frozen translation review packet binds source, definition, trace, omissions, and pending supervision',async()=>{
  const packet=parseCandidateYaml(await readFile('tests/fixtures/plan-review-preflight/translation-review-packet.yaml','utf8'));
  assert.equal(packet.packetIdentity,'plan-review.preflight-translation-v1-2026-08-31');
  assert.equal(packet.authoritativeSource.sha256,'ca625102220338c3f32b1b7a709db7040a9e39415204432f51c06ca71b1dbb64');
  assert.equal(packet.taskDefinition.sha256,'7b818213d474956cbdc9cded04b34cd307345b3571c433cb703cd7be1cf37e74');
  assert.equal(packet.translationTrace.sha256,'e6c195c066bd7724e2e362289dcff4f9e8efc8a0dd36a34906d6732a810f1564');
  assert.equal(packet.staticResult,'pass'); assert.equal(packet.humanTranslationAcceptance.status,'pending');
  assert(packet.omissions.length&&packet.deferrals.length);
});

async function prepared(options={}){return prepare({change:'example',reviewEntryProvenance:'automatic',mutationHandoff:handoff()},{loaded,observations:options.observations??await fixture(),inspection:options.inspection??inspection(),observedAt:options.observedAt??clock,root:resolve('.')});}
async function fixture(){const root=await mkdtemp(join(tmpdir(),'preflight-task-')),change=join(root,'change');await mkdir(change,{recursive:true});const design=join(change,'design.md'),proposal=join(change,'proposal.md');await writeFile(design,'# Design\n\n## Documentation Plan\n\nPlanned.\n');await writeFile(proposal,'# Proposal\n\n## Evidence and Acceptance Plan\n\nPlanned.\n');return {fixture:true,preflight:{supplier:'osgk-preflight',command:'fixture preflight',status:0,value:{repositoryIdentity:root,executable:'/bin/openspec',version:'1.8.0',requiredVersion:'1.8.0',packageIdentity:'@fission-ai/openspec@1.8.0',doctor:{healthy:true,status:[]},schema:{name:'spec-driven',source:'package'},templates:{proposal:{path:'/p',source:'package'}}}},status:{supplier:'openspec-status',command:'fixture status',status:0,value:{changeName:'example',schemaName:'spec-driven',artifactPaths:{proposal:{existingOutputPaths:[proposal]},design:{existingOutputPaths:[design]}},artifacts:[{id:'proposal',status:'done'},{id:'design',status:'done'}],isPlanningComplete:true,actionContext:{mode:'repo-local'},root:{path:root}}},apply:{supplier:'openspec-apply-instructions',command:'fixture apply',status:0,value:{changeName:'example',schemaName:'spec-driven',progress:{total:1,complete:0,remaining:1},tasks:[{id:'1',done:false}],state:'ready',root:{path:root}}}};}
function validResult(){return {identity:{schema:RESULT_SCHEMA,taskId:'plan-review.preflight',taskVersion:'0.1.0',change:'example',reviewEntryProvenance:'automatic'},status:'ready_for_stage_1',blockers:[],coverage:'new',rigor:'Focused',stage1Mode:'isolated',reviewPacket:{target:{change:'example'},baseline:{immutableBase:'abc'},changedScope:{changedPaths:['a'],implementedLabels:['1']},claimMap:{invalidated:[],preserved:[]},evidenceDependencies:['plan'],limitations:[],uncertainty:[],overlap:[],packetSufficiencyRationale:'The structural packet is complete.',sourceLocators:['a']},stage1ProcedureRef:STAGE1_REF};}
function handoff(){return {target:{change:'example',roadmapRelationship:'Item 4',authorityEvidence:'automatic review handoff',reviewRecordPath:'review.md'},baseline:{immutableBase:'base',currentCheckpoint:'current',workingTreeState:'dirty',priorReviewCheckpoint:'prior',priorCoveredClaims:['plan stable']},changedScope:{implementedLabels:['1'],changedPaths:['a'],directEffects:['effect'],affectedSurfaces:['implementation']},claimMap:{invalidated:['old implementation'],preserved:['plan boundary']},evidenceDependencies:['plan'],limitations:[],uncertainty:[],overlap:[],sourceLocators:['a']};}
function inspection(){return {head:'current',immutableBase:'base',currentCheckpoint:'current',ancestry:'ancestor',workingTreeState:'dirty',expectedWorkingTreeState:'dirty',agreement:true,commands:['git rev-parse HEAD']};}
