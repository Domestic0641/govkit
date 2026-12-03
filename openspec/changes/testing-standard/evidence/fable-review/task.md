# Task: review the change testing-standard (Fable review of the change, third pass)

The owner asked for this review in these words: "When Fable 5.2 reviews, please make sure that it reviews the change. The proposal in the context of the framework and the rules around where each type of thing belongs so that we get the correct advice".

You review the whole change: its proposal and design, and the text it would install, in the context of the framework and of the placement model that says where each kind of statement belongs. You advise; the planner decides every point and records how it disposed of each. Do not soften advice to fit the drafts.

Work read-only: write nothing in either repository checkout, run no `./osgk` command, commit nothing. Write only the output file below.

## The owner's placement principles (2026-12-03)

- Rule prose holds policy and judgment only: no mechanics, no record structure, no source tags or provenance (provenance belongs in the rule's Kit source and in the change's trace).
- Rules follow the form of the existing rules: a Summary, then bold-titled paragraphs.
- Procedures (ordered steps) go on cards. A judgment made in only one action goes on that action's card.
- Every kit-change decision goes through the placement test in this order: code (a command enforces it) → template (the shape of a record or document) → shared rule (judgment several actions need) → card (one action's step) → removed.
- One home per statement; progressive disclosure; cards may grow "within reason".
- The owner approves long tests (over a time budget), not large ones; whether a large test is justified is a criteria question for reviewers.
- Say "level", never "ladder".

## Inputs (read in full)

Change folder: <change worktree>/openspec/changes/testing-standard/
- proposal.md; design.md (decision 9 is the placement table); tasks.md; specs/test-suite-contract/spec.md;
- drafts/rule-draft.md (the merged rule), drafts/cards-draft.md (card lines C1–C8), drafts/templates-draft.md (T1, the plan template's Tests section), drafts/templates/project/testing-guide.md (the new testing-guide template), drafts/guide-draft.md (this repository's docs/testing.md), drafts/weight-draft.md (card-weight limits);
- evidence/trace.md (where each practice came from and where it lives now).

Placement model: <primary checkout>/.openspec-kit/docs/placement-model.md

The framework with every edit applied (a scratch trial, read-only): /tmp/ts-trial/.openspec-kit/framework.md. Read its static rules, the other `verification.*` rules and the rule `verification.testing-standard`, and the steps of the cards the change touches: change.write (`write-plan`), review.planning (`plan-faithful`), change.execute (`do-here`), execute.worker (`do-task`), review.delivery (`review-delivery`), change.complete (`ready-to-archive`, Blocked if). Compare with the same file before the change: <change worktree>/.openspec-kit/framework.md. The trial also has the templates installed under /tmp/ts-trial/.openspec-kit/templates/ (change/tasks.md and project/testing-guide.md).

Card weight: the trial measures change.write +3.2 KB, review.planning +3.0 KB, review.delivery +3.2 KB, change.execute +0.1 KB over the base, mostly the merged rule (6.0 KB against the old rule's 3.4 KB), which is `pasted` on those cards. Shorter text that keeps every condition is welcome.

## What to return

One file, <session cache>/review.md, with these sections:

1. `## Placement` — for each row of design decision 9's table, and for each paragraph of the rule, each template item and each card line C1–C8: does it sit at the right level of the placement test? Name any statement that belongs higher (a command or template) or lower (a card, or removed), and any statement stated in two homes. Number each point P1, P2, …
2. `## Overlaps and conflicts` — with existing rules, cards, templates or the spec: duplication, contradiction, or a statement the change leaves stale elsewhere in the framework (search the trial framework for the old id `verification.proportionate-tests` and the old line `Allowed large test`). Number O1, O2, …
3. `## Final wording` — for every rule paragraph, template item or card line you would reword: the exact current text and your exact proposed text, as `Current:` and `Proposed:` blocks, with one line on why. Keep every condition; do not add, drop, weaken or strengthen meaning; plain, direct, short sentences in the voice of the existing rules. Number W1, W2, …
4. `## Decisions you did not make` — anything that needs the planner's or the owner's judgment. Number D1, D2, …

Be concrete: cite the file and the paragraph or step. When done, reply with one line: "done" and the path, or what stopped you.
