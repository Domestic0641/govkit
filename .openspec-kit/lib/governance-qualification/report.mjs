import { evaluatePolicy } from './policy.mjs';

export async function qualify({manifest,manifestSha256,request,observations,observedAt=new Date().toISOString()}) {
  const requestIssue=validateRequest(request,manifest);
  let evaluated;
  if(requestIssue){const r=manifest.rules[0];evaluated={results:[{ruleId:r.id,field:r.field,class:'deterministic_blocker',value:null,sources:[{supplier:'caller',command:'explicit adapter inputs',path:'$request',identity:request?.frameRef??'invalid',observedValue:request??null}],limitation:r.limitation,consequence:r.consequence,nextLookup:r.nextLookup}],diagnostics:[{code:'invalid_request',ruleId:r.id,supplier:'caller',path:'$request',message:requestIssue}]};}
  else evaluated=await evaluatePolicy({manifest,request,observations});
  const counts={fact:0,unknown:0,conflict:0,deterministicBlocker:0}; for(const r of evaluated.results)counts[r.class==='deterministic_blocker'?'deterministicBlocker':r.class]++;
  return {schema:manifest.reportSchema,contractVersion:manifest.contractVersion,manifest:{schemaVersion:manifest.schemaVersion,source:manifest.source,sourceSha256:manifestSha256},request:{...request},observation:{observedAt,repositoryIdentity:observations.preflight?.value?.repositoryIdentity??observations.status?.value?.root?.path??process.cwd()},results:evaluated.results,diagnostics:evaluated.diagnostics,summary:{...counts,attentionRequired:evaluated.results.some(r=>r.class!=='fact'),advisory:true}};
}
export function validateRequest(r,m){if(!r||typeof r!=='object')return 'Request must be an object.';for(const k of ['change','action','operation','frameRef'])if(typeof r[k]!=='string'||!r[k].trim())return `${k} must be a non-empty string.`;if(!m.operations.some(item=>r.action===item.action&&r.operation===item.operation))return 'Only change-initiate.preflight and plan-review.preflight are supported; no fallback or route is inferred.';return null;}

export function serializeReport(report) {
  const ordered={schema:report.schema,contractVersion:report.contractVersion,manifest:orderedObject(report.manifest,['schemaVersion','source','sourceSha256']),request:orderedObject(report.request,['change','action','operation','frameRef']),observation:orderedObject(report.observation,['observedAt','repositoryIdentity']),results:report.results.map(r=>({ruleId:r.ruleId,field:r.field,class:r.class,value:canonical(r.value),sources:r.sources.map(s=>({supplier:s.supplier,command:s.command,path:s.path,identity:s.identity,observedValue:canonical(s.observedValue)})),limitation:r.limitation,consequence:r.consequence,nextLookup:r.nextLookup})),diagnostics:report.diagnostics.map(d=>({code:d.code,ruleId:d.ruleId,supplier:d.supplier,path:d.path,message:d.message})),summary:orderedObject(report.summary,['fact','unknown','conflict','deterministicBlocker','attentionRequired','advisory'])};
  return `${JSON.stringify(ordered,null,2)}\n`;
}
function orderedObject(value,keys){return Object.fromEntries(keys.map(key=>[key,value[key]]));}
function canonical(value){if(Array.isArray(value))return value.map(canonical);if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])]));return value;}
