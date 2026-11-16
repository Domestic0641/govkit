import './support/git-isolation.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync,rmSync,writeFileSync,chmodSync,existsSync,realpathSync,symlinkSync,renameSync,readFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {cleanupBranches,cleanupResult,eligibleBranch,parseCleanupArgs,validateEligiblePrefix} from '../.openspec-kit/lib/branch-cleanup.mjs';
import {gitFixture,checkout,run,realGit,writeGitStandIn,FIXTURE_URL} from './support/git-template.mjs';
import { paseoScript, paseoEmpty, write, release, entry, released } from './support/branch-cleanup-fixture.mjs';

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
