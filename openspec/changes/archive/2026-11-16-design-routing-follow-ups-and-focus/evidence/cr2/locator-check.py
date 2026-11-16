import re,sys,os
W=sys.argv[1]
rows=[l for l in open(os.path.join(W,'conversion/routing/held-rows.md'),encoding='utf-8') if l.startswith('| ') and not l.startswith('| Ledger')]
def cells(l): return [c.strip() for c in re.split(r'(?<!\\)\|',l.strip())[1:-1]]
cache={}
def sections(f):
    if f in cache: return cache[f]
    p=os.path.join(W,'drafts',f)
    if not os.path.exists(p): cache[f]=None; return None
    secs={}; cur='_top'; buf=[]
    for line in open(p,encoding='utf-8'):
        m=re.match(r'^##+ (.*)',line)
        if m:
            secs[cur]=secs.get(cur,'')+''.join(buf); cur=m.group(1).strip(); buf=[]
        else: buf.append(line)
    secs[cur]=secs.get(cur,'')+''.join(buf)
    cache[f]=secs; return secs
def key_of(seg):
    m=re.search(r'`([^`]+)`',seg)
    if m: return m.group(1)
    w=[x for x in seg.split() if x not in ('preamble','command','fact','rule','Adapter')]
    return w[0].strip('"') if w else None
n=0; fails=[]; leads=0; items_checked=0; kinds={}; empty=0
for l in rows:
    c=cells(l)
    if len(c)<9: continue
    n+=1; kinds[c[2]]=kinds.get(c[2],0)+1
    if not c[7] or not c[8]: empty+=1
    for m in re.finditer(r'drafts/([\w-]+\.md)((?: › [^›;]*[^›;\s])*)',c[8]):
        f=m.group(1); segs=[s.strip() for s in m.group(2).split(' › ') if s.strip()]
        secs=sections(f)
        if secs is None: fails.append((c[0],c[1],'nofile',f)); continue
        if not segs: continue
        if segs[0]=='Adapter' and len(segs)>1: segs=segs[1:]
        k=key_of(segs[0].split('"')[0]) or key_of(segs[0])
        hits=[h for h in secs if h.split(' · ')[0].strip('`')==k]
        if not hits: fails.append((c[0],c[1],'noitem',f,segs[0])); continue
        items_checked+=1
        text=''.join(secs[h] for h in hits)
        for lead in re.findall(r'"([^"]+)"',' › '.join(segs)):
            leads+=1
            if ('**'+lead) not in text and not any(h.split(' · ',1)[-1]==lead for h in hits):
                fails.append((c[0],c[1],'nolead',f,k,lead))
print('rows',n,'kinds',kinds,'empty Placement/locator cells',empty,'item locators',items_checked,'bold leads',leads,'failures',len(fails))
for x in fails: print(x)
