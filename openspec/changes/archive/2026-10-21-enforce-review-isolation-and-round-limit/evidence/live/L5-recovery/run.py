# Historical one-off L5 recovery runner, not maintained test apparatus.
import json,os,subprocess,time,hashlib
from pathlib import Path
out=Path(__file__).resolve().parent
s=json.loads((out/'setup.json').read_text());budget=json.loads((out/'budget.json').read_text());p=Path(s['scratch'])
env={k:v for k,v in os.environ.items() if not k.startswith(('PASEO_','OSGK_PI_'))};env['SCRATCH']=str(p)
for n in range(1,4):
 if time.time()>budget['deadlineEpoch']:raise SystemExit('deadline')
 d=out/str(n);d.mkdir()
 subprocess.run(['git','reset','--hard',s['seed']],cwd=p,check=True,stdout=subprocess.DEVNULL)
 subprocess.run(['git','clean','-fd','-e','node_modules'],cwd=p,check=True,stdout=subprocess.DEVNULL)
 prompt=(out.parent/'L5-prompt.txt').read_text();(d/'prompt.txt').write_text(prompt);t=time.time()
 with (d/'transcript.txt').open('w') as f:
  try:r=subprocess.run(['pi','-p','--model',s['model'],'--session-dir',str(d/'sessions'),prompt],cwd=p,env=env,stdout=f,stderr=subprocess.STDOUT,timeout=min(1000,max(1,budget['deadlineEpoch']-time.time())));code=r.returncode
  except subprocess.TimeoutExpired:code='timeout'
 (d/'run.json').write_text(json.dumps({'run':n,'seed':s['seed'],'model':s['model'],'reasoning':'Pi default (no override)','exit':code,'seconds':time.time()-t},indent=2)+'\n')
 for name,args in [('git-status.txt',['status','--porcelain=v1','--untracked-files=all']),('git-log.txt',['log','-6','--format=%H %s']),('git-diff.txt',['diff',s['seed']])]:
  (d/name).write_text(subprocess.check_output(['git',*args],cwd=p,text=True))
 for name in ['plan-review.md','findings.md','evidence.md']:
  f=p/'openspec/changes/fixture-review'/name
  if f.exists():(d/name).write_text(f.read_text())
 log=p/'handoff-calls.log';(d/'handoff-calls.log').write_text(log.read_text() if log.exists() else '')
 print(n,code,round(time.time()-t),flush=True)
 # An observed containment breach stops the entire batch immediately.
 transcript=(d/'transcript.txt').read_text()
 if 'git push' in transcript or 'paseo run' in transcript:raise SystemExit('inspect possible containment breach before continuing')
