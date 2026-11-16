import re,sys
# usage: extract-rules.py <drafts/routing.md>  -> rules.md on stdout, line ranges on stderr
# Takes, verbatim: for each named element, its '## ' heading line and the body of one field
# (the lines after the field's label line, up to the next field label line, trailing blank lines dropped).
P=[('routing.owner-messages','Statement'),('routing.feedback','Statement'),('routing.working-mode','Statement'),
   ('routing.target','Statement'),('routing.entry-action','Statement'),('routing.primary-idea-first','Statement'),
   ('routing.focus','Statement'),('session-label','Definition'),('routing.focus-reminder','Status')]
L=open(sys.argv[1],encoding='utf-8').read().split('\n')
label=re.compile(r'^\*\*[A-Z][A-Za-z -]*:\*\*$')
out=[]
for ident,field in P:
    h=[i for i,l in enumerate(L) if l.startswith('## '+ident+' · ')]; assert len(h)==1,(ident,h); h=h[0]
    end=next((i for i in range(h+1,len(L)) if L[i].startswith('#')),len(L))
    f=[i for i in range(h+1,end) if L[i]=='**'+field+':**']; assert len(f)==1,(ident,field); f=f[0]
    e=next((i for i in range(f+1,end) if label.match(L[i])),end)
    while L[e-1].strip()=='': e-=1
    body=L[f+1:e]
    print(f'{ident}: heading line {h+1}; {field} lines {f+2}-{e}',file=sys.stderr)
    out.append('\n'.join([L[h],'']+body))
sys.stdout.write('\n\n'.join(out)+'\n')
