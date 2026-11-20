import './support/git-isolation.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, chmodSync,realpathSync,existsSync,rmSync,rmdirSync,readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve, dirname} from 'node:path';
import {spawnSync} from 'node:child_process';
import {guardedPush, parseIntegrationArgs} from '../.openspec-kit/lib/integrate.mjs';
import {gitFixture, run as gitRun, realGit, writeGitStandIn} from './support/git-template.mjs';
import { ghStandIn, sha, args, scene, removeRecoveryWorktree } from './support/default-branch-fixture.mjs';
import { tempDir } from './support/temp-dir.mjs';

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

test('real root command integrates a scoped tip, repeats idempotently, and stops on drift, a moved source and a restricted policy', t => {
  const fx = gitFixture(t), dir = fx.dir, remote = fx.remote, caller = fx.work, tools = join(dir,'tools');
  mkdirSync(tools);
  const run = gitRun;
  const B = fx.base;
  run(caller,['checkout','-b','improvement/test']); writeFileSync(join(caller,'approved'),'approved\n');
  run(caller,['add','approved']);run(caller,['commit','-m','approved']);const H=run(caller,['rev-parse','HEAD']);
  writeFileSync(join(caller,'untracked'),'preserve');
  const status=run(caller,['status','--porcelain=v1']);
  // Supply only the external repository identity; all ref/worktree operations
  // still execute real Git against the disposable local bare remote.
  writeGitStandIn(tools);chmodSync(join(tools,'git'),0o700);
  ghStandIn(tools,'ok');chmodSync(join(tools,'gh'),0o700);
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
  ghStandIn(tools,'restricted');
  const restricted=JSON.parse(invoke().stdout).result;assert.equal(restricted.status,'stopped');assert.match(restricted.reason,/policy pull-request/u);assert.equal(restricted.recoverableWorktree,null);
  assert.equal(run(remote,['rev-parse','main']),M);
  ghStandIn(tools,'ok');
});

test('a conflicting default leaves a recoverable worktree, and a default that moves before publication is not overwritten', t => {
  const {fx, dir, tools, remote, caller, run, B} = scene(t);
  const M = B;
  run(caller,['checkout','-b','improvement/conflict',B]);writeFileSync(join(caller,'base'),'topic conflict\n');run(caller,['add','base']);run(caller,['commit','-m','topic conflict']);
  const conflictH=run(caller,['rev-parse','HEAD']);
  run(caller,['checkout','-b','default-update',M]);writeFileSync(join(caller,'base'),'default conflict\n');run(caller,['add','base']);run(caller,['commit','-m','default conflict']);
  const advanced=run(caller,['rev-parse','HEAD']);run(caller,['push','origin','HEAD:main']);run(caller,['checkout','improvement/conflict']);
  const conflict=spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch','improvement/conflict','--tip',conflictH,'--base',B,'--expected-default',advanced,'--path','base','--json'],{encoding:'utf8',env:{...process.env,PATH:tools+':'+process.env.PATH}});
  const recovery=JSON.parse(conflict.stdout).result;assert.equal(recovery.status,'stopped');assert.equal(recovery.publication,'not-attempted');assert.ok(recovery.recoverableWorktree);removeRecoveryWorktree(t,caller,recovery.recoverableWorktree);
  assert.match(run(recovery.recoverableWorktree,['status','--porcelain=v1']),/UU base/u);assert.equal(run(remote,['rev-parse','main']),advanced);assert.equal(run(caller,['rev-parse','HEAD']),conflictH);
  run(caller,['checkout','-b','improvement/ambiguous',advanced]);writeFileSync(join(caller,'ambiguous'),'value\n');run(caller,['add','ambiguous']);run(caller,['commit','-m','ambiguous']);const ambiguousH=run(caller,['rev-parse','HEAD']);
  // Move default at the second policy inspection, after merge preparation.
  run(caller,['checkout','-b','race-default',advanced]);run(caller,['commit','--allow-empty','-m','race default']);const raceT=run(caller,['rev-parse','HEAD']);run(caller,['checkout','improvement/ambiguous']);
  const policyCount=join(dir,'policy-count');
  ghStandIn(tools,'race',{count:policyCount,raceT,caller});
  const raceArgs=['integrate','--target',caller,'--branch','improvement/ambiguous','--tip',ambiguousH,'--base',advanced,'--expected-default',advanced,'--path','ambiguous','--json'];
  const raced=JSON.parse(spawnSync(resolve('osgk'),raceArgs,{encoding:'utf8',env:{...process.env,PATH:tools+':'+process.env.PATH}}).stdout).result;
  assert.equal(raced.status,'stopped');assert.match(raced.reason,/default moved before publication/u);assert.ok(raced.recoverableWorktree);removeRecoveryWorktree(t,caller,raced.recoverableWorktree);assert.equal(run(remote,['rev-parse','main']),raceT);
});

test('a failed worktree add stops without a recovery worktree and leaves no temporary folder', t => {
  const {tools, caller, run, B} = scene(t);
  run(caller,['checkout','-b','improvement/add-fails']);writeFileSync(join(caller,'approved'),'approved\n');
  run(caller,['add','approved']);run(caller,['commit','-m','approved']);const H=run(caller,['rev-parse','HEAD']);
  writeGitStandIn(tools,{before:'case " $* " in *" worktree add "*) echo "synthetic worktree add failure" >&2; exit 1;; esac'});
  const privateTmp=tempDir(t,'osgk-add-fails-tmp-');
  const r=spawnSync(resolve('osgk'),['integrate','--target',caller,'--branch','improvement/add-fails','--tip',H,'--base',B,'--expected-default',B,'--path','approved','--json'],{encoding:'utf8',env:{...process.env,PATH:tools+':'+process.env.PATH,TMPDIR:privateTmp}});
  const result=JSON.parse(r.stdout).result;
  assert.equal(result.status,'stopped',JSON.stringify(result));assert.equal(result.recoverableWorktree,null);assert.equal(result.publication,'not-attempted');
  assert.deepEqual(readdirSync(privateTmp).filter(name=>name.startsWith('osgk-integrate-')),[]);
});
