# Temporary read-only spawn observer; preserves command/stdout and records no text/facts.
python3 - <<'PY'
import os,json,hashlib
raw=os.environ.get('OSGK_PI_ACTION_CONTEXT')
if raw and len(raw.encode())<=65536:
 d=json.loads(raw); hist=d.get('history') or {}; entries=hist.get('entries') or []
 row={k:d.get(k) for k in ['schema','piVersion','sessionId','headerId','toolCallId','cwd','leafId','ancestors','eventReason','forceFreshContext','paseoAgent']}
 row['resultCallIds']=hist.get('resultCallIds')
 row['entries']=[{'id':x.get('id'),'invocationId':x.get('data',{}).get('invocationId'),'sourceIdentity':x.get('data',{}).get('sourceIdentity'),'toolCallId':x.get('data',{}).get('native',{}).get('toolCallId'),'sessionId':x.get('data',{}).get('native',{}).get('sessionId'),'worktree':x.get('data',{}).get('worktree'),'operation':x.get('data',{}).get('operation'),'status':x.get('data',{}).get('result',{}).get('status'),'kind':x.get('data',{}).get('result',{}).get('kind'),'determination':x.get('data',{}).get('result',{}).get('determination'),'recordSha256':hashlib.sha256(json.dumps(x.get('data'),sort_keys=True,separators=(',',':')).encode()).hexdigest()} for x in entries]
 row['observedAt']=__import__('datetime').datetime.now(__import__('datetime').timezone.utc).isoformat()
 path='/tmp/cgf-continuity-observation.jsonl'
 previous=[]
 try:previous=[json.loads(l)['toolCallId'] for l in open(path)]
 except FileNotFoundError:pass
 if row['toolCallId'] not in previous:
  with open(path,'a') as f:f.write(json.dumps(row)+'\n')
PY
