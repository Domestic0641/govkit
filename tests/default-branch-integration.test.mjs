import './support/git-isolation.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, chmodSync,realpathSync,existsSync,rmSync,rmdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve, dirname} from 'node:path';
import {spawnSync} from 'node:child_process';
import {guardedPush, parseIntegrationArgs} from '../.openspec-kit/lib/integrate.mjs';
const sha = 'a'.repeat(40);
const args = ['--branch','improvement/example','--tip',sha,'--base',sha,'--expected-default',sha,'--path','improvements/example/improvement.md'];
test('integration accepts exact facts and rejects unsafe inputs before effects', () => {
  assert.equal(parseIntegrationArgs(args, process.cwd()).expectedDefault, sha);
  for (const path of ['/absolute','../escape','x/../escape','x/*','x?y','x\ny','-option','C:/escape','x\\escape','x//y']) {
    assert.throws(() => parseIntegrationArgs([...args.slice(0,-1),path], process.cwd()));
  }
  assert.deepEqual(parseIntegrationArgs([...args.slice(0,-1),'a/Table[Column].json'], process.cwd()).paths, ['a/Table[Column].json']);
  for (const branch of ['-option','x..y','x@{y','x.lock','x/../y']) assert.throws(() => parseIntegrationArgs(['--branch',branch,...args.slice(2)],process.cwd()));
  assert.throws(() => parseIntegrationArgs(args.filter((_,i) => i !== 6 && i !== 7),process.cwd()));
  assert.equal(parseIntegrationArgs(args, process.cwd()).eligiblePrefixes, undefined);
  assert.deepEqual(parseIntegrationArgs([...args,'--eligible-prefix','job/'], process.cwd()).eligiblePrefixes, ['job/']);
  assert.deepEqual(parseIntegrationArgs([...args,'--eligible-prefix','job/','--eligible-prefix','team/job/','--eligible-prefix','job/'], process.cwd()).eligiblePrefixes, ['job/','team/job/']);
  for (const bad of ['job','job//','archive/','archive/x/','a b/','a..b/','-a/']) assert.throws(() => parseIntegrationArgs([...args,'--eligible-prefix',bad], process.cwd()), undefined, bad);
  assert.throws(() => parseIntegrationArgs([...args,'--eligible-prefix'], process.cwd()));
});
test('root dispatcher supplies help and versioned refusal, not updater fallback', () => {
  const help = spawnSync('./osgk',['integrate','--help'],{encoding:'utf8'});
  assert.equal(help.status,0); assert.match(help.stdout,/--expected-default/u);
  const pathsHelp = spawnSync('./osgk',['integrate-paths','--help'],{encoding:'utf8'});
  assert.equal(pathsHelp.status,0); assert.match(pathsHelp.stdout,/--expected-default/u);
  const rejectedPaths = spawnSync('./osgk',['integrate-paths','--json'],{encoding:'utf8'});
  assert.equal(rejectedPaths.status,1); assert.equal(JSON.parse(rejectedPaths.stdout).schema,'osgk-integrate-paths/v1');
  const rejected = spawnSync('./osgk',['integrate','--json'],{encoding:'utf8'});
  assert.equal(rejected.status,1);
  const {result} = JSON.parse(rejected.stdout);
  assert.equal(result.schema,'osgk-integrate/v1'); assert.equal(result.publication,'not-attempted');
});

test('real root command integrates a scoped tip without disturbing caller checkout', () => {
  const dir = mkdtempSync(join(tmpdir(),'osgk-integration-test-'));
  const remote = join(dir,'remote.git'), caller = join(dir,'caller'), tools = join(dir,'tools');
  mkdirSync(tools);
  const run = (cwd,args) => { const r=spawnSync('git',args,{cwd,encoding:'utf8'}); assert.equal(r.status,0,r.stderr); return r.stdout.trim(); };
  run(dir,['init','--bare','--initial-branch=main',remote]);
  run(dir,['clone',remote,caller]);
  writeFileSync(join(caller,'base'),'base\n'); run(caller,['add','.']); run(caller,['commit','-m','base']);
  const B=run(caller,['rev-parse','HEAD']); run(caller,['push','origin','main']);
  run(caller,['remote','set-url','origin','https://github.com/example/fixture.git']);
  run(caller,['config','url.'+remote+'.insteadOf','https://github.com/example/fixture.git']);
  run(caller,['checkout','-b','improvement/test']); writeFileSync(join(caller,'approved'),'approved\n');
  run(caller,['add','approved']);run(caller,['commit','-m','approved']);const H=run(caller,['rev-parse','HEAD']);
  writeFileSync(join(caller,'untracked'),'preserve');
  const status=run(caller,['status','--porcelain=v1']);
  const gitBinary=spawnSync('which',['git'],{encoding:'utf8'}).stdout.trim();
  // Supply only the external repository identity; all ref/worktree operations
  // still execute real Git against the disposable local bare remote.
  writeFileSync(join(tools,'git'),`#!/usr/bin/env node
const {spawnSync}=require('node:child_process');const args=process.argv.slice(2);
if(args.includes('get-url'))console.log('https://github.com/example/fixture.git');
else {const r=spawnSync(${JSON.stringify(gitBinary)},args,{stdio:'inherit'});process.exit(r.status??1);}
`);chmodSync(join(tools,'git'),0o700);
  writeFileSync(join(tools,'gh'),`#!/usr/bin/env node
const endpoint=process.argv.at(-1); let value;
if(endpoint.endsWith('/rules/branches/main'))value=[[]];
else if(endpoint.endsWith('/branches/main'))value={name:'main',protected:false};
else value={full_name:'example/fixture',default_branch:'main',allow_merge_commit:true,delete_branch_on_merge:false};
console.log(JSON.stringify(value));
`);chmodSync(join(tools,'gh'),0o700);
  const r=spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch','improvement/test','--tip',H,'--base',B,'--expected-default',B,'--path','approved','--json'],{encoding:'utf8',env:{...process.env,PATH:tools+':'+process.env.PATH}});
  const result=JSON.parse(r.stdout).result; assert.equal(result.status,'integrated',JSON.stringify(result));
  assert.equal(r.status,0,r.stderr); assert.equal(result.publication,'verified');
  const M=run(remote,['rev-parse','main']);assert.equal(run(remote,['show','-s','--format=%P',M]),B+' '+H);
  assert.deepEqual(result.changedPaths,['approved']);assert.equal(run(caller,['rev-parse','HEAD']),H);
  assert.equal(run(caller,['status','--porcelain=v1']),status); assert.equal(readFileSync(join(caller,'untracked'),'utf8'),'preserve');
  const invoke=(extra=[])=>spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch','improvement/test','--tip',H,'--base',B,'--expected-default',M,'--path','approved','--json',...extra],{encoding:'utf8',env:{...process.env,PATH:tools+':'+process.env.PATH}});
  const already=JSON.parse(invoke().stdout).result;assert.equal(already.status,'already-integrated');assert.equal(already.mergeTip,null);
  const before=run(caller,['worktree','list','--porcelain']);
  const drift=spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch','improvement/test','--tip',H,'--base',B,'--expected-default',B,'--path','approved','--json'],{encoding:'utf8',env:{...process.env,PATH:tools+':'+process.env.PATH}});
  const stopped=JSON.parse(drift.stdout).result;assert.equal(stopped.status,'stopped');assert.equal(stopped.expectedDefaultTip,B);assert.equal(stopped.observedDefaultTip,M);assert.equal(stopped.recoverableWorktree,null);
  assert.equal(run(caller,['worktree','list','--porcelain']),before);
  run(caller,['update-ref','refs/heads/improvement/test',B,H]);
  const moved=JSON.parse(invoke().stdout).result;assert.match(moved.reason,/source tip moved/u);assert.equal(moved.recoverableWorktree,null);
  run(caller,['update-ref','refs/heads/improvement/test',H,B]);

  const limited=spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch','improvement/test','--tip',H,'--base',B,'--expected-default',M,'--path','wrong','--json'],{encoding:'utf8',env:{...process.env,PATH:tools+':'+process.env.PATH}});
  assert.equal(JSON.parse(limited.stdout).result.status,'already-integrated'); // No new effects remain relative to qualified T.
  writeFileSync(join(tools,'gh'),`#!/usr/bin/env node
const endpoint=process.argv.at(-1);console.log(JSON.stringify(endpoint.endsWith('/rules/branches/main')?[[{type:'pull_request',parameters:{allowed_merge_methods:['merge']}}]]:endpoint.endsWith('/branches/main')?{name:'main',protected:true}:endpoint.endsWith('/protection')?{required_pull_request_reviews:{}}:{full_name:'example/fixture',allow_merge_commit:true,delete_branch_on_merge:false}));
`);
  const restricted=JSON.parse(invoke().stdout).result;assert.equal(restricted.status,'stopped');assert.match(restricted.reason,/policy pull-request/u);assert.equal(restricted.recoverableWorktree,null);
  assert.equal(run(remote,['rev-parse','main']),M);
  writeFileSync(join(tools,'gh'),`#!/usr/bin/env node
const endpoint=process.argv.at(-1);console.log(JSON.stringify(endpoint.endsWith('/rules/branches/main')?[[]]:endpoint.endsWith('/branches/main')?{name:'main',protected:false}:{full_name:'example/fixture',allow_merge_commit:true,delete_branch_on_merge:false}));
`);
  run(caller,['checkout','-b','improvement/conflict',B]);writeFileSync(join(caller,'base'),'topic conflict\n');run(caller,['add','base']);run(caller,['commit','-m','topic conflict']);
  const conflictH=run(caller,['rev-parse','HEAD']);
  run(caller,['checkout','-b','default-update',M]);writeFileSync(join(caller,'base'),'default conflict\n');run(caller,['add','base']);run(caller,['commit','-m','default conflict']);
  const advanced=run(caller,['rev-parse','HEAD']);run(caller,['push','origin','HEAD:main']);run(caller,['checkout','improvement/conflict']);
  const conflict=spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch','improvement/conflict','--tip',conflictH,'--base',B,'--expected-default',advanced,'--path','base','--json'],{encoding:'utf8',env:{...process.env,PATH:tools+':'+process.env.PATH}});
  const recovery=JSON.parse(conflict.stdout).result;assert.equal(recovery.status,'stopped');assert.equal(recovery.publication,'not-attempted');assert.ok(recovery.recoverableWorktree);
  assert.match(run(recovery.recoverableWorktree,['status','--porcelain=v1']),/UU base/u);assert.equal(run(remote,['rev-parse','main']),advanced);assert.equal(run(caller,['rev-parse','HEAD']),conflictH);
  // Simulate a client failure after a completed real push. Read-back, not a
  // second push, must establish the published result.
  run(caller,['checkout','-b','improvement/ambiguous',advanced]);writeFileSync(join(caller,'ambiguous'),'value\n');run(caller,['add','ambiguous']);run(caller,['commit','-m','ambiguous']);const ambiguousH=run(caller,['rev-parse','HEAD']);

  // Move default at the second policy inspection, after merge preparation.
  run(caller,['checkout','-b','race-default',advanced]);run(caller,['commit','--allow-empty','-m','race default']);const raceT=run(caller,['rev-parse','HEAD']);run(caller,['checkout','improvement/ambiguous']);
  const policyCount=join(dir,'policy-count');
  writeFileSync(join(tools,'gh'),`#!/usr/bin/env node
const fs=require('node:fs');const {spawnSync}=require('node:child_process');const endpoint=process.argv.at(-1);
if(endpoint==='/repos/example/fixture'){const n=fs.existsSync(${JSON.stringify(policyCount)})?Number(fs.readFileSync(${JSON.stringify(policyCount)},'utf8'))+1:1;fs.writeFileSync(${JSON.stringify(policyCount)},String(n));if(n===2){const r=spawnSync(${JSON.stringify(gitBinary)},['-C',${JSON.stringify(caller)},'push','origin',${JSON.stringify(raceT+':refs/heads/main')}]);if(r.status!==0)process.exit(1);}}
console.log(JSON.stringify(endpoint.endsWith('/rules/branches/main')?[[]]:endpoint.endsWith('/branches/main')?{name:'main',protected:false}:{full_name:'example/fixture',allow_merge_commit:true,delete_branch_on_merge:false}));
`);
  const raceArgs=['integrate','--target',caller,'--branch','improvement/ambiguous','--tip',ambiguousH,'--base',advanced,'--expected-default',advanced,'--path','ambiguous','--json'];
  const raced=JSON.parse(spawnSync(resolve('osgk'),raceArgs,{encoding:'utf8',env:{...process.env,PATH:tools+':'+process.env.PATH}}).stdout).result;
  assert.equal(raced.status,'stopped');assert.match(raced.reason,/default moved before publication/u);assert.ok(raced.recoverableWorktree);assert.equal(run(remote,['rev-parse','main']),raceT);
  // The new caller-qualified default is used only by a new explicit invocation.
  writeFileSync(join(tools,'gh'),`#!/usr/bin/env node
const endpoint=process.argv.at(-1);console.log(JSON.stringify(endpoint.endsWith('/rules/branches/main')?[[]]:endpoint.endsWith('/branches/main')?{name:'main',protected:false}:{full_name:'example/fixture',allow_merge_commit:true,delete_branch_on_merge:false}));
`);

  const releasedPath=join(dir,'released-source');run(caller,['worktree','add','-b','improvement/released',releasedPath,raceT]);writeFileSync(join(releasedPath,'released'),'released\n');run(releasedPath,['add','released']);run(releasedPath,['commit','-m','released']);const releasedH=run(releasedPath,['rev-parse','HEAD']);
  const releaseFile=join(dir,'release.json');writeFileSync(releaseFile,JSON.stringify({repository:realpathSync(caller),commonDirectory:realpathSync(join(caller,'.git')),operationId:'integration-fixture',candidates:[{branch:'improvement/released',worktreePath:realpathSync(releasedPath),expectedLocalTip:releasedH,expectedRemoteTip:null,sourceKind:'same-operation',creationIdentity:'fixture-created-source',endOfUse:true,provenance:'fixture creator end of use',operationId:'integration-fixture'}]}));
  writeFileSync(join(tools,'paseo'),'#!/usr/bin/env node\nconsole.log("[]");\n');chmodSync(join(tools,'paseo'),0o700);
  const cleanResult=JSON.parse(spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch','improvement/released','--tip',releasedH,'--base',raceT,'--expected-default',raceT,'--path','released','--release-file',releaseFile,'--operation-id','integration-fixture','--json'],{encoding:'utf8',env:{...process.env,PASEO_CLI:join(tools,'paseo'),PATH:tools+':'+process.env.PATH}}).stdout).result;
  assert.equal(cleanResult.status,'integrated',JSON.stringify(cleanResult));assert.equal(cleanResult.cleanup.candidates[0].local,'removed');assert.equal(existsSync(releasedPath),false);
  let afterClean=cleanResult.mergeTip;
  for(const [branch,path] of [['improvement/capture','improvements/features/capture/improvement.md'],['roadmap/reviewed','roadmaps/reviewed/roadmap.md']]){
    const source=join(dir,branch.replaceAll('/','-'));run(caller,['worktree','add','-b',branch,source,afterClean]);mkdirSync(join(source,path.slice(0,path.lastIndexOf('/'))),{recursive:true});writeFileSync(join(source,path),'approved fixture substance\n');run(source,['add','--',path]);run(source,['commit','-m','reviewed scoped packet']);const tip=run(source,['rev-parse','HEAD']);
    writeFileSync(releaseFile,JSON.stringify({repository:realpathSync(caller),commonDirectory:realpathSync(join(caller,'.git')),operationId:'integration-fixture',candidates:[{branch,worktreePath:realpathSync(source),expectedLocalTip:tip,expectedRemoteTip:null,sourceKind:'owner-release',provenance:'fixture owner approved exact reviewed packet and release',operationId:'integration-fixture'}]}));
    const journey=JSON.parse(spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch',branch,'--tip',tip,'--base',afterClean,'--expected-default',afterClean,'--path',path,'--release-file',releaseFile,'--operation-id','integration-fixture','--json'],{encoding:'utf8',env:{...process.env,PASEO_CLI:join(tools,'paseo'),PATH:tools+':'+process.env.PATH}}).stdout).result;
    assert.equal(journey.status,'integrated',JSON.stringify(journey));assert.equal(run(remote,['show','-s','--format=%P',journey.mergeTip]),afterClean+' '+tip);assert.equal(journey.cleanup.candidates[0].local,'removed');assert.equal(existsSync(source),false);assert.equal(run(remote,['show',journey.mergeTip+':'+path]),'approved fixture substance');afterClean=journey.mergeTip;
  }
  const pushLog=join(dir,'push-count');
  writeFileSync(join(tools,'git'),`#!/usr/bin/env node
const {spawnSync}=require('node:child_process');const fs=require('node:fs');const args=process.argv.slice(2);
if(args.includes('get-url'))console.log('https://github.com/example/fixture.git');
else {const r=spawnSync(${JSON.stringify(gitBinary)},args,{stdio:'inherit'});if(args.includes('push')){fs.appendFileSync(${JSON.stringify(pushLog)},'push\\n');process.exit(1);}process.exit(r.status??1);}
`);
  const uncertain=spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch','improvement/ambiguous','--tip',ambiguousH,'--base',advanced,'--expected-default',afterClean,'--path','ambiguous','--json'],{encoding:'utf8',env:{...process.env,PATH:tools+':'+process.env.PATH}});
  const resolved=JSON.parse(uncertain.stdout).result;assert.equal(resolved.status,'integrated',JSON.stringify(resolved));assert.equal(resolved.publication,'verified');assert.equal(readFileSync(pushLog,'utf8'),'push\n');
  const latest=resolved.mergeTip;
  const importedPath=join(dir,'imported');run(caller,['worktree','add','-b','improvement/imported',importedPath,latest]);writeFileSync(join(importedPath,'topic-approved'),'topic');run(importedPath,['add','topic-approved']);run(importedPath,['commit','-m','topic']);
  const defaultPath=join(dir,'new-default');run(caller,['worktree','add','-b','default-import-test',defaultPath,latest]);writeFileSync(join(defaultPath,'default-unrelated'),'default');run(defaultPath,['add','default-unrelated']);run(defaultPath,['commit','-m','default']);const newT=run(defaultPath,['rev-parse','HEAD']);run(defaultPath,['push','origin','HEAD:main']);
  run(importedPath,['merge','--no-ff','--no-edit',newT]);const importedH=run(importedPath,['rev-parse','HEAD']);
  const command=(target,branch,tip,base,T,path,extra=[],cwd)=>JSON.parse(spawnSync(resolve('osgk'),['integrate','--target',target,'--branch',branch,'--tip',tip,'--base',base,'--expected-default',T,'--path',path,'--json',...extra],{encoding:'utf8',cwd,env:{...process.env,PASEO_CLI:join(tools,'paseo'),PATH:tools+':'+process.env.PATH}}).stdout).result;
  const imported=command(caller,'improvement/imported',importedH,latest,newT,'topic-approved');assert.equal(imported.status,'integrated',JSON.stringify(imported));assert.equal(run(remote,['show','main:default-unrelated']),'default');
  const hiddenPath=join(dir,'hidden');run(caller,['worktree','add','-b','improvement/hidden',hiddenPath,imported.mergeTip]);writeFileSync(join(hiddenPath,'unapproved'),'bad');run(hiddenPath,['add','unapproved']);run(hiddenPath,['commit','-m','unapproved']);run(hiddenPath,['rm','unapproved']);run(hiddenPath,['commit','-m','hide unapproved']);writeFileSync(join(hiddenPath,'only-approved'),'okay');run(hiddenPath,['add','only-approved']);run(hiddenPath,['commit','-m','approved']);const hiddenH=run(hiddenPath,['rev-parse','HEAD']);
  const hidden=command(caller,'improvement/hidden',hiddenH,imported.mergeTip,imported.mergeTip,'only-approved');assert.equal(hidden.status,'stopped');assert.match(hidden.reason,/approved paths/u);assert.equal(hidden.publication,'not-attempted');
  const sourcePath=join(dir,'active-source');run(caller,['worktree','add','-b','improvement/active-source',sourcePath,imported.mergeTip]);writeFileSync(join(sourcePath,'source-approved'),'safe');run(sourcePath,['add','source-approved']);run(sourcePath,['commit','-m','active source']);const activeH=run(sourcePath,['rev-parse','HEAD']);
  writeFileSync(releaseFile,JSON.stringify({repository:realpathSync(caller),commonDirectory:realpathSync(join(caller,'.git')),operationId:'source-fixture',candidates:[{branch:'improvement/active-source',worktreePath:realpathSync(sourcePath),expectedLocalTip:activeH,expectedRemoteTip:null,sourceKind:'owner-release',provenance:'fixture exact release cannot waive current protection',operationId:'source-fixture'}]}));
  writeFileSync(join(sourcePath,'caller-staged'),'preserve staged');run(sourcePath,['add','caller-staged']);writeFileSync(join(sourcePath,'source-approved'),'dirty caller content');const activeIndex=readFileSync(run(sourcePath,['rev-parse','--absolute-git-dir'])+'/index');const activeStatus=run(sourcePath,['status','--porcelain=v1']);
  const active=command(sourcePath,'improvement/active-source',activeH,imported.mergeTip,imported.mergeTip,'source-approved',['--release-file',releaseFile,'--operation-id','source-fixture']);assert.equal(active.status,'integrated',JSON.stringify(active));assert.equal(active.cleanup.candidates[0].local,'retained');assert.match(active.cleanup.candidates[0].reason,/current primary/u);assert.equal(run(sourcePath,['rev-parse','HEAD']),activeH);assert.equal(readFileSync(join(sourcePath,'source-approved'),'utf8'),'dirty caller content');assert.deepEqual(readFileSync(run(sourcePath,['rev-parse','--absolute-git-dir'])+'/index'),activeIndex);assert.equal(run(sourcePath,['status','--porcelain=v1']),activeStatus);
  const newerDefaultPath=join(dir,'default-after-published-source');run(caller,['worktree','add','-b','fixture/default-after-source',newerDefaultPath,active.mergeTip]);writeFileSync(join(newerDefaultPath,'default-after-source'),'preserve newer default');run(newerDefaultPath,['add','default-after-source']);run(newerDefaultPath,['commit','-m','newer default after published source']);const enhancementT=run(newerDefaultPath,['rev-parse','HEAD']);run(newerDefaultPath,['push','origin','HEAD:main']);
  const enhancementPath=join(dir,'published-enhancement');run(caller,['worktree','add','-b','improvement/published-enhancement',enhancementPath,activeH]);
  // Both parents now belong to default; the newer default must be the comparison.
  run(enhancementPath,['merge','--no-ff','--no-edit',enhancementT]);assert.equal(run(enhancementPath,['show','-s','--format=%P','HEAD']),activeH+' '+enhancementT);assert.match(run(enhancementPath,['diff','--name-only',activeH,'HEAD']),/default-after-source/u);writeFileSync(join(enhancementPath,'enhancement-approved'),'new enhancement');run(enhancementPath,['add','enhancement-approved']);run(enhancementPath,['commit','-m','enhancement']);const enhancementH=run(enhancementPath,['rev-parse','HEAD']);
  const enhancement=command(caller,'improvement/published-enhancement',enhancementH,activeH,enhancementT,'enhancement-approved');assert.equal(enhancement.status,'integrated',JSON.stringify(enhancement));assert.equal(run(remote,['show','main:default-unrelated']),'default');assert.equal(run(remote,['show','main:default-after-source']),'preserve newer default');
  // Neutral cleanup launched from released A with --target B still protects A.
  const startupPath=join(dir,'startup-source');run(caller,['worktree','add','-b','improvement/startup-source',startupPath,enhancement.mergeTip]);writeFileSync(join(startupPath,'startup-approved'),'safe');run(startupPath,['add','startup-approved']);run(startupPath,['commit','-m','startup source']);const startupH=run(startupPath,['rev-parse','HEAD']);
  writeFileSync(releaseFile,JSON.stringify({repository:realpathSync(caller),commonDirectory:realpathSync(join(caller,'.git')),operationId:'startup-fixture',candidates:[{branch:'improvement/startup-source',worktreePath:realpathSync(startupPath),expectedLocalTip:startupH,expectedRemoteTip:null,sourceKind:'owner-release',provenance:'fixture exact release cannot waive startup protection',operationId:'startup-fixture'}]}));
  writeFileSync(join(startupPath,'startup-staged'),'preserve staged');run(startupPath,['add','startup-staged']);writeFileSync(join(startupPath,'startup-approved'),'dirty startup content');
  const startupIndex=readFileSync(run(startupPath,['rev-parse','--absolute-git-dir'])+'/index'),startupStatus=run(startupPath,['status','--porcelain=v1']),startupTrees=run(caller,['worktree','list','--porcelain']);
  const startup=command(caller,'improvement/startup-source',startupH,enhancement.mergeTip,enhancement.mergeTip,'startup-approved',['--release-file',releaseFile,'--operation-id','startup-fixture'],startupPath);
  assert.equal(startup.status,'integrated',JSON.stringify(startup));assert.equal(startup.cleanup.startupCheckout,realpathSync(startupPath));assert.equal(startup.cleanup.candidates[0].local,'retained');assert.match(startup.cleanup.candidates[0].reason,/current primary/u);
  assert.equal(run(startupPath,['rev-parse','HEAD']),startupH);assert.equal(run(caller,['rev-parse','improvement/startup-source']),startupH);assert.equal(readFileSync(join(startupPath,'startup-approved'),'utf8'),'dirty startup content');assert.deepEqual(readFileSync(run(startupPath,['rev-parse','--absolute-git-dir'])+'/index'),startupIndex);assert.equal(run(startupPath,['status','--porcelain=v1']),startupStatus);assert.equal(run(caller,['worktree','list','--porcelain']),startupTrees);
  // Success-only teardown: failed runs retain their exact diagnostic fixture.
  for(const path of [recovery.recoverableWorktree,raced.recoverableWorktree]){
    if(run(path,['status','--porcelain=v1']).includes('UU '))run(path,['merge','--abort']);
    run(caller,['worktree','remove',path]);rmdirSync(dirname(path));
  }
  rmSync(dir,{recursive:true});





});

test('integrate cleans a declared branch family only when --eligible-prefix names it', () => {
  const dir = mkdtempSync(join(tmpdir(),'osgk-integration-prefix-'));
  const remote = join(dir,'remote.git'), caller = join(dir,'caller'), tools = join(dir,'tools');
  mkdirSync(tools);
  const run = (cwd,args) => { const r=spawnSync('git',args,{cwd,encoding:'utf8'}); assert.equal(r.status,0,r.stderr); return r.stdout.trim(); };
  run(dir,['init','--bare','--initial-branch=main',remote]);
  run(dir,['clone',remote,caller]);
  writeFileSync(join(caller,'base'),'base\n'); run(caller,['add','.']); run(caller,['commit','-m','base']);
  let T=run(caller,['rev-parse','HEAD']); run(caller,['push','origin','main']);
  run(caller,['remote','set-url','origin','https://github.com/example/fixture.git']);
  run(caller,['config','url.'+remote+'.insteadOf','https://github.com/example/fixture.git']);
  const gitBinary=spawnSync('which',['git'],{encoding:'utf8'}).stdout.trim();
  writeFileSync(join(tools,'git'),`#!/usr/bin/env node
const {spawnSync}=require('node:child_process');const args=process.argv.slice(2);
if(args.includes('get-url'))console.log('https://github.com/example/fixture.git');
else {const r=spawnSync(${JSON.stringify(gitBinary)},args,{stdio:'inherit'});process.exit(r.status??1);}
`);chmodSync(join(tools,'git'),0o700);
  writeFileSync(join(tools,'gh'),`#!/usr/bin/env node
const endpoint=process.argv.at(-1);console.log(JSON.stringify(endpoint.endsWith('/rules/branches/main')?[[]]:endpoint.endsWith('/branches/main')?{name:'main',protected:false}:{full_name:'example/fixture',allow_merge_commit:true,delete_branch_on_merge:false}));
`);chmodSync(join(tools,'gh'),0o700);
  writeFileSync(join(tools,'paseo'),'#!/usr/bin/env node\nconsole.log("[]");\n');chmodSync(join(tools,'paseo'),0o700);
  const releaseFile=join(dir,'release.json'),env={...process.env,PASEO_CLI:join(tools,'paseo'),PATH:tools+':'+process.env.PATH};
  const integrate=(branch,extra)=>{
    const source=join(dir,branch.replace('/','-'));run(caller,['worktree','add','-b',branch,source,T]);writeFileSync(join(source,branch.replace('/','-')),'content');run(source,['add','.']);run(source,['commit','-m',branch]);const tip=run(source,['rev-parse','HEAD']);
    writeFileSync(releaseFile,JSON.stringify({repository:realpathSync(caller),commonDirectory:realpathSync(join(caller,'.git')),operationId:'prefix-fixture',candidates:[{branch,worktreePath:realpathSync(source),expectedLocalTip:tip,expectedRemoteTip:null,sourceKind:'owner-release',provenance:'fixture owner releases exact candidate',operationId:'prefix-fixture'}]}));
    const result=JSON.parse(spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch',branch,'--tip',tip,'--base',T,'--expected-default',T,'--path',branch.replace('/','-'),'--release-file',releaseFile,'--operation-id','prefix-fixture','--json',...extra],{encoding:'utf8',env}).stdout).result;
    T=result.mergeTip??T;return {result,source};
  };
  const plain=integrate('job/x',[]);
  assert.equal(plain.result.status,'integrated',JSON.stringify(plain.result));assert.equal(plain.result.cleanup.candidates[0].local,'retained');assert.equal(plain.result.cleanup.candidates[0].reason,'excluded branch');assert.equal(existsSync(plain.source),true);
  const declared=integrate('job/y',['--eligible-prefix','job/']);
  assert.equal(declared.result.status,'integrated',JSON.stringify(declared.result));assert.equal(declared.result.cleanup.candidates[0].local,'removed');assert.equal(existsSync(declared.source),false);
  const refused=JSON.parse(spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch','job/z','--tip',T,'--base',T,'--expected-default',T,'--path','x','--eligible-prefix','archive/','--json'],{encoding:'utf8',env}).stdout).result;
  assert.equal(refused.status,'stopped');assert.equal(refused.publication,'not-attempted');
  rmSync(dir,{recursive:true,force:true});
});

test('command-local verifier refuses a different advertised old tip', () => {
  const dir=mkdtempSync(join(tmpdir(),'osgk-push-test-'));
  const run=(cwd,args)=>{const r=spawnSync('git',args,{cwd,encoding:'utf8'});assert.equal(r.status,0,r.stderr);return r.stdout.trim();};
  const remote=join(dir,'remote.git'),caller=join(dir,'caller');
  run(dir,['init','--bare','--initial-branch=main',remote]);run(dir,['clone',remote,caller]);
  run(caller,['commit','--allow-empty','-m','base']);const B=run(caller,['rev-parse','HEAD']);run(caller,['push','origin','main']);
  run(caller,['commit','--allow-empty','-m','candidate']);const H=run(caller,['rev-parse','HEAD']);
  const refused=guardedPush(caller,'origin',{localRef:H,localTip:H,remoteRef:'refs/heads/main',oldTip:'0'.repeat(40)});
  assert.notEqual(refused.status,0);assert.equal(run(remote,['rev-parse','main']),B);
  const accepted=guardedPush(caller,'origin',{localRef:H,localTip:H,remoteRef:'refs/heads/main',oldTip:B});
  assert.equal(accepted.status,0,accepted.stderr);assert.equal(run(remote,['rev-parse','main']),H);rmSync(dir,{recursive:true});
});

test('integration advances a clean primary default without changing the separate caller', () => {
  const dir = mkdtempSync(join(tmpdir(),'osgk-integration-test-'));
  const remote = join(dir,'remote.git'), primary = join(dir,'primary'), caller = join(dir,'caller'), tools = join(dir,'tools');
  mkdirSync(tools);
  const run = (cwd,args) => { const r=spawnSync('git',args,{cwd,encoding:'utf8'}); assert.equal(r.status,0,r.stderr); return r.stdout.trim(); };
  run(dir,['init','--bare','--initial-branch=main',remote]);
  run(dir,['clone',remote,primary]);
  writeFileSync(join(primary,'base'),'base\n'); run(primary,['add','.']); run(primary,['commit','-m','base']);
  const B=run(primary,['rev-parse','HEAD']); run(primary,['push','origin','main']);
  run(primary,['remote','set-url','origin','https://github.com/example/fixture.git']);
  run(primary,['config','url.'+remote+'.insteadOf','https://github.com/example/fixture.git']);
  run(primary,['worktree','add','-b','improvement/test',caller]);
  writeFileSync(join(primary,'untracked'),'primary preserve');
  writeFileSync(join(caller,'approved'),'approved\n');
  run(caller,['add','approved']);run(caller,['commit','-m','approved']);const H=run(caller,['rev-parse','HEAD']);
  writeFileSync(join(caller,'untracked'),'preserve');
  const status=run(caller,['status','--porcelain=v1']);
  const gitBinary=spawnSync('which',['git'],{encoding:'utf8'}).stdout.trim();
  // Supply only the external repository identity; all ref/worktree operations
  // still execute real Git against the disposable local bare remote.
  writeFileSync(join(tools,'git'),`#!/usr/bin/env node
const {spawnSync}=require('node:child_process');const args=process.argv.slice(2);
if(args.includes('get-url'))console.log('https://github.com/example/fixture.git');
else {const r=spawnSync(${JSON.stringify(gitBinary)},args,{stdio:'inherit'});process.exit(r.status??1);}
`);chmodSync(join(tools,'git'),0o700);
  writeFileSync(join(tools,'gh'),`#!/usr/bin/env node
const endpoint=process.argv.at(-1); let value;
if(endpoint.endsWith('/rules/branches/main'))value=[[]];
else if(endpoint.endsWith('/branches/main'))value={name:'main',protected:false};
else value={full_name:'example/fixture',default_branch:'main',allow_merge_commit:true,delete_branch_on_merge:false};
console.log(JSON.stringify(value));
`);chmodSync(join(tools,'gh'),0o700);
  const r=spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch','improvement/test','--tip',H,'--base',B,'--expected-default',B,'--path','approved','--json'],{cwd:caller,encoding:'utf8',env:{...process.env,PATH:tools+':'+process.env.PATH}});
  const result=JSON.parse(r.stdout).result; assert.equal(result.status,'integrated',JSON.stringify(result));
  assert.equal(r.status,0,r.stderr); assert.equal(result.publication,'verified');
  const M=run(remote,['rev-parse','main']);assert.equal(run(remote,['show','-s','--format=%P',M]),B+' '+H);
  assert.deepEqual(result.changedPaths,['approved']);assert.equal(run(caller,['rev-parse','HEAD']),H);
  assert.equal(run(caller,['status','--porcelain=v1']),status); assert.equal(readFileSync(join(caller,'untracked'),'utf8'),'preserve');
  assert.equal(result.cleanup.localDefault.status,'advanced',JSON.stringify(result));
  assert.equal(run(primary,['rev-parse','HEAD']),M);assert.equal(run(primary,['rev-parse','refs/heads/main']),M);
  assert.equal(readFileSync(join(primary,'untracked'),'utf8'),'primary preserve');
  assert.equal(run(caller,['branch','--show-current']),'improvement/test');
  rmSync(dir,{recursive:true,force:true});
});

for (const mode of ['correct paths', 'net paths only', 'conflict stop']) {
  test(`completion lineage: ${mode}`, t => {
    const dir = mkdtempSync(join(tmpdir(), 'osgk-completion-integration-'));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    const remote = join(dir, 'remote.git'), caller = join(dir, 'caller'), tools = join(dir, 'tools');
    mkdirSync(tools);
    const run = (cwd, args) => {
      const r = spawnSync('git', args, { cwd, encoding: 'utf8' });
      assert.equal(r.status, 0, r.stderr);
      return r.stdout.trim();
    };
    run(dir, ['init', '--bare', '--initial-branch=main', remote]);
    run(dir, ['clone', remote, caller]);
    writeFileSync(join(caller, 'base'), 'base\n');
    run(caller, ['add', '.']); run(caller, ['commit', '-qm', 'B']);
    const B = run(caller, ['rev-parse', 'HEAD']);
    run(caller, ['push', 'origin', 'main']);
    run(caller, ['checkout', '-b', 'change/completion-fixture']);
    mkdirSync(join(caller, 'openspec/changes/completion-fixture'), { recursive: true });
    writeFileSync(join(caller, 'openspec/changes/completion-fixture/tasks.md'), 'accepted tasks\n');
    writeFileSync(join(caller, 'delivery'), 'accepted delivery\n');
    run(caller, ['add', '.']); run(caller, ['commit', '-qm', 'A']);
    run(caller, ['checkout', 'main']);
    writeFileSync(join(caller, 'default-only'), 'moved default\n');
    run(caller, ['add', '.']); run(caller, ['commit', '-qm', 'T']);
    let T = run(caller, ['rev-parse', 'HEAD']);
    run(caller, ['push', 'origin', 'main']);
    run(caller, ['checkout', 'change/completion-fixture']);
    run(caller, ['merge', '--no-ff', 'main', '-m', 'Reconcile T']);
    mkdirSync(join(caller, 'openspec/changes/archive'), { recursive: true });
    run(caller, ['mv', 'openspec/changes/completion-fixture', 'openspec/changes/archive/completion-fixture']);
    run(caller, ['commit', '-qm', 'C']);
    const C = run(caller, ['rev-parse', 'HEAD']);
    run(caller, ['checkout', 'main']);
    if (mode === 'conflict stop') {
      writeFileSync(join(caller, 'delivery'), 'conflicting default delivery\n');
      run(caller, ['add', '.']); run(caller, ['commit', '-qm', 'New conflicting T']);
      T = run(caller, ['rev-parse', 'HEAD']);
      run(caller, ['push', 'origin', 'main']);
    }
    const pathsRun = spawnSync(process.execPath, [resolve('.openspec-kit/bin/integrate.mjs'), 'integrate-paths', '--tip', C, '--base', B, '--expected-default', T, '--json'], { cwd: caller, encoding: 'utf8' });
    assert.equal(pathsRun.status, 0, pathsRun.stderr);
    const report = JSON.parse(pathsRun.stdout);
    assert.equal(report.schema, 'osgk-integrate-paths/v1');
    assert.equal(report.status, 'ok');
    assert.deepEqual(report.paths, ['delivery', 'openspec/changes/archive/completion-fixture/tasks.md', 'openspec/changes/completion-fixture/tasks.md']);
    const paths = mode === 'net paths only'
      ? ['delivery', 'openspec/changes/archive/completion-fixture/tasks.md']
      : report.paths;
    const gitBinary = spawnSync('which', ['git'], { encoding: 'utf8' }).stdout.trim();
    run(caller, ['remote', 'set-url', 'origin', 'https://github.com/example/fixture.git']);
    run(caller, ['config', 'url.' + remote + '.insteadOf', 'https://github.com/example/fixture.git']);
    writeFileSync(join(tools, 'git'), `#!/usr/bin/env node
const {spawnSync}=require('node:child_process');const args=process.argv.slice(2);
if(args.includes('get-url'))console.log('https://github.com/example/fixture.git');
else {const r=spawnSync(${JSON.stringify(gitBinary)},args,{stdio:'inherit'});process.exit(r.status??1);}
`);
    writeFileSync(join(tools, 'gh'), `#!/usr/bin/env node
const endpoint=process.argv.at(-1);
console.log(JSON.stringify(endpoint.endsWith('/rules/branches/main')?[[]]:endpoint.endsWith('/branches/main')?{name:'main',protected:false}:{full_name:'example/fixture',default_branch:'main',allow_merge_commit:true,delete_branch_on_merge:false}));
`);
    chmodSync(join(tools, 'git'), 0o700); chmodSync(join(tools, 'gh'), 0o700);
    writeFileSync(join(tools, 'paseo'), '#!/usr/bin/env node\nconsole.log("[]");\n');
    chmodSync(join(tools, 'paseo'), 0o700);
    const releaseFile = join(dir, 'release.json');
    writeFileSync(releaseFile, JSON.stringify({ repository: realpathSync(caller), commonDirectory: realpathSync(join(caller, '.git')), operationId: 'completion-fixture', candidates: [{ branch: 'change/completion-fixture', worktreePath: null, expectedLocalTip: C, expectedRemoteTip: null, sourceKind: 'owner-release', provenance: 'fixture owner releases archived branch', operationId: 'completion-fixture' }] }));
    if (mode === 'correct paths') {
      for (const removed of report.paths) {
        const subset = report.paths.filter(path => path !== removed);
        const rejected = spawnSync(resolve('osgk'), ['integrate', '--target', caller, '--branch', 'change/completion-fixture', '--tip', C, '--base', B, '--expected-default', T, ...subset.flatMap(path => ['--path', path]), '--json'], { encoding: 'utf8', env: { ...process.env, PATH: tools + ':' + process.env.PATH } });
        const stopped = JSON.parse(rejected.stdout).result;
        assert.equal(stopped.status, 'stopped');
        assert.match(stopped.reason, /approved paths/u);
        assert.equal(stopped.publication, 'not-attempted');
        assert.equal(run(remote, ['rev-parse', 'main']), T);
      }
    }
    const invocation = spawnSync(resolve('osgk'), ['integrate', '--target', caller, '--branch', 'change/completion-fixture', '--tip', C, '--base', B, '--expected-default', T, ...paths.flatMap(path => ['--path', path]), '--release-file', releaseFile, '--operation-id', 'completion-fixture', '--json'], { encoding: 'utf8', env: { ...process.env, PASEO_CLI: join(tools, 'paseo'), PATH: tools + ':' + process.env.PATH } });
    const result = JSON.parse(invocation.stdout).result;
    if (mode === 'correct paths') {
      assert.equal(result.status, 'integrated', JSON.stringify(result));
      assert.equal(result.publication, 'verified');
      assert.equal(run(remote, ['show', '-s', '--format=%P', 'main']), T + ' ' + C);
      assert.equal(run(remote, ['rev-parse', 'main']), result.mergeTip);
      assert.equal(run(caller, ['branch', '--list', 'change/completion-fixture']), '');
    } else {
      assert.equal(result.status, 'stopped', JSON.stringify(result));
      assert.equal(run(remote, ['rev-parse', 'main']), T);
      if (mode === 'net paths only') assert.match(result.reason, /scope|outside|approved/i);
      else assert.ok(result.recoverableWorktree, JSON.stringify(result));
    }
  });
}

test('completion path report: ambiguous ancestry is read-only', () => {
  const dir = mkdtempSync(join(tmpdir(), 'osgk-path-failure-'));
  const run = args => {
    const output = spawnSync('git', args, { cwd: dir, encoding: 'utf8' });
    assert.equal(output.status, 0, output.stderr);
    return output.stdout.trim();
  };
  try {
    run(['init', '-q', '-b', 'main']);
    writeFileSync(join(dir, 'base'), 'base'); run(['add', '.']); run(['commit', '-qm', 'base']);
    const B = run(['rev-parse', 'HEAD']);
    run(['checkout', '-qb', 'left']); writeFileSync(join(dir, 'left'), 'left'); run(['add', '.']); run(['commit', '-qm', 'left']);
    const left = run(['rev-parse', 'HEAD']);
    run(['checkout', '-qb', 'right', B]); writeFileSync(join(dir, 'right'), 'right'); run(['add', '.']); run(['commit', '-qm', 'right']);
    const right = run(['rev-parse', 'HEAD']);
    // Two default parents neither of which contains the other. commit-tree
    // makes the criss-cross ancestry exact, without duplicating path logic.
    const tree = run(['rev-parse', 'HEAD^{tree}']);
    const C = run(['commit-tree', tree, '-p', left, '-p', right, '-m', 'topic merge']);
    const T = run(['commit-tree', tree, '-p', right, '-p', left, '-m', 'default merge']);
    writeFileSync(join(dir, 'untracked'), 'preserve');
    const snapshot = () => ({refs: run(['show-ref']), head: run(['rev-parse', 'HEAD']), status: run(['status', '--porcelain=v1']), index: readFileSync(join(dir, '.git/index')), working: readFileSync(join(dir, 'right')), untracked: readFileSync(join(dir, 'untracked'))});
    const before = snapshot();
    const output = spawnSync(process.execPath, [resolve('.openspec-kit/bin/integrate.mjs'), 'integrate-paths', '--tip', C, '--base', B, '--expected-default', T, '--json'], { cwd: dir, encoding: 'utf8' });
    assert.equal(output.status, 1);
    const result = JSON.parse(output.stdout);
    assert.equal(result.status, 'stopped'); assert.deepEqual(result.paths, []);
    assert.match(result.reason, /ambiguous/u);
    assert.deepEqual(snapshot(), before);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
test('completion path report: bracket file names are reported as literal paths', () => {
  const dir = mkdtempSync(join(tmpdir(), 'osgk-bracket-paths-'));
  const run = (args, cwd = join(dir, 'work')) => {
    const output = spawnSync('git', args, { cwd, encoding: 'utf8' });
    assert.equal(output.status, 0, output.stderr);
    return output.stdout.trim();
  };
  try {
    run(['init', '-q', '--bare', '-b', 'main', 'remote.git'], dir);
    run(['clone', '-q', 'remote.git', 'work'], dir);
    run(['checkout', '-qb', 'main']);
    writeFileSync(join(dir, 'work', 'base'), 'base'); run(['add', '.']); run(['commit', '-qm', 'base']);
    const B = run(['rev-parse', 'HEAD']);
    run(['push', '-q', 'origin', 'main']);
    run(['checkout', '-qb', 'change/bracket-fixture']);
    mkdirSync(join(dir, 'work', 'jobs'));
    writeFileSync(join(dir, 'work', 'jobs', 'Table[Column].json'), '{}'); run(['add', '.']); run(['commit', '-qm', 'bracket']);
    const C = run(['rev-parse', 'HEAD']);
    const output = spawnSync(process.execPath, [resolve('.openspec-kit/bin/integrate.mjs'), 'integrate-paths', '--tip', C, '--base', B, '--expected-default', B, '--json'], { cwd: join(dir, 'work'), encoding: 'utf8' });
    const result = JSON.parse(output.stdout);
    assert.equal(result.status, 'ok', output.stdout);
    assert.deepEqual(result.paths, ['jobs/Table[Column].json']);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
