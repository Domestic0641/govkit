import os,json,tempfile,subprocess,pathlib
repo=os.getcwd(); d=tempfile.mkdtemp(prefix='osgk-direct-rehearsal-'); root=d+'/root'; remote=d+'/remote.git'; tools=d+'/tools'; os.mkdir(tools)
def git(c,*a):
 r=subprocess.run(['git',*a],cwd=c,text=True,capture_output=True); assert r.returncode==0,r.stderr; return r.stdout.strip()
def tool(n,s):
 p=tools+'/'+n; pathlib.Path(p).write_text(s); os.chmod(p,0o700)
git(d,'init','--bare','--initial-branch=main',remote);git(d,'clone',remote,root);git(root,'config','user.name','Rehearsal');git(root,'config','user.email','rehearsal@example.invalid');git(root,'commit','--allow-empty','-m','base');B=git(root,'rev-parse','HEAD');git(root,'push','origin','main')
change=d+'/change';side=d+'/side';git(root,'worktree','add','-b','change/x',change,B);pathlib.Path(change+'/change').write_text('change\n');git(change,'add','change');git(change,'commit','-m','change');C=git(change,'rev-parse','HEAD');before=git(change,'rev-list','HEAD')
git(root,'worktree','add','-b','direct/fix',side,B);pathlib.Path(side+'/fix').write_text('fix\n');git(side,'add','fix');git(side,'commit','-m','side fix');H=git(side,'rev-parse','HEAD')
realgit=subprocess.check_output(['which','git'],text=True).strip();git(root,'remote','set-url','origin','https://github.com/example/fixture.git');git(root,'config','url.'+remote+'.insteadOf','https://github.com/example/fixture.git')
tool('git','#!/usr/bin/env node\n'.replace('\\n','\n')+"const {spawnSync}=require('node:child_process');const a=process.argv.slice(2);if(a.includes('get-url'))console.log('https://github.com/example/fixture.git');else {const r=spawnSync("+json.dumps(realgit)+",a,{stdio:'inherit'});process.exit(r.status??1);}\n")
tool('gh',"#!/usr/bin/env node\nconst e=process.argv.at(-1);console.log(JSON.stringify(e.includes('/rules/branches/')?[[]]:e.includes('/branches/')?{name:e.split('/branches/')[1],protected:false}:e.includes('/pulls?')?[]:{full_name:'example/fixture',default_branch:'main',allow_merge_commit:true,delete_branch_on_merge:false}));\n")
tool('paseo','#!/usr/bin/env node\nconsole.log("[]");\n')
env={**os.environ,'PATH':tools+':'+os.environ['PATH'],'PASEO_CLI':tools+'/paseo'}
commands=[]
def invoke(*a):
 cmd=[repo+'/osgk',*a];r=subprocess.run(cmd,cwd=root,env=env,text=True,capture_output=True);commands.append({'argv':cmd,'exit':r.returncode,'stdout':r.stdout,'stderr':r.stderr});assert r.returncode==0,r.stdout+r.stderr;return json.loads(r.stdout)['result']
i=invoke('integrate','--target',root,'--branch','direct/fix','--tip',H,'--base',B,'--expected-default',B,'--path','fix','--json');assert i['status']=='integrated',i
M=git(remote,'rev-parse','main');assert git(remote,'show','main:fix')=='fix';assert git(change,'rev-parse','HEAD')==C and git(change,'rev-list','HEAD')==before
# Integrate publishes without advancing the primary checkout; qualify its ordinary ff update.
git(root,'merge','--ff-only','origin/main')
release={'repository':os.path.realpath(root),'commonDirectory':os.path.realpath(root+'/.git'),'operationId':'direct-rehearsal-1','candidates':[{'branch':'direct/fix','worktreePath':os.path.realpath(side),'expectedLocalTip':H,'expectedRemoteTip':None,'sourceKind':'same-operation','creationIdentity':'direct-rehearsal-1 created direct/fix at '+B,'endOfUse':True,'provenance':'rehearsal creator releases side work after verified integration; no child work or recovery dependency','operationId':'direct-rehearsal-1'}]}
releasefile=d+'/release.json';pathlib.Path(releasefile).write_text(json.dumps(release));cl=invoke('branch-cleanup','--target',root,'--branch','direct/fix','--release-file',releasefile,'--operation-id','direct-rehearsal-1','--json');assert cl['candidates'][0]['local']=='removed',cl
assert not os.path.exists(side);assert git(root,'branch','--list','direct/*')=='';assert git(change,'rev-list','HEAD')==before
assert not os.path.exists(change+'/fix');git(change,'merge','--no-ff','--no-edit','main');assert pathlib.Path(change+'/fix').read_text()=='fix\n';after=git(change,'rev-parse','HEAD');os.unlink(releasefile)
result={'scratch':d,'base':B,'changeBefore':C,'sideTip':H,'defaultAfter':M,'changeAfterOrdinaryMerge':after,'changeCommitListBefore':before.splitlines(),'unchangedUntilOrdinaryMerge':True,'directResidueAbsent':True,'membershipSource':'fixture paseo workspace ls --json returns []; no real Paseo inventory or service invoked','release':release,'releaseTransportDeleted':True,'commands':commands,'limitations':'Real Git and production root commands with local bare remote; GitHub policy and Paseo inventory are fixture stubs, not live-host proof.'}
pathlib.Path(repo+'/openspec/changes/isolate-direct-side-work/evidence/rehearsal.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({k:v for k,v in result.items() if k not in ['commands','release']},indent=2))
