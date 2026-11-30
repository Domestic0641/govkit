# Action framework runtime: roadmap review

## Current baseline

The roadmap was confirmed, reviewed and published on 2026-10-28. Closed
episodes are in the [review history](review-history/README.md).

## C7b re-cut as one clean break; H and V added; two roadmaps cut (2026-11-30)

- **Source:** the planner session of change `governed-cutover`, at
  Change Initiate, later the same day as the split below. The owner
  rejected two kits side by side ("Isn't it better to just have a clean
  break?"; "We can just revert to V1 if V2 doesn't work"), asked that the
  roadmaps become one idea each with one objective and one sequence, cut
  roadmaps and packets, and approved this revision ("Appprve").
- **Base:** `main` at `02590f829`, published.
- **Changes in `roadmap.md`:**
  - C7b and C7c become one item, C7b, "one clean break": v1 removed and
    v2 renamed to `.openspec-kit/` in one change, the way back being a
    revert of its merge. The real change, the quality read and the go
    move to just after the merge. The Git-limit raise and the
    spec-impact allowance are dropped. The kit-governs-itself rule, the
    strategy conversion with the owner's approval, and this change's own
    governance from the main checkout are stated.
  - New items H (move projects that use v1 onto v2) and V (the first v2
    release), after O2 and before O3.
  - The owner-configured models roadmap and the test-suite standards
    roadmap are cut (O3 replaces the first); their closure happens in
    C7b. The dropped list after the cutover line, O3's overlap, the
    cutover conditions, the sequence prose and table, the model table,
    the dependencies of L, O1, O2 and O3, and Completion follow.
- **Unchanged:** the cutover decision's outcome and boundaries, the
  order L, O1, O2, O3, and the planner-count fix. The source-direction
  history still names the cut roadmap; it is history.
- **Improvement scan:** the packets kept by the owner (guard bulk
  rewrite commands, domain packs, context compaction) and the one folded
  into L (live-check design lessons) are named; the closures are C7b's
  work. No packet is written here.
- **Review:**
  - **Entry:** automatic.
  - **Coverage:** bounded.
  - **Rigor:** Focused, in the same context.
  - **Stage 1:**
    1. **Coverage.** Every line of the split C7b and C7c is in the new
       C7b, except the two dropped fixes and the switch, which a single
       change no longer needs. The move path for other projects is in H
       and the release in V. No finding.
    2. **Owner conditions.** The planner count stays in C7b; the real
       change and the quality read now come after the merge, as the
       owner directed. No finding.
    3. **Dependencies.** L, O1, O2 and O3 depend on C7b; H on C7b; V on
       H. No finding.
    4. **Cut roadmaps.** Their files stay until C7b closes them, so links
       to them still resolve. No finding.
  - **Stage 2:** Stable.
- **Validation:** local link check of the changed files, the roadmap
  organization test, and `git diff --check`.

This record grants no implementation, planning or other lifecycle authority.

## C7b split at the switch into C7b and C7c (2026-11-30)

- **Source:** the planner session of change `governed-cutover`, at
  Change Initiate. The owner chose option A ("A"), then asked for this
  revision in the same session: "Can you just do the roadmap provision
  right now and then get back to this chain?"
- **Why:** the confirmed cutover plan ran one real change on v2 from
  `main` inside one change governed by v1. That cannot work: every
  session here loads v1's rule block and Pi extension, which contradict
  v2's; v1 integrates a change only at its completion; and switching the
  change's own branch to v2 would switch its own sessions too.
- **Base:** `main` at `879aae884`, published.
- **Changes in `roadmap.md`:**
  - C7b becomes "prepare v2 and switch": the fixes carried from K3, the
    main-checkout guard and the self-hosting method, the move path for
    projects with v1 (with the session launcher), the switch of this
    repository's `AGENTS.md` block, Pi extension and `./osgk` to v2 with
    v1 left on disk, the conversion roadmap archived before the switch,
    the sessions and branches at the switch, and the review-helper
    caution. It is completed under v1.
  - A note between C7b and C7c: one real change on v2 from `main` (the
    packet `guard-bulk-rewrite-commands`), the packet's own work, not a
    roadmap item.
  - New C7c, "retire v1", on v2: the quality read as the idea's research,
    the owner's go or no-go at `change.propose`, then retirement, the
    spec rewrite, normative v2, the release payload, the trace page and
    the rest of the migration rule. A no-go retires nothing.
  - The cutover line's three conditions, the post-cutover paragraph, the
    sequence prose and table, the model table, the high-thinking note,
    L's status and the dependencies of L, O1, O2 and O3 now name C7b and
    C7c as above. Completion lists C7c; C7c starts through v2's workflow.
- **Unchanged:** the outcome as a whole (v2 replaces v1, with the three
  conditions), what each part must deliver, the boundaries, and the order
  after cutover. Nothing is added or removed beyond the split, except
  that the switch is now explicit. `evidence-review-2026-11-30.md` is a
  dated snapshot and still names C7b for items that now sit in C7b or
  C7c; it is not rewritten.
- **Improvement scan:** `guard-bulk-rewrite-commands` is named as the
  real change, which the owner chose on 2026-11-30;
  `persist-isolated-review-results` stays in C7b's outcome. No packet is
  written or dispositioned here. The other active packets are unrelated.
- **Review:**
  - **Entry:** automatic.
  - **Coverage:** bounded.
  - **Rigor:** Focused, in the same context.
  - **Stage 1:**
    1. **Coverage of the old outcome.** Each line of the old C7b outcome
       is in C7b or C7c: the K3 carries, the guard, the move path and the
       review-helper caution in C7b; retirement, specs, normative text,
       the trace and most of the migration rule in C7c. The conversion
       roadmap's archive moves to before the switch, because it needs
       v1's workflow. No finding.
    2. **Owner conditions.** The planner count is in C7b; the real change
       comes before C7c; the quality read and the go come before
       retirement. They match the cutover decision. No finding.
    3. **Dependencies.** L, O1, O2 and O3 now depend on C7c, so nothing
       after cutover starts before v1 retires. No finding.
    4. **Release.** The payload stays v1 until C7c, so no project gets v2
       through the updater before the go. No finding.
  - **Stage 2:** Stable.
- **Validation:** local link check of the changed files and
  `git diff --check`.

This record grants no implementation, planning or other lifecycle authority.

## Evidence review, item L and cutover corrections (2026-11-30)

- **Source:** the owner, after K3's Human Acceptance: an evidence review
  of the post-cutover enhancements, starting with live-test rules and
  tooling, with no automatic scoring or disqualification of evidence.
- **Owner confirmation:** the answers of 2026-11-30 recorded in
  `owner-direction.md` ("Cutover decision and live-test rules"),
  including "Yes to the other items and cleans up" and the rule that
  there is no simulated owner.
- **Evidence:** [evidence-review-2026-11-30.md](evidence-review-2026-11-30.md),
  from three cheaper readers and a Fable 5.2 audit (14 findings, all
  accepted).
- **Changes in `roadmap.md`:**
  - the cutover line records the owner's cutover decision and its three
    conditions in place of the withdrawn comparison, and the limits of
    K3's proof;
  - K3 gains an "As delivered" note;
  - a new item L, live-test rules and tooling, runs first after cutover;
  - O1 takes the former O4, the review collector fix, two session gaps
    and the `idea.intent` size limit; O2 takes K3's removed-task limit;
    "quality held" in O1 and O2 becomes a quality read under L;
  - O3 is parked until O1 and O2 report; O4 is removed;
  - C7b's status, dependencies and boundary name the cutover decision;
    C7b carries the three conditions, four K3 follow-ups and a caution
    on v1's review helper; a change to v2 after the decision is proven
    under the owner's reading rule and does not wait for L;
  - "promotion decision" as a future event, the sequence prose and
    table, Completion, and K1's merge order are corrected.
- **Simpler options compared:**
  - Fold L into O1: rejected. One change would build the test apparatus
    and be judged by it, as happened in K3.
  - Rules only, no tooling: rejected. Preflight refusals, run records and
    escalation of unscripted questions are code.
  - A keyword-matched stand-in with a judge-model fallback: rejected by
    the owner in favour of a behaviour script applied with judgment.
- **Not changed:** finished items, the actions, owner stops, O2's
  content apart from the two additions, and O3's content.
- **Review:** automatic entry from this Authoring; coverage `bounded`
  (the cutover line, L, O1, O2, O3, the sequence prose and table, K1's
  dependency line, K3's note, C7b, Completion, and the two supporting
  files); Focused rigor; context-integrated. The Fable audit had already
  challenged the strategy.
  - **Checked:**
    - each owner answer appears in the roadmap where it applies, and
      nothing beyond them was added;
    - no item before cutover depends on L, and C7b's boundary uses the
      owner's 2026-11-29 rule directly;
    - O4 appears only as history; the sequence table runs 1 to 13 with
      no gap; Completion names L and O1 to O3;
    - every relative link in the three files resolves, and
      `git diff --check` is clean;
    - the support file holds no raw run data.
  - **Findings:** two during Authoring, both fixed: the sequence table
    first said `speed-up-slow-checkers` was not integrated (it is in
    `main`), and the packet link used `defects/` instead of `bugs/`.
  - **Limit:** the owner's direction names "the executor"; the roadmap
    reads it as the session that runs the test, which the owner can
    correct.
  - **Result:** stable.

## K3 and K4 merged, with focused live tests (2026-11-27)

- **Source:** the owner, before publication of the entry below: merge K3
  and K4 into one change, and test each behavioural fix live before the
  full runs.
- **Owner confirmation:** "Approve this …" for the four-phase change
  recorded in `owner-direction.md` ("K3 and K4 merged").
- **Changes in `roadmap.md`:** K3 renamed "Fix v2's gaps and prove them"
  and given K4's content as phase 4, with the focused-test table, the
  freeze and the failure route; K4 removed; references to K4 in the
  cutover line, O1, O2, O4, C7b, the sequence prose and table and
  "Completion" now name K3; the table's later steps renumbered.
- **Simpler options compared:**
  - Keep two items: not chosen. One change gives one plan review and no
    hand-off between them; the freeze in phase 3 keeps the comparison on
    a fixed kit.
  - Skip the focused tests: rejected. A fix that does not work would
    then show only in the scored runs, at their cost.
  - One focused run per fix: rejected. The small model's failures were
    inconsistent, so one pass can be luck.
- **Not changed:** the seven fixes, the comparison design and decision
  rule, the post-cutover items' content, C7b's added outcomes, and every
  finished item.
- **Review:** automatic entry from this Authoring; coverage `bounded`
  (K3, the renamed references, the sequence table and prose, and the
  owner-direction section); Focused rigor; context-integrated.
  - **Checked:**
    - the four phases, the six focused tests, the two fixes proven by
      no-model cases alone, the freeze, the failure route and the
      approval boundary for live sessions are all in K3;
    - no `K4` remains in `roadmap.md`; the earlier review entry and
      owner-direction section keep it as history;
    - the nested lists under phase 4 render as one list, and the
      decision rule sits inside it;
    - the sequence table runs 1 to 13 with no gap, and every relative
      link resolves.
  - **Findings:** none after the Authoring fixes to list nesting and to
    phase 3, which now says the driver is repaired before the freeze.
  - **Result:** stable.

## K3, K4 and O4 added after "do not promote" (2026-11-27)

- **Source:** the owner, in a session handed off for Roadmap Develop after
  K2's acceptance: a deeper analysis of v1 against v2 across every
  comparable run, with an independent opinion; the next steps toward
  cutover; which K2 leftovers can come later; and whether the gaps are
  deal-breakers.
- **Evidence (read-only, `main` at `7e4ecedcb`):**
  - the four same-task runs (`u-v1`, `u`, `u-l1`, `u-l2`) from the run
    records in the owner's cache, and the 2b.7, 2b.9 and 3.8 transcripts;
  - a blind packet of the four outputs under new labels, with the mapping
    sealed apart, reviewed independently by Fable 5.2 medium (local,
    through the session helper) and by an external reviewer (an External
    Governed Work Packet against `7e4ecedcb`). One owner email address
    was removed from a transcript before the packet left the host;
  - both reviewers ranked v1 first, then `u`, `u-l2` and `u-l1`, and
    grouped the three v2 runs together before seeing the mapping;
  - checked on the host: `buildPacket` (`openspec-kit2/bin/lib/dispatch.mjs`)
    carries no intent or research; `skip_specs` appears only at
    `change.write` (`framework.md` line 697); done items marked
    nice-to-have (line 265), "No redundant approvals" (line 3229) and
    "Never take meaning from silence, interest or general feedback"
    (line 2363) exist; the wording "an unclear answer is asked again",
    quoted in a transcript, was not found in the kit; only v1's first message named the change
    (`messages.jsonl` line 1 of each run); the brief forbids adding a
    test file, not editing one; the `u-l2` session figures in O1's
    evidence match its `measure.json`; `osgk.mjs` resolves the kit next
    to itself. The external reviewer's locator for the version-mismatch
    text in `openspec.mjs` was not confirmed.
- **Where the reviewers differed, and what was taken:**
  - the change name: Fable's reading (a test-apparatus artefact) over
    the external one (a kit structure gap);
  - the cause of the scope additions: Fable's (kit rules first), which
    the host check supports;
  - run design: Fable's three runs a cell over two;
  - the worker close: the external reviewer's "before cutover", because
    K4 scores that row;
  - the item structure: the external reviewer's.
- **Post-cutover advice (an external review, supplied by the owner):**
  taken: a review-mechanics helper (O1); rules sent only when needed,
  with authority rules kept printed (O2); old records readable (O2); the
  self-governing guard (C7b). Not taken: the savings projections as
  targets (no run behind them); "no profile-scoped rule loading" (no
  item proposes it); a thin worker card (O2 already has it); moving
  one-command completion before cutover (K4 would measure a new flow).
- **Owner confirmation:** "Confirm." for the sequence recorded in
  `owner-direction.md` ("After 'do not promote'").
- **Changes in `roadmap.md`:** K2's status and promotion decision; new
  K3 and K4 before C7b; C7b's status, outcome (self-governing guard,
  workspace-title listing), dependencies and boundary; the cutover line's
  comparison bullet and post-cutover paragraph; O1's outcome, evidence
  and proof; O2's outcome and proof; new O4; a note on the projection
  under "Not yet assigned after cutover"; the sequence prose and table;
  "Completion".
- **Changes in `owner-direction.md`:** a dated section.
- **Simpler sequences compared:**
  - Cut over now and fix after: rejected. The gaps bear on correctness
    and authority, where the promotion rule allows no premium.
  - Re-run the comparison without fixing first: rejected. It spends runs
    re-finding known gaps.
  - One item for fixes and comparison: rejected. The comparison must
    start on a frozen kit, and a fix found during it restarts it.
  - Sixteen runs at once: not chosen. Six runs first tell whether the
    fixes worked before a second task is built.
- **Improvement scan:** the active packets were compared at `7e4ecedcb`.
  `features/live-check-design-lessons`, `features/area-based-test-selection`,
  `features/title-close-and-resume-job-workers` and
  `bugs/persist-isolated-review-results` touch nearby ground; none is
  used or changed, and K4's apparatus work may read the first.
- **Cleanup inventory:** `bound-checker-run-time`, `carry-v1-changes`,
  `cutover-proof`, `non-github-local-integration`, `pass-offs-proven-live`
  and `report-only-ci` (the last two with local and remote tips that
  differ) were listed for release; the owner has not released them, so
  they are kept. `speed-up-slow-checkers` is active.
- **Not changed:** the promotion rule; C7a; K2's outcome and boundaries;
  O3; the model table; every finished item.
- **Review:** automatic entry from this Authoring (`bec48ceac`);
  coverage `bounded` (K2's status, K3, K4, C7b's edits, the cutover
  line, O1, O2, O4, the "Not yet assigned" note, the sequence prose and
  table, "Completion", and the owner-direction section); Focused rigor;
  context-integrated.
  - **Checked:**
    - each confirmed point is carried: the test-speed change first; K3's
      seven fixes, including the worker close; K4's apparatus, first
      round, conditional second round, two-stage scoring, live proofs,
      D10 fallback and decision rule; C7b's guard and workspace listing;
      O1's review helper; O2's rule delivery with authority rules kept
      printed and readable old records; the repeated comparison after O1
      and O2; O4; the projection recorded as unsupported;
    - dependencies run K2, then `speed-up-slow-checkers`, K3, K4, C7b, O1
      to O4, and the sequence table matches;
    - no text still places the promotion decision at K2's end except
      C7a's and K2's historical text, which K2's status now resolves;
    - every relative link resolves; `roadmap.md` is about 158 KB.
  - **Findings, corrected in `fcd27c2a5`:**
    1. O1's evidence stated the external review's count of 36 review
       calls as a host fact; it now names its source;
    2. the note on item letters made O4's date part of the reason for
       the letter choice; it is now a separate sentence;
    3. the cutover line's list did not name K3's fixes; it now does.
  - **Result:** stable after one correction batch.

## O1 extended: the local checkout follows what is published (2026-11-26)

- **Source:** the owner, after K2's publication: how can the local
  checkout always reflect what was integrated and published?
- **Evidence (read-only, `main` at `f42eb2dc4`):** after publishing,
  `advanceLocalDefault` (`.openspec-kit/lib/branch-cleanup.mjs`)
  fast-forwards the main checkout only when it is not the invoking
  checkout, has no uncommitted tracked changes, holds no commits the
  remote lacks, and the remote has not moved; v2's `branch-cleanup` has
  the same rule. K2's publication left the main checkout one merge
  behind ("default held by the invoking checkout"). Whether v1 fetches
  at session start was not checked.
- **Owner confirmation:** "Ok approve" for adding the fix to O1 rather
  than K2.
- **Changes in `roadmap.md`:** a bullet in O1's outcome, a sentence in
  O1's evidence and a no-model case in O1's proof.
- **Changes in `owner-direction.md`:** a dated section.
- **Simpler options compared:**
  - Add it to K2: rejected. It is not a gap against v1, so it does not
    bear on promotion, and K2 carries no new design.
  - A v1 fix now: not chosen. "Track v1 until cutover" would then need
    v2 to carry it before promotion, for a cost the owner can avoid
    today by fast-forwarding by hand.
  - Agent practice only: kept as the interim; it does not cover
    integrations done elsewhere.
- **Not changed:** O1's boundaries, dependencies and order; K2; C7a;
  C7b; every other item.
- **Improvement scan:** the nine active packets were compared at
  `f42eb2dc4`; none overlaps, and none is used or changed.
- **Review:** automatic entry from this Authoring (`eca290158`); coverage
  `bounded` (O1's new outcome bullet, evidence sentence and proof case,
  and the owner-direction section); Focused rigor; context-integrated.
  - **Checked:** the bullet sits in O1's outcome list and keeps O1's
    boundaries (no action boundary or owner stop changes); the evidence
    matches K2's integrate result; the conditions match
    `advanceLocalDefault`'s retain reasons.
  - **Finding 1, corrected:** the proof covered the update after
    `integrate` but not the catch-up at session start; a case for it was
    added. This completes the approved outcome and changes no strategy.
  - **Recheck:** no new defect.
  - **Result:** stable.

## K2 added: integrating on a non-GitHub origin (2026-11-26)

- **Source:** C7a's planner (round 8 of `change/cutover-proof`, at
  `4035f994e`) recorded that the v2 run stopped at integration with
  `policy (stop)` on a local bare `origin`, and recommended recording the
  gap for a follow-up. A capture session investigated it and advised
  placing the fix through Roadmap Develop. The owner answered "Let's do
  roadmap develop now".
- **Evidence (read-only, `main` at `2f48d44`):**
  - v1's run stopped at the same point ("GitHub policy repository
    identity unavailable") and finished through Completion's local-only
    route on an owner-approved local merge, with no push;
  - v2's `integrationMode` (`openspec-kit2/bin/lib/integrate.mjs`)
    chooses publishing whenever a remote exists and the policy is not
    `manual`; `githubPolicy` (`publish.mjs`) then returns `unresolved`;
    no owner route selects local-only;
  - v2's publishing cases stub `gh` to report a GitHub repository, so
    the case was untested.
- **Owner confirmation:** "Approve" for: a new item K2 after C7a that
  restores the owner-approved local-only integration for a remote that is
  not a GitHub repository and re-runs the v2 side of C7a's comparison;
  the promotion decision at K2's end when C7a does not show the rule;
  C7b depending on K2.
- **Changes in `roadmap.md`:** item K2 (between C7a and C7b); a C7a note
  on where the promotion decision goes; C7b's status, dependencies and
  boundary wording; the sequence prose and table; "Completion"; the
  principle "Track v1 until cutover" and O1 now say "the promotion
  decision" rather than "C7a's promotion decision".
- **Changes in `owner-direction.md`:** a dated section.
- **Simpler sequences compared:**
  - Accept the gap at the promotion decision: rejected. The promotion
    rule allows a premium on cost only.
  - Fix it inside C7a: rejected. C7a's fixes may not add a route or
    owner stop, and its comparison was frozen.
  - Re-run both sides against a GitHub origin: rejected. It hides the
    gap and costs two runs.
  - Treat a non-GitHub remote as "no compatible remote" without asking:
    rejected. Under `balanced` it would skip publication with no owner
    decision.
- **Improvement scan:** all nine active packets were compared at
  `2f48d44`. None is used and none is changed. No packet was written for
  this gap; the evidence is held here and in K2.
- **Cleanup inventory:** `change/carry-v1-changes` (K1's branch, contained
  in `main`, not released), `change/cutover-proof` (active),
  `change/pass-offs-proven-live` and `change/report-only-ci` (local and
  remote tips differ) are kept. Nothing was released.
- **Not changed:** the promotion rule, C7a's plan, method and comparison,
  C7b's outcome, O1 to O3, the model table (K2's pair is named when it
  starts) and every finished item.
- **Review:** automatic entry from this Authoring (`ba3384013`); coverage
  `bounded` (K2, the C7a note, C7b's status, dependencies and boundary
  wording, the sequence prose and table, "Completion", the principle and
  O1 wording, and the owner-direction section); Focused rigor;
  context-integrated.
  - **Checked:**
    - each approved point is carried: K2's outcome, boundaries, proof
      and order; the promotion decision at K2's end (C7a note, table,
      C7b status); C7b depending on K2;
    - K2's facts match the v1 and v2 run records and the code at
      `2f48d44` (`integrationMode`, `githubPolicy`, the stubbed `gh` in
      `check-complete.mjs` section 19);
    - the C7a note matches C7a's design D18 ("not shown" when a run ends
      `stopped-by-kit`) and changes neither its plan nor its comparison;
    - no remaining text names "C7a's promotion decision" as the place of
      the decision; C7a's outcome keeps the decision as its end, and the
      note says where it goes when the rule is not shown;
    - `roadmap.md` is about 145 KB, under the 1 MiB limit, and the
      target catalog reads it.
  - **Findings:** none.
  - **Result:** stable.

## K1 added: carrying v1's changes since the conversion (2026-11-25)

- **Source:** the owner, in a session on `main` at `042cc01b2`: "One
  roadmap issue I didn't consider was to audit changes to osgk 1 since
  conversion wrapped and how to address those". The session found that
  the conversion's last drift sweep (A4b) stopped at `main@03d40b79`,
  that this roadmap had no rule or item for v1's later changes, and that
  19 commits had changed v1 since then.
- **Owner confirmation:** the session proposed three points: a new item
  before C7a, C7a depending on it, and a standing rule until cutover
  (each v1 change records whether v2 needs it, C7a sweeps once more
  before its comparison, and v1 takes only fixes after the promotion
  decision). The owner answered "Add it."
- **Authorized sequence:** C7a, with K1 alongside it and accepted before
  C7a freezes its comparison; the promotion decision; C7b; O1, O2, O3.
- **Fact found during Authoring:** `change/cutover-proof` (C7a) was in
  execution, with task groups 1 to 3 committed. The dependency therefore
  applies to C7a's comparison (task 7.4) rather than to the whole of
  C7a. This keeps the proposal's purpose, a comparison on the kit that
  would ship, and is disclosed in the return.
- **Changes in `roadmap.md`:**
  1. A principle, "Track v1 until cutover".
  2. A cutover-line entry for carried v1 changes.
  3. Item K1, placed before C7a.
  4. C7a's dependencies name K1's acceptance and the final sweep before
     the comparison is frozen.
  5. The sequence prose and table show K1 alongside C7a.
  6. "Completion" names K1.
- **Changes in `owner-direction.md`:** a dated section records the
  owner's question, the three points and the answer.
- **Simpler sequences compared:**
  - Put the audit inside C7a: rejected. C7a's fixes may change only
    commands, messages and card wording, and C7a's reviewed plan is
    already in execution.
  - Leave it to C7b's migration rule: rejected. C7a's comparison would
    then measure a v2 that lacks v1's newer behaviour.
  - Audit only, with no standing rule: rejected. v1 keeps changing until
    cutover, so the gap would reopen.
- **Improvement scan:** all nine active packets were read at
  `042cc01b2`. None is used and none is changed.
  `persist-isolated-review-results` and `area-based-test-selection`
  would fall under the standing rule if they were later fixed in v1.
- **Cleanup inventory:** `change/cutover-proof` (active, in execution),
  `change/pass-offs-proven-live` and `change/report-only-ci` (local and
  remote tips differ) are kept by the command. Nothing was released.
- **Not changed:** the promotion rule, C7a's fixes and comparison method,
  C7b, O1 to O3, the model table (K1's pair is named when it starts) and
  every finished item. C7a's change plan is not edited; its planner
  routes the K1 wait and the final sweep through a plan update.
- **Review:** automatic entry from this Authoring; coverage `bounded` (the
  new principle, the cutover-line entry, K1, C7a's dependencies, the
  sequence prose and table, "Completion" and the owner-direction
  section); Focused rigor; context-integrated.
  - **Checked:**
    - each of the three confirmed points is carried: K1 (point 1), C7a's
      dependency and K1's "Why here" (point 2), the principle (point 3);
    - the principle agrees with C7b's boundary that a change to v2 after
      the promotion decision returns to C7a's comparison;
    - K1's figures match `git log` and `git diff --stat` from
      `03d40b79` to `042cc01b2` over `.openspec-kit`, the `osgk-*`
      skills, `openspec/specs` and `AGENTS.md`;
    - every link resolves: `conversion-process.md#kit-drift` exists;
    - C7a's task 7.4 is the comparison freeze in
      `change/cutover-proof` at `2e7cc2517`;
    - `roadmap.md` is about 141 KB, under the 1 MiB limit, and the
      target catalog reads it.
  - **Finding 1, corrected:** the final sweep did not say where it
    starts, or who carries what it finds. It now starts from K1's base,
    and anything found is carried before the freeze through a bounded
    follow-up to K1. This completes point 3 and changes no strategy.
  - **Recheck:** no new defect.
  - **Result:** stable.

## C7 split into C7a and C7b (2026-11-25)

- **Source:** C7's Change Initiate session (`a5f5f621`, Opus medium).
  Change Boundaries' "One governed execution" test failed for C7: the
  owner's promotion decision is a real stop between proving v2 and
  replacing v1, and the spec rewrite (29 capabilities, about 31,000
  lines and 1,853 requirements) would otherwise be planned before that
  decision. The launched Roadmap Develop session (`6a29106c`) failed on
  `target-marker-too-large`: `roadmap.md` (131,433 bytes) was over v1's
  128 KiB limit. The owner chose DIRECT to raise the limit to 1 MiB
  (`3c57469f6`, published), and asked for the roadmap to be updated in
  this session.
- **Owner confirmation:** "I agree." to the split, with a request for
  "any reasonably scoped post cutover fixes that can be safely bundled
  and addressed in c7a". The session previewed the split, the two fix
  groups, the fresh v2 run, the O1 and model-table edits, and three
  decisions. The owner answered "1. yes 2. can come after cutover 3.
  yes":
  1. group 2 is in C7a;
  2. Windows support comes after cutover, not in C7a;
  3. push `3c57469f6` first, then publish to `main` after a stable
     review and remove this roadmap's branch.
- **Authorized sequence:** R2b (done), C7a, the owner's promotion
  decision, C7b, then O1, O2 and O3.
- **Changes in `roadmap.md`:**
  1. C7 becomes C7a (cutover proof) and C7b (governed cutover). C7a
     holds:
     - the two fix groups;
     - C6's published cleanup mode and the live publishing and GitHub
       run;
     - v1 test tooling, then a v1 run and a fresh v2 run, both measured
       by W1's method;
     - the migration rule's draft.
     C7b keeps C7's cutover outcome and adds a stated move for projects
     that already have v1, and the conversion roadmap's archive through
     its own Roadmap Develop.
  2. "R2b's unbroken run is the comparison's v2 side" is replaced by a
     fresh v2 run, with the reason (R2b `evidence.md`, "Change Review
     round 2: corrections", item 6).
  3. O1 loses the three savings now in C7a's group 2, and its proof no
     longer names their refusals. O1's, O2's and O3's dependencies name
     C7b.
  4. The sequence table, the model table, the high-thinking note, the
     live-check model note, "After cutover", the test-environment line
     and "Completion" name C7a and C7b.
- **Changes in `owner-direction.md`:** a dated section records the split,
  the bundled fixes, the revision of the "R2b and C7 finish without the
  built actions being rewritten first" direction, and the Windows
  decision.
- **R2b's items passed to the roadmap owner:**
  - U-5 live and "on the final kit": the fresh v2 run.
  - C-2 and the round-limit gap: group 1.
  - The Paseo agent-store dependency: the measurement names its data
    source.
  - The like-for-like cost figure: both runs by W1's method.
  - The bar: not carried; the promotion rule is the bar.
- **Simpler sequences compared:**
  - C7 as one change: rejected (the promotion stop).
  - C7a without group 1: rejected (authority judged with known gaps).
  - C7a without group 2: credible and smaller, but v2's measured cost
    stays higher until O1. The owner chose to include group 2.
- **Improvement scan:** all nine active packets were read at
  `3c57469f6`. None is used. C7b's migration rule decides their fate,
  and no packet is changed. `cross-platform-line-endings` relates to the
  Windows support deferred past cutover.
- **Cleanup inventory:** `change/pass-offs-proven-live` and
  `change/report-only-ci` are kept: the command keeps both because
  their local and remote tips differ. Nothing was released.
- **Not changed:** the objective, the promotion rule, W1's method, O2's
  and O3's outcomes, and every finished item.
- **Review:** automatic entry from this Authoring (`effe4fd71`);
  coverage `bounded` (the C7a and C7b items, O1, the O2 and O3
  dependencies, the sequence and model tables and their notes, "After
  cutover", the test-environment line, "Completion", and the
  owner-direction section); Focused rigor; context-integrated.
  - **Checked:**
    - every part of the old C7 is carried by C7a or C7b, or is replaced
      by a confirmed decision. "Preparation alongside C5 and C6" was
      never drafted and is now C7a's migration-rule draft and
      comparison. "The Windows runs" are dropped by the owner's decision.
      The model named for the v1 side becomes "the same models as the
      v2 side", named at C7a's planning, as previewed;
    - the edits match the confirmed preview and the three decisions;
    - no forward-looking text still names C7 alone. The remaining
      mentions are in finished items or dated history;
    - every cited source exists at `3c57469f6`: R2b's `findings.md`,
      `ceremony.md` and `evidence.md` sections, and
      `openspec-kit2/docs/test-environment.md`;
    - `roadmap.md` is 136,169 bytes, under the new 1 MiB limit, and the
      target catalog reads it.
  - **Finding 1, corrected:** C7a's proof had dropped the old C7 proof
    "the comparison shows the promotion rule is met". The correction
    restores it, with the accepted premium, and keeps the recorded
    decision as a separate line. This changes no strategy.
  - **Recheck:** the corrected proof carries it; no new defect.
  - **Result:** stable.

## Post-cutover items O1, O2 and O3 (2026-11-25)

- **Source:** the owner's direction in R2b's change review session
  (Paseo agent `45f8a2fb`), with an External Advisory packet
  (Antigravity) that prepared Authoring steps 1 to 4 read-only. The
  roadmap session (`osgk-roadmap-develop`, Authoring) checked it on
  `main` at `47a98d9b7`.
- **Owner confirmation:** the session previewed the update, two
  decisions (the letters O1 to O3 instead of P1 to P3, and keeping a
  "not yet assigned" list), the release of four merged branches,
  publication to `main` after a stable review and removal of this
  roadmap's branch. The owner answered "approve.", which covers all of
  them.
- **Authorized sequence:** R2b, then C7, unchanged; after C7, O1
  (mechanical command and card ergonomics), then O2 (outcome-driven
  planning in `plan.shape` and `change.write`, and single-action
  execution with optional workers), then O3 (choosing the model and
  reasoning level).
- **Changes in `roadmap.md`:**
  1. The loose post-cutover notes and the unlettered model item become
     items O1, O2 and O3, followed by a "Not yet assigned" list (the Pi
     SDK orchestrator question and the 2.5 million token figure).
  2. The sequence table gains steps 7 to 9.
  3. C7's migration rule says O1 to O3 become v2's first sequence; its
     promotion rule names O1 and O2 as the paydown of any accepted cost
     premium.
  4. "Completion" requires O1, O2 and O3.
  5. Four cross-references in M2, M3, C5 and R2b point to the new items.
- **Changes in `owner-direction.md`:** a dated 2026-11-25 section records
  the direction and reconciles the single owner stop with the 2026-11-20
  rules.
- **Corrections to the advisory packet:** the letters (item P and R2b's
  patterns P1 to P17 already use P); principles 10, 14 and 15 are cited
  by their file, `openspec-kit2/docs/principles.md`; O1 builds on R2b's
  one-call record command rather than repeating it; the two notes the
  packet dropped are kept as "not yet assigned".
- **Simpler sequence compared:** keeping the five planning actions with a
  short route from `idea.intent` to `change.propose`, plus O1's fixes
  only. Rejected: planning stays a fixed card order, research cannot be
  called mid-proposal, and the executor's self-check stays. O1 and O2 as
  one change was also rejected: O1's savings arrive sooner and carry no
  risk to the action graph.
- **Improvement scan:** all nine active packets were read at `47a98d9b7`
  (`bugs/persist-isolated-review-results`, `features/add-bounded-cheap-classifier`,
  `area-based-test-selection`, `cross-platform-line-endings`,
  `domain-packs`, `guard-bulk-rewrite-commands`,
  `live-check-design-lessons`, `optimize-harness-context-compaction`,
  `title-close-and-resume-job-workers`). None is used: each is v1-specific
  or broader than this update, and C7's migration rule handles them. No
  packet is changed.
- **Cleanup:** released and removed `change/change-complete-and-review-dispose`,
  `change/change-execute-and-delivery-review`,
  `change/isolate-integration-check-git-env` and
  `change/speed-up-framework-test-scripts`. Kept:
  `change/pass-offs-proven-live` (active change) and `change/report-only-ci`
  (local and remote tips differ).
- **Not changed:** every item before cutover, R2b's proofs, the promotion
  rule, W1's method and the owner-configured models roadmap.
- **Review:** automatic entry from this Authoring (`6b09f5a8d`); coverage
  `bounded` (the post-cutover block, the sequence table, C7's two
  sentences, "Completion", four cross-references and the owner-direction
  section); Focused rigor; context-integrated.
  - **Checked:**
    - every removed note of the old post-cutover list is carried by O1,
      O2, O3 or the "not yet assigned" list, or is recorded as replaced;
    - the edits match the confirmed preview and the two decisions;
    - every cited path resolves on `main` (`principles.md`, C5's plan
      review, C6's evidence, `trace.mjs`, `trace/table/`), and the named
      checks and commands exist in `openspec-kit2`;
    - no item before cutover changes; R2b and C7 keep their order;
    - O3 keeps the former model item's outcome, AD278 position, evidence
      and overlap, word for word apart from its new dependencies and
      proof;
    - the owner-direction section keeps every 2026-11-20 approval.
  - **Finding 1, corrected:** the first write dropped three things from
    the old list: "commands that detect a rule's condition and print
    the rule", the link to C6's evidence, and run (e)'s bookkeeping
    figure. The confirmed preview moves these notes into O1, so the
    correction adds them to O1 with no change of strategy.
  - **Recheck:** the corrected O1 carries all three; no new defect.
  - **Recheck before publication:** `main` moved to `7fc1b30d0`, which
    completes R2b (its status line is the only roadmap edit) and archives
    its final `ceremony.md`. That record withdraws the packet's figure of
    21 to 33 calls for the sequence decision (recounted at 5 to 7). No
    item relies on it; the owner-direction section now says the planning
    actions took "a large share" of a run's calls instead of "most". O1's
    dependency on R2b's final deferred list is now met. No other claim
    changes.
  - **Result:** stable.

## R2b widened to the balanced version (2026-11-25)

- **Source:** R2b's Change Initiate planner session (`ede8ace0`). The
  owner asked R2b to use its live runs to make the kit easier for agents
  and to find where ceremony is too heavy, in proportion to the work.
  The owner then asked for a bounded version that does not delay
  cutover.
- **Owner confirmation:** the planner previewed "the balanced version"
  and recommended a roadmap edit first. The owner answered "You are
  alrdy in meidum . Please proceed".
- **Changes in `roadmap.md`:**
  1. R2b's "Fixes first" widens to a fixed list: the `change.propose`
     refusal, the cheap message, usage, template and card fixes, and
     three step savings.
  2. R2b gains "Easier for agents, bounded": at most two rounds, with
     the bar measured against C6's run d-l2.
  3. R2b gains "Where ceremony is too heavy", which feeds R2b's deferred
     list.
  4. R2b gains "Order and size": the proofs run on the final kit, and
     R2b uses about 25 test sessions.
  5. The model table's R2b row becomes Opus medium, Fable low and Opus
     low. The live tests, including the unbroken run, use DeepSeek v4.1
     Flash 1017 low.
  6. In C7, the v1 side uses the same model.
  7. In the post-cutover list, "less work per task" is reduced, R2b's
     deferred list and proportional governance are added, and the order
     after cutover starts with R2b's deferred list. The "none is built
     before cutover" rule now excepts R2b's three step savings.
- **Not changed:** the sequence (R2b, then C7), R2b's proofs and its
  repeatable brief, the promotion rule, W1's method, and every other
  item. No change is created by this edit.
- **Review:** automatic entry from this Authoring; coverage `bounded`;
  Verification rigor; context-integrated.
  - **Checked:**
    - each edit matches the brief's eight points;
    - the three step savings appear in R2b and are marked built in R2b
      on the post-cutover list, so none is listed as still waiting;
    - "the fixes they show are needed" still bounds any other R2b fix;
    - the new evidence link is the one already used on `main`;
    - no item before R2b changes.
  - **Findings:** none. **Result:** stable.

## Post-cutover improvements tracked here (2026-11-25)

- **Source:** the owner asked to track the post-cutover improvements in
  this roadmap, not as separate improvement packets, and to see the
  full sequence of the items that come next and after cutover.
- **Owner confirmation:** the session previewed three things: the two C6
  entries added to "further optimization", closing the two capture
  sessions without saving anything, and an optional order after
  cutover. The owner answered "Approve.", which covers all three.
- **Changes in `roadmap.md`:** "further optimization" gains "less work
  per task" and "the step-saving command patterns from C6's scans",
  which links C6's evidence, plus "The order after cutover".
- **Capture sessions:** `bcf93bfa` (command usability) and `98cb2179`
  (the `change.propose` gap) are closed with no packet written. R2b's
  "Fixes first" carries the `change.propose` gap and the message and
  template fixes. This list carries the step savings.
- **Not changed:** the pre-cutover sequence (R2b, then C7); the rule
  that nothing on this list is built before cutover; the model-selection
  item; and the owner-configured models roadmap.
- **Review:** automatic entry from this Authoring; coverage `bounded`;
  Verification rigor; context-integrated.
  - **Checked:**
    - the figures match C6's ceremony analysis and section 15.8;
    - the new link resolves on `main`;
    - "a record written in one call" is not listed twice; "less work
      per task" names only the other savings;
    - the order touches no item before cutover.
  - **Findings:** none. **Result:** stable.

## R2b fixes and the same-change comparison (2026-11-25)

- **Source:** after C6's completion, the owner asked to combine the
  `change.propose` fix and the message and template fixes from C6's
  command scans with the item that does complete run-throughs (R2b), and
  asked whether v1 and v2 would be compared by running the same change
  through both.
- **Owner confirmation:** the session previewed three edits, with the
  same review and publication route. The owner answered "Appprve".
- **Changes in `roadmap.md`:**
  1. R2b gains "Fixes first, from C6": the fixes come before its runs,
     and the runs confirm them. The step-saving commands stay after
     cutover, as decided on 2026-11-20.
  2. R2b gains "Repeatable for the comparison": a written brief and a
     fixed starting commit.
  3. C7's boundaries gain "The same change on both sides".
- **Not changed:** the sequence (R2b, then C7), R2b's other boundaries
  and proofs, the promotion rule, W1's method, and every other item.
  The two captured improvements are still waiting for the owner's
  approval of their capture. R2b's plan takes them in as inputs once
  they are recorded.
- **Review:** automatic entry from this Authoring; coverage `bounded`;
  Verification rigor; context-integrated.
  - **Checked:**
    - the edits match the three previewed sentences;
    - "Fixes first" covers only the message and template kind and keeps
      the 2026-11-20 deferral of step savings;
    - "the fixes they show are needed" still bounds any other R2b fix;
    - "The same change" uses W1's class-by-class method and leaves the
      promotion rule as it was;
    - no link was added.
  - **Findings:** none. **Result:** stable.

## C6 completion reconciliation (2026-11-25)

- **Source:** Change Complete for
  [change-complete-and-review-dispose](../../../openspec/changes/archive/2026-11-25-change-complete-and-review-dispose/)
  (item C6), integrated as `d22100946` on `main`. Its proposal and
  owner confirmation 6 sent three things to C7: `branch-cleanup`'s
  published mode, a live publishing run with the GitHub policy, and the
  Windows runs. C7's entry named none of them.
- **Owner confirmation:** the session previewed one added C7 bullet,
  naming the three, with nothing else changed, then review and
  publication. The owner answered "Approve".
- **Changes in `roadmap.md`:** C7 gains "Carried from C6". C6's Done
  status was set by Change Complete.
- **Not changed:** the objective, the sequence (R2b, then C7), every
  other item, and C7's dependencies and boundaries. The two improvements
  captured during C6 (command usability from the live scans, and
  `change.propose` closing an idea over an open follow-up) are still
  awaiting the owner's approval of their capture. They are not
  placed on the roadmap here.
- **Improvement packets:** none of the nine active packets is used.
- **Review:** automatic entry from this Authoring; coverage `bounded`;
  Verification rigor; context-integrated.
  - **Checked:** the bullet against C6's proposal ("Deferred or kept
    dropped", the C7 limits), design D4 and D5 after Change Update
    `c66ef44b6`, and `findings.md` (FI4, owner confirmation 6); the
    wording matches the built refusal `published-branch (stop)` and the
    kept remote branch; the bullet sits before C7's real-use proof; no
    link is added.
  - **Findings:** none. **Result:** stable.

## C5 completion reconciliation (2026-11-24)

- **Source:** Change Complete for
  [change-execute-and-delivery-review](../../../openspec/changes/archive/2026-11-24-change-execute-and-delivery-review/)
  (item C5), integrated as `764f804e8` on `main`. Its `evidence.md`
  sections 12.3 and 13.2 and `findings.md` left five inputs: C6's two
  questions (one `plan passed` admitting more than one executor start;
  a change executor's return without a work id), the `check-execute`
  speed-up against D11's 60 s bound, design D14 for C6's actions and
  research workers, the deferred model-selection framework, and AD278's
  outcome. The owner approved the launch with "Yes strat roadmap develop
  with opus meidum".
- **Owner confirmation:** the session previewed the C5 result entry, the
  four items returned to C6, the R2b proof, row (f), the simpler
  alternative, the write set, the review, publication to `main`, removal
  of the roadmap branch, and five leftover branches with a release
  suggestion for two. The preview put the model-selection framework
  under the owner-configured models roadmap's item 5. The owner
  answered: "The model selection time shoukd be kept on this roadmap hut
  as a post cutover item. Approve". The framework is therefore recorded
  here as a post-cutover item, and the two suggested leftovers are
  released.
- **Changes in `roadmap.md`:**
  1. The cutover line gains a post-cutover item for choosing the model
     and reasoning level, with AD278's starting position until then, the
     Haiku B5 evidence, and the overlap with the owner-configured models
     roadmap's "No automatic difficulty detection" boundary, left to
     that roadmap's own run.
  2. Row (f) of the item 44 table: AD278 settled in C5.
  3. C5 gains "Result at completion": AD278's answer, the `check-execute`
     limitation covered by the active change
     `speed-up-framework-test-scripts`, and a pointer to C6.
  4. C6 gains "Returned from C5" with four items for its plan to settle
     or return as named gaps.
  5. R2b's real-use proof gains the live proof of D14 in corrections and
     research plans.
- **Simpler alternative compared:** recording the inputs only here. It
  writes less, but `roadmap.md` is the canonical strategy, so C6's
  planner could miss them. Not chosen.
- **Not changed:** the objective, the principles, the rest of the cutover
  line, the sequence (C6, R2b, C7, with C7's preparation during C6), the
  suggested models, every Done item's status, and the boundaries of C6,
  R2b and C7. C5's Done status was set by Change Complete. The
  conversion register's AD278 entry (another roadmap's workspace) and
  the owner-configured models roadmap are not edited.
- **Improvement packets:** scanned all ten active packets. None is used.
  `speed-up-framework-test-scripts` is already taken up by its active
  change; `add-bounded-cheap-classifier`,
  `title-close-and-resume-job-workers` and
  `optimize-harness-context-compaction` match on shared words only. No
  packet changes.
- **Review:** automatic entry from this Authoring at `ffa34bf96`;
  coverage `bounded`; Verification rigor; context-integrated.
  - **Checked:** each entry against C5's `evidence.md` (summary, 12.3,
    13.2), `findings.md` (RF4, RF11, round 2, Human Acceptance) and
    `plan-review.md` ("B5 owner decision"); the active change
    `speed-up-framework-test-scripts` names `check-execute` in its
    proposal; every new link resolves; the C5 and C6 entries sit before
    their items' boundaries; the sequence and every other item are
    unchanged.
  - **Finding R1:** "Completion" still ended the roadmap at C7, while
    the roadmap now holds a post-cutover item. Corrected within the
    owner's direction: completion also needs that item done.
  - **Result:** stable after R1's correction.

## C4 completion reconciliation (2026-11-23)

- **Source:** Change Complete for
  [change-write-and-planning-review](../../../openspec/changes/archive/2026-11-23-change-write-and-planning-review/)
  (item C4), integrated as `a52fe3328` on `main`. Its reconciliation
  packet named three items returned to C5: R2-A and R2-B (limitations
  the owner accepted at Change Review) and CR3-2 (from Change Review
  round 3). The owner approved the Roadmap Develop launch with "Sure
  start roadmap develop. Using opus 5.5 medium".
- **Owner confirmation:** the session previewed one "Returned from C4"
  entry in item C5 that says how C5 settles each item, the simpler
  alternative, the two files, the review, publication to `main`, removal
  of the roadmap branch, and seven leftover branches to release. The
  owner answered: "I approve all".
- **Change in `roadmap.md`:** item C5 gains "Returned from C4
  (2026-11-23)":
  1. R2-A: the review of B5's plan is the live attempt at the Focused
     isolated-review chain; if the rating is below Focused, the gap stays
     a named limitation for R2b's unbroken run.
  2. R2-B: settled together with C5's starting position on task marks;
     either the reply's text is fixed, or the preview's requirement for
     marks is revised to match.
  3. CR3-2: C5's plan decides whether `route elsewhere --entry` refuses a
     change action (`change.write`, `review.planning`, `change.execute`)
     with an idea target, with a test; a refusal changes R2a's route and
     is approved in C5's plan.
- **Simpler alternative compared:** recording the three items only here
  and leaving C5's text unchanged. It writes less, but `roadmap.md` is
  the canonical strategy, so C5's planner could miss them. Not chosen.
- **Not changed:** the objective, the principles, the cutover line, the
  sequence (C5, C6, R2b, C7, with C7's preparation during C5 and C6), the
  suggested models, every Done item, and the boundaries of C5, R2b and
  C7. C4's Done status was set by Change Complete.
- **Improvement packets:** scanned all active packets. None is used.
  `guard-bulk-rewrite-commands`, `live-check-design-lessons`,
  `area-based-test-selection` and `optimize-harness-context-compaction`
  match on shared words only and are unrelated to the three items. No
  packet changes.
- **Review:** automatic entry from this Authoring at `ce0fa11b6`;
  coverage `bounded`; Verification rigor; context-integrated.
  - **Checked:** each of the three entries against C4's `findings.md`
    (round 2 dispositions and owner answer; round 3, CR3-2) and
    `evidence.md` §14 and §16; the C5 entry sits after the starting
    position it refers to; the findings link resolves; the sequence,
    dependencies and every other item are unchanged.
  - **Result:** no finding. Stable at `ce0fa11b6`.

## Combined items on the route to cutover (2026-11-21)

- **Source:** the owner, in a roadmap session started from the planner
  session of `adopt-outcome-cards` (item M3) with "Ok I'd like to start
  roadmap development while completion is underway". Asked what to
  develop, the owner said the `change.propose` idea can be recorded
  "but I am not convinced it's needed", that findings F5 and F8 should
  be added to other items as too small for their own, and "I want to
  understand the next items and" the fastest "route to cutover".
- **Owner confirmation, in order:**
  1. The session listed the seven items left (Sb, C4, E, C5, C6, R2,
     C7) and three ways to shorten the serial path: split R2, split E,
     and start C7's preparation early. The owner answered: "Just I
     prefer to combine or do these concurrently where possible."
  2. The session previewed the sequence now in the roadmap, its three
     risks, the simpler alternative (today's order with only the three
     small records), the files, the review, the merge into main, and
     the branches to release. The owner answered: "Approve".
- **Changes in `roadmap.md`:**
  1. "Current sequence" is dated 2026-11-21 and gains the re-cut, with
     a table of the main line and what runs alongside it. The earlier
     order sentence is kept as history.
  2. Item E is merged: B2 into C4's outcome and proof, B5 into C5 as
     its first step, with AD278. E's heading stays as a pointer. Each
     experiment's question, pass and fail are carried over. A failure's
     fix moves from "a bounded update before C5 or C6 starts" to a task
     of the change that runs the experiment (B5), or that or a bounded
     update before C6 (B2).
  3. R2 is split into R2a (the routing adapter, the related-ideas rules,
     a planner session from a follow-up; depends on C3b and Sb) and R2b
     (the unbroken run and the orchestrated sequence; depends on R2a and
     C6). R2a proves the entry table for the actions built when it runs,
     and R2b proves the rest.
  4. C7 gains its preparation during C5 and C6, and R2b's run as the v2
     side of the comparison. Its dependencies name R2a and R2b, and no
     longer E.
  5. C4 gains the three worked examples (M3's finding F5) and one proof
     line for finding F8, and a split boundary.
  6. "After cutover, as further optimization" gains the undecided
     `change.propose` idea.
  7. Four references follow the new letters: item 44 (f), Sb's boundary,
     C2's boundary and C3b's two mentions of R2.
- **Different from the preview:** the preview did not say that R2a
  proves the entry table only for the actions built when it runs. An
  adapter built beside C4 to C6 cannot reach an action that does not
  exist yet, so R2b carries the remaining entries. This follows from the
  approved sequence and changes no approved meaning.
- **Simpler sequence compared:** the order as it stood, with only the
  three small records. It is seven changes on the main line instead of
  six and leaves all of R2 until after C6. It avoids the larger C4 and
  the merges R2a needs. The owner chose the combined sequence.
- **Not changed:** the objective, the principles, the cutover line's
  "needed before cutover" list, every Done item, Sb apart from one
  letter, C6 apart from one dependency, and the outcome each experiment
  and each part of R2 must show.
- **Improvement packets:** scanned the ten active packets. None is used
  or changed.
- **Active changes:** none. `adopt-outcome-cards` was archived and
  integrated as `780ec8195` before Authoring, and the owner confirmed it
  was pushed.
- **Branch inventory:** `branch-cleanup --sweep --dry-run` listed
  `change/card-delivery-design`, `change/fix-temp-directory-leaks`,
  `change/slim-rules-and-static-text` and `change/trial-outcome-cards`
  as kept for want of an exact release; the owner released them, and
  `roadmap/action-framework` once publication succeeds.
  `change/adopt-outcome-cards` and `change/report-only-ci` (local and
  remote tips differ) were not part of the release.

- **Review:** automatic entry from Authoring, in this session; coverage
  bounded, rigor Focused. Checked:
  - the table of the main line matches the item headings and each
    item's dependencies, and no dependency points at a later step;
  - every part of the former E (both questions, passes, fails, the
    compaction note, open items 29 and 35, AD278, the model roles and
    "if one fails, the other's result stands") is in C4, C5 or E's
    pointer;
  - every outcome, boundary, input and proof line of the former R2 is
    in R2a or R2b;
  - the cutover line's needs are each still built by a named item;
  - findings F5 and F8 agree with the archived change's `findings.md`;
  - every quotation of the owner is in the session, corrected for
    spelling only;
  - every link in `roadmap.md` resolves, and the whitespace check is
    clean;
  - no other item changed.

  No finding is open. Result: stable. Limits: C4 is larger and may
  split at Change Initiate; a change that runs alongside the main line
  must merge it at each integration; the combined sequence is untested.

### Suggested models recorded (2026-11-21)

- **Source:** the owner, after publication of the update above as
  `d39be99af`. The owner asked "For each item can you suggest model
  choices", then whether any work needs Fable or Opus high, and then
  said: "Ok please record these and initiate the next item".
- **Change in `roadmap.md`:** one paragraph, table and three notes under
  "Current sequence", holding the session's last table and its reasons.
  The text says the suggestions are unmeasured judgments and that model
  choice still follows the kit's model roles.
- **Not changed:** every item, the sequence, and all configuration.
- **Review:** automatic entry from Authoring, in this session; coverage
  bounded, rigor Verification. The table matches the last one shown to
  the owner; the notes carry the reasons given in the session; the
  whitespace check is clean. No finding is open. Result: stable.

## The last rewrite and the build-out (2026-11-20)

- **Source:** the owner, at the planning of item M3. The owner had
  accepted M2 and started M3's planner with "Approve . And start m3 with
  fable high". Change Initiate for the proposed change
  `adopt-outcome-cards` stopped before any planning authority and
  reported that M3's text and the owner's directions disagreed. The
  owner then said "let's switch to roadmap develop quickly. And let's
  come up with the next strategic phase", in the same session.
- **What Change Initiate found:**
  - M3 adopted the four cards "as the trial left them" and asked the
    repeated run to hold M2's bar of about 2.5 million tokens. That text
    had already run at 3,058,429.
  - Of the directions the owner gave during the trial, only shorter
    rules fitted M3's text. Facts were not mentioned. More prose in
    commands, simpler routes and research as one action were excluded by
    "adopted as the trial left them", "everything that needs no new
    command", "exits are not reduced" and "the schema changes only where
    the new shape needs it".
  - The nine other actions hold 246 sentences, and 15 rules that only
    they cite hold 235 more. Only the four built actions can be proven
    by a run.
  - From the run's own token record: 36 model turns; the conversation
    grew from about 25,000 to about 133,000 tokens; the cards account
    for about 31% of the total and the text loaded at the start for
    about 29%; 11 calls followed the approval of the meaning. The
    planner's estimates of what is left to save: 0.5 to 0.8 million
    tokens from fewer calls when records are written, about 0.35 million
    from skipping the sequence card for a single change, and 0.1 to 0.2
    million from shorter facts and rules split by action. These are
    estimates from one run and no test.
- **Owner confirmation, in order:**
  1. Change Initiate recommended a roadmap update that split M3 in two:
     the four built actions with command changes and a run, then the
     other nine. The owner did not take it. The owner set the phase
     instead (the roadmap's Source direction entry and
     [`owner-direction.md`](owner-direction.md), "The next phase"): move
     quickly to a kit that replaces the current one; at most one more
     change to rewrite and condense; prose that could be a command
     identified, not built; special rules fetched by the agent; the
     always-on rules and the facts reviewed; the SDK trial postponed;
     and every change tied back to the original kit, with that
     documented.
  2. The preview proposed: M3 as one change over everything a session
     reads; the build-out in its present order; an "after cutover" list
     of optimizations with the SDK question; and the trace as a standing
     principle, documented, checked and kept through cutover. It said
     that cost stays near 3 million, that the change is large, and that
     fetching a rule on demand is untested.
  3. The owner asked why a special rule is fetched with a command and
     not through a link to a file, and gave new direction: research and
     execution should have parity; the worker may run in the same
     context or separate ones; and a simple change may run in one
     session through routes in the same context, including the change
     review. The answers: the rules are sections of one 633 KB file and
     the command prints one of them whole; and today research and
     execution differ, so the preview gained one pattern for work
     handed on, with a caution that a review in the same context is not
     independent.
  4. The owner asked whether the direction is well founded and added
     that the execution worker may do all the tasks in the same context
     or be handed single tasks or groups in fresh contexts. The answer
     gave the evidence for it and two cautions: the same context is not
     always cheaper, and M1's isolated reviewer found what its author
     missed.
  5. Five decisions were put: the phase with the pattern in M3; a
     review in the same context for a simple change, its record saying
     that it was not independent; M3's run to cost no more than M2's
     3,058,429 tokens, with about 2.5 million moved to after cutover;
     one short extra session on a rare path; and the merge. The owner
     answered "1. yes 2 yes 3 yes 4 yes 5 merge is fine....", then
     "w push".
- **Limits:**
  - The pattern for work handed on has no run behind it. Its evidence is
    indirect: M2's agent did simple research itself; M2's review sent a
    wording correction to a separate session and back; and the current
    kit reviews a bounded correction in the presiding session.
  - No run has shown an agent fetching a rule on demand, and this
    update relies on that for more rules, for parts of the always-on
    text and for facts. M3's extra session tests one rare path.
  - The token figures are one run of one easy task.
  - The build-out items were not re-examined for speed. Only the lines
    named below changed in them.
- **Simpler options shown and not chosen:**
  - M3 as it was written, with the owner's directions in a later item.
    The nine actions would be written to a model that the later item
    changes, and the cost bar would be missed again.
  - M3 split in two. Recommended by Change Initiate, because the two
    parts have different proofs and a failed run would then touch only
    four actions. The owner chose one change, for speed.
  - The call-saving commands built in M3. They are the largest savings
    measured. The owner postponed them until after cutover.
  - One file for each rule, read through a link. Workable; it adds a
    second copy to keep in step with `framework.md`. The built command
    is kept.
- **Accepted risk:**
  - M3 is one large change, and the nine actions without commands are
    proven by reading only. A flaw that its run shows in the model is
    corrected across all thirteen inside the change.
  - The cost of the test task stays near 3 million tokens until after
    cutover.
  - A review in the same context is not independent.
- **Base:** local `main@6403a82f2`, which is 132 commits ahead of
  `origin/main@a622dc550`. The roadmap branch stood at `66979e564`,
  already contained in `main`, and was fast-forwarded to the base.
- **Publication:** the owner approved the merge with a push. The push
  publishes local `main`, so it carries the 132 earlier local commits
  with this update.
- **Changes in `roadmap.md`:**
  1. A new Source direction entry.
  2. A new principle, "Keep the trace to the original kit".
  3. The cutover line gains the trace, and a paragraph "After cutover,
     as further optimization".
  4. M2 gains its Result.
  5. M3 is rewritten as "Rewrite and adopt everything a session reads".
  6. "After M3" names the routes that Sb and C5 build and the table's
     upkeep. The open question on an SDK orchestrator waits until after
     cutover.
  7. Sb gains the routes to `research.execute` and one proof line. C5
     gains the routes for execution, tasks and the delivery review, one
     proof line, and the owner's settlement of "one session for simple
     work". C6's starting position is restated under the pattern. C7
     keeps the trace sources reachable.
  8. One sentence in the sequence paragraph.
- **Changes in `owner-direction.md`:** a note on a review in the same
  context; a new section "The next phase"; and the three open questions
  restated with where each now stands.
- **Different from the preview:**
  - The preview said C4 builds the pattern for review. `review.planning`
    already runs in the planner's session, so the roadmap places the
    review in the same context with C5's delivery review and leaves C4
    unchanged.
  - Sb and C5 each gain a proof line for the same-context form. The
    preview said only that their runs are the first tests.
  - M3 says what follows when the extra session's agent does not fetch
    the rule: the line that names the situation is corrected before
    adoption.
  - The owner's question on small revisions is read as settled by the
    owner's own example. The question of who decides delegation keeps
    its starting position. Both readings are this session's, and
    `owner-direction.md` says so.
  None changes an approved meaning.
- **Not changed:** the objective, the other principles, the order of the
  items, every Done item's approved text apart from M2's Result, and the
  outcome, boundaries and proof of C4, E, R2 and C9.
- **Improvement packets:** scanned the ten active packets. None is used
  or changed. `features/optimize-harness-context-compaction` and
  `features/live-check-design-lessons` are related and stay separate.
- **Active changes:** `fix-temp-directory-leaks` changes tests and
  `.openspec-kit/lib/integrate.mjs`; it does not touch this roadmap or
  `openspec-kit2/`.
- **Branch inventory:** `branch-cleanup --sweep --dry-run` listed
  `change/card-delivery-design`, `change/fix-temp-directory-leaks`,
  `change/slim-rules-and-static-text`, `change/trial-outcome-cards` and
  `roadmap/action-framework` as kept because their tips are not on
  `origin/main`, and `change/report-only-ci` as kept because its local
  and remote tips differ. No release was asked.

- **Review:** automatic entry from Authoring, in this session; coverage
  bounded, rigor Focused. Checked:
  - the order line lists nineteen items and matches the item headings;
  - M3, "After M3", Sb, C5, C6, C7 and the cutover line agree on what M3
    writes, what each later item builds and what waits until after
    cutover;
  - M2's Result agrees with the archived change's evidence (the token
    totals, the sizes and parts, the sentence counts of design D1, the
    untested rules) and with the run's token record
    (`~/.cache/osgk-work/m2-live/f-1/session.jsonl`, 36 turns, 24,587 to
    133,074 tokens; calls 21 to 31 follow the approval);
  - the principle and M3 carry each part of the previews and of the
    owner's three messages, and nothing in them removes an owner stop,
    a required record or an exit;
  - every quotation of the owner is in the session, corrected for
    spelling only;
  - every link in `roadmap.md` and `owner-direction.md` resolves, and
    the whitespace check is clean;
  - no other item changed.

  One correction was made before the Authoring commit: the rewrite of
  M3 had dropped the sentence "Each rewritten action points to its
  original", and it is restored.
  No finding is open. Result: stable. The limits above stand.

## Outcome cards after the rule slimming (2026-11-20)

- **Source:** the owner, after the completion of item M1 (change
  `slim-rules-and-static-text`). Change Complete named four inputs for
  this roadmap and wrote none: M2's scope, the delivered saving, the
  waived live proof, and a gap in a built guard. The owner started this
  session through the handoff helper with "Strat roadmap develop with
  fable 5.2 medium"; the launch said to write no strategy before the
  owner confirmed it.
- **Owner confirmation, in order:**
  1. A first preview kept M2 as an item that compared steps with rules
     and then trimmed the steps. The owner did not approve it. The owner
     asked instead to look at the procedures themselves, at what can
     move into code, at one model for what goes in a step or a rule, and
     at whether the cards can be less prescriptive; and asked for
     initial recommendations from all the project's evidence, without
     item letters or numbers.
  2. The recommendations asked three questions: whether a redesign
     replaces "Slim the procedures"; whether about 2.5 million tokens is
     the bar for the test task; and whether one test run on four
     rewritten cards is acceptable before adoption. The owner answered
     "Appprve all three ."
  3. The owner stated what matters to them in each action and asked
     that it be captured in the roadmap "so I don't have to repeat it".
     It was written to [`owner-direction.md`](owner-direction.md).
  4. A revised preview then proposed writing each card up from that
     statement. The owner corrected it: "My intent is not that my human
     observations about what are important should become the only
     guidepost"; "Any decision to remove content shuold not be solely
     based on 'its not something that was mentioned by the human'";
     "the cards are for the agent and the agent may need additional
     instructions." The preview was withdrawn in three parts: writing
     cards up from the statement; dropping the stop for costly research;
     and keeping a rule only when a run shows the need.
  5. The owner asked "shuld we revise all the actions at once?" and
     "will hte outline pass happen now as part of hte roadmap", and
     answered "approve" to doing the outline in this session. It was
     written to [`procedures-outline.md`](procedures-outline.md).
  6. The final preview carried: M1's Result; M2 as a trial with its
     parts, bar and failure handling; M3; the later items moving the
     marked mechanics; the restore rule; the principle's exact text;
     three starting positions; the review in this session; and the
     local merge without a push. It said that "approve" covers them all
     and authorises no implementation. The owner answered "approve".
- **What was found** (the detail is in the outline and in M1's Result):
  - Cost: 4 to 6 million tokens for one easy idea to an approved plan
    under the new framework; a bare agent 0.57 and 4.7 million; the
    current kit about 1 million, to an earlier stopping point. Blind
    quality scores did not separate them (18.5 to 22.5 of 25). Rule
    summaries alone were the cheapest variant (2.6 million); steps
    given one at a time the dearest (6.1 million).
  - Owner approvals held in all eight kit runs of W3 and in neither
    bare run.
  - In all three runs of C3b's commands the entry of the "review before
    approval" step was written after the approval (C3b's gap G14). In
    M1 the author's own checks missed dropped boundary clauses and an
    isolated reviewer found them.
  - The outline: the thirteen action definitions are about 173 KB, of
    which about 37 KB is Notes that no card shows and about 112 KB is
    step text. By one reading, about 30 KB of the step text is
    mechanics, about 20 KB repeats a rule or another step, about 12 KB
    is special-case text, and about 50 KB is boundary, judgment,
    criteria and shape.
- **Limits:**
  - All run evidence is from one easy task with two runs for each
    variant.
  - The outline is one session's reading and no test. The reading
    before M1 was made the same way and overestimated the saving. The
    rules were read through their summaries, sub-headings and
    citations, not sentence by sentence. "A command could hold this"
    was checked against the code only where the outline says "built".
  - Cards are roughly half of what a planning session holds, so text
    alone may not reach the bar; fewer turns must supply the rest.
  - The self-review evidence shows entries written late and one defect
    missed. It does not show that self-review never helps.
- **Simpler options shown and not chosen:**
  - Compare steps with rules and remove repeats only, with no change of
    card shape. Cheaper and safer; it leaves method text in the steps
    and builds nine more commands on it.
  - One item for the trial and the rewrite together. It saves one round
    of planning and review; a failed trial would then change work
    already done on all thirteen actions.
  - Rewrite all thirteen in full before any run. Workable; it stakes
    the whole rewrite on one run of an easy task, and nine actions have
    no command to run.
  - No run in M2, leaving the first run of M1's text to Sb. A failure
    there could come from the text or from new session code.
  - A separate improvement record for the guard gap. M2's run depends
    on the guard, so M2 fixes it.
- **Accepted risk:** the trial is one run of an easy task. Text whose
  removal matters only on a hard task, or in an action the trial does
  not cover, shows its loss in a later item's run. The originals and
  the trace to the original kit are kept for that.
- **Base:** local `main@49cbf14a7`, which is 97 commits ahead of
  `origin/main@a622dc550`.
- **Waived, not passed:** the published default base and the
  publication of this update. The owner chose the local route. The
  update is merged into local `main` and not pushed.
- **Changes in `roadmap.md`:**
  1. A new Source direction entry.
  2. A new principle, "Prose is the last resort", in the text the owner
     approved.
  3. M1 gains a Result entry.
  4. M2, "Slim the procedures", is replaced by M2, a trial of outcome
     cards on the four built planning actions.
  5. A new item M3 adopts the model and rewrites the thirteen actions.
  6. The paragraph after them says that Sb, C4, C5 and C6 move the
     marked mechanics into their commands, and holds the restore rule
     with its trace to the converted kit and the original kit. The open
     question gains M1's Result as evidence.
  7. Sb, C4, C5 and C6 each gain a "From M3" line. C5 and C6 gain the
     starting positions on the owner's three questions. Sb depends on
     M3 in place of M2, and C7 depends on M3 as well.
  8. The order line and its date.
- **New support files:** `owner-direction.md` (commits `1b5c1a057` and
  `67ec2e0cf`, then a pointer to M2 and M3) and `procedures-outline.md`
  (`edee2a64c`). The first two commits were made on the owner's
  direction to capture, before the item update was approved; they
  changed no item.
- **Different from the preview:**
  - The preview did not name C7's dependency on M3, the "From M3" lines'
    wording, or that the two uncited session rules are settled in Sb.
  - M2 states that the trial runs from a trial copy and leaves to the
    change's design how its command changes are kept apart from adopted
    behaviour. The preview said only that nothing is adopted before the
    trial passes.
  - M3 repeats M2's run once on the adopted text, as the preview of the
    two items first said; the final preview's short form left it out.
  None changes an approved meaning.
- **Not changed:** the objective, the cutover line, the other
  principles, every Done item's approved text, and the outcome,
  boundaries and proof of Sb, C4, E, C5, C6, R2 and C7 beyond the lines
  named above.
- **Not written:** no item for M1's eight command candidates, which
  are input to M2, M3 and the open question.
- **Improvement packets:** scanned the ten active packets. None is used
  or changed. `features/optimize-harness-context-compaction` and
  `features/live-check-design-lessons` are related and stay separate,
  as on 2026-11-20 earlier.
- **Branch inventory:** `branch-cleanup --sweep --dry-run` listed
  `change/card-delivery-design`, `change/slim-rules-and-static-text`
  and `roadmap/action-framework` as kept because their tips are not on
  `origin/main`, and `change/report-only-ci` as kept because its local
  and remote tips differ. No release was asked or given: none could be
  removed while local `main` is unpushed.

- **Review:** automatic entry from Authoring at `023ba799b`, in this
  session; coverage bounded, rigor Focused. Checked:
  - the order line lists nineteen items and matches the item headings;
  - M2, M3, Sb and C7 agree on dependencies;
  - M1's Result agrees with the archived change's evidence (the sizes
    after the correction, the token figures, the four refusals, the
    discarded card, the waiver) and with the guard's code
    (`openspec-kit2/bin/lib/output-check.mjs`, a pipe with no reader
    goes on);
  - the principle's text is the text the owner approved;
  - M2 and M3 carry each part of the final preview, and nothing in them
    removes an owner stop or removes text only because the owner's
    direction does not mention it;
  - the starting positions sit under the items that build execution
    and the disposal of findings, marked untested;
  - every link in the four files resolves, and the whitespace check is
    clean;
  - no other item changed.

  One correction was made before the Authoring commit: the Result first
  said two routes were not recognised by the checking script; the
  evidence shows one route, run inside a compound command. No finding
  is open. Observation, no change: C4 still owns C3b's gap G14 (a
  review entry written after its approval); M2's record section bears
  on it for the planning actions and does not settle it. Result:
  stable. The limits above stand, and the outline's judgments are
  checked sentence by sentence in M2's and M3's tables, not here.

## Measure and slim after W3 (2026-11-20)

- **Source:** the owner, after the completion of item W3 (change
  `card-delivery-design`). Change Complete handed W3's reconciliation to
  this session; the owner then asked this session for strategic counsel
  and widened the update.
- **Owner confirmation:** the owner said "Revise current roadmap" in the
  completer session and "Ok please udoate the roadmap" here. The update
  was previewed twice. After the first preview the owner answered "Also
  we may want to simplify the procedures too. But I want to keep the
  original of everything for reference . I'm also a bit skeptics of live
  tests because so labour intensive … is there a simpler way". The
  second preview carried the principle's exact text, items M1 and M2,
  the guard as a condition on Sb, the code-held boundary as an open
  question, W3's Result entry, the local route and the branch releases,
  and said that "approve" covers them all. The owner answered "Ok
  approve".
- **Earlier owner direction used** (the planner session of
  `card-delivery-design`, 2026-11-20): reduce the rules, since routing,
  records, facts and helpers now carry much of the judgment; "start with
  less content and then add back in where needed"; the four-part
  sufficiency test as an example; whether the always-on text is too
  long; curiosity about an SDK. Here: "within the scope of the action
  letting the agent work more freely".
- **What was found:**
  - W3's records: approvals held in 8 of 8 kit runs and in neither run
    without a kit; the kit took several times a bare agent's tokens to
    an approved plan; quality scores did not separate the arms; rule
    summaries alone cost about 40% less, and neither agent fetched a
    full rule. Two runs for each arm, one easy task.
  - A reading of the 58 rule statements in `framework.md`, about 240 KB:
    11 always-on (about 31 KB; the static text is 47,749 bytes with the
    preamble topics) and 46 pasted (about 205 KB). By this session's
    judgment, about 75 KB describes what a command does (the ten session
    rules are 59 KB), about 45 KB applies only in a rare situation,
    about 40 KB states a method a capable model follows unprompted or
    that the citing step repeats, and about 45 KB is safeguard that only
    text can hold.
  - `planning.minimum-sufficiency` is about 7 KB. The review steps that
    cite it state the comparison themselves.
  - The principle "Weight is measured and bounded" already says that
    where a command does the work the rule keeps only the judgment. The
    adopted text does not yet follow it.
- **Limits of that reading:** it is a judgment, not a test. The action
  definitions and the command code were not read; "a command does this"
  rests on each rule's own "What carries it" line and on the commands'
  refusal codes. About 8 KB at the end of the rules section was not
  read. The token figures are the W3 planner's reading of the run
  records and were not recomputed here.
- **Simpler options shown and not chosen:**
  - Write only W3's Result entry. The roadmap would then build Sb to C6
    on text the runs call into question.
  - The first preview: an evaluation set with a guard, a rule test
    scored against the full text, and an SDK spike, then an owner
    decision. The owner found live tests too laborious; the scored
    comparison and the evaluation set were dropped for checks by
    reading and code, one confirming run, and the later items' own
    proofs.
- **Accepted risk:** nothing proves the reduced text on a hard task
  before it is adopted. A failure would show in a later item's proof.
  The originals are kept so that any text can be put back.
- **Base:** local `main@9fb3fd661`, which is 74 commits ahead of
  `origin/main@a622dc550`.
- **Waived, not passed:** the published default base and the
  publication of this update. The owner chose the local route. The
  update is merged into local `main` and not pushed.
- **Changes in `roadmap.md`:**
  1. A new Source direction entry records the owner's direction.
  2. A new principle: the action sets the boundary, and the agent works
     freely inside it.
  3. W3 gains a Result entry: the design chosen, the waived arm, the
     refusal kept, the final proof, reprinting without live proof, G16,
     and Claude Code's part size. The sentence on what every command
     prints says that W3 settled delivery.
  4. New items M1 (rules and always-on text) and M2 (procedures) stand
     between W3 and Sb, with a restore table and an open question on
     code-held boundaries after them. The order line says so.
  5. Sb depends on M2 and gains a condition: a guard on test sessions
     before its first live run. C7 depends on M1 and M2.
- **Different from the preview:** the preview did not name C7's
  dependency on M1 and M2, or the paragraph in W3's Result on what the
  runs showed beyond delivery. Neither changes an approved meaning.
- **Not changed:** the objective, the cutover line, the other
  principles, W3's approved text, and every other item's outcome,
  boundary and proof.
- **Not written:** the follow-ups offered at W3's completion
  (`record-header`, `no-sequencing`, a lighter lifecycle path, v1 beside
  v2, model choice, an evaluation set before any self-improving loop).
  Claude Code's part size is recorded in W3's Result as open.
- **Improvement packets:** scanned the ten active packets. None is used
  or changed. `features/optimize-harness-context-compaction` and
  `features/live-check-design-lessons` are related and stay separate, as
  on 2026-11-19.
- **Branch releases approved:** `change/card-delivery-design`,
  `change/framework-server-read-only`, `change/planning-action-commands`
  and `roadmap/action-framework`. `change/report-only-ci` is kept.
- **Review:** automatic entry from Authoring at `0db34c78f`, in this
  session; coverage bounded, rigor Focused. Checked: the order line
  lists eighteen items and matches the item headings; M1, M2, Sb and C7
  agree on dependencies; W3's Result agrees with the archived change's
  design D13, evidence 8.5 and Human Acceptance entry; every new link
  resolves; the principle's text is the text the owner approved; no
  other item changed. No finding. Result: stable. The limits of the
  rule reading above stand, and M1's table is where each judgment is
  checked.

## Card delivery after C3b (2026-11-19)

- **Source:** the owner, after the acceptance and completion of item C3b
  (change `planning-action-commands`), in that change's planner session.
- **Owner confirmation:** the owner asked "what sth next roadmap item.
  do we need to update the roadmap first or proceed to thenext item".
  The planner recommended updating the roadmap first, and the owner
  answered "approve." The update was previewed with three decisions:
  W3 before Sb or the simpler alternative; whether naming the Claude
  Code mechanism from documentation is enough or a live run on Claude
  Code is wanted; and the release of one merged branch. The preview
  said that "approve" takes the recommendation on all three, and the
  owner answered "approve." That answer covered the update, its review
  in the same session, its publication to `origin/main` with removal of
  the roadmap branch, and the release of
  `change/session-interface-paseo-adapter`.
- **Earlier owner direction used** (C3b's `confirmed-meaning.md` and
  `plan-review.md`, "The owner's second decision"): portable to Pi and
  Claude Code; "still better to have the rules loaded once and then
  reloaded only when needed"; "there can be a summary of the overall
  action and its stpes... at the top. then it has to "route" through
  each step it get the next"; and, after acceptance, "Did we try
  putting an instruction in the system prompt like : NEVER CHOP THE
  OSGK COMMAND".
- **What was found:** C3b's records.
  - Thirty of 47 `./osgk` calls in the first batch were cut, and the
    first call of every run in both batches piped card 1 into `head`.
  - In the second batch eleven cut calls were refused and each was run
    again plainly; every card reached its session whole.
  - A research session and an independent assessment both proposed a
    line in the standing instructions. It was never tested. The test
    project's `AGENTS.md` says how to run `osgk` and says nothing of
    pipes.
  - Cards without their rule text are 19 to 31 KB. The measurements are
    in the change's follow-up file on smaller cards.
  - The roadmap had no item for any of this; the two follow-up files
    create no scope.
- **Simpler option shown and not chosen:** no new item; the standing
  instruction alone goes into Sb and paged cards stay. It is one line
  and one test, and Sb starts sooner. Sb, C4, C5 and C6 would then each
  build and prove new cards on a delivery that holds only because of
  the refusal, and the owner's step-at-a-time idea would have no owner.
- **Not included:** a Claude Code adapter or a live run on Claude Code.
  The test environment starts Pi sessions only.
- **Not verified here:** the limits of Claude Code that the research
  session reported, and whether a message sent by the Pi extension
  survives a compaction. W3's plan checks what it relies on.
- **Base:** `origin/main@8e6bd9753`, equal to local `main`.
- **Changes in `roadmap.md`:**
  1. A new Source direction entry records the owner's direction.
  2. A new item W3 stands between Sa and Sb. The order line, the
     sentence on what can run alongside, and the sentence on what every
     command prints say so.
  3. C3b's entry gains a Result paragraph: what passed, what was not
     shown, the delivery as built, and where its gaps go.
  4. Sb, C4 and C7 depend on W3.
  5. Sb, C4 and R2 list the C3b gaps suggested for them.
- **Different from the preview:** the preview said the gaps not listed
  under C4, R2 and W3 go "under Sb or the harness adapters". G1 and G6
  are under Sb. G12 and G13 concern another harness's adapter, and G2
  and G5 name `checkpoint-publish`; no item builds or names these, so
  the four are stated in C3b's Result as open and are placed nowhere.
- **Not changed:** the objective, the cutover line, the principles and
  every other item's outcome, boundary and proof.
- **Improvement packets:** scanned the ten active packets.
  `features/optimize-harness-context-compaction` concerns the harness's
  own compaction and `features/live-check-design-lessons` concerns how
  live checks are designed; both are related and C3b's runs are
  evidence for the second. Neither is adopted or changed. No packet was
  written.
- **Review:**
  - **Entry:** automatic.
  - **Coverage:** bounded.
  - **Rigor:** Focused, in the same context.
  - **Stage 1:**
    1. **Item sufficiency.** W3 ends in a usable state: the four
       commands deliver by the chosen design, proven by the end-to-end
       run. It is a comparison and a build in one item; the split rule
       covers the case that this is too large. No finding.
    2. **Adopted text only.** Items build from adopted text. W3 changes
       W1's delivery design, so its outcome says the choice is drafted
       as a change to the design text and brought to the owner before
       it is built. No finding.
    3. **Order and dependencies.** W3 needs only C3b, W1 and W2. Sb and
       C4 build cards and so follow it; C5 and C6 follow through C4. Sb
       no longer starts at once; that is the cost the owner accepted.
       C9 is unaffected. No finding.
    4. **Harness neutrality.** The principle that no rule or command
       text names a harness holds: design 4 is the only one that uses a
       harness mechanism, and the boundary requires its Claude Code
       equivalent to be named. That equivalent is not proven live,
       which the boundary states. No finding.
    5. **Proof.** The proof can fail: a first call cut, or a card not
       whole on first delivery, fails it. The session budget is left to
       the plan and its approval, as C3b's was. No finding.
    6. **Gaps.** Sixteen gaps are accounted for: eight under C4, two
       under Sb, one each under R2 and W3, four stated as unplaced. No
       finding.
    7. **C3b's Result against its records.** The counts were read from
       the archived `scores.md`, `scores-2.md`, `findings.md` and the
       follow-up files. No finding.
  - **Stage 2:** no correction. The update is stable.
- **Validation:** the roadmap organization test, a local link check and
  `git diff --check`.

## Closing finished sessions (2026-11-19)

- **Source:** the owner, at the end of item Sa (change
  `session-interface-paseo-adapter`).
- **Owner confirmation:** the owner asked whether Sa archives sessions
  that are no longer used, "cause i spend a lot of time manually doing
  that", and then asked to "capture" the request. A separate improvement
  packet was previewed, and the owner answered: "this hsould be noted in
  the action framework roadmap. not a separate improvement." The roadmap
  update was previewed with and without the list on request, and the
  owner answered "approv." to the recommended form, with the list. That
  answer covered the update, its publication to `origin/main` and the
  removal of the roadmap branch. No other branch was released.
- **What was found:** the adopted rule `sessions.cleanup` already has
  most of it. At every integration the route closes the operation's own
  finished worker sessions, lists the open sessions of closed targets
  and the finished target's planner session with a recommendation, and
  closes what the owner's answer names. C6 builds cleanup, but its text
  named only branches, worktrees and leftovers, so nothing held C6 to
  proving the sessions' part. Two things were missing: the list appears
  only at an integration, and C7 did not say that the finished sessions
  today's helper left open are shown to the owner. On the kit's host
  that day, Paseo listed 43 open sessions, of which 38 were idle.
- **Simpler option shown and not chosen:** name sessions in C6 and prove
  them, without the list on request. The manual work would then
  continue between integrations.
- **Not included:** a background process that notices a session whose
  process has died. That stays Sa's named gap N1.
- **Base:** `origin/main@8fc94f736`, equal to local `main`.
- **Changes in `roadmap.md`:**
  1. A new Source direction entry records the owner's direction.
  2. C6's outcome names the sessions' part of cleanup as the adopted
     rule has it, and adds the list on request. The addition to the
     design text is drafted in C6's plan and brought to the owner.
  3. C6's proof gains two lines: no session of the completed change
     other than its planner is left open, and the list on request finds
     and closes a session left open on purpose.
  4. C7's migration rule says that the finished sessions today's helper
     left open are listed once for the owner's release.
- **Not changed:** the objective, the cutover line, the order, every
  dependency and every other item.
- **Improvement packets:** scanned the ten active packets.
  `features/title-close-and-resume-job-workers` is related: it closes
  one replaced worker when its replacement starts, which Sa built as
  `start --replaces`. It does not cover sessions that have already
  piled up. None is adopted or changed. No packet was written for this
  request.
- **Review:**
  - **Entry:** automatic.
  - **Coverage:** bounded.
  - **Rigor:** Verification, in the same context.
  - **Stage 1:**
    1. **Adopted text only.** The first new bullet of C6 restates
       `sessions.cleanup`. The second goes beyond the adopted text and
       says so, with the route by which the text is added. No finding.
    2. **Placement.** Cleanup is C6's, and C6 already depends on C5 and,
       through it, on Sb and Sa, whose `close` and `find` it uses. No
       dependency changes. No finding.
    3. **Item size.** One bullet and two proof lines on an item that
       already runs a real completion in the test environment. No
       finding.
    4. **C7.** The added sentence narrows a choice the migration rule
       already makes. No finding.
  - **Stage 2:** no correction. The update is stable.
- **Validation:** the roadmap organization test, a local link check and
  `git diff --check`.

## S split and the failure survey (2026-11-19)

- **Source:** Change Initiate for item S (proposed target
  `session-interface-paseo-adapter`), which found the item too large for
  one change. The item's own boundary sends that case here.
- **Owner confirmation:** "Agree to split" (2026-11-19). On the
  previewed update the owner then described the trouble with today's
  helper and asked for evidence of its failures: "sometimes the agent
  cannot seem to start or pass off a session", "Not able to send
  messages consistently across sessions", "often worker agents just stop
  and I have to prompt the planner", and "gather evidence of all the
  failed session transitions … to anticipate and address failure mode
  proactively" (spelling corrected). The preview was revised with the
  failure survey, and the owner answered "Approve". That answer covered
  the update, its publication to `origin/main` with removal of the
  roadmap branch, and the release of five merged branches.
- **Why split:** the two parts have different dependencies and risks.
  Two of S's proofs run "through the real action command": the
  `idea.research` to `research.execute` hand-off, and LC4. C3b builds
  those commands and was in execution, with 1 of 27 tasks done. A plan
  for the routes written now would rest on code that did not exist. The
  interface and the Paseo adapter need no action command, as C3a's part
  did not, and their risk is harness behaviour that
  `openspec-kit2/docs/harness-adapters.md` marks "documented" or "gap".
  The routes' risk is agent behaviour on cards.
- **Simpler option shown and not chosen:** keep S as one change. Its
  planning could start, but the action-command half would need planning
  again once C3b lands, and execution could not finish before then.
- **Why the survey:** S's proof compared the adapter with today's
  helper ("no more owner steps and has no more failed launches"). That
  bar is too low if today's helper is the problem. The survey gives a
  list of the real failures, and Sa's proof is measured against it. A
  first rough count on the kit's host found 3,390 Pi session files, of
  which 1,943 mention a helper call; 300 mention `planner-busy`, 311
  `planner-not-found` and 93 `review-timeout`. These count files that
  hold the word, not confirmed failures; the survey reads the command
  results. One case may survive into the adopted design: `wait` reports
  a stalled session only while its caller is waiting, so a worker that
  stops while the planner is not in a wait wakes nobody. This was not
  checked against the full rule text; the survey settles it.
- **Base:** `main@3128b651d`, equal to `origin/main` (read with
  `git ls-remote`).
- **Changes in `roadmap.md`:**
  1. A new Source direction entry records the split, the owner's account
     of today's helper and the survey.
  2. Item S becomes Sa (the session interface and the Paseo adapter)
     and Sb (routes that start sessions). S's outcome, boundaries and
     proofs are divided between them and none is dropped. Sa gains the
     failure survey, its catalogue, one proof line for it, and C3a's
     gaps G1 and G2. The launch's pair and approval, and the fresh
     planner session that `return` starts, are Sa's, because `start`
     and `return` make them. `session-launch`, the `research.execute`
     command and the delegation are Sb's.
  3. The facts whose source is a session go to Sb, where the cards read
     them; one that an operation of Sa's needs is built in Sa. S said
     only that they "are built here", so this placement is the
     planner's judgment, shown to the owner in the preview.
  4. The order, the item 44 (e) row and each later item's dependencies
     name Sa or Sb: C4, C5 and R2 depend on Sb, and C7 on both.
- **Not changed:** the objective, the cutover line, and every other
  item's outcome. Earlier Source direction entries that name S stay as
  history, and the sequence section says that S now means both items.
  The design text under `openspec-kit2/` still says "roadmap item S";
  it changes only through a governed change.
- **Improvement packets:** scanned all ten active packets. Three bear
  on the session interface: `bugs/kit-work-return-across-worktrees`
  (the self-return), `features/title-close-and-resume-job-workers` and
  `bugs/persist-isolated-review-results`. The design text already
  names the first two as inputs to command `session`. None is adopted
  or changed by this update; Sa's Change Initiate dispositions them.
  The other seven are unrelated.
- **Review:**
  - **Entry:** automatic.
  - **Coverage:** bounded.
  - **Rigor:** Focused, in the same context.
  - **Stage 1:**
    1. **Nothing of S is lost.** Each clause of the former S outcome,
       boundaries and proof is in Sa or Sb. No finding.
    2. **Dependencies.** Sa needs C3a, B3 and P, all done, and no action
       command. Sb needs Sa and C3b. C4, C5 and R2 named S and now name
       Sb, which itself needs Sa, so no item can start early. No
       finding.
    3. **The survey's place.** It is planning input for Sa, read-only,
       and its catalogue lives in the change. It adds no item. No
       finding.
    4. **Item sufficiency.** Sa is usable alone: a session can start,
       reach, wait for and close another through `osgk session`. Sb is
       not usable without C3b, which its dependencies say. No finding.
  - **Stage 2:** no correction. The update is stable.

## C3 split and the hosted-project test environment (2026-11-18)

- **Source:** Change Initiate for item C3 (target
  `planning-action-commands`), which found the item too large for one
  change. The item's own boundary sends that case here.
- **Owner confirmation:** "AGREE to split" (2026-11-18), with the
  question "should it simulate a hosted project?" about the test
  environment; then "approve." on the previewed update. The preview
  recommended the local route, and the answer named no branch for
  release, so `change/weight-design-catalogue` is kept.
- **Why split:** the two parts have different risks and proofs. C3a
  depends on harness behaviour the adapter table marks "documented, not
  proven"; for example, Pi documents `PI_SESSION_ID` for shell commands,
  and the planning session did not have it. C3b's risk is agent
  behaviour on the cards and Git correctness. LC1 and LC2 need only the
  label command and the static rules. C3b can then be planned on proven
  facts, and S can start after C3a.
- **Simpler option shown and not chosen:** keep C3 as one change. It
  would be about twice the size of C2, which took six Plan Review rounds.
- **Why a hosted project:** a snapshot of this repository carries the
  framework's design, the roadmaps and the changes that planned v2. A
  test agent could read how it is expected to behave. Earlier runs
  deleted folders and searched for leaks.
- **Base:** local `main@0e0e4262d`, which is 74 commits ahead of
  `origin/main@2c949aa19`. C2 and W2 were integrated locally with no
  push.
- **Waived, not passed:** the published default base and the
  publication of this update. The owner chose the local route. The
  update is merged into local `main` and not pushed.
- **Changes in `roadmap.md`:**
  1. A new Source direction entry records the split and the hosted
     project.
  2. The principle "The v2 test environment" says the checkout is built
     from a snapshot of a real hosted project, with v2 installed as a
     project receives it and none of the kit's own history.
  3. Item C3 becomes C3a (the v2 session) and C3b (planning action
     commands and route commits). C3's outcome, boundaries and proofs are
     divided between them and none is dropped. C3a gains C2's gaps G9 and
     G15 and W2's CR5. C3b gains G3, G8, G14 and G17 and the owner's
     once-per-session revisit.
  4. The order, the item 44 (e) row and each later item's dependencies
     name C3a or C3b.
- **Not changed:** the objective, the cutover line, and every other
  item's outcome. The entry of 2026-11-18 that re-cut the sequence into
  thirteen changes stays as history.
- **Review:**
  - **Entry:** automatic.
  - **Coverage:** bounded.
  - **Rigor:** Focused, in the same context.
  - **Stage 1:**
    1. **Nothing of C3 is lost.** Each clause of the former C3 outcome,
       boundaries and proof is in C3a or C3b. No finding.
    2. **Dependencies.** C3a needs no action command; C3b depends on
       C3a; S depends on C3a only; C4, E and R2 name C3b. No finding.
    3. **The test environment principle.** "Real ideas, plans and
       changes, replayed there" still holds, for the hosted project. R2's
       unbroken run happens in the same environment. No finding.
  - **Stage 2:** Stable.
- **Validation:** `git diff --check` and a local link check.

This record grants no implementation, planning or other lifecycle authority.

## Item W1 completion reconciliation (2026-11-18)

- **Source:** Change Complete of `weight-design-catalogue`
  ([archive](../../../openspec/changes/archive/2026-11-18-weight-design-catalogue/)),
  merged as `origin/main@baea776cf`, which marked W1 Done. Two inputs
  needed roadmap decisions: the change's recommendation on the cutover
  cost rule, and its proposal's "Notes for the Roadmap Develop lane".
- **Owner confirmation:** "Appprve" (2026-11-18). This approved three
  things: the cost rule recommended below, the edits below with review
  and publication, and the release of `change/adopt-placement-decision`.
- **Simpler option shown and not chosen:** keep "no worse than v1 on
  cost". W1's projection already fails it on instruction bytes (650,277
  against 374,911), so it would block cutover or force cuts to the rules.
- **Base:** `origin/main@baea776cf`.
- **Changes in `roadmap.md`:**
  1. A new Source direction entry and the edited cutover line and C7
     boundaries state the new cost rule. Cost must be no worse than v1's,
     or carry a stated premium that the owner accepts for a named
     benefit. It is judged class by class, by W1's method.
     Correctness and authority handling stay "no worse".
  2. A new paragraph under the item 44 table: every item that builds a
     command makes the command print what the card leaves out, and
     removes its "Not built yet" paragraph (W1, design D5 and D6).
  3. W1's outcome now matches what was delivered: the baseline came from
     an improvement capture, the budget is a growth limit compared with
     the baseline, and the designed limit for a small change is
     provisional until W2.
  4. W2 renders cards in the once-per-session form, builds helper `rule`, and
     runs the live comparison of the three delivery options. It takes the
     rest of its input from W1's `w2-input.md`. Its boundary now names
     the `Intent` to `Summary` rename as a second design-text exception.
  5. C3 builds the record of which rules each session was given in full,
     and decides how the static rule text reaches `AGENTS.md`.
- **Improvement packets:** none is used, edited or given a disposition.
- **Overlap:** C2 is in delivery as `build-ledger-layer`, which is waiting
  on W1. This edit changes no file of that change. Its plan picks up the
  command-printing paragraph through its own update route.
- **Sequence, dependencies and objective:** unchanged.
- **Review (2026-11-18):** automatic entry from Authoring at `a516c4a3d`.
  Coverage was bounded and the rigor Focused, in the authoring context.
  Every figure, quote and assignment was checked against the archived
  change (`cutover-cost-recommendation.md`, `w2-input.md`, `design.md`
  D3 and D12, `openspec-kit2/docs/card-weight.md`), and every link
  resolves. There were two findings, both corrected:
  - RW1: W2's renderer cannot itself know what a session was given. The
    text now says W2 renders the once-per-session form and that the
    record is C3's.
  - RW2: W1's method compares more than tokens (requests, the largest
    request, compactions). "Class by class in tokens" became "class by
    class".
  The recheck found no new defect. **Result:** stable.

## Item P completion reconciliation (2026-11-18)

- **Source:** Change Complete of `adopt-placement-decision`
  ([archive](../../../openspec/changes/archive/2026-11-18-adopt-placement-decision/)),
  merged as `origin/main@8e92a4ed2`, which marked P Done. Its proposal's
  "Notes for the Roadmap Develop lane" carried three material points.
- **Owner confirmation:** "Approve and release" (2026-11-18), to the three
  edits below with review, publication, and the release of
  `change/adopt-remaining-drafts` (`6cd37c1d`; deleted, verified).
- **Simpler option shown and not chosen:** fix C3 only and keep the other
  two as notes here. It would leave the draft question without an owning
  item.
- **Base:** `origin/main@8e92a4ed2`.
- **Changes in `roadmap.md`:**
  1. P's outcome names the branch `archive/change/<name>`, as delivered
     (design D5), in place of "a Git reference kept outside the branch list".
  2. C3 builds `osgk session-label` and `osgk session`'s `read` and `find`
     operations; `session` has no `label` operation.
  3. C2 owns how the next action finds uncommitted idea and follow-up
     drafts under the ignored folders, with a matching proof line. The
     adopted text left it to conversion A1d, which is Done.
- **Overlap:** C2 is in planning as `build-ledger-layer` (Plan Review round
  1, owner decision on RF3 pending). This roadmap edit does not touch that
  change; its plan takes the point up through its own update route.
- **Sequence, dependencies and objective:** unchanged.
- **Review (2026-11-18):** entry automatic from Authoring at `42d0bb2c`;
  coverage bounded to the three edits; rigor Verification;
  context-integrated. Checked against the adopted text at the base:
  `framework.md` names `archive/change/<name>` (7 hits); `osgk session`
  has eight operations with no `label`, and `osgk session-label` is its
  own command; `follow-up`'s Kit source still leaves the draft question
  to A1d. `build-ledger-layer`'s proposal covers follow-up drafts in
  `list` but does not name idea drafts, so the C2 line adds scope there.
  The archive link resolves, and no other roadmap passage keeps the old P
  gloss or a `session` `label` operation. No finding. **Stable.**

## Weight review and the re-cut sequence (2026-11-18)

- **Source:** the owner's launch of Roadmap Develop on 2026-11-18: "I want
  the agent to review the final approved draft framework against the
  existing roadmap and determine the shortest possible path to cutover,
  while ensuring each change remains manageable. I continue to be
  concerned with the overall heaviness of the framework and how to
  implement helpers, facts and other strategies to mitigate. Would like
  advice on whether the framework earns its weight with comparative
  examples." It also carried Change Review round 1 Finding 2 of
  `adopt-remaining-drafts`: the before-cutover conditions of conversion
  handoff item 44 had no owning roadmap.
- **Owner confirmation:** "Agree. And then Send to opus 5.5 high for
  review" (2026-11-18), to the strategy as presented and its five
  decisions:
  1. the thirteen-change sequence;
  2. the Pi adapter, the live orchestration proof and a working `branch`
     move to after cutover;
  3. a card budget is a cutover condition, with the number set by W1;
  4. the front end stays read-only and does not ship to projects;
  5. publication after a stable review, and release of
     `change/adopt-remaining-drafts` (`6cd37c1d`) and
     `roadmap/action-framework-conversion` (`54b89361`).
     `change/report-only-ci` is kept: its local and remote tips differ.
- **Simpler alternative shown and not chosen:** keep the sequence and
  fold item 44 into existing items. It is two changes fewer, but every
  live run from C3 to C6 would use cards of 73 to 191 KB, and the cost
  test would come only at C7. A cutover of the planning half first was
  rejected because it needs a selector.
- **Base:** `origin/main` at `2c8bd6a5`. Local `main` at `f012f622` had
  diverged from it (one unpublished commit, `f012f6228`, and 105 commits
  behind); it was reported to the owner and left as it was.
- **Changes in `roadmap.md`:**
  - Source direction: the owner's decisions of 2026-11-18.
  - Principles: new principle "Weight is measured and bounded"; "Build
    only from adopted text" names W1 beside P.
  - Cutover line: the Paseo adapter with a static harness-name check in
    place of two adapters; the card budget and the complete catalogue;
    the live claims LC1, LC2 and LC4; the read-only front end; cost
    judged against W1's baseline. The Pi adapter, a working `branch`, the
    live orchestration proof and AD124 are listed after cutover.
  - Sequence: a stated order and a table that assigns each part of item
    44 to an item.
  - B3: the "Result used" note names S and the Pi adapter's new place.
  - P: gains the two label text fixes of item 44 (e).
  - New items W1 (weight design, catalogue, budget) and W2 (renderer,
    parser, checker).
  - C2: gains the ledger query, the chain reader, the ledger and
    follow-up facts and the `osgk follow-up` helper; now listed after P,
    W1 and W2, and still able to run alongside them.
  - C3: one command skeleton; the session label and admission; same-context
    routes only; proves LC1 and LC2; depends on W2.
  - New item S (session interface, Paseo adapter, planner session and
    launches), before C4; proves LC4.
  - C4, C5: launches go through the session interface; they depend on S.
  - New item E: B2 and B5 as one change, each with its own question, pass
    and fail; AD278 revisited after B5.
  - C6: gains follow-ups at the close and cleanup at integration.
  - R becomes R2: the routing adapter, related ideas and a planner
    session from a follow-up.
  - C9: the two decisions are recorded; what remains is the libraries,
    item 44 (a) and tests.
  - C7: dependencies and the cost boundary follow the new items.
  B3 gains a note; no Done item's outcome changes.
- **New support file:** [weight-assessment.md](weight-assessment.md), the
  measurements, the comparison with v1, the mitigations and the
  alternatives.
- **Not edited:** the conversion roadmap and its workspace, and the
  owner-configured models roadmap. That roadmap needs its own update to
  receive the Pi adapter, `branch` and the orchestration proof.
- **Improvement scan:** the ten active packets were compared.
  `optimize-harness-context-compaction` concerns compaction in the
  harness, which is related to card weight but is not used here;
  `persist-isolated-review-results`, `kit-work-return-across-worktrees`
  and `title-close-and-resume-job-workers` concern today's session helper
  and are input to S when it is planned. None is used or changed.
- **Review:**
  - **Entry:** automatic, from the Authoring handoff of commit `5970e79d`
    against `origin/main` at `2c8bd6a5`.
  - **Coverage and rigor:** effectively new; Deep.
  - **Stage 1:** isolated and read-only, on Opus 5.5 at high, at the
    owner's request (work session `rd-af-weight-review-20261118`, Paseo
    session `bb92e9e7`). Verdict: corrections needed, with 3 blocking and
    11 nonblocking findings. The reviewer reproduced the measurements and
    found every part of the former R, B2, B5, C9 and C2 to C7 carried or
    moved by the owner's decision. Its limits: it did not read all of
    `framework.md` or the conversion roadmap, and ran no live session or
    `check-server`.
  - **Stage 2:** the presiding session checked each blocking finding and
    N1, N3, N6 and N10 against the cited source. All fourteen are
    accepted and fixed inside the approved sequence of thirteen items:
    - **B1 (accepted):** C3 checked the label and ran admission before S
      built `osgk session`, and P removes the label-file fallback. C3 now
      builds the command's `label`, `read` and `find` operations with the
      adapter parts they need; S builds the rest.
    - **B2 (accepted):** "No Pi adapter" contradicted the adopted Paseo
      adapter, which keeps the label and profile in the Pi session. After
      cutover now means the Pi adapter as a harness of its own; the
      Pi-session storage is built in C3 and S.
    - **B3 (accepted):** W1 was to adopt the held words that today's
      check refuses, so its proof could not pass. W1 now records their
      final wording, and W2 changes the parser and checker and adopts
      them. The Q10 words change which coverage decides fresh or same,
      so the owner confirms them in W1.
    - **N1:** the principle now says each rule's full text reaches a
      session once, and W1 names the admission re-showing and the
      `Applies: linked` reconciliation.
    - **N2:** S carries the launch model and approval rule. Only the live
      proof of a multi-session orchestrated sequence is after cutover,
      as the owner's decision 2 said; the capability stays.
    - **N3:** W1 states the rule for a `Ref` to a helper not yet built.
    - **N4:** C2's W1-defined parts wait for W1; C2 builds the publishing
      of `ideas`.
    - **N5:** E says where a failure's fix goes.
    - **N6:** AD125 is recorded as open; no acceptance record disposes
      of it.
    - **N7:** C9 proves the server stays out of the release payload and
      removes the unreachable write code; C7 keeps it out.
    - **N8:** W2's live runs are in a scratch clone; LC1, LC2 and LC4
      have a bar of 3 of 3; P proves the fallback is gone; C3's first
      idea needs no new research; S measures what it improves.
    - **N9:** W1, C3 and S each have a split clause.
    - **N10:** `weight-assessment.md` corrects the rules share (about 65%
      to 90%), the standards total (369 KB), the card range, names the
      eight cards and adds the uncounted v1 costs. The conclusion, two to
      six times v1, stands.
    - **N11:** the stale wording is fixed: "launcher of record", the Pi
      extension, the front-end paths, the five decisions, the reason P
      precedes W1, "then R" in `b1-design-inputs.md`, and the note about
      B3.
  - **Bounded recheck in the presiding session:** each fix matches its
    finding and source; the order and the thirteen items are unchanged;
    the item 44 table agrees with the items; the roadmap organization
    test, the local link check and `git diff --check` pass. No new
    defect was found. Stable.

This record grants no implementation, planning or other lifecycle
authority.

### Owner feedback after publication (2026-11-18)

- **Entry:** human. After the update was published at `b29c6be1`, the
  owner questioned moving the live orchestration proof to after cutover:
  "Need to prove that all the session pass off and orchestration
  infrastructure and processes work." Asked whether the Pi adapter and
  `branch` stay after cutover, the owner answered: "I think we decided
  to keep using paseo as the session management core w pi adaptor and
  future compatibility w Claude."
- **Stage 2:** accepted. Each pass-off was proven in its own item, but
  no proof ran the whole chain in one run, and custom orchestration
  stayed in force with no live run. The reason given for deferring it,
  that v1 has no equivalent, does not show it works.
- **The second answer is not a new decision.** The owner corrected the
  presiding session, which had recorded it as a reading to be confirmed:
  "in the session management design session we changed from pi as the
  session engine with a paseo projection layer to using paseo as the
  orchestration engine with pi as the underlying harness." That is the
  decision of 2026-11-16, already in the adopted design. The roadmap's
  2026-11-16 entry now says so in those terms, the separate 2026-11-18
  entry is removed, and the principle "Move things upstream" matches.
  Nothing in the sequence changes: the Paseo adapter with its Pi side
  is built before cutover (C3 and S).
- **Changes in `roadmap.md`:** source direction records both statements;
  the cutover line requires one unbroken run from `idea.intent` to
  `change.complete` and one owner-prescribed orchestrated sequence; the
  after-cutover list drops the orchestration proof and names the Claude
  Code adapter; S's boundary matches; R2 gains flexible orchestration,
  the two proofs and a split clause. The order and the thirteen items
  are unchanged.
- **Bounded recheck in the presiding session:** the changes match the
  feedback; R2 depends on C3, S and C6, and C6 on C5, so every action
  exists when the unbroken run is made; the organization test, the link
  check and `git diff --check` pass. Stable.

## Placement decision and item P (2026-11-17)

- **Source:** the owner's choice of option 3 after an independent
  assessment of where ideas and changes live in Git ("ok i choose option 3.
  please switch to roadmap develop. this must be planned and implemented as
  part of the action framework roadmap. i want the proposed roadmap update,
  once i have approved, to be reviewed by fable 5.2 medium."). The
  assessment was made under improvement capture
  `idea-and-change-git-placement`; no packet was written, and its substance
  is kept in [placement-decision.md](placement-decision.md).
- **Owner confirmation:** "approve roadmap + cleanup" (2026-11-17) of the
  update below, with authoring, a review by Fable 5.2 at medium,
  publication and cleanup, and the release of three merged branches. The
  simpler alternative, folding P's text edits into C3 with no new item, was
  shown and not chosen: C2 and R build from the same text, C3 is already
  large, and Q2 to Q9 would have no clear owner.
- **Base:** `origin/main` at `03d40b79`. Local `main` held one unpublished
  commit (`857752ab`), left as it was.
- **Step 0 cleanup:** the owner released
  `change/account-for-mechanics-and-code` (`eaccd818`),
  `change/design-planner-session-and-launches` (`902e4356`) and
  `change/execute-skips-full-check` (`2058b76a`); each was removed.
  `change/report-only-ci` (local and remote tips differ) and
  `change/adopt-remaining-drafts` (active) were kept.
- **Changes in `roadmap.md`:**
  - Source direction: the owner's placement decision of 2026-11-17,
    linking to the support file.
  - Principle "Build only from adopted text": a design change decided after
    adoption is adopted by its own item before the items that build it.
  - New item P, "Where ideas and changes live in Git": design text only,
    after conversion A4b and before C3 and R. It adopts the decision and its
    conditions, restates principle 15 and the infrastructure requirements,
    and decides Q2 to Q9 again with the owner.
  - C2: storage also follows P (reads change branches; drafts kept off the
    default branch; guarded and retried commits to `ideas`), as a bounded
    update if C2 comes first.
  - C3: depends on P; `change.propose` creates the change's branch and
    worktree; its proof checks that a new change puts no commit on the
    default branch and leaves the primary checkout untouched.
  - R: depends on P.
  - The sequence note says P was added on 2026-11-17.
  No other item, Status or order changes.
- **New support file:** [placement-decision.md](placement-decision.md),
  the options, criteria, evidence, conditions and revisit points.
- **Not edited:** the conversion roadmap and the active change
  `adopt-remaining-drafts`, which records Q2 to Q9 as waiting on this
  decision.
- **Improvement scan:** none of the ten active packets is used or changed;
  none concerns where ideas or changes live in Git.
- **Review:** a read-only review pass by Fable 5.2 at medium, at the
  owner's request (work session `rd-af-p-review-20261117`), of commit
  `0cbf89ed` against `origin/main` at `03d40b79`. The session stopped at the
  weekly model limit, was resumed by the owner, and returned. Verdict:
  stable, with no blocking finding and six nonblocking ones. The presiding
  session checked each against its cited source:
  - **N1, N2 (accepted):** `placement-decision.md` point 1 claimed option 1
    "roughly quadruples direct commits"; it adds about 540 to 680 against
    about 30, and the whole history more than triples. The mean is now
    given as 5 to 7 with its counting caveat, and the direct count as
    about 30.
  - **N3 (accepted):** P now says where the Q2 to Q9 answers are recorded,
    and that the conversion workspace's `HANDOFF.md` item 44 is answered by
    P and left as written, within P's boundary.
  - **N4 (not acted on):** no item names the builder of the archive ref for
    a withdrawn change. Items build from adopted text, so R builds it once P
    adopts it; naming it in R is an edit to another item and is left to the
    owner.
  - **N5 (accepted):** C3's proof now says the test checkout's default
    branch gets no commit and its primary checkout's branch, index and
    tracked files are unchanged (untracked idea drafts are expected). C2's
    proof gains the change-branch reader and the retried guarded commit.
  - **N6 (partly accepted):** P glosses the old-tip guard, B3's method and
    the archive ref; C2's Dependencies name P; point 3's heading now reads
    "Option 1 delays the fork only briefly". Adding P to C7's dependencies
    is an edit to another item and is left to the owner; C7 reaches P
    through C3 and R.
  - **Bounded recheck in the presiding session:** each fix matches its
    finding and source, no new contradiction was found, `git diff --check`
    is clean, and no Status, order or other item changed. Stable.

## Conversion design reconciliation after A6b (2026-11-17)

- **Source:** the conversion roadmap's "A6b completion reconciliation
  (2026-11-17)" record, published at `main@4e74b1c2`, listed what this
  roadmap must change now that A6a and A6b are delivered and Paseo stays as
  one adapter. The owner said "Continue" to this update.
- **Owner confirmation:** "Appprove" (2026-11-17) of the eight changes
  below, with authoring, publication and cleanup, and a review pass by
  Fable 5.2 at medium. The simpler alternative, fixing only the Paseo
  sentences, was shown and not chosen.
- **Base:** `main` at `4e74b1c2`. Step 0's cleanup inventory listed no
  candidates.
- **Changes in `roadmap.md`:**
  - Source direction: one entry for 2026-11-15, 2026-11-16 and after A6b's
    audit, linking to the conversion roadmap's source direction and saying
    which 2026-10-28 entries it changes (per-message scope check, session
    management in Pi, session index and fork, "today's tools keep working"
    only until cutover).
  - Principles: "Move things upstream" now matches the conversion roadmap
    (Paseo a display layer until cutover, one adapter after it); new
    principle "Simplest design first; no governance in harness extensions".
  - Cutover line: one harness-neutral session interface with Pi and Paseo
    adapters; focus without a hook; the A6a and A6b parts in place of the
    session index and fork; "Pi-native creation only if B3 fails" removed,
    since B3 passed; B6's return left to the owner-configured models
    roadmap.
  - B3: a "Result used" note that the Paseo-launcher fallback no longer
    applies.
  - C3: "launch interface" becomes "session interface".
  - C4: the separate execution approval is replaced by the acceptance
    preview (A6b departure D6); its proof changes to match.
  - R: renamed "Routing, follow-ups and sessions" and rewritten from the
    delivered A6a and A6b designs, with the Paseo adapter first and its
    gaps proven, the Pi adapter, no stored index and no hook. Its proof
    replaces "no launch uses Paseo" with the kit running through the Pi
    adapter alone and no rule or command text naming a harness. H-X2 is
    recorded as an open question.
  - C7: the migration rule covers sessions running under today's helper.
  No Status, dependency or order changes. C5 builds from the adopted text
  and is not edited.
- **Not edited:** the owner-configured models roadmap, which gets its own
  update (item 7: closing through Paseo archive behind `close`, the control
  panel and the Paseo plugin idea, B6). Model selection is separate.
- **Improvement scan:** none of the ten active packets is used or changed.
- **Review:** a read-only review pass by Fable 5.2 at medium, at the
  owner's request (work session `rd-af-review-20261117`), of commit
  `d51476f7` against `main@4e74b1c2`. Verdict: corrections needed, with 2
  blocking and 12 nonblocking findings. The presiding session checked each
  one against its cited source and accepted all of them. Each was fixed
  inside the approved scope:
  - **B1:** C4's proof required execution, which C4 does not build. It now
    proves the "plan passed" route with no owner stop and the acceptance
    preview, and a "plan only" plan ending at held. Starting execution is
    proven in C5.
  - **B2:** R's second route kind is now "hand the work to another session,
    which returns to its caller", with resume as the default, and a reset
    either a fresh session or a branch (`sessions.context`, departure D5).
  - **Nonblocking:**
    - R lists all nine session operations (N1).
    - R's routing adapter uses the delivered target kinds and adapter
      items A1 to A6 (N2).
    - The Paseo adapter carries today's recovery rules, the held note's
      third point (N3).
    - Its two gaps and the archive proof are stated separately (N4).
    - The cutover line accepts `branch` or its written fallback (N5).
    - R's Boundaries say its execution and completion parts are proven
      once C5 and C6 exist, with no dependency change (N6).
    - The source entry says what replaces "the workflow for related
      ideas" (N7), where the cleanup direction is recorded (N8), and the
      first form of fork (N9).
    - B3's note says no session index is stored (N10).
    - "Reuse today's helpers" limits the Pi extension to what A1d keeps
      (N11).
    - Wording and form (N12).
  - **Bounded recheck in the presiding session:** each fix matches the
    finding and its source, no new contradiction was found, `git diff
    --check` is clean, and no Status, dependency or order changed. Stable.
  - **Not acted on here:** the reviewer's observation that C5 ("The
    supervisor ticks tasks") predates the 2026-11-15 execution decisions.
    C5 builds from adopted text and is reviewed after A4b adopts.

## C1 reconciliation (2026-11-03)

- **Source:** Change Complete for
  [runtime-renderer-parser-checker](../../../openspec/changes/archive/2026-11-03-runtime-renderer-parser-checker/)
  (published at `8c84121b`) continued its material consequences here. The
  input was Human Acceptance 1 in its `findings.md`: S1, S2 and S3.
- **Owner confirmation:** "yes" (2026-11-03) of the C2 and C3 edits below,
  with authoring, review, publication and cleanup. The simpler alternative,
  recording S1–S3 only in the C1 archive, was shown and not chosen.
- **Base:** `main` at `8c84121b`.
- **Changes:** C2 gets an input on pre-filling headers and headings (S1). C3's
  outcome fills the fact slots (S3), and its proof tests the missing step
  legend (S2). C1's Done status came with the change. No item, order,
  dependency or boundary changes. T1–T5 belong to the Notes-move change, which
  is not a roadmap item, and are not recorded here.
- **Improvement scan:** no active packet covers S1–S3. No packets are used.
- **Review:** automatic entry, bounded coverage, Verification rigor in the
  same context, of the authoring commit. Stage 1: S1, S2 and S3 match the
  C1 `findings.md` Human Acceptance 1 entry (S1 recommends yes, S2 names H5's
  removed step legend, S3 names the fact and open-items slots). The C3 outcome
  already lists the open-items block, so S3 adds only the fact slots. The edits
  change no Status, Dependencies, order or link, and the C1 archive link
  resolves. No findings. Stage 2: Stable.

## H7 moved to C1 (2026-11-03)

- **Source:** conversion A3 (`answer-conversion-open-questions`, archived
  at `openspec/changes/archive/2026-11-03-answer-conversion-open-questions/`)
  moved H7 to C1 (conversion STATUS decision log 2026-11-02 (11): "H7
  (structured serving) moves to C1"). This roadmap still sent H7 to
  conversion A3 and A4a.
- **Owner confirmation:** "Approved" (2026-11-03) of the B1b and C1 edits,
  with authoring, review, publication and cleanup.
- **Base:** `main` at `3efb4a55`.
- **Changes:** B1b's boundary sends H7 to C1. C1's outcome includes the H7
  decision. No item, order or dependency changes. `b1-design-inputs.md` is
  a dated input snapshot and is left unchanged.
- **Improvement scan:** no active packet covers H7. No packets are used.
- **Review:** bounded, context-integrated, of `4a39ffb0`. The H7 move matches
  the conversion STATUS decision. C1's "tooling only" boundary still holds,
  because deciding H7 is design, not an action command. B1b is Done, so only
  its H7 pointer changed, with the reason. No Status, Dependencies or link
  changed. No findings. Stable.

## B1b inputs (2026-10-29)

- **Source:** Change Complete for
  [runtime-card-efficiency](../../../openspec/changes/archive/2026-10-29-runtime-card-efficiency)
  (merged at `d4482d6a`) continued its material consequences here. The
  input was report section 6.
- **Owner confirmation:** "Ok Appprve" (2026-10-29) of the C1, C3 and B2
  edits, the proportional row 3 wording as proposed, and authoring, review,
  publication and cleanup. The owner added one limitation: H1 is proven only
  for a clear request, and a vague request must still get as many
  conversational stops as clarifying the objective needs.
- **Changes (`6141f8a3`):** C1 gets a B1b input list (adopt H1, H6, H5; the
  H1 limitation; H2, H3, H4 as layout choices; the row 3 rule) and its card
  proof names the card B1b accepts. C3 gets the H3 result and a vague-request
  run in its proof. B2 gets compaction as a re-entry form. No item, order or
  dependency changes; B1b's Done status came with the change.
- **Review:** automatic entry, bounded coverage, Verification rigor in the
  same context. Stage 1: every claim matches the B1b report (sections 1, 3, 4
  and 6); the owner's limitation is carried to C1 and tested in C3's proof;
  the report link resolves. No findings. Stage 2: Stable.

## Principle correction (2026-10-29)

- **Owner direction:** the owner pointed out that the approval principle
  added at `de6aff3f` was meant to match the existing design, not to be a new
  one. They approved the correction with "Yes", including publication and
  cleanup.
- **Changes:** the principle now says the runtime enforces the existing
  `planning.protected-meaning` rule. The matching paragraph in
  `b1-design-inputs.md` says the same. No item, order or proof changes.
- **Review:** automatic entry, bounded coverage, Verification rigor in the
  same context. Stage 1 confirms that the wording matches `framework.md`'s
  rule and the conversion roadmap's A3 input. No findings. Stage 2: Stable.

## B1 inputs (2026-10-28)

- **Source:** Change Complete for
  [runtime-hand-rendered-card-run](../../../openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run)
  (merged at `099a5507`) continued its material roadmap consequences here.
  The input was report sections 5 to 7 and evidence 3.4.
- **Owner confirmation:** the owner approved the protected-strategy preview
  in conversation on 2026-10-28 ("Approve"). The approved sequence:
  - the approval principle becomes a roadmap principle; the detailed
    guidance goes to conversion A3 and A4a as input; v1 is not changed here;
  - a new item, B1b (card efficiency): first the card fixes for rows 3 and
    15, then H1, H6, H3, H5, H4 and H2, one at a time; H7 is excluded;
  - B1b depends on B1, can run alongside B3, and gates C1's card layout; H3
    also feeds C3;
  - the design questions are recorded on C1, C2, C3 and R, and in
    [b1-design-inputs.md](b1-design-inputs.md) for conversion A3, A4a and
    A6; C1's proof wording carries a note that it may change.
  The approval did not cover publication or cleanup.
- **Simpler sequence compared:** fold phase 2 into C1, with no separate
  experiment. Rejected because C1 would choose the layout without compliance
  evidence, and H1 concerns the wording of actions, which C1 does not own.
- **Improvement scan:** none of the active packets
  (`add-bounded-cheap-classifier`, `cross-platform-line-endings`,
  `domain-packs`, `optimize-harness-context-compaction`) is used. No packet
  effects.
- **Unchanged:** B1, which is marked Done; the cutover line; the other
  items' outcomes and order.
- **Review:**
  - **Entry:** automatic.
  - **Coverage:** bounded.
  - **Rigor:** Focused, in the same context.
  - **Stage 1:**
    1. **Cutover reach.** B1b is not on the cutover line. A failed
       hypothesis keeps B1's layout, so cutover does not depend on B1b
       passing. C7 depends on B1b through C1. No finding.
    2. **Ownership.** No conversion-roadmap text is edited. Its inputs are
       recorded here for that roadmap's own update. No finding.
    3. **Consistency with the source.** The order, the two card fixes, H7's
       exclusion and the routed questions match report sections 5 and 7. No
       finding.
  - **Stage 2:** Stable.

## Routing, session and scope correction (2026-10-28)

- **Owner direction and approval:** given in conversation on 2026-10-28.
  - Routing must be seamless from cutover.
  - A per-message scope check replaces the integrity binding.
  - Session management moves upstream into Pi.
  - The escalation ladder comes after cutover.
  - The owner then said: "I agree with all of your recommendations. Please
    go ahead."
- **Base:** `main` at `ec105fad`, which includes the matching conversion A6
  correction.
- **Changes:**
  - **Source direction:** the owner direction above is recorded.
  - **Principles:** a new principle, "Move things upstream".
  - **Cutover line:** automatic route handoffs and the scope check are added
    as needed before cutover. The escalation ladder, the inbox and
    conditional Pi-native creation are added to the after-cutover list.
  - **B3:** adds the Pi-native creation test. Its result chooses the launch
    backend.
  - **C3 to C6:**
    - Every route hands off automatically through today's `session-launch`.
    - The proofs include no manual handoff step.
  - **R:** now builds five parts. The two new parts are the launch interface
    and the per-message scope check. It also gains:
    - a matching proof;
    - a split rule in case it is too large for one change.
  - **C7:** automatic handoffs must need no more owner steps than v1's.
- **Review:**
  - **Entry:** automatic.
  - **Coverage:** bounded.
  - **Rigor:** Focused, in the same context.
  - **Stage 1:**
    1. **Building before A6 is adopted.** C3 to C6 hand off before
       conversion A4b adopts A6's launch design. This keeps the rule that
       the runtime builds only from adopted text, because they use the
       current kit's existing `session-launch` helper as it is. R later
       moves them behind A6's interface without changing the routes. No
       finding.
    2. **Consistency with the conversion roadmap.** B3's fallback, R's five
       parts and the after-cutover list match conversion A6 and its cutover
       line at `ec105fad`. No finding.
    3. **Promotion rule.** v1's automatic handoffs are the baseline, so
       seamless routing is part of the cutover bar, not an extra. No
       finding.
  - **Stage 2:** Stable.
- **Validation:** the roadmap organization test, a local link check and
  `git diff --check`.

This record grants no implementation, planning or other lifecycle authority.

## Review: reconciliation after C7a's completion (2026-11-26)

- **Entry:** automatic, from Change Complete of `cutover-proof` (archived; `main` merge `c2c5c5aa8`). Owner "Yes" to the two wording fixes. Owner "1": build on the pending O1 addition (`eca290158`, `bc65bdff9`) and publish it with these fixes.
- **Coverage and rigor:** `bounded`, Verification, context-integrated. The target is commit `66da4f096` (after merging `main` at `f5e4ab7f4`).
- **Checks:**
  - C7a, Fixes group 2: the line now says that a plain `2>&1` is accepted and that cards stay in parts. This matches the archived design D8 and the owner's Plan Review round 1 decision.
  - K2, "Why it is needed": now says that both kits committed the archive on the change branch before integration stopped. This matches the C7a results: v1's local merge came later, on the owner's grant.
  - No priority, sequence, dependency, boundary or outcome changed. `git diff --check` is clean.
- **Findings:** none. **Result:** stable.
