import './support/git-isolation.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync,rmSync,writeFileSync,chmodSync,existsSync,realpathSync,symlinkSync,renameSync,readFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {cleanupBranches,cleanupResult,eligibleBranch,parseCleanupArgs,validateEligiblePrefix} from '../.openspec-kit/lib/branch-cleanup.mjs';
import {gitFixture,checkout,run,realGit,writeGitStandIn,FIXTURE_URL} from './support/git-template.mjs';
import { paseoScript, paseoEmpty, write, release, entry, released } from './support/branch-cleanup-fixture.mjs';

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
