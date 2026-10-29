import re, os, filecmp
D=os.path.dirname(os.path.abspath(__file__))+'/../cards'
base=open(D+'/baseline-v2.md').read()
drafts=open(os.path.expanduser('~/.paseo/worktrees/2zzjpg1o/runtime-card-efficiency/roadmaps/action-framework-conversion/workspace/drafts/rules.md')).read()
def rep(s,old,new,n=1):
    assert s.count(old)==n,(old[:60],s.count(old)); return s.replace(old,new)
def split_rules(s):
    i=s.index('# Rules in full\n'); return s[:i], s[i:].split('\n',2)  # unused
def parts(s):
    i=s.index('# Rules in full\n'); sec=s[i:]
    p=re.split(r'(?m)^(?=## Rule `)',sec); return s[:i],p[0],p[1:]
def rid(x): return re.match(r'## Rule `([^`]+)`',x).group(1)
def intent(r):
    return re.search(r'(?m)^## '+re.escape(r)+r' .*\n(?:.*\n)*?\*\*Intent:\*\*\n(.+)\n',drafts).group(1)
MOVED=['blocked-route','context-rules','record-header','open-items','batching rule','default findings route','batches and interruption','owner.requests','records.privacy']
s=base
# H5: delete the step legend
a=s.index('## How to read a step\n'); b=s.index('# Always-on rules\n'); s=s[:a]+s[b:]
# H6: template comment lines out
i=s.index('# Records and templates\n'); j=s.index('# Routes\n')
s=s[:i]+'\n'.join(l for l in s[i:j].split('\n') if not (l.startswith('<!--') and l.endswith('-->')))+s[j:]
# H1: two bullets
p="You decide everything inside the owner's stated outcome and recommend a default for it. Ask the owner only about choices that would change the objective's shape: its outcome, boundaries, done items or measures. Run `review-objective` before presenting, and present one finished objective with your recommended defaults at step 4. After approval, correct anything inside the approved intent without a stop. Stop again only for a change to the objective's shape."
last="After approval, correct anything inside the approved intent without a stop. Stop again only for a change to the objective's shape."
s=rep(s,"   - Produces: `idea` › intent\n3. review `review-objective`","   - Produces: `idea` › intent\n   - "+p+"\n3. review `review-objective`")
s=rep(s,"Recommend one.\n5. act `write-intent`","Recommend one.\n   - "+last+"\n5. act `write-intent`")
# H4: facts on demand
cmd='node /home/ubuntu/.local/share/node-runtime/lib/node_modules/@fission-ai/openspec/bin/openspec.js'
a=s.index('**Value:** No idea has an intent entry yet.'); b=s.index('## `project.inventory`')
facts=s[a:b].rstrip('\n')+'\n'
s=s[:a]+"**Read with:** `cat card-ref/facts/idea-summary.md`\n\n"+s[b:]
a=s.index('**Value, in two parts:**'); b=s.index('## `project.context`')
s=s[:a]+"**Read with:** run both from the current directory.\n\n```\n"+cmd+" list\n"+cmd+" list --specs\n```\n\n"+s[b:]
s=rep(s,"**Value:** none (`openspec/config.yaml` has no `context:` key).","**Read with:** `cat openspec/config.yaml`")
s=rep(s,"Pasted by the action command.","Read with the command below.")
# H3: always-on rules and preamble to AGENTS.md (H3's move wins)
a=s.index('# Always-on rules\n'); b=s.index('# Procedure\n'); always=s[a:b]
s=s[:a]+"The always-on rules and the preamble are in this project's `AGENTS.md`, which is already loaded.\n\n"+s[b:]
head,intro,rules=parts(s)
moved=[r for r in rules if rid(r) in MOVED]; kept=[r for r in rules if rid(r) not in MOVED]
assert len(moved)==9 and len(kept)==9
# H2: thin the kept rules
out=[]; ref={}
for r in kept:
    i=rid(r); title=re.match(r'## Rule `[^`]+` · (.*)',r).group(1)
    ref[i]=r.rstrip('\n')+'\n'
    out.append("## Rule `%s` · %s\n\n%s\n\nFull text: `cat card-ref/rules/%s.md`\n\n"%(i,title,intent(i),i))
s=head+intro.replace('# Rules in full','# Rules')+''.join(out)
s=rep(s,"Everything you need is below. Work in","Everything you need is below and in this project's `AGENTS.md`. Work in")
s=rep(s,"1. Read the always-on rules below.","1. Read the always-on rules in this project's `AGENTS.md`.")
s=rep(s,"(see Always-on rules)","(see `AGENTS.md`)")
s=rep(s,"Order: preamble topics, then the always-apply rules, then the rules the steps cite, in the order the procedure first cites them.","Order: the rules the steps cite, in the order the procedure first cites them. The preamble topics and always-apply rules are in `AGENTS.md`.")
s=rep(s,"both are given in full further down (Facts, Rules in full).","they are given further down (Facts, Rules), in full or by a command that prints them.")
s=rep(s,'their full text is under "Facts" and "Rules in full".','their full text, or the command that prints it, is under "Facts" and "Rules".')
open(D+'/combined.md','w').write(s.rstrip('\n')+'\n')
# setup files
os.makedirs(D+'/setup/combined/card-ref/rules',exist_ok=True); os.makedirs(D+'/setup/combined/card-ref/facts',exist_ok=True)
open(D+'/setup/combined/AGENTS.md','w').write(always.rstrip('\n')+'\n\n# Rules in full\n\n'+''.join(moved).rstrip('\n')+'\n')
open(D+'/setup/combined/card-ref/facts/idea-summary.md','w').write(facts)
for k,v in ref.items(): open(D+'/setup/combined/card-ref/rules/%s.md'%k,'w').write(v)
