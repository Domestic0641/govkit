import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { loadManifest, stableJson, validateManifest, validateSourceAnchors } from '../.openspec-kit/lib/governance-qualification/manifest.mjs';
import { qualify, serializeReport } from '../.openspec-kit/lib/governance-qualification/report.mjs';

const loaded = await loadManifest(resolve('.'));
const request = {change:'example',action:'plan-review',operation:'preflight',frameRef:'frame-1'};
const clock = '2026-08-30T00:00:00.000Z';

test('valid known answer exposes the exact public v1 contract deterministically', async () => {
  const fixture = await makeFixture();
  const first = await run(fixture); const second = await run(fixture);
  assert.equal(stableJson(first), stableJson(second));
  assert.equal(first.schema, 'osgk-governance-qualification-report/v1');
  assert.equal(first.results.length, 17);
  assert.deepEqual(Object.keys(first.results[0]).sort(), ['class','consequence','field','limitation','nextLookup','ruleId','sources','value']);
  assert.deepEqual(first.summary, {fact:17,unknown:0,conflict:0,deterministicBlocker:0,attentionRequired:false,advisory:true});
  assert.deepEqual(first.results.find(r=>r.field==='plan.artifactPaths').value.capability.existingOutputPaths, ['/tmp/nested/spec.md']);
  assert.equal(first.results.find(r=>r.field==='reviewer.configuration').value.status, 'not-configured');
  const expected={
    'plan.artifactPaths':fixture.status.value.artifactPaths,'plan.artifacts':fixture.status.value.artifacts,'plan.isPlanningComplete':fixture.status.value.isPlanningComplete,'plan.actionContext':fixture.status.value.actionContext,
    'tasks.progress':fixture.apply.value.progress,'tasks.items':fixture.apply.value.tasks,'tasks.state':fixture.apply.value.state
  };
  for(const [name,value] of Object.entries(expected))assert.deepEqual(first.results.find(r=>r.field===name).value,value,name);
  assert.deepEqual(first.results.find(r=>r.field==='change.identity').value,{requested:'example',status:fixture.status.value.changeName,apply:fixture.apply.value.changeName});
  assert.deepEqual(first.results.find(r=>r.field==='plan.schema').value,{preflight:fixture.preflight.value.schema.name,status:fixture.status.value.schemaName,apply:fixture.apply.value.schemaName});
});

test('planning objects fail closed for absent, duplicate, misplaced, and incomplete structure', async () => {
  for (const [options, fieldName] of [
    [{documentation:false},'planning.documentationPlan'],
    [{duplicateDocumentation:true},'planning.documentationPlan'],
    [{misplacedDocumentation:true},'planning.documentationPlan'],
    [{evidence:false},'planning.evidenceAcceptancePlan'],
    [{duplicateEvidence:true},'planning.evidenceAcceptancePlan'],
    [{misplacedEvidence:true},'planning.evidenceAcceptancePlan'],
    [{labels:false},'planning.evidenceAcceptancePlan'],
    [{labelsOutside:true},'planning.evidenceAcceptancePlan'],
    [{missingHuman:true},'planning.evidenceAcceptancePlan'],
    [{nonSequential:true},'planning.evidenceAcceptancePlan']
  ]) assert.equal(field(await run(await makeFixture(options)),fieldName).class,'deterministic_blocker',JSON.stringify(options));
  const canonicalTemplate=await run(await makeFixture({labelLevel:4}));
  assert.equal(field(canonicalTemplate,'planning.evidenceAcceptancePlan').class,'fact');
  const unreadable=await makeFixture(); await unlink(unreadable.status.value.artifactPaths.proposal.existingOutputPaths[0]);
  assert.equal(field(await run(unreadable),'planning.evidenceAcceptancePlan').class,'deterministic_blocker');
  const report=await run(await makeFixture({documentation:false,planningComplete:false}));
  assert.equal(field(report,'plan.isPlanningComplete').class,'deterministic_blocker');
  assert.equal(report.summary.deterministicBlocker,2); assert.equal(report.summary.attentionRequired,true);
});

test('Change Initiate consumes the same deterministic structural facts', async () => {
  const initiate={...request,action:'change-initiate'};
  const report=await qualify({manifest:loaded.manifest,manifestSha256:loaded.sha256,request:initiate,observations:await makeFixture(),observedAt:clock});
  assert.equal(field(report,'planning.documentationPlan').value.canonicalCount,1);
  assert.deepEqual(field(report,'planning.evidenceAcceptancePlan').value.labels,{automatedCount:1,humanCount:1,sequential:true});
});

test('supported, unsupported, malformed, and ambiguous reviewer configurations are exact', async () => {
  for (const [reviewer,status,cls] of [
    ['- **Isolated Stage 1 reviewer:** gpt-5.6-sol, reasoning medium','supported','fact'],
    ['- **Isolated Stage 1 reviewer:** future-model, reasoning medium','invalid','deterministic_blocker'],
    ['- **Isolated Stage 1 reviewer:** malformed','invalid','deterministic_blocker'],
    ['- **Isolated Stage 1 reviewer:** gpt-5.6-sol, reasoning medium\n- **Isolated Stage 1 reviewer:** gpt-5.6-terra, reasoning low','invalid','deterministic_blocker']]) {
    const report=await run(await makeFixture({reviewer})); assert.equal(field(report,'reviewer.configuration').value.status,status); assert.equal(field(report,'reviewer.configuration').class,cls);
  }
});

test('only request, repository, and schema comparisons produce conflicts without precedence', async () => {
  const observations=await makeFixture({statusChange:'other',applySchema:'other-schema',statusRoot:'/other-root'}); const report=await run(observations);
  assert.equal(field(report,'change.identity').class,'conflict'); assert.equal(field(report,'plan.schema').class,'conflict'); assert.equal(field(report,'openspec.runtime').class,'conflict');
  assert.equal(report.summary.conflict,3);
});

test('supplier failures and wrong types fail closed with exact diagnostics', async () => {
  const observations=await makeFixture(); observations.apply={supplier:'openspec-apply-instructions',command:'openspec instructions apply',status:1,value:{code:'failed'}};
  const report=await run(observations); for(const name of ['tasks.progress','tasks.items','tasks.state'])assert.equal(field(report,name).class,'unknown');
  assert(report.diagnostics.every(d=>!/(approved|ready for review)/i.test(d.message)));
});

test('failing OSGK preflight diagnostic is preserved across every dependent fact', async () => {
  const observations=await makeFixture(); observations.preflight={supplier:'osgk-preflight',command:'node openspec-preflight.mjs',status:1,value:{code:'doctor_unhealthy',failedContract:'doctor.health'}};
  const report=await run(observations);
  for(const name of ['openspec.runtime','openspec.health','openspec.schema','openspec.templates']){const item=field(report,name);assert.equal(item.class,'unknown');assert.deepEqual(item.sources[0].observedValue,observations.preflight.value);}
});

test('unsupported operations reject before suppliers and never infer a route', async () => {
  const report=await qualify({manifest:loaded.manifest,manifestSha256:loaded.sha256,request:{...request,action:'change-review'},observations:{},observedAt:clock});
  assert.equal(report.results.length,1); assert.equal(report.results[0].class,'deterministic_blocker'); assert.match(report.diagnostics[0].message,/no fallback or route/i);
});

test('manifest rejects unknown fields, duplicate ids, missing anchors, and unsupported operations', () => {
  for (const mutate of [
    m=>{m.extra=true;}, m=>{m.rules[1].id=m.rules[0].id;}, m=>{m.rules[0].source='file.md';}, m=>{m.operations[0].action='change-review';}, m=>{m.contractVersion='2.0.0';}, m=>{m.reportSchema='unsupported/v2';}, m=>{m.rules[0].check='arbitrary';}, m=>{m.rules[0].supplier='arbitrary';}, m=>{m.supportedReviewers.models[0]=42;}, m=>{m.publicFields.extra={valueSchema:'string',inputs:['x']};}
  ]) { const value=structuredClone(loaded.manifest); mutate(value); assert.throws(()=>validateManifest(value)); }
});

test('manifest loading rejects a source-owner mismatch and excludes a programmable rule language', async () => {
  const root=await mkdtemp(join(tmpdir(),'osgk-manifest-owner-')); const target=join(root,'.openspec-kit','config','governance-qualification'); await mkdir(target,{recursive:true});
  await writeFile(join(target,'rules.json'),JSON.stringify(loaded.manifest));
  await assert.rejects(loadManifest(root),/owner is unreadable/);
  const source=await readFile('.openspec-kit/config/governance-qualification/rules.json','utf8');
  assert.doesNotMatch(source,/deterministic facts, deterministic gates, constraints, and human judgment/i);
  assert.doesNotMatch(source,/expression|javascript|evaluate|conditionCode/);
  const invalidAnchor=structuredClone(loaded.manifest); invalidAnchor.supportedReviewers.source='.openspec-kit/standards/isolated-agent-profiles.md#missing-owner';
  await assert.rejects(validateSourceAnchors(invalidAnchor,resolve('.')),/anchor is absent/);
});

test('manifest reviewer values match the isolated-profile stable marker', async () => {
  const standard=await readFile('.openspec-kit/standards/isolated-agent-profiles.md','utf8');
  for(const value of [...loaded.manifest.supportedReviewers.models,...loaded.manifest.supportedReviewers.reasoning])assert(standard.includes(`\`${value}\``),value);
});

test('generated projections are stable and check mode rejects drift', async () => {
  const generator=resolve('.openspec-kit/bin/generate-governance-qualification.mjs');
  spawnSync(process.execPath,[generator],{encoding:'utf8'}); const jsonPath='.openspec-kit/config/governance-qualification/rules.generated.json'; const json1=await readFile(jsonPath,'utf8'); const markdown1=await readFile('.openspec-kit/docs/generated/governance-qualification-rules.md','utf8');
  spawnSync(process.execPath,[generator],{encoding:'utf8'}); assert.equal(await readFile(jsonPath,'utf8'),json1); assert.equal(await readFile('.openspec-kit/docs/generated/governance-qualification-rules.md','utf8'),markdown1);
  const first=spawnSync(process.execPath,[generator,'--check'],{encoding:'utf8'}); assert.equal(first.status,0,first.stderr);
  const catalog='.openspec-kit/docs/generated/governance-qualification-rules.md'; const original=await readFile(catalog,'utf8');
  await writeFile(catalog,`${original}\ndrift\n`); try { const drift=spawnSync(process.execPath,[generator,'--check'],{encoding:'utf8'}); assert.notEqual(drift.status,0); assert.match(drift.stderr,/drift/); } finally { await writeFile(catalog,original); }
  await writeFile(jsonPath,`${json1.trim()} `); try { const drift=spawnSync(process.execPath,[generator,'--check'],{encoding:'utf8'}); assert.notEqual(drift.status,0); assert.match(drift.stderr,/rules.generated.json/); } finally { await writeFile(jsonPath,json1); }
});

test('human projection is a lifecycle-neutral fact catalog', async () => {
  const catalog=await readFile('.openspec-kit/docs/generated/governance-qualification-rules.md','utf8');
  const guide=await readFile('.openspec-kit/docs/governance-qualification.md','utf8');
  assert.match(catalog,/# Governance qualification fact catalog/);
  assert.match(catalog,/## Fact catalog/);
  assert.match(catalog,/### Requested operation/);
  assert.match(catalog,/\*\*Fact-definition ID:\*\* `request-identity`/);
  assert.match(catalog,/\*\*Report field:\*\* `request\.identity`/);
  assert.match(catalog,/\*\*Meaning and rationale:\*\*/);
  assert.match(catalog,/\*\*Provenance:\*\*/);
  assert.match(catalog,/Change Initiate and Plan Review consume these structural facts/);
  assert.doesNotMatch(catalog,/## Rule catalog|Purpose \/ first-slice use/);
  assert.match(guide,/## How future shadow checks work/);
  assert.match(guide,/report\s+cannot serve as its own verification source/);
  assert.match(guide,/## Qualify a translated packet in three stages/);
  assert.match(guide,/## Qualify[\s\S]*### 2\. Admit the CLI route before dispatch/);
  assert.match(guide,/terminal status against the predicted result classes/);
  assert.match(guide,/Control\s+receives no packet, catalog, or packet prompt/);
  assert.match(guide,/`useful`, `neutral`, `burdensome`, or/);
  assert.match(guide,/never determines entry provenance, coverage, rigor, or routing/);
  assert.match(guide,/### 5\. Run a fresh blind behavioral pair/);
  assert.match(guide,/verifier-supported treatment-only material finding is no regression/);
  assert.match(guide,/control-only finding fails parity unless treatment has an/);
  assert.match(guide,/preserve the original result without rescoring/);
  assert.match(guide,/The first admissible blind comparison ends blind-successor authority/);
  assert.doesNotMatch(guide,/## Shadow qualification contract/);
});

test('architecture stays read-only, one-policy, and dependent on existing commands', async () => {
  const adapter=await readFile('.openspec-kit/lib/governance-qualification/suppliers.mjs','utf8'); const policy=await readFile('.openspec-kit/lib/governance-qualification/policy.mjs','utf8'); const neutral=await readFile('.openspec-kit/lib/governance-qualification/neutral-probes.mjs','utf8'); const cli=await readFile('.openspec-kit/bin/governance-qualify.mjs','utf8');
  assert.match(adapter,/openspec-preflight\.mjs/); assert.match(adapter,/instructions','apply/); assert.doesNotMatch(`${adapter}${policy}${cli}`,/writeFile|appendFile|rename\(|unlink\(|dispatch|git commit/);
  assert.match(policy,/collectNeutralFacts/); assert.doesNotMatch(policy,/artifactPaths|changeName|schemaName|readFile/); assert.match(neutral,/changeName/); assert.match(neutral,/artifactPaths/);
});

test('production serialization canonicalizes opaque keys while preserving public key order', async () => {
  const left=await makeFixture(); const right=structuredClone(left);
  left.status.value.actionContext={z:1,a:{y:2,x:3}}; right.status.value.actionContext={a:{x:3,y:2},z:1};
  const a=await run(left), b=await run(right); assert.equal(serializeReport(a),serializeReport(b));
  assert.match(serializeReport(a),/^\{\n  "schema":[\s\S]*\n  "contractVersion":/);
});

test('malformed or missing comparison operands become unknown and duplicate reviewer sections block', async () => {
  const malformed=await makeFixture(); malformed.status.value.changeName=42; assert.equal(field(await run(malformed),'change.identity').class,'unknown');
  const missing=await makeFixture(); delete missing.status.value.root; assert.equal(field(await run(missing),'openspec.runtime').class,'unknown');
  const duplicate=await makeFixture({reviewer:'- **Isolated Stage 1 reviewer:** gpt-5.6-sol, reasoning medium\n\n## Review configuration\n\n- **Isolated Stage 1 reviewer:** gpt-5.6-terra, reasoning low'});
  assert.equal(field(await run(duplicate),'reviewer.configuration').value.status,'invalid');
});

test('invalid empty request returns before any production supplier process', async () => {
  const fake=await mkdtemp(join(tmpdir(),'osgk-no-supplier-')); const log=join(fake,'called'); const executable=join(fake,'openspec');
  await writeFile(executable,`#!/bin/sh\nprintf called > "${log}"\nexit 9\n`,{mode:0o755});
  const cli=resolve('.openspec-kit/bin/governance-qualify.mjs'); const result=spawnSync(process.execPath,[cli,'--change','example','--action','plan-review','--operation','preflight','--frame-ref',''],{encoding:'utf8',env:{...process.env,PATH:`${fake}:${process.env.PATH}`}});
  assert.notEqual(result.status,0); assert.equal(JSON.parse(result.stdout).diagnostics[0].code,'invalid_request'); await assert.rejects(readFile(log),{code:'ENOENT'});
});

test('success and failure fixture qualification leave supplier files unchanged', async () => {
  for(const fail of [false,true]){const observations=await makeFixture();if(fail)observations.apply.status=1;const paths=[observations.status.value.artifactPaths.design.existingOutputPaths[0],observations.status.value.artifactPaths.proposal.existingOutputPaths[0]];const before=await Promise.all(paths.map(path=>readFile(path,'utf8')));await run(observations);const after=await Promise.all(paths.map(path=>readFile(path,'utf8')));assert.deepEqual(after,before);}
});

test('production adapter rejects cached or replayed supplier payload inputs', () => {
  const cli=resolve('.openspec-kit/bin/governance-qualify.mjs');
  for(const key of ['--status-json','--apply-json','--preflight-json']) {
    const result=spawnSync(process.execPath,[cli,'--change','example','--action','plan-review','--operation','preflight','--frame-ref','frame-1',key,'cached.json'],{encoding:'utf8'});
    assert.notEqual(result.status,0); assert.match(result.stderr,/Unsupported or duplicate input/);
  }
});

async function run(observations){return qualify({manifest:loaded.manifest,manifestSha256:loaded.sha256,request,observations,observedAt:clock});}
function field(report,name){return report.results.find(r=>r.field===name);}
async function makeFixture(options={}){
  const root=await mkdtemp(join(tmpdir(),'osgk-qualification-')); const change=join(root,'change'); await mkdir(change,{recursive:true});
  const design=join(change,'design.md'),proposal=join(change,'proposal.md');
  const documentation=options.documentation===false?'':`## Documentation Plan\n\nPlanned.\n${options.duplicateDocumentation?'\n## Documentation Plan\n\nDuplicate.\n':''}`;
  const level='#'.repeat(options.labelLevel??3);
  const insideLabels=options.labels===false||options.labelsOutside?'Planned.':`${level} Automated Evidence ${options.nonSequential?2:1}: structure\n\nCheck.${options.missingHuman?'':`\n\n${level} Human Acceptance 1: confirmation\n\nDecide.`}`;
  const evidence=options.evidence===false?'':`## Evidence and Acceptance Plan\n\n${insideLabels}\n${options.duplicateEvidence?'\n## Evidence and Acceptance Plan\n\nDuplicate.\n':''}${options.labelsOutside?'\n## Other\n\n### Automated Evidence 1: outside\n\nCheck.\n\n### Human Acceptance 1: outside\n\nDecide.\n':''}`;
  await writeFile(design,`# Design\n\n${documentation}${options.misplacedEvidence?'\n## Evidence and Acceptance Plan\n\nMisplaced.\n':''}${options.reviewer?`\n## Review configuration\n\n${options.reviewer}\n`:''}`);
  await writeFile(proposal,`# Proposal\n\n${evidence}${options.misplacedDocumentation?'\n## Documentation Plan\n\nMisplaced.\n':''}`);
  const preflight={status:'ready',executable:'/bin/openspec',version:'1.8.0',requiredVersion:'1.8.0',packageIdentity:'@fission-ai/openspec@1.8.0',repositoryIdentity:root,doctor:{healthy:true,status:[]},schema:{name:'spec-driven',source:'package'},templates:{proposal:{path:'/templates/proposal.md',source:'package'},design:{path:'/templates/design.md',source:'package'}}};
  const status={changeName:options.statusChange??'example',schemaName:'spec-driven',artifactPaths:{proposal:{existingOutputPaths:[proposal]},design:{existingOutputPaths:[design]},capability:{existingOutputPaths:['/tmp/nested/spec.md']}},artifacts:[{id:'proposal',status:'done'}],isPlanningComplete:options.planningComplete??true,actionContext:{mode:'repo-local'},root:{path:options.statusRoot??root,source:'nearest'}};
  const apply={changeName:'example',schemaName:options.applySchema??'spec-driven',progress:{total:2,complete:0,remaining:2},tasks:[{id:'1',done:false}],state:'ready',root:{path:root,source:'nearest'}};
  return {fixture:true,preflight:{supplier:'osgk-preflight',command:'fixture preflight',status:0,value:preflight},status:{supplier:'openspec-status',command:'fixture status',status:0,value:status},apply:{supplier:'openspec-apply-instructions',command:'fixture apply',status:0,value:apply}};
}
