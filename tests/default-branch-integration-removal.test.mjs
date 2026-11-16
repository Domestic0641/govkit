import './support/git-isolation.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, chmodSync,realpathSync,existsSync,rmSync,rmdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve, dirname} from 'node:path';
import {spawnSync} from 'node:child_process';
import {guardedPush, parseIntegrationArgs} from '../.openspec-kit/lib/integrate.mjs';
import {gitFixture, run as gitRun, realGit, writeGitStandIn} from './support/git-template.mjs';
import { paseoStandIn, scene } from './support/default-branch-fixture.mjs';

test('a released source is removed after a verified integration, for each reviewed packet family', t => {
  const {fx, dir, tools, remote, caller, run, B: raceT} = scene(t);
  const releasedPath=join(dir,'released-source');run(caller,['worktree','add','-b','improvement/released',releasedPath,raceT]);writeFileSync(join(releasedPath,'released'),'released\n');run(releasedPath,['add','released']);run(releasedPath,['commit','-m','released']);const releasedH=run(releasedPath,['rev-parse','HEAD']);
  const releaseFile=join(dir,'release.json');writeFileSync(releaseFile,JSON.stringify({repository:realpathSync(caller),commonDirectory:realpathSync(join(caller,'.git')),operationId:'integration-fixture',candidates:[{branch:'improvement/released',worktreePath:realpathSync(releasedPath),expectedLocalTip:releasedH,expectedRemoteTip:null,sourceKind:'same-operation',creationIdentity:'fixture-created-source',endOfUse:true,provenance:'fixture creator end of use',operationId:'integration-fixture'}]}));
  paseoStandIn(tools);chmodSync(join(tools,'paseo'),0o700);
  const cleanResult=JSON.parse(spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch','improvement/released','--tip',releasedH,'--base',raceT,'--expected-default',raceT,'--path','released','--release-file',releaseFile,'--operation-id','integration-fixture','--json'],{encoding:'utf8',env:{...process.env,PASEO_CLI:join(tools,'paseo'),PATH:tools+':'+process.env.PATH}}).stdout).result;
  assert.equal(cleanResult.status,'integrated',JSON.stringify(cleanResult));assert.equal(cleanResult.cleanup.candidates[0].local,'removed');assert.equal(existsSync(releasedPath),false);
  let afterClean=cleanResult.mergeTip;
  for(const [branch,path] of [['improvement/capture','improvements/features/capture/improvement.md'],['roadmap/reviewed','roadmaps/reviewed/roadmap.md']]){
    const source=join(dir,branch.replaceAll('/','-'));run(caller,['worktree','add','-b',branch,source,afterClean]);mkdirSync(join(source,path.slice(0,path.lastIndexOf('/'))),{recursive:true});writeFileSync(join(source,path),'approved fixture substance\n');run(source,['add','--',path]);run(source,['commit','-m','reviewed scoped packet']);const tip=run(source,['rev-parse','HEAD']);
    writeFileSync(releaseFile,JSON.stringify({repository:realpathSync(caller),commonDirectory:realpathSync(join(caller,'.git')),operationId:'integration-fixture',candidates:[{branch,worktreePath:realpathSync(source),expectedLocalTip:tip,expectedRemoteTip:null,sourceKind:'owner-release',provenance:'fixture owner approved exact reviewed packet and release',operationId:'integration-fixture'}]}));
    const journey=JSON.parse(spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch',branch,'--tip',tip,'--base',afterClean,'--expected-default',afterClean,'--path',path,'--release-file',releaseFile,'--operation-id','integration-fixture','--json'],{encoding:'utf8',env:{...process.env,PASEO_CLI:join(tools,'paseo'),PATH:tools+':'+process.env.PATH}}).stdout).result;
    assert.equal(journey.status,'integrated',JSON.stringify(journey));assert.equal(run(remote,['show','-s','--format=%P',journey.mergeTip]),afterClean+' '+tip);assert.equal(journey.cleanup.candidates[0].local,'removed');assert.equal(existsSync(source),false);assert.equal(run(remote,['show',journey.mergeTip+':'+path]),'approved fixture substance');afterClean=journey.mergeTip;
  }
});

test('a push that reports failure after the real push is resolved by read-back, not a second push', t => {
  const {fx, dir, tools, remote, caller, run, B: advanced} = scene(t);
  run(caller,['checkout','-b','improvement/ambiguous',advanced]);writeFileSync(join(caller,'ambiguous'),'value\n');run(caller,['add','ambiguous']);run(caller,['commit','-m','ambiguous']);const ambiguousH=run(caller,['rev-parse','HEAD']);
  const afterClean = advanced;
  const pushLog=join(dir,'push-count');
  writeGitStandIn(tools,{after:`case " $* " in *" push "*) echo push >> '${pushLog}'; exit 1;; esac`});
  const uncertain=spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch','improvement/ambiguous','--tip',ambiguousH,'--base',advanced,'--expected-default',afterClean,'--path','ambiguous','--json'],{encoding:'utf8',env:{...process.env,PATH:tools+':'+process.env.PATH}});
  const resolved=JSON.parse(uncertain.stdout).result;assert.equal(resolved.status,'integrated',JSON.stringify(resolved));assert.equal(resolved.publication,'verified');assert.equal(readFileSync(pushLog,'utf8'),'push\n');
});

test('a topic that imports the newer default integrates; hidden unapproved paths are refused', t => {
  const {fx, dir, tools, remote, caller, run, B: latest, command} = scene(t);
  const importedPath=join(dir,'imported');run(caller,['worktree','add','-b','improvement/imported',importedPath,latest]);writeFileSync(join(importedPath,'topic-approved'),'topic');run(importedPath,['add','topic-approved']);run(importedPath,['commit','-m','topic']);
  const defaultPath=join(dir,'new-default');run(caller,['worktree','add','-b','default-import-test',defaultPath,latest]);writeFileSync(join(defaultPath,'default-unrelated'),'default');run(defaultPath,['add','default-unrelated']);run(defaultPath,['commit','-m','default']);const newT=run(defaultPath,['rev-parse','HEAD']);run(defaultPath,['push','origin','HEAD:main']);
  run(importedPath,['merge','--no-ff','--no-edit',newT]);const importedH=run(importedPath,['rev-parse','HEAD']);
  const imported=command(caller,'improvement/imported',importedH,latest,newT,'topic-approved');assert.equal(imported.status,'integrated',JSON.stringify(imported));assert.equal(run(remote,['show','main:default-unrelated']),'default');
  const hiddenPath=join(dir,'hidden');run(caller,['worktree','add','-b','improvement/hidden',hiddenPath,imported.mergeTip]);writeFileSync(join(hiddenPath,'unapproved'),'bad');run(hiddenPath,['add','unapproved']);run(hiddenPath,['commit','-m','unapproved']);run(hiddenPath,['rm','unapproved']);run(hiddenPath,['commit','-m','hide unapproved']);writeFileSync(join(hiddenPath,'only-approved'),'okay');run(hiddenPath,['add','only-approved']);run(hiddenPath,['commit','-m','approved']);const hiddenH=run(hiddenPath,['rev-parse','HEAD']);
  const hidden=command(caller,'improvement/hidden',hiddenH,imported.mergeTip,imported.mergeTip,'only-approved');assert.equal(hidden.status,'stopped');assert.match(hidden.reason,/approved paths/u);assert.equal(hidden.publication,'not-attempted');
});

test('a dirty active source checkout is preserved, and a topic merged with a newer default integrates', t => {
  const {fx, dir, tools, remote, caller, run, B: base, releaseFile, command} = scene(t);
  const imported = {mergeTip: base};
  const sourcePath=join(dir,'active-source');run(caller,['worktree','add','-b','improvement/active-source',sourcePath,imported.mergeTip]);writeFileSync(join(sourcePath,'source-approved'),'safe');run(sourcePath,['add','source-approved']);run(sourcePath,['commit','-m','active source']);const activeH=run(sourcePath,['rev-parse','HEAD']);
  writeFileSync(releaseFile,JSON.stringify({repository:realpathSync(caller),commonDirectory:realpathSync(join(caller,'.git')),operationId:'source-fixture',candidates:[{branch:'improvement/active-source',worktreePath:realpathSync(sourcePath),expectedLocalTip:activeH,expectedRemoteTip:null,sourceKind:'owner-release',provenance:'fixture exact release cannot waive current protection',operationId:'source-fixture'}]}));
  writeFileSync(join(sourcePath,'caller-staged'),'preserve staged');run(sourcePath,['add','caller-staged']);writeFileSync(join(sourcePath,'source-approved'),'dirty caller content');const activeIndex=readFileSync(run(sourcePath,['rev-parse','--absolute-git-dir'])+'/index');const activeStatus=run(sourcePath,['status','--porcelain=v1']);
  const active=command(sourcePath,'improvement/active-source',activeH,imported.mergeTip,imported.mergeTip,'source-approved',['--release-file',releaseFile,'--operation-id','source-fixture']);assert.equal(active.status,'integrated',JSON.stringify(active));assert.equal(active.cleanup.candidates[0].local,'retained');assert.match(active.cleanup.candidates[0].reason,/current primary/u);assert.equal(run(sourcePath,['rev-parse','HEAD']),activeH);assert.equal(readFileSync(join(sourcePath,'source-approved'),'utf8'),'dirty caller content');assert.deepEqual(readFileSync(run(sourcePath,['rev-parse','--absolute-git-dir'])+'/index'),activeIndex);assert.equal(run(sourcePath,['status','--porcelain=v1']),activeStatus);
  const newerDefaultPath=join(dir,'default-after-published-source');run(caller,['worktree','add','-b','fixture/default-after-source',newerDefaultPath,active.mergeTip]);writeFileSync(join(newerDefaultPath,'default-after-source'),'preserve newer default');run(newerDefaultPath,['add','default-after-source']);run(newerDefaultPath,['commit','-m','newer default after published source']);const enhancementT=run(newerDefaultPath,['rev-parse','HEAD']);run(newerDefaultPath,['push','origin','HEAD:main']);
  const enhancementPath=join(dir,'published-enhancement');run(caller,['worktree','add','-b','improvement/published-enhancement',enhancementPath,activeH]);
  // Both parents now belong to default; the newer default must be the comparison.
  run(enhancementPath,['merge','--no-ff','--no-edit',enhancementT]);assert.equal(run(enhancementPath,['show','-s','--format=%P','HEAD']),activeH+' '+enhancementT);assert.match(run(enhancementPath,['diff','--name-only',activeH,'HEAD']),/default-after-source/u);writeFileSync(join(enhancementPath,'enhancement-approved'),'new enhancement');run(enhancementPath,['add','enhancement-approved']);run(enhancementPath,['commit','-m','enhancement']);const enhancementH=run(enhancementPath,['rev-parse','HEAD']);
  const enhancement=command(caller,'improvement/published-enhancement',enhancementH,activeH,enhancementT,'enhancement-approved');assert.equal(enhancement.status,'integrated',JSON.stringify(enhancement));assert.equal(run(remote,['show','main:default-after-source']),'preserve newer default');
});

test('cleanup launched from the released source checkout still protects that checkout', t => {
  const {fx, dir, tools, remote, caller, run, B, releaseFile, command} = scene(t);
  const enhancement = {mergeTip: B};
  const startupPath=join(dir,'startup-source');run(caller,['worktree','add','-b','improvement/startup-source',startupPath,enhancement.mergeTip]);writeFileSync(join(startupPath,'startup-approved'),'safe');run(startupPath,['add','startup-approved']);run(startupPath,['commit','-m','startup source']);const startupH=run(startupPath,['rev-parse','HEAD']);
  writeFileSync(releaseFile,JSON.stringify({repository:realpathSync(caller),commonDirectory:realpathSync(join(caller,'.git')),operationId:'startup-fixture',candidates:[{branch:'improvement/startup-source',worktreePath:realpathSync(startupPath),expectedLocalTip:startupH,expectedRemoteTip:null,sourceKind:'owner-release',provenance:'fixture exact release cannot waive startup protection',operationId:'startup-fixture'}]}));
  writeFileSync(join(startupPath,'startup-staged'),'preserve staged');run(startupPath,['add','startup-staged']);writeFileSync(join(startupPath,'startup-approved'),'dirty startup content');
  const startupIndex=readFileSync(run(startupPath,['rev-parse','--absolute-git-dir'])+'/index'),startupStatus=run(startupPath,['status','--porcelain=v1']),startupTrees=run(caller,['worktree','list','--porcelain']);
  const startup=command(caller,'improvement/startup-source',startupH,enhancement.mergeTip,enhancement.mergeTip,'startup-approved',['--release-file',releaseFile,'--operation-id','startup-fixture'],startupPath);
  assert.equal(startup.status,'integrated',JSON.stringify(startup));assert.equal(startup.cleanup.startupCheckout,realpathSync(startupPath));assert.equal(startup.cleanup.candidates[0].local,'retained');assert.match(startup.cleanup.candidates[0].reason,/current primary/u);
  assert.equal(run(startupPath,['rev-parse','HEAD']),startupH);assert.equal(run(caller,['rev-parse','improvement/startup-source']),startupH);assert.equal(readFileSync(join(startupPath,'startup-approved'),'utf8'),'dirty startup content');assert.deepEqual(readFileSync(run(startupPath,['rev-parse','--absolute-git-dir'])+'/index'),startupIndex);assert.equal(run(startupPath,['status','--porcelain=v1']),startupStatus);assert.equal(run(caller,['worktree','list','--porcelain']),startupTrees);
});
