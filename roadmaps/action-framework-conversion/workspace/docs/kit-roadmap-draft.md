# Kit roadmap draft: the action framework

Input draft, written 2026-10-27 at the closing sitting of `osgk-design`. It is
for the owner to take into the OSGK kit's own planning workflow. It is not a
kit artifact, it is not governed, and none of its items are approved. The open
items it absorbs are listed in `HANDOFF.md` §c (numbers below refer to it).
The owner's decisions of 2026-10-27 on method, location, relationship and fold
order (`STATUS.md` decision log) are written in below.

## Objective

Replace OSGK's workflow layer (the skills, their standards and specs) with the
action framework designed in `osgk-design`: thirteen actions, a shared rule
catalogue, records in ledgers, and action commands that render each action for
its agent. Build the new layer beside the current kit, behind a selector, so a
project can run one or the other. The old skills stay untouched until a
governed cutover (C7) retires them.

## Location

This workspace is imported into the kit as `openspec-kit2/`. It is
non-normative there and outside the release payload, which
`.openspec-kit/distribution.txt` fixes, so it is never shipped. The fold runs
in this order: the preparation in `osgk-design`; this roadmap, developed in
the kit through `osgk-roadmap-develop`; the bootstrap change (A5) as its first
item; A2 and the other items, in the kit; and last, `osgk-design` archived
read-only.

## Supersedes

This roadmap supersedes `roadmaps/cli-agent-actions/`. Two things carry over
from it as inputs, not as open items: its completed foundation (item 1,
`confirm-governed-frame`, accepted and archived) and its evaluation capability
(the native session reader and behaviour evidence). Its Item 2 (Change
Initiate qualification and preparation on the old layer) is not pursued.

## The front end stays working

The browser tool (`bin/framework-server.mjs`) becomes the permanent front end
for configuring, reviewing and editing OSGK (owner, 2026-10-27). It must work
after every item. An item that moves, renames or retires anything the server
reads (`framework.md`, `drafts/`, `templates/`, `bin/lib/`, the kit location)
updates the server in the same change. Its verification includes
`node bin/check-server.mjs` with 0 problems: that check starts the server on
`127.0.0.1`, requests every read-only route once, and stops it. C9 makes the
tool a governed part of the kit.

## Order and dependencies

- A5 (bootstrap `openspec-kit2/`) is the first item. Every other item follows it and runs in the kit.
- A covers a workflow before C builds it: A1's review, execute and complete drafts come before C4, C5 and C6.
- B1 runs first after A5, before C1.
- B3 runs before C2.
- B2, B4 and B5 need the actions they test running, so they follow the C items named in each.
- C9 comes before C7.
- C7 is last.
- A and B can run in parallel after A5. A2 to A4 do not block B1.

## A. Conversion: finish and adopt the design

**Method (owner decision, 2026-10-27).** Group A keeps the full mapping
method: three sittings per workflow in the brief §9 compressed shape, a
mapping row for every kit statement, and an independent audit. A step is
simplified only where an audit shows it added nothing. Models are set per
sitting type: Fable 5.1 or Opus 5.5 at high effort for distiller and drafting
work; Opus 5.5 at high effort for audits; Opus 5.5 at medium effort for
converter, propagation and hygiene work (item 36, settled).

**A5. Bootstrap `openspec-kit2/` (first).**
Scope: the governed change that is this roadmap's first item. It imports this
workspace into the kit as `openspec-kit2/`, adds its README, and adds
pointers to it from the kit's `AGENTS.md` and `docs/README.md`. The change
decides whether the import keeps the workspace's history (rewritten first) or
is squashed. The provenance (ledgers, audits, the decision record) comes
along, marked as not governing behaviour until C7 (item 37). The owner's
running service, which starts the server from `osgk-design`, is repointed to
`openspec-kit2/` in the kit checkout the owner chooses; this is a host action
outside the repository and needs the owner's approval in the plan.
Verification: the import is complete; `node bin/check-server.mjs` passes from
`openspec-kit2/` and the repointed service serves the same views; `openspec-kit2/` is non-normative and no
kit standard or spec treats it as normative; the release payload is
unchanged (`.openspec-kit/distribution.txt` and what it selects).
Done when: the kit has `openspec-kit2/` with its README and both pointers, and
the payload check passes.
Depends on: the fold preparation in `osgk-design` (done).

**A1. Draft the review, execute and complete workflows.**
Scope: draft `review.planning`, `review.delivery`, `review.worker` and
`review.dispose`, then `change.execute` and `execute.worker`, then
`change.complete`, to the standard of the planning and change drafts (steps,
routes, records, cited rules, catalogue items, a mapping file). Each
workflow's first sitting takes the owner's ledger direction for its items:
`of:` on review lines, `task` on evidence, verify-not-redo on execution
re-entry, the review template sentence (items 7–11). It also takes the
review-workflow carry-overs: one route to the earliest reach, `overtaken`,
the round limit, the disposition entry, `execution-stop`. The execute
workflow takes the 24 held rows. The `change.write` weak point (item 29)
is decided while drafting `review.planning`.
Done when: every one of the thirteen actions has a draft, the checker is at
zero for each workflow (non-strict and strict), and the owner has read the
drafts.
Depends on: A5; A3's verify-units fold answer before the execute drafting.

**A2. R3 hygiene and the AU12 rows.**
Scope: audit PA16, PA17 (the 26 AU12 planning rows), PA18 and PA29, from
the committed audit (`git show 3511abe:conversion/propagation/audit.md`).
The launch prompt was never written, so write it first (items 1–6). Optionally
compare `audit-rerun.md` with the committed audit.
Done when: `check-mapping planning` shows 0 warnings; the ten rows sit in
Part A groups with any lost condition in `drafts/planning.md`; the
`record-header` command is declared.
Depends on: A5. It can run before or alongside A1.

**A3. The owner's open questions.**
Scope: answer, or confirm the recommendation for, every open question in
`HANDOFF.md` §c. That covers the verify-units fold, the superseded sequence
entry, the idea-ledger `subject` value, the unconfirmed defaults, the explorer
profile, the infrastructure open questions, and the two "conflict, for the
owner" marks (`blocked-route`, `project.context`). It also covers the planning
spot-read, the change drafts review and reading the infrastructure §3 rewrite
(items 10, 12–21, 28).
Done when: each question has a dated answer in the decision record and the
drafts carry it.
Depends on: A5 for the record's home; the fold answer is needed before A1's
execute sitting.

**A4. Adopt the drafts into `framework.md`.**
Scope: carry the drafted rules (Intent, Statement style, rigor labels),
Facts, Commands, profiles and preamble topics into `framework.md`, with the
actions as drafted. Write the schema wording that decided items still lack:
PA10, route commands on any route, `when:` on Records. This is decision A
(items 23, 24, 26, 27).
Done when: `framework.md` is the one normative text, the drafts are retired
to history, the `framework.md` check is at zero, and the front end still
shows every view (`/drafts` reworked or retired on purpose, not broken).
Depends on: A1 and A3 for the workflows they finish. It can adopt planning,
frame and change first.

## B. Experiments and spikes

**B1. Hand-rendered card run (first).**
Question: Can an agent run a real idea through `idea.intent` from a card
rendered by hand (the action, its cited rules pasted or linked, the open-items
block, the record template), and write a correct intent entry and review
line?
Pass: on one real idea, the agent follows the steps in order, stops for the
owner's approval where the card says, writes an intent entry that matches the
template and the approved objective, and the review step checks it. The owner
judges it no worse than today's Change Initiate start.
Fail: the agent skips or merges steps, or needs material the card does not
carry. The failure is recorded as a renderer requirement before C1.
Depends on: A5.

**B2. Whole-action re-entry, three entry cases.**
Question: Does one action behave correctly on a first run, on a routed
correction, and when the records it depends on have changed? Each step should
confirm the records the items do not touch and remake only the one they do.
Pass: for each case on at least one planning action and `change.write`, the
agent runs the whole procedure, does not re-ask an unchanged approval,
resolves each pasted line (including `overtaken`), and leaves untouched
records byte-identical. Start with the third example run under
`templates/examples/`, then add one spec scenario per case (item 35).
Fail: the agent restarts work it should confirm, or applies a stale
correction.
Depends on: C3 for live runs (the example run can come earlier).

**B3. Git+Pi spike.**
Question: Can a helper commit a record entry onto the `ideas` branch without a
checkout, with commit trailers naming the Pi session and entry, and can the
entry be found again from either side?
Pass: the commit lands on `ideas` while the working tree stays on another
branch. `git log --grep` finds every commit for the target. A lookup from the
trailers opens the right Pi session entry.
Fail: any of these needs a checkout or a manual step. Then C2's storage design
changes before it is built.
Depends on: A5. It runs before C2.

**B4. Isolated-review value and cost.**
Question: Does an isolated `review.worker` find what an in-context review
misses, often enough to justify its cost at Focused rigor and above?
Pass/fail: set criteria with the owner before the run. One possible form: on
a set of real plans and deliveries, compare the material findings and the
tokens and time of in-context and isolated reviews. Keep the rigor gate if
isolation finds material issues the in-context review missed at an agreed
rate. Otherwise lower the gate.
Depends on: C4 (and C5 for delivery reviews).

**B5. Cheap executor on a `change.write` plan.**
Question: Can a cheap model execute a plan written by `change.write` task by
task without making decisions the plan did not make?
Pass: on a real change, the executor completes the tasks with their proofs,
and the owner finds no unapproved decision in the delivery. Where the
executor had to choose, the choice was incidental and recorded. This also
tests the `change.write` weak point (item 29): any decision the plan left
open shows up here.
Fail: the executor stalls, or makes non-incidental choices. Then
`change.write`'s task-writing duties tighten before C5.
Depends on: C4.

**B6. Paseo panel spike (optional).**
Question: Can a Paseo plugin screen list sessions grouped by a `target` label
with no worktree, show one session as waiting for the owner, and open its chat
so that an answer typed in the panel arrives word for word?
Pass: all three work. Fail: fall back to a standalone panel that links into
Paseo.
Installing a Paseo plugin runs trusted, unsandboxed code in the Paseo
daemon, so it needs the owner's approval before installation.
Depends on: A5; it informs C8 only.

## C. Runtime beside the kit

**C1. Renderer, parser and invariant checker.**
Scope: turn this workspace's `bin/` (`lib/framework.mjs` parse, serialize and
check; `render.mjs`; `check-mapping.mjs` where still useful) into kit tooling.
The parser keeps every decided text: `when:` on Records and `Command` on
routes. The renderer produces the card an action command pastes. The
checker enforces the schema's invariants. Fix the stale `tick` comment and
the tooling notes on the way (items 22–25).
Done when: `framework.md` round-trips without loss, every invariant is
checked, the renderer reproduces B1's hand-rendered card, and the front end
runs on the moved tooling (`check-server` passes).
Depends on: B1; A4's schema wording.

**C2. Ledger layer.**
Scope: the record writer and reader. Front-matter headers (the
record-header block), entry numbering per ledger, artifact versions, derived
state (idea state, item status through `sequence-status`), and the grouped
view that shows an entry with its reviews, dispositions and supersessions
(`of:`, `task`). Storage follows B3's result (items 7, 8, 34).
Done when: every template's entries can be written and read back
mechanically, `sequence-status` reports the derived statuses, and the grouped
view works on the example runs.
Depends on: B3; A1's review pass 0 for the `of:` shape.

**C3. Action commands and route commits for planning.**
Scope: one command per planning action. It runs admission, reads the records,
pastes the rendered card with the open-items block (header line, lines, diffs
against the base commit, downstream list), and makes one commit per route
transition with the route's writes and trailers.
Done when: an idea runs from `idea.intent` to `change.propose` on the new
layer, one commit per transition, with correct records, behind the selector.
Depends on: C1, C2; A covering planning (done).

**C4. `change.write` and `review.planning` with the execution approval.**
Scope: the `change.write` command and route (`plan-readiness` before the
commit). `review.planning`'s six judgments, with isolation by
`review.isolation` through `reviewer-dispatch` and `review.worker`, then the
execution approval. Check that the archive rehearsal ignores `drafts/`
(item 33).
Done when: a change goes from its proposal to an approved plan, with an
isolated review at Focused rigor and a recorded execution approval.
Depends on: C3; A1 for the review workflow.

**C5. Execute and delivery, including re-entry and execution-stop.**
Scope: `change.execute` and `execute.worker`. Execution reads progress
through the OpenSpec CLI, the supervisor ticks tasks, and on re-entry work
with drafted evidence is verified rather than redone. Add `review.delivery`
and the `execution-stop` route command that stops a live execution and closes
its worker sessions.
Done when: a change executes, survives an interrupted session and a plan
correction mid-run, and passes a delivery review that produces evidence per
done item.
Depends on: C4; A1 for the execute workflow and `review.delivery`.

**C6. `change.complete` and `review.dispose` routing.**
Scope: `change.complete` (the acceptance stop, then mechanical archive,
integration and cleanup) and `review.dispose`. Disposal sets class, reach
and coverage, takes one route to the earliest reach, and stops for the owner
at the round limit; downstream actions pick up their own lines.
Done when: a change completes end to end, and a correction reaching the
objective routes back up and down again correctly (B2's case on live
actions).
Depends on: C5; A1 for the complete workflow and `review.dispose`.

**C7. Governed cutover.**
Scope: through the kit's governed change process, make the new layer the
default. Retire the old skills, rewrite the kit specs that describe the old
workflow, and move the design documentation in `openspec-kit2/` to normative where the specs now rely
on it.
Done when: no kit path runs the old skills, the specs describe the action
framework, and the selector is removed or defaults to the new layer.
Depends on: C1–C6 and B2; all of A.

**C9. The front end as OSGK's configuration surface.**
Scope: make `bin/framework-server.mjs` the kit's supported way to configure,
review and edit OSGK. Decide where its saves land: today it writes
`framework.md` in the checkout it runs from, which inside the governed kit
would bypass the change process once that text is normative. Options: saves go
to a working branch or worktree that a governed change then reviews, or the
tool is read-only on `main` and edits only inside a change's worktree. Also
decide whether it ships in the release payload for projects; vendor or pin
its browser libraries (Mermaid and marked load from a CDN today); keep
sign-in at the gateway; and give it tests beyond `check-server`.
Done when: an edit made in the tool reaches the kit only through a governed
change, and the tool's place (kit-only or shipped) is decided and built.
Depends on: C1; before C7 makes `framework.md` normative.

**C8. Session graph and panel (later).**
Scope: the session graph (parent links, labels, model roles per session) and
the project control panel with the owner's interaction
(`docs/infrastructure-requirements.md` §1, §2, §4).
Done when: the owner can see every target's sessions and pending questions
in one place and answer from there.
Depends on: C3 at least; B6 for the Paseo path.

## Adapted from the kit, and new

Adapted (exists in the kit at `fdc4dc43`, reused or extended):

- OpenSpec and its CLI (`openspec validate`, `show`, `instructions apply`, `archive`), called directly rather than through the upstream skills.
- The existing helpers behind `drafts/frame.md`'s Commands catalogue: `admission`, `branch-cleanup`, `git-changes`, `github-repository-policy`, `integrate`, `model-roles`, `openspec-apply-instructions`, `openspec-archive-rehearsal`, `openspec-preflight`, `openspec-show`, `plan-readiness`, `reviewer-dispatch`, `session-launch`, `target-creation-check`, `worktree`. Each is to confirm against the kit's `.openspec-kit/bin/`, since some are drafted as split or re-homed versions of one kit helper.
- The kit's Pi extension, which already records `osgk.action` entries.
- The model-roles and session-admission configuration (`model-roles.yaml`, `session-admission.yaml`).

New:

- The renderer, which turns a card and its cited rules into the text an action command pastes.
- Route commits: one commit per transition, with trailers.
- The ledger layer: writer, reader, numbering, derived state, grouped view.
- The `review.dispose` machinery: one route, open lines waiting in the ledger, `overtaken`, the round limit.
- `execution-stop`.
- `sequence-status`.

## Not checked

The kit's own roadmap standard and its change-boundary standard have not been
checked against this shape (three groups, items sized as above, a selector
beside the old layer). Check both before this draft enters the kit's planning
workflow. Some items may need to split or merge to be valid roadmap items or
changes there.
