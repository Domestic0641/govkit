# Catalogue additions: review

Ids declared by the distiller (pass 2b, S2 of change `draft-review-workflow`, 2026-11-09) that `framework.md`, the other workflows' drafts and additions do not have, or that this workflow must redeclare so its rows resolve. Each has a one-paragraph definition and the ledger rows it comes from. Nothing here is accepted design: the drafts (`drafts/review.md`, passes 4a and 4b) carry the agent-facing text, and A4b adopts them. The two Information declarations below add entries and a property to items `framework.md` already holds; design D4 of the change has them drafted whole beside the adopted item, with the differences named as held items in `drafts/review.mapping.md`.

## command:execution-stop

**Kind:** route command (named by `review.dispose`'s routes that reach the plan or earlier: revise objective, more research, revise sequence, revise meaning, correct plan).

**Definition.** When a correction reaches the plan or earlier while the change is being executed, the transition stops the live execution before the target action's command runs: it ends the executor's worker sessions, leaves the delivered work and its evidence entries as they stand (a ticked task is never undone here; the revised plan adds the tasks that unwind it), and records on the disposition entry that execution was stopped and at which commit. It has no effect when nothing is executing. The commit is the ordinary transition commit; this command adds only the stop.

**Rows.** R735d, R72a, R732 (the chain Change Update → Plan Review → Change Execute presupposes an execution that has stopped); STATUS decision log 2026-10-26 (night), route commands on any route: "it stops a live execution and closes its worker sessions, a duty that today sits only in that card's Notes"; `framework.md` `review.dispose` Notes ("The route's command stops a live execution and closes its worker sessions when the correction reaches the plan or earlier"). Owner-named id (brief §13, 2026-10-26, "route commands on any route"; HANDOFF §c item 30).

## command:integration-check

Declared in the frame and change additions (`conversion/frame/catalogue-additions.md`, `conversion/change/catalogue-additions.md`) with the same definition, and repeated here so the review rows resolve: the kit's `./osgk integration-check run` helper for the project's declared pre-integration check, run by `change.execute`'s tasks done route command and `change.complete`'s archived route command. It returns one result record whose status is `pass`, `fail`, `invalid-declaration` or `none-declared`, with the checked tree id, the declaration digest, the command, the exit code and a sanitized output tail. `review.delivery` reads the record and compares its tree id with the delivery commit (the ledger itself excluded) without rerunning the check (change mapping KM-11).

**Rows.** R101, R155b.

## information:change-ledger

The `change-ledger` record is `framework.md`'s item; this declaration adds one entry and one property to it, drafted whole in `drafts/review.md` (pass 4a, design D4) with the differences named as held items.

**Entry `review disposition`** (Write: append; Template: drafted at `drafts/templates/change-ledger/review-disposition.md`, no Template field until A4b moves it into `templates/`; Properties: of, reach, coverage, round, route). Written by `review.dispose`, one entry per run: what it disposed (`of`: the review entries and line numbers, and any blocker, it decided), how (one section per line: accepted, narrowed or rejected with the reason; class fidelity or substance; the layer reached; the action addressed; the affected surfaces; the authority the correction rests on), the round number within the current count, the coverage set for the correction (bounded, or effectively new as proposed with its reason), whether a live execution was stopped, and the one route taken. The review entry it disposes is never edited: the disposition is this entry (HANDOFF §c item 11). The name `review disposition` is chosen so that it does not collide with the idea ledger's `disposition` entry, which records an idea's outcome (withdrawn, became, absorbed, realized); the same name is used in both ledgers (the owner decides the name, `for-owner.md` Q1).

**Property `of` on the `review` entry** (Properties: subject, coverage, rigor, result, execution-approved, of). What the entry reviewed, as entry numbers of this ledger and the idea ledger, or an artifact entry and its version (`change › tasks v3`, `idea › intent v2`); each line of the entry also opens with its own `of:` line naming what that line checked, so a helper can show any entry with its reviews beneath it (HANDOFF §c item 7).

**Rows.** R66c, R67c, R285b (the disposition entry and what it names); R165b, R53g, R146n, R184, R169a, R389, R543, R771a (the review entry's `of` and one entry per run); R698a, R703a, R752a, R757–R760 (what the lines carry, read from the kit's record contract); owner direction 2026-10-27 ("reviews filed under what they review"; STATUS decision log).

## information:idea-ledger

The `idea-ledger` record is `framework.md`'s item; this declaration adds the same entry and property to it, drafted whole in `drafts/review.md` (pass 4a, design D4).

**Entry `review disposition`** (Write: append; Template: drafted at `drafts/templates/idea-ledger/review-disposition.md`; Properties: of, reach, coverage, round, route). As the change ledger's: written by `review.dispose` when the lines it disposes were raised against the idea (an idea-ledger review entry of `idea.intent`, `idea.research`, `idea.propose-sequence` or `change.propose`). Not `disposition`: that entry is the idea's outcome.

**Property `of` on the `review` entry** (Properties: subject, coverage, rigor, result, of). As the change ledger's.

**Rows.** R66c, R67c, R285b (the entry, read for the idea layer: a line raised against the idea is disposed in the idea's ledger, as `framework.md`'s `review.dispose` Records already say); R165b (the `of` line); owner direction 2026-10-27.

## rule:sessions.launches

Redeclared (A4b, S2, 2026-11-17). Drafted in `drafts/sessions.md`. For this ledger it carries the retry rule for a review start: "A refused or uncertain start".

**Rows.** R786 (sessions rows DR10, SD7).

## rule:sessions.waiting

Redeclared (A4b, S2, 2026-11-17). Drafted in `drafts/sessions.md`: a short session is waited for in the same turn, a stall or the ceiling gives no partial result, and a reviewer that nobody waits for is closed.

**Rows.** R787, R794 (sessions row SD7).
