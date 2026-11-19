# Failure survey, step 2. Reads calls.jsonl from the current folder, fills a missing status or reason from the
# output text, writes calls-classified.json and prints the count of each (operation, status, reason). Usage: python3 -I tally.py
import json,collections,re
rows=[json.loads(l) for l in open('calls.jsonl')]
def fill(r):
    if r.get('status') or r.get('noResult'): return
    t=(r.get('tail') or '')+'\n'+(r.get('out') or '')
    s=re.findall(r'"?status"?\s*:\s*"([a-z-]+)"',t); q=re.findall(r'"?reason"?\s*:\s*"([a-z-]+)"',t)
    if s: r['status']=s[-1]
    if q: r['reason']=q[-1]
for r in rows: fill(r)
json.dump(rows,open('calls-classified.json','w'))
if __name__=='__main__':
    c=collections.Counter()
    for r in rows:
        if r['sub'] and not r['dry']: c[(r['sub'],r.get('status'),r.get('reason'),'TL' if r.get('timelimit') else '')]+=1
    tot=collections.Counter()
    for k,v in c.items(): tot[k[0]]+=v
    print(dict(tot))
    for k,v in sorted(c.items(),key=lambda x:(x[0][0],-x[1])):
        if v>=2 or k[0] in('return','review-poll'): print(v,k)
