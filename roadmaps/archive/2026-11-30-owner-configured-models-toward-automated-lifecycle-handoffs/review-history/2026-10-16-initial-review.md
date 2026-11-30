# Owner-configured models roadmap: initial review

## Authority and scope

During Plan Review of `configurable-recoverable-session-handoffs` (Paseo agent
426b7e76, 2026-10-16), the owner scaled that change down to item 1 and wrote
"approve developing the roadmap", then "please launch roadmap". The owner's
words in that session's transcript are the starting brief.

In this Roadmap Develop session the owner:

- asked about the Windows and findings proposals and whether both could be
  adopted;
- deferred Windows support ("I'm not really using OGSK anymore in Windows, for
  now at least"); and
- approved the three-item strategy, the order 1 → 2 → 3, the adoption of
  `preserve-accepted-findings-across-review-returns` into item 2, and the write
  plan ("Approve").

Sequence: Authoring → automatic Review → separate owner publication decision.
No change initiation, implementation, edit to the item 1 change or its branch,
or publication is authorized.

Base B: published `main` `7400df17fdcaf9fa92d23d0557d76889756f953c`, verified
by fetch. Duplicate check (`./osgk target-creation-check`, kind roadmap): clear
with complete coverage. Destination: `roadmap/owner-configured-models-toward-automated-lifecycle-handoffs`
in the new registered worktree `/home/ubuntu/Dev/osgk-roadmap-automated-handoffs`,
created clean from B. The canonical checkout stays on `main`, clean.

Frozen paths: this collection's `roadmap.md` and `review.md`;
`improvements/archive/2026-10-16-preserve-accepted-findings-across-review-returns/`
(`improvement.md` moved intact, `disposition.md` added); removal of
`improvements/bugs/preserve-accepted-findings-across-review-returns/`.

## Writing reconciliation

Targets: the confirmed preview and `roadmap.md`. Audience: the owner and the
agent initiating each item. The roadmap keeps the confirmed meaning and adds
links to the recovery, review-rigor, convergence and session-launch rules that
item 2 and item 3 must use.

Two clarifications go beyond the preview's wording without changing its
strategy:

- Item 2 may be split into two changes (the findings part, then the design).
  Splitting is a planning choice for Change Initiate, not a new item.
- Item 3 names the Change Review to Change Complete handoff, which item 1's
  change placed out of scope "to be developed later with other lifecycle
  routing", as part of automating lifecycle handoffs.

## Automatic review

Preflight: automatic entry from confirmed Authoring; new target; Focused
rigor; context-integrated Stage 1. The strategy was developed and challenged
over three owner rounds, including a simpler-sequence comparison and the
Windows deferral, so a further isolated review adds little.

Stage 1 checks:

- The objective and audience match the owner's stated goal.
- Each item has an outcome, a reason for its position, dependencies,
  boundaries, real-use proof and a next usable state. Item 1 is described as a
  standalone change, with no edits to it.
- Item 2 carries the owner's escalation rule word for word, the alignment
  question with recovery and review rigor, the convergence limit, and the
  deferred `never-ask`. Rigor is kept as the starting model choice, not an
  escalation trigger, which follows the owner's "not for each new issue".
- Item 3 records the `cli-agent-actions` link as the owner described it,
  with single-roadmap ownership. That roadmap rules out worker-selected models
  and keeps escalation with the presiding workflow, and this roadmap agrees.
- The simpler two-item alternative and the Windows deferral are recorded with
  reasons.
- Packet adoption: the source existed only under `bugs/`; the archive
  destination was absent; `improvement.md` is byte-identical to B; the source
  directory is removed; the disposition links item 2.
- The Windows packet is linked and unchanged.
- Local links and anchors resolve.

Stage 2: no correction findings. Nonblocking limitations:

- The item 1 change lives only on its unpublished branch, so the roadmap names
  it without a file link. Matching up happens when the change completes.
- The archived packet's own links (to `prevent-bounded-plan-review-correction-false-stability`
  and the originating change) were written for its old location; the packet is
  kept byte-identical as the standard requires.

Result: stable for owner publication decision.
