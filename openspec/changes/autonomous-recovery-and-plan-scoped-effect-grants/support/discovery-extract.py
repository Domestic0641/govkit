import json,sys,os,re,glob
root=os.path.expanduser('~/.pi/agent/sessions')
out=[]
def text(m):
    c=m.get('content')
    if isinstance(c,str): return c
    return '\n'.join(x.get('text','') for x in c if isinstance(x,dict) and x.get('type')=='text')
for d in sorted(os.listdir(root)):
    proj = 'dagster' if ('2hj0i1kf' in d or 'dagster-etl' in d) else ('kit' if ('2zzjpg1o' in d or 'openspec-governance-kit' in d) else None)
    if not proj: continue
    for f in sorted(glob.glob(os.path.join(root,d,'2026-10-19*.jsonl'))):
        model=None; msgs=[]
        for l in open(f):
            try: e=json.loads(l)
            except: continue
            if e.get('type')=='model_change': model=e.get('modelId')+'/'
            if e.get('type')=='thinking_level_change': model=(model or '')+str(e.get('thinkingLevel'))
            if e.get('type')=='message':
                m=e['message']
                if m.get('role') in('user','assistant'): msgs.append((m['role'],text(m),e['timestamp']))
        for i,(r,t,ts) in enumerate(msgs):
            if r!='assistant': continue
            mm=re.search(r'\*\*Control returned because:\*\*\s*(.*)',t)
            if not mm: continue
            wf=re.search(r'\*\*Current workflow / gate:\*\*\s*(.*)',t)
            nxt=next((x[1] for x in msgs[i+1:] if x[0]=='user'),'')
            nxt=re.split(r'\n\s*(Automatic pre-model|Governance context)',nxt)[0]
            out.append(dict(proj=proj,ws=d.replace('--home-ubuntu-','').strip('-'),file=os.path.basename(f)[:19],model=model,ts=ts[11:16],why=mm.group(1)[:300],wf=(wf.group(1) if wf else '')[:120],owner=nxt.strip()[:300]))
json.dump(out,open('/tmp/osgk-discovery/returns.json','w'),indent=1)
print(len(out))
for o in out: print(f"[{o['proj']}] {o['ws'][-45:]} {o['ts']} {o['model']}\n  WF: {o['wf']}\n  WHY: {o['why']}\n  OWNER: {o['owner'][:200]!r}")
