import './support/git-isolation.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, chmodSync,realpathSync,existsSync,rmSync,rmdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve, dirname} from 'node:path';
import {spawnSync} from 'node:child_process';
import {guardedPush, parseIntegrationArgs} from '../.openspec-kit/lib/integrate.mjs';
import {gitFixture, run as gitRun, realGit, writeGitStandIn} from './support/git-template.mjs';
import { paseoStandIn, ghStandIn, args, removeRecoveryWorktree } from './support/default-branch-fixture.mjs';

test('integrate cleans a declared branch family only when --eligible-prefix names it', t => {
  const fx = gitFixture(t), dir = fx.dir, remote = fx.remote, caller = fx.work, tools = join(dir,'tools');
  mkdirSync(tools);
  const run = gitRun;
  let T = fx.base;
  writeGitStandIn(tools);chmodSync(join(tools,'git'),0o700);
  ghStandIn(tools,'ok');chmodSync(join(tools,'gh'),0o700);
  paseoStandIn(tools);chmodSync(join(tools,'paseo'),0o700);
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

test('command-local verifier refuses a different advertised old tip', t => {
  const fx=gitFixture(t),{remote,work:caller}=fx,run=gitRun,B=fx.base;
  run(caller,['remote','set-url','origin',remote]);
  run(caller,['commit','--allow-empty','-m','candidate']);const H=run(caller,['rev-parse','HEAD']);
  const refused=guardedPush(caller,'origin',{localRef:H,localTip:H,remoteRef:'refs/heads/main',oldTip:'0'.repeat(40)});
  assert.notEqual(refused.status,0);assert.equal(run(remote,['rev-parse','main']),B);
  const accepted=guardedPush(caller,'origin',{localRef:H,localTip:H,remoteRef:'refs/heads/main',oldTip:B});
  assert.equal(accepted.status,0,accepted.stderr);assert.equal(run(remote,['rev-parse','main']),H);
});

test('integration advances a clean primary default without changing the separate caller', t => {
  const fx = gitFixture(t), dir = fx.dir, remote = fx.remote, primary = fx.work, caller = join(dir,'caller'), tools = join(dir,'tools');
  mkdirSync(tools);
  const run = gitRun;
  const B = fx.base;
  run(primary,['worktree','add','-b','improvement/test',caller]);
  writeFileSync(join(primary,'untracked'),'primary preserve');
  writeFileSync(join(caller,'approved'),'approved\n');
  run(caller,['add','approved']);run(caller,['commit','-m','approved']);const H=run(caller,['rev-parse','HEAD']);
  writeFileSync(join(caller,'untracked'),'preserve');
  const status=run(caller,['status','--porcelain=v1']);
  // Supply only the external repository identity; all ref/worktree operations
  // still execute real Git against the disposable local bare remote.
  writeGitStandIn(tools);chmodSync(join(tools,'git'),0o700);
  ghStandIn(tools,'ok');chmodSync(join(tools,'gh'),0o700);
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
    const fx = gitFixture(t), dir = fx.dir, remote = fx.remote, caller = fx.work, tools = join(dir, 'tools');
    mkdirSync(tools);
    const run = gitRun;
    const B = fx.base;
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
    writeGitStandIn(tools);
    ghStandIn(tools,'ok');
    chmodSync(join(tools, 'git'), 0o700); chmodSync(join(tools, 'gh'), 0o700);
    paseoStandIn(tools);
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
      else { assert.ok(result.recoverableWorktree, JSON.stringify(result)); removeRecoveryWorktree(t, caller, result.recoverableWorktree); }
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

test('completion path report: bracket file names are reported as literal paths', t => {
  const fx = gitFixture(t), work = fx.work, B = fx.base;
  const run = args => gitRun(work, args);
  run(['checkout', '-qb', 'change/bracket-fixture']);
  mkdirSync(join(work, 'jobs'));
  writeFileSync(join(work, 'jobs', 'Table[Column].json'), '{}'); run(['add', '.']); run(['commit', '-qm', 'bracket']);
  const C = run(['rev-parse', 'HEAD']);
  const output = spawnSync(process.execPath, [resolve('.openspec-kit/bin/integrate.mjs'), 'integrate-paths', '--tip', C, '--base', B, '--expected-default', B, '--json'], { cwd: work, encoding: 'utf8' });
  const result = JSON.parse(output.stdout);
  assert.equal(result.status, 'ok', output.stdout);
  assert.deepEqual(result.paths, ['jobs/Table[Column].json']);
});
