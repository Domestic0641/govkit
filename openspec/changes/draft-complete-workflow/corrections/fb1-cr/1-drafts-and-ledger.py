import sys
R=sys.argv[1]+'/roadmaps/action-framework-conversion/workspace/'
def edit(p, pairs):
    s=open(R+p).read()
    for a,b,*n in pairs:
        k=n[0] if n else 1
        assert s.count(a)==k,(p,a[:70],s.count(a)); s=s.replace(a,b)
    open(R+p,'w').write(s)
OLD_PAR_TAIL="leaves the delivery commit unchanged and does not reopen acceptance unless the owner asks"
CITE="   For an archived change, as `recovery.archived-change` requires.\n"
edit('drafts/complete.md',[
("   For an archived change: apply only what remains of the above, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words, which is not a review pass, "+OLD_PAR_TAIL+"; never edit acceptance or review records.\n   - Ref: rules `recovery.mechanical-resolution`, `recovery.bounded`",
 CITE+"   - Ref: rules `recovery.mechanical-resolution`, `recovery.archived-change`, `recovery.bounded`"),
("   For an archived change: never archive again or unarchive; apply only what remains of the above, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words, which is not a review pass, "+OLD_PAR_TAIL+"; never edit acceptance or review records.\n   - Ref: rules `recovery.spec-restoration`, `recovery.bounded`",
 CITE+"   - Ref: rules `recovery.spec-restoration`, `recovery.archived-change`, `recovery.bounded`"),
("   For an archived change: apply only what remains of the above, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words, which is not a review pass, "+OLD_PAR_TAIL+"; never implement the correction of a failed check here, which is change.execute's, reviewed by review.delivery; never edit acceptance or review records.\n   - Ref: rules `recovery.mechanical-resolution`, `recovery.bounded`",
 CITE+"   - Ref: rules `recovery.mechanical-resolution`, `recovery.archived-change`, `recovery.bounded`"),
("Two rules are drafted, `recovery.mechanical-resolution` and `recovery.spec-restoration`, by the restructure R3 on the owner's feedback of 2026-11-10 (layout only; departure D7 of the mapping): each Statement is text the step `archive-change` carried, moved word for word.",
 "Three rules are drafted, `recovery.mechanical-resolution`, `recovery.spec-restoration` and `recovery.archived-change`, by the restructure R3 on the owner's feedback of 2026-11-10 and its correction of the same day (layout only; departure D7 of the mapping): each Statement is text the step `archive-change` carried, moved word for word, with one reference rewritten in `recovery.archived-change`."),
("The three act steps and the two `pasted` rules they cite, `recovery.mechanical-resolution` and `recovery.spec-restoration`, are the restructure R3 of 2026-11-10 on the owner's feedback: layout only,",
 "The three act steps and the three `pasted` rules they cite, `recovery.mechanical-resolution`, `recovery.spec-restoration` and `recovery.archived-change`, are the restructure R3 of 2026-11-10 on the owner's feedback, with its correction of the same day: layout only,"),
("and after the archive, from `archive-change`, on the tree integration will produce",
 "and after the archive, from `links-and-integration-check`, on the tree integration will produce"),
("Cited by `change.complete` (`archive-change`).\n\n# Information",
 """Cited by `change.complete` (`archive-change`).

## recovery.archived-change · Archived change

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: for an archived change, a step applies only what remains of its work, or the owner's exact resolution recorded with the owner's words. Prevent: archiving again or unarchiving, implementing the correction of a failed check, or editing acceptance or review records.

**Statement:**
For an archived change: never archive again or unarchive; apply only what remains of the citing step's work, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words, which is not a review pass, leaves the delivery commit unchanged and does not reopen acceptance unless the owner asks; never implement the correction of a failed check here, which is change.execute's, reviewed by review.delivery; never edit acceptance or review records.

**Kit source:**
`conversion/complete/distillation.md` G4 (R105c, R113, R118, R217b); `conversion/complete/catalogue-additions.md` `rule:recovery.archived-change` (new, correction FB1-CR1 of change `draft-complete-workflow`, 2026-11-10, on the owner's decision of that day). The Statement is the paragraph that closed `change.complete` › `archive-change` before the restructure, moved whole and word for word, with "the above" rewritten as "the citing step's work" (departure D7 of `drafts/complete.mapping.md`; `conversion/complete/restructure.md`). Cited by `change.complete` (`resolve-before-archive`, `archive-change` and `links-and-integration-check`).

# Information"""),
])
L='conversion/complete/ledger.md'
s=open(R+L).read().split('\n')
for i,l in enumerate(s):
    for r,old in [('R105c','`action:change.complete/step:links-and-integration-check`'),('R113','`action:change.complete/step:archive-change`'),('R118','`action:change.complete/step:archive-change`'),('R217b','`action:change.complete/step:archive-change`')]:
        if l.startswith(f'| {r} |'):
            c=l.split(' | '); assert c[3]==old,(r,c[3]); c[3]='`rule:recovery.archived-change`'; s[i]=' | '.join(c)
open(R+L,'w').write('\n'.join(s))
