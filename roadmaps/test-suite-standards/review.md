# Roadmap review

## Current result

Stable after the 2026-11-17 Item 3g correction (one full run per change);
see its review below.

## Review: Item 3g correction (2026-11-17)

- **Entry:** automatic from Authoring; coverage bounded (Item 3g, the
  sequence label and the status line); rigor Focused; context-integrated.
- **Checked:** the new form matches the approved recommendation (Execute
  drops the full check and runs targeted tests; Review gains no run;
  Complete's gates unchanged); it replaces the hook form recorded earlier
  the same day rather than sitting beside it; the "Why" matches the
  archived design of `project-declared-pre-integration-check` (Execute's
  run as early warning, two runs expected); Item 3a2's reuse at the check
  before integration still holds, so one full run per change is accurate;
  "Dependencies: None" and the sequence position hold; the dagster-etl
  note authorizes nothing there and matches that roadmap's boundary (Kit
  work arrives by upgrade); `area-based-test-selection` stays unused.
- **Findings:** none. Result: stable.

## Review: Item 3g form and Item 5a measurement (2026-11-17)

- **Entry:** automatic from Authoring; coverage bounded (two edits);
  rigor Verification; context-integrated.
- **Checked:** Item 3g's form matches the owner's wording (Kit lifecycle
  rule, project-defined test-selection hook, full-run fallback without a
  hook, final gates full everywhere); "Dependencies: None" and its
  sequence position still hold; the boundary still leaves
  `area-based-test-selection` unused. Item 5a's note keeps the item's
  status, states the data as report-only, and agrees with the closed
  lane follow-up and the open CPU-time decision.
- **Findings:** none. Result: stable.

## Review: Fable advisory update (2026-11-17)

- **Entry:** automatic from Authoring; coverage bounded (the A–E edits);
  rigor Focused; context-integrated.
- **Checked:** each edit matches the approved preview; Item 3g's boundary
  keeps final gates full and leaves the improvement packet unused; Item 3g
  sits outside the dependency arrows, matching "Dependencies: None"; Item
  5b's rejected options agree with the existing boundary (Kit defines the
  lane, not where it runs); the closed lane follow-up keeps the CPU-time
  decision open; the Deferred note on `area-based-test-selection` still
  holds (Item 3e re-measured; awaits 5a).
- **Findings:** none blocking. Result: stable.

## History and authority

- **Item 3g correction (owner, 2026-11-17):** during Change Initiate for
  Item 3g the owner asked whether it was better to keep the full run only
  at the end, in Change Review or Change Complete, and how the work
  relates to dagster-etl's roadmap. The agent recommended Complete (already
  the gate; Review is read-only), explained that Execute's run was an
  early warning, that dagster-etl receives the rule by Kit upgrade and
  cannot absorb the Kit work itself, and asked to correct Item 3g first.
  Owner: "Okay, approved." Publication after stable review with branch
  removal is part of that approval. Packet scan: unchanged; no packet
  used. Cleanup inventory: `change/account-for-mechanics-and-code`,
  `change/report-only-ci` and `change/design-planner-session-and-launches`
  kept; no release requested.

- **Item 3g form and 5a measurement (owner, 2026-11-17):** from the
  `report-only-ci` session (Pi `01a1e7a9`), the owner approved this
  handoff with "Yes approve this - go ahead": record in Item 3g that the
  fewer-full-runs rule ships as a Kit lifecycle rule with a
  project-defined test-selection hook, projects without a hook fall back
  to a full run, and final gates (practice archive, integration check)
  stay full everywhere; and note that Item 5a's hosted measurement
  (2-CPU runner, change lane 204.4 s of the 120 s budget, under the 240 s
  timeout) is report-only CI data that does not reopen lane-time
  reduction. Publication was not requested; the branch stays unpublished.
  Packet scan: unchanged from the Fable update; no packet used. Cleanup
  inventory: `change/account-for-mechanics-and-code` and
  `change/report-only-ci` (active, unmerged) and
  `change/design-planner-session-and-launches` (no release) kept; no
  release requested.

- **Fable advisory update (owner, 2026-11-17):** after a read-only Fable 5.2
  (low) work session on "What is my best way to alleviate my testing woes"
  (Paseo `30a9d8e8`), the owner asked: "Can we capture some of the other
  Fables recommendations in the roadmap?" and gave "Approved." to the
  presented parts A–E: A close the lane follow-up at 120 s; B Item 3g (fix
  rounds run touched files, final gates full); C record dagster-etl's
  `kit-upgrade-and-host-lock` as the remaining wait source; D narrow 5b to a
  second off-host result with local checks deciding, and record rejected
  local CI options; E CPU-priority future idea. Publication was not
  approved; the branch stays unpublished. Packet scan: active packet
  `area-based-test-selection` is related; Item 3g covers fix rounds only and
  leaves it active and unchanged. No other active packet concerns testing
  or CI. Cleanup inventory: `change/design-planner-session-and-launches`
  kept (Paseo-held worktree); no release requested.

- **Item 3f (owner, 2026-11-16):** after session evidence showed 670 s and
  748 s lock waits behind dagster completion checks and a hand-wrapped
  single-file `flock` run, the owner approved fix 1 (only heavy runs take
  the lock) as one shared contract, chose "A" (roadmap item before change
  `host-test-lock-contract`), then gave "approve." to the presented Item 3f
  (heavy runs only, per-group holds, one blocking wait rule, helper not Kit
  payload), publication after stable review with branch removal, and release
  of `change/fix-work-return-to-change-executor`, `change/host-test-lock`,
  `change/kit-test-contract` and `change/runner-file-timeout`. Packet scan:
  no active improvement packet concerns the host lock; none used.

- **Future ideas (owner, 2026-11-16):** after Change Complete of
  `host-test-lock` (archived `2026-11-16-host-test-lock`, main
  `46212c59d`): "ok accept the current lock. and save these as future
  improvement ideas in the roadmap." The owner then gave "approve." to the
  presented section (six unscheduled ideas plus the open lane follow-up),
  publication after stable review with branch removal, and release of
  `change/design-routing-follow-ups-and-focus` and
  `change/fix-cancellation-test-race-and-failure-logging`.

- **Direction (owner, 2026-11-12, DIRECT):** "disable all the tests longer
  than 10s in main branch via DIRECT action. Make sure this is easily
  reversible. Take a look at the roadmap in dagster-etl regarding tests.
  Mirror that here please."
- **Launch (owner, 2026-11-15):** approval "2" — the OSGK roadmap update from
  `~/Dev/reports/2026-11-15-test-suite-review/report.md` revision 2 (owner
  decisions §8; OSGK plan §5 and §7; Fable 5.2 review in `review.md`).
  Companion: dagster-etl `test-suite-standards` at `167720e6e`.
- **Strategy approval (owner, 2026-11-15):** "Approve" of the presented
  sequence (Items 0–4, deferred list, boundaries) plus the small-project
  addition to Item 4. The owner asked whether small projects without a
  release process are exempt; answer adopted: no slow lane without large
  tests, no release rule without releases, size limits, lane timeout and
  disposal apply to all. No publication choice was given, so the branch stays
  local and unpublished.

- **Correction (owner, 2026-11-15):** asked to start Item 0, the owner
  replied "I refuse to reenable tests until they are fixed. So no", then
  "Approve" of the correction: remove Item 0's slow lane, fold one
  quiet-host measurement into Item 1, drop the manual pre-release run, make
  Item 4 depend on Item 3. Accepted risk: no check covers archiving,
  integration, the updater or session handoff until Item 3. Change
  `restore-test-protection` was never created.

- **Correction after Item 2 (owner, 2026-11-15):** `audit-tests` is Done
  (archived `2026-11-15-audit-tests`, integrated at `f34494ecf`). The owner
  chose option (a) in its plan preview ("Ok approve") and then "Approve"
  for the roadmap correction: Item 2's outcome now matches its delivery; the
  one Git template per session moves to Item 3; in-process helper calls are no
  longer a goal and happen only as a local fix; the 9 paused files get no
  Item 2 audit row. Publication to `origin/main` and release of
  `change/audit-tests` were approved if the review is stable.

- **Correction splitting Item 3 (owner, 2026-11-16):** asked to start Item 3,
  the owner chose option "A" (no large tests in OSGK), asked for an
  independent Fable 5.2 medium review of the split (work session
  `6e7f0327-d7bc-4fac-adbd-8931b54ad48b`), then replied "Approve" to the
  revised split (3a archive and integration with the shared Git template; 3b
  updater, preflight, session handoff; 3c Pi extension, action runtime and
  pause removal) and to this correction, in planner session
  `d98a183a-2136-4d86-98dc-4c1d48536170`. Accepted: OSGK never exercises its
  own slow-lane record or large-test disposal. No publication or cleanup
  release was given with it.

- **Strategy-review correction (owner, 2026-11-16):** after learning a change
  runs the full suite about four times, the owner asked for "an overall
  strategy review of this roadmap and the plan for 3a ... against the goal of
  a usable, effective development workflow with proportional and effective
  tests". Fable 5.2 medium reviewed it read-only (work session
  `4dd1b55d-1f1e-43b5-9694-273d1dcd5ef8`). The owner replied "Approve all" to
  four decisions: (1) this correction, with new Item 3a2 "run each tree once";
  (2) about 5 minutes of full test runs per change and a 120 s lane after 3c;
  (3) reuse on by default with a per-project opt-out; (4) update the 3a plan
  to match before any build. Publication and branch release follow the
  earlier pattern only if separately approved.

- **Host-lock and CI correction (owner, 2026-11-16):** after two
  integration checks failed under load from other checkouts, the owner
  directed "ok lets work on the smallest solution to solve immediate
  conflicts bewteen tests across checkouts. then long term strategy has to
  be CI." (source planner session `76df9b37-3507-4a51-8052-3f2d4d61e2a7`).
  Options presented: an in-runner queue, then a single Node lock, then
  plain `flock`. The owner raised complexity, tech debt and hosts without
  `flock`, and replied "approve" to `flock` with a waiting message and a
  no-`flock` fallback (Item 3e), CI as Item 5, and the host lock removed
  from Deferred. No publication or cleanup release was given.

- **Fable review correction (owner, 2026-11-16):** the owner asked to route
  the roadmap to Fable 5.2 medium to check the sequence and what it teaches
  dagster-etl and the Kit standard (read-only work session
  `c41c278d-834d-4ff8-a279-e3b2ed62e1e2`, reviewing `72220327d`). The planner
  verified B1 (integration check calls `runTests` directly) and S6, and
  recommended adopting B1, B2, S1, S2, S3, S4 with C1 and C2, S6 and C3, and
  taking S5 to a dagster-etl roadmap session. The owner replied "approve",
  covering adoption (including replacing "released once" with Items 4a and
  4b), publication to `origin/main` with branch removal once stable, and a
  dagster-etl roadmap session for S5.

## Improvement scan

- `features/area-based-test-selection`: relevant; referenced in Deferred, not
  used. Stays active, unchanged.
- All other active packets (`bugs/*`, other `features/*`): unrelated.
- No packet effects.

## Cleanup inventory (2026-11-16)

No releasable candidates. Kept as Paseo-held worktrees:
`change/design-routing-follow-ups-and-focus` and
`change/fix-cancellation-test-race-and-failure-logging`.

## Cleanup inventory (2026-11-15)

No merged candidates. Kept: `change/design-routing-follow-ups-and-focus`
(tip not in `main`), `roadmap/action-framework-conversion` (Paseo-held).

## Review 2026-11-15 (checkpoint `78794ad29`)

- **Preflight:** automatic entry from Authoring; coverage effectively new;
  Focused rigor; context-integrated.
- **Stage 1:** checked the items, order, dependencies and boundaries against
  the approved strategy and report §5, §7 and §8; checked the links
  (`docs/testing.md#paused-heavy-tests`, the improvement packet,
  `scripts/paused-tests.mjs`). Each item has an outcome, dependencies and a
  next usable state. Both rejected simpler sequences are recorded.
- **Stage 2:** no findings need a correction. Stable.

## Review 2026-11-15 (correction, checkpoint `f6226a262`)

- **Preflight:** automatic entry; bounded coverage (Item 0 removal and its
  effects); Verification rigor; context-integrated.
- **Stage 1:** no remaining reference to Item 0 or a manual run of paused
  files outside the recorded decision; Item 1 holds the quiet-host
  measurement; Item 4 depends on Item 3; the graph matches the items; the
  accepted risk is stated.
- **Stage 2:** no findings. Stable.

## Review 2026-11-15 (Item 2 correction, checkpoint `639773427`)

- **Preflight:** automatic entry from Authoring; bounded coverage (Item 2 and Item 3 outcomes, header line, this record); Verification rigor; context-integrated.
- **Stage 1:** checked the edited text against the confirmed strategy, the archived change's proposal and the owner's option (a). Item 2 states what was delivered. The Git template appears once, in Item 3. In-process calls appear only as a local fix. The sequence, dependencies and next usable states are unchanged. All links in both files resolve. `git diff --check` is clean.
- **Stage 2:** no finding needs a correction. Stable.
- **Improvement scan:** unchanged; no packet effects.

## Review 2026-11-16 (Item 3 split, checkpoint `7f251dd46`)

- **Preflight:** automatic entry from Authoring; bounded coverage (outcome
  paragraph, Terms, sequence and diagram, Item 3 parts, Item 4 dependency,
  boundaries, this record); Verification rigor; context-integrated.
- **Stage 1:** checked every point of the approved brief. The outcome,
  Terms and Item 3 no longer place OSGK tests in a slow lane; the remaining
  "slow lane" uses are the Kit-standard term, Item 4 and the recorded
  decisions. 3a, 3b and 3c each have an outcome, dependencies and a next
  usable state; the shared rules list covers claims by reading, deleted-claim
  tables, return with a size, no new `TEST_LIMITS` entry, the 300 s share,
  module load time, defects and `docs/testing.md`. The AE-7 move, the
  template's per-run or per-file decision and the `repository-test-limits`
  spec change are in their parts. The diagram matches the items; Item 4's
  content is unchanged and depends on 3c; the pause boundary applies part by
  part. Links resolve; `git diff --check` is clean.
- **Stage 2:** no finding needs a correction. Stable.
- **Improvement scan:** unchanged; no packet effects.

## Review 2026-11-16 (strategy-review correction, checkpoint `d22e704e9`)

- **Preflight:** automatic entry from Authoring; bounded coverage (outcome,
  sequence and diagram, rejected alternatives, Item 3 rules, 3a outcome, new
  3a2, 3b dependency, 3c lane limits, Deferred, Boundaries, this record);
  Focused rigor; context-integrated.
- **Stage 1:** each of the four owner decisions appears once and matches the
  review's recommendation: per-change budget in the outcome; 3a2 between 3a
  and 3b with the narrow reuse conditions, opt-out and record wording; time
  shares in both units; 120 s lane and fast-tier limit in 3c; tree-keyed reuse
  removed from Deferred; area-based selection after 3c. 3b now depends on
  3a2; the diagram matches. End-to-end cost question: a change without fix
  rounds runs two full runs after 3a2; with the 3c lane at 120 s that is at
  most 4 minutes, inside the 5-minute outcome. The 300 s figure remains only
  as today's Item 2 rule, which 3c lowers. Links resolve; `git diff --check`
  is clean.
- **Stage 2:** no finding needs a correction. Stable.
- **Improvement scan:** unchanged; `area-based-test-selection` stays active;
  no packet effects.

## Review 2026-11-16 host lock and CI (checkpoint `f58532efa`)

- **Preflight:** automatic entry from Authoring; bounded coverage (Items 3e
  and 5, Deferred, sequence diagram, rationale); Verification rigor;
  context-integrated.
- **Improvement scan:** no active packet covers a host lock or CI;
  `features/area-based-test-selection` unchanged. No packet effects.
- **Findings:** one wording defect: Item 3e sits under Item 3, whose
  "Every part" paused-test rules do not apply to it. Corrected with one
  sentence in Item 3e's status; meaning unchanged.
- **Checks:** objective, dependencies (3e none beyond done 3c; 5 after 3e,
  independent of 4), boundaries, Item 4's boundary unchanged, links and
  diagram consistent with the approved correction.
- **Result:** stable. Not published; no publication or cleanup release was
  given.

## Review 2026-11-16 Fable review correction

- **Preflight:** automatic entry from Authoring; bounded coverage (Items 3a
  status, 3e, 4a, 4b, 5a, 5b, sequence, Deferred); Verification rigor;
  context-integrated. Stage 1 input: Fable findings from session `c41c278d`.
- **Dispositions:** B1, B2, S1, S2, S3, S4, S6, C1, C2, C3 adopted as
  recommended. S5 routed to dagster-etl's own roadmap; nothing written there
  from this session.
- **Checks:** every Item 4 and Item 5 reference names the right part;
  diagram matches dependencies (3e, 4a, 5a after done 3c; 4b after 4a and
  dagster-etl's audit; 5b after 5a and 3e); Item 4's boundary unchanged; no
  packet effects.
- **Result:** stable.

## Review 2026-11-16 host lock future ideas (checkpoint `e2eca4278`)

- **Preflight:** automatic entry from Authoring; bounded coverage (new
  "Host lock: future ideas" section, Deferred pointer, history entry);
  Verification rigor; context-integrated.
- **Improvement scan:** no active packet covers the host lock;
  `features/area-based-test-selection` unchanged. No packet effects.
- **Checks:** the six ideas, their concerns and the open lane follow-up
  match the approved preview; no item, sequence, dependency or boundary
  changed; the in-page anchor resolves; `git diff --check` is clean.
- **Stage 2:** no finding. Stable.

## Item 3f review (2026-11-16)

- **Entry:** automatic from Authoring commit `a363b3de2`; coverage bounded
  (Item 3f, its diagram edges, the Item 3e note, the status line); Focused
  rigor; context-integrated.
- **Checked:** consistency with Item 3e's rejected options (no queue, no
  status command, no new install: 3f adds none), Item 4a's boundary (helper
  not Kit payload: kept), Item 4b (timeout ceiling untouched), the owner's
  no-expiry decision and "one run per host" (kept: per-group holds never let
  two runs overlap), and dependency order (3e, 4a done).
- **Finding 1 (accepted, corrected):** per-group holds let a check wait
  again between groups; the item did not say those waits stay outside time
  limits. Corrected by naming Item 3e's wait-not-counted rule under
  "Unchanged", including waits between groups. Recheck: no other text
  affected.
- **Noted, no correction:** a check's wall-clock grows when others run
  between its groups; that is the intended trade and its command timeout is
  for the change's plan to address.
- **Result:** stable.
