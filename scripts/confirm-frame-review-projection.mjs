import {readFile,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {loadAction,actionSourceIdentity,telemetryProjection} from '../.openspec-kit/lib/agent-action-runtime/action.mjs';
import {renderFamilyAction,familyCatalog} from '../.openspec-kit/lib/agent-action-runtime/governance-family.mjs';
const root=resolve('.'),home='openspec/changes/confirm-governed-frame/evidence/';
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const escape=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const block=text=>'<pre>'+escape(text)+'</pre>';
const loaded=await loadAction(root),sourceIdentity=await actionSourceIdentity(root,loaded);
const checkpoint=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const incoming=process.argv[2];
if(!incoming)throw Error('Supply the non-model CGF fixture capture path.');
const native=JSON.parse(await readFile(incoming,'utf8'));
if(native.schema!=='cgf-native-fixture-capture/v1')throw Error('Unknown capture contract.');
for(const call of native.calls) {
 if(call.invocationRecord&&!call.syntheticSourceDrift&&call.invocationRecord.sourceIdentity!==sourceIdentity)throw Error('Recapture changed source before projecting.');
 call.stdoutSha256=hash(call.stdout);call.errorSha256=call.error?hash(call.error):null;
}
const catalog=await familyCatalog(root,loaded.action);
const previews=await Promise.all(Object.entries(loaded.action.routes).map(async([route,definition])=>{
 const stdout=await renderFamilyAction(root,loaded.action,route);
 return {route,...definition,kind:'synthetic-renderer-preview',stdout,stdoutSha256:hash(stdout)};
}));
const paths=[...new Set([...loaded.sourcePaths,...Object.values(loaded.action.actions).map(action=>action.path),...Object.values(loaded.action.actions).flatMap(action=>action.rules.map(rule=>rule.path)),'AGENTS.md','.openspec-kit/templates/agents-block.md',
 ...['action','contracts','facts','interfaces','session','working-session','working-confirm','governance-family','template','render','routes','targets'].map(name=>'.openspec-kit/lib/agent-action-runtime/'+name+'.mjs'),
 '.openspec-kit/pi/package/extensions/index.ts','.openspec-kit/config/agent-actions/facts.yaml',
 ...['governed-frame','working-state','working-state-input','working-confirmation-result','action-invocation','action-invocation-result','action-history-context','observation'].map(name=>'.openspec-kit/config/agent-actions/schemas/'+name+'.schema.json')])].sort();
const sources={};
for(const path of paths) {
 const bytes=await readFile(path),committed=execFileSync('git',['show',checkpoint+':'+path],{maxBuffer:8*1024*1024});
 if(!bytes.equals(committed))throw Error('Uncommitted source: '+path);
 sources[path]=hash(bytes);
}
const capture={schema:'cgf-current-action-capture/v1',sourceCheckpoint:checkpoint,sourceIdentity,nativeFixture:native,previews,limits:'64 KiB compact entry and relevant context; no OSGK store/quota/expiry',semanticProof:'pending separately authorized real Pi/Paseo observations'};
const captureText=JSON.stringify(capture,null,2)+'\n';
await writeFile(home+'current-agent-journeys.capture.json',captureText);
let sections='';
for(const [id,action] of Object.entries(catalog.actions)) {
 const declaration=loaded.sourcePaths.find(path=>path.endsWith('/'+id.slice(11)+'.yaml'));
 const source=await readFile(action.path,'utf8');
 const outputs=previews.filter(preview=>preview.action===id);
 const observed=native.calls.filter(call=>call.invocationRecord?.action===id);
 sections+='<section id="'+escape(id)+'"><h2>'+escape(id)+'</h2><p>'+escape(action.purpose)+'</p><div class="pair"><div><h3>Actual non-model fixture outputs</h3>'+observed.map(call=>'<details><summary>'+escape(call.operation)+(call.syntheticAppendFailure?' — synthetic append fault':'')+(call.syntheticSourceDrift?' — synthetic source drift':'')+'</summary>'+block(call.stdout||call.error)+block(JSON.stringify(call.structuredResult,null,2))+'</details>').join('')+'<h3>Synthetic renderer previews — every declared variant</h3>'+outputs.map(preview=>'<details><summary>'+escape(preview.route)+'</summary>'+block(preview.stdout)+'</details>').join('')+'</div><div><h3>Exact declaration and Markdown source</h3><a href="../../../../'+declaration+'">'+declaration+'</a>'+block(await readFile(declaration,'utf8'))+'<a href="../../../../'+action.path+'">'+action.path+'</a>'+block(source)+'<h3>Included versus referenced rules</h3>'+block(JSON.stringify(action.rules,null,2))+'<h3>Suppliers, inputs, results and permitted effects</h3>'+block(JSON.stringify({inputs:action.inputs,resultSchema:loaded.action.resultSchema,visibleFacts:action.visibleFacts,mechanicalFacts:action.mechanicalFacts,operations:catalog.operations,effectContracts:catalog.effectContracts},null,2))+'</div></div></section>';
}
const html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Current Governance action review</title><style>body{font:16px/1.5 system-ui;margin:2rem;color:#172b45}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f3f5f8;padding:1rem}section{border-top:1px solid #ccd;padding:1rem 0}.pair{display:grid;grid-template-columns:1fr 1fr;gap:2rem}.pair>div{min-width:0}summary{cursor:pointer}@media(max-width:800px){.pair{grid-template-columns:1fr}}</style><h1>Current Governance action review</h1><p>Source checkpoint '+checkpoint+'; source identity '+sourceIdentity+'. These SDK fixtures use authored direction and synthetic native results. No model, authentic approval, real Paseo integration, acceptance or evaluation is claimed. Historical captures remain preserved separately.</p>'+sections+'<h2>Shared fact suppliers</h2>'+block(JSON.stringify(loaded.catalog,null,2))+'<h2>How to refresh</h2>'+block('CGF_CAPTURE_PATH=/tmp/cgf-native-capture.json node --test tests/agent-action-runtime.test.mjs\nnode scripts/confirm-frame-review-projection.mjs /tmp/cgf-native-capture.json')+'</html>';
await writeFile(home+'current-action-review.html',html);
await writeFile(home+'current-action-review.sources.json',JSON.stringify({sourceCheckpoint:checkpoint,sourceIdentity,sources,captureSha256:hash(captureText),htmlSha256:hash(html),generatorSha256:hash(await readFile('scripts/confirm-frame-review-projection.mjs')),syntheticPreviewCount:previews.length,nativeFixtureCallCount:native.calls.length},null,2)+'\n');
const example=native.calls.find(call=>call.invocationRecord?.result?.determination?.workingMode==='governed');
await writeFile(home+'telemetry-input-example.json',JSON.stringify({inputSchema:'osgk-action-invocation/v1',nativeCustomType:'osgk.action',sourceCheckpoint:checkpoint,input:example.invocationRecord,sanitizedProjection:await telemetryProjection(example.invocationRecord),consumerBoundary:'Separately owned collection only; no network IO or runtime dependency.'},null,2)+'\n');
await writeFile(home+'current-agent-journeys.md',`# Current fixture journeys\n\nSource checkpoint: \`${checkpoint}\`. The [capture](current-agent-journeys.capture.json) contains ${native.calls.length} actual non-model SDK fixture calls and ${previews.length} synthetic renderer previews. The [HTML review](current-action-review.html) places exact output beside declarations and sources. Source identities and output hashes are in the [manifest](current-action-review.sources.json).\n\nAuthored direction, manually appended native terminal results and injected append/source/output faults are fixture conditions, not authentic owner approval or actual Paseo-session proof. Semantic claims remain open.\n\nThe former current capture is preserved byte-for-byte by gzip reconstruction in \`current-agent-journeys.pre-native.capture.json.gz\`; other historical captures and the excluded owner journey remain untouched. No historical result is relabeled as passing corrected history.\n`);
console.log(JSON.stringify({sourceCheckpoint:checkpoint,sourceIdentity,calls:native.calls.length,previews:previews.length}));
