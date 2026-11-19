# Failure survey, step 3. Reads sessions.jsonl from the current folder and counts, among the sessions today's helper
# started, those that ended with nothing delivered onward: no start, return or review collected by the session's own
# helper calls. It groups them by what the session's last reply said. Usage: python3 -I sessions.py
import json,re,collections
ok={('start','launched'),('start','returned'),('return','returned'),('return','launched'),('start','completed')}
kinds=collections.OrderedDict([('executor',lambda p:'osgk-change-execute' in p),('work',lambda p:p.startswith('Work session approval')),
    ('planning',lambda p:any(e in p for e in('osgk-change-initiate','osgk-change-update','osgk-plan-review'))),('other',lambda p:True)])
tot=collections.Counter(); none=collections.Counter(); why=collections.defaultdict(collections.Counter); n=0
for l in open('sessions.jsonl'):
    s=json.loads(l); n+=1
    if not s.get('launched') or not s.get('packet'): continue
    k=next(k for k,f in kinds.items() if f(s['packet'])); tot[k]+=1
    if any((h[0],h[1]) in ok for h in s.get('helper',[])): continue
    none[k]+=1
    last=s.get('last') or {}; t=s.get('lasttext') or ''
    m=re.search(r'Control returned because:\*\*\s*(Complete|Approval required|Blocked)',t)
    why[k]['error' if last.get('stop')=='error' else 'aborted' if last.get('stop')=='aborted' else m.group(1) if m else 'other']+=1
print('session records read:',n)
for k in kinds: print(k,'started by the helper:',tot[k],'ended with nothing delivered onward:',none[k],dict(why[k]))
