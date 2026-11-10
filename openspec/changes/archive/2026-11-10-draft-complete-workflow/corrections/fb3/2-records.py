# FB3 (owner feedback, 2026-11-10): the records of the changed paragraph
# layout in restructure.md, for-owner.md, STATUS.md and progress.md. Every
# replaced or extended text must occur exactly once; any mismatch stops the run.
# Usage: python3 -I 2-records.py <repository root>
import sys
W = sys.argv[1] + '/roadmaps/action-framework-conversion/workspace/'

def edit(path, old, new):
    s = open(W + path, encoding='utf-8').read()
    assert s.count(old) == 1, (path, old[:60], s.count(old))
    open(W + path, 'w', encoding='utf-8').write(s.replace(old, new))

edit('conversion/complete/restructure.md',
"""- **Steps.** In `owner-acceptance`, `ready-to-archive` and `links-and-integration-check`, each paragraph is a list item that opens with a bold lead phrase and a colon. The drafts viewer joins plain lines into one block, and a list keeps the paragraphs apart there and in the file. `owner-acceptance` keeps its first sentence, the card's own, as an opening line without a lead.""",
"""- **Steps.** In `owner-acceptance`, `ready-to-archive` and `links-and-integration-check`, each paragraph is its own line that opens with a bold lead phrase and a colon. Every line of these steps' text but the last, the header line included, ends with a backslash, Markdown's line break: the drafts viewer and Markdown previews join plain lines into one block, and the break keeps the paragraphs apart there. The paragraphs are not list items, so they do not look like the step's parts (`Options`, `Ref`, `Blocked if` and the rest), which are (FB3, the owner's feedback of 2026-11-10; FB2 had made them list items). `owner-acceptance` keeps its first sentence, the card's own, as an opening line without a lead.""")
edit('conversion/complete/restructure.md',
"""- **Proof.** `openspec/changes/draft-complete-workflow/corrections/fb2/layout-check.mjs` removes""",
"""- **Proof.** For FB3, `openspec/changes/draft-complete-workflow/corrections/fb3/layout-check.mjs` removes the line breaks, restores the list markers and finds the file otherwise identical to FB2's, byte for byte. For FB2, `openspec/changes/draft-complete-workflow/corrections/fb2/layout-check.mjs` removes""")

edit('conversion/complete/for-owner.md',
"""on your further feedback of 2026-11-10. Layout only (`restructure.md`, "Paragraph layout").
""",
"""on your further feedback of 2026-11-10. In the steps the paragraphs are lines with a line break, not bullets, so they do not look like the step's `Ref`, `Blocked if` and other parts (your feedback FB3). Layout only (`restructure.md`, "Paragraph layout").
""")

edit('STATUS.md',
"""split into paragraphs with bold lead phrases, layout only (`conversion/complete/restructure.md`, "Paragraph layout"); no row changed |""",
"""split into paragraphs with bold lead phrases, layout only (`conversion/complete/restructure.md`, "Paragraph layout"); no row changed. FB3 (2026-11-10, orchestrator, the plan's exact text on the owner's feedback): the steps' paragraphs are lines with Markdown line breaks instead of list items, so they no longer look like the steps' parts; layout only, no row changed |""")

s = open(W + 'conversion/complete/progress.md', encoding='utf-8').read()
assert s.endswith("""Layout only; `restructure.md`, "Paragraph layout", lists every lead.
"""), 'progress.md tail'
open(W + 'conversion/complete/progress.md', 'w', encoding='utf-8').write(s + """
### Paragraph layout FB3 (orchestrator, 2026-11-10)

Applied verbatim from the plan's exact text on the owner's feedback of 2026-11-10 that the paragraph bullets looked the same as the steps' parts (`openspec/changes/draft-complete-workflow/findings.md`, "Owner feedback FB3"). In `owner-acceptance`, `ready-to-archive` and `links-and-integration-check` the paragraphs lose their list markers and each line but the last ends with a Markdown line break. Layout only.
""")
print('fb3-2-records: done')
