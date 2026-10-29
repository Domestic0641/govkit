import re, os, sys
D='/home/ubuntu/.paseo/worktrees/2zzjpg1o/runtime-card-efficiency/openspec/changes/runtime-card-efficiency/cards'
BASEFILE=os.environ.get('BASE','baseline.md'); SKIP=os.environ.get('SKIP','').split(',')
base=open(D+'/'+BASEFILE).read()

def rep(s, old, new, n=1):
    assert s.count(old)==n, (old, s.count(old))
    return s.replace(old, new)

def split_rules(s):
    i=s.index('# Rules in full\n')
    head=s[:i]; sec=s[i:]
    parts=re.split(r'(?m)^(?=## Rule `)', sec)
    return head, parts[0], parts[1:]   # intro (heading+order line), rule sections
def rid(sec): return re.match(r'## Rule `([^`]+)`', sec).group(1)

PRE=['blocked-route','context-rules','record-header','open-items']
SCH=['batching rule','default findings route','batches and interruption']
ALW=['owner.requests','records.privacy']
MOVED=PRE+SCH+ALW

INTENT={}
drafts=open('/home/ubuntu/.paseo/worktrees/2zzjpg1o/runtime-card-efficiency/roadmaps/action-framework-conversion/workspace/drafts/rules.md').read()
def intent(r):
    m=re.search(r'(?m)^## '+re.escape(r)+r' .*\n(?:.*\n)*?\*\*Intent:\*\*\n(.+)\n', drafts)
    return m.group(1)

def write(path, text):
    if os.path.basename(path).split('.')[0] in SKIP: return
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path,'w').write(text)

# H1
s=base
p="You decide everything inside the owner's stated outcome and recommend a default for it. Ask the owner only about choices that would change the objective's shape: its outcome, boundaries, done items or measures. Run `review-objective` before presenting, and present one finished objective with your recommended defaults at step 4. After approval, correct anything inside the approved intent without a stop. Stop again only for a change to the objective's shape."
last="After approval, correct anything inside the approved intent without a stop. Stop again only for a change to the objective's shape."
s=rep(s,"   - Produces: `idea` › intent\n3. review `review-objective`","   - Produces: `idea` › intent\n   - "+p+"\n3. review `review-objective`")
s=rep(s,"Recommend one.\n5. act `write-intent`","Recommend one.\n   - "+last+"\n5. act `write-intent`")
write(D+'/h1.md',s)

# H6
i=base.index('# Records and templates\n'); j=base.index('# Routes\n')
mid='\n'.join(l for l in base[i:j].split('\n') if not (l.startswith('<!--') and l.endswith('-->')))
write(D+'/h6.md',base[:i]+mid+base[j:])

# H3
head,intro,rules=split_rules(base)
s=base
a=s.index('# Always-on rules\n'); b=s.index('# Procedure\n')
always=s[a:b]
s=s[:a]+"The always-on rules and the preamble are in this project's `AGENTS.md`, which is already loaded.\n\n"+s[b:]
moved=[r for r in rules if rid(r) in MOVED]
kept=[r for r in rules if rid(r) not in MOVED]
assert len(moved)==9 and len(kept)==9
head2,intro2,_=split_rules(s)
s=head2+intro2+''.join(kept)
s=rep(s,"Everything you need is below. Work in","Everything you need is below and in this project's `AGENTS.md`. Work in")
s=rep(s,"1. Read the always-on rules below.","1. Read the always-on rules in this project's `AGENTS.md`.")
s=rep(s,"(see `blocked-route` under Rules in full)","(see `blocked-route` in `AGENTS.md`)")
s=rep(s,"(see Always-on rules)","(see `AGENTS.md`)")
s=rep(s,"Order: preamble topics, then the always-apply rules, then the rules the steps cite, in the order the procedure first cites them.","Order: the rules the steps cite, in the order the procedure first cites them. The preamble topics and always-apply rules are in `AGENTS.md`.")
write(D+'/h3.md',s)
write(D+'/setup/h3/AGENTS.md', always.rstrip('\n')+'\n\n# Rules in full\n\n'+''.join(moved).rstrip('\n')+'\n')

# H5
s=base
a=s.index('## How to read a step\n'); b=s.index('# Always-on rules\n')
s=s[:a]+s[b:]
write(D+'/h5.md',s)

# H4
s=base
cmd='node /home/ubuntu/.local/share/node-runtime/lib/node_modules/@fission-ai/openspec/bin/openspec.js'
a=s.index('**Value:** No idea has an intent entry yet.'); b=s.index('## `project.inventory`')
write(D+'/setup/h4/card-ref/facts/idea-summary.md', s[a:b].rstrip('\n')+'\n')
s=s[:a]+"**Read with:** `cat card-ref/facts/idea-summary.md`\n\n"+s[b:]
a=s.index('**Value, in two parts:**'); b=s.index('## `project.context`')
s=s[:a]+"**Read with:** run both from the current directory.\n\n```\n"+cmd+" list\n"+cmd+" list --specs\n```\n\n"+s[b:]
s=rep(s,"**Value:** none (`openspec/config.yaml` has no `context:` key).","**Read with:** `cat openspec/config.yaml`")
s=rep(s,"Pasted by the action command.","Read with the command below.")
s=rep(s,"both are given in full further down (Facts, Rules in full).","the rules are given in full further down (Rules in full), and the facts by the commands that read them (Facts).")
write(D+'/h4.md',s)

# H2
s=base
head2,intro2,rules=split_rules(s)
out=[]
for r in rules:
    i=rid(r)
    if i in MOVED: out.append(r); continue
    title=re.match(r'## Rule `[^`]+` · (.*)',r).group(1)
    write(D+'/setup/h2/card-ref/rules/%s.md'%i, r.rstrip('\n')+'\n')
    out.append("## Rule `%s` · %s\n\n%s\n\nFull text: `cat card-ref/rules/%s.md`\n\n"%(i,title,intent(i),i))
s=head2+intro2.replace('# Rules in full','# Rules')+''.join(out)
s=rep(s,"Their full text is under Facts and Rules in full.","Their full text is under Facts and Rules.")
s=rep(s,"(see `blocked-route` under Rules in full)","(see `blocked-route` under Rules)")
s=rep(s,'the full text is under "Rules in full", given once.','the full text is under "Rules", given once.')
s=rep(s,'their full text is under "Facts" and "Rules in full".','their full text, or the command that prints it, is under "Facts" and "Rules".')
s=rep(s,"both are given in full further down (Facts, Rules in full).","they are given further down (Facts, Rules), in full or by a command that prints them.")
write(D+'/h2.md',s.rstrip('\n')+'\n')
