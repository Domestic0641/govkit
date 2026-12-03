# Final wording: what the final pen returned and what the planner did

> Superseded in part. After this pass the owner approved the placement of design decision 9 (2026-12-03): `drafts/hooks-draft.md` and `drafts/testing-guide-draft.md` were replaced by `drafts/cards-draft.md`, `drafts/templates-draft.md`, `drafts/templates/project/testing-guide.md` and `drafts/guide-draft.md`, the rule was rewritten as one merged rule with no numbered practices or source tags, and the numbered parts below ("Start 2", "Growing 1" and the like) name the earlier draft. What a point decided still holds where the placement kept it; the source trace (`evidence/trace.md`) gives where each practice lives now.

The final-wording session (`claude-bridge/claude-fable-5-2`, medium, as the
design's Execution direction says) rewrote `drafts/rule-draft.md`,
`drafts/hooks-draft.md` and `drafts/testing-guide-draft.md` for wording only,
and listed 33 overlaps and 12 decisions it did not make. The planner took its
wording and decided each point below. Numbers are the session's own.

## Applied (meaning already approved; the text now says it)

- 1, 2, 3, 21. Policy now says the standard is guidance the project enforces,
  that the kit blocks at plan readiness (no `## Tests` section with text) and at
  completion (an added large test the plan does not name), and that plan and
  delivery reviews raise a finding for such a test (spec delta, "The contract
  is guidance that the project enforces").
- 4, 5, 6. Start 2 says a large test never runs in the change lane, only in the
  slow lane; Start 5 says "a test or lane over its budget" and "a floor for each
  size if that is higher"; Start 7 names the change lane and its time target as
  its budget (spec delta, "The testing guide defines which test-suite limits a
  project declares"). The new lane definition in Growing 1 was dropped.
- 8. Growing 4 adds "widening an exemption" and "the reason" (accepted spec,
  "Test-suite limits only go down …").
- 12. Start 2 points to `verification.proportionate-tests`, "Cleanup", in place
  of restating it.
- 22. Growing's entry back to the design's "several agents share one host".
- Decisions 6, 7, 10. Growing 2 reads "a changed path that no test is mapped to
  runs every test of its category"; Growing 6 says the guide sets the slow
  threshold; H2 says Start applies when the guide states no level.
- 20. H5 lets the review record that changed lines are not yet measured.
- 25, 27. The guide marks the lowest runtime as not yet met, and task 4.1 now
  adds that follow-up too; the failure-reporting link points to "How the entry
  points run".

## Left as they are, with the reason

- 7. The Kit source paragraph points to `evidence/trace.md` for each practice's
  source; sources inline on 17 practices would break the size limits.
- 9, 10, 11, 26, 29. The accepted spec still places the slow-lane record and
  release rule in this repository's guide; its Purpose names `docs/testing.md`.
  Other "contract" wording in `docs/testing.md` outside the replaced section
  stays. A finding for plan review if it judges otherwise.
- 13, 14, 17, 18, 19. Repetition the design intends (decision 5: hooks point to
  the rule and say what the step checks), or no conflict.
- 15, 16, 23, 24, 28, 30, 31. No conflict.
- 32, 33. The build regenerated the trace rows; card weight re-measured in the
  trial: designed 486,158 (limit 487,000), in full 662,883 (limit 664,000).
- Decisions 2, 3, 5, 8, 9, 11, 12: kept as drafted.

## Second pass (after the plan review, change ledger entries 7 and 8)

Fable 5.2 medium (session ee6a6f19-bdee-4e0d-9e7f-96346f9c2612) reworded only the sentences the plan review changed: the tag sentence in "Choosing a level", the new Start 3 sentence, Start 3's Source parenthesis, the Kit source's trace sentence and the H5 findings. All five were taken. It raised six points; the planner settled them:

1. Start 3 no longer said "not yet proven in a hosted project", which the spec requires: restored at the end of the Source parenthesis.
2. Start 3's Source covers the claim-test part only; the bug-fix test and the executor's unit tests have their sources in `evidence/trace.md`. Left: the parenthesis names the practice the research qualifies, and the trace gives the rest.
3. Start 4's `(dagster-etl)` tag although dagster-etl kept the section in the design: left, since the practice (naming the tests in planning) is what dagster-etl proved; the trace row records the move.
4. H5's check sentence named unit tests only: now "the tests the delivery adds or changes", so the claim-test finding is in scope.
5. The new Start 3 sentence moved to follow the claim-test sentence.
6. The archive path names the folder only: left, since the dated folder name is not known before the archive.

Its broader wording ("After its task, a claim test changes only through a plan correction") was kept: it matches the design's Risks and H5.
