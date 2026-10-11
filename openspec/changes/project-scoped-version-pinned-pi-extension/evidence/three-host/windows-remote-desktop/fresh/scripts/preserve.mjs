import fs from 'node:fs';
import path from 'node:path';
import cp from 'node:child_process';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const root='C:/Users/pbimillard1/Dev/temp/osgk-task-7-3-ee006c39/fresh',outer=path.dirname(root);
const target=process.cwd()+'/openspec/changes/project-scoped-version-pinned-pi-extension/evidence/three-host/windows-remote-desktop/fresh';
const clean=x=>Array.isArray(x)?x.filter(y=>!['thinking','reasoning'].includes(y?.type)).map(clean):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).filter(([k])=>!['env','encrypted_content','thinkingSignature','signature','reasoningText','apiKey','access_token','refresh_token'].includes(k)).map(([k,v])=>[k,clean(v)])):x;
fs.mkdirSync(target+'/captures',{recursive:true});fs.mkdirSync(target+'/scripts',{recursive:true});
for(const name of fs.readdirSync(root+'/captures')){if(name==='paseo-integration.mjs')continue;const text=fs.readFileSync(root+'/captures/'+name,'utf8');if(name.endsWith('.json'))fs.writeFileSync(target+'/captures/'+name,JSON.stringify(clean(JSON.parse(text)),null,2)+'\n');else if(name.endsWith('.jsonl'))fs.writeFileSync(target+'/captures/'+name+'.gz',gzipSync(Buffer.from(text.trim().split('\n').map(s=>JSON.stringify(clean(JSON.parse(s)))).join('\n')+'\n')));}
for(const n of fs.readdirSync(root+'/scripts'))fs.copyFileSync(root+'/scripts/'+n,target+'/scripts/'+n);
const budget=JSON.parse(fs.readFileSync(root+'/budget.json'));fs.writeFileSync(target+'/captures/budget.json',JSON.stringify(budget,null,2)+'\n');
const pre=JSON.parse(fs.readFileSync(root+'/captures/pre-state.json'));const hash=p=>fs.existsSync(p)?createHash('sha256').update(fs.readFileSync(p)).digest('hex'):null;
const post=Object.fromEntries(Object.keys(pre.ownerHashes).map(p=>[p,hash(p)]));if(Object.keys(post).some(p=>post[p]!==pre.ownerHashes[p]))throw Error('owner-state-drift');
const install=JSON.parse(fs.readFileSync(root+'/captures/install.json'));const git=a=>cp.execFileSync('git',a,{encoding:'utf8'}).trim();if(install.worktree!=='C:\\Users\\PBIMIL~1\\AppData\\Local\\Temp\\381\\osgk-install-UPAKa1'||git(['-C',install.worktree,'rev-parse','HEAD'])!==install.commit||git(['-C',install.worktree,'status','--porcelain']))throw Error('prepared-worktree-ownership');git(['-C',root+'/project','worktree','remove',install.worktree]);
for(const p of [root+'/agent/auth.json',root+'/agent/models-store.json'])if(fs.existsSync(p))fs.unlinkSync(p);
if(fs.realpathSync.native(root)!==path.resolve(root))throw Error('scratch-ownership');
const result={root,preparedWorktree:install.worktree,preparedRemoved:!fs.existsSync(install.worktree),freshAgentArchived:'924ff575-0500-4045-9769-78ee42cce900',freshWorkspaceArchived:'wks_6ded7de13c8d5cf1',ownerHashes:post,ownerStatePreserved:true,privateAuthAbsent:!fs.existsSync(root+'/agent/auth.json'),privateCatalogueAbsent:!fs.existsSync(root+'/agent/models-store.json'),additionalParentRequests:0,additionalReviewerCalls:0,aggregateParentRequests:9,aggregateReviewerCalls:1,elapsedSinceRenewedStartSeconds:(Date.now()-budget.start)/1000,rootAbsent:false,cleanupError:null,residue:'Archive records retained; previous scratch residue is historical, not a passed deletion.'};
try{fs.rmSync(root,{recursive:true});}catch(e){result.cleanupError={code:e.code,message:e.message};}result.rootAbsent=!fs.existsSync(root);result.outerRootExists=fs.existsSync(outer);result.outerEntries=fs.readdirSync(outer);fs.writeFileSync(target+'/captures/cleanup.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
