# Action framework conversion: roadmap review

## Current baseline

The roadmap was confirmed, reviewed and published on 2026-10-28. Closed
episodes are in the [review history](review-history/README.md).

## A1d widened to code and tests (2026-11-10)

- **Source:** after A1d was published, the owner asked whether anything
  else like helpers was missed. The agent found that the conversion read the
  kit's standards, skills and specs but hardly its code or tests. The owner
  approved a read-only inventory ("Approve"), then the explained widening
  of A1d with publication after stable review ("Approve").
- **Base:** `main` at `e497b488`.
- **Inventory (read-only, file counts in the conversion ledgers and the
  design):**
  - Pi extension (`.openspec-kit/pi/package/extensions/index.ts`): the
    Governance reminder (`context` hook) is in one ledger and not in the
    design; the progress guidance, compatibility check and session-state
    reset hooks appear in neither.
  - The extension's 12 failure codes (19 entries with cause-specific
    variants) and five recovery classes: two codes
    (`native-timeout`, `native-interruption`) appear in ledgers, none in the
    design.
  - `.openspec-kit/lib/`: `governance-qualification`, `local-residue`,
    `governed-workspace`, `line-endings`, `pi-trust` and `pi-version`
    appear in neither; `integrate`, `branch-cleanup`, `session-handoff` and
    `agent-action-runtime` are named, mostly without their rules.
  - Tests: 34 test files, 539 tests; none is compared with the drafts.
  - Generated docs under `.openspec-kit/docs/generated/`: never mentioned.
  These counts come from a text search and show where to look; A1d does the
  step-by-step accounting.
- **Changes in `roadmap.md`:** A1d becomes "Account for every mechanical
  step and code-held behaviour", with three directions: steps to helpers
  (as published), code to design (each guard, hook, failure code with its
  recovery class and code-only rule gets a rule, helper, runtime guard or
  owner-approved drop), and tests to drafts (each test file matched to a
  covering rule or helper, or recorded as a gap). It may split through a
  roadmap update into steps and code, then the tests pass. Its proof adds
  that every failure code `draft-execute-workflow`'s completion run hit maps
  to a home in the design. Dependencies, boundaries and A4b are unchanged.
- **Runtime roadmap:** unchanged. A1d's results reach it through A4b; no
  runtime item already built or in progress is affected.
- **Improvement scan:** none of the eight active packets is used or
  changed.
- **Review:** automatic entry from Authoring commit `be89d69e`; bounded
  coverage; Verification rigor, context-integrated. Stage 1 checked that
  only `roadmap.md` and `review.md` changed, that A1d matches the approved
  widening, and the inventory's figures against the source. One finding:
  the record said 18 failure codes; the extension's recovery table holds 12
  distinct codes, 19 entries with cause-specific variants, and the five
  recovery classes named. Stage 2 accepted it and Authoring corrected the
  figure. Recheck: counts match `FAILURE_RECOVERY` in
  `.openspec-kit/pi/package/extensions/index.ts`. Result: stable.

## Helper audit item A1d (2026-11-10)

- **Source:** after A1b's completion, the owner asked whether the process
  finds the mechanical helpers that Change Complete needs, then worried that
  the A1a and A1b drafts missed helpers too. The agent recommended naming
  helpers during conversion and building them in the runtime roadmap. The
  owner directed the revision ("Ok revise e" [sic]) and approved the
  explained item, sequence, publication and cleanup: "Approve and clean up
  the leftovers".
- **Base:** `main` at `27b297db`.
- **Changes in `roadmap.md`:**
  - new item A1d, "Name a helper for every mechanical step": an inventory
    that names each fixed-procedure step in the thirteen actions and the A6
    design to an existing command, a fact and its helper, an existing H item
    in `openspec-kit2/docs/rule-mechanics.md`, or a new H item, with held
    step rewrites for A4b. It depends on A1c and A6, builds no helper and
    changes nothing under `openspec-kit2/`. Its proof replays
    `draft-execute-workflow`'s Change Complete run;
  - A4b depends on A1d as well and updates `rule-mechanics.md`'s helper list
    from A1d's inventory, still adoption only;
  - the concurrency table's Late row reads "A1d, then A4b".
- **Alternative considered:** folding the audit into A1c. Rejected: A1c
  would reach back into adopted actions and the A1a and A1b drafts and
  would have to wait for A6.
- **Runtime roadmap:** unchanged. It already reuses or extends kit helpers
  item by item; A1d's H list gives it named build requirements once adopted.
  No runtime item already built or in progress is affected. Runtime C4, C5
  and C6 depend on conversion A4b, so their start now also waits for A1d;
  all three are Proposed.
- **Improvement scan:** none of the eight active packets is used or changed.
  `cross-platform-line-endings` mentions a shared helper, but for line-ending
  normalisation, which is unrelated.
- **Review:** automatic entry from Authoring commit `ee628b4b`; bounded
  coverage; Verification rigor, context-integrated. Stage 1 checked that only
  `roadmap.md` and `review.md` changed, that A1d matches the approved
  description, that `rule-mechanics.md` was last changed on 2026-10-28
  (`0d58f305`), and that neither the review nor the execute draft cites it.
  One finding: the record left out that runtime C4 to C6 now also wait for
  A1d. Stage 2 accepted it and Authoring added the sentence. Recheck: the
  runtime roadmap's C4, C5 and C6 each list "conversion A4b" as a
  dependency and are Proposed. Result: stable.
- **Cleanup:** the owner released the five leftover branches listed at step
  0. Removed: `change/draft-review-workflow`,
  `change/session-handoff-work-return` and
  `roadmap/owner-configured-models-toward-automated-lifecycle-handoffs`
  (with its worktree). Kept by the command:
  `change/proportional-fresh-context-review-routing` and
  `change/require-live-agent-behaviour-checks` (divergent local and remote
  tips). `change/draft-execute-workflow` was not listed and is kept (its
  Paseo worktree).

## S2 model comparison and distiller row (2026-11-09)

- **Source:** the owner asked to record the blind S2 model comparison as
  roadmap support and for advice on structuring A1b and later items
  (2026-11-09, "Please record the evidence in the roadmap as support. Also,
  advise on what the findings mean for how to structure the
  draft-execute-workflow and future items in the roadmap…"). The owner
  approved the explained content, sequence, publication and cleanup:
  "approve and remotve the branches."
- **Base:** `main` at `d4fadebb`.
- **Changes:**
  - new support:
    [`evidence/2026-11-09-s2-model-comparison.md`](evidence/2026-11-09-s2-model-comparison.md),
    with both assessors' reports copied unedited;
  - `conversion-process.md`: the distiller row names Fable 5.1 at high,
    with Opus 5.5 at high only when Fable is unavailable; an evidence
    paragraph with its consequences (compaction limits kept, no routine
    second assessor, advice for A6); adjustment 5, the consistency check in
    the distiller sitting and the audit.
- **Roadmap items:** `roadmap.md` is unchanged. Change plans take their
  models and sitting rules from `conversion-process.md`. A1b
  (`draft-execute-workflow`, in delivery) needs no change: its S2 ran on
  Fable high and its S3 prompt already repeats the consistency check.
- **Improvement scan:** `optimize-harness-context-compaction` is related
  (host compaction) but kit-wide. It is unused here and unchanged. No other
  active packet concerns distiller models or the S2 sitting.
- **Review:** automatic entry from Authoring commit `22f2ffb3`; bounded
  coverage; Verification rigor, context-integrated. Stage 1 checked each
  claim in the evidence file against the two reports: the verdicts and
  confidence, R255, R154a, the `reviewer-dispatch` held item, the
  `change.write` route, `reach: none`, the self-contradicting example and
  the round-count disagreement all match. One finding: the record left out
  where the assessors judged the Opus output better. Stage 2 accepted it
  (fairness of the evidence) and Authoring added that paragraph. Recheck:
  the added text matches the reports (assessor 2 §4, assessor 1 §3 item 4).
  Result: stable.
- **Cleanup:** the owner released the 56 merged branches the step 0
  inventory listed without worktrees. All 56 were removed. Kept by the
  command: `change/draft-execute-workflow` (not merged),
  `change/draft-review-workflow` (current worktree),
  `roadmap/owner-configured-models-toward-automated-lifecycle-handoffs`
  (worktree, another roadmap), and
  `change/proportional-fresh-context-review-routing` and
  `change/require-live-agent-behaviour-checks` (divergent local and remote
  tips).

## A4a completion reconciliation (2026-11-03)

- **Source:** Change Complete for `adopt-planning-frame-change-drafts`
  (archived at
  `openspec/changes/archive/2026-11-03-adopt-planning-frame-change-drafts/`,
  merged as `main@50a12a98`) found three differences between the accepted
  delivery and the roadmap. The owner said "approve" to the recommendation:
  the A4a corrections, item 43 named on A1a, A1b and A4b, and a roadmap
  workspace through publication. The runtime roadmap's C1 share of item 43
  ((b), (c) and (e)) is left for a later, separate update.
- **Base:** `main` at `50a12a98`.
- **Changes:**
  - **A4a:** the "Adopted improvement" line says the tasks-template part
    landed as `change.write`'s documentation duties and the template file is
    left to A1b and C1 (item 43 (b)). A new line records that the ten merged
    rules stay `draft` until the intended behavioural outcomes are achieved
    (owner, Human Acceptance 1).
  - **A1a:** takes item 43 (a).
  - **A1b:** takes item 43 (b).
  - **A4b:** takes item 43 (d).
- **A4a status:** marked Done by Change Complete in the merged commit.
- **Improvement scan:** four active packets mention the action framework
  (`cross-platform-line-endings`, `domain-packs`,
  `optimize-harness-context-compaction`, `add-bounded-cheap-classifier`).
  None covers item 43, the tasks template or the merged rules' status. No
  packets are used.
- **Review (Verification, context-integrated):** checked each added line
  against its source: HANDOFF §c item 43 (a), (b) and (d) with their "Takes
  it" lines, the change's proposal Origin on the tasks template, and Human
  Acceptance 1 in its `evidence.md` for the ten rules. Checked that no
  Status, Dependencies, heading or link changed and that no other strategy
  text changed. No findings. Stable.

## A3 completion reconciliation (2026-11-03)

- **Source:** Change Complete for `answer-conversion-open-questions`
  (archived at
  `openspec/changes/archive/2026-11-03-answer-conversion-open-questions/`,
  merged as `main@4d8df8f0`) found three differences between the accepted
  delivery and the roadmap. The owner said "Ok approve" to the
  recommendation: the full update, item 14 split across A1a, A1b and A4a,
  and a roadmap workspace through publication. The runtime roadmap's B1b
  and C1 H7 text is left for a later, separate update.
- **Base:** `main` at `4d8df8f0`.
- **Changes:**
  - **A3:** a "Moved at delivery" line. H7 went to the runtime's C1, and
    HANDOFF §c item 14 went to A1a, A1b and A4a.
  - **A4a:** takes HANDOFF §c item 42 (stops only where a step's `Stop`
    field permits) and item 14's shared-rule part.
  - **A1a and A1b:** take item 14's review and execute parts.
- **A3 status:** marked Done by Change Complete in the merged commit.
- **Improvement scan:** four active packets mention the action framework
  (`cross-platform-line-endings`, `domain-packs`,
  `optimize-harness-context-compaction`, `add-bounded-cheap-classifier`).
  None covers items 14 or 42 or H7. No packets are used.
- **Review:** bounded, context-integrated, of `dcc61bbd`. Checked each moved
  item against its source: HANDOFF §c item 42 ("Takes it: A4a"), item 14
  ("Takes it: A1 (review, execute) and A4") and STATUS decision log
  2026-11-02 (11) ("H7 (structured serving) moves to C1"). Checked that no
  Status, Dependencies, heading or link changed and that no other strategy
  text changed. No findings. Stable.

## A2 completion reconciliation and review models (2026-11-02)

- **Source:** Change Complete for `clean-planning-mapping` (archived at
  `openspec/changes/archive/2026-11-02-clean-planning-mapping/`, merged as
  `main@ec916216`) found audit-rerun items that the delivery left "for A3 or
  A4a" but no item named. The owner said "Approve roadmap develop". On the
  planner's model assessment, the owner chose to record it "just … for this
  roadmap", with no kit-wide improvement packet.
- **Base:** `main` at `ec916216`.
- **Changes:**
  - **A3:** also covers audit-rerun PA20, PA32 and PA33.
  - **A4a:** fixes frame G62's heading (PA35) and planning Part A G17 and
    G21 (`review.sequence`) before adoption.
  - **Conversion process:** a lifecycle review Stage 1 row in the model table,
    and a sentence putting review effort at Plan Review. Evidence: in A2, Plan
    Review Stage 1 (Opus 5.5 medium) found five defects, one of them costly,
    while Change Review Stage 1 (Fable 5.1 high) found three small residues
    that a direct comparison would also find.
- **A2 status:** marked Done by Change Complete in the merged commit.
- **Improvement scan:** no packets are used.
- **Review:** bounded, context-integrated. Checked that each added item exists
  in `audit-rerun.md` (PA20 line 460, PA32 479, PA33 480, PA35 487) and in the
  archived evidence's "Left for A3 or A4a"; that the model row does not
  contradict item 36 (Sonnet still never used); and that no other strategy
  text changed. No findings. Stable.

## Kit drift rule and A0 (2026-11-02)

- **Owner direction and approval:** the owner asked how to bring kit commits
  made since the conversion started into scope safely, then said "Ok please
  proceed" on the recommendation and "Approve" on the exact strategy text,
  including publishing and cleanup. For models, the owner prefers the lowest
  viable model, starting from the host defaults.
- **Base:** `main` at `37586baa`.
- **Evidence:** 295 commits and 15 archived changes since `fdc4dc43`. The
  planning sources changed in two files (4 lines each). The frame sources
  changed most: `governed-work` (170 lines), `harness-workspaces` (146),
  `operations-and-handoffs` (60), `governed-review` (56), helpers (29) and
  `model-roles.yaml` (7). The review, execute and complete skills and specs
  also changed but have no ledgers yet.
- **Changes:**
  - **Source direction:** the owner's 2026-11-02 direction is recorded.
  - **Principles:** a new principle, "Track the kit as it moves".
  - **A0:** a new first item that moves the checkpoint to current `main`,
    with a drift register for every archived change in the range.
  - **A2:** depends on A0 instead of A5.
  - **A1a to A1c:** pass 0 reads the sources at the item's base and takes
    A0's held entries.
  - **A4b:** a final drift sweep before adoption.
  - **Concurrency table:** "Start" becomes A5, then A0.
  - **Conversion process:** a "Kit drift" section, plus A0 and the A4b
    sweep in the open-item table.
- **Models:** A0 uses Opus 5.5 at medium for the converter and Opus 5.5 at
  high for the audit. These are the lowest the model table allows (item 36
  rules out the `worker` tier for conversion sittings). The host `planner`
  default, Opus 5.5 at low, ran this roadmap edit.
- **Improvement scan:** the active packets `add-bounded-cheap-classifier`,
  `cross-platform-line-endings`, `domain-packs` and
  `optimize-harness-context-compaction` are unrelated. No packets are used.
- **Unchanged:** the objective, the cutover line, the other items' outcomes,
  dependencies (other than A2's) and proofs.
- **Review:** automatic entry, bounded coverage, Focused rigor in the same
  context.
  - **Stage 1:** (1) The concurrency table's "After A5: A2 and A3" row
    contradicted A2's new dependency on A0: a finding. (2) A4a still waits
    on A0 through A2. (3) A6 takes the frame drift through A0's register, so
    its inputs need no edit. (4) A1b and A1c inherit A1a's pass-0 rule
    through "As A1a". (5) The new links resolve.
  - **Stage 2:** finding (1) accepted and corrected in Authoring: the row
    now reads "After A0: A2 (A3 can start with A0), then A4a". The bounded
    recheck found no new defect. Stable.

## B1 design inputs (2026-10-29)

- **Source:** the runtime's B1 run
  ([runtime-hand-rendered-card-run](../../openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run)),
  through the runtime roadmap's
  [B1 design inputs](../action-framework/b1-design-inputs.md).
- **Owner approval:** "Approve" (2026-10-28) for this follow-up. The owner
  then pointed out that the approval principle is not new: it is the
  existing `planning.protected-meaning` rule (and v1's planning standard).
  The revised strategy, approved with "Yes" (2026-10-29), adds no new
  principle.
- **Changes:**
  - **A3:** an "Input from B1" bullet: apply the existing protected-meaning
    rule to `idea.intent` (the decision boundary for objectives and one
    stop), plus the other A3 and A4a questions, including H7.
  - **A4a:** a note that its proof wording may change to the card the
    runtime's B1b accepts.
  - **A6:** a related-targets view as an input.
  - **Concurrency table:** B1b is added after B1.
- **Unchanged:** items, order, dependencies, boundaries and proofs. No
  improvement packets are used.
- **Review:** automatic entry, bounded coverage, Focused rigor in the same
  context.
  - **Stage 1:** (1) No redesign: each addition is an input or a note. (2)
    A3's boundary still sends questions needing new design to their owning
    item. (3) The wording matches the runtime roadmap's corrected principle.
    No findings.
  - **Stage 2:** Stable.

## Routing, session and scope correction (2026-10-28)

- **Owner direction and approval, given in conversation on 2026-10-28:**
  - Routing must be seamless from cutover, in the same context or a fresh
    one.
  - The per-turn binding exists to catch the owner redirecting outside the
    frame.
  - Session management should move from Paseo into Pi, as part of a general
    rule to move things upstream.
  - Escalation should climb to higher models with retries, and ask the owner
    beyond a set point.
  - The owner then approved all recommendations: "I agree with all of your
    recommendations. Please go ahead."
- **Base:** `main` at `8422cbb6`.
- **Changes:**
  - **Source direction:** the four points above are recorded.
  - **Principles:** a new principle, "Move things upstream", is added.
  - **Cutover line:** two items move before cutover:
    - automatic route launches through one launch interface, with the
      session metadata entry;
    - the per-message scope check.
  - **After cutover:** the list now reads:
    - the escalation ladder and inbox;
    - Pi-native session creation, only if B3 fails it;
    - the session graph and panel;
    - the isolated-review tuning.
  - **A6:** renamed, and it now has six parts:
    - the session metadata entry (a label, not a binding), alongside the
      session index and fork;
    - automatic route launches;
    - the per-message scope check, which replaces the integrity binding,
      with confirmation that admission covers its protection.
    A6 also gains a baseline input (today's handoff helper, model roles and
    Pi extension), a proof case for launch and scope, and a split rule in
    case it is too large for one change.
- **Review:**
  - **Entry:** automatic.
  - **Coverage:** bounded.
  - **Rigor:** Focused.
  - **Isolation:** same context.
  - **Stage 1:**
    1. **Duplicated list.** The after-cutover list repeated the older one.
       **Corrected** to one list.
    2. **Consistency with the runtime roadmap.** The runtime roadmap's B3,
       R, C3 to C6 and cutover line must carry the matching changes. That is
       the next, separately committed correction under the same owner
       approval. Not a finding here.
    3. **Overlap.** The escalation ladder, inbox, graph and panel stay
       outside A6, as the revised owner-configured models roadmap's items.
       No finding.
  - **Stage 2:** Stable.
- **Validation:** the roadmap organization test, a local link check and
  `git diff --check`.

## A5 completion reconciliation (2026-10-28)

- **Owner direction and approval:** after Change Complete archived
  `bootstrap-openspec-kit2`, the owner said "Action those now" and, on the
  proposed edit set, "Approve". The approval covered publication to `main`
  after a stable review. It excluded the `osgk-design` prose in the
  owner-configured models roadmap, which is a separate collection.
- **Base:** `main` at `e628eea5`.
- **Changes (A5 and the draft paragraph only):**
  - **Outcome:** describes the sorted result and the read-only front end.
  - **Dependencies:** drops "the preparation in `osgk-design` is done".
  - **Boundaries:** states what happened: history kept as
    `archive/osgk-design`, service repointed, `osgk-design` deleted.
  - **Draft and handoff paragraph:** past tense, now at the workspace paths.
  - The Status line was set to Done by Change Complete.
- **Review (Verification, context-integrated):** each added fact was checked
  against the change's `evidence.md`, the `vps-infra` registration and the
  deleted source. Priorities, sequence, dependencies and other items are
  unchanged. No finding. Stage 2: stable.

This record grants no implementation, planning or other lifecycle authority.
