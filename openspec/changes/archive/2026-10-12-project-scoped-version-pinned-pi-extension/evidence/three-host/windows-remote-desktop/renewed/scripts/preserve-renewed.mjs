import fs from 'node:fs';
import path from 'node:path';
import cp from 'node:child_process';
import {gzipSync,gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const root='C:/Users/pbimillard1/Dev/temp/osgk-task-7-3-ee006c39';
const target=process.cwd()+'/openspec/changes/project-scoped-version-pinned-pi-extension/evidence/three-host/windows-remote-desktop/renewed';
const hash=p=>fs.existsSync(p)?createHash('sha256').update(fs.readFileSync(p)).digest('hex'):null;
const clean=x=>Array.isArray(x)?x.filter(y=>!['thinking','reasoning'].includes(y?.type)).map(clean):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).filter(([k])=>!['encrypted_content','thinkingSignature','signature','reasoningText','apiKey','access_token','refresh_token'].includes(k)).map(([k,v])=>[k,clean(v)])):typeof x==='string'?x.replace(/Bearer [A-Za-z0-9._-]+/g,'Bearer [redacted]'):x;
fs.mkdirSync(target+'/captures',{recursive:true});fs.mkdirSync(target+'/scripts',{recursive:true});
const names=['pre-state.json','candidate.json','manifest.json','install.json','recognition.json','model-availability.json','product-hashes.json','sdk-inventory.json','native-summary.json','projection-correlation.json','agent-created.json','pre-reopen-agent.json','post-reopen-agent.json','reopen-result.json','reopen-observation.json','archive-result.json','workspace-archive-result.json'];
for(const n of names)fs.writeFileSync(target+'/captures/'+n,JSON.stringify(clean(JSON.parse(fs.readFileSync(root+'/captures/'+n,'utf8'))),null,2)+'\n');
for(const n of ['launch.jsonl','host-start.jsonl','host-end.jsonl','requests.jsonl','tools.jsonl']){const rows=fs.readFileSync(root+'/captures/'+n,'utf8').trim().split('\n').map(JSON.parse).map(clean);fs.writeFileSync(target+'/captures/'+n+'.gz',gzipSync(Buffer.from(rows.map(JSON.stringify).join('\n')+'\n')));}
for(const n of fs.readdirSync(root+'/captures').filter(n=>n.startsWith('native-session-')&&n.endsWith('.json.gz'))){const rows=clean(JSON.parse(gunzipSync(fs.readFileSync(root+'/captures/'+n))));fs.writeFileSync(target+'/captures/'+n,gzipSync(Buffer.from(JSON.stringify(rows,null,2)+'\n')));}
for(const n of ['prepare.mjs','observer.ts','inventory.mjs','summarize.mjs','correlate.mjs','paseo.mjs','preserve-renewed.mjs'])fs.copyFileSync(root+'/scripts/'+n,target+'/scripts/'+n);
const budget=JSON.parse(fs.readFileSync(root+'/budget.json'));fs.writeFileSync(target+'/captures/budget.json',JSON.stringify(budget,null,2)+'\n');
const pre=JSON.parse(fs.readFileSync(root+'/captures/pre-state.json'));const post=Object.fromEntries(Object.keys(pre.ownerHashes).map(p=>[p,hash(p)]));if(Object.keys(post).some(p=>post[p]!==pre.ownerHashes[p]))throw Error('owner-state-changed');
const requests=fs.readFileSync(root+'/captures/requests.jsonl','utf8').trim().split('\n').map(JSON.parse);const tools=fs.readFileSync(root+'/captures/tools.jsonl','utf8').trim().split('\n').map(JSON.parse);const reviewers=tools.filter(t=>t.toolName==='osgk_isolated_review');if(requests.length>12||reviewers.length!==1)throw Error('budget-count');
const starts=fs.readFileSync(root+'/captures/host-start.jsonl','utf8').trim().split('\n').map(JSON.parse);const inventory=JSON.parse(fs.readFileSync(root+'/captures/sdk-inventory.json'));const install=JSON.parse(fs.readFileSync(root+'/captures/install.json'));
const prepared=install.worktree;
const git=args=>cp.execFileSync('git',args,{encoding:'utf8'}).trim();
if(path.resolve(prepared)!==path.resolve('C:/Users/PBIMIL~1/AppData/Local/Temp/381/osgk-install-IC5lPE')||git(['-C',prepared,'rev-parse','HEAD'])!==install.commit||git(['-C',prepared,'status','--porcelain']))throw Error('prepared-ownership');
git(['-C',root+'/project','worktree','remove',prepared]);
const integration=inventory.explicitPaths[0],capturedIntegrationHash=hash(root+'/captures/paseo-integration.mjs');let integrationAbsent=!fs.existsSync(integration);
if(!integrationAbsent){if(hash(integration)!==capturedIntegrationHash||fs.readdirSync(path.dirname(integration)).some(n=>n!=='paseo-integration.mjs'))throw Error('integration-cleanup-ownership');fs.rmSync(path.dirname(integration),{recursive:true});integrationAbsent=!fs.existsSync(integration);}
if(fs.realpathSync.native(root)!==path.resolve(root))throw Error('scratch-realpath');
const cleanup={root,rootAbsent:false,preparedWorktree:prepared,preparedWorktreeRemoved:!fs.existsSync(prepared),testAgentArchived:'19a90245-db06-4ef6-88d1-0aed4363276b',testWorkspaceArchived:'wks_194ce3b9c532f40e',integrationPath:integration,integrationSha256:capturedIntegrationHash,integrationAbsent,ownerHashes:post,ownerStatePreserved:true,parentRequests:requests.length,reviewerCalls:reviewers.length,elapsedSeconds:(Date.now()-budget.start)/1000,residue:'Archived Paseo agent/workspace history retained; no unrelated sessions or processes interrupted. Scratch cleanup removes private credential/model-catalogue copies. Process termination is directly observed for original Pi PID only; archive receipts cover test-agent ownership, not a universal process census.'};
fs.rmSync(root,{recursive:true});cleanup.rootAbsent=!fs.existsSync(root);fs.writeFileSync(target+'/captures/cleanup.json',JSON.stringify(cleanup,null,2)+'\n');console.log(JSON.stringify(cleanup));
