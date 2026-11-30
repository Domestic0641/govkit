# Action framework conversion: roadmap review

## Current baseline

The roadmap was confirmed, reviewed and published on 2026-10-28. Closed
episodes are in the [review history](review-history/README.md).

## A4b completion reconciliation (2026-11-18)

- **Source:** Change Complete for `adopt-remaining-drafts` (archived at
  `openspec/changes/archive/2026-11-18-adopt-remaining-drafts/`, merged
  as `main@85b167f0`) marked A4b Done. A4b was the last item, so every
  item is Done, which is a material consequence. The completion continued
  into Roadmap Develop. The owner was offered two options: record that
  the objective is realized and keep the collection in place, or move it
  to `roadmaps/archive/` now with every inbound link. The owner chose the
  first, with its review and publication, with "Approve" (2026-11-18).
- **Base:** `main` at `85b167f0`. Step 0's cleanup inventory kept
  `change/adopt-remaining-drafts` (the completing session's worktree) and
  `change/report-only-ci` (its local and remote tips differ). No release
  was named.
- **Change in `roadmap.md`, the Completion section only:** two list
  items. The first records the objective as realized, with the archived
  change, the merge and the partly met live proofs (LC3 proved; LC1, LC2
  and LC4 handed to the runtime before cutover). The second keeps the
  collection in place and names why. No item, Status, dependency,
  boundary, proof or order changes.
- **Reason corrected after the owner's decision:** the option put to the
  owner said `openspec-kit2/bin/framework-server.mjs` still reads
  `workspace/`. That was read from an older checkout; at the base it does
  not. The decision stands on the other references, which the roadmap
  names: the runtime roadmap, `AGENTS.md`, the documentation map, the
  `openspec-kit2` README and `docs/roadmap-as-idea.md`, and two
  improvement packets.
- **Not changed here:** round 1 of A4b's Change Review (Finding 2) found
  that the before-cutover conditions in `workspace/HANDOFF.md` item 44
  have no roadmap that owns them, and recommended a Roadmap Develop run on
  `action-framework`. That stays with the owner; this record only cites
  item 44.
- **Improvement packets:** none is used or changed.
- **Review (Verification, context-integrated, at `34c57400`):** checked
  that all twelve items carry a Done Status, that the archive link
  resolves, that `main@85b167f0` is the merge of the change, and that the
  live-proof results and item 44 (e) match the archived `findings.md` and
  `workspace/HANDOFF.md`. Checked that only the Completion section of
  `roadmap.md` and this record changed, with no item, Status,
  dependency, boundary, proof or heading change, and that `git diff
  --check` and the roadmap-organization test pass. No finding. Stable.

## A1d completion reconciliation (2026-11-17)

- **Source:** Change Complete for `account-for-mechanics-and-code`
  (archived at
  `openspec/changes/archive/2026-11-17-account-for-mechanics-and-code/`,
  merged as `main@8705c0c5`) marked A1d Done and found one material
  difference. A4b's Outcome names, with their exact text, the held items it
  adopts from A6a and A6b, but not A1d's held items in
  `workspace/drafts/mechanics.mapping.md`. It names A1d only for the helper
  list in `rule-mechanics.md`. The completion continued into Roadmap
  Develop. The owner approved the proposed sentence, its review,
  publication and the removal of this roadmap's branch with "Appprhe"
  (2026-11-17), after the explanation and the option of changing nothing.
- **Base:** `main` at `8705c0c5`. Step 0's cleanup inventory kept
  `change/account-for-mechanics-and-code` (the completing session's
  worktree), `change/design-planner-session-and-launches` and
  `change/execute-skips-full-check` (no release named) and
  `change/report-only-ci` (its local and remote tips differ).
- **Change in `roadmap.md`, item A4b's Outcome only:** one sentence. A4b
  adopts the 78 items marked held among H-M1 to H-M88, with their exact
  text, and not the 10 withdrawn ones. The count is that of the file at
  this base. No Status, dependency, boundary, proof or order changes.
- **Not added:** the narrowing of A1d's replay proof that the owner
  accepted at Human Acceptance (J37: RP10, RP16 and RP17 of the cost
  record have no home, and no helper for session cost totals is added).
  It is recorded in the A1d archive and in
  `workspace/conversion/mechanics/for-owner.md`, and changes no item.
- **Improvement packets:** none is used or changed.
- **Review (Verification, context-integrated, at `376628b1`):** checked
  the count against `workspace/drafts/mechanics.mapping.md` at this base:
  88 items H-M1 to H-M88, 78 marked `(held)` and 10 `(withdrawn)`. Checked
  that the file calls its items text "A4b can adopt", and that A4b's
  Outcome named no H-M item before. Checked that only the one A4b sentence
  and this record changed, with no Status, dependency, boundary, proof or
  heading change, and that `git diff --check` and the
  roadmap-organization test pass. No finding. Stable.

## A1d gains facts and observations (2026-11-17)

- **Source:** before starting A1d, the owner asked that it identify every
  observation and fact each action and step needs, look at where existing
  helpers and code already make observations, and go through all the new
  drafts for facts that should have an observe step. The owner approved
  the proposed update with "Appprve" (2026-11-17), with its review,
  publication and cleanup, and the Change Initiate launch for A1d after it.
- **Base:** `main` at `88a696a3`. Step 0's cleanup inventory kept
  `change/design-planner-session-and-launches` (this session's checkout)
  and `change/report-only-ci` (its tip is not on `main`).
- **Changes in `roadmap.md`, item A1d only:**
  - The outcome has four directions instead of three. The new one, "Facts
    and observations", lists every fact in `framework.md` and every draft
    with an observer (an existing command or library function, or a new
    H item), matches each observing helper to the facts it can supply, and
    holds drafted observe steps or fact definitions for A4b.
  - "Why here" says that `framework.md` defines eight facts, each with its
    observer, and that the drafts have not been checked for facts they read
    without one.
  - The split clause names the likely split: facts, observations and steps
    to helpers first, then code and tests.
  - The proof also checks that every fact the replayed run used maps to a
    defined fact and its observer.
  No Status, dependency or order changes. The runtime roadmap is not
  affected: it already builds from what A4b adopts.
- **Model guidance for A1d (owner discussion, not a roadmap rule):** Fable
  5.2 at medium for scope and judgment (the planner, Stage 2 of reviews),
  and Opus 5.5 at high for the long inventory work and Stage 1 checks. Set
  per launch; changing `model-roles.yaml` defaults stays with the separate
  model-selection follow-up.
- **Improvement scan:** none of the active packets is used or changed.
- **Review (Verification, context-integrated, at `290b4b72`):** checked
  the edit against the owner's request (facts and observations for every
  action and step, existing observing helpers and code, and the drafts'
  missing observe steps); counted the facts in `framework.md` (eight
  sections under "# Facts", each with "Observed by"); checked that only
  A1d changed, with no Status, dependency or order change, that the split
  clause and proof read with the new part, and that `git diff --check` and
  the roadmap-organization test pass. One finding, fixed before this
  record: the first wording said `framework.md` defines 32 facts and that
  the drafts use many more without definitions; the count included
  commands and profiles, and the drafts claim was unchecked. Stable.

## A6b completion reconciliation (2026-11-17)

- **Source:** Change Complete for `design-planner-session-and-launches`
  (archived at
  `openspec/changes/archive/2026-11-17-design-planner-session-and-launches/`,
  merged as `main@92b5c6fc`) recorded material differences between the
  accepted design and this roadmap: departures D1 to D7 of
  `workspace/drafts/sessions.mapping.md`, above all D7, Paseo kept as one
  adapter. The completion continued into Roadmap Develop. The owner said
  "Yes and cleanup" to continuing with this roadmap first, and "Appprve" to
  the explained update, its publication after a stable review and the
  removal of this roadmap's branch.
- **Base:** `main` at `92b5c6fc`. Step 0's cleanup removed one merged
  branch that the owner released, `change/host-test-lock-contract` at
  `3a7e3c6e`. The change branch `change/design-planner-session-and-launches`
  is kept while its session runs.
- **Changes in `roadmap.md`:**
  - **Source direction:** a new entry, "Owner, 2026-11-16, after A6b's
    audit", quotes the owner's two messages on Paseo and replaces "No
    Paseo after cutover" for the kit after cutover.
  - **The cutover line:** launches go through the session interface with
    adapters for Pi and for Paseo, and no rule depends on a harness.
  - **Move things upstream:** "After cutover the kit does not use Paseo"
    becomes "no rule depends on Paseo; it is one adapter".
  - **A6b:** a "Delivered differently" note lists departures D1 to D7, the
    primary-checkout placement, and what is held for A4b, the runtime and
    the owner. The Outcome text is kept as the item's record.
  - **A1d:** Paseo-dependent parts of today's kit move into the Paseo
    adapter for the owner's installation.
  - **A4b:** adopts H-S1 to H-S30; only the adapter tables name Paseo; its
    "adoption only" boundary admits A6b's three exceptions (the
    always-on live proof, the conditional state line, and the owner's
    decision on sessions that share the primary checkout).
- **Not edited: the two other roadmaps.** Their own Roadmap Develop
  updates follow. The note on the runtime roadmap in "The kit after
  cutover" below is corrected by D7 in these parts:
  - **R:** builds the session interface with the Pi adapter and the Paseo
    adapter. It builds the Paseo adapter first, from today's helper, and
    proves its gaps: `branch`; a session placed in its target's workspace
    while it works in a change's worktree; and that archiving a target's
    workspace leaves the primary checkout untouched. Its proof drops "a
    check that no launch uses Paseo"; in its place, no rule or command text
    names a harness, and the kit runs through the Pi adapter alone.
  - **Principles and source direction:** the same Paseo sentence as this
    roadmap's.
  - **The owner-configured models roadmap, item 7:** sessions may still be
    closed by archiving their Paseo workspace, behind the interface's
    `close`. The control panel takes the owner's messages 2 to 4 (one list
    of ideas and changes by repository, then target, then planner session,
    with a drill-through to the sessions), and the owner names "a paseo
    plugin or something" as one way to provide it. Whether the Paseo panel
    spike returns is that roadmap's decision.
  - Model selection, the owner's follow-up from Human Acceptance, is not
    part of any of these updates.
- **Improvement packets:** all ten active packets were scanned by name and
  purpose. None is used or changed. The three A6b inputs
  (`title-close-and-resume-job-workers`, `kit-work-return-across-worktrees`,
  `optimize-harness-context-compaction`) stay in place for today's kit.
- **Review (Verification, context-integrated, at `8b668489`):** checked
  each added line against its source: the owner's messages 5 and 8 word
  for word against the held note in `sessions.mapping.md`; departures D1
  to D7 there; the primary-checkout placement and the cleanup of the local
  default branch in `drafts/sessions.md` (`sessions.planner-session`,
  "Where planner actions run"; `sessions.launches`, "Where a session runs")
  and the decided row in "Held for others"; H-S1 to H-S30 and the A4b
  rows of "Held for others" (the always-on set, the state line, the
  shared primary checkout); and the Paseo tables (`close`, L6, L7 and the
  two gaps) for the notes on the other roadmaps. Checked that no Status,
  Dependencies or heading changed except this new record, that every
  relative link and the anchor into `sessions.mapping.md` resolve, and that
  `git diff --check` is clean. No finding. Stable.

## The kit after cutover: harness-neutral sessions and flexible orchestration (2026-11-16)

- **Source:** while A6b's Change Initiate was being started, the owner
  said that the whole roadmap designs the kit after cutover; that Paseo
  stays in use until cutover and not after ("I wanna have a Harness Neutral
  session interface"); and that the framework must accommodate any
  orchestrated sequence of agents and models that best meets an intent,
  prescribed by the owner or designed by the agent ("we shouldn't be stuck
  with a default pattern"). The owner approved the explained update ("that
  all sounds good") and asked for a Fable review.
- **Base:** `main` at `2f451f54`.
- **Changes in `roadmap.md`:**
  - **Source direction:** an "Owner, 2026-11-16" entry records the three
    directions.
  - **The cutover line:** launches go through one harness-neutral session
    interface with Pi as its first adapter and no Paseo; flexible
    orchestration is added. "Pi-native session creation" and the Paseo
    panel spike leave the after-cutover list.
  - **A6b, Outcome:** launches go through the session interface, with
    today's handoffs as the baseline; "One small harness adapter" becomes
    "A harness-neutral session interface" with its operations; a new part,
    "Flexible orchestration".
  - **A6b, Boundaries:** no dependence on any harness display; one
    interface with Pi as the only adapter designed in full; design only,
    with the interface's live proofs left to the runtime.
  - **A6b, proof:** paper replays of real sessions from today's kit,
    adding a real orchestrated sequence and a check that no operation names
    Paseo or something only Pi has.
- **Not edited: the runtime roadmap.** Its own Roadmap Develop update,
  after A6b, must change these parts of `roadmaps/action-framework/roadmap.md`:
  - **Source direction** ("Today's tools keep working … Paseo interaction",
    the Paseo panel spike, "Session management moves from Paseo into Pi"):
    add the 2026-11-16 direction beside them.
  - **Principles:** the same Paseo sentence as this roadmap's "Move things
    upstream".
  - **The cutover line:** "one launch interface" becomes the harness-neutral
    session interface; "Pi-native session creation, only if B3 shows it
    cannot be built" moves before cutover (B3 passed); B6 is dropped.
  - **B3:** the fallback to "today's Paseo launcher" no longer applies.
  - **C3:** its launches through `session-launch` move off Paseo, through
    R, before cutover.
  - **R:** builds the full interface (start, return, wait or read, find,
    label, close) with the Pi adapter and no Paseo, and builds flexible
    orchestration. Its proof adds the live interface proofs A6b leaves to
    the runtime, a live orchestrated sequence, and a check that no launch
    uses Paseo. Its stale per-message hook, session index and fork are
    replaced by A6a's and A6b's designs.
  - **C7 (cutover):** the migration rule for work in flight covers
    sessions still running in Paseo at cutover.
  - **The owner-configured models roadmap:** its later revision drops its
    item 6 (Pi-native creation) and the Paseo panel spike of item 7, and
    closes sessions through the session interface, not by archiving them in
    Paseo.
- **Review (fresh Fable 5.2 at medium, read-only work session, owner
  "approve. use fable 5.2 medium."):** Not stable, with three blocking and
  eight non-blocking findings, all applied:
  - B1: "Move things upstream" now says Paseo is used only until cutover.
  - B2: A6b lists and redrafts adopted text that names Paseo, A1d classes
    what depends on Paseo, and A4b adopts the replacements.
  - B3: the runtime-roadmap note above lists every part to change.
  - N1: the "Simplest design first" principle names the session interface.
  - N2: the Source direction entry says what it replaces.
  - N3: the four limits on flexible orchestration the owner did not state
    are now A6b's proposals for the owner's decision.
  - N4: the plan-named model, model tiers and executor-level rule are named
    as defaults.
  - N5: the orchestration proof is traced on paper, and the proof list is
    one list.
  - N6: A6b gains a split clause.
  - N7: A1d's adapter line points at A6b's interface operations.
  - N8: the footer starts from the harness's own display, not Paseo's.
  A context-integrated recheck of each fix against its finding found them
  applied as proposed. Stable.

## Cleanup at every integration in A6b (2026-11-16)

- **Source:** after the A6a reconciliation, the owner said H-L1, the held
  cleanup-protocol follow-up, "needs to live in a roadmap related to the
  planning and implementation of the osgk action framework … otherwise will
  get lost". They approved A6b as its home ("sounds good"), widened it:
  whenever a branch is integrated, dead branches and other debris should be
  cleaned up, built into the new action framework, not only after Roadmap
  Develop as today. They left the exact placement to the agent.
- **Base:** `main` at `f29344d3`. No cleanup candidates beyond this
  roadmap's own branch.
- **Changes in `roadmap.md`:**
  - **A6b:** a new outcome part, "Cleanup at every integration": every
    route that integrates a branch ends with cleanup of the integrated
    branch, its worktree and other leftovers, removing what is released
    and listing the rest for the owner; it is also a third moment for
    orphaned follow-ups, amending A6a's two-moment rule, and covers
    proposed ideas that never align. New input: H-L1, A6a's cleanup
    moments and today's cleanup rules. New proof: a paper replay against
    a real completion and a real roadmap publication.
  - **The cutover line:** adds cleanup at every integration to the design
    needed before cutover.
- **Why A6b:** the leftovers come from the sessions, launches and
  worktrees A6b designs; A4b adopts only; the runtime roadmap builds from
  the adopted design.
- **Review (Verification, context-integrated):** checked the new lines
  against H-L1 in `routing.mapping.md`, the "Cleanup" paragraph of
  `drafts/routing.md` (two moments only), and the section "Assess and clean
  integrated residue" of the operations standard. Checked that no Status,
  Dependencies or heading changed and that links resolve. One finding,
  fixed before this record: the first wording said today's kit cleans up
  "mainly in Roadmap Develop", which overstated it, since `integrate`
  already removes a released integrated branch; it now says the sweep of
  other leftovers runs there. Stable.

## A6a completion reconciliation (2026-11-16)

- **Source:** Change Complete for `design-routing-follow-ups-and-focus`
  (archived at
  `openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/`,
  merged as `main@ab64a629`) recorded material differences between the
  accepted delivery and A6a's roadmap text (its `evidence.md` §17.6). The
  owner said "approve." to the proposed reconciliation, to listing H-X2 as
  an open question after cutover, to publication after a stable review and
  to releasing the listed merged branches, then "please clean up as well
  thanks".
- **Base:** `main` at `ab64a629`. Step 0's cleanup removed seven merged
  branches the owner released: `change/audit-tests`,
  `change/fix-archive-integration-tests`,
  `change/fix-runtime-extension-tests-remove-pause`,
  `change/fix-updater-preflight-handoff-tests`,
  `change/poll-long-running-isolated-reviews`, `change/run-each-tree-once`
  and the old `roadmap/action-framework-conversion` at `e1264680`, which
  this update recreated from the base.
- **Changes in `roadmap.md`:**
  - **The cutover line:** the A6a bullets name the project follow-up list
    and the two related-ideas rules in place of the operations across
    related ideas and the content-trace rule. "Also after cutover" adds
    H-X2, moving an active change under a new sequence, as an open
    question for the runtime's idea-relationship build.
  - **A6a:** a "Delivered differently" note lists the owner's decisions
    that replaced parts of its text (departures D1, D7, D12 and D13 of
    `workspace/drafts/routing.mapping.md`, the four placements of its
    "Placement rule", the trace table in `routing.close-with-a-trace`, the
    footer moved to A6b and the live tests held for A4b).
  - **A6b:** its inputs name the held items H-A6b-1 to H-A6b-8, with the
    owner's footer answer (H-A6b-7).
  - **A1d:** "Steps to helpers" takes H-A1d-1, the `osgk follow-up`
    helper's implementation.
  - **A4b:** takes the held items H-R1 to H-R20, H-A4b-1 to H-A4b-6 and
    C3-1 to C3-3, and the owner's Q14 answer. Its "adoption only" boundary
    admits the two held live proofs (H-A4b-3, H-A4b-4), and its final
    drift sweep places requirements that reached `main` after the ledgers,
    such as the two "not in ledger" lines A6a recorded.
- **A6a status:** marked Done by Change Complete in the merged commit.
- **Review (Verification, context-integrated):** checked each added line
  against its source: departures D1, D7, D12 and D13 and the placement rule
  in `routing.mapping.md`; held items H-A6b-1 to H-A6b-8, H-A1d-1, H-R1 to
  H-R20, H-A4b-1 to H-A4b-6, C3-1 to C3-3 and H-X2 there; for-owner Q14
  and its answer (design D11); the two "not in ledger" lines in the
  change's `evidence.md` (§12.5 and §17.2). Checked that no Status,
  Dependencies or heading changed and that both files' relative links
  resolve. One finding, fixed before this record: this entry first cited
  departure D6 for the four placements; the placements come from the
  placement rule, and D7 is the proposed-ideas departure. Stable.
- **Not a roadmap edit:** H-L1, the cleanup protocol for leftovers, is
  offered to the owner as a new improvement through Improvement Capture.

## Simplest design: A6 split into A6a and A6b (2026-11-15)

- **Source:** the owner asked which item comes next, how kit updates since
  the last review reach the conversion, and how routing, capture of ideas
  and evidence during work, working through one session, focus without the
  per-message hook, the other working modes and execution delegation can be
  made as simple as possible. The owner delegated the questions to Fable 5.2
  at medium ("now I'd like to delegate this to Fable 5.2 Medium"). After the
  report, the owner said "I approve everything" to its ten recommendations,
  to the follow-up timing (later by default, or now in a fresh planner
  session) and to Opus writing with a Fable review; added that the agent
  should raise follow-ups itself, from findings and feedback; and asked that
  OSGK be easy to port to Claude Code by keeping the Pi extension minimal,
  then narrowed that to "not a requirement" now. The owner approved the
  explained update with "Okay, I approve that", and asked for the review by
  Fable 5.2 at medium.
- **Base:** `main` at `86ac66b7`. Step 0's cleanup inventory listed no
  candidates.
- **Evidence:** [`evidence/2026-11-15-simplest-design-review.md`](evidence/2026-11-15-simplest-design-review.md),
  the design review copied unedited.
- **Changes in `roadmap.md`:**
  - Source direction: a 2026-11-15 entry records the decisions and names
    the earlier directions they change (the 2026-10-28 per-message scope
    check, now a static rule; 2026-10-28 fork, narrowed; session
    management in Pi, now Pi as the first adapter; Q7 points 1 and 2 of the
    execute owner answers; the 2026-10-18 control interface and the
    proposed "no relay agent" line, set aside until the inbox exists).
  - Principles: "Move things upstream" names the harness, not Pi; a new
    principle, "Simplest design first; no governance in harness
    extensions".
  - The cutover line lists follow-ups, focus without a hook, the session
    label, a fresh planner session from a follow-up and the one
    owner-facing planner session, in place of the session index, fork and
    per-message scope check.
  - A6 is replaced by A6a (routing, follow-ups, "approve and leave for
    now", next steps at completion, related-idea operations, the
    content-trace table, focus without a hook) and A6b (the planner
    session, route statements, questions through the planner, launches
    through today's helper, a new session from a follow-up, one small
    harness adapter). A6b depends on A6a. The per-message hook, the stored
    session index and a second launch backend are dropped. The planning
    lead as a design to extend is dropped; `planning-lead.md` stays only as
    superseded background. The runtime B1 related-targets view is no longer
    an A6a input: the related-ideas action reads summaries and sequence
    status.
  - Drift: no separate checkpoint item. A6a and A6b each apply the standing
    drift rule to the sources they read; A4b's sweep runs for every ledger
    from its own recorded base.
  - A1d depends on A6a and A6b, classes each part of the Pi extension as
    dropped, moved into an `osgk` command or kept in the Pi adapter (with a
    one-line Claude Code equivalent), and records the binding's failure
    codes and tests as retired with it.
  - A4b depends on A6a, A6b and A1d and carries the 2026-11-15 execution
    decisions into the adopted `change.execute`.
  - The concurrency table and the sequence heading are updated.
- **Alternatives considered:** a separate checkpoint item A0b before A6
  (rejected: nothing is adopted before A6, and A6 would repeat the move at
  its own base); a new `idea.capture` action (rejected: `idea.intent`
  already takes in findings with evidence); a `tool_call` guard on writes
  (rejected: it cannot see Bash and today's kit has none); the planner
  delegating directly to workers (rejected: it fills the owner-facing
  session with verification output). Each with its reasons in the evidence.
- **Runtime roadmap:** unchanged here. Its item R mirrors A6 and needs the
  same edit through its own Roadmap Develop run; this is recorded as a
  follow-up. No runtime item already built or in progress is affected.
- **Improvement scan:** none of the ten active packets is used, moved or
  archived. `title-close-and-resume-job-workers`,
  `kit-work-return-across-worktrees` and
  `optimize-harness-context-compaction` are cited as A6b inputs;
  `add-bounded-cheap-classifier` and `guard-bulk-rewrite-commands` as A6a
  inputs. The other five (`persist-isolated-review-results`,
  `area-based-test-selection`, `cross-platform-line-endings`,
  `domain-packs`, `live-check-design-lessons`) are unrelated to these
  items.
- **Review:** automatic entry from Authoring commit `61467893`; new
  coverage; Focused rigor. Stage 1 was isolated, as the owner asked: a
  fresh, read-only Claude Fable 5.2 session at medium thinking, reviewing
  against the approved explanation, its own earlier advice, the rest of the
  roadmap, readability and the record. It found no material finding and ten
  minor ones. Stage 2 accepted all ten:
  - F1 and F2, approved points not written: A6a and A6b say the proofs run
    in Pi only; the source direction and A6b say no session index is
    stored, and how the 2026-10-28 "track sessions and content by idea" is
    met.
  - F3: the cutover line no longer implies Pi-native session creation
    before cutover.
  - F4 and F5: this record now says the planning lead is dropped as a
    design to extend and kept as background, and that the B1
    related-targets view is no longer an A6a input.
  - F6: the closing list of follow-ups is also offered when work on an idea
    ends without a change, as the advice said.
  - F7: A4b applies the execution decisions as recorded decisions, names
    the tasks template, `change.write` and the `worker` profile, and keeps
    "revisited after B5".
  - F8: the Claude Code equivalent lines are A1d's only; A6b's proof checks
    that nothing outside the adapter names something only Pi has.
  - F9: the classifier packet is read only to confirm that the reserve
    reminder needs no classifier.
  - F10: A6a "can start now"; the meaning of references to A6 includes the
    source direction and gives the routing rows to A6a; A6b's inputs name
    design review items 2 and 7; the evidence header says only its title
    line was replaced; the infrastructure requirements path is written in
    full.
  Recheck (context-integrated, Verification): each correction is in the
  text as recommended and changes no strategy; links resolve; no other line
  changed. Result: stable.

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
  ([runtime-hand-rendered-card-run](../../../openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run)),
  through the runtime roadmap's
  [B1 design inputs](../2026-11-30-action-framework/b1-design-inputs.md).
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
