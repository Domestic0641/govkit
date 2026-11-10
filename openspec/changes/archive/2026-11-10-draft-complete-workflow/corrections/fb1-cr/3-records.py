import sys
R=sys.argv[1]+'/roadmaps/action-framework-conversion/workspace/'
def edit(p, pairs):
    s=open(R+p).read()
    for a,b,*n in pairs:
        k=n[0] if n else 1
        assert s.count(a)==k,(p,a[:70],s.count(a)); s=s.replace(a,b)
    open(R+p,'w').write(s)
P='conversion/complete/restructure.md'
lines=open(R+P).read().split('\n')
drop={'| N2 |','| N3 |','| N4 |','| N5 |','| N6 |','| N7 |','| N16 |','| N27 |'}
assert sum(1 for l in lines if any(l.startswith(d) for d in drop))==8
lines=[l for l in lines if not any(l.startswith(d) for d in drop)]
OLDAPPLY="apply only what remains of the above, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words, which is not a review pass, leaves the delivery commit unchanged and does not reopen acceptance unless the owner asks"
NEWAPPLY=OLDAPPLY.replace("the above","the citing step's work")
AC='`recovery.archived-change`'
o7=f"| O7 | {OLDAPPLY} | b | new: N78, the same clause in {AC}'s Statement with \"the above\" rewritten as \"the citing step's work\". The clause closed the one step `archive-change`, so \"the above\" was that step's text; the rule is cited by each of the three steps that replace it, so it now names the citing step's |"
F=lambda f:f"a field line of {AC}"
new=[
("N60","For an archived change, as `recovery.archived-change` requires","a",f"none: the citation of {AC} in `resolve-before-archive`, where the paragraph \"For an archived change: …\" was (correction FB1-CR1)"),
("N61","For an archived change, as `recovery.archived-change` requires","a",f"none: the citation of {AC} in `archive-change`, where the paragraph closed the old step"),
("N62","For an archived change, as `recovery.archived-change` requires","a",f"none: the citation of {AC} in `links-and-integration-check`"),
("N63","rules `recovery.mechanical-resolution`, `recovery.archived-change`, `recovery.bounded`, `planning.protected-meaning`, `owner.authority`","a","old: the `Ref` rule list; `resolve-before-archive`'s, with the two rules it cites"),
("N64","rules `recovery.mechanical-resolution`, `recovery.archived-change`, `recovery.bounded`, `planning.protected-meaning`, `owner.authority`","a","old: the `Ref` rule list; `links-and-integration-check`'s, with the two rules it cites"),
("N65","rules `recovery.spec-restoration`, `recovery.archived-change`, `recovery.bounded`, `planning.protected-meaning`, `owner.authority`","a","old: the `Ref` rule list; `archive-change`'s, with the two rules it cites"),
("N66","The three act steps and the three `pasted` rules they cite, `recovery.mechanical-resolution`, `recovery.spec-restoration` and `recovery.archived-change`, are the restructure R3 of 2026-11-10 on the owner's feedback, with its correction of the same day: layout only, every clause kept word for word (D7","c","none: Notes, the restructure's record, naming the three rules"),
("N67","`conversion/complete/restructure.md`)","c",f"none: Kit source of {AC}"),
("N68","**Status:**","a",F('')),("N69","draft","a",F('')),("N70","**Applies:**","a",F('')),("N71","pasted","a",F('')),
("N72","**Intent:**","a",F('')),("N73","**Statement:**","a",F('')),("N74","**Kit source:**","a",F('')),
("N75","## recovery.archived-change · Archived change","a","none: the rule's heading"),
("N76","Encourage: for an archived change, a step applies only what remains of its work, or the owner's exact resolution recorded with the owner's words","c","none: the rule's Intent; it says only what the Statement says"),
("N77","Prevent: archiving again or unarchiving, implementing the correction of a failed check, or editing acceptance or review records","c","none: the rule's Intent; it says only what the Statement says"),
("N78",NEWAPPLY,"b","old: O7, the same clause with \"the above\""),
("N79","`conversion/complete/distillation.md` G4 (R105c, R113, R118, R217b)","c","none: the rule's Kit source"),
("N80","`conversion/complete/catalogue-additions.md` `rule:recovery.archived-change` (new, correction FB1-CR1 of change `draft-complete-workflow`, 2026-11-10, on the owner's decision of that day)","c","none: the rule's Kit source"),
("N81","The Statement is the paragraph that closed `change.complete` › `archive-change` before the restructure, moved whole and word for word, with \"the above\" rewritten as \"the citing step's work\" (departure D7 of `drafts/complete.mapping.md`","c","none: the rule's Kit source"),
("N82","Cited by `change.complete` (`resolve-before-archive`, `archive-change` and `links-and-integration-check`)","c","none: the rule's Kit source"),
]
out=[]
for l in lines:
    out.append(l)
    if l.startswith('| O6 |'): out.append(o7)
    if l.startswith('| N59 |'): out+= [f"| {i} | {c} | {k} | {n} |" for i,c,k,n in new]
open(R+P,'w').write('\n'.join(out))
edit(P,[
("# Restructure R3: `archive-change` split, and two rules","# Restructure R3: `archive-change` split, and three rules"),
("It changes layout only: no duty, condition, limit, exception or order of the action changed its words.",
 "It changes layout only: no duty, condition, limit, exception or order of the action changed its words.\n\nChange Review's FB1-CR1 found that R3 had left two clauses of the paragraph \"For an archived change: …\" on one step each, where that paragraph had governed the whole old step. On the owner's decision of 2026-11-10 the orchestrator applied the plan's exact correction: the paragraph is now the rule `recovery.archived-change`, whole, and each of the three steps cites it. FB1-CR2 relabelled the `integration-check` Definition. This file describes the corrected text."),
("- **New text:** the same span at R3's final commit. It now includes the `# Rules` section, so the two rules are compared too.",
 "- **New text:** the same span at the corrected commit. It now includes the `# Rules` section, so the three rules are compared too."),
("The old text has 219 clauses and the new text 272. Six old clauses no longer appear word for word, and 59 clauses are new. The other 213 are unchanged, wherever they now sit.",
 "The old text has 219 clauses and the new text 286. Seven old clauses no longer appear word for word, and 74 clauses are new. The other 212 are unchanged, wherever they now sit. The correction removed entries N2 to N7, N16 and N27 and added O7 and N60 to N82."),
("| Old clauses gone | 2 | 2 | 2 | 6 |","| Old clauses gone | 2 | 3 | 2 | 7 |"),
("| New clauses | 37 | 4 | 18 | 59 |","| New clauses | 46 | 3 | 25 | 74 |"),
("""Four entries need a reviewer's eye, because they repeat a clause of the step's text and no class names that exactly:

- **N2 and N3 (class b).** The clause "apply only what remains of the above, or the exact resolution the owner granted …" of the paragraph "For an archived change: …" governs all three steps. `archive-change` keeps it word for word. The other two steps repeat it with the paragraph's opening words, as the task directs.
- **N4 and N5 (class a).** "never edit acceptance or review records", the last clause of that paragraph, is repeated in each of the three steps. It goes with the clause above, which says how the owner's resolution is recorded.
""",
"""One entry needs a reviewer's eye: **O7 and N78 (class b).** In the paragraph "For an archived change: …", "apply only what remains of the above" meant the one old step's text. In the rule it reads "apply only what remains of the citing step's work". Each of the three steps cites the rule, so together they cover what the one clause covered. The paragraph's other three clauses appear word for word in the rule.
"""),
("now says that two rules are drafted by this restructure, and that no other rule, fact or profile is.",
 "now says that three rules are drafted by this restructure and its correction, and that no other rule, fact or profile is. The `integration-check` item's Definition, also outside the span, now names `links-and-integration-check` (FB1-CR2)."),
("| \"For an archived change: never archive again or unarchive\" | `archive-change` |","| \"For an archived change: never archive again or unarchive\" | `recovery.archived-change`, Statement, cited by the three steps |"),
("| \"apply only what remains of the above, … unless the owner asks\" | each of the three steps (N2, N3) |","| \"apply only what remains of the above, … unless the owner asks\" | `recovery.archived-change`, Statement (O7, N78) |"),
("| \"never implement the correction of a failed check here, which is change.execute's, reviewed by review.delivery\" | `links-and-integration-check`, where the checks run |",
 "| \"never implement the correction of a failed check here, which is change.execute's, reviewed by review.delivery\" | `recovery.archived-change`, Statement |"),
("| \"never edit acceptance or review records\" | each of the three steps (N4, N5) |","| \"never edit acceptance or review records\" | `recovery.archived-change`, Statement |"),
("| `resolve-before-archive` | — | 133 | — | 56 | — | 34 |","| `resolve-before-archive` | — | 85 | — | 7 | — | 34 |"),
("| `archive-change` | 825 | 307 | 608 | 189 | 153 | 75 |","| `archive-change` | 825 | 254 | 608 | 135 | 153 | 75 |"),
("| `links-and-integration-check` | — | 413 | — | 258 | — | 99 |","| `links-and-integration-check` | — | 350 | — | 194 | — | 99 |"),
("| **Average per step** | **622** (4 steps) | **420** (6 steps) | | | | |","| **Average per step** | **622** (4 steps) | **392** (6 steps) | | | | |"),
("The three steps that replace `archive-change` hold 853 words where it held 825. Of the old step's words, 228 moved into the rules. The 256 added are the two new header lines, the two citations, the two further sets of `Ref`, `Mutates` and `Blocked if` lines with their repeated entries, and the repeated clauses of the paragraph \"For an archived change: …\".",
 "The three steps that replace `archive-change` hold 689 words where it held 825. Of the old step's words, 304 moved into the rules. The 168 added are the two new header lines, the citations of the rules (one of `recovery.archived-change` in each step), and the two further sets of `Ref`, `Mutates` and `Blocked if` lines with their repeated entries."),
("The two rules' Statements hold 144 words (`recovery.mechanical-resolution`) and 84 words (`recovery.spec-restoration`). Both are `Applies: pasted`, so a card shows a rule in full under each step that cites it. An agent reading `resolve-before-archive` or `links-and-integration-check` therefore still reads the first rule, and one reading `archive-change` the second.",
 "The three rules' Statements hold 144 words (`recovery.mechanical-resolution`), 84 words (`recovery.spec-restoration`) and 78 words (`recovery.archived-change`). All are `Applies: pasted`, so a card shows a rule in full under each step that cites it. An agent reading `resolve-before-archive` or `links-and-integration-check` therefore still reads the first rule, one reading `archive-change` the second, and one reading any of the three the third."),
("Nothing was left in the old step for want of a place. One label outside the compared span is now out of date, and R3 may not change it: the `integration-check` item's Definition in `drafts/complete.md` says the last check is called \"from `archive-change`\". It is now called from `links-and-integration-check`. The mapping records this under departure D7 for A4b.",
 "Nothing was left in the old step for want of a place. R3 left one label outside the compared span out of date, because it could not change it: the `integration-check` item's Definition said the last check is called \"from `archive-change`\". The correction FB1-CR2 relabelled it `links-and-integration-check`."),
])
edit('conversion/complete/for-owner.md',[
("- **D7.** `archive-change` is laid out as three steps and two rules,","- **D7.** `archive-change` is laid out as three steps and three rules,"),
("- **Two rules hold the long passages.**","- **Three rules hold the long passages.**"),
("Both are `pasted`, so a card still shows the full text under each step that cites it.",
 "`recovery.archived-change` holds the paragraph on a change that is already archived, whole, and each of the three steps cites it (Change Review's FB1-CR1, your decision of 2026-11-10). All three are `pasted`, so a card still shows the full text under each step that cites it."),
("Of the action's 219 clauses, 213 are unchanged. The other six, and the 59 new lines,","Of the action's 219 clauses, 212 are unchanged. The other seven, and the 74 new lines,"),
("fall from 622 to 420 on average. `archive-change` falls from 825 to 307; the two new steps have 133 and 413.",
 "fall from 622 to 392 on average. `archive-change` falls from 825 to 254; the two new steps have 85 and 350."),
("- **One label is left for A4b.** The `integration-check` item still says the last check is called from `archive-change`. It is now called from `links-and-integration-check`. R3 was not allowed to change that item.",
 "- **The `integration-check` item names the new step.** It says the last check is called from `links-and-integration-check` (Change Review's FB1-CR2)."),
])
edit('STATUS.md',[
("departure D7; checker 0/0, strict the same; the other ledgers' counts unchanged |",
 "departure D7; checker 0/0, strict the same; the other ledgers' counts unchanged. Correction FB1-CR1 and FB1-CR2 (2026-11-10, orchestrator, the plan's exact text on the owner's decision): the paragraph on an archived change is a third `pasted` rule, `recovery.archived-change`, cited by the three act steps, and the `integration-check` Definition names `links-and-integration-check`; 212 of 219 clauses unchanged; R105c, R113, R118 and R217b re-pointed to the rule (26 in all); checker 0/0, strict the same; the other ledgers' counts unchanged |"),
("steps and two rules on the owner's feedback of 2026-11-10, layout only; the\n",
 "steps and two rules on the owner's feedback of 2026-11-10, layout only, and\nChange Review's correction (FB1-CR1, FB1-CR2) made its paragraph on an archived\nchange a third rule; the\n"),
])
p=R+'conversion/complete/progress.md'; s=open(p).read()
assert s.endswith('\n') and not s.endswith('\n\n')
s+="""
### Change Review FB1 corrections (orchestrator, 2026-11-10)

Applied verbatim from the plan's exact patch on the owner's decision of 2026-11-10 ("approve 1"; `openspec/changes/draft-complete-workflow/findings.md`, "Change Review round 1 of the FB1 count"). FB1-CR1: the paragraph "For an archived change: …" is the rule `recovery.archived-change`, whole, cited by `resolve-before-archive`, `archive-change` and `links-and-integration-check`; R3 had left "never archive again or unarchive" and "never implement the correction of a failed check here …" on one step each. "the above" became "the citing step's work". R105c, R113, R118 and R217b point at the rule. FB1-CR2: the `integration-check` Definition names `links-and-integration-check`. The R3 note's "For the reviewer to judge" on that paragraph and its "Left as it was" are superseded; `restructure.md`, the mapping, the distillation, the catalogue additions and `for-owner.md` describe the corrected text.
"""
open(p,'w').write(s)
