# FB2 (owner feedback, 2026-11-10): the records of the paragraph layout in
# restructure.md, for-owner.md, STATUS.md and progress.md. Every replaced or
# extended text must occur exactly once; any mismatch stops the run.
# Usage: python3 -I 2-records.py <repository root>
import sys
W = sys.argv[1] + '/roadmaps/action-framework-conversion/workspace/'

def edit(path, old, new):
    s = open(W + path, encoding='utf-8').read()
    assert s.count(old) == 1, (path, old[:60], s.count(old))
    open(W + path, 'w', encoding='utf-8').write(s.replace(old, new))

LAYOUT = """
## Paragraph layout (FB2, 2026-11-10)

On the owner's feedback of 2026-11-10 that `owner-acceptance` and `ready-to-archive` were long unbroken paragraphs, the change's plan wrote a layout as exact text, which the orchestrator applied (`openspec/changes/draft-complete-workflow/findings.md`, "Owner feedback FB2"). It changes layout only. No sentence is added, removed, reworded or moved to another step, and the clause comparison above still describes the text.

- **Steps.** In `owner-acceptance`, `ready-to-archive` and `links-and-integration-check`, each paragraph is a list item that opens with a bold lead phrase and a colon. The drafts viewer joins plain lines into one block, and a list keeps the paragraphs apart there and in the file. `owner-acceptance` keeps its first sentence, the card's own, as an opening line without a lead.
  - New leads: `owner-acceptance` What to read, The review as it stands, Presenting the items, One result per item, Earlier acceptance, The owner's answer, Last item of a sequence, Derived statuses, Evidence, not the answer, Routed owner questions, The acceptance entry; `ready-to-archive` Retirement and notes, Rewrites to record, Incoming links, After a recorded stop; `links-and-integration-check` The link rewrites, Formatting and validation, A moved default branch, The pre-integration check, Already archived.
  - Leads the text already had, now bold: The review and the tasks, The specs, The links, The practice archive, Drift.
- **Rules.** Each Statement paragraph opens with a bold lead phrase and a full stop, as the schema's Statement style asks: Mechanical only, The classifier (`recovery.mechanical-resolution`); Restore in the same run, Not a formatting failure (`recovery.spec-restoration`); Only what remains (`recovery.archived-change`). The two conditions of `recovery.mechanical-resolution`'s first sentence and the four clauses of `recovery.archived-change` are list items, split at their semicolons.
- **Kept whole.** The owner's sentences of 2026-10-25 are one paragraph ("Derived statuses"), and the Q8 sentences one ("The pre-integration check"). `archive-change`, `resolve-before-archive`, `record-completion` and the `Blocked if` parts are unchanged.
- **Proof.** `openspec/changes/draft-complete-workflow/evidence/fb2/layout-check.mjs` removes exactly the listed leads and list markers and finds the file otherwise identical, with every step part and catalogue field but the rules' Statements unchanged. The leads add 80 words, which name paragraphs and carry no duty; the word counts above leave them out.
"""
s = open(W + 'conversion/complete/restructure.md', encoding='utf-8').read()
assert s.endswith("The correction FB1-CR2 relabelled it `links-and-integration-check`.\n"), 'restructure.md tail'
open(W + 'conversion/complete/restructure.md', 'w', encoding='utf-8').write(s + LAYOUT)

edit('conversion/complete/for-owner.md',
"""- **D7.** `archive-change` is laid out as three steps and three rules, on your feedback of 2026-11-10. Layout only ("Step restructure" below).
""",
"""- **D7.** `archive-change` is laid out as three steps and three rules, on your feedback of 2026-11-10. Layout only ("Step restructure" below).
- **D8.** `owner-acceptance`, `ready-to-archive`, `links-and-integration-check` and the three rules are split into paragraphs, each opening with a bold phrase, on your further feedback of 2026-11-10. Layout only (`restructure.md`, "Paragraph layout").
""")

edit('STATUS.md',
"""R105c, R113, R118 and R217b re-pointed to the rule (26 in all); checker 0/0, strict the same; the other ledgers' counts unchanged |""",
"""R105c, R113, R118 and R217b re-pointed to the rule (26 in all); checker 0/0, strict the same; the other ledgers' counts unchanged. FB2 (2026-11-10, orchestrator, the plan's exact text on the owner's feedback): `owner-acceptance`, `ready-to-archive`, `links-and-integration-check` and the three rules split into paragraphs with bold lead phrases, layout only (`conversion/complete/restructure.md`, "Paragraph layout"); no row changed |""")

s = open(W + 'conversion/complete/progress.md', encoding='utf-8').read()
assert s.endswith("`restructure.md`, the mapping, the distillation, the catalogue additions and `for-owner.md` describe the corrected text.\n"), 'progress.md tail'
open(W + 'conversion/complete/progress.md', 'w', encoding='utf-8').write(s + """
### Paragraph layout FB2 (orchestrator, 2026-11-10)

Applied verbatim from the plan's exact text on the owner's feedback of 2026-11-10 (`openspec/changes/draft-complete-workflow/findings.md`, "Owner feedback FB2"). `owner-acceptance`, `ready-to-archive` and `links-and-integration-check` are split into paragraphs, each a list item with a bold lead phrase, and the three rules' Statements open each paragraph with a bold lead phrase. Layout only; `restructure.md`, "Paragraph layout", lists every lead.
""")
print('fb2-2-records: done')
