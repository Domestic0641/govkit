import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile,writeFile,mkdtemp,rm,mkdir,symlink,realpath} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join,win32,posix} from 'node:path';
import {collectSelectedFacts} from '../.openspec-kit/lib/agent-action-runtime/facts.mjs';
import {targetCatalog,selectedTargetEvidence} from '../.openspec-kit/lib/agent-action-runtime/targets.mjs';
import {parseReadableYaml} from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';
import {containedFile} from '../.openspec-kit/lib/agent-action-runtime/action.mjs';
import {instructionSection,instructionPresent,readInstructionSource} from '../.openspec-kit/lib/agent-action-runtime/template.mjs';
import {ABSOLUTE_PATH_PATTERN,isAbsoluteIdentity} from '../.openspec-kit/lib/agent-action-runtime/paths.mjs';
import {resolveRoute} from '../.openspec-kit/lib/agent-action-runtime/routes.mjs';
import {verifiedInputRejection,establishmentInputError,writeActionCliFailure} from '../.openspec-kit/lib/agent-action-runtime/interfaces.mjs';
import {nativeContext,MINIMUM_PI_VERSION} from '../.openspec-kit/lib/agent-action-runtime/session.mjs';

test('repository checkout policy overrides autocrlf and preserves binary bytes',async()=>{
 const attributes=await readFile(new URL('../.gitattributes',import.meta.url),'utf8');
 const editor=await readFile(new URL('../.editorconfig',import.meta.url),'utf8');
 assert.match(editor,/^root\s*=\s*true\s*$/mu);
 const endings=new Map();let section='';
 for(const line of editor.split(/\r?\n/u).map(line=>line.trim())){
  if(line.startsWith('[')&&line.endsWith(']'))section=line;
  else if(/^end_of_line\s*=/u.test(line))endings.set(section,line.split('=')[1].trim());
 }
 assert.equal(endings.get('[*]'),'lf');
 assert.equal(endings.get('[*.{cmd,bat}]'),'crlf');
 const dir=await mkdtemp(join(tmpdir(),'osgk-eol-'));
 const env={...process.env};
 for(const key of Object.keys(env))if(key.startsWith('GIT_'))delete env[key];
 const git=(...args)=>execFileSync('git',args,{cwd:dir,env,stdio:'pipe'});
 const binary=Buffer.from([0,13,10,255,10]);
 try {
  git('init','-q');
  git('config','core.autocrlf','true');
  git('config','core.safecrlf','false');
  await writeFile(join(dir,'.gitattributes'),attributes);
  await writeFile(join(dir,'sample.md'),'one\r\ntwo\r\n');
  await writeFile(join(dir,'launch.cmd'),'@echo off\necho ok\n');
  await writeFile(join(dir,'launch.bat'),'@echo off\necho ok\n');
  await writeFile(join(dir,'sample.bin'),binary);
  git('add','--','.gitattributes','sample.md','launch.cmd','launch.bat','sample.bin');
  assert.equal(git('show',':sample.md').toString(),'one\ntwo\n');
  // A fresh checkout, not an overwrite Git may skip as stat-clean.
  for(const name of ['sample.md','launch.cmd','launch.bat','sample.bin'])await rm(join(dir,name));
  git('checkout-index','--','sample.md','launch.cmd','launch.bat','sample.bin');
  assert.equal(await readFile(join(dir,'sample.md'),'utf8'),'one\ntwo\n');
  for(const name of ['launch.cmd','launch.bat'])assert.equal(await readFile(join(dir,name),'utf8'),'@echo off\r\necho ok\r\n');
  assert.deepEqual(await readFile(join(dir,'sample.bin')),binary);
 } finally { await rm(dir,{recursive:true,force:true}); }
});

test('instruction sections accept CRLF without weakening anchor checks',()=>{
 const lf='# Root\n## Working mode guidance\nBody\n```md\n## Working mode guidance\n```\n## Next\nOther\n';
 for(const text of [lf,lf.replaceAll('\n','\r\n')]){
  for(const anchor of [false,true]){
   const title=anchor?'working-mode-guidance':'Working mode guidance';
   assert.equal(instructionSection(text,title,anchor),instructionSection(lf,title,anchor));
  }
  assert.throws(()=>instructionSection(text,'missing',true),/action-instruction-invalid/);
  assert.throws(()=>instructionSection(text+'\n## Working mode guidance\n','working-mode-guidance',true),/action-instruction-invalid/);
 }
});

test('loaded kernel comparison tolerates only CRLF differences',()=>{
 const body='## Rules\nKeep authority.\n';
 assert.equal(instructionPresent('Prefix\r\n'+body.replaceAll('\n','\r\n'),body),true);
 assert.equal(instructionPresent(body,body.replaceAll('\n','\r\n')),true);
 assert.equal(instructionPresent(body.replace('authority','history'),body),false);
 assert.equal(instructionPresent(body.replace('Keep ','Keep  '),body),false);
 assert.equal(instructionPresent(undefined,body),false);
});

test('runtime and schema agree on portable absolute filesystem identities',async()=>{
 const schema=JSON.parse(await readFile(new URL('../.openspec-kit/config/agent-actions/schemas/action-invocation.schema.json',import.meta.url),'utf8'));
 assert.equal(schema.properties.worktree.pattern,ABSOLUTE_PATH_PATTERN);
 const pattern=new RegExp(schema.properties.worktree.pattern,'u');
 for(const path of ['/tmp/repo','C:/repo',String.raw`C:\repo`,String.raw`\\server\share\repo`,String.raw`\\server\share`]){
  assert.equal(isAbsoluteIdentity(path),true,path);
  assert.equal(pattern.test(path),true,path);
 }
 for(const path of ['', 'repo','C:repo',String.raw`\repo`,String.raw`\\server`,null]){
  assert.equal(isAbsoluteIdentity(path),false,String(path));
  if(typeof path==='string')assert.equal(pattern.test(path),false,path);
 }
});

test('route resolution accepts the native checkout and refuses unknown entries',async()=>{
 const route=await resolveRoute(process.cwd(),'osgk-change-execute');
 assert.equal(route.path,'.agents/skills/osgk-change-execute/SKILL.md');
 await assert.rejects(resolveRoute(process.cwd(),'osgk-not-a-route'),{code:'route-unsupported'});
 const dir=await mkdtemp(join(tmpdir(),'osgk-route-'));
 const templatePath=join(dir,'.openspec-kit/templates/agents-block.md');
 const skillPath=join(dir,route.path);
 const template=await readFile('.openspec-kit/templates/agents-block.md','utf8');
 const skill=await readFile(route.path,'utf8');
 try {
  await mkdir(join(dir,'.openspec-kit/templates'),{recursive:true});
  await mkdir(join(dir,'.agents/skills/osgk-change-execute'),{recursive:true});
  await writeFile(templatePath,template);await writeFile(skillPath,skill);
  assert.equal((await resolveRoute(dir,route.route)).path,route.path);
  await writeFile(templatePath,template.replace(']('+route.path+')','](../../'+route.path+')'));
  await assert.rejects(resolveRoute(dir,route.route),{code:'route-source-invalid'});
  await writeFile(templatePath,template);
  await writeFile(skillPath,skill.replace('name: osgk-change-execute','name: osgk-other'));
  await assert.rejects(resolveRoute(dir,route.route),{code:'route-source-invalid'});
  await rm(skillPath);
  await assert.rejects(resolveRoute(dir,route.route),{code:'route-source-invalid'});
 } finally {await rm(dir,{recursive:true,force:true});}
});

test('only fully correlated pre-serving refusals preserve native history',()=>{
 const context={sessionId:'session',toolCallId:'call',cwd:process.cwd()},source='a'.repeat(64);
 const transport={schema:'osgk-action-transport/v1',inputRejectedBeforeServing:true,invocation:null,native:{sessionId:'session',toolCallId:'call'},worktree:context.cwd,sourceIdentity:source,failure:{status:'error',code:'establishment-mode-invalid',diagnostic:'invalid',knownOutcome:'pre-serving',fix:'correct input',effects:[]}};
 assert.equal(verifiedInputRejection(transport,context,source),true);
 for(const changed of [null,{...transport,inputRejectedBeforeServing:false},{...transport,native:{sessionId:'other',toolCallId:'call'}},{...transport,native:{sessionId:'session',toolCallId:'other'}},{...transport,worktree:'other'},{...transport,sourceIdentity:'b'.repeat(64)},{...transport,invocation:{}},{...transport,failure:{...transport.failure,effects:[{}]}},{...transport,result:{}},{...transport,failure:{status:'error',effects:[]}}])assert.equal(verifiedInputRejection(changed,context,source),false);
 assert.equal(verifiedInputRejection(transport,{},source),false);
});

test('unbound parser refusal stays ordinary diagnostic, not proof of native continuity',async()=>{
 const prior=process.env.OSGK_PI_ACTION_CONTEXT;delete process.env.OSGK_PI_ACTION_CONTEXT;
 let text='';
 try {await writeActionCliFailure(establishmentInputError('establishment-mode-invalid','--mode','invalid'),process.cwd(),'governance.confirm-frame',{write:chunk=>text+=chunk});}
 finally {if(prior!==undefined)process.env.OSGK_PI_ACTION_CONTEXT=prior;}
 const failure=JSON.parse(text);assert.equal(failure.code,'establishment-mode-invalid');assert.equal(failure.schema,undefined);assert.deepEqual(failure.effects,[]);
});

test('native context accepts absolute session paths but still verifies worktree',async()=>{
 const context={schema:'osgk-pi-action-context/v1',piVersion:MINIMUM_PI_VERSION,sessionId:'test',headerId:'test',toolCallId:'call',sessionFile:String.raw`C:\sessions\test.jsonl`,cwd:process.cwd(),leafId:null,ancestors:[],eventReason:'test',forceFreshContext:false,history:null,paseoAgent:null};
 const env=()=>({OSGK_PI_ACTION_CONTEXT:JSON.stringify(context)});
 assert.equal((await nativeContext(process.cwd(),env())).verified,true);
 for(const version of ['0.85.1','1.0.0']) {context.piVersion=version;const actual=await nativeContext(process.cwd(),env());assert.equal(actual.verified,true);assert.equal(actual.piVersion,version);}
 for(const version of ['0.84.3','0.84.4-rc.1','malformed']) {context.piVersion=version;assert.equal((await nativeContext(process.cwd(),env())).verified,false);}
 context.piVersion='0.85.1';
 context.sessionFile='relative.jsonl';
 assert.equal((await nativeContext(process.cwd(),env())).verified,false);
 context.sessionFile='/tmp/session.jsonl';context.cwd='missing-worktree';
 assert.equal((await nativeContext(process.cwd(),env())).verified,false);
});


test('both source-loader predicates reject native parent and cross-drive escapes',async()=>{
 // Evaluate the actual loader guards with both native path libraries. No host
 // filesystem behavior is inferred from this pure-path coverage.
 const action=await readFile(new URL('../.openspec-kit/lib/agent-action-runtime/action.mjs',import.meta.url),'utf8');
 const template=await readFile(new URL('../.openspec-kit/lib/agent-action-runtime/template.mjs',import.meta.url),'utf8');
 const actionGuard=action.match(/if\(([^\n]+)\)throw Error\('unsafe-action-path'\);/gu).at(-1);
 const templateGuard=template.match(/if \(([^\n]+)\) instructionFailure\('source-path'\);/gu).at(-1);
 assert.ok(actionGuard);assert.ok(templateGuard);
 const actionReject=Function('rel','isAbsolute','sep',actionGuard.replace("throw Error('unsafe-action-path');",'return true;')+'return false;');
 const templateReject=Function('rel','instructionIsAbsolute','instructionSep',templateGuard.replace("instructionFailure('source-path');",'return true;')+'return false;');
 for(const [paths,root] of [[posix,'/repo'],[win32,'C:\\repo']]) {
  const cases=[[paths.join(root,'.openspec-kit','facts.yaml'),false],[paths.dirname(root),true],[paths.join(paths.dirname(root),'outside','facts.yaml'),true]];
  if(paths===win32)cases.push(['D:\\outside\\facts.yaml',true]);
  for(const [candidate,reject] of cases){const rel=paths.relative(root,candidate);for(const guard of [actionReject,templateReject])assert.equal(guard(rel,paths.isAbsolute,paths.sep),reject,rel);}
 }
});

test('both source loaders refuse directory-link escapes and preserve contained reads',async()=>{
 const dir=await realpath(await mkdtemp(join(tmpdir(),'cgf-source-boundary-')));
 const root=join(dir,'repo'),outside=join(dir,'outside');
 try {
  await mkdir(join(root,'.openspec-kit'),{recursive:true});await mkdir(outside);
  const valid=join(root,'.openspec-kit','valid.md');await writeFile(valid,'# Contained\n');
  await writeFile(join(outside,'escaped.md'),'# Outside\n');
  // Ordinary directory junctions need no file-symlink privilege on Windows.
  await symlink(outside,join(root,'.openspec-kit','escape'),process.platform==='win32'?'junction':'dir');
  assert.equal(await containedFile(root,'.openspec-kit/valid.md'),await realpath(valid));
  assert.equal(await readInstructionSource(root,'.openspec-kit/valid.md'),'# Contained\n');
  await assert.rejects(containedFile(root,'.openspec-kit/escape/escaped.md'),/^Error: unsafe-action-path$/u);
  await assert.rejects(readInstructionSource(root,'.openspec-kit/escape/escaped.md'),/^Error: action-instruction-invalid:source-path$/u);
 } finally {await rm(dir,{recursive:true,force:true});}
});


test('Git fact extraction preserves meaningful trailing spaces in checkout paths',async(t)=>{
 if(process.platform==='win32'){t.skip('Windows normalizes trailing-space directory components');return;}
 const temporary=await mkdtemp(join(tmpdir(),'osgk-path-bytes-'));
 const repo=join(temporary,'checkout with trailing space ');
 try {
  await mkdir(repo);
  execFileSync('git',['init','-b','main',repo],{stdio:'ignore'});
  await mkdir(join(repo,'openspec/changes/target-a'),{recursive:true});
  await writeFile(join(repo,'openspec/changes/target-a/.openspec.yaml'),'schema: spec-driven\n');
  const catalog=parseReadableYaml(await readFile('.openspec-kit/config/agent-actions/facts.yaml','utf8'));
  const facts=await collectSelectedFacts({root:repo,ids:['repository.identity','worktree.identity'],definitions:new Map(catalog.facts.map(row=>[row.id,row]))});
  assert.equal(facts.find(row=>row.definition==='repository.identity').value,repo);
  assert.equal(facts.find(row=>row.definition==='worktree.identity').value,await realpath(repo));
  const targets=await targetCatalog(repo);
  assert.equal(targets.coverage.complete,true);
  assert.equal(targets.candidates.find(row=>row.identity==='target-a').worktreeRoot,repo);
  const selected=await selectedTargetEvidence(repo,{kind:'change',identity:'target-a'});
  assert.equal(selected.active[0].worktreeRoot,repo);
 } finally {await rm(temporary,{recursive:true,force:true});}
});
