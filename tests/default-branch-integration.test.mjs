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
  for (const path of ['/absolute','../escape','x/../escape','x/*','-option','C:/escape','x\\escape','x//y']) {
    assert.throws(() => parseIntegrationArgs([...args.slice(0,-1),path], process.cwd()));
  }
  for (const branch of ['-option','x..y','x@{y','x.lock','x/../y']) assert.throws(() => parseIntegrationArgs(['--branch',branch,...args.slice(2)],process.cwd()));
  assert.throws(() => parseIntegrationArgs(args.filter((_,i) => i !== 6 && i !== 7),process.cwd()));
});
test('root dispatcher supplies help and versioned refusal, not updater fallback', () => {
  const help = spawnSync('./osgk',['integrate','--help'],{encoding:'utf8'});
  assert.equal(help.status,0); assert.match(help.stdout,/--expected-default/u);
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
  run(caller,['config','user.name','Test']); run(caller,['config','user.email','test@example.invalid']);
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
  assert.match(JSON.parse(limited.stdout).result.reason,/approved paths/u);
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
  // Success-only teardown: failed runs retain their exact diagnostic fixture.
  for(const path of [recovery.recoverableWorktree,raced.recoverableWorktree]){
    if(run(path,['status','--porcelain=v1']).includes('UU '))run(path,['merge','--abort']);
    run(caller,['worktree','remove',path]);rmdirSync(dirname(path));
  }
  rmSync(dir,{recursive:true});





});

test('command-local verifier refuses a different advertised old tip', () => {
  const dir=mkdtempSync(join(tmpdir(),'osgk-push-test-'));
  const run=(cwd,args)=>{const r=spawnSync('git',args,{cwd,encoding:'utf8'});assert.equal(r.status,0,r.stderr);return r.stdout.trim();};
  const remote=join(dir,'remote.git'),caller=join(dir,'caller');
  run(dir,['init','--bare','--initial-branch=main',remote]);run(dir,['clone',remote,caller]);
  run(caller,['config','user.name','Test']);run(caller,['config','user.email','test@example.invalid']);
  run(caller,['commit','--allow-empty','-m','base']);const B=run(caller,['rev-parse','HEAD']);run(caller,['push','origin','main']);
  run(caller,['commit','--allow-empty','-m','candidate']);const H=run(caller,['rev-parse','HEAD']);
  const refused=guardedPush(caller,'origin',{localRef:H,localTip:H,remoteRef:'refs/heads/main',oldTip:'0'.repeat(40)});
  assert.notEqual(refused.status,0);assert.equal(run(remote,['rev-parse','main']),B);
  const accepted=guardedPush(caller,'origin',{localRef:H,localTip:H,remoteRef:'refs/heads/main',oldTip:B});
  assert.equal(accepted.status,0,accepted.stderr);assert.equal(run(remote,['rev-parse','main']),H);rmSync(dir,{recursive:true});
});
