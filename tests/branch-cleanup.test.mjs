import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,chmodSync,existsSync,realpathSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {eligibleBranch,parseCleanupArgs} from '../.openspec-kit/lib/branch-cleanup.mjs';
test('cleanup bounds selectors, families and local-only mode',()=>{
  for(const b of ['improvement/a','roadmap/a','change/a','osgk/upgrade-a','osgk/install-a'])assert.equal(eligibleBranch(b),true);
  for(const b of ['main','archive/a','feature/a','osgk/other-a'])assert.equal(eligibleBranch(b),false);
  assert.throws(()=>parseCleanupArgs([],process.cwd()));assert.throws(()=>parseCleanupArgs(['--sweep','--branch','change/a'],process.cwd()));
  assert.throws(()=>parseCleanupArgs(['--sweep','--local-only'],process.cwd()));
  assert.equal(parseCleanupArgs(['--sweep','--local-only','--integration-tip','a'.repeat(40)],process.cwd()).localOnly,true);
});
test('root cleanup help and refusal use the command contract',()=>{
  const help=spawnSync('./osgk',['branch-cleanup','--help'],{encoding:'utf8'});assert.equal(help.status,0);assert.match(help.stdout,/--release-file/u);
  const refusal=spawnSync('./osgk',['branch-cleanup','--json'],{encoding:'utf8'});assert.equal(refusal.status,1);assert.equal(JSON.parse(refusal.stdout).result.schema,'osgk-branch-cleanup/v1');
});

test('production cleanup inventory retains missing release and removes exactly released manual merges',()=>{
  const dir=mkdtempSync(join(tmpdir(),'osgk-cleanup-test-')),remote=join(dir,'remote.git'),root=join(dir,'root'),neutral=join(dir,'neutral'),tools=join(dir,'tools');mkdirSync(tools);
  const run=(cwd,args)=>{const r=spawnSync('git',args,{cwd,encoding:'utf8'});assert.equal(r.status,0,r.stderr);return r.stdout.trim();};
  run(dir,['init','--bare','--initial-branch=main',remote]);run(dir,['clone',remote,root]);run(root,['config','user.name','Test']);run(root,['config','user.email','test@example.invalid']);run(root,['commit','--allow-empty','-m','base']);const T=run(root,['rev-parse','HEAD']);run(root,['push','origin','main']);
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
  const invoke=(args)=>{const r=spawnSync(resolve('osgk'),['branch-cleanup','--target',neutral,'--json',...args],{encoding:'utf8',env});return {code:r.status,...JSON.parse(r.stdout).result};};
  const candidates=[];
  for(const [i,branch] of ['improvement/a','roadmap/a','change/a','osgk/upgrade-a','osgk/install-a'].entries()){
    const path=join(dir,'candidate-'+i);run(root,['worktree','add','-b',branch,path,T]);run(root,['push','origin',branch]);
    candidates.push({branch,worktreePath:realpathSync(path),expectedLocalTip:T,expectedRemoteTip:T,sourceKind:'owner-release',provenance:'fixture owner releases exact candidate with no dependency/recovery need',operationId:'fixture-operation'});
  }
  const common=realpathSync(join(root,'.git')),file=join(dir,'release.json');
  writeFileSync(file,JSON.stringify({repository:realpathSync(neutral),commonDirectory:common,operationId:'fixture-operation',candidates}));
  const inventory=invoke(['--sweep','--dry-run']);assert.equal(inventory.code,0);assert.equal(inventory.candidates.length,5);assert.ok(inventory.candidates.every(c=>c.local==='retained'));
  const missing=invoke(['--branch','improvement/a']);assert.match(missing.candidates[0].reason,/release/u);assert.ok(existsSync(candidates[0].worktreePath));
  const stale=invoke(['--branch','improvement/a','--release-file',file,'--operation-id','other-operation']);assert.match(stale.candidates[0].reason,/release/u);

  const releaseArgs=['--release-file',file,'--operation-id','fixture-operation'];
  // Withheld release remains decisive even for a clean contained candidate.
  const withheld={repository:realpathSync(neutral),commonDirectory:common,operationId:'fixture-operation',candidates:candidates.slice(1)};
  writeFileSync(file,JSON.stringify(withheld));assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/release/u);
  const full={...withheld,candidates};writeFileSync(file,JSON.stringify(full));
  writeFileSync(join(candidates[0].worktreePath,'untracked'),'recovery');assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/recovery/u);
  run(candidates[0].worktreePath,['clean','-f','--','untracked']);
  run(root,['worktree','lock',candidates[0].worktreePath]);assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/locked/u);run(root,['worktree','unlock',candidates[0].worktreePath]);
  writeFileSync(paseo,'#!/usr/bin/env node\nconsole.log(JSON.stringify([{workspaceId:"held",cwd:'+JSON.stringify(candidates[0].worktreePath)+'}]));\n');assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/Paseo-held/u);
  writeFileSync(paseo,'#!/usr/bin/env node\nprocess.exit(1);\n');assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/unavailable/u);
  writeFileSync(paseo,'#!/usr/bin/env node\nconsole.log("[]");\n');
  run(candidates[0].worktreePath,['config','--local','core.excludesFile',join(dir,'ignore')]);writeFileSync(join(dir,'ignore'),'ignored-recovery\n');writeFileSync(join(candidates[0].worktreePath,'ignored-recovery'),'recover');assert.match(invoke(['--branch','improvement/a',...releaseArgs]).candidates[0].reason,/recovery/u);
  run(candidates[0].worktreePath,['clean','-fX','--','ignored-recovery']);
  const removed=invoke(['--sweep','--release-file',file,'--operation-id','fixture-operation']);assert.equal(removed.code,0,JSON.stringify(removed));assert.ok(removed.candidates.every(c=>c.local==='removed'&&c.remote==='removed'),JSON.stringify(removed));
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
  const absent=invoke(['--branch','improvement/a']);assert.equal(absent.candidates[0].local,'absent');assert.equal(absent.candidates[0].remote,'absent');
  for(const branch of ['main','archive/a','feature/a'])assert.equal(invoke(['--branch',branch]).candidates[0].reason,'excluded branch');
  // Completion keeps its own no-ff merge; local-only cleanup never publishes it.
  const completeBranch='change/completion',completePath=join(dir,'completion');run(root,['worktree','add','-b',completeBranch,completePath,T]);run(completePath,['-c','user.name=T','-c','user.email=t@e','commit','--allow-empty','-m','accepted/completed']);const C=run(completePath,['rev-parse','HEAD']);
  run(root,['-c','user.name=T','-c','user.email=t@e','merge','--no-ff','--no-edit',C]);const M=run(root,['rev-parse','HEAD']);assert.equal(run(root,['show','-s','--format=%P',M]),T+' '+C);
  writeFileSync(file,JSON.stringify({...full,candidates:[{branch:completeBranch,worktreePath:realpathSync(completePath),expectedLocalTip:C,expectedRemoteTip:null,sourceKind:'owner-release',provenance:'completed fixture released by owner',operationId:'fixture-operation'}]}));
  const local=invoke(['--branch',completeBranch,'--local-only','--integration-tip',M,...releaseArgs]);assert.equal(local.code,0,JSON.stringify(local));assert.equal(local.candidates[0].local,'removed');assert.equal(run(remote,['rev-parse','main']),T);assert.equal(local.mode,'local-only');
  rmSync(dir,{recursive:true});

});
