import './support/git-isolation.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync,rmSync,writeFileSync,chmodSync,existsSync,realpathSync,symlinkSync,renameSync,readFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {cleanupBranches,cleanupResult,eligibleBranch,parseCleanupArgs,validateEligiblePrefix} from '../.openspec-kit/lib/branch-cleanup.mjs';
import {gitFixture,checkout,run,realGit,writeGitStandIn,FIXTURE_URL} from './support/git-template.mjs';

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

// ---- stand-ins for the tools around Git (not for Git itself) ----
// The commands under test ask the external tools only for fixed answers. `git`
// is a shell script (see tests/support/git-template.mjs); `paseo` is one too.
const paseoScript=text=>`#!/bin/sh\n${text}\n`;
const paseoEmpty=paseoScript("echo '[]'");
function write(file,body){writeFileSync(file,body);chmodSync(file,0o700);}
const ghScript=`#!/usr/bin/env node
const endpoint=process.argv.at(-1);let value;
if(endpoint.includes('/rules/branches/'))value=[[]];else if(endpoint.includes('/branches/'))value={name:decodeURIComponent(endpoint.split('/branches/')[1]),protected:false};else if(endpoint.includes('/pulls?'))value=[];else value={full_name:'example/fixture',allow_merge_commit:true,delete_branch_on_merge:false};console.log(JSON.stringify(value));
`;

// One cleanup invocation: through the real root command (`cli`), or in this
// process (`invoke`) with the same environment and working directory the child
// would have had. Both return {code, ...result}.
function toolbox(t,{release}={}){
  const fx=gitFixture(t),{dir,remote,work:root}=fx;
  const neutral=join(dir,'neutral'),tools=join(dir,'tools');
  mkdirSync(tools);
  run(root,['worktree','add','-b','operator',neutral]);
  const paseo=join(tools,'paseo');write(paseo,paseoEmpty);
  writeGitStandIn(tools);write(join(tools,'gh'),ghScript);
  const env={...process.env,PASEO_CLI:paseo,PATH:tools+':'+process.env.PATH};
  const argv=args=>['--target',neutral,'--json',...args];
  const cli=(args,selectedEnv=env,cwd)=>{const r=spawnSync(resolve('osgk'),['branch-cleanup',...argv(args)],{encoding:'utf8',env:selectedEnv,cwd});return {code:r.status,...JSON.parse(r.stdout).result};};
  const invoke=async(args,selectedEnv=env,cwd=process.cwd(),target)=>{
    const savedEnv={...process.env},savedCwd=process.cwd();
    try{
      for(const key of Object.keys(process.env))delete process.env[key];
      Object.assign(process.env,selectedEnv);process.chdir(cwd);
      let result;try{result=await cleanupBranches(parseCleanupArgs(argv(args),cwd));}catch(error){result=cleanupResult({},error.message);}
      return {code:['stopped','partial'].includes(result.status)?1:0,...JSON.parse(JSON.stringify(result))};
    }finally{
      process.chdir(savedCwd);for(const key of Object.keys(process.env))delete process.env[key];Object.assign(process.env,savedEnv);
    }
  };
  return {fx,dir,remote,root,neutral,tools,paseo,env,cli,invoke,gh:join(tools,'gh')};
}
const release=(ctx,candidates,extra={})=>({repository:realpathSync(ctx.root),commonDirectory:realpathSync(join(ctx.root,'.git')),operationId:'fixture-operation',candidates,...extra});
const entry=(branch,path,tip,extra={})=>({branch,worktreePath:realpathSync(path),expectedLocalTip:tip,expectedRemoteTip:null,sourceKind:'owner-release',provenance:'fixture owner releases exact candidate with no dependency/recovery need',operationId:'fixture-operation',...extra});
const releaseArgs=['--release-file','RELEASE','--operation-id','fixture-operation'];

// The five eligible families, each a pushed worktree on the manually merged tip.
function released(t){
  const ctx=toolbox(t),{dir,root,neutral}=ctx;
  const originalBase=ctx.fx.base;
  run(root,['checkout','-b','manual-topic']);writeFileSync(join(root,'manual-packet'),'real topic content');run(root,['add','manual-packet']);run(root,['commit','-m','manual topic']);
  const manualTip=run(root,['rev-parse','HEAD']);run(root,['checkout','main']);run(root,['merge','--no-ff','--no-edit',manualTip]);
  const T=run(root,['rev-parse','HEAD']);assert.equal(run(root,['show','-s','--format=%P',T]),originalBase+' '+manualTip);run(root,['push','origin','main']);
  const candidates=[];
  for(const [i,branch] of ['improvement/a','roadmap/a','change/a','osgk/upgrade-a','osgk/install-a'].entries()){
    const path=join(dir,'candidate-'+i);run(root,['worktree','add','-b',branch,path,manualTip]);run(root,['push','origin',branch]);
    candidates.push(entry(branch,path,manualTip,{expectedRemoteTip:manualTip}));
  }
  const common=realpathSync(join(root,'.git')),file=join(dir,'release.json');
  const full=release(ctx,candidates);writeFileSync(file,JSON.stringify(full));
  const args=['--release-file',file,'--operation-id','fixture-operation'];
  const reason=async(branch='improvement/a',extra=[])=>(await ctx.invoke(['--branch',branch,...args,...extra])).candidates[0].reason;
  return {...ctx,manualTip,T,candidates,common,file,full,args,reason,heldPath:candidates[0].worktreePath,neutral};
}

test('cleanup retains every candidate without a current exact release',async t=>{
  const s=released(t);
  const inventory=s.cli(['--sweep','--dry-run']);assert.equal(inventory.code,0);assert.equal(inventory.candidates.length,5);assert.ok(inventory.candidates.every(c=>c.local==='retained'));
  const missing=await s.invoke(['--branch','improvement/a']);assert.match(missing.candidates[0].reason,/release/u);assert.ok(existsSync(s.candidates[0].worktreePath));
  const stale=await s.invoke(['--branch','improvement/a','--release-file',s.file,'--operation-id','other-operation']);assert.match(stale.candidates[0].reason,/release/u);
  // Withheld release remains decisive even for a clean contained candidate.
  writeFileSync(s.file,JSON.stringify(release(s,s.candidates.slice(1))));
  assert.match(await s.reason(),/release/u);
});

test('cleanup retains a released worktree that holds recovery state, a lock, a Paseo claim, or a current checkout',async t=>{
  const s=released(t),{root,neutral,heldPath,candidates,T,dir,paseo}=s;
  writeFileSync(join(heldPath,'untracked'),'recovery');assert.match(await s.reason(),/recovery/u);
  run(heldPath,['clean','-f','--','untracked']);
  run(root,['worktree','lock',heldPath]);assert.match(await s.reason(),/locked/u);run(root,['worktree','unlock',heldPath]);
  write(paseo,paseoScript("echo '"+JSON.stringify([{workspaceId:'held',cwd:heldPath}])+"'"));assert.match(await s.reason(),/Paseo-held/u);
  write(paseo,paseoScript('exit 1'));assert.match(await s.reason(),/unavailable/u);
  write(paseo,paseoScript('echo invalid-json'));assert.match(await s.reason(),/malformed/u);
  write(paseo,paseoEmpty);
  run(heldPath,['config','--local','core.excludesFile',join(dir,'ignore')]);writeFileSync(join(dir,'ignore'),'ignored-recovery\n');writeFileSync(join(heldPath,'ignored-recovery'),'recover');assert.match(await s.reason(),/recovery/u);
  run(heldPath,['clean','-fX','--','ignored-recovery']);
  run(heldPath,['merge','--no-ff','--no-commit',T]);assert.match(await s.reason(),/active Git operation/u);run(heldPath,['merge','--abort']);
  const primaryBranch='improvement/primary';run(root,['checkout','-b',primaryBranch,T]);
  writeFileSync(s.file,JSON.stringify({...s.full,candidates:[{...candidates[0],branch:primaryBranch,worktreePath:realpathSync(root),expectedLocalTip:T,expectedRemoteTip:null}]}));assert.match(await s.reason(primaryBranch),/current primary/u);run(root,['checkout','main']);run(root,['branch','-d',primaryBranch]);
  const currentBranch='improvement/current';run(neutral,['checkout','-b',currentBranch,T]);writeFileSync(s.file,JSON.stringify({...s.full,candidates:[{...candidates[0],branch:currentBranch,worktreePath:realpathSync(neutral),expectedLocalTip:T,expectedRemoteTip:null}]}));assert.match(await s.reason(currentBranch),/current primary/u);
  writeFileSync(s.file,JSON.stringify(s.full));
  const missingPath=heldPath+'-temporarily-missing';renameSync(heldPath,missingPath);assert.match(await s.reason(),/missing or prunable/u);renameSync(missingPath,heldPath);
});

test('cleanup retains a candidate whose worktree identity, tip or remote policy is not exact',async t=>{
  const s=released(t),{root,dir,heldPath,manualTip,T,gh}=s;
  const duplicatePath=join(dir,'duplicate');run(root,['worktree','add','--detach',duplicatePath,manualTip]);run(duplicatePath,['symbolic-ref','HEAD','refs/heads/improvement/a']);assert.match(await s.reason(),/ambiguous worktree/u);run(duplicatePath,['symbolic-ref','HEAD','refs/heads/operator']);run(duplicatePath,['checkout','--detach',manualTip]);run(root,['worktree','remove',duplicatePath]);
  const nestedPath=join(heldPath,'nested');run(root,['worktree','add','-b','improvement/nested',nestedPath,manualTip]);assert.match(await s.reason(),/nested or foreign/u);run(root,['worktree','remove',nestedPath]);run(root,['branch','-d','improvement/nested']);
  const foreignPath=join(dir,'foreign');run(dir,['init',foreignPath]);run(foreignPath,['commit','--allow-empty','-m','foreign']);const gitPointer=readFileSync(join(heldPath,'.git'),'utf8');writeFileSync(join(heldPath,'.git'),'gitdir: '+join(foreignPath,'.git')+'\n');assert.match(await s.reason(),/foreign repository/u);writeFileSync(join(heldPath,'.git'),gitPointer);
  const admin=run(heldPath,['rev-parse','--absolute-git-dir']),adminBackup=join(dir,'detached-admin');renameSync(admin,adminBackup);assert.match(await s.reason(),/release/u);renameSync(adminBackup,admin);
  const unmergedPath=join(dir,'unmerged');run(root,['worktree','add','-b','improvement/unmerged',unmergedPath,T]);run(unmergedPath,['commit','--allow-empty','-m','unmerged']);assert.match(await s.reason('improvement/unmerged'),/not contained/u);
  run(heldPath,['commit','--allow-empty','-m','divergent']);assert.match(await s.reason(),/divergent/u);run(root,['update-ref','refs/heads/improvement/a',manualTip]);
  const originalGh=readFileSync(gh,'utf8');
  writeFileSync(gh,originalGh.replace('protected:false','protected:true'));assert.match(await s.reason(),/protection or intake/u);
  writeFileSync(gh,originalGh.replace("value=[];else value=","value=[{number:1}];else value="));assert.match(await s.reason(),/protection or intake/u);
});

test('cleanup removes exactly the released manual merges and keeps the unmerged branch',async t=>{
  const s=released(t),{root,dir,T}=s;
  const unmergedPath=join(dir,'unmerged');run(root,['worktree','add','-b','improvement/unmerged',unmergedPath,T]);run(unmergedPath,['commit','--allow-empty','-m','unmerged']);
  const removed=s.cli(['--sweep',...s.args]);assert.equal(removed.code,0,JSON.stringify(removed));
  assert.ok(removed.candidates.filter(c=>s.candidates.some(entry=>entry.branch===c.branch)).every(c=>c.local==='removed'&&c.remote==='removed'),JSON.stringify(removed));
  assert.equal(removed.candidates.find(c=>c.branch==='improvement/unmerged').local,'retained');
  for(const c of s.candidates)assert.equal(existsSync(c.worktreePath),false);
});

test('a ref that moves at the removal boundary is preserved and reported as a partial effect',async t=>{
  const s=released(t),{root,dir,remote,tools,T,gh}=s;
  // Local: the ref moves when the released worktree is removed.
  const raceBranch='improvement/race',racePath=join(dir,'race');run(root,['worktree','add','-b',raceBranch,racePath,T]);
  const moved=run(root,['commit-tree',run(root,['rev-parse',T+'^{tree}']),'-p',T,'-m','new use']);
  writeFileSync(s.file,JSON.stringify(release(s,[entry(raceBranch,racePath,T)])));
  writeGitStandIn(tools,{after:`case " $* " in *" remove ${racePath} "*) if [ $status -eq 0 ]; then '${realGit}' -C '${root}' update-ref refs/heads/improvement/race '${moved}' '${T}'; fi;; esac`});
  const partial=await s.invoke(['--branch',raceBranch,...s.args]);assert.equal(partial.status,'partial',JSON.stringify(partial));assert.equal(partial.candidates[0].worktreeRemoved,true);assert.equal(partial.candidates[0].local,'retained');assert.equal(run(root,['rev-parse','refs/heads/'+raceBranch]),moved);assert.equal(existsSync(racePath),false);
  // Remote: the remote ref moves just before the guarded delete.
  const remoteRaceBranch='improvement/remote-race',remoteRacePath=join(dir,'remote-race');run(root,['worktree','add','-b',remoteRaceBranch,remoteRacePath,T]);run(root,['push','origin',remoteRaceBranch]);
  const remoteMoved=run(root,['commit-tree',run(root,['rev-parse',T+'^{tree}']),'-p',T,'-m','remote writer']);run(root,['push','origin',remoteMoved+':refs/heads/fixture-holder']);
  writeFileSync(s.file,JSON.stringify(release(s,[entry(remoteRaceBranch,remoteRacePath,T,{expectedRemoteTip:T,provenance:'exact remote race fixture release'})])));
  writeGitStandIn(tools,{before:`case " $* " in *":refs/heads/improvement/remote-race"*) '${realGit}' -C '${remote}' update-ref refs/heads/improvement/remote-race '${remoteMoved}' '${T}' || exit 1;; esac`});
  const remotePartial=await s.invoke(['--branch',remoteRaceBranch,...s.args]);assert.equal(remotePartial.status,'partial',JSON.stringify(remotePartial));assert.equal(remotePartial.candidates[0].local,'removed');assert.equal(remotePartial.candidates[0].remote,'retained');assert.equal(remotePartial.candidates[0].observedRemoteTip,remoteMoved);assert.equal(run(remote,['rev-parse',remoteRaceBranch]),remoteMoved);
  writeGitStandIn(tools);
  // An absent branch is reported absent, and excluded branches are refused.
  const absent=await s.invoke(['--branch','improvement/a']);assert.equal(absent.candidates[0].local,'retained');
  const none=await s.invoke(['--branch','improvement/never-created']);assert.equal(none.candidates[0].local,'absent');assert.equal(none.candidates[0].remote,'absent');
  for(const branch of ['main','archive/a','feature/a'])assert.equal((await s.invoke(['--branch',branch])).candidates[0].reason,'excluded branch');
  void gh;
});

test('a caller-declared family adds eligibility only; every other guard still decides removal',async t=>{
  const s=released(t),{root,dir,T}=s;
  const familyEntry=(branch,tip)=>{const path=join(dir,'family-'+branch.replace('/','-'));run(root,['worktree','add','-b',branch,path,T]);if(tip==='unmerged')run(path,['commit','--allow-empty','-m','unmerged']);return entry(branch,path,run(path,['rev-parse','HEAD']),{provenance:'fixture owner releases exact family candidate'});};
  const familyEntries=[familyEntry('job/x'),familyEntry('job/x2'),familyEntry('project/y'),familyEntry('job/z','unmerged')];
  writeFileSync(s.file,JSON.stringify(release(s,familyEntries)));
  const prefixArgs=['--eligible-prefix','job/',...s.args];
  const refExists=branch=>spawnSync('git',['-C',root,'rev-parse','--verify','--quiet','refs/heads/'+branch]).status===0;
  assert.equal((await s.invoke(['--branch','job/x',...s.args])).candidates[0].reason,'excluded branch');assert.equal(refExists('job/x'),true);
  assert.equal((await s.invoke(['--branch','project/y',...prefixArgs])).candidates[0].reason,'excluded branch');assert.equal(refExists('project/y'),true);
  assert.match((await s.invoke(['--branch','job/z',...prefixArgs])).candidates[0].reason,/not contained/u);assert.equal(refExists('job/z'),true);
  const familyOne=await s.invoke(['--branch','job/x',...prefixArgs]);assert.equal(familyOne.code,0,JSON.stringify(familyOne));assert.equal(familyOne.candidates[0].local,'removed');assert.equal(refExists('job/x'),false);
  const familySweep=await s.invoke(['--sweep',...prefixArgs]);assert.equal(familySweep.code,0,JSON.stringify(familySweep));
  assert.equal(familySweep.candidates.find(c=>c.branch==='job/x2').local,'removed');assert.equal(refExists('job/x2'),false);
  assert.match(familySweep.candidates.find(c=>c.branch==='job/z').reason,/not contained/u);assert.equal(familySweep.candidates.some(c=>c.branch==='project/y'),false);assert.equal(refExists('project/y'),true);
});

// Completion-style local-only cleanup: no remote is read or written.
test('local-only cleanup keeps the completion merge local and never publishes it',async t=>{
  const s=released(t),{root,dir,remote,T}=s;
  const completeBranch='change/completion',completePath=join(dir,'completion');run(root,['worktree','add','-b',completeBranch,completePath,T]);run(completePath,['commit','--allow-empty','-m','accepted/completed']);const C=run(completePath,['rev-parse','HEAD']);
  run(root,['merge','--no-ff','--no-edit',C]);const M=run(root,['rev-parse','HEAD']);assert.equal(run(root,['show','-s','--format=%P',M]),T+' '+C);
  writeFileSync(s.file,JSON.stringify(release(s,[entry(completeBranch,completePath,C,{provenance:'completed fixture released by owner'})])));
  const local=s.cli(['--branch',completeBranch,'--local-only','--integration-tip',M,'--default-branch','main',...s.args]);assert.equal(local.code,0,JSON.stringify(local));assert.equal(local.candidates[0].local,'removed');assert.equal(run(remote,['rev-parse','main']),T);assert.equal(local.mode,'local-only');
});

// Native ownership: the environment has no Paseo launcher, so only owner or
// creator evidence in the release can establish who owns the worktree.
function nativeScene(t){
  const s=released(t),{root,dir,T}=s;
  const nativeTools=join(dir,'native-tools');mkdirSync(nativeTools);symlinkSync(realGit,join(nativeTools,'git'));symlinkSync(process.execPath,join(nativeTools,'node'));
  const nativeEnv={...process.env,PATH:nativeTools+':/usr/bin:/bin'};for(const key of Object.keys(nativeEnv))if(key.startsWith('PASEO_'))delete nativeEnv[key];
  const nativeEntry=(branch,path,tip,extra={})=>entry(branch,path,tip,{provenance:'owner releases exact historical native candidate',nativeOwnership:{kind:'owner-native',provenance:'owner attests native ownership and no provider use'},...extra});
  const localArgs=branch=>['--branch',branch,'--local-only','--integration-tip',T,'--default-branch','main',...s.args];
  return {...s,nativeEnv,nativeEntry,localArgs};
}
test('native ownership evidence is required and exact for a release without a Paseo launcher',async t=>{
  const s=nativeScene(t),{root,dir,T,neutral,remote}=s;
  const nativePath=join(dir,'native'),nativeBranch='improvement/native';run(root,['worktree','add','-b',nativeBranch,nativePath,T]);
  const nativeEntry=s.nativeEntry(nativeBranch,nativePath,T),nativeRelease=release(s,[nativeEntry]);
  const localArgs=s.localArgs(nativeBranch);
  const withoutEvidence={...nativeEntry};delete withoutEvidence.nativeOwnership;writeFileSync(s.file,JSON.stringify(release(s,[withoutEvidence])));assert.match((await s.invoke(localArgs,s.nativeEnv)).candidates[0].reason,/native ownership evidence/u);
  writeFileSync(s.file,JSON.stringify(nativeRelease));const badSignal={...s.nativeEnv,PASEO_AGENT_ID:'provider-signal'};assert.match((await s.invoke(localArgs,badSignal)).candidates[0].reason,/unavailable/u);
  writeFileSync(s.file,JSON.stringify({...nativeRelease,repository:realpathSync(neutral)}));assert.equal((await s.invoke(localArgs,s.nativeEnv)).reason,'release identity mismatch');
  writeFileSync(s.file,JSON.stringify(nativeRelease));assert.notEqual((await s.invoke(localArgs.filter((_,i)=>i!==6&&i!==7),s.nativeEnv)).code,0);
  run(root,['remote','rename','origin','upstream']);
  const nativeRemoved=await s.invoke(localArgs,s.nativeEnv);assert.equal(nativeRemoved.code,0,JSON.stringify(nativeRemoved));assert.equal(nativeRemoved.candidates[0].local,'removed');assert.equal(existsSync(nativePath),false);assert.equal(run(remote,['rev-parse','main']),T);
});
test('creator-native ownership needs the creator end-of-use evidence',async t=>{
  const s=nativeScene(t),{root,dir,T}=s;
  const creatorPath=join(dir,'native-creator'),creatorBranch='osgk/upgrade-native';run(root,['worktree','add','-b',creatorBranch,creatorPath,T]);
  const creatorEntry=s.nativeEntry(creatorBranch,creatorPath,T,{sourceKind:'same-operation',creationIdentity:'current-fixture-created-native-worktree',endOfUse:true,nativeOwnership:{kind:'creator-native',provenance:'current creator native origin and end of use'}});
  const creatorArgs=s.localArgs(creatorBranch);
  writeFileSync(s.file,JSON.stringify(release(s,[{...creatorEntry,endOfUse:false}])));assert.equal((await s.invoke(creatorArgs,s.nativeEnv)).candidates[0].local,'retained');
  writeFileSync(s.file,JSON.stringify(release(s,[creatorEntry])));assert.equal((await s.invoke(creatorArgs,s.nativeEnv)).candidates[0].local,'removed');assert.equal(existsSync(creatorPath),false);
});
test('--target never erases the real startup checkout',async t=>{
  // Launched from released A with --target B, A's registration, ref, HEAD, index and files stay intact.
  const s=nativeScene(t),{root,dir,T}=s;
  const startupPath=join(dir,'startup'),startupBranch='improvement/startup';run(root,['worktree','add','-b',startupBranch,startupPath,T]);
  writeFileSync(s.file,JSON.stringify(release(s,[s.nativeEntry(startupBranch,startupPath,T)])));
  const startupArgs=s.localArgs(startupBranch);
  const before=[run(startupPath,['rev-parse','HEAD']),run(startupPath,['ls-files','-s']),run(root,['worktree','list','--porcelain'])];
  const retained=await s.invoke(startupArgs,s.nativeEnv,join(startupPath,'.'));assert.equal(retained.code,0,JSON.stringify(retained));assert.equal(retained.startupCheckout,realpathSync(startupPath));
  assert.match(retained.candidates[0].reason,/current primary/u);assert.equal(retained.candidates[0].local,'retained');assert.equal(retained.candidates[0].worktreeRemoved,undefined);
  assert.deepEqual([run(startupPath,['rev-parse','HEAD']),run(startupPath,['ls-files','-s']),run(root,['worktree','list','--porcelain'])],before);assert.equal(run(root,['rev-parse',startupBranch]),T);assert.equal(run(startupPath,['status','--porcelain']),'');
  // Outside-repository startup grants nothing and protects nothing extra.
  const outside=await s.invoke(startupArgs,s.nativeEnv,dir);assert.equal(outside.startupCheckout,null);assert.equal(outside.candidates[0].local,'removed');assert.equal(existsSync(startupPath),false);
});

test('published cleanup advances only a safe local default and never blocks on retention',async t=>{
  const fx=gitFixture(t),{dir,remote,work:root}=fx,neutral=join(dir,'neutral'),tools=join(dir,'tools'),fetched=join(dir,'fetched');mkdirSync(tools);
  const B=fx.base;
  run(root,['worktree','add','-b','operator',neutral]);const writer=checkout(fx,'writer');
  const adapter=(before='')=>writeGitStandIn(tools,{before});adapter();
  const env={...process.env,PATH:tools+':'+process.env.PATH};
  const argv=(extra,json)=>['--target',neutral,'--sweep',...(json?['--json']:[]),...extra];
  const invoke=async(extra=[],cwd=neutral)=>{
    const savedEnv={...process.env},savedCwd=process.cwd();
    try{
      for(const key of Object.keys(process.env))delete process.env[key];
      Object.assign(process.env,env);process.chdir(cwd);
      let result;try{result=await cleanupBranches(parseCleanupArgs(argv(extra,true),cwd));}catch(error){result=cleanupResult({},error.message);}
      return {code:['stopped','partial'].includes(result.status)?1:0,...JSON.parse(JSON.stringify(result))};
    }finally{process.chdir(savedCwd);for(const key of Object.keys(process.env))delete process.env[key];Object.assign(process.env,savedEnv);}
  };
  const text=()=>spawnSync(resolve('osgk'),['branch-cleanup',...argv([],false)],{cwd:neutral,env,encoding:'utf8'});
  const check=(r,status,before,after,reason)=>{assert.equal(r.localDefault.status,status,JSON.stringify(r));assert.equal(r.localDefault.before,before);assert.equal(r.localDefault.after,after);assert.match(r.localDefault.reason,reason);return r;};
  const publish=(path)=>{if(path)writeFileSync(join(writer,path),'remote');run(writer,['add','.']);run(writer,['commit','--allow-empty','-m','advance']);const tip=run(writer,['rev-parse','HEAD']);run(writer,['push','origin','main']);return tip;};
  let T=publish();
  run(root,['checkout','-b','operator-primary']);
  check(await invoke(),'advanced',B,T,/fast-forwarded/);assert.equal(run(root,['rev-parse','main']),T);
  run(root,['checkout','main']);writeFileSync(join(root,'untracked'),'preserve');const old=T;T=publish();
  check(await invoke(),'advanced',old,T,/fast-forwarded/);assert.equal(readFileSync(join(root,'untracked'),'utf8'),'preserve');assert.equal(run(root,['rev-parse','HEAD']),T);
  check(await invoke(),'current',T,T,/current/);
  run(root,['commit','--allow-empty','-m','local']);const local=run(root,['rev-parse','HEAD']);check(await invoke(),'retained',local,local,/commits not in/);run(root,['reset','--hard',T]);
  const before=T;T=publish();writeFileSync(join(root,'tracked'),'dirty');check(await invoke(),'retained',before,before,/uncommitted tracked/);assert.equal(readFileSync(join(root,'tracked'),'utf8'),'dirty');run(root,['restore','tracked']);
  writeFileSync(join(root,'.git','MERGE_HEAD'),T+'\n');check(await invoke(),'retained',before,before,/operation in progress/);rmSync(join(root,'.git','MERGE_HEAD'));
  T=publish('collision');writeFileSync(join(root,'collision'),'private');check(await invoke(),'retained',before,before,/files in the way/);assert.equal(run(root,['rev-parse','HEAD']),before);assert.equal(readFileSync(join(root,'collision'),'utf8'),'private');rmSync(join(root,'collision'));
  writeFileSync(join(root,'.git','info','exclude'),'collision\n');writeFileSync(join(root,'collision'),'ignored private');check(await invoke(),'retained',before,before,/files in the way/);assert.equal(readFileSync(join(root,'collision'),'utf8'),'ignored private');rmSync(join(root,'collision'));
  check(await invoke([],root),'retained',before,before,/invoking checkout/);
  const next=publish();run(writer,['commit','--allow-empty','-m','race']);const raced=run(writer,['rev-parse','HEAD']);
  adapter(`if [ -f '${fetched}' ] && [ "$(printf %s "$*" | grep -c ls-remote)" -gt 0 ]; then n=$(cat '${fetched}'); echo $((n+1)) > '${fetched}'; if [ "$n" = 1 ]; then '${realGit}' -C '${writer}' push origin main >/dev/null 2>&1; fi; fi
case " $* " in *" fetch "*) echo 0 > '${fetched}';; esac`);
  check(await invoke(),'retained',before,before,/default moved/);adapter();
  run(root,['checkout','operator-primary']);adapter(`case " $* " in *" update-ref "*) echo 'injected update failure' >&2; exit 1;; esac`);
  const failed=check(await invoke(),'retained',before,before,/update failed or unverified.*run git merge --ff-only origin\/main/);adapter();
  const succeeded=check(await invoke(),'advanced',before,raced,/fast-forwarded/);assert.equal(failed.status,succeeded.status);assert.equal(failed.code,succeeded.code);
  T=publish();check(await invoke(['--dry-run']),'not-applicable',null,null,/inventory mode/);assert.equal(run(root,['rev-parse','main']),raced);
  const stopped=check(await invoke(['--local-only','--integration-tip',B,'--default-branch','main']),'not-applicable',null,null,/local-only mode/);assert.equal(stopped.status,'stopped');
  assert.match(text().stdout,/local default: advanced — fast-forwarded/);
  run(root,['branch','-D','main']);check(await invoke(),'retained',null,null,/branch absent/);
  run(neutral,['checkout','-b','main',T]);check(await invoke(),'current',T,T,/current/);const previous=T;T=publish();check(await invoke(),'retained',previous,previous,/non-primary worktree/);
});

test('a Git fixture copy pushes to its own remote and cannot reach another copy or the template',t=>{
  const a=gitFixture(t),b=gitFixture(t);
  assert.notEqual(a.remote,b.remote);
  run(a.work,['commit','--allow-empty','-m','only in a']);const tip=run(a.work,['rev-parse','HEAD']);run(a.work,['push','origin','main']);
  assert.equal(run(a.remote,['rev-parse','main']),tip);assert.equal(run(b.remote,['rev-parse','main']),b.base);
  assert.equal(run(a.work,['config','--get','remote.origin.url']),FIXTURE_URL);
  assert.match(run(a.work,['config','--get-regexp','^url\\.']),new RegExp('^url\\.'+a.remote.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\.insteadof '));
});
