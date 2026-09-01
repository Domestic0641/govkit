import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadManifest } from '../governance-qualification/manifest.mjs';
import { qualify } from '../governance-qualification/report.mjs';
import { observeProduction } from '../governance-qualification/suppliers.mjs';

export const DEFINITION_PATH = '.openspec-kit/config/governance-tasks/plan-review.preflight.v0.yaml';
export const RESULT_SCHEMA = 'osgk-plan-review-preflight-result/v0';
export const STAGE1_REF = '.openspec-kit/standards/review-and-response.md#stage-1--inspect-and-challenge';
const TASK_ID = 'plan-review.preflight', TASK_VERSION = '0.1.0';

export async function loadDefinition(root = process.cwd()) {
  const value=parseCandidateYaml(await readFile(resolve(root,DEFINITION_PATH),'utf8'));
  exactKeys(value,['identity','objective','inputs','procedure','outputSchema'],'task definition'); return value;
}

export async function prepare(input,options={}) {
  validateInvocation(input); const {change,reviewEntryProvenance,mutationHandoff}=input;
  const root=resolve(options.root??process.cwd()), definition=await loadDefinition(root), loaded=options.loaded??await loadManifest(root);
  const request={change,action:'plan-review',operation:'preflight',frameRef:`${TASK_ID}:${change}:${reviewEntryProvenance}`};
  const observations=options.observations??observeProduction(change,root);
  const report=await qualify({manifest:loaded.manifest,manifestSha256:loaded.sha256,request,observations,observedAt:options.observedAt});
  const fields=Object.fromEntries(report.results.map(item=>[item.field,item]));
  const inspection=options.inspection??inspectGit(root,mutationHandoff.baseline);
  const packet={identity:structuredClone(definition.identity),objective:definition.objective,inputs:{
    invocation:{sourceClass:'governed-frame',change,reviewEntryProvenance},
    mutationHandoff:{sourceClass:'mutation-handoff',value:structuredClone(mutationHandoff)},
    qualification:{targetIdentity:projection(fields,['change.identity']),planStructure:projection(fields,['plan.schema','plan.artifactPaths','plan.artifacts','plan.isPlanningComplete','plan.actionContext']),requiredPlanningObjects:projection(fields,['planning.documentationPlan','planning.evidenceAcceptancePlan']),reviewerConfiguration:projection(fields,['reviewer.configuration'])},
    checkpointInspection:{sourceClass:'named-inspection',value:inspection},diagnostics:activated(report,inspection)
  },procedure:structuredClone(definition.procedure),outputSchema:structuredClone(definition.outputSchema)};
  exactKeys(packet,['identity','objective','inputs','procedure','outputSchema'],'prepared packet'); return packet;
}

export function complete(preparedPacket,candidateResult) {
  if(!preparedPacket||!candidateResult||typeof candidateResult!=='object'||Array.isArray(candidateResult))throw new Error('prepared packet and candidate result must be objects');
  exactKeys(candidateResult,['identity','status','blockers','coverage','rigor','stage1Mode','reviewPacket','stage1ProcedureRef'],'candidate result');
  const expected=preparedPacket.inputs?.invocation, identity=candidateResult.identity;
  exactKeys(identity,['schema','taskId','taskVersion','change','reviewEntryProvenance'],'result identity');
  if(identity.schema!==RESULT_SCHEMA||identity.taskId!==TASK_ID||identity.taskVersion!==TASK_VERSION)throw new Error('result identity does not match the task contract');
  if(identity.change!==expected?.change||identity.reviewEntryProvenance!==expected?.reviewEntryProvenance)throw new Error('result target does not match the prepared packet');
  oneOf(candidateResult.status,['ready_for_stage_1','blocked'],'status'); oneOf(candidateResult.coverage,['new','bounded','effectively new','unbounded'],'coverage'); oneOf(candidateResult.rigor,['Verification','Focused','Deep','Adversarial'],'rigor'); oneOf(candidateResult.stage1Mode,['context-integrated','isolated','none'],'stage1Mode'); uniqueStrings(candidateResult.blockers,'blockers');
  if(candidateResult.stage1ProcedureRef!==STAGE1_REF)throw new Error('stage1ProcedureRef must name the canonical Stage 1 procedure');
  if(candidateResult.status==='blocked'&&!candidateResult.blockers.length)throw new Error('blocked result requires a blocker');
  if(candidateResult.status==='ready_for_stage_1'&&candidateResult.blockers.length)throw new Error('ready result cannot contain blockers');
  if(candidateResult.coverage==='unbounded'&&(candidateResult.status==='ready_for_stage_1'||candidateResult.stage1Mode!=='none'))throw new Error('unbounded result cannot be ready or dispatchable');
  if(candidateResult.status==='ready_for_stage_1')validateReviewPacket(candidateResult.reviewPacket); else if(candidateResult.reviewPacket!==null)validateReviewPacket(candidateResult.reviewPacket); return candidateResult;
}

// This deliberately supports only the small YAML subset used by this one
// candidate. It is not a reusable YAML/configuration framework.
export function parseCandidateYaml(text) {
  if(typeof text!=='string'||!text.trim())throw new Error('candidate YAML must be non-empty');
  const rows=text.split(/\r?\n/u).map((raw,index)=>({index:index+1,indent:raw.match(/^ */u)[0].length,text:raw.trim()})).filter(row=>row.text&&!row.text.startsWith('#'));
  if(rows.some(row=>row.indent%2))throw new Error('candidate YAML requires two-space indentation'); let cursor=0;
  const block=indent=>{const sequence=rows[cursor]?.indent===indent&&rows[cursor].text.startsWith('- '),value=sequence?[]:{};while(cursor<rows.length&&rows[cursor].indent===indent){const row=rows[cursor];if(sequence){if(!row.text.startsWith('- '))throw yamlError(row,'mixed mapping and sequence');const tail=row.text.slice(2).trim();cursor++;value.push(tail?scalar(tail,row):block(indent+2));continue;}if(row.text.startsWith('- '))throw yamlError(row,'mixed sequence and mapping');const colon=row.text.indexOf(':');if(colon<1)throw yamlError(row,'expected key: value');const key=row.text.slice(0,colon).trim(),tail=row.text.slice(colon+1).trim();if(key in value)throw yamlError(row,`duplicate key ${key}`);cursor++;value[key]=tail?scalar(tail,row):(cursor<rows.length&&rows[cursor].indent===indent+2?block(indent+2):null);}return value;};
  const value=block(rows[0].indent);if(cursor!==rows.length)throw yamlError(rows[cursor],'unsupported indentation');return value;
}

function inspectGit(root,baseline){const run=args=>{const result=spawnSync('git',args,{cwd:root,encoding:'utf8'});return{command:`git ${args.join(' ')}`,status:result.status,value:(result.stdout||result.stderr).trim()};};const head=run(['rev-parse','HEAD']),base=run(['rev-parse','--verify',`${baseline.immutableBase}^{commit}`]),current=run(['rev-parse','--verify',`${baseline.currentCheckpoint}^{commit}`]),ancestry=run(['merge-base','--is-ancestor',baseline.immutableBase,baseline.currentCheckpoint]),tree=run(['status','--short']);const workingTreeState=tree.status===0?(tree.value?'dirty':'clean'):'unknown';return{head:head.value,immutableBase:base.value,currentCheckpoint:current.value,ancestry:ancestry.status===0?'ancestor':'not-ancestor-or-unknown',workingTreeState,expectedWorkingTreeState:baseline.workingTreeState,agreement:head.status===0&&base.status===0&&current.status===0&&ancestry.status===0&&current.value===baseline.currentCheckpoint&&workingTreeState===baseline.workingTreeState,commands:[head.command,base.command,current.command,ancestry.command,tree.command]};}
function projection(fields,names){return{sourceClass:'qualification',facts:Object.fromEntries(names.map(name=>{const item=fields[name];return[name,{class:item?.class??'unknown',value:structuredClone(item?.value??null)}];}))};}
function activated(report,inspection){const out=[];for(const item of report.results.filter(value=>value.class!=='fact'))out.push({sourceClass:'qualification',field:item.field,class:item.class,value:structuredClone(item.value),sources:structuredClone(item.sources),limitation:item.limitation});for(const item of report.diagnostics)out.push({sourceClass:'qualification',code:item.code,ruleId:item.ruleId,supplier:item.supplier,path:item.path,message:item.message});if(!inspection.agreement)out.push({sourceClass:'named-inspection',code:'checkpoint_mismatch',value:structuredClone(inspection),limitation:'Repository checkpoint disagreement blocks reliance on the mutation handoff.'});return out;}
function validateInvocation(value){exactKeys(value,['change','reviewEntryProvenance','mutationHandoff'],'invocation');nonEmpty(value.change,'change');oneOf(value.reviewEntryProvenance,['automatic','human'],'reviewEntryProvenance');validateHandoff(value.mutationHandoff,value.change);}
function validateHandoff(value,change){exactKeys(value,['target','baseline','changedScope','claimMap','evidenceDependencies','limitations','uncertainty','overlap','sourceLocators'],'mutationHandoff');if(value.target?.change!==change)throw new Error('mutationHandoff target must match change');for(const key of ['roadmapRelationship','authorityEvidence','reviewRecordPath'])nonEmpty(value.target?.[key],`target.${key}`);for(const key of ['immutableBase','currentCheckpoint','workingTreeState','priorReviewCheckpoint'])nonEmpty(value.baseline?.[key],`baseline.${key}`);uniqueStrings(value.baseline?.priorCoveredClaims,'priorCoveredClaims');for(const key of ['implementedLabels','changedPaths','directEffects','affectedSurfaces'])uniqueStrings(value.changedScope?.[key],key);for(const key of ['invalidated','preserved'])uniqueStrings(value.claimMap?.[key],key);for(const key of ['evidenceDependencies','limitations','uncertainty','overlap','sourceLocators'])uniqueStrings(value[key],key);}
function validateReviewPacket(packet){if(!packet||typeof packet!=='object'||Array.isArray(packet))throw new Error('ready result requires reviewPacket');exactKeys(packet,['target','baseline','changedScope','claimMap','evidenceDependencies','limitations','uncertainty','overlap','packetSufficiencyRationale','sourceLocators'],'reviewPacket');for(const key of ['target','baseline','changedScope','claimMap'])if(!packet[key]||typeof packet[key]!=='object'||Array.isArray(packet[key]))throw new Error(`${key} must be an object`);for(const key of ['evidenceDependencies','limitations','uncertainty','overlap','sourceLocators'])uniqueStrings(packet[key],key);nonEmpty(packet.packetSufficiencyRationale,'packetSufficiencyRationale');if(packet.changedScope.changedPaths!==undefined)uniqueStrings(packet.changedScope.changedPaths,'changedPaths');}
function scalar(value,row){if(value==='null')return null;if(value==='true')return true;if(value==='false')return false;if(/^[-+]?\d+(\.\d+)?$/u.test(value))return Number(value);if(value.startsWith('"')){try{return JSON.parse(value);}catch{throw yamlError(row,'invalid quoted scalar');}}if(/[\[\]{}&*!|>@`]/u.test(value))throw yamlError(row,'unsupported YAML construct');return value;}
function yamlError(row,message){return new Error(`candidate YAML line ${row.index}: ${message}`);}
function exactKeys(value,keys,label){if(!value||typeof value!=='object'||Array.isArray(value)||JSON.stringify(Object.keys(value).sort())!==JSON.stringify([...keys].sort()))throw new Error(`${label} must contain exactly ${keys.join(', ')}`);}
function oneOf(value,values,label){if(!values.includes(value))throw new Error(`${label} must be one of ${values.join(', ')}`);}
function uniqueStrings(value,label){if(!Array.isArray(value)||value.some(item=>typeof item!=='string'||!item.trim())||new Set(value).size!==value.length)throw new Error(`${label} must be an array of unique non-empty strings`);}
function nonEmpty(value,label){if(typeof value!=='string'||!value.trim())throw new Error(`${label} must be a non-empty string`);}
