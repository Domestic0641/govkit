import './support/git-isolation.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,chmodSync,existsSync,realpathSync,rmSync,symlinkSync,renameSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {eligibleBranch,parseCleanupArgs,validateEligiblePrefix} from '../.openspec-kit/lib/branch-cleanup.mjs';
test('cleanup bounds selectors, families and local-only mode',()=>{
  for(const b of ['improvement/a','roadmap/a','change/a','osgk/upgrade-a','osgk/install-a'])assert.equal(eligibleBranch(b),true);
  for(const b of ['main','archive/a','feature/a','osgk/other-a'])assert.equal(eligibleBranch(b),false);
  assert.throws(()=>parseCleanupArgs([],process.cwd()));assert.throws(()=>parseCleanupArgs(['--sweep','--branch','change/a'],process.cwd()));
  assert.throws(()=>parseCleanupArgs(['--sweep','--local-only'],process.cwd()));
  assert.equal(parseCleanupArgs(['--sweep','--local-only','--integration-tip','a'.repeat(40),'--default-branch','main'],process.cwd()).localOnly,true);
  assert.throws(()=>validateEligiblePrefix('-a/'));assert.equal(validateEligiblePrefix('job/'),'job/');
  assert.equal(eligibleBranch('job/x',['job/']),true);assert.equal(eligibleBranch('job/x'),false);assert.equal(eligibleBranch('job/',['job/']),false);
  assert.equal(eligibleBranch('project/y',['job/']),false);assert.equal(eligibleBranch('archive/a',['archive/']),false);
  assert.deepEqual(parseCleanupArgs(['--sweep','--eligible-prefix','job/','--eligible-prefix','team/job/','--eligible-prefix','job/'],process.cwd()).eligiblePrefixes,['job/','team/job/']);
  assert.equal(parseCleanupArgs(['--sweep'],process.cwd()).eligiblePrefixes,undefined);
  for(const bad of ['job','job//','//','/','a//b/','archive/','archive/x/','a b/','a..b/','a~/','.a/','a.lock/','a@{b/'])assert.throws(()=>parseCleanupArgs(['--sweep','--eligible-prefix',bad],process.cwd()),/unsafe eligible prefix/u,bad);
  assert.throws(()=>parseCleanupArgs(['--sweep','--eligible-prefix','-a/'],process.cwd()));assert.throws(()=>parseCleanupArgs(['--sweep','--eligible-prefix'],process.cwd()));assert.throws(()=>parseCleanupArgs(['--sweep','--sweep'],process.cwd()));
});
test('root cleanup help and refusal use the command contract',()=>{
  const help=spawnSync('./osgk',['branch-cleanup','--help'],{encoding:'utf8'});assert.equal(help.status,0);assert.match(help.stdout,/--release-file/u);
  const refusal=spawnSync('./osgk',['branch-cleanup','--json'],{encoding:'utf8'});assert.equal(refusal.status,1);assert.equal(JSON.parse(refusal.stdout).result.schema,'osgk-branch-cleanup/v1');
});

test('production cleanup inventory retains missing release and removes exactly released manual merges',()=>{
  const dir=mkdtempSync(join(tmpdir(),'osgk-cleanup-test-')),remote=join(dir,'remote.git'),root=join(dir,'root'),neutral=join(dir,'neutral'),tools=join(dir,'tools');mkdirSync(tools);
  const run=(cwd,args)=>{const r=spawnSync('git',args,{cwd,encoding:'utf8'});assert.equal(r.status,0,r.stderr);return r.stdout.trim();};
  run(dir,['init','--bare','--initial-branch=main',remote]);run(dir,['clone',remote,root]);run(root,['commit','--allow-empty','-m','base']);let T=run(root,['rev-parse','HEAD']);run(root,['push','origin','main']);
  run(root,['worktree','add','-b','operator',neutral]);
  const paseo=join(tools,'paseo');writeFileSync(paseo,'#!/usr/bin/env node\nconsole.log("[]");\n');chmodSync(paseo,0o700);
  run(root,['remote','set-url','origin','https://github.com/example/fixture.git']);run(root,['config','url.'+remote+'.insteadOf','https://github.com/example/fixture.git']);
  const realGit=spawnSync('which',['git'],{encoding:'utf8'}).stdout.trim();
  writeFileSync(join(tools,'git'),`#!/usr/bin/env node
const {spawnSync}=require('node:child_process');const args=process.argv.slice(2);if(args.includes('get-url'))console.log('https://github.com/example/fixture.git');else {const r=spawnSync(${JSON.stringify(realGit)},args,{stdio:'inherit'});process.exit(r.status??1);}
`);chmodSync(join(tools,'git'),0o700);
  writeFileSync(join(tools,'gh'),`#!/usr/bin/env node
const endpoint=process.argv.at(-1);let value;
if(endpoint.includes('/rules/branches/'))value=[[]];else if(endpoint.includes('/branches/'))value={name:decodeURIComponent(endpoint.split('/branches/')[1]),protected:false};else if(endpoint.includes('/pulls?'))value=[];else value={full_name:'example/fixture',allow_merge_commit:true,delete_branch_on_merge:false};console.log(JSON.stringify(value));
`);chmodSync(join(tools,'gh'),0o700);
  const env={...process.env,PASEO_CLI:paseo,PATH:tools+':'+process.env.PATH};
  const invoke=(args,selectedEnv=env,cwd)=>{const r=spawnSync(resolve('osgk'),['branch-cleanup','--target',neutral,'--json',...args],{encoding:'utf8',env:selectedEnv,cwd});return {code:r.status,...JSON.parse(r.stdout).result};};
  const originalBase=T;run(root,['checkout','-b','manual-topic']);writeFileSync(join(root,'manual-packet'),'real topic content');run(root,['add','manual-packet']);run(root,['commit','-m','manual topic']);const manualTip=run(root,['rev-parse','HEAD']);run(root,['checkout','main']);run(root,['merge','--no-ff','--no-edit',manualTip]);T=run(root,['rev-parse','HEAD']);assert.equal(run(root,['show','-s','--format=%P',T]),originalBase+' '+manualTip);run(root,['push','origin','main']);
  const candidates=[];
  for(const [i,branch] of ['improvement/a','roadmap/a','change/a','osgk/upgrade-a','osgk/install-a'].entries()){
    const path=join(dir,'candidate-'+i);run(root,['worktree','add','-b',branch,path,manualTip]);run(root,['push','origin',branch]);
    candidates.push({branch,worktreePath:realpathSync(path),expectedLocalTip:manualTip,expectedRemoteTip:manualTip,sourceKind:'owner-release',provenance:'fixture owner releases exact candidate with no dependency/recovery need',operationId:'fixture-operation'});
  }
  const common=realpathSync(join(root,'.git')),file=join(dir,'release.json');
  writeFileSync(file,JSON.stringify({repository:realpathSync(root),commonDirectory:common,operationId:'fixture-operation',candidates}));
  const inventory=invoke(['--sweep','--dry-run']);assert.equal(inventory.code,0);assert.equal(inventory.candidates.length,5);assert.ok(inventory.candidates.every(c=>c.local==='retained'));
  const missing=invoke(['--branch','improvement/a']);assert.match(missing.candidates[0].reason,/release/u);assert.ok(existsSync(candidates[0].worktreePath));
  const stale=invoke(['--branch','improvement/a','--release-file',file,'--operation-id','other-operation']);assert.match(stale.candidates[0].reason,/release/u);

  const releaseArgs=['--release-file',file,'--operation-id','fixture-operation'];
  // Withheld release remains decisive even for a clean contained candidate.
  const withheld={repository:realpathSync(root),commonDirectory:common,operationId:'fixture-operation',candidates:candidates.slice(1)};
  writeFileSync(file,JSON.stringify(withheld));assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/release/u);
  const full={...withheld,candidates};writeFileSync(file,JSON.stringify(full));
  writeFileSync(join(candidates[0].worktreePath,'untracked'),'recovery');assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/recovery/u);
  run(candidates[0].worktreePath,['clean','-f','--','untracked']);
  run(root,['worktree','lock',candidates[0].worktreePath]);assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/locked/u);run(root,['worktree','unlock',candidates[0].worktreePath]);
  writeFileSync(paseo,'#!/usr/bin/env node\nconsole.log(JSON.stringify([{workspaceId:"held",cwd:'+JSON.stringify(candidates[0].worktreePath)+'}]));\n');assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/Paseo-held/u);
  writeFileSync(paseo,'#!/usr/bin/env node\nprocess.exit(1);\n');assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/unavailable/u);
  writeFileSync(paseo,'#!/usr/bin/env node\nconsole.log("invalid-json");\n');assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/malformed/u);
  writeFileSync(paseo,'#!/usr/bin/env node\nconsole.log("[]");\n');
  run(candidates[0].worktreePath,['config','--local','core.excludesFile',join(dir,'ignore')]);writeFileSync(join(dir,'ignore'),'ignored-recovery\n');writeFileSync(join(candidates[0].worktreePath,'ignored-recovery'),'recover');assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/recovery/u);
  run(candidates[0].worktreePath,['clean','-fX','--','ignored-recovery']);
  const heldPath=candidates[0].worktreePath;
  run(heldPath,['merge','--no-ff','--no-commit',T]);assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/active Git operation/u);run(heldPath,['merge','--abort']);
  const primaryBranch='improvement/primary';run(root,['checkout','-b',primaryBranch,T]);
  writeFileSync(file,JSON.stringify({...full,candidates:[{...candidates[0],branch:primaryBranch,worktreePath:realpathSync(root),expectedLocalTip:T,expectedRemoteTip:null}]}));assert.match(invoke(['--branch',primaryBranch,...releaseArgs]).candidates[0].reason,/current primary/u);run(root,['checkout','main']);run(root,['branch','-d',primaryBranch]);
  const currentBranch='improvement/current';run(neutral,['checkout','-b',currentBranch,T]);writeFileSync(file,JSON.stringify({...full,candidates:[{...candidates[0],branch:currentBranch,worktreePath:realpathSync(neutral),expectedLocalTip:T,expectedRemoteTip:null}]}));assert.match(invoke(['--branch',currentBranch,...releaseArgs]).candidates[0].reason,/current primary/u);run(neutral,['checkout','operator']);run(root,['branch','-d',currentBranch]);
  writeFileSync(file,JSON.stringify(full));
  const missingPath=heldPath+'-temporarily-missing';renameSync(heldPath,missingPath);assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/missing or prunable/u);renameSync(missingPath,heldPath);
  const duplicatePath=join(dir,'duplicate');run(root,['worktree','add','--detach',duplicatePath,manualTip]);run(duplicatePath,['symbolic-ref','HEAD','refs/heads/improvement/a']);assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/ambiguous worktree/u);run(duplicatePath,['symbolic-ref','HEAD','refs/heads/operator']);run(duplicatePath,['checkout','--detach',manualTip]);run(root,['worktree','remove',duplicatePath]);
  const nestedPath=join(heldPath,'nested');run(root,['worktree','add','-b','improvement/nested',nestedPath,manualTip]);assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/nested or foreign/u);run(root,['worktree','remove',nestedPath]);run(root,['branch','-d','improvement/nested']);
  const foreignPath=join(dir,'foreign');run(dir,['init',foreignPath]);run(foreignPath,['-c','user.name=T','-c','user.email=t@e','commit','--allow-empty','-m','foreign']);const gitPointer=readFileSync(join(heldPath,'.git'),'utf8');writeFileSync(join(heldPath,'.git'),'gitdir: '+join(foreignPath,'.git')+'\n');assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/foreign repository/u);writeFileSync(join(heldPath,'.git'),gitPointer);
  const admin=run(heldPath,['rev-parse','--absolute-git-dir']),adminBackup=join(dir,'detached-admin');renameSync(admin,adminBackup);assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/release/u);renameSync(adminBackup,admin);
  const unmergedPath=join(dir,'unmerged');run(root,['worktree','add','-b','improvement/unmerged',unmergedPath,T]);run(unmergedPath,['commit','--allow-empty','-m','unmerged']);assert.match(invoke(['--branch','improvement/unmerged',...releaseArgs]).candidates[0].reason,/not contained/u);
  run(heldPath,['commit','--allow-empty','-m','divergent']);assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/divergent/u);run(root,['update-ref','refs/heads/improvement/a',manualTip]);
  const ghPath=join(tools,'gh'),originalGh=readFileSync(ghPath,'utf8');
  writeFileSync(ghPath,originalGh.replace('protected:false','protected:true'));assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/protection or intake/u);
  writeFileSync(ghPath,originalGh.replace("value=[];else value=","value=[{number:1}];else value="));assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/protection or intake/u);writeFileSync(ghPath,originalGh);
  const removed=invoke(['--sweep','--release-file',file,'--operation-id','fixture-operation']);assert.equal(removed.code,0,JSON.stringify(removed));assert.ok(removed.candidates.filter(c=>candidates.some(entry=>entry.branch===c.branch)).every(c=>c.local==='removed'&&c.remote==='removed'),JSON.stringify(removed));assert.equal(removed.candidates.find(c=>c.branch==='improvement/unmerged').local,'retained');
  for(const c of candidates)assert.equal(existsSync(c.worktreePath),false);

  // A ref moves at the worktree-removal boundary: remove the released worktree,
  // but preserve the changed branch and report that partial effect honestly.
  const raceBranch='improvement/race',racePath=join(dir,'race');run(root,['worktree','add','-b',raceBranch,racePath,T]);
  const moved=run(root,['commit-tree',run(root,['rev-parse',T+'^{tree}']),'-p',T,'-m','new use']);
  const raceCandidate={branch:raceBranch,worktreePath:realpathSync(racePath),expectedLocalTip:T,expectedRemoteTip:null,sourceKind:'owner-release',provenance:'released fixture candidate',operationId:'fixture-operation'};
  writeFileSync(file,JSON.stringify({...full,candidates:[raceCandidate]}));
  writeFileSync(join(tools,'git'),`#!/usr/bin/env node
const {spawnSync}=require('node:child_process');const args=process.argv.slice(2);
if(args.includes('get-url'))console.log('https://github.com/example/fixture.git');else{const r=spawnSync(${JSON.stringify(realGit)},args,{stdio:'inherit'});if(args.includes('remove')&&args.includes(${JSON.stringify(racePath)})&&r.status===0)spawnSync(${JSON.stringify(realGit)},['-C',${JSON.stringify(root)},'update-ref','refs/heads/improvement/race',${JSON.stringify(moved)},${JSON.stringify(T)}]);process.exit(r.status??1);}
`);
  const partial=invoke(['--branch',raceBranch,...releaseArgs]);assert.equal(partial.status,'partial');assert.equal(partial.candidates[0].worktreeRemoved,true);assert.equal(partial.candidates[0].local,'retained');assert.equal(run(root,['rev-parse','refs/heads/'+raceBranch]),moved);assert.equal(existsSync(racePath),false);
  // Restore the ordinary process adapter for subsequent independent checks.
  writeFileSync(join(tools,'git'),`#!/usr/bin/env node
const {spawnSync}=require('node:child_process');const args=process.argv.slice(2);if(args.includes('get-url'))console.log('https://github.com/example/fixture.git');else {const r=spawnSync(${JSON.stringify(realGit)},args,{stdio:'inherit'});process.exit(r.status??1);}
`);
  const remoteRaceBranch='improvement/remote-race',remoteRacePath=join(dir,'remote-race');run(root,['worktree','add','-b',remoteRaceBranch,remoteRacePath,T]);run(root,['push','origin',remoteRaceBranch]);
  const remoteMoved=run(root,['commit-tree',run(root,['rev-parse',T+'^{tree}']),'-p',T,'-m','remote writer']);run(root,['push','origin',remoteMoved+':refs/heads/fixture-holder']);
  writeFileSync(file,JSON.stringify({...full,candidates:[{branch:remoteRaceBranch,worktreePath:realpathSync(remoteRacePath),expectedLocalTip:T,expectedRemoteTip:T,sourceKind:'owner-release',provenance:'exact remote race fixture release',operationId:'fixture-operation'}]}));
  const normalGit=readFileSync(join(tools,'git'),'utf8');writeFileSync(join(tools,'git'),`#!/usr/bin/env node
const {spawnSync}=require('node:child_process');const a=process.argv.slice(2);if(a.includes('get-url'))console.log('https://github.com/example/fixture.git');else{if(a.includes(':refs/heads/improvement/remote-race')){const moved=spawnSync(${JSON.stringify(realGit)},['-C',${JSON.stringify(remote)},'update-ref','refs/heads/improvement/remote-race',${JSON.stringify(remoteMoved)},${JSON.stringify(T)}]);if(moved.status!==0)process.exit(1);}const r=spawnSync(${JSON.stringify(realGit)},a,{stdio:'inherit'});process.exit(r.status??1);}
`);
  const remotePartial=invoke(['--branch',remoteRaceBranch,...releaseArgs]);assert.equal(remotePartial.status,'partial',JSON.stringify(remotePartial));assert.equal(remotePartial.candidates[0].local,'removed');assert.equal(remotePartial.candidates[0].remote,'retained');assert.equal(remotePartial.candidates[0].observedRemoteTip,remoteMoved);assert.equal(run(remote,['rev-parse',remoteRaceBranch]),remoteMoved);writeFileSync(join(tools,'git'),normalGit);
  const absent=invoke(['--branch','improvement/a']);assert.equal(absent.candidates[0].local,'absent');assert.equal(absent.candidates[0].remote,'absent');
  for(const branch of ['main','archive/a','feature/a'])assert.equal(invoke(['--branch',branch]).candidates[0].reason,'excluded branch');
  // A caller-declared family adds eligibility only; every other guard still decides removal.
  const familyEntry=(branch,tip)=>{const path=join(dir,'family-'+branch.replace('/','-'));run(root,['worktree','add','-b',branch,path,T]);if(tip==='unmerged')run(path,['-c','user.name=T','-c','user.email=t@e','commit','--allow-empty','-m','unmerged']);return {branch,worktreePath:realpathSync(path),expectedLocalTip:run(path,['rev-parse','HEAD']),expectedRemoteTip:null,sourceKind:'owner-release',provenance:'fixture owner releases exact family candidate',operationId:'fixture-operation'};};
  const familyEntries=[familyEntry('job/x'),familyEntry('job/x2'),familyEntry('project/y'),familyEntry('job/z','unmerged')];
  writeFileSync(file,JSON.stringify({...full,candidates:familyEntries}));
  const prefixArgs=['--eligible-prefix','job/',...releaseArgs];
  const refExists=branch=>spawnSync('git',['-C',root,'rev-parse','--verify','--quiet','refs/heads/'+branch]).status===0;
  assert.equal(invoke(['--branch','job/x',...releaseArgs]).candidates[0].reason,'excluded branch');assert.equal(refExists('job/x'),true);
  assert.equal(invoke(['--branch','project/y',...prefixArgs]).candidates[0].reason,'excluded branch');assert.equal(refExists('project/y'),true);
  assert.match(invoke(['--branch','job/z',...prefixArgs]).candidates[0].reason,/not contained/u);assert.equal(refExists('job/z'),true);
  const familyOne=invoke(['--branch','job/x',...prefixArgs]);assert.equal(familyOne.code,0,JSON.stringify(familyOne));assert.equal(familyOne.candidates[0].local,'removed');assert.equal(refExists('job/x'),false);
  const familySweep=invoke(['--sweep',...prefixArgs]);assert.equal(familySweep.code,0,JSON.stringify(familySweep));
  assert.equal(familySweep.candidates.find(c=>c.branch==='job/x2').local,'removed');assert.equal(refExists('job/x2'),false);
  assert.match(familySweep.candidates.find(c=>c.branch==='job/z').reason,/not contained/u);assert.equal(familySweep.candidates.some(c=>c.branch==='project/y'),false);assert.equal(refExists('project/y'),true);
  // Completion keeps its own no-ff merge; local-only cleanup never publishes it.
  const completeBranch='change/completion',completePath=join(dir,'completion');run(root,['worktree','add','-b',completeBranch,completePath,T]);run(completePath,['-c','user.name=T','-c','user.email=t@e','commit','--allow-empty','-m','accepted/completed']);const C=run(completePath,['rev-parse','HEAD']);
  run(root,['-c','user.name=T','-c','user.email=t@e','merge','--no-ff','--no-edit',C]);const M=run(root,['rev-parse','HEAD']);assert.equal(run(root,['show','-s','--format=%P',M]),T+' '+C);
  writeFileSync(file,JSON.stringify({...full,candidates:[{branch:completeBranch,worktreePath:realpathSync(completePath),expectedLocalTip:C,expectedRemoteTip:null,sourceKind:'owner-release',provenance:'completed fixture released by owner',operationId:'fixture-operation'}]}));
  const local=invoke(['--branch',completeBranch,'--local-only','--integration-tip',M,'--default-branch','main',...releaseArgs]);assert.equal(local.code,0,JSON.stringify(local));assert.equal(local.candidates[0].local,'removed');assert.equal(run(remote,['rev-parse','main']),T);assert.equal(local.mode,'local-only');
  const nativePath=join(dir,'native'),nativeBranch='improvement/native';run(root,['worktree','add','-b',nativeBranch,nativePath,T]);
  const nativeEntry={branch:nativeBranch,worktreePath:realpathSync(nativePath),expectedLocalTip:T,expectedRemoteTip:null,sourceKind:'owner-release',provenance:'owner releases exact historical native candidate',operationId:'fixture-operation',nativeOwnership:{kind:'owner-native',provenance:'owner attests native ownership and no provider use'}};
  const nativeRelease={...full,candidates:[nativeEntry]};writeFileSync(file,JSON.stringify(nativeRelease));
  const nativeTools=join(dir,'native-tools');mkdirSync(nativeTools);symlinkSync(realGit,join(nativeTools,'git'));symlinkSync(process.execPath,join(nativeTools,'node'));
  const nativeEnv={...process.env,PATH:nativeTools+':/usr/bin:/bin'};for(const key of Object.keys(nativeEnv))if(key.startsWith('PASEO_'))delete nativeEnv[key];
  const localArgs=['--branch',nativeBranch,'--local-only','--integration-tip',M,'--default-branch','main',...releaseArgs];
  const withoutEvidence={...nativeEntry};delete withoutEvidence.nativeOwnership;writeFileSync(file,JSON.stringify({...nativeRelease,candidates:[withoutEvidence]}));assert.match(invoke(localArgs,nativeEnv).candidates[0].reason,/native ownership evidence/u);
  writeFileSync(file,JSON.stringify(nativeRelease));const badSignal={...nativeEnv,PASEO_AGENT_ID:'provider-signal'};assert.match(invoke(localArgs,badSignal).candidates[0].reason,/unavailable/u);
  const wrongIdentity={...nativeRelease,repository:realpathSync(neutral)};writeFileSync(file,JSON.stringify(wrongIdentity));assert.equal(invoke(localArgs,nativeEnv).reason,'release identity mismatch');
  writeFileSync(file,JSON.stringify(nativeRelease));assert.notEqual(invoke(localArgs.filter((_,i)=>i!==6&&i!==7),nativeEnv).code,0);
  run(root,['remote','rename','origin','upstream']);
  const nativeRemoved=invoke(localArgs,nativeEnv);assert.equal(nativeRemoved.code,0,JSON.stringify(nativeRemoved));assert.equal(nativeRemoved.candidates[0].local,'removed');assert.equal(existsSync(nativePath),false);assert.equal(run(remote,['rev-parse','main']),T);
  const creatorPath=join(dir,'native-creator'),creatorBranch='osgk/upgrade-native';run(root,['worktree','add','-b',creatorBranch,creatorPath,T]);
  const creatorEntry={...nativeEntry,branch:creatorBranch,worktreePath:realpathSync(creatorPath),sourceKind:'same-operation',creationIdentity:'current-fixture-created-native-worktree',endOfUse:true,nativeOwnership:{kind:'creator-native',provenance:'current creator native origin and end of use'}};
  writeFileSync(file,JSON.stringify({...nativeRelease,candidates:[creatorEntry]}));const creatorArgs=['--branch',creatorBranch,'--local-only','--integration-tip',M,'--default-branch','main',...releaseArgs];
  const missingEnd={...creatorEntry,endOfUse:false};writeFileSync(file,JSON.stringify({...nativeRelease,candidates:[missingEnd]}));assert.equal(invoke(creatorArgs,nativeEnv).candidates[0].local,'retained');writeFileSync(file,JSON.stringify({...nativeRelease,candidates:[creatorEntry]}));assert.equal(invoke(creatorArgs,nativeEnv).candidates[0].local,'removed');assert.equal(existsSync(creatorPath),false);
  // --target never erases the real startup checkout: launched from released A
  // with --target B, A's registration, ref, HEAD, index and files stay intact.
  const startupPath=join(dir,'startup'),startupBranch='improvement/startup';run(root,['worktree','add','-b',startupBranch,startupPath,M]);
  writeFileSync(file,JSON.stringify({...nativeRelease,candidates:[{...nativeEntry,branch:startupBranch,worktreePath:realpathSync(startupPath),expectedLocalTip:M}]}));
  const startupArgs=['--branch',startupBranch,'--local-only','--integration-tip',M,'--default-branch','main',...releaseArgs];
  const before=[run(startupPath,['rev-parse','HEAD']),run(startupPath,['ls-files','-s']),run(root,['worktree','list','--porcelain'])];
  const retained=invoke(startupArgs,nativeEnv,join(startupPath,'.'));assert.equal(retained.code,0,JSON.stringify(retained));assert.equal(retained.startupCheckout,realpathSync(startupPath));
  assert.match(retained.candidates[0].reason,/current primary/u);assert.equal(retained.candidates[0].local,'retained');assert.equal(retained.candidates[0].worktreeRemoved,undefined);
  assert.deepEqual([run(startupPath,['rev-parse','HEAD']),run(startupPath,['ls-files','-s']),run(root,['worktree','list','--porcelain'])],before);assert.equal(run(root,['rev-parse',startupBranch]),M);assert.equal(run(startupPath,['status','--porcelain']),'');
  // Outside-repository startup grants nothing and protects nothing extra.
  const outside=invoke(startupArgs,nativeEnv,dir);assert.equal(outside.startupCheckout,null);assert.equal(outside.candidates[0].local,'removed');assert.equal(existsSync(startupPath),false);
  rmSync(dir,{recursive:true});

});


test('published cleanup advances only a safe local default and never blocks on retention',()=>{
  const dir=mkdtempSync(join(tmpdir(),'osgk-local-default-')),remote=join(dir,'remote.git'),root=join(dir,'root'),neutral=join(dir,'neutral'),writer=join(dir,'writer'),tools=join(dir,'tools');mkdirSync(tools);
  const run=(cwd,args)=>{const r=spawnSync('git',args,{cwd,encoding:'utf8'});assert.equal(r.status,0,r.stderr);return r.stdout.trim();};
  run(dir,['init','--bare','--initial-branch=main',remote]);run(dir,['clone',remote,root]);
  writeFileSync(join(root,'tracked'),'base');run(root,['add','.']);run(root,['commit','-m','base']);const B=run(root,['rev-parse','HEAD']);run(root,['push','origin','main']);
  run(root,['worktree','add','-b','operator',neutral]);run(dir,['clone',remote,writer]);
  run(root,['remote','set-url','origin','https://github.com/example/fixture.git']);run(root,['config','url.'+remote+'.insteadOf','https://github.com/example/fixture.git']);
  const realGit=spawnSync('which',['git'],{encoding:'utf8'}).stdout.trim();
  const adapter=(extra='')=>{writeFileSync(join(tools,'git'),`#!/usr/bin/env node
const {spawnSync}=require('node:child_process');const args=process.argv.slice(2);
if(args.includes('get-url'))console.log('https://github.com/example/fixture.git');else{${extra}const r=spawnSync(${JSON.stringify(realGit)},args,{stdio:'inherit'});process.exit(r.status??1);}
`);chmodSync(join(tools,'git'),0o700);};adapter();
  const env={...process.env,PATH:tools+':'+process.env.PATH};
  const invoke=(extra=[],cwd=neutral,json=true)=>{const r=spawnSync(resolve('osgk'),['branch-cleanup','--target',neutral,'--sweep',...(json?['--json']:[]),...extra],{cwd,env,encoding:'utf8'});return json?{code:r.status,...JSON.parse(r.stdout).result}:r;};
  const check=(r,status,before,after,reason)=>{assert.equal(r.localDefault.status,status,JSON.stringify(r));assert.equal(r.localDefault.before,before);assert.equal(r.localDefault.after,after);assert.match(r.localDefault.reason,reason);return r;};
  const publish=(path)=>{if(path)writeFileSync(join(writer,path),'remote');run(writer,['add','.']);run(writer,['commit','--allow-empty','-m','advance']);const t=run(writer,['rev-parse','HEAD']);run(writer,['push','origin','main']);return t;};
  let T=publish();
  run(root,['checkout','-b','operator-primary']);
  check(invoke(),'advanced',B,T,/fast-forwarded/);assert.equal(run(root,['rev-parse','main']),T);
  run(root,['checkout','main']);writeFileSync(join(root,'untracked'),'preserve');const old=T;T=publish();
  check(invoke(),'advanced',old,T,/fast-forwarded/);assert.equal(readFileSync(join(root,'untracked'),'utf8'),'preserve');assert.equal(run(root,['rev-parse','HEAD']),T);
  check(invoke(),'current',T,T,/current/);
  run(root,['commit','--allow-empty','-m','local']);const local=run(root,['rev-parse','HEAD']);check(invoke(),'retained',local,local,/commits not in/);run(root,['reset','--hard',T]);
  const before=T;T=publish();writeFileSync(join(root,'tracked'),'dirty');check(invoke(),'retained',before,before,/uncommitted tracked/);assert.equal(readFileSync(join(root,'tracked'),'utf8'),'dirty');run(root,['restore','tracked']);
  writeFileSync(join(root,'.git','MERGE_HEAD'),T+'\n');check(invoke(),'retained',before,before,/operation in progress/);rmSync(join(root,'.git','MERGE_HEAD'));
  T=publish('collision');writeFileSync(join(root,'collision'),'private');check(invoke(),'retained',before,before,/files in the way/);assert.equal(run(root,['rev-parse','HEAD']),before);assert.equal(readFileSync(join(root,'collision'),'utf8'),'private');rmSync(join(root,'collision'));
  writeFileSync(join(root,'.git','info','exclude'),'collision\n');writeFileSync(join(root,'collision'),'ignored private');check(invoke(),'retained',before,before,/files in the way/);assert.equal(readFileSync(join(root,'collision'),'utf8'),'ignored private');rmSync(join(root,'collision'));
  check(invoke([],root),'retained',before,before,/invoking checkout/);
  const next=publish();run(writer,['commit','--allow-empty','-m','race']);const raced=run(writer,['rev-parse','HEAD']);
  adapter(`const fs=require('node:fs');if(args.includes('ls-remote')&&fs.existsSync(${JSON.stringify(join(dir,'fetched'))})){const n=Number(fs.readFileSync(${JSON.stringify(join(dir,'fetched'))},'utf8'));fs.writeFileSync(${JSON.stringify(join(dir,'fetched'))},String(n+1));if(n===1)spawnSync(${JSON.stringify(realGit)},['-C',${JSON.stringify(writer)},'push','origin','main'],{stdio:'ignore'});}if(args.includes('fetch'))fs.writeFileSync(${JSON.stringify(join(dir,'fetched'))},'0');`);
  check(invoke(),'retained',before,before,/default moved/);adapter();
  run(root,['checkout','operator-primary']);adapter(`if(args.includes('update-ref')){console.error('injected update failure');process.exit(1);}`);
  const failed=check(invoke(),'retained',before,before,/update failed or unverified.*run git merge --ff-only origin\/main/);adapter();
  const succeeded=check(invoke(),'advanced',before,raced,/fast-forwarded/);assert.equal(failed.status,succeeded.status);assert.equal(failed.code,succeeded.code);
  T=publish();check(invoke(['--dry-run']),'not-applicable',null,null,/inventory mode/);assert.equal(run(root,['rev-parse','main']),raced);
  const stopped=check(invoke(['--local-only','--integration-tip',B,'--default-branch','main']),'not-applicable',null,null,/local-only mode/);assert.equal(stopped.status,'stopped');
  assert.match(invoke([],neutral,false).stdout,/local default: advanced — fast-forwarded/);
  run(root,['branch','-D','main']);check(invoke(),'retained',null,null,/branch absent/);
  run(neutral,['checkout','-b','main',T]);check(invoke(),'current',T,T,/current/);const previous=T;T=publish();check(invoke(),'retained',previous,previous,/non-primary worktree/);
  rmSync(dir,{recursive:true,force:true});
});
