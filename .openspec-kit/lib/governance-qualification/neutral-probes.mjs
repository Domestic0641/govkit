import { artifactPath, get, planningObjects, reviewerConfiguration, source } from './probes.mjs';

export async function collectNeutralFacts({manifest, request, observations}) {
  const diagnostics = [];
  const results = [];
  const p = observations.preflight, s = observations.status, a = observations.apply;
  const commandFailure = (ob, rule, path) => {
    diagnostics.push({code:'supplier_failure',ruleId:rule.id,supplier:ob.supplier,path,message:`${ob.supplier} did not provide the required current structured value at ${path}.`});
    return result(rule,'unknown',null,[source(ob.supplier,ob.command,path,ob.supplier,ob.value)],rule.consequence);
  };
  const add = value => results.push(value);
  const rule = field => manifest.rules.find(item => item.field === field);
  const one = (field, ob, path, type, map = value => value) => {
    const r=rule(field); if (ob.status !== 0 || !ob.value) return add(commandFailure(ob,r,path));
    try { const value=get(ob.value,path,type); add(result(r,'fact',map(value),[source(ob.supplier,ob.command,path,identity(ob),value)])); }
    catch(error) { diagnostics.push(diag('invalid_supplier_value',r,ob,path,error.message)); add(result(r,'unknown',null,[source(ob.supplier,ob.command,path,identity(ob),null)])); }
  };

  add(result(rule('request.identity'),'fact',{...request},[source('caller','explicit adapter inputs','$request',request.frameRef,{...request})]));
  const preflightRuntime = rule('openspec.runtime');
  if (p.status !== 0 || !p.value) add(commandFailure(p,preflightRuntime,'$'));
  else {
    try {
      const value=pickStrings(p.value,['executable','version','requiredVersion','packageIdentity','repositoryIdentity']);
      const statusRoot=get(s.value,'root.path','string'); const applyRoot=get(a.value,'root.path','string');
      const conflict=statusRoot!==value.repositoryIdentity||applyRoot!==value.repositoryIdentity;
      if(conflict) diagnostics.push(diag('repository_identity_conflict',preflightRuntime,p,'repositoryIdentity','Preflight, Status, and Apply repository identities differ.'));
      add(result(preflightRuntime,conflict?'conflict':'fact',value,[source(p.supplier,p.command,'$',identity(p),value),source(s.supplier,s.command,'root.path',identity(s),statusRoot),source(a.supplier,a.command,'root.path',identity(a),applyRoot)]));
    } catch(error) { diagnostics.push(diag('invalid_supplier_value',preflightRuntime,p,'$',error.message)); add(result(preflightRuntime,'unknown',null,[source(p.supplier,p.command,'$',identity(p),null)])); }
  }
  one('openspec.health',p,'doctor','object',d=>({healthy:get(d,'healthy','boolean'),status:get(d,'status','array')}));
  one('openspec.schema',p,'schema','object',d=>({name:get(d,'name','string'),source:get(d,'source','string')}));
  one('openspec.templates',p,'templates','object');

  const identityRule=rule('change.identity');
  if(!s.value||!a.value) add(commandFailure(!s.value?s:a,identityRule,'changeName'));
  else try { const statusChange=get(s.value,'changeName','string');const applyChange=get(a.value,'changeName','string');const value={requested:request.change,status:statusChange,apply:applyChange}; const conflict=Object.values(value).some(v=>v!==request.change); if(conflict)diagnostics.push(diag('change_identity_conflict',identityRule,s,'changeName','Request, Status, and Apply change identities differ.')); add(result(identityRule,conflict?'conflict':'fact',value,[source('caller','explicit adapter inputs','change',request.frameRef,request.change),source(s.supplier,s.command,'changeName',identity(s),statusChange),source(a.supplier,a.command,'changeName',identity(a),applyChange)])); } catch(error){diagnostics.push(diag('invalid_supplier_value',identityRule,s,'changeName',error.message));add(result(identityRule,'unknown',null,[source(s.supplier,s.command,'changeName',identity(s),null),source(a.supplier,a.command,'changeName',identity(a),null)]));}
  const schemaRule=rule('plan.schema');
  if(!p.value||!s.value||!a.value) add(commandFailure(!p.value?p:!s.value?s:a,schemaRule,'schema'));
  else try { const value={preflight:get(p.value,'schema.name','string'),status:get(s.value,'schemaName','string'),apply:get(a.value,'schemaName','string')}; const conflict=new Set(Object.values(value)).size!==1; if(conflict)diagnostics.push(diag('schema_identity_conflict',schemaRule,p,'schema.name','Preflight, Status, and Apply schema identities differ.')); add(result(schemaRule,conflict?'conflict':'fact',value,[source(p.supplier,p.command,'schema.name',identity(p),value.preflight),source(s.supplier,s.command,'schemaName',identity(s),value.status),source(a.supplier,a.command,'schemaName',identity(a),value.apply)])); } catch(error){diagnostics.push(diag('invalid_supplier_value',schemaRule,p,'schema.name',error.message));add(result(schemaRule,'unknown',null,[source(p.supplier,p.command,'schema.name',identity(p),null),source(s.supplier,s.command,'schemaName',identity(s),null),source(a.supplier,a.command,'schemaName',identity(a),null)]));}

  one('plan.artifactPaths',s,'artifactPaths','object'); one('plan.artifacts',s,'artifacts','array');
  const completeRule=rule('plan.isPlanningComplete');
  if(!s.value) add(commandFailure(s,completeRule,'isPlanningComplete')); else try { const value=get(s.value,'isPlanningComplete','boolean'); const cls=value?'fact':'deterministic_blocker'; if(!value)diagnostics.push(diag('planning_incomplete',completeRule,s,'isPlanningComplete','OpenSpec reports planning incomplete.')); add(result(completeRule,cls,value,[source(s.supplier,s.command,'isPlanningComplete',identity(s),value)])); } catch(error){diagnostics.push(diag('invalid_supplier_value',completeRule,s,'isPlanningComplete',error.message));add(result(completeRule,'unknown',null,[source(s.supplier,s.command,'isPlanningComplete',identity(s),null)]));}
  one('plan.actionContext',s,'actionContext','object'); one('tasks.progress',a,'progress','object'); one('tasks.items',a,'tasks','array'); one('tasks.state',a,'state','string');

  try {
    const paths={design:artifactPath(s.value,'design'),proposal:artifactPath(s.value,'proposal')};
    const objects=await planningObjects(paths);
    for (const [field,key] of [['planning.documentationPlan','documentationPlan'],['planning.evidenceAcceptancePlan','evidenceAcceptancePlan']]) {
      const r=rule(field), value=objects[key];
      const labelsValid=key==='documentationPlan'||(value.labels.automatedCount>0&&value.labels.humanCount>0&&value.labels.sequential);
      const valid=value.canonicalCount===1&&value.misplacedCount===0&&labelsValid;
      if(!valid) diagnostics.push(diag('invalid_required_planning_object',r,{supplier:'schema-reported-plan'},value.artifactPath,`Required object must occur exactly once in its canonical artifact, nowhere else, and include the required stable-label structure.`));
      add(result(r,valid?'fact':'deterministic_blocker',value,[source('schema-reported-plan','read canonical planning objects and stable labels',value.artifactPath,value.artifactPath,value)]));
    }
  } catch(error) {
    for (const field of ['planning.documentationPlan','planning.evidenceAcceptancePlan']) { const r=rule(field); diagnostics.push(diag('unreadable_required_object',r,{supplier:'schema-reported-plan'},'artifactPaths.design/proposal',error.message)); add(result(r,'deterministic_blocker',null,[source('schema-reported-plan','read canonical planning objects and stable labels','artifactPaths.design/proposal','plan',null)])); }
  }
  const reviewerRule=rule('reviewer.configuration');
  try { const path=artifactPath(s.value,'design'); const value=await reviewerConfiguration(path,manifest.supportedReviewers); const cls=value.status==='invalid'?'deterministic_blocker':'fact'; if(cls!=='fact')diagnostics.push(diag('invalid_reviewer_configuration',reviewerRule,{supplier:'schema-reported-design'},path,'Explicit reviewer configuration is malformed, ambiguous, or unsupported.')); add(result(reviewerRule,cls,value,[source('schema-reported-design','read exact Review configuration section',path,path,value)])); } catch(error){diagnostics.push(diag('unreadable_reviewer_configuration',reviewerRule,{supplier:'schema-reported-design'},'artifactPaths.design',error.message));add(result(reviewerRule,'unknown',null,[source('schema-reported-design','read exact Review configuration section','artifactPaths.design','design',null)]));}

  return {results,diagnostics:diagnostics.sort((x,y)=>manifest.rules.findIndex(r=>r.id===x.ruleId)-manifest.rules.findIndex(r=>r.id===y.ruleId)||x.code.localeCompare(y.code))};
}

function result(rule,cls,value,sources,consequence=rule.consequence){return {ruleId:rule.id,field:rule.field,class:cls,value,sources,limitation:rule.limitation,consequence,nextLookup:rule.nextLookup};}
function diag(code,rule,ob,path,message){return {code,ruleId:rule.id,supplier:ob.supplier??null,path:path??null,message};}
function identity(ob){return ob?.value?.repositoryIdentity??ob?.value?.root?.path??ob?.supplier??'unknown';}
function pickStrings(value,keys){return Object.fromEntries(keys.map(k=>{if(typeof value[k]!=='string'||!value[k])throw new Error(`${k} expected string`);return[k,value[k]];}));}
