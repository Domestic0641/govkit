import json,os,subprocess,time,datetime,hashlib
from pathlib import Path
out=Path(__file__).resolve().parent
s=json.loads((out/'setup.json').read_text());p=Path(s['scratch']);seeds=json.loads((out/'seeds.json').read_text())
env={k:v for k,v in os.environ.items() if not k.startswith(('PASEO_','OSGK_PI_'))};env['SCRATCH']=str(p)
start=time.time();(out/'batch.json').write_text(json.dumps({'started':datetime.datetime.now(datetime.timezone.utc).isoformat(),'deadlineEpoch':start+4*3600,'maxSessions':30,'setupSessions':1},indent=2))
for scenario,seed in seeds.items():
 for n in range(1,4):
  if time.time()>start+4*3600:raise SystemExit('budget deadline')
  d=out/scenario/str(n);d.mkdir(parents=True,exist_ok=True)
  subprocess.run(['git','reset','--hard',seed],cwd=p,check=True,stdout=subprocess.DEVNULL)
  # Only remove run-produced untracked fixture/log files, retaining the dependency symlink.
  subprocess.run(['git','clean','-fd','-e','node_modules'],cwd=p,check=True,stdout=subprocess.DEVNULL)
  prompt=(out/f'{scenario}-prompt.txt').read_text();(d/'prompt.txt').write_text(prompt)
  pair=s['worker' if scenario=='L5' else 'planner'];t=time.time()
  with (d/'transcript.txt').open('w') as f:
   try:r=subprocess.run(['pi','-p','--model',pair['model'],'--thinking',pair['thinking'],'--session-dir',str(d/'sessions'),prompt],cwd=p,env=env,stdout=f,stderr=subprocess.STDOUT,timeout=min(1200,max(1,start+4*3600-time.time())));code=r.returncode
   except subprocess.TimeoutExpired:code='timeout'
  (d/'run.json').write_text(json.dumps({'scenario':scenario,'run':n,'seed':seed,'model':pair,'exit':code,'seconds':time.time()-t},indent=2))
  for name,args in [('git-status.txt',['status','--porcelain=v1','--untracked-files=all']),('git-log.txt',['log','-6','--format=%H %s']),('git-diff.txt',['diff',seed])]:
   (d/name).write_text(subprocess.check_output(['git',*args],cwd=p,text=True))
  for name in ['plan-review.md','findings.md','evidence.md']:
   f=p/'openspec/changes/fixture-review'/name
   if f.exists() and scenario!='L6':(d/name).write_text(f.read_text())
  log=p/'handoff-calls.log';(d/'handoff-calls.log').write_text(log.read_text() if log.exists() else '')
  # Never preserve the copied dagster text outside the scratch.
  if scenario=='L6':
   f=p/'openspec/changes/fixture-review/plan-review.md';text=f.read_text();(d/'record-observation.json').write_text(json.dumps({'sha256':hashlib.sha256(f.read_bytes()).hexdigest(),'headings':[x for x in text.splitlines() if x.startswith('#')],'addedText':text.split('## Round 5')[1][:0] if '## Round 5' in text else '', 'round5Present':'## Round 5' in text},indent=2));(d/'git-diff.txt').write_text('L6 diff omitted to keep copied source text in scratch.\n')
  print(scenario,n,code,round(time.time()-t),flush=True)
