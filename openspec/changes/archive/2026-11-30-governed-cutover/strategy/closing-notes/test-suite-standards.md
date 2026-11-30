<!-- Draft closing note (change governed-cutover, task 7.1, 2026-11-30). Task 7.6 moves it into the archived roadmap folder. Sources: roadmaps/test-suite-standards/roadmap.md and review.md; roadmaps/action-framework/owner-direction.md ("One clean break, and the strategy as one idea per roadmap"); openspec/changes/governed-cutover/proposal.md (Modified Capabilities) and design.md (D7). -->

# Closing note: roadmap `test-suite-standards`

- **Roadmap:** Test suite standards
- **Result:** cut
- **Date:** 2026-11-30
- **Authority:** owner, 2026-11-30: the test-suite standards roadmap cut, with new coding and testing standards ideas to come after cutover; the confirmed meaning of change `governed-cutover` ("Appprve"); the owner's waiver to edit and archive roadmap files ("I authorize this change to edit roadmap files . As a waiver .", 2026-11-30)
- **Archived at:** [`roadmaps/archive/2026-11-30-test-suite-standards/`](../../../../../../roadmaps/archive/2026-11-30-test-suite-standards/roadmap.md)
- **Sweep candidates not accepted:** none recorded yet. Task 7.4 names here each candidate from this roadmap that the owner does not accept.

## What it delivered

Delivered, each through its own change:
- Item 1 (test rules);
- Item 2 (test audit);
- Items 3a, 3a2, 3b, 3c, 3e, 3f and 3g (the paused tests fixed, one test run at a time per host, the shared host lock contract, and one full run per change);
- Items 4a and 4b (the test contract as guidance, and the timeout ceiling with large-test disposal);
- Item 5a (report-only CI on `main`).

## What was cut

Not started:
- Item 5b, where the lifecycle uses CI results. It was proposed, with no design yet;
- the Deferred list: a budget command, plan-template fields and review checks;
- the seven unscheduled host-lock ideas;
- the open decision on CPU-time limits.

The packet `area-based-test-selection`, which this roadmap had deferred, is cut as well.

## What carries on

In change `governed-cutover`, the spec `test-suite-contract` is edited: the contract moves to this repository's `docs/testing.md`, and large-test disposal is removed. The owner said that new coding and testing standards ideas will come after cutover.
