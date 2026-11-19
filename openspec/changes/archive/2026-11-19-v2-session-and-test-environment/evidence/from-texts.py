import re,sys
n=lambda s: re.sub(r'\s+',' ',s)
F=open('framework.md').read(); S=open('schema/action-schema.md').read(); CW=open('docs/card-weight.md').read()
def sec(t,h):
    i=t.index(h); j=t.find('\n## ',i+1); return t[i:j if j>0 else None]
items=[
('F','**Not built yet.** Until it is built, an action that needs it cannot go on: stop and report it.',F),
('F session-label section','**Not built yet.** Until it is built, an action that needs it cannot go on: stop and report it.',sec(F,'## session-label · Session label')),
('F rule','**Not built yet.** Until it is built, read the rule\'s or topic\'s Statement in this file.',F),
('F session','**Not built yet.** Until it is built, run today\'s `.openspec-kit/bin/session-handoff.mjs`, which does this work for `start` (its `start`), `return` (its `return`) and `close` (its `close-source`); an operation it does not provide cannot be done any other way, so an action that needs one stops and reports it.',F),
('F read','`osgk session read` reads one session without changing it.',F),
('F read2','It takes a reference.',sec(F,'## session ·')),
('S open','W2 builds the rendering this section describes; until then C1\'s renderer prints every cited rule in full on every card.',S),
('S how','**How the command knows.** The runtime records each invocation by session reference, with the ids that invocation printed in full. With no session reference or no record, the command prints everything in full: it errs on the heavy side, never the light side. A session started `fresh` has no record, so its first card is complete.',S),
('S once','C3 builds the detection with its record of what a session was given.',S),
('CW1','§8 on the cards as `bin/lib/render.mjs` renders them now. In bytes:',CW),
('CW2','- **Today:** the card as the renderer shows it now.',CW),
('CW3','| Card | Today | Full | Repeat | Interim |',CW),
('CW4','| As rendered today | 1,325,837 |',CW),
('CW5','**Against today\'s render.**',CW),
('CW6','| Limit | Today | Projected | Limit |',CW),
('CW7','total. "Today" is the renderer\'s figure now, for comparison only.',CW),
]
for k,f,t in items: print(n(t).count(n(f)),k)
