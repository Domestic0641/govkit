import assert from 'node:assert/strict';
import test from 'node:test';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {instructionSection,instructionPresent} from '../.openspec-kit/lib/agent-action-runtime/template.mjs';
import {ABSOLUTE_PATH_PATTERN,isAbsoluteIdentity} from '../.openspec-kit/lib/agent-action-runtime/paths.mjs';
import {resolveRoute} from '../.openspec-kit/lib/agent-action-runtime/routes.mjs';
import {verifiedInputRejection,establishmentInputError,writeActionCliFailure} from '../.openspec-kit/lib/agent-action-runtime/interfaces.mjs';
import {nativeContext,PI_VERSION} from '../.openspec-kit/lib/agent-action-runtime/session.mjs';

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
 const context={schema:'osgk-pi-action-context/v1',piVersion:PI_VERSION,sessionId:'test',headerId:'test',toolCallId:'call',sessionFile:String.raw`C:\sessions\test.jsonl`,cwd:process.cwd(),leafId:null,ancestors:[],eventReason:'test',forceFreshContext:false,history:null,paseoAgent:null};
 const env=()=>({OSGK_PI_ACTION_CONTEXT:JSON.stringify(context)});
 assert.equal((await nativeContext(process.cwd(),env())).verified,true);
 context.sessionFile='relative.jsonl';
 assert.equal((await nativeContext(process.cwd(),env())).verified,false);
 context.sessionFile='/tmp/session.jsonl';context.cwd='missing-worktree';
 assert.equal((await nativeContext(process.cwd(),env())).verified,false);
});
