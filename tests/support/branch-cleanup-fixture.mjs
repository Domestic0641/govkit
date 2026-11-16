// Fixtures split out of branch-cleanup.test.mjs so each resulting test file stays inside the per-file time limit.
import './git-isolation.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync,rmSync,writeFileSync,chmodSync,existsSync,realpathSync,symlinkSync,renameSync,readFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {cleanupBranches,cleanupResult,eligibleBranch,parseCleanupArgs,validateEligiblePrefix} from '../../.openspec-kit/lib/branch-cleanup.mjs';
import {gitFixture,checkout,run,realGit,writeGitStandIn,FIXTURE_URL} from './git-template.mjs';

// ---- stand-ins for the tools around Git (not for Git itself) ----
// The commands under test ask the external tools only for fixed answers. `git`
// is a shell script (see tests/support/git-template.mjs); `paseo` is one too.
export const paseoScript=text=>`#!/bin/sh\n${text}\n`;

export const paseoEmpty=paseoScript("echo '[]'");

export function write(file,body){writeFileSync(file,body);chmodSync(file,0o700);}

export const ghScript=`#!/usr/bin/env node
const endpoint=process.argv.at(-1);let value;
if(endpoint.includes('/rules/branches/'))value=[[]];else if(endpoint.includes('/branches/'))value={name:decodeURIComponent(endpoint.split('/branches/')[1]),protected:false};else if(endpoint.includes('/pulls?'))value=[];else value={full_name:'example/fixture',allow_merge_commit:true,delete_branch_on_merge:false};console.log(JSON.stringify(value));
`;

// One cleanup invocation: through the real root command (`cli`), or in this
// process (`invoke`) with the same environment and working directory the child
// would have had. Both return {code, ...result}.
export function toolbox(t,{release}={}){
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

export const release=(ctx,candidates,extra={})=>({repository:realpathSync(ctx.root),commonDirectory:realpathSync(join(ctx.root,'.git')),operationId:'fixture-operation',candidates,...extra});

export const entry=(branch,path,tip,extra={})=>({branch,worktreePath:realpathSync(path),expectedLocalTip:tip,expectedRemoteTip:null,sourceKind:'owner-release',provenance:'fixture owner releases exact candidate with no dependency/recovery need',operationId:'fixture-operation',...extra});

export const releaseArgs=['--release-file','RELEASE','--operation-id','fixture-operation'];

// The five eligible families, each a pushed worktree on the manually merged tip.
export function released(t){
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

// Native ownership: the environment has no Paseo launcher, so only owner or
// creator evidence in the release can establish who owns the worktree.
export function nativeScene(t){
  const s=released(t),{root,dir,T}=s;
  const nativeTools=join(dir,'native-tools');mkdirSync(nativeTools);symlinkSync(realGit,join(nativeTools,'git'));symlinkSync(process.execPath,join(nativeTools,'node'));
  const nativeEnv={...process.env,PATH:nativeTools+':/usr/bin:/bin'};for(const key of Object.keys(nativeEnv))if(key.startsWith('PASEO_'))delete nativeEnv[key];
  const nativeEntry=(branch,path,tip,extra={})=>entry(branch,path,tip,{provenance:'owner releases exact historical native candidate',nativeOwnership:{kind:'owner-native',provenance:'owner attests native ownership and no provider use'},...extra});
  const localArgs=branch=>['--branch',branch,'--local-only','--integration-tip',T,'--default-branch','main',...s.args];
  return {...s,nativeEnv,nativeEntry,localArgs};
}
