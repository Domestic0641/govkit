import './support/git-isolation.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync,rmSync,writeFileSync,chmodSync,existsSync,realpathSync,symlinkSync,renameSync,readFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {cleanupBranches,cleanupResult,eligibleBranch,parseCleanupArgs,validateEligiblePrefix} from '../.openspec-kit/lib/branch-cleanup.mjs';
import {gitFixture,checkout,run,realGit,writeGitStandIn,FIXTURE_URL} from './support/git-template.mjs';
import { release, entry, released, nativeScene } from './support/branch-cleanup-fixture.mjs';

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
