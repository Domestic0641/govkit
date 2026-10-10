import {readFile,writeFile,realpath} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {resolve,relative,isAbsolute,sep} from 'node:path';
import {createHash} from 'node:crypto';
import {loadAction,actionSourceIdentity,telemetryProjection} from '../.openspec-kit/lib/agent-action-runtime/action.mjs';
import {renderAction} from '../.openspec-kit/lib/agent-action-runtime/governance-family.mjs';
import {renderReview,rebaseInstructionLinks,deliveredFactAudit} from '../.openspec-kit/bin/generate-agent-action-catalog.mjs';
import {targetCatalog} from '../.openspec-kit/lib/agent-action-runtime/targets.mjs';
import {runConfirmFrame} from '../.openspec-kit/config/agent-actions/governance/command.mjs';
const root=resolve('.');
// Explicit writable capture directory; never regenerate immutable archive evidence.
if (!process.env.CGF_REVIEW_EVIDENCE_DIR) throw Error('Set CGF_REVIEW_EVIDENCE_DIR to an explicit writable capture directory.');
const home=(await realpath(resolve(process.env.CGF_REVIEW_EVIDENCE_DIR)))+sep;
const archiveRelative=relative(await realpath(resolve(root,'openspec/changes/archive')),home);
if (!archiveRelative || (!isAbsolute(archiveRelative) && archiveRelative!=='..' && !archiveRelative.startsWith('..'+sep))) throw Error('Archived evidence is read-only; select a non-archive capture directory.');
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
if (process.argv.includes('--repository-facts')) {
  const loaded = await loadAction(root), checkpoint = execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
  const paths = [...new Set([...loaded.sourcePaths, ...['action','contracts','facts','interfaces','working-session','session','governance-family','template','render','routes','targets'].map(name=>`.openspec-kit/lib/agent-action-runtime/${name}.mjs`), '.openspec-kit/pi/package/extensions/index.ts', '.openspec-kit/bin/generate-agent-action-catalog.mjs', 'scripts/confirm-frame-review-projection.mjs'])].sort();
  const sources = {};
  for (const path of paths) {const bytes=await readFile(path); if (!bytes.equals(execFileSync('git',['show',checkpoint+':'+path],{maxBuffer:8*1024*1024}))) throw Error('Uncommitted source: '+path); sources[path]=hash(bytes);}
  let fullCatalog;
  const result = await runConfirmFrame(['establish'],root,async()=>null,{native:{verified:false,reason:'Read-only actual repository capture; no native session append or model.'},collectors:{'target.catalog':async()=>{fullCatalog=await targetCatalog(root);return fullCatalog;}}});
  const invocation = result.invocation && {...result.invocation, facts:result.invocation.facts.map(fact=>fact.definition==='target.catalog'?{...fact,value:fullCatalog,capture:'audit-full-value'}:fact)};
  if (!invocation?.action) throw Error('Repository fact capture failed');
  const audit = deliveredFactAudit(loaded,invocation);
  for (const fact of audit.delivered) if (!result.renderedAgent.includes(fact.rendered)) throw Error('Audit differs from delivered stdout: '+fact.id);
  const prior = JSON.parse(await readFile(home+'actual-repository-facts-ba5fff0c.capture.json','utf8'));
  const priorInvocation = prior.calls[0].invocationRecord;
  const priorFact = priorInvocation.facts.find(fact => fact.definition === 'target.catalog');
  const matchedValue = {...priorFact.value, defaultInspected:true, candidates:priorFact.value.candidates.map(row => {
    const ownBranch = `${row.kind}/${row.identity}`;
    return {...row, ownBranch, onDefaultBranch:row.sources.some(source=>source.source===`refs/heads/${priorFact.value.defaultBranch}`&&source.status!=='archived'),
      ownBranchExists:row.sources.some(source=>source.status!=='archived'&&(source.source===`refs/heads/${ownBranch}`||source.source.startsWith('refs/remotes/')&&source.source.endsWith('/'+ownBranch)))};
  })};
  if (!priorFact.value.coverage.sources.some(source=>source.source===`refs/heads/${priorFact.value.defaultBranch}`&&source.status==='inspected')) throw Error('Matched comparison default evidence unavailable');
  const matchedInvocation = {...priorInvocation, facts:priorInvocation.facts.map(fact=>fact.definition==='target.catalog'?{...fact,value:matchedValue}:fact)};
  const before = prior.audit.delivered.find(fact=>fact.id==='target.catalog').rendered;
  const after = deliveredFactAudit(loaded,matchedInvocation).delivered.find(fact=>fact.id==='target.catalog').rendered;
  const comparison = {baseline:'actual-repository-facts-ba5fff0c.capture.json',method:'Same preserved candidate data, default/own-branch presence derived from its inspected source rows; full rendered target fact. Estimated tokens = characters/4, not native usage or billing.',
    beforeCharacters:before.length,afterCharacters:after.length,savedCharacters:before.length-after.length,savedPercent:100*(1-after.length/before.length),
    estimatedTokensBefore:before.length/4,estimatedTokensAfter:after.length/4,estimatedTokensSaved:(before.length-after.length)/4,
    matchedAfterRendered:after,actualAfterCharacters:audit.delivered.find(fact=>fact.id==='target.catalog').characters};
  const capture = {kind:'Actual repository collector capture; non-model, no native append',sourceCheckpoint:checkpoint,sourceIdentity:await actionSourceIdentity(root,loaded),
    branch:execFileSync('git',['branch','--show-current'],{encoding:'utf8'}).trim(),
    workingTreeStatus:execFileSync('git',['status','--short'],{encoding:'utf8'}),
    sources, comparison, calls:[{toolCallId:'repository-facts',invocationRecord:invocation,stdout:result.renderedAgent}],audit};
  const text=JSON.stringify(capture,null,2)+'\n', stem='actual-repository-facts-'+checkpoint.slice(0,8);
  await writeFile(home+stem+'.capture.json',text);
  await writeFile(home+stem+'.html',await renderReview(root,loaded,capture));
  let page = '# Facts delivered to the agent — actual repository capture\n\nSource checkpoint: `'+checkpoint+'`. This read-only capture uses current collectors and the same fact renderer, without a model or native history append. Branch trees are already-fetched observations, not remote freshness proof. Dirty/untracked local targets are included as observed; this is not a clean-checkout claim. [Full capture](actual-repository-facts.capture.json) contains omitted rows, title paths/ref commits and coverage; [HTML view](actual-repository-facts.html) shows the same facts. Historical fixture captures remain unchanged.\n\n';
  page = page.replaceAll('actual-repository-facts.capture.json',stem+'.capture.json').replaceAll('actual-repository-facts.html',stem+'.html');
  for (const fact of audit.delivered) page += '## '+fact.id+'\n\nPurpose: '+fact.purpose+'\n\nSource: '+fact.source+'\n\nSelection: '+fact.selection+'\n\nCharacters: '+fact.characters+'; UTF-8 bytes: '+fact.utf8Bytes+'.'+(fact.counts?' Counts: '+JSON.stringify(fact.counts)+'.':'')+'\n\n'+fact.rendered+'\n\n';
  page += '## Before and after\n\n'+comparison.beforeCharacters+' → '+comparison.afterCharacters+' characters on the same candidate data; '+comparison.savedCharacters+' saved ('+comparison.savedPercent.toFixed(1)+'%). Estimated tokens: '+comparison.estimatedTokensBefore+' → '+comparison.estimatedTokensAfter+'; approximately '+comparison.estimatedTokensSaved+' saved at characters/4. Not measured model usage or billing. Current actual fact: '+comparison.actualAfterCharacters+' characters. Archive checks are unchanged.\n\n';
  page += '## Collected but not delivered\n\n'+audit.collectedButNotDelivered.map(id=>'- `'+id+'`').join('\n')+'\n\n## Owner inspection\n\nInspect the actual list, branch-only locations, descriptive titles, conflicts and coverage above. Compare omitted/provenance rows in the capture where needed. This observation does not establish burden reduction, agent decisions or Human Acceptance; a revised paired run needs its own pinned protocol and approval.\n';
  await writeFile(home+stem+'.md',page);
  console.log(JSON.stringify({checkpoint,comparison:{...comparison,matchedAfterRendered:undefined},audit:audit.delivered.map(({id,characters,utf8Bytes,counts})=>({id,characters,utf8Bytes,counts})),captureSha256:hash(text)}));
  process.exit(0);
}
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
let journey=`# Captured non-model instruction journey\n\nSource checkpoint: \`${checkpoint}\`; source identity: \`${sourceIdentity}\`. The [capture](current-agent-journeys.capture.json) contains ${native.calls.length} SDK calls; the [manifest](current-action-review.sources.json) binds source/output bytes.\n\nThis is an authored non-model SDK scenario, not a live-agent conversation or authentic permission. It shows the full visible stdout received through the Pi tool, including mode/frame, instructions, fact values and post-append status. Relative links below are rebased for this document; the [JSON capture](current-agent-journeys.capture.json) preserves exact original bytes. The [family documentation](../../../../.openspec-kit/docs/action-families/governance.confirm-frame/README.md) remains the reusable management home.\n\n`;
const first=native.calls.findIndex(call=>call.invocationRecord?.route?.id==='fresh'&&!call.error&&!call.syntheticSourceDrift);
const sequence=first>=0?native.calls.slice(first,first+3):[];
if(sequence.length!==3||sequence[1].invocationRecord?.action!=='governance.after-validation-governed'||sequence[2].invocationRecord?.action!=='governance.continue-governed')throw Error('Missing captured fresh/submit/continue journey.');
for(const [i,call] of sequence.entries()) {
 const action=loaded.action.actions[call.invocationRecord.action];
 const route=loaded.action.command.routes.find(r=>r.id===call.invocationRecord.route.id);
 const invoke=call.authoredInput?'./osgk governance.confirm-frame establish --state -':'./osgk governance.confirm-frame';
 journey+=`## ${i+1}. ${['Fresh confirmation','Submit GOVERNED determination','Next unchanged turn'][i]}\n\n### Invocation\n\nThis SDK fixture invokes the command an agent would use:\n\n\`\`\`sh\n${invoke}\n\`\`\`\n\nTool call: \`${call.toolCallId}\`.\n\n`;
 if(call.authoredInput)journey+='Authored fixture stdin input (not owner authority):\n\n```json\n'+JSON.stringify(call.authoredInput,null,2)+'\n```\n\n';
 journey+=`### Observations and routing\n\nCaptured facts: ${call.invocationRecord.facts.map(f=>'\`'+f.definition+'\`').join(', ')}. Route \`${route.id}\` selects \`${route.action}\` because: ${route.description}\n\n${call.invocationRecord.rechecks.length?'Submission rechecks recorded: '+call.invocationRecord.rechecks.map(r=>r.definition+' ('+(r.before===r.after?'unchanged':'changed')+')').join(', ')+'.':'No consequential submission recheck in this retrieval.'}\n\n### Assembly\n\nProcedure: \`${action.procedure}\`. Visible action facts: ${action.facts.join(', ')||'none'}. Command observations remain separate.\n\n${action.rules.map(r=>'- '+r.anchor+': '+(r.delivery==='include'?'body included':'reference link supplied')).join('\n')}\n\n`;
 journey+='### Full received instructions\n\n<details>\n<summary>Read full SDK stdout, including the native recording result</summary>\n\n'+await rebaseInstructionLinks(root,action,home+'current-agent-journeys.md',call.stdout)+'\n</details>\n\n';
}
journey+='\n## Proof limits\n\nThese captures show mechanical serving and native SDK recording, not agent judgment, actual ordinary Pi/Paseo trust/loading/resume, owner comprehension or telemetry improvement. Live qualification and HA remain pending. Historical captures retain their original checkpoint and limits.\n';
await writeFile(home+'current-agent-journeys.md',journey);
console.log(JSON.stringify({sourceCheckpoint:checkpoint,sourceIdentity,calls:native.calls.length,previews:previews.length}));
