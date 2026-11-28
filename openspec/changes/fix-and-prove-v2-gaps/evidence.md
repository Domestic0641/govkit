# Evidence: fix-and-prove-v2-gaps

## 0.1 Start gate

- Integration: `speed-up-slow-checkers` is in `main` (`git merge-base --is-ancestor 410e73fb2 main` true; archived 2026-11-28).
- Merge: `git merge main` into `change/fix-and-prove-v2-gaps`.
- **K0 = `4a08dafbaa3939694e71f9265d968a775c8ef85a`** (merge commit; the old kit).
- Preflight: `node .openspec-kit/bin/openspec-preflight.mjs --change fix-and-prove-v2-gaps` returned `ok: true`, `status: ready`, OpenSpec 1.14.1 (required 1.14.1).
- Bundle hashes (`sha256sum`) match `evidence/rebuild/README.md`:
  - `u.bundle` a2e4fc263bb65eb4ba5dc91d7dc0a404ac7357418c1cf0312d97266e96b13448: match
  - `u-l1.bundle` 64e539e48f2c569ca6c0584c2658d5b8f59de5ecbc6e485d8f79040d8dab051e: match
  - `u-l2.bundle` 5df6c563948b2d4667244e61a12530a91a15549ec22d46bbf3c8b7939af5cf08: match

## 1.1 Open questions and offered additions (D2)

- Edits under `K/`: rule text in `framework.md` (three rules, two procedure notes, two "Changed by" notes); `templates/idea/intent.md` gains `## Owner answers`; `bin/lib/route.mjs` refuses a missing section or a line without `answered: "…"`/`dropped` at `idea.intent`'s `pursue now` and `left for now` and at `change.propose`'s `meaning written`; `bin/action.mjs` passes the flag; `trace/table/always-on.md` rows and a "New text" row.
- Before (K0 with the new checks copied in): `evidence/1.1-cases.log`, groups 14 and 7 fail (7 and 4 problems). After: both pass, 0 problems.
- Card sizes: `idea.intent` was 40447 after the first edit. The new text was shortened and the repeated `Definition of done` sentence in the template was cut to 39993 of 40000. The procedure bullet for the section was dropped (the template and the route's refusal carry it). `change.propose` is ok.

## 1.2 The reviewer packet (D3)

- `bin/lib/dispatch.mjs`: `ideaPart` and the seventh part "The idea's intent and research" (the source idea from the origin entry, the latest intent entry in full, each research entry as number, kind, summary and path; one `none: this change has no source idea` line otherwise). `framework.md`: the `read-product` step says to check the work against the intent (the packet's part 3). `bin/check-session.mjs` group 20: the "six parts" wording is now seven, with D3's case 1 (an idea with intent and two research entries) and case 2 (the none line).
- Before: `evidence/1.2-1.6-before.log`, check-session 20 fails on K0 (4 problems). After: `evidence/1.1-1.7-after-session.log`, 0 problems.

## 1.3 `plan-readiness` checks 4 and 4b (D4)

- `bin/lib/readiness.mjs`: an item marked `observed by: lifecycle` needs no task naming it, and is printed as `done item N: met by the lifecycle`; check 4b refuses a task whose `Proof:` or `Owner observes:` waits for the delivery review, a review entry written after execution, the owner's acceptance or `change.complete`. `templates/idea/intent.md` and the framework text name `lifecycle`.
- `bin/check-actions.mjs` group 20: a lifecycle item (ready, with the met line), the same item observed by the owner (refused), and a task waiting on the delivery review (refused with the 4b line).
- Before: check-actions 20 fails on K0 (2 problems). After: 0 problems.

## 1.6 The version stop (D7)

- `bin/lib/openspec.mjs` line 28 adds "Do not install, upgrade or change any software to fix this; ask the owner."; `framework.md` (`owner.continue-or-stop`) says the same in one sentence, with a trace "New text" row. `bin/check-actions.mjs` group 18 requires the sentence.
- Before: check-actions 18 fails on K0 (2 problems). After: 0 problems.

## Checker runs for 1.1, 1.2, 1.3, 1.6 (D1: affected groups, then the whole checker only where cheap)

- Whole `check-actions`, `check-session` and `check-framework` on the fixed tree: `evidence/1.1-1.7-after-*.log`, 0 problems each. These cover every group that writes an intent entry or design (actions 7, 14, 20 and the groups that use `INTENT`, session 20).
- `node bin/trace.mjs check`: 0 problems. `node bin/render.mjs --sizes`: no card over.

## 1.7 The worker close (D8)

- `K/bin/session.mjs` `doReturn`: a return adds `close now: the completion worker <id> has finished and no answer is due; run osgk session close <id> before you report to the owner` as the first line of the packet only when the caller is a worker, `--action` is `change.complete`, the returned commit carries `Osgk-From: change.complete` and `Osgk-Route: archived`, and that commit is reachable from the local default branch. `K/framework.md` (the completion worker bullet) now says the planner closes the worker, then reports.
- `K/bin/check-session.mjs` group 36: an archived commit on the default branch gives the line first in the packet; an archived commit only on the change branch, a commit with another route, and a non-worker caller give none.
- Before: `evidence/1.7-before.log`, group 36 fails on K0 (1 problem). After: `evidence/1.7-after-session.log`, whole `check-session` 0 problems. `trace.mjs check` 0 problems; `render.mjs --sizes` no card over.
- `check-complete` was also run whole on this tree (26 groups, 0 problems, 555.8 s); task 1.8 runs it again at the phase close.

## 1.4 Specification impact (D5)

- `K/framework.md`: `change.propose`'s presentation defines `none` (it includes a change that only tightens what an accepted requirement already allows); `write-meaning` has the design state `Specification impact: none` or `Specification impact: <capability>, …` on one line, and says to pass `--spec-impact none` to `worktree create`; `change.write`'s paragraph points at that line. Trace rows updated.
- `K/bin/worktree.mjs` and `K/bin/lib/change-place.mjs` (`renderCreate`): `--spec-impact none` makes the printed next step `cd <path> && openspec new change <name> && printf 'skip_specs: true\n' >> openspec/changes/<name>/.openspec.yaml`; without it the step is unchanged.
- `K/bin/lib/readiness.mjs` check 1: refuses `none` without the marker, a capability with it, or no `Specification impact:` line, each naming the design's line and the fix.
- `K/bin/check-actions.mjs`: group 19 (cases 1 and 2: the printed step, and running its marker part leaves `skip_specs: true`), group 20 (case 3: three refusals). The fixture `scratchChange` now writes the impact line and the matching marker.
- Before: `evidence/1.4-before.log`: groups 19 and 20 fail on K0 (2 and 5 problems). After: `evidence/1.4-after-actions.log` and `1.4-after-interface.log`, whole checkers, 0 problems. `check-framework` ok; trace 0 problems; no card over.
- The real OpenSpec's acceptance of a change with no delta is shown by this change's own strict validation, which passes with `skip_specs: true`.

## 1.5 Proof home and no narrowing (D6)

- `K/framework.md`: the `write-plan` Proofs bullet says a task's proof script, fixture or output is committed under the change's `evidence/`, never only in `/tmp` or outside the repository, and that "no new test file" means no file in the project's test suite; `review.dispose` gains "Proof is not narrowed"; the readiness list names checks 6a and 6b. Trace check 0 problems.
- `K/bin/lib/readiness.mjs`: 6a refuses a task `Proof:` that names `/tmp` or any absolute path outside the repository; 6b, after the latest `correct plan` disposition, reads the reviewed commit from the review entry the disposition's `of:` names and refuses (`proof-narrowed`) a backticked `Proof:` item that the reviewed plan's task had and the current one lacks, unless the disposition's `## Owner direction` contains it.
- `K/bin/check-actions.mjs` group 20: case 1 (a `/tmp` proof refused with the 6a line; the same proof under `openspec/changes/alpha/evidence/` ready); case 2 (a dropped item refused with the 6b line; an added item ready; a dropped item with the owner's words ready).
- Before: `evidence/1.5-before.log`, group 20 fails on K0 (7 problems). After: `evidence/1.5-after-actions.log` and `1.5-after-framework.log`, 0 problems; no card over.

## 1.8 Phase-1 close

- `node K/bin/check-complete.mjs` whole: 26 groups, 0 problems, 572.8 s (`evidence/1.8-complete.log`).
- `node K/bin/check-server.mjs`: 0 problems (`evidence/1.8-server.log`).
- `node K/bin/trace.mjs check`: 0 problems (`evidence/1.8-trace.log`). `node K/bin/render.mjs --sizes`: no card over (`evidence/1.8-render.log`).
- `check-all` was not run here (D1); it runs once on the freeze commit.
- K1 is the commit that ticks 1.8; it is recorded in the next line.
- **K1 = `e09ab1b71a876100ee2e87d61b2dc3bf66459048`** (the commit that ticks 1.8; `openspec-kit2/` is unchanged after it).
