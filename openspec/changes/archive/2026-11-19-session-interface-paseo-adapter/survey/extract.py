# Failure survey, step 1 (failure-catalogue.md, "Method"). Reads every Pi session record under ~/.pi/agent/sessions,
# pairs each tool call that runs session-handoff.mjs start|return|close-source|mark-planner|review-poll with its result,
# and writes calls.jsonl and sessions.jsonl into the current folder. Run it in a scratch folder outside the repository:
# the outputs hold private session text and are never committed. Usage: python3 -I extract.py
import json,sys,os,re,glob
root=os.path.expanduser('~/.pi/agent/sessions')
pat=re.compile(r'(?:node\s+|\./|/)\S*session-handoff\.mjs["\']?\s+(start|return|close-source|mark-planner|review-poll)\b')
rawp=re.compile(r'(?:^|[;&|\n(]\s*|\$\()paseo\s+(send|run|stop|archive)\b')
dec=json.JSONDecoder()
def lastjson(t):
    best=None
    for m in re.finditer(r'(?m)^\{',t):
        try:
            o,_=dec.raw_decode(t[m.start():])
            if isinstance(o,dict) and ('status' in o or 'reason' in o): best=o
        except Exception: pass
    return best
calls=open('calls.jsonl','w'); sess=open('sessions.jsonl','w')
seen=set()
for f in glob.glob(root+'/*/*.jsonl'):
    pend={}; S={'file':os.path.relpath(f,root),'users':[],'helper':[],'launched':False,'packet':None,'last':None,'n':0,'errs':0,'compactions':0}
    for line in open(f,errors='replace'):
        try:e=json.loads(line)
        except: continue
        t=e.get('type')
        if t=='session': S['id']=e.get('id');S['cwd']=e.get('cwd');S['start']=e.get('timestamp');S['parent']=e.get('parentSession');continue
        if t=='compaction': S['compactions']+=1; continue
        if t!='message': continue
        m=e.get('message') or {}; c=m.get('content'); role=m.get('role'); S['n']+=1; S['end']=e.get('timestamp')
        if role=='user':
            txt=''.join(b.get('text','') for b in c if isinstance(b,dict)) if isinstance(c,list) else str(c)
            if txt.startswith('OSGK session-handoff launch'): S['launched']=True; continue
            if S['launched'] and S['packet'] is None: S['packet']=txt[:1500]; continue
            S['users'].append({'ts':e.get('timestamp'),'len':len(txt),'t':txt[:500]})
        elif role=='assistant':
            S['last']={'stop':m.get('stopReason'),'err':(m.get('errorMessage') or '')[:200],'ts':e.get('timestamp'),'model':m.get('model')}
            if m.get('stopReason')=='error': S['errs']+=1
            if isinstance(c,list):
                S['lasttext']=''.join(b.get('text','') for b in c if b.get('type')=='text')[-600:] or S.get('lasttext')
                for b in c:
                    if b.get('type')!='toolCall': continue
                    a=b.get('arguments') or {}; cmd=a.get('command') or a.get('code') or ''
                    if not isinstance(cmd,str): continue
                    mm=pat.search(cmd); rr=rawp.findall(cmd)
                    if (mm or rr) and b.get('id') not in seen:
                        seen.add(b.get('id'))
                        pend[b.get('id')]={'file':S['file'],'cwd':S.get('cwd'),'ts':e.get('timestamp'),'sub':mm.group(1) if mm else None,'raw':sorted(set(rr)),'cmd':cmd[:2500],'dry':'--dry-run' in cmd or '--help' in cmd}
        elif role=='toolResult' and m.get('toolCallId') in pend:
            r=pend.pop(m['toolCallId'])
            txt=''.join(b.get('text','') for b in c if isinstance(b,dict)) if isinstance(c,list) else str(c)
            j=lastjson(txt) or {}
            r.update(isError=m.get('isError'),ms=m.get('durationMs'),status=j.get('status'),reason=j.get('reason'),attempts=len(j.get('attempts') or []),impl=j.get('implementation'),timelimit='reached its Bash time limit' in txt,out=txt[-2500:],tail=txt[:600])
            calls.write(json.dumps(r)+'\n'); S['helper'].append((r['sub'],r['status'],r['reason']))
    for r in pend.values(): r['noResult']=True; calls.write(json.dumps(r)+'\n')
    sess.write(json.dumps(S)+'\n')
