import json, subprocess, re
W="roadmaps/action-framework-conversion/workspace/"; K="openspec-kit2/"
out=[]; bad=0
def chk(label, got, want):
    global bad; ok = got==want; bad += not ok
    out.append(f"{'ok ' if ok else 'BAD'} {label}: {got} (expected {want})")
def cnt(path, s): return open(path, encoding="utf-8").read().count(s)
# one-line ops from the task scripts (paths relative to W or K/templates)
for f, base in [("ops21",W),("ops22",W),("ops31",W),("ops31b",W),("ops41",W),("ops51",K+"templates/")]:
    for i,o in enumerate(json.load(open(f"openspec/changes/answer-conversion-open-questions/evidence/scripts/{f}.json"))):
        p=base+o["file"]
        chk(f"{f}#{i} NEW {o['file']}", cnt(p,o["new"]), 1)
        if o["op"]=="replace" and not (f=="ops51" and i==7):
            chk(f"{f}#{i} OLD {o['file']}", cnt(p,o["old"]), 0)
lines = [
 (W+"drafts/planning.md", "A3 (owner, 2026-11-02): the solution-layer overlap dispositions at `approve-meaning`"),
 (W+"drafts/planning.md", "A3 (owner, 2026-11-02): on a correction that leaves one item, the single change route also replaces the sequence entry"),
 (W+"drafts/rules.md", "Applied to idea.intent (owner, 2026-11-02, A3: B1 input, B1b H1): for an objective, the protected meaning is its shape"),
 (W+"drafts/rules.md", "wording confirmed by the owner, 2026-11-02, A3: audit-rerun PA32)"),
 (W+"conversion/change/ledger.md", "; A3 (owner, 2026-11-02): the authority condition and the recorded prior and new classification carried in the change item's specs paragraph"),
 (W+"drafts/planning.mapping.md", "A3 (answer-conversion-open-questions, owner 2026-11-02): owner answers, not new rows. `idea.intent`"),
 (W+"drafts/change.mapping.md", "A3 (answer-conversion-open-questions, owner 2026-11-02): owner answers, not new rows. `change` Write rules"),
 (W+"drafts/frame.mapping.md", "| `integrate-paths` | Definition, Effects | G39 | R398, R497, R499, R530 |"),
 (W+"drafts/frame.mapping.md", "`integrate-paths` declared as its own command at A3 (see open questions)"),
 (W+"drafts/frame.mapping.md", "- **Q2. `integrate-paths` (decided 2026-11-02, A3: callable on its own).**"),
 (W+"drafts/frame.mapping.md", "Layout: Status, Summary, Statement, Kit source (assumption A10; Summary added at A3)"),
 (W+"drafts/frame.mapping.md", "| Summary (all topics) | Summary |"),
 (W+"drafts/frame.md", "The Summary line (A3, owner 2026-11-02) is the topic in one line"),
 (W+"drafts/change.md", "The open lines routed to this action, pasted with it and applied as its own findings."),
 (W+"conversion/frame/catalogue-additions.md", "## command:integrate-paths\n"),
 (K+"docs/infrastructure-requirements.md", "All three were answered on 2026-11-02 (owner, conversion roadmap item A3):"),
 (K+"docs/infrastructure-requirements.md", "- **Overlap with sequenced work is the owner's to dispose** at the"),
 (K+"docs/infrastructure-requirements.md", "reviewer, worker),"),
 (K+"docs/context-transitions.md", "explorer: the worker profile; its model is a model-role choice"),
 (K+"docs/context-transitions.md", "*Answered (owner, 2026-11-02, A3): no explorer profile;"),
 (W+"STATUS.md", "- 2026-11-02 (owner; conversion roadmap item A3, change"),
 (W+"STATUS.md", "## Owner's open questions (2026-11, roadmap item A3)"),
 (W+"STATUS.md", "and Q6 (explorer profile) on 2026-11-02 (A3: no new profile); kept for"),
 (W+"HANDOFF.md", "41. **Overlap routing for every scenario (owner, 2026-11-02, A3).**"),
 (W+"HANDOFF.md", "`record-header`, `findings-route`, `how-to-work`, `how-to-read-a-step`;"),
 (W+"HANDOFF.md", "`integrate`, `integrate-paths`, `model-roles`"),
]
for p,s in lines: chk(f"line {p.split('/')[-1]}: {s[:50]}", cnt(p,s), 1)
olds = [
 (K+"docs/infrastructure-requirements.md", "reviewer, explorer, worker"),
 (K+"docs/infrastructure-requirements.md", "1. Does research need the same revalidation rule"),
 (K+"docs/context-transitions.md", "explorer: open (Q3)"),
 (W+"drafts/rules.md", "on support material; agent wording, draft)"),
 (W+"drafts/frame.md", "Conflict, for the owner: G80"),
 (W+"drafts/planning.md", "Conflict, for the owner: the planning text forbids copying"),
 (W+"STATUS.md", "except Q6 (explorer profile), still open"),
 (W+"drafts/frame.mapping.md", "(confirmed as text)"),
]
for p,s in olds: chk(f"OLD {p.split('/')[-1]}: {s[:50]}", cnt(p,s), 0)
# multi-line blocks: headings
fr=open(W+"drafts/frame.md").read().split("\n")
chk("grep -c '^## integrate-paths' frame.md", sum(l.startswith("## integrate-paths") for l in fr), 1)
chk("grep -c '^## command:integrate-paths' catalogue-additions.md", sum(l.startswith("## command:integrate-paths") for l in open(W+"conversion/frame/catalogue-additions.md").read().split("\n")), 1)
chk("grep -cE '^## (findings-route|how-to-work|how-to-read-a-step) ' frame.md", sum(bool(re.match(r"^## (findings-route|how-to-work|how-to-read-a-step) ", l)) for l in fr), 3)
chk("grep -c '^**Summary:**' frame.md", sum(l=="**Summary:**" for l in fr), 6)
chk("grep -c '^**Summary:**' change.md", sum(l=="**Summary:**" for l in open(W+"drafts/change.md").read().split("\n")), 1)
pre, rules, cmds = fr.index("# Preamble"), fr.index("# Rules"), fr.index("# Commands")
chk("Summary lines between # Preamble and # Rules", sum(l=="**Summary:**" for l in fr[pre:rules]), 6)
chk("integrate-paths heading under # Commands", sum(l.startswith("## integrate-paths") for l in fr[cmds:]), 1)
r1 = subprocess.run(["grep","-rn","subject: meaning\\|sequence | meaning)",K+"templates"],capture_output=True,text=True)
chk("grep -rn 'subject: meaning|sequence | meaning)' K/templates hits", len(r1.stdout.splitlines()), 0)
r2 = subprocess.run(["grep","-rn","superseded sequence entry is an open question",K+"templates"],capture_output=True,text=True)
chk("grep -rn 'superseded sequence entry is an open question' K/templates hits", len(r2.stdout.splitlines()), 0)
for p in (K+"templates/change-ledger/evidence.md", K+"templates/examples/change-ledger/evidence.md"):
    chk(f"'## Verification' in {p}", sum(l=="## Verification" for l in open(p).read().split("\n")), 1)
H=open(W+"HANDOFF.md").read().split("\n")
for n in (10,12,13,15,16,17,18,19):
    chk(f"HANDOFF item {n} answered", sum(l.startswith(f"{n}. **") and l.endswith(" *Answered 2026-11-02 (A3; STATUS decision log).*") for l in H), 1)
for n in (20,21,28):
    chk(f"HANDOFF item {n} HA mark", sum(l.startswith(f"{n}. **") and l.endswith(" *A3's Human Acceptance readings.*") for l in H), 1)
for n in (11,14):
    chk(f"HANDOFF item {n} unmarked", sum(l.startswith(f"{n}. **") and "A3" in l for l in H), 0)
for p,n in [(W+"conversion/planning/for-owner.md",2),(W+"conversion/frame/for-owner.md",4),(W+"conversion/change/for-owner.md",3),(W+"drafts/frame.mapping.md",1)]:
    chk(f"Decided marks in {p.split('workspace/')[1]}", cnt(p,"*Decided (owner, 2026-11-02, A3):"), n)
print("\n".join(out)); print(f"{bad} exceptions")
