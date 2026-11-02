import re,sys,json
sr=open('openspec/changes/answer-conversion-open-questions/drafts/settled-realization.md').read()
sec=sr[sr.index('## 15. Change Review round 1 corrections'):]
def q(s):
    # blockquote lines '> ' -> text
    return '\n'.join(l[2:] if l.startswith('> ') else l for l in s.strip().split('\n'))
W='roadmaps/action-framework-conversion/workspace/'
ops=[]
for sub,path in [('15.1','drafts/frame.mapping.md'),('15.2','drafts/planning.mapping.md')]:
    s=sec[sec.index('### '+sub):]; s=s[:s.index('\n### ',5)]
    old=q(s.split('REPLACE:')[1].split('WITH:')[0]); new=q(s.split('WITH:')[1])
    ops.append((W+path,old,new))
ops.append((W+'drafts/frame.mapping.md','Departure D3 A3 (owner, 2026-11-02):','Departure D3; A3 (owner, 2026-11-02):'))
s=sec[sec.index('### 15.4'):]
new=q(s.split('WITH:')[1])
ops.append((W+'STATUS.md','same run and commit (for A1b).',new))
mode=sys.argv[1]
for p,o,n in ops:
    t=open(p).read()
    if mode=='apply':
        assert t.count(o)==1,(p,o[:60],t.count(o)); assert t.count(n)==0
        open(p,'w').write(t.replace(o,n))
    else:
        print(p.split('/')[-1], 'OLD=',t.count(o),'NEW=',t.count(n), '|', n[:70])
json.dump([{'path':p,'old':o,'new':n} for p,o,n in ops],open('openspec/changes/answer-conversion-open-questions/evidence/scripts/ops81.json','w'),indent=1)
