# Proposal: design routing, follow-ups and focus (A6a)

## Why

The action framework (v2) cannot cut over until routing, follow-ups and
focus have one agreed design. The conversion ledgers hold 384 rows as
`routing-layer:<topic>` with no destination. The 2026-11-15 design review
(`roadmaps/action-framework-conversion/evidence/2026-11-15-simplest-design-review.md`
§3) also found gaps that leave drafted actions without a carrier for items
noticed during work, without next steps at completion, and with a focus
design that assumed a classifying hook.

## Origin and roadmap trace

- **Roadmap:** `action-framework-conversion`, item **A6a**, read from the
  published default tree at `main@2a15af7a` (review stable). Dependency A3
  is met. A6b (planner session and launches) is separate and not designed
  here.
- **Owner confirmation:** "Approve", 2026-11-15, in planner session
  a1aecb78-479b-4fdd-8cd8-f1ab36aaf885, after two owner revisions. The full
  confirmed meaning is preserved verbatim in
  [`confirmed-meaning.md`](confirmed-meaning.md). It is this change's
  protected planning meaning.
- **Departure from the published roadmap text (owner decision, 2026-11-15).**
  The roadmap's A6a names "one small planner action" for operations across
  related ideas and an offer-only list at completion. The owner replaced
  both: no related-ideas action (two rules instead: *primary idea first* and
  *close with a trace*), and four fixed follow-up outcomes with a closing
  rule. The roadmap text is reconciled at Change Complete, not here.
- **Other departures from the published A6a text (Plan Review round 1,
  RF6).** Both are also reconciled at Change Complete.
  - Held rows are placed one of **four** ways, not three. `superseded`
    (replaced by the owner's 2026-11-15 decisions) is part of the
    confirmed meaning.
  - The trace table is a **closing rule** for an idea, not "a review step".
- **Correction to the confirmed meaning (Plan Review round 1, RF5; owner
  "Okay", 2026-11-15).** The confirmed meaning puts the drift since
  `64424a6f` at three files and about 40 lines. In fact 19 kit rule and
  code files that held rows cite have changed. Drafting now diffs every
  cited source that changed, and any new routing statement it finds is
  placed like a held row (design D4). The intent is unchanged.
  `confirmed-meaning.md` keeps the owner's words verbatim.
- **Change to the confirmed meaning (Change Review CR-R2; owner "Approve",
  2026-11-16).** The owner read the delivered drafts and replaced the
  send mechanism of outcome 4.
  - A follow-up names its destination, which may be an existing idea, an
    existing change or a new idea. It is found there by reference, after
    the owner has decided it once, and no copy is sent.
  - *Send to its target* becomes *for its destination*. A line for a new
    idea is decided as *create idea*, at the closing stop, or earlier when
    the owner says "now".
  - "Later" is the owner's decision. Lines whose destination has gone
    are cleanup items. They are identified by the ordinary read at each
    action's start and adopted or dropped there (CR-R2 Plan Review, owner
    O-a and O-b).
  - When work shares a larger purpose, the agent recommends one idea with
    a sequence. It chooses where the roadmap lives, switches there through
    a follow-up line, merges the others in, and closes them as absorbed
    (owner O-e).
  - The footer becomes an owner question and a held item.
  - The always-on rules stay exactly as live-tested.
  - This is the last correction cycle of the change.

  Design D9 holds the exact meaning, with a before-and-after clause table. `confirmed-meaning.md` keeps the
  2026-11-15 words verbatim. The roadmap text is reconciled at Change
  Complete, with the strain on A4b's boundary from held items H-A4b-3 and
  H-A4b-4 (owner-requested review, Review Finding 4).
- **Change to the confirmed meaning (Change Review round 3; owner
  "Approve", 2026-11-16).** The owner read the round 3 drafts and replaced
  how follow-ups are kept and found. An owner-requested Fable 5.2 high
  review recommended the change. The owner waived the last-cycle rule for
  this one revision.
  - **One project follow-up list.** Each follow-up is one small file on the
    `ideas` branch, with a one-line summary, origin, destination, status
    and a short analysis note. A helper with five commands writes and lists
    them. This replaces CR-R2's "follow-ups by reference" (CR-R2 decision
    1). It also crosses A6a's original "no engine, store or index"
    boundary: the files are primary records, like `ideas/`, and the owner
    approved the crossing.
  - **When the agent asks.** A follow-up the owner raised is noted and
    reported. One the agent raised is asked at the next stop as one list.
    A new idea is always confirmed. "Later or now?" is no longer asked
    every time.
  - **Kit ideas** are raised in the kit repository through its own routing,
    after asking and removing sensitive detail.
  - **During execution,** the orchestrator checks for new follow-ups at
    each task boundary and takes the blocked route into review.
  - **Orphaned follow-ups** are listed only at cleanup moments and
    cancelled directly.
  - **Wording.** "Follow-up" replaces "line". Leaked design and review notes
    are removed from the rules, which a fresh Fable session checks.
  - **The always-on rules stay as live-tested.** Three passages that read
    against the new design are held for A4b (H-A4b-5).

  Design D10 holds the exact meaning, with an amended clause table.
- **Owner answers after Change Review round 4 ("Ok approve",
  2026-11-16).** The owner answered Q1 to Q15 and added two directions,
  applied by the planner in one commit under a second, narrow waiver of
  the last-cycle rule. Design D11 holds them. In short: an idea's
  follow-ups are settled when a change is proposed from it, and none is
  passed on; a closing target proposes "Create idea X?" for each open
  new-idea follow-up it raised; one eight-heading template serves
  follow-ups and proposed new ideas; planning reviews the proposed new
  ideas for alignment and overlap; superseded means overtaken by other
  work; and "roadmap" and "improvement" end at cutover.
- **Owner direction after the review of those answers ("approve",
  2026-11-16).** Applied under a third, narrow waiver; design D12 holds
  it. Every follow-up has one primary target that receives it, decided
  when it is noted, and the template opens with it. A follow-up for a new
  idea not yet created is a proposed idea: never orphaned, and brought
  forward only when it aligns with what the owner wants to work on, at
  the points where work is already compared with related targets. A
  last wording pass, after the review of that direction, closes its
  three smaller findings (owner "approve", no review session).
- **Improvement packet scan.** All ten active packets were read by name and
  purpose.
  - Cited only, left in place (no disposition):
    `features/add-bounded-cheap-classifier` (confirms the reserve reminder
    needs no classifier) and `features/guard-bulk-rewrite-commands` (a v1
    guard, consistent with "no tool guard" in v2).
  - Unrelated: `bugs/kit-work-return-across-worktrees`,
    `bugs/persist-isolated-review-results`, `features/area-based-test-selection`,
    `features/cross-platform-line-endings`, `features/domain-packs`,
    `features/live-check-design-lessons` (read by the live-check sitting
    for method only), `features/optimize-harness-context-compaction`,
    `features/title-close-and-resume-job-workers`.

## What changes

Text only, in the conversion workspace, in the action schema's shape. No kit
behaviour changes; A4b adopts the drafts into `framework.md` later.

1. **Routing.** Every held `routing-layer:<topic>` row (384 by Destination
   at base, plus any new rows from drift; about 425 table lines counting
   Note mentions and the drift register; design D3 and D4) gets one
   destination, recorded in `held-rows.md` and the mapping (ledgers are not
   edited): handled by today's Governance, adapter work, after cutover,
   or superseded by the owner's 2026-11-15 decisions. The `routing.*` rules
   are made final.
2. **Follow-ups.** One line format (what was noticed, where the evidence is,
   suggested destination) and one `follow-up` ledger entry. Written to the
   action's own target ledger without approval and committed by the
   action's route. The agent raises them itself and asks "later or now?".
   Workers put them in their returns. Outside GOVERNED they are recorded
   through `idea.intent`'s "approve and leave for now" or offered at session
   end.
3. **"Approve and leave for now"** at `idea.intent`: a route that ends after
   the commit, with no parked state.
4. **Follow-up outcomes.** Each follow-up gets one of: *start now*, *start
   after closing*, *send to its target* (default), or *drop* (owner yes).
   Changed by CR-R2 (design D9): *for its destination* (default) replaces
   *send to its target*, a line for a new idea is decided as *create idea*,
   and the destination finds its lines by reference.
   Nothing archives or closes while a follow-up lacks an outcome. This lives
   in `change.complete`'s `record-completion` and closing message, and in
   closing an idea.
5. **Related ideas.** Two rules, no action: *primary idea first* and *close
   with a trace* (a filled trace table; any empty cell keeps the idea open).
6. **Focus without a hook.** Static rules, one session label written by an
   `osgk` command, admission at each action start, commits only through
   route commands, mode switch by owner yes. No per-message injection,
   context binding or tool guard. A one-line reminder is held in reserve and
   adopted only if the live check fails without it.
7. **Design-review gaps** §3 items 1 (including the broken path cite in
   `openspec-kit2/docs/roadmap-as-idea.md`), 4, 5, 6 and 9 are settled.
   Items 2, 7, 8 belong to A6b; 3 and 10 to A4b.

## Capabilities

None. No accepted OpenSpec requirement changes (`skip_specs: true`; see
design "Specification impact").

## Impact

- Writes: `roadmaps/action-framework-conversion/workspace/` (new
  `conversion/routing/`, `drafts/routing.md`, `drafts/routing.mapping.md`,
  an edit to `drafts/complete.md`, `STATUS.md`); one path fix in
  `openspec-kit2/docs/roadmap-as-idea.md`; this change folder.
- Not touched: `openspec-kit2/framework.md`, the distributable kit, the Pi
  extension, `AGENTS.md`, improvement packets, roadmap files.
- Publication policy: `balanced` (root `AGENTS.md`).

## Minimum sufficiency

- **Outcome baseline:** the A6a item as published. The confirmed outcome is
  smaller: one rule pair replaces a planned action.
- **Plan baseline:** one drafting session and one audit session.
- **Retained beyond it:** a mechanical row-collection script (cheaper and
  more exact than a session); a live Pi focus check (the only way to test
  focus without a hook, and it decides whether the reserve reminder is
  needed), with 3 runs per probe because one run at low thinking cannot
  decide the reminder; a conditional remediation sitting; a conditional
  live-check rerun, only if remediation changes the focus rules (otherwise
  the final text would be unproved).
- **Plan Review round 1 (RF5):** the drift check covers every changed
  source the held rows cite, not three files. Otherwise "every held row
  placed" would be measured against stale sources. Nothing is removed.
- **Removed:** a separate converter sitting; the related-ideas action.
- **CR-R2 (owner, 2026-11-16):**
  - **Added:** one redraft sitting, one fresh audit-and-replay sitting, and
    one conditional fix pass, with no live run.
  - **Removed:** the send mechanism and its copies, which is simpler than
    the delivered design.
- **Round 3 (owner, 2026-11-16):**
  - **Added:** one redraft sitting, one fresh audit-and-replay sitting, one
    fresh plain-language check (owner request), and one conditional fix
    pass, with no live run.
  - **Removed:** follow-up ledger entries, the outcome vocabulary, the
    derived fact and hop following. Five helper commands replace them.
