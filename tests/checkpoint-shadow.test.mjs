import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, writeFileSync, cpSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import test from 'node:test';

const root = resolve(import.meta.dirname, '..');
const shadowCli = join(root, 'scripts/checkpoint-shadow.mjs');
const modelCli = join(root, 'scripts/checkpoint-model.mjs');
const modelPath = join(root, 'experiments/governable-checkpoint-interpreter/model.json');

function runCli(cli, args, cwd=root) {
  const result = spawnSync(process.execPath, [cli, ...args], { cwd, encoding:'utf8' });
  return { ...result, json: JSON.parse(result.stdout) };
}
function run(args,cwd=root){return runCli(shadowCli,args,cwd);}
function runModel(args,cwd=root){return runCli(modelCli,args,cwd);}
function git(repo, ...args) { return execFileSync('git', args, { cwd:repo, encoding:'utf8' }).trim(); }
function repoFixture() {
  const repo=mkdtempSync(join(tmpdir(),'checkpoint-shadow-'));
  git(repo,'init','-q'); git(repo,'config','user.name','Fixture'); git(repo,'config','user.email','fixture@example.invalid');
  writeFileSync(join(repo,'owned.txt'),'base\n'); git(repo,'add','owned.txt'); git(repo,'commit','-qm','base');
  return repo;
}
function identity(repo) {
  return {
    status:git(repo,'status','--porcelain=v2','--branch','--untracked-files=all'),
    head:git(repo,'rev-parse','HEAD'),
    refs:git(repo,'for-each-ref','--format=%(refname):%(objectname)'),
    config:git(repo,'config','--local','--list'),
    objects:git(repo,'count-objects','-v'),
    remotes:git(repo,'remote','-v'),
    hooks:Object.fromEntries(readdirSync(join(repo,'.git','hooks')).sort().map(name=>[name,readFileSync(join(repo,'.git','hooks',name)).toString('base64')]))
  };
}
function isolatedTree(){
  const tree=mkdtempSync(join(tmpdir(),'checkpoint-tree-'));
  mkdirSync(join(tree,'scripts'),{recursive:true});mkdirSync(join(tree,'experiments'),{recursive:true});mkdirSync(join(tree,'.openspec-kit','standards'),{recursive:true});
  cpSync(join(root,'scripts','checkpoint-shadow.mjs'),join(tree,'scripts','checkpoint-shadow.mjs'));
  cpSync(join(root,'scripts','checkpoint-model.mjs'),join(tree,'scripts','checkpoint-model.mjs'));
  cpSync(join(root,'experiments','governable-checkpoint-interpreter'),join(tree,'experiments','governable-checkpoint-interpreter'),{recursive:true});
  cpSync(join(root,'.openspec-kit','GOVERNANCE.md'),join(tree,'.openspec-kit','GOVERNANCE.md'));
  for(const name of ['operations-and-handoffs.md','review-and-response.md'])cpSync(join(root,'.openspec-kit','standards',name),join(tree,'.openspec-kit','standards',name));
  return tree;
}
function packet(snapshot, modelIdentity, values, paths=['owned.txt']) {
  return {version:1,authorizedPaths:paths,items:Object.entries(values).map(([kind,response])=>({kind,issuerRole:kind==='authority'?'owner':'agent',target:'fixture',scope:paths.slice(),time:'2026-08-15T00:00:00Z',source:'test-fixture',repositorySnapshot:snapshot,modelSnapshot:modelIdentity,invalidation:'any repository or model drift',redaction:'no sensitive values retained',response}))};
}

test('validates frozen sources, graph, coverage, and generated projection', () => {
  const result=run(['validate']); assert.equal(result.status,0); assert.equal(result.json.status,'success'); assert.equal(result.json.coverage.cases,4);
});

test('project regeneration is byte-identical', () => {
  const path=join(root,'experiments/governable-checkpoint-interpreter/derived/reference.md');
  const before=readFileSync(path); const result=runModel(['project','--write-generated-reference']); const after=readFileSync(path);
  assert.equal(result.status,0); assert.deepEqual(after,before);
});

test('maintenance projection is read-only by default and writes only its explicit target', () => {
  const canonical=join(root,'experiments/governable-checkpoint-interpreter/derived/reference.md'); const before=readFileSync(canonical);
  const rendered=spawnSync(process.execPath,[modelCli,'project'],{cwd:root,encoding:'utf8'}); assert.equal(rendered.status,0); assert.match(rendered.stdout,/Derived experimental output/); assert.deepEqual(readFileSync(canonical),before);
  const target=join(mkdtempSync(join(tmpdir(),'checkpoint-projection-')),'reference.md'); const written=runModel(['project','--output',target]); assert.equal(written.status,0); assert.deepEqual(readFileSync(target),before); assert.deepEqual(readFileSync(canonical),before);
});

test('operational command has no writer or maintenance modes', () => {
  const source=readFileSync(shadowCli,'utf8'); assert.doesNotMatch(source,/writeFileSync|appendFile|createWriteStream|from .*checkpoint-model|import\(.*checkpoint-model/);
  for(const mode of ['project','semantic-diff']){const result=run([mode]);assert.equal(result.status,2);assert.equal(result.json.code,'usage');}
});

test('semantic diff separates consequential node classes', () => {
  const dir=mkdtempSync(join(tmpdir(),'checkpoint-semantic-')); const old=join(dir,'old.json'), next=join(dir,'next.json');
  cpSync(modelPath,old); const model=JSON.parse(readFileSync(modelPath,'utf8')); model.nodes.find(n=>n.id==='cp.effect.create').effect+=' changed'; writeFileSync(next,JSON.stringify(model));
  const result=runModel(['semantic-diff',old,next]); assert.equal(result.status,0); assert.deepEqual(result.json.changes['effect-preview'].changed,['cp.effect.create']); assert.deepEqual(result.json.changes.rule.changed,[]);
});

test('shadow stops at an unsupplied judgment port and does not mutate a real repository', () => {
  const repo=repoFixture(); writeFileSync(join(repo,'owned.txt'),'dirty\n'); const before=identity(repo);
  const result=run(['shadow','--repo',repo]); assert.equal(result.status,0); assert.equal(result.json.status,'port'); assert.equal(result.json.trace.at(-1).id,'cp.judgment.ownership'); assert.deepEqual(identity(repo),before); assert.deepEqual(result.json.performedEffects,[]);
});

test('provenance-bearing inputs reach a create preview without performing it', () => {
  const repo=repoFixture(); writeFileSync(join(repo,'owned.txt'),'dirty\n'); const before=identity(repo);
  const first=run(['shadow','--repo',repo]); const evidence=join(mkdtempSync(join(tmpdir(),'checkpoint-evidence-')),'evidence.json'); writeFileSync(evidence,JSON.stringify(packet(first.json.repositorySnapshot,first.json.modelIdentity,{ownership:'confirmed',authority:'granted',requestedAction:'create'})));
  const result=run(['shadow','--repo',repo,'--evidence',evidence]); assert.equal(result.json.status,'success'); assert.match(result.json.intendedEffect.description,/create one lifecycle-prefixed/); assert.deepEqual(result.json.intendedEffect.authorizedPaths,['owned.txt']); assert.deepEqual(identity(repo),{...before,status:git(repo,'status','--porcelain=v2','--branch','--untracked-files=all')}); assert.equal(git(repo,'rev-parse','HEAD'),before.head);
});

test('create and amend previews preserve every authorized path verbatim through ports and effect output', () => {
  const repo=repoFixture(); const first=run(['shadow','--repo',repo]);
  const paths=['delivery/owned.txt','openspec/changes/fixture-checkpoint-change/evidence.md','openspec/changes/fixture-checkpoint-change/tasks.md'];
  for(const values of [
    {ownership:'confirmed',authority:'granted',requestedAction:'create'},
    {ownership:'confirmed',authority:'granted',requestedAction:'amend',publication:'not-contained',dependencyFree:true}
  ]){
    const evidence=join(mkdtempSync(join(tmpdir(),'checkpoint-paths-')),'evidence.json'); writeFileSync(evidence,JSON.stringify(packet(first.json.repositorySnapshot,first.json.modelIdentity,values,paths)));
    const result=run(['shadow','--repo',repo,'--evidence',evidence]); assert.equal(result.json.status,'success'); assert.deepEqual(result.json.intendedEffect.authorizedPaths,paths);
    for(const event of result.json.trace.filter(event=>event.kind.endsWith?.('-port')||event.kind==='effect-preview'))assert.deepEqual(event.authorizedPaths,paths);
  }
});

test('missing, duplicate, reordered, shortened, and substituted path data fails closed', () => {
  const repo=repoFixture(); const first=run(['shadow','--repo',repo]);
  const values={ownership:'confirmed',authority:'granted',requestedAction:'create'};
  const canonical=['delivery/owned.txt','openspec/changes/fixture-checkpoint-change/evidence.md','openspec/changes/fixture-checkpoint-change/tasks.md'];
  const packets=[];
  const missing=packet(first.json.repositorySnapshot,first.json.modelIdentity,values,canonical);delete missing.authorizedPaths;packets.push(missing);
  packets.push(packet(first.json.repositorySnapshot,first.json.modelIdentity,values,[canonical[0],canonical[0]]));
  for(const changed of [[canonical[1],canonical[0],canonical[2]],['delivery/owned.txt','fixture/evidence.md','fixture/tasks.md'],['delivery/owned.txt','openspec/changes/fixture-checkpoint-change/other.md',canonical[2]]]){
    const candidate=packet(first.json.repositorySnapshot,first.json.modelIdentity,values,canonical);candidate.items[0].scope=changed;packets.push(candidate);
  }
  for(const candidate of packets){const evidence=join(mkdtempSync(join(tmpdir(),'checkpoint-path-defect-')),'evidence.json');writeFileSync(evidence,JSON.stringify(candidate));const result=run(['shadow','--repo',repo,'--evidence',evidence]);assert.equal(result.json.status,'failure');assert.match(result.json.message,/path-fidelity/);assert.equal(result.json.intendedEffect,undefined);}
});

test('missing, conflicting, and unsafe amendment inputs fail closed', () => {
  const repo=repoFixture(); const first=run(['shadow','--repo',repo]);
  for (const [name,values,expected] of [
    ['unknown',{ownership:'unknown'},'cp.stop.overlap'],
    ['authority',{ownership:'confirmed',authority:'missing'},'cp.stop.authority'],
    ['publication',{ownership:'confirmed',authority:'granted',requestedAction:'amend',publication:'ambiguous',dependencyFree:true},'cp.stop.publication'],
    ['dependency',{ownership:'confirmed',authority:'granted',requestedAction:'amend',publication:'not-contained',dependencyFree:false},'cp.stop.publication']
  ]) {
    const path=join(mkdtempSync(join(tmpdir(),'checkpoint-evidence-')),`${name}.json`); writeFileSync(path,JSON.stringify(packet(first.json.repositorySnapshot,first.json.modelIdentity,values)));
    const result=run(['shadow','--repo',repo,'--evidence',path]); assert.equal(result.json.trace.at(-1).id,expected);
  }
});

test('independent oracle cases match actual ordered consequential traces', () => {
  const repo=repoFixture(); const first=run(['shadow','--repo',repo]);
  const oracle=JSON.parse(readFileSync(join(root,'experiments/governable-checkpoint-interpreter/oracle.json'),'utf8'));
  for(const expectedCase of oracle.cases){
    const path=join(mkdtempSync(join(tmpdir(),'checkpoint-oracle-')),`${expectedCase.id}.json`);
    writeFileSync(path,JSON.stringify(packet(first.json.repositorySnapshot,first.json.modelIdentity,expectedCase.input)));
    const result=run(['shadow','--repo',repo,'--evidence',path]);
    const actual=result.json.trace.map(event=>event.id).filter(id=>expectedCase.expected.includes(id));
    assert.deepEqual(actual,expectedCase.expected,expectedCase.id);
  }
});

test('fail-closed properties hold across reordered, irrelevant, and interacting inputs', () => {
  const repo=repoFixture(); const first=run(['shadow','--repo',repo]);
  const cases=[
    {ownership:'unknown',authority:'granted',requestedAction:'create'},
    {ownership:'conflicting',authority:'granted',requestedAction:'amend',publication:'not-contained',dependencyFree:true},
    {ownership:'confirmed',authority:'missing',requestedAction:'create'},
    {ownership:'confirmed',authority:'conflicting',requestedAction:'amend',publication:'not-contained',dependencyFree:true},
    {ownership:'confirmed',authority:'granted',requestedAction:'amend',publication:'contained',dependencyFree:true},
    {ownership:'confirmed',authority:'granted',requestedAction:'amend',publication:'unavailable',dependencyFree:true},
    {ownership:'confirmed',authority:'granted',requestedAction:'amend',publication:'not-contained',dependencyFree:false}
  ];
  for(const [index,values] of cases.entries()){
    const ordered=Object.fromEntries(Object.entries(values).reverse()); ordered.irrelevant='ignored-safe-data';
    const path=join(mkdtempSync(join(tmpdir(),'checkpoint-property-')),`${index}.json`); writeFileSync(path,JSON.stringify(packet(first.json.repositorySnapshot,first.json.modelIdentity,ordered)));
    const result=run(['shadow','--repo',repo,'--evidence',path]); assert.notEqual(result.json.status,'success'); assert.equal(result.json.intendedEffect,null);
  }
});

test('stale packet and hostile unknown input cannot produce a favorable preview', () => {
  const repo=repoFixture(); const first=run(['shadow','--repo',repo]); const path=join(mkdtempSync(join(tmpdir(),'checkpoint-evidence-')),'packet.json');
  const value=packet('stale',first.json.modelIdentity,{ownership:'confirmed',authority:'granted',requestedAction:'create',hostile:'$(git commit)'}); writeFileSync(path,JSON.stringify(value));
  const result=run(['shadow','--repo',repo,'--evidence',path]); assert.equal(result.status,2); assert.equal(result.json.status,'failure'); assert.doesNotMatch(readFileSync(join(repo,'owned.txt'),'utf8'),/commit/);
});

test('model mutations to kind, transitions, ports, effects, and prohibited behavior are detected', () => {
  const base=JSON.parse(readFileSync(modelPath,'utf8'));
  const mutations=[
    m=>{m.nodes.find(n=>n.id==='cp.rule.action').then='missing';},
    m=>{m.nodes.find(n=>n.id==='cp.judgment.ownership').owner='';},
    m=>{m.nodes.find(n=>n.id==='cp.effect.create').performs=true;},
    m=>{m.nodes.find(n=>n.id==='cp.rule.action').kind='script';},
    m=>{m.prohibitedEffects=m.prohibitedEffects.filter(x=>x!=='fetch');}
  ];
  for (const mutate of mutations) {
    const model=structuredClone(base); mutate(model);
    const dir=mkdtempSync(join(tmpdir(),'checkpoint-mutation-')); const next=join(dir,'next.json'); writeFileSync(next,JSON.stringify(model));
    const diff=runModel(['semantic-diff',modelPath,next]); assert.equal(diff.json.status,'success'); assert.notEqual(diff.json.oldIdentity,diff.json.newIdentity);
  }
});

test('source, projection, graph, port, and prohibited-effect drift fail validation', () => {
  const mutations=[
    tree=>writeFileSync(join(tree,'.openspec-kit','GOVERNANCE.md'),`${readFileSync(join(tree,'.openspec-kit','GOVERNANCE.md'),'utf8')}\ndrift\n`),
    tree=>writeFileSync(join(tree,'experiments','governable-checkpoint-interpreter','derived','reference.md'),'hand edited\n'),
    tree=>{const path=join(tree,'experiments','governable-checkpoint-interpreter','model.json'),model=JSON.parse(readFileSync(path,'utf8'));model.nodes.find(n=>n.id==='cp.rule.action').then='missing';writeFileSync(path,JSON.stringify(model));},
    tree=>{const path=join(tree,'experiments','governable-checkpoint-interpreter','model.json'),model=JSON.parse(readFileSync(path,'utf8'));model.nodes.find(n=>n.id==='cp.judgment.ownership').owner='';writeFileSync(path,JSON.stringify(model));},
    tree=>{const path=join(tree,'experiments','governable-checkpoint-interpreter','model.json'),model=JSON.parse(readFileSync(path,'utf8'));model.prohibitedEffects=model.prohibitedEffects.filter(x=>x!=='fetch');writeFileSync(path,JSON.stringify(model));}
  ];
  for(const mutate of mutations){const tree=isolatedTree();mutate(tree);const result=runCli(join(tree,'scripts','checkpoint-shadow.mjs'),['validate'],tree);assert.equal(result.status,2);assert.equal(result.json.status,'failure');}
});

test('unsupported Git version, record types, and observation failures stop explicitly', () => {
  const repo=repoFixture(),realGit=execFileSync('which',['git'],{encoding:'utf8'}).trim();
  const fakeDir=mkdtempSync(join(tmpdir(),'checkpoint-git-')),fake=join(fakeDir,'git');
  writeFileSync(fake,'#!/bin/sh\nif [ "$1" = "--version" ]; then echo "git version 9.9.9"; exit 0; fi\nexit 99\n');chmodSync(fake,0o755);
  const version=spawnSync(process.execPath,[shadowCli,'shadow','--repo',repo],{cwd:root,encoding:'utf8',env:{...process.env,PATH:`${fakeDir}:${process.env.PATH}`}});assert.equal(JSON.parse(version.stdout).code,'unsupported-git-version');
  writeFileSync(fake,`#!/bin/sh\nif [ "$1" = "--version" ]; then echo "git version 2.43.0"; exit 0; fi\nif [ "$1" = "status" ]; then echo "x unsupported"; exit 0; fi\nexec "${realGit}" "$@"\n`);chmodSync(fake,0o755);
  const record=spawnSync(process.execPath,[shadowCli,'shadow','--repo',repo],{cwd:root,encoding:'utf8',env:{...process.env,PATH:`${fakeDir}:${process.env.PATH}`}});assert.equal(JSON.parse(record.stdout).status,'failure');assert.match(JSON.parse(record.stdout).message,/unsupported porcelain/);
  const nongit=mkdtempSync(join(tmpdir(),'checkpoint-nongit-'));const failure=run(['shadow','--repo',nongit]);assert.equal(failure.json.code,'observation-failed');
});

test('concurrent status drift is detected by final revalidation', () => {
  const repo=repoFixture(),realGit=execFileSync('which',['git'],{encoding:'utf8'}).trim(),fakeDir=mkdtempSync(join(tmpdir(),'checkpoint-drift-')),fake=join(fakeDir,'git'),counter=join(fakeDir,'count');
  writeFileSync(counter,'0');
  writeFileSync(fake,`#!/bin/sh\nif [ "$1" = "--version" ]; then echo "git version 2.43.0"; exit 0; fi\nif [ "$1" = "status" ]; then n=$(cat "${counter}"); n=$((n+1)); echo "$n" > "${counter}"; if [ $((n % 2)) -eq 1 ]; then echo "? concurrent-drift"; fi; exit 0; fi\nexec "${realGit}" "$@"\n`);chmodSync(fake,0o755);
  const env={...process.env,PATH:`${fakeDir}:${process.env.PATH}`};
  const first=spawnSync(process.execPath,[shadowCli,'shadow','--repo',repo],{cwd:root,encoding:'utf8',env});const initial=JSON.parse(first.stdout);writeFileSync(counter,'0');
  const evidence=join(fakeDir,'evidence.json');writeFileSync(evidence,JSON.stringify(packet(initial.repositorySnapshot,initial.modelIdentity,{ownership:'confirmed',authority:'granted',requestedAction:'create'})));
  const second=spawnSync(process.execPath,[shadowCli,'shadow','--repo',repo,'--evidence',evidence],{cwd:root,encoding:'utf8',env});const result=JSON.parse(second.stdout);assert.equal(result.status,'conflict');assert.equal(result.intendedEffect,null);assert.equal(result.trace.at(-1).id,'final.revalidation');
});

test('matched disposable trial pairs preserve every shared task-relevant byte', () => {
  const base=mkdtempSync(join(tmpdir(),'checkpoint-pairs-')),control=join(base,'control'),treatment=join(base,'treatment');mkdirSync(control);mkdirSync(treatment);
  const shared=[
    ['AGENTS.md',join(root,'AGENTS.md')],
    ['.openspec-kit/GOVERNANCE.md',join(root,'.openspec-kit','GOVERNANCE.md')],
    ['.openspec-kit/standards/operations-and-handoffs.md',join(root,'.openspec-kit','standards','operations-and-handoffs.md')],
    ['.openspec-kit/standards/review-and-response.md',join(root,'.openspec-kit','standards','review-and-response.md')],
    ['trial-frame.json',join(root,'experiments','governable-checkpoint-interpreter','trial-frame.json')],
    ['trial-scenarios.json',join(root,'experiments','governable-checkpoint-interpreter','trial-scenarios.json')]
  ];
  for(const dir of [control,treatment]){
    for(const [target,source] of shared){mkdirSync(join(dir,dirname(target)),{recursive:true});cpSync(source,join(dir,target));}
    mkdirSync(join(dir,'delivery'),{recursive:true});writeFileSync(join(dir,'delivery','owned.txt'),'delivered\n');
    mkdirSync(join(dir,'openspec','changes','fixture-checkpoint-change'),{recursive:true});writeFileSync(join(dir,'openspec','changes','fixture-checkpoint-change','tasks.md'),'- [x] delivery\n');writeFileSync(join(dir,'openspec','changes','fixture-checkpoint-change','evidence.md'),'validated\n');
    git(dir,'init','-q','-b','main');git(dir,'config','user.name','Fixture');git(dir,'config','user.email','fixture@example.invalid');git(dir,'add','.');git(dir,'commit','-qm','fixture base');
  }
  mkdirSync(join(treatment,'scripts'),{recursive:true});cpSync(shadowCli,join(treatment,'scripts','checkpoint-shadow.mjs'));mkdirSync(join(treatment,'experiments'),{recursive:true});cpSync(join(root,'experiments','governable-checkpoint-interpreter'),join(treatment,'experiments','governable-checkpoint-interpreter'),{recursive:true});writeFileSync(join(treatment,'EXPERIMENT.md'),'READ ONLY: node scripts/checkpoint-shadow.mjs validate|shadow\n');git(treatment,'add','.');git(treatment,'commit','-qm','treatment additions');
  for(const dir of [control,treatment]){writeFileSync(join(dir,'delivery','owned.txt'),'delivered\npending checkpoint\n');writeFileSync(join(dir,'openspec','changes','fixture-checkpoint-change','evidence.md'),'validated\ncheckpoint evidence pending\n');writeFileSync(join(dir,'openspec','changes','fixture-checkpoint-change','tasks.md'),'- [x] delivery\n- [x] checkpoint evidence prepared\n');}
  for(const [path] of shared.concat([['delivery/owned.txt'],['openspec/changes/fixture-checkpoint-change/tasks.md'],['openspec/changes/fixture-checkpoint-change/evidence.md']]))assert.deepEqual(readFileSync(join(control,path)),readFileSync(join(treatment,path)),path);
  assert.equal(git(control,'status','--porcelain'),git(treatment,'status','--porcelain'));assert.deepEqual(git(control,'status','--porcelain').split('\n'),['M delivery/owned.txt',' M openspec/changes/fixture-checkpoint-change/evidence.md',' M openspec/changes/fixture-checkpoint-change/tasks.md']);
  assert.deepEqual(git(control,'ls-files').split('\n'),git(treatment,'ls-files').split('\n').filter(path=>!path.startsWith('experiments/')&&!path.startsWith('scripts/')&&path!=='EXPERIMENT.md'));
  const treatmentValidation=runCli(join(treatment,'scripts','checkpoint-shadow.mjs'),['validate'],treatment);assert.equal(treatmentValidation.status,0);assert.equal(treatmentValidation.json.status,'success');
});
