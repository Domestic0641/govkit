import sys
R=sys.argv[1]+'/roadmaps/action-framework-conversion/workspace/'
def edit(p, pairs):
    s=open(R+p).read()
    for a,b,*n in pairs:
        k=n[0] if n else 1
        assert s.count(a)==k,(p,a[:70],s.count(a)); s=s.replace(a,b)
    open(R+p,'w').write(s)
edit('conversion/complete/catalogue-additions.md',[
("R95, R114, R115, R116 (the regeneration, the replacement, restoration and removal limits, and the two comparisons that must pass).\n",
 """R95, R114, R115, R116 (the regeneration, the replacement, restoration and removal limits, and the two comparisons that must pass).

## rule:recovery.archived-change

New (orchestrator, correction FB1-CR1 of the restructure R3, 2026-11-10, on the owner's decision of that day). A rule `change.complete` cites from `resolve-before-archive`, `archive-change` and `links-and-integration-check`: the paragraph "For an archived change: …" that closed `archive-change` before the restructure, moved whole and word for word, with "the above" rewritten as "the citing step's work". Nothing is added. `Applies: pasted`. One action applies it (mapping departure D7). `drafts/complete.md` drafts the item.

**Rows.** Distillation G4: R105c, R113 (only what remains, or the owner's exact resolution, recorded with the owner's words); R118, R217b (never archive again or unarchive, never implement the correction, never edit acceptance or review records).
"""),
])
edit('drafts/complete.mapping.md',[
("the archived scope from R105c and R113; Mutates from R120a, R163b |", "Mutates from R120a, R163b; the archived scope is `recovery.archived-change`'s rows, below |"),
("R67b, R67c, R68c, R113, R118, R130b, R169, R190, R217b; R120a, R163b (Mutates)", "R67b, R67c, R68c, R130b, R169, R190; R120a, R163b (Mutates)"),
("R66o, R68e, R74a, R74h, R105c, R131a, R176; Mutates", "R66o, R68e, R74a, R74h, R131a, R176; Mutates"),
("The archived scope is text (D2) |", "The archived scope cites `recovery.archived-change` (D2, D7) |", 3),
("Both are new, `Status: draft` and `Applies: pasted` (departure D7). Each Statement is text the step `archive-change` carried before the restructure, moved word for word and split into two paragraphs at a sentence boundary.",
 "All three are new, `Status: draft` and `Applies: pasted` (departure D7). Each Statement is text the step `archive-change` carried before the restructure, moved word for word. The first two are split into two paragraphs at a sentence boundary; `recovery.archived-change` rewrites one reference."),
("| `recovery.spec-restoration` | Status, Applies, Intent, Kit source | — | — | Written by R3, as above |\n",
 """| `recovery.spec-restoration` | Status, Applies, Intent, Kit source | — | — | Written by R3, as above |
| `recovery.archived-change` | Statement ("For an archived change: never archive again or unarchive; … never edit acceptance or review records.") | G4 | R105c, R113 (only what remains, or the owner's exact resolution, recorded with the owner's words); R118, R217b (never archive again or unarchive, never implement the correction, never edit acceptance or review records) | Moved whole from `archive-change`, where it closed the step; "the above" is rewritten as "the citing step's work", a reference (`restructure.md` class b). Cited by each of the three act steps ("For an archived change, as `recovery.archived-change` requires.", and Ref), so each keeps the whole paragraph (correction FB1-CR1, owner 2026-11-10) |
| `recovery.archived-change` | Status, Applies, Intent, Kit source | — | — | Written in the correction FB1-CR1, as above |
"""),
("| `recovery.mechanical-resolution`, `recovery.spec-restoration` | none |", "| `recovery.mechanical-resolution`, `recovery.spec-restoration`, `recovery.archived-change` | none |"),
("- **D7. `archive-change` is three steps, and two of its passages are rules (restructure R3, 2026-11-10).**",
 "- **D7. `archive-change` is three steps, and three of its passages are rules (restructure R3 and its correction, 2026-11-10).**"),
("and its text on restoring diverged specs the rule `recovery.spec-restoration`.",
 "its text on restoring diverged specs the rule `recovery.spec-restoration`, and its closing paragraph on an archived change the rule `recovery.archived-change` (correction FB1-CR1, on the owner's decision of 2026-11-10: R3 had divided that paragraph among the steps, which left two of its prohibitions on one step each)."),
("both rules are `Applies: pasted`, so the card shows them", "the three rules are `Applies: pasted`, so the card shows them"),
("since one action applies both rules. §6b: each of the three steps carries the archived scope, \"For an archived change: …\", with the clauses it governs.",
 "since one action applies all three rules. §6b: each of the three steps carries the archived scope by citing `recovery.archived-change`, whose Statement is the whole paragraph \"For an archived change: …\"."),
("Knock-on: 22 complete-ledger destinations re-pointed", "Knock-on: 26 complete-ledger destinations re-pointed (R105c, R113, R118 and R217b by the correction)"),
("the two rule declarations in `conversion/complete/catalogue-additions.md`. One place is left as it was, because R3 changes no Commands item: the `integration-check` item's Definition in `drafts/complete.md` still says the last check is called \"from `archive-change`\", and it is now called from `links-and-integration-check`; A4b corrects that label.",
 "the three rule declarations in `conversion/complete/catalogue-additions.md`. The correction FB1-CR2 relabels the `integration-check` item's Definition in `drafts/complete.md`: the last check is called from `links-and-integration-check`."),
])
edit('conversion/complete/distillation.md',[
("`rule:recovery.mechanical-resolution` and `rule:recovery.spec-restoration`\n", "`rule:recovery.mechanical-resolution`, `rule:recovery.spec-restoration` and `rule:recovery.archived-change`\n"),
("`step:archive-change`: R67b, R67c, R68c, R113, R118, R130b, R169, R190, R217b.", "`step:archive-change`: R67b, R67c, R68c, R130b, R169, R190."),
("`step:links-and-integration-check`: R66o, R68e, R74a, R74h, R105c, R131a, R176.", "`step:links-and-integration-check`: R66o, R68e, R74a, R74h, R131a, R176."),
("`rule:recovery.spec-restoration`: R68b, R95, R114, R115, R116.\n", "`rule:recovery.spec-restoration`: R68b, R95, R114, R115, R116. `rule:recovery.archived-change`: R105c, R113, R118, R217b.\n"),
("lays it out over three act steps and two `pasted` rules,", "lays it out over three act steps and three `pasted` rules,"),
("The seventh (\"For an archived change: …\") is divided by clause among the three steps, each keeping the opening words.",
 "The seventh (\"For an archived change: …\") is `rule:recovery.archived-change`, whole, cited by all three steps, with \"the above\" rewritten as \"the citing step's work\" (correction FB1-CR1, owner 2026-11-10)."),
("one action applies both rules (mapping departure D7). The 34 rows keep their numbers and statements; 22 destinations were re-pointed.",
 "one action applies all three rules (mapping departure D7). The 34 rows keep their numbers and statements; 26 destinations were re-pointed (four by the correction)."),
("The two rules the restructure R3 drafted, `recovery.mechanical-resolution` and `recovery.spec-restoration`, are G4's",
 "The three rules the restructure R3 and its correction drafted, `recovery.mechanical-resolution`, `recovery.spec-restoration` and `recovery.archived-change`, are G4's"),
("and two `pasted` rules (`recovery.mechanical-resolution`, `recovery.spec-restoration`), layout only; one action applies both rules,",
 "and three `pasted` rules (`recovery.mechanical-resolution`, `recovery.spec-restoration`, and `recovery.archived-change` from the correction FB1-CR1), layout only; one action applies all three rules,"),
])
