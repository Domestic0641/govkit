import {readFile,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {loadAction,actionSourceIdentity,telemetryProjection} from '../.openspec-kit/lib/agent-action-runtime/action.mjs';
import {renderAction} from '../.openspec-kit/lib/agent-action-runtime/governance-family.mjs';
import {renderReview} from '../.openspec-kit/bin/generate-agent-action-catalog.mjs';
const root=resolve('.'),home='openspec/changes/confirm-governed-frame/evidence/';
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
if(!process.argv[2])throw Error('Supply the non-model CGF fixture capture path.');
const native=JSON.parse(await readFile(process.argv[2],'utf8'));
if(native.schema!=='cgf-native-fixture-capture/v1')throw Error('Unknown capture contract.');
const loaded=await loadAction(root),sourceIdentity=await actionSourceIdentity(root,loaded);
const checkpoint=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
for(const call of native.calls) {
 if(call.invocationRecord&&!call.syntheticSourceDrift&&call.invocationRecord.sourceIdentity!==sourceIdentity)throw Error('Recapture changed source before projecting.');
 call.stdoutSha256=hash(call.stdout);call.errorSha256=call.error?hash(call.error):null;
}
const previews=await Promise.all(Object.values(loaded.action.actions).map(async action=>({action:action.id,kind:'synthetic-renderer-preview',stdout:await renderAction(root,action,action.inputs?{placement:'Synthetic location preview.'}:{})})));
const paths=[...new Set([...loaded.sourcePaths,...['action','contracts','facts','interfaces','working-session','session','governance-family','template','render','routes','targets'].map(n=>`.openspec-kit/lib/agent-action-runtime/${n}.mjs`),'.openspec-kit/pi/package/extensions/index.ts','.openspec-kit/bin/generate-agent-action-catalog.mjs'])].sort();
const sources={};
for(const path of paths) {
 const bytes=await readFile(path),committed=execFileSync('git',['show',checkpoint+':'+path],{maxBuffer:8*1024*1024});
 if(!bytes.equals(committed))throw Error('Uncommitted source: '+path);sources[path]=hash(bytes);
}
const capture={schema:'cgf-current-action-capture/v1',sourceCheckpoint:checkpoint,sourceIdentity,nativeFixture:native,previews,limits:'64 KiB native entry/context; no second state store',semanticProof:'Actual ordinary Pi/Paseo route and authentic permission observations remain separately gated.'};
const captureText=JSON.stringify(capture,null,2)+'\n',html=await renderReview(root,loaded,native);
await writeFile(home+'current-agent-journeys.capture.json',captureText);
await writeFile(home+'current-action-review.html',html);
await writeFile(home+'current-action-review.sources.json',JSON.stringify({sourceCheckpoint:checkpoint,sourceIdentity,sources,captureSha256:hash(captureText),htmlSha256:hash(html),generatorSha256:hash(await readFile('scripts/confirm-frame-review-projection.mjs')),syntheticPreviewCount:previews.length,nativeFixtureCallCount:native.calls.length},null,2)+'\n');
const example=native.calls.find(c=>c.invocationRecord?.result?.determination?.workingMode==='governed');
await writeFile(home+'telemetry-input-example.json',JSON.stringify({inputSchema:'osgk-action-invocation/v1',nativeCustomType:'osgk.action',sourceCheckpoint:checkpoint,input:example.invocationRecord,sanitizedProjection:await telemetryProjection(example.invocationRecord),consumerBoundary:'Authorized outward observation only; no runtime context or network IO.'},null,2)+'\n');
await writeFile(home+'current-agent-journeys.md',`# Current non-model fixture journeys\n\nSource checkpoint: \`${checkpoint}\`; source identity: \`${sourceIdentity}\`. The [capture](current-agent-journeys.capture.json) contains ${native.calls.length} native SDK fixture calls and ${previews.length} synthetic procedure previews. The [owner view](current-action-review.html) defaults to Command, Routing, Actions and Effects, with advanced detail expandable. The [manifest](current-action-review.sources.json) binds source/output bytes.\n\nFixtures use authored direction and synthetic terminal results/faults; they do not prove authentic user approval or actual ordinary Paseo loading/launch/resume. Semantic proof and Human Acceptance remain pending. The predecessor view/capture/manifest/journey and telemetry example are preserved in their \`pre-owner-simplification.gz\` copies and immutable prior checkpoints; nothing is relabelled as current proof.\n`);
console.log(JSON.stringify({sourceCheckpoint:checkpoint,sourceIdentity,calls:native.calls.length,previews:previews.length}));
