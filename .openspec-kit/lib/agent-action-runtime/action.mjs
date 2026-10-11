import {readFile, realpath} from 'node:fs/promises';
import {resolve, relative, isAbsolute, dirname, sep} from 'node:path';
import {createHash, randomUUID} from 'node:crypto';
import {parseReadableYaml} from './yaml.mjs';
import {validateFactDefinition, supplierImplementations} from './facts.mjs';
import {factPresenters, readInstructionSource, instructionSection} from './template.mjs';
import {validateSchemaDefinition, validateActionInvocation} from './contracts.mjs';
import {command} from '../../config/agent-actions/governance/command.mjs';

function exact(value, required, optional=[]) {
  if(!value||typeof value!=='object'||Array.isArray(value)||required.some(k=>!Object.hasOwn(value,k))||Object.keys(value).some(k=>![...required,...optional].includes(k)))throw Error('action-definition-invalid');
}
export async function containedFile(root,path) {
  if(typeof path!=='string'||isAbsolute(path)||path.includes('\\')||path.includes('\0')||path.split('/').includes('..')||!path.startsWith('.openspec-kit/'))throw Error('unsafe-action-path');
  const base=await realpath(root),actual=await realpath(resolve(root,path)),rel=relative(base,actual);
  if(isAbsolute(rel)||rel==='..'||rel.startsWith('..'+sep))throw Error('unsafe-action-path');
  return actual;
}
async function schemaSources(root) {
  const pending=['working-state-input','working-confirmation-result','action-invocation','action-history-context'].map(n=>`.openspec-kit/config/agent-actions/schemas/${n}.schema.json`),paths=[];
  while(pending.length) {
    const path=pending.shift();if(paths.includes(path))continue;
    const schema=JSON.parse(await readFile(await containedFile(root,path),'utf8'));validateSchemaDefinition(schema);paths.push(path);
    for(const ref of JSON.stringify(schema).match(/[^"\\]+\.schema\.json/g)??[]) {
      if(ref.includes('/')||ref.includes('\\'))throw Error('unsupported-schema-reference');
      pending.push(dirname(path)+'/'+ref);
    }
  }
  return paths;
}
export async function loadAction(root,id='governance.confirm-frame') {
  if(id!==command.id)throw Error('unknown-action');
  const commandPath='.openspec-kit/config/agent-actions/governance/command.mjs';
  await containedFile(root,commandPath);
  const members=[...new Set(command.routes.map(route=>route.action))];
  if(members.some(id=>typeof id!=='string'||!/^governance\.[a-z]+(?:-[a-z]+)*$/u.test(id)))throw Error('unsafe-action-child');
  const catalog=parseReadableYaml(await readFile(await containedFile(root,'.openspec-kit/config/agent-actions/facts.yaml'),'utf8'));
  const known=new Set();
  for(const fact of catalog.facts) {
    if(known.has(fact.id)||catalog.supplierImplementations[fact.supplier]!==supplierImplementations[fact.supplier]||!factPresenters[fact.presenter])throw Error('fact-catalog-invalid');
    known.add(fact.id);validateFactDefinition(fact);
  }
  const {effects}=parseReadableYaml(await readFile(await containedFile(root,'.openspec-kit/config/agent-actions/effects.yaml'),'utf8'));
  if(!Array.isArray(effects)||new Set(effects.map(e=>e.id)).size!==effects.length)throw Error('effect-catalog-invalid');
  for(const effect of effects) {
    exact(effect,['id','meaning','owner','applicability','evidence']);
    if(effect.id!=='native-action-entry-append'||Object.values(effect).some(v=>typeof v!=='string'||!v))throw Error('effect-catalog-invalid');
    const [path,symbol]=effect.owner.split('#');if(!symbol||!(await readFile(await containedFile(root,path),'utf8')).includes(`function ${symbol}(`))throw Error('effect-owner-invalid');
  }
  const reminderSource='.openspec-kit/config/agent-actions/governance/procedures/within-turn-reminder.md';
  await readInstructionSource(root,reminderSource);
  const actions={},sourcePaths=[reminderSource,commandPath,'.openspec-kit/config/agent-actions/facts.yaml','.openspec-kit/config/agent-actions/effects.yaml',...await schemaSources(root)];
  for(const member of members) {
    const path=`.openspec-kit/config/agent-actions/governance/${member.slice(11)}.yaml`;
    if(!path.startsWith('.openspec-kit/config/agent-actions/governance/')||!path.endsWith('.yaml'))throw Error('unsafe-action-child');
    const child=parseReadableYaml(await readFile(await containedFile(root,path),'utf8'));
    exact(child,['id','procedure','facts','rules'],['inputs']);
    if(child.id!==member||!/^governance\.[a-z]+(?:-[a-z]+)*$/u.test(child.id)||actions[child.id]||path!==`.openspec-kit/config/agent-actions/governance/${child.id.slice(11)}.yaml`)throw Error('action-child-family-mismatch');
    if(!Array.isArray(child.facts)||new Set(child.facts).size!==child.facts.length||child.facts.some(id=>!known.has(id)))throw Error('unknown-action-fact');
    if(!Array.isArray(child.rules))throw Error('action-rules-invalid');
    const source=await readInstructionSource(root,child.procedure);
    const ruleIds=new Set();
    for(const rule of child.rules) {
      const key=rule.path+'#'+rule.anchor;if(ruleIds.has(key))throw Error('duplicate-action-rule');ruleIds.add(key);
      exact(rule,['path','anchor','delivery']);if(!['include','reference'].includes(rule.delivery))throw Error('action-rule-delivery-invalid');
      instructionSection(await readInstructionSource(root,rule.path),rule.anchor,true);sourcePaths.push(rule.path);
    }
    const placeholders=[...source.matchAll(/\{\{([^}]+)\}\}/gu)].map(m=>m[1]);
    for(const [name,input] of Object.entries(child.inputs??{})) {
      exact(input,['type','provenance']);if(input.type!=='string'||typeof input.provenance!=='string'||!placeholders.includes(name))throw Error('action-input-invalid');
    }
    if(placeholders.some(name=>!Object.hasOwn(child.inputs??{},name)))throw Error('action-input-undeclared');
    actions[child.id]={...child,declaration:path};sourcePaths.push(path,child.procedure);
  }
  for(const route of command.routes)if(!actions[route.action])throw Error('command-action-missing');
  for(const op of Object.values(command.operations))if(op.effects.some(id=>!effects.some(e=>e.id===id)))throw Error('unknown-command-effect');
  const action={id,command,commandPath,actions};
  Object.defineProperty(action,'sourcePaths',{value:[...new Set(sourcePaths)],enumerable:false});
  return {action,catalog,effects,sourcePaths:action.sourcePaths};
}
export async function actionSourceIdentity(root,loaded) {
  const runtime=['action','contracts','facts','interfaces','template','render','governance-family','working-session','session','routes','targets','confirmation','paths','yaml','safe-files'];
  const paths=[...new Set([...loaded.sourcePaths,...runtime.map(n=>`.openspec-kit/lib/agent-action-runtime/${n}.mjs`),'.openspec-kit/pi/package/extensions/index.ts'])].sort();
  const hash=createHash('sha256');for(const path of paths)hash.update(path).update(await readFile(await containedFile(root,path))).update('\0');return hash.digest('hex');
}
export async function serveAction({root,loaded,operation,native,initialSourceIdentity,resolveResult,renderFailure}) {
  const startedAt=new Date().toISOString(),sourceIdentity=initialSourceIdentity??await actionSourceIdentity(root,loaded),invocationId=randomUUID();
  const recording={historyRecorded:native.verified?'unknown':false,reason:native.verified?'Native append pending; disk durability is not established.':native.reason,durability:native.verified?'unknown':'unavailable'};
  const effects=[{id:'native-action-entry-append',attempted:false,outcome:native.verified?'uncertain':'unavailable',durability:'unknown',reason:recording.reason}];
  const record=({result,renderedAgent,action=null,route=null,rechecks=[],facts=[],inputs={},priorDeterminationRef=null})=>validateActionInvocation({
    schema:'osgk-action-invocation/v1',invocationId,family:loaded.action.id,operation,action,route,rechecks,sourceIdentity,startedAt,completedAt:new Date().toISOString(),
    native:native.verified&&native.origin==='pre-model'?{sessionId:native.sessionId,origin:'pre-model',deliveryId:native.deliveryId}:{sessionId:native.verified?native.sessionId:null,toolCallId:native.verified?native.toolCallId:null,resultRef:native.verified?{toolCallId:native.toolCallId}:null},paseoAgent:native.paseoAgent??null,worktree:root,inputs,
    facts:facts.map(f=>{const raw=JSON.stringify(f.value),inline=Buffer.byteLength(raw)<=4096;return {definition:f.definition,definitionDigest:f.definitionDigest,source:f.source,supplier:f.supplier,observedAt:f.observedAt,capture:inline?'inline':'digest-only',value:inline?f.value:null,bytes:Buffer.byteLength(raw),sha256:createHash('sha256').update(raw).digest('hex')};}),priorDeterminationRef,result,
    output:{bytes:Buffer.byteLength(renderedAgent),sha256:createHash('sha256').update(renderedAgent).digest('hex'),capture:'digest-only',scope:'runtime-rendered-instructions'},effects:result.effects??effects,recording,
  });
  try {
    const resolved=await resolveResult({sourceIdentity,recording,effects});
    // Guard source changes during asynchronous collection, not just stale preparation.
    if(await actionSourceIdentity(root,loaded)!==sourceIdentity)throw Object.assign(new Error('working-source-context-changed'),{code:'working-source-context-changed'});
    let invocation;
    try {invocation=record(resolved);}catch(error) {
      if(error.code!=='action-entry-too-large')throw error;
      resolved.result.historyRecorded=false;resolved.result.historyReason='Compact entry exceeds 64 KiB; valid current determination remains valid.';resolved.result.historyDurability='unavailable';
      resolved.result.effects=[{...effects[0],outcome:'unavailable',reason:resolved.result.historyReason}];
    }
    return {...resolved.result,renderedAgent:resolved.renderedAgent,presentation:resolved.presentation,invocation};
  } catch(error) {
    error.effects=effects;
    const failure={status:'error',code:error.code??'internal-error',diagnostic:error.message,knownOutcome:'No new semantic determination was successfully served.',fix:error.fix??loaded.action.command?.failures?.[error.code]??'Report the failure and stop dependent work. Narrow diagnostic inspection is permitted. Do not retry blindly or replay effects.',effects},renderedAgent=renderFailure?await renderFailure(error):JSON.stringify(failure,null,2)+'\n';
    error.fix=failure.fix;error.failure=failure;
    error.invocation=record({result:{kind:'error',code:failure.code,determination:null},renderedAgent,rechecks:error.rechecks??[]});
    throw error;
  }
}
export async function telemetryProjection(record) {
  try {
    validateActionInvocation(record);const hash=v=>createHash('sha256').update(String(v)).digest('hex');
    return {schema:'osgk-action-telemetry/v1',available:true,invocationId:record.invocationId,family:record.family,operation:record.operation,action:record.action,route:record.route?.id??null,sourceIdentity:record.sourceIdentity,startedAt:record.startedAt,completedAt:record.completedAt,correlation:{session:record.native.sessionId?hash(record.native.sessionId):null,toolCall:record.native.toolCallId??null,delivery:record.native.deliveryId??null,origin:record.native.origin??'tool',worktree:hash(record.worktree),paseo:record.paseoAgent?hash(record.paseoAgent):null},result:{kind:record.result.kind,mode:record.result.determination?.workingMode??null,semanticApplicability:record.result.semanticApplicability??'not-recorded'},output:record.output,recording:record.recording,effects:record.effects.map(({id,attempted,outcome,durability})=>({id,attempted,outcome,durability})),facts:record.facts.map(f=>({definition:f.definition,sha256:f.sha256,capture:f.capture}))};
  } catch{return {schema:'osgk-action-telemetry/v1',available:false,reason:'Invocation projection unavailable.'};}
}
