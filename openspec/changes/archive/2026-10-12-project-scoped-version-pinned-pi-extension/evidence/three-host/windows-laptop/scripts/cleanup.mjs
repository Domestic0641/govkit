import {readFileSync,writeFileSync,existsSync,realpathSync,readdirSync,rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
const root='C:/Dev/osgk-task-7-2-1a6f4eed',project=root+'/project';
const target=process.cwd()+'/openspec/changes/project-scoped-version-pinned-pi-extension/evidence/three-host/windows-laptop';
const pre=JSON.parse(readFileSync(root+'/captures/pre-state.json'));
const hash=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
const postHashes=Object.fromEntries(Object.keys(pre.ownerHashes).map(p=>[p,hash(p)]));
if(Object.keys(postHashes).some(p=>postHashes[p]!==pre.ownerHashes[p]))throw Error('owner-state-changed');
const install=JSON.parse(readFileSync(root+'/captures/install.json'));
const prepared=realpathSync(install.worktree);
const expected=resolve('C:/Users/millard1/AppData/Local/Temp/osgk-install-sCUJax');
if(prepared!==expected||execFileSync('git',['-C',prepared,'rev-parse','HEAD'],{encoding:'utf8'}).trim()!==install.commit||execFileSync('git',['-C',prepared,'status','--porcelain'],{encoding:'utf8'}).trim())throw Error('prepared-cleanup-ownership-unqualified');
execFileSync('git',['-C',project,'worktree','remove',prepared]);
const restored='C:/Users/millard1/AppData/Local/Temp/paseo-pi-extension-9n4x8g';
const restoredAbsolute=resolve(restored);
if(existsSync(restored)){
 if(realpathSync(restored)!==restoredAbsolute||!restoredAbsolute.startsWith(resolve('C:/Users/millard1/AppData/Local/Temp')+'\\')||readdirSync(restored).some(n=>n!=='paseo-integration.mjs'))throw Error('integration-cleanup-ownership-unqualified');
 if(hash(restored+'/paseo-integration.mjs')!==JSON.parse(readFileSync(root+'/captures/sdk-reconstruction.json')).sha256)throw Error('integration-cleanup-drift');
 rmSync(restoredAbsolute,{recursive:true});
}
const rootAbsolute=resolve(root);
if(rootAbsolute!==resolve('C:/Dev/osgk-task-7-2-1a6f4eed')||realpathSync(root)!==rootAbsolute||!rootAbsolute.startsWith(resolve('C:/Dev')+'\\'))throw Error('scratch-cleanup-boundary-unqualified');
const requests=readFileSync(root+'/captures/requests.jsonl','utf8').trim().split('\n').length;
const elapsed=(Date.now()-JSON.parse(readFileSync(root+'/budget.json')).start)/1000;
rmSync(rootAbsolute,{recursive:true});
writeFileSync(target+'/captures/cleanup.json',JSON.stringify({root,rootAbsent:!existsSync(root),preparedWorktree:prepared,preparedWorktreeRemoved:!existsSync(prepared),restoredIntegrationRemoved:!existsSync(restored),testAgentsArchived:['2397d67a-5d75-42f0-a769-f6ac6decafa8','9b98c413-03a3-475d-ab8a-dfa3fa958c32','6b2c87ad-cf8d-4f2b-81f9-ff1bc849c494'],testWorkspaceArchived:'wks_0dbf29548096a040',postHashes,ownerStatePreserved:true,parentRequests:requests,reviewerCalls:1,elapsedSeconds:elapsed,preExistingProcessPreserved:16392,residue:'Archived Paseo workspace and agent history retained. Global legacy selection and pre-existing sessions unchanged.'},null,2)+'\n');
console.log(JSON.stringify({rootAbsent:!existsSync(root),ownerStatePreserved:true,parentRequests:requests,elapsedSeconds:elapsed}));
