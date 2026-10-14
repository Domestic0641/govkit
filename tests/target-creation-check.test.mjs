import assert from 'node:assert/strict';
import test from 'node:test';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {inspectTargetCreation, createCreationApiReader} from '../.openspec-kit/lib/target-creation-check.mjs';

const repository = 'owner/project';
const sha = 'a'.repeat(40), tree = 'b'.repeat(40), blob = 'c'.repeat(40);
function api({branches = [{name: 'main', commit: {sha}}], pulls = [], entries = [], truncated = false, intercept = null} = {}) {
  const calls = [];
  const request = async endpoint => {
    calls.push(endpoint);
    const overridden = intercept?.(endpoint, calls);
    if (overridden !== undefined) return overridden;
    if (endpoint === `/repos/${repository}`) return {id: 1, full_name: repository, default_branch: 'main'};
    if (endpoint.includes('/branches?')) return branches;
    if (endpoint.includes('/pulls?')) return pulls;
    if (endpoint.includes('/git/commits/')) return {sha: endpoint.split('/').at(-1), tree: {sha: tree}};
    if (endpoint.includes('/git/trees/')) return {sha: tree, truncated, tree: entries};
    assert.fail('Unexpected API request: ' + endpoint);
  };
  return {request, calls};
}
const inspect = (fixture, extra = {}) => inspectTargetCreation({repository, kind: 'change', identity: 'candidate', request: fixture.request, ...extra});
const pull = {number: 2, state: 'open', merged_at: null, draft: true, head: {sha, ref: 'topic', repo: {full_name: 'fork/project'}}, base: {repo: {full_name: repository}}};
const marker = path => ({path, type: 'blob', mode: '100644', sha: blob});

test('creation observes complete membership and reuses equal immutable objects without a write route', async () => {
  const fixture = api({branches: [{name: 'main', commit: {sha}}, {name: 'topic', commit: {sha}}], pulls: [pull]});
  const result = await inspect(fixture);
  assert.equal(result.status, 'clear');
  assert.equal(result.coverage.complete, true);
  assert.equal(result.sources.length, 3);
  assert.equal(fixture.calls.filter(path => path.includes('/git/commits/')).length, 1);
  assert.equal(fixture.calls.filter(path => path.includes('/git/trees/')).length, 1);
  assert.equal(fixture.calls.filter(path => path.includes('/branches?')).length, 2, 'membership checked again after content reads');
  assert.match(result.permission, /Evidence only/);
});

test('creation paginates all branch and draft PR heads to immutable content', async () => {
  const first = Array.from({length: 100}, (_, i) => ({name: i === 0 ? 'main' : 'branch-' + i, commit: {sha}}));
  const fixture = api({pulls: [pull], intercept: path => path.includes('/branches?') ? path.endsWith('page=1') ? first : [{name: 'last', commit: {sha}}] : undefined});
  const result = await inspect(fixture);
  assert.equal(result.status, 'clear');
  assert.equal(result.binding.branches.length, 101);
  assert.equal(result.sources.length, 102);
  assert.equal(result.binding.pulls[0].draft, true);
  assert.equal(fixture.calls.filter(path => path.endsWith('page=2')).length, 2);
});

test('exact active/archive/canonical-branch collisions stop creation and preserve attribution', async () => {
  for (const [kind, path] of [['change','openspec/changes/candidate/.openspec.yaml'], ['change','openspec/changes/archive/2026-10-01-candidate/.openspec.yaml'], ['roadmap','roadmaps/candidate/roadmap.md'], ['improvement','improvements/bugs/candidate/improvement.md'], ['improvement','improvements/features/candidate/improvement.md'], ['improvement','improvements/archive/2026-10-01-candidate/improvement.md']]) {
    const result = await inspect(api({entries: [marker(path)]}), {kind});
    assert.equal(result.status, 'collision');
    assert.equal(result.collisions[0].path, path);
    assert.equal(result.collisions[0].sha, sha);
    assert.equal(result.collisions[0].blob, blob);
  }
  const branches = [{name: 'main', commit: {sha}}, {name: 'change/candidate', commit: {sha}}];
  assert.equal((await inspect(api({branches}))).collisions[0].match, 'canonical-branch-identity');
  const fromPull = await inspect(api({pulls: [{...pull, head: {...pull.head, ref: 'change/candidate'}}]}));
  assert.equal(fromPull.status, 'collision');
  assert.equal(fromPull.collisions[0].number, pull.number);
  assert.equal(fromPull.collisions[0].draft, true);
});

test('truncation, inaccessible fork heads, malformed coverage and page limits never clear absence', async () => {
  const fixtures = [
    [api({truncated: true}), 'tree-truncated'],
    [api({pulls: [{...pull, head: {...pull.head, sha: 'd'.repeat(40)}}], intercept: path => {if (path.startsWith('/repos/fork/')) throw Object.assign(Error('private path/token must not appear'), {code: 'necessary-source-inaccessible'});}}), 'necessary-source-inaccessible'],
    [api({pulls: [{...pull, head: {...pull.head, repo: null}}]}), 'pr-binding-unverified'],
    [api({branches: []}), 'branch-coverage-unverified'],
    [api({intercept: path => path.includes('/branches?') ? Array.from({length: 100}, (_, i) => ({name: 'branch-' + i, commit: {sha}})) : undefined}), 'api-page-limit'],
    [api({entries: [{...marker('openspec/changes/candidate/.openspec.yaml'), mode: '120000'}]}), 'target-marker-unverified'],
  ];
  for (const [fixture, diagnostic] of fixtures) {
    const result = await inspect(fixture);
    assert.equal(result.status, 'incomplete');
    assert.equal(result.coverage.complete, false);
    assert.equal(result.diagnostic, diagnostic);
    assert.doesNotMatch(JSON.stringify(result), /private path\/token/);
  }
});

test('a changed branch or PR membership/head invalidates retained creation evidence', async () => {
  const previous = await inspect(api());
  assert.equal((await inspect(api(), {previous})).status, 'clear');
  for (const fixture of [api({branches: [{name:'main',commit:{sha}}, {name:'new-branch',commit:{sha}}]}), api({pulls:[pull]}), api({branches:[{name:'main',commit:{sha:'d'.repeat(40)}}]})]) {
    const changed = await inspect(fixture, {previous});
    assert.equal(changed.status, 'changed');
    assert.equal(changed.coverage.complete, true);
    assert.notEqual(changed.bindingDigest, previous.bindingDigest);
  }
  let lists = 0;
  const drifting = api({intercept: path => path.includes('/branches?') && ++lists > 1 ? [{name:'main',commit:{sha:'d'.repeat(40)}}] : undefined});
  assert.equal((await inspect(drifting)).diagnostic, 'membership-changed-during-scan');
  const unavailable = api({intercept: () => {throw Error('secret');}});
  const refused = await inspect(unavailable, {previous});
  assert.equal(refused.status, 'incomplete');
  assert.doesNotMatch(JSON.stringify(refused), /secret/);
});

test('normal gh authentication is used only for bounded GET calls and safe errors', async () => {
  let invocation;
  const reader = createCreationApiReader({spawn: (...args) => {invocation = args; return {status: 0, stdout: '{"ok":true}'};}});
  assert.deepEqual(await reader('/repos/owner/project', {timeout: 123, maxBuffer: 4096}), {ok:true});
  assert.equal(invocation[0], 'gh');
  assert.ok(invocation[1].includes('GET'));
  assert.equal(invocation[2].timeout, 123);
  for (const [result, code] of [[{status:1,stderr:'private-token HTTP 403'},'api-access-or-rate-limit'], [{error:{code:'ETIMEDOUT'}},'api-time-limit'], [{status:0,stdout:'not JSON'},'api-invalid-json']]) {
    await assert.rejects(createCreationApiReader({spawn: () => result})('/repos/owner/project', {timeout:123,maxBuffer:4096}), error => error.code === code && !error.message.includes('private-token'));
  }
});


test('cached equal-head classification still obeys time and retained-evidence bounds',async()=>{
 const branches=Array.from({length:99},(_,i)=>({name:i===0?'main':'topic-'+i,commit:{sha}}));
 let clock=0;
 const timed=await inspect(api({branches}),{now:()=>++clock*1000});
 assert.equal(timed.status,'incomplete');assert.equal(timed.diagnostic,'api-time-limit');
 assert.ok(timed.sources.length<branches.length,'deadline checked between cached heads');
 const large=Array.from({length:200},(_,i)=>({name:i===0?'main':'component/'.repeat(50)+'topic-'+i,commit:{sha}}));
 const entries=Array.from({length:100},(_,i)=>marker(`openspec/changes/archive/2026-${String(1+Math.floor(i/10)).padStart(2,'0')}-${String(1+i%10).padStart(2,'0')}-candidate/.openspec.yaml`));
 const fixture=api({entries,intercept:path=>{
  if(!path.includes('/branches?'))return undefined;
  const page=Number(new URL('https://example.invalid'+path).searchParams.get('page'));
  return large.slice((page-1)*100,page*100);
 }});
 const bounded=await inspect(fixture);
 assert.equal(bounded.status,'incomplete');assert.equal(bounded.diagnostic,'creation-evidence-limit');
 assert.equal(bounded.coverage.complete,false);
 assert.ok(Buffer.byteLength(JSON.stringify(bounded))<=bounded.coverage.limits.evidenceBytes);
});


test('root creation front door returns clear/collision/incomplete without credential or Git effects',async(t)=>{
 if(process.platform==='win32'){t.skip('Linux fake-gh executable; native Windows front door needs host verification');return;}
 const directory=await mkdtemp(join(tmpdir(),'osgk-creation-cli-'));
 try {
  const gh=join(directory,'gh');
  await writeFile(gh,`#!${process.execPath}
const path=process.argv.at(-1),mode=process.env.OSGK_CREATION_TEST_CASE;
if(mode==='inaccessible'){process.stderr.write('private-token HTTP 403');process.exit(1);}
const sha='a'.repeat(40),tree='b'.repeat(40),blob='c'.repeat(40);
let result;
if(path==='/repos/owner/project')result={id:1,full_name:'owner/project',default_branch:'main'};
else if(path.includes('/branches?'))result=[{name:'main',commit:{sha}}];
else if(path.includes('/pulls?'))result=[];
else if(path.includes('/git/commits/'))result={sha,tree:{sha:tree}};
else if(path.includes('/git/trees/'))result={sha:tree,truncated:false,tree:mode==='collision'?[{path:'openspec/changes/candidate/.openspec.yaml',type:'blob',mode:'100644',sha:blob}]:[]};
else process.exit(2);
process.stdout.write(JSON.stringify(result));`,{mode:0o700});
  for(const [mode,status,exit]of [['clear','clear',0],['collision','collision',1],['inaccessible','incomplete',1]]){
   const env={...process.env,PATH:directory+':'+process.env.PATH,OSGK_CREATION_TEST_CASE:mode};
   delete env.OSGK_PI_ACTION_CONTEXT;delete env.OSGK_PI_CONFIRMATION_TRANSPORT;
   const result=spawnSync(process.execPath,['.openspec-kit/bin/osgk.mjs','target-creation-check','--repository','owner/project','--kind','change','--identity','candidate','--json'],{env,encoding:'utf8',timeout:10000});
   assert.equal(result.status,exit,result.stderr);
   assert.equal(JSON.parse(result.stdout).status,status);
   assert.doesNotMatch(result.stdout+result.stderr,/private-token/);
  }
 } finally {await rm(directory,{recursive:true,force:true});}
});
