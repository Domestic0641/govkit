# Migration rule for work in flight (draft for C7b)

**Status: a draft for roadmap item C7b (governed cutover).** This document is a support document of change `cutover-proof` (design D19). It is not normative and nothing applies it. C7b's own change confirms, revises or replaces it, and the owner's promotion decision (Change Review's acceptance of `cutover-proof`) comes first. Where the rule says "default", it is the choice made when the owner does not choose; the owner's choices are always open.

**Sources.** Roadmap `action-framework`, item C7b, "Outcome" (the four kinds of work below, quoted in each section's heading note); the comparison (`comparison.md`, "Results": promotion rule **not shown**, because run `u` stopped at `integrate`, cause fixed in task 8.4; recommendation: do not promote on this evidence, repeat the v2 run once the fix is accepted); `openspec-kit2/docs/cutover-adapter.md` (A1 target kinds, A2 entry actions, A6 the label, A7 launches). If the owner's decision is not to promote, none of this runs.

**Lists below** are the state of the source checkout when this draft was written (2026-11-26). C7b re-reads each inventory at cutover with the command given; the lists here are examples of the shape, not the inventory.

## 1. Active improvement packets

Rule (C7b: "each active improvement packet becomes an idea or is closed with its content traced"). Under v2 an improvement is an idea left at its intent (A1).

- **Inventory at cutover:** `ls improvements/bugs improvements/features` (each folder is one packet; `improvements/archive/` holds dispositions already made and is not touched). Today: 1 bug (`persist-isolated-review-results`) and 8 features (`add-bounded-cheap-classifier`, `area-based-test-selection`, `cross-platform-line-endings`, `domain-packs`, `guard-bulk-rewrite-commands`, `live-check-design-lessons`, `optimize-harness-context-compaction`, `title-close-and-resume-job-workers`).
- **Default:** becomes an idea at its intent: the packet's content is the idea's intent and research, the packet folder moves to `improvements/archive/` with a disposition that names the idea.
- **Owner choices, per packet:** become an idea (default); close as no longer wanted or already done, with the reason in the disposition; keep under v1 until its work is finished, when the packet is already tied to a change in flight (section 3).
- **Trace:** the disposition keeps the packet's path and last commit, the idea slug, and any evidence files copied in full. No content is dropped: a closed packet stays readable in the archive.

## 2. Active roadmaps

Rule (C7b: "each active roadmap becomes a sequence or is finished first").

- **Inventory at cutover:** `ls roadmaps` less `archive`. Today: `action-framework`, `action-framework-conversion`, `owner-configured-models-toward-automated-lifecycle-handoffs`, `test-suite-standards`.
- **Defaults:**
  - `action-framework`: its post-cutover items O1, O2 and O3 become v2's first sequence, and they do not hold up C7b. Its done items stay as the record.
  - `action-framework-conversion`: all items are done; it is archived as realized through its own Roadmap Develop run (C7b names this), before the old skills are retired.
  - any other roadmap: becomes a sequence on an idea whose intent is the roadmap's objective, items carried over with their order and dependencies; an item already delivered is recorded as done, not replayed.
- **Owner choices:** per roadmap, become a sequence (default), or be finished first under v1 when it has an item that is half-done and v1's route is the shorter way to finish it.
- **Trace:** each roadmap's file path and last commit are written into the sequence's first record; the roadmap folder stays reachable (archived, not deleted), as the roadmap's principle "Keep the trace to the original kit" requires.

## 3. Changes in flight

Rule (C7b: "each change in flight is finished under v1 first or converted").

- **Inventory at cutover:** `git branch --list 'change/*'` and `ls openspec/changes` less `archive`. Today, at this branch's tip, `openspec/changes` (less `archive`) holds only `cutover-proof` (this change); `carry-v1-changes` is archived there (`openspec/changes/archive/2026-11-26-carry-v1-changes/`). The `change/*` branches are `cutover-proof`, `carry-v1-changes` (finished; its branch is kept), `pass-offs-proven-live` and `report-only-ci`: the last two are branches whose change folders are not on this tip, so they are listed as branches, not as folders. `cutover-proof` is archived before C7b starts, since C7b depends on its acceptance.
- **Default:** finish under v1 first. A change whose plan is reviewed and whose delivery is near done is finished and archived with v1's workflows; C7b starts when none is left, or when the owner names the ones that stay.
- **Converted:** a change the owner chooses to convert, or one whose plan is not yet reviewed, is converted: the change is re-entered at v2's `change.propose` (A2) from an idea carrying the change's intent, its plan files are carried as the idea's research and the first plan draft, and its branch and worktree are kept until the v2 plan replaces them. A converted change loses nothing v1 recorded: its v1 ledger and review records stay in the branch history and are cited by the first v2 record.
- **Owner choices:** finish first (default for a reviewed plan), convert (default for an unreviewed plan), withdraw (closed with a trace, A5).
- **Trace:** per change, the branch tip at cutover and the route taken, listed once in the cutover change's evidence.

## 4. Sessions running under today's helper

Rule (C7b: "each session running under today's helper at cutover is closed, or continues behind the session interface's Paseo adapter. The finished sessions that today's helper left open are listed once for the owner's release.") A7 names `osgk session` as the replacement for the helper.

- **Inventory at cutover:** the Paseo listing of the project's workspaces and agents (`paseo ls`, as `session-handoff.mjs` reads it), each session classed as running, waiting on the owner, or finished and left open.
- **Defaults:** a finished session left open is listed once for the owner's release, never closed by the cutover itself. A session waiting on the owner is closed after its work is traced into a record (a handoff packet or a follow-up) unless the owner says it continues. A running session finishes its turn first; one the owner wants to keep continues behind the Paseo adapter (the same agent, now reached through `osgk session`), with its label set (A6) at the next turn.
- **Owner choices, per session:** release (default for finished ones), close after tracing, continue behind the adapter.
- **Trace:** one list of the sessions found, their class, and what was done to each, in the cutover change's evidence.

## 5. Projects with v1 installed

C7b's outcome also states a way for projects that already have v1 installed to move to v2. This draft does not specify it: the comparison tested one project's checkout, not the move of an installed kit. C7b's plan must state it, with the same four sections for the project's own work in flight, before the old skills are retired.

## 6. What this draft does not decide

- Whether to promote at all (the owner's decision after the comparison's results; the results recommend not promoting on this evidence).
- The GitHub policy read that a local bare origin cannot answer (round 8: an improvement record, not part of this rule).
- Any change to v2 after the comparison is frozen: it is a change to v2 under C7b's rule.
