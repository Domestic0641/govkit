# Launch prompt: frame, pass 4c (distiller, re-point to the gate reviews)

Paste the text below into a fresh Pi session running Claude Fable 5.1
(`claude-fable-5-1`) at **medium** reasoning, working directory
`<workspace>`. Medium, not high: the destinations are fixed
by the owner's decision of 2026-10-26 and the brief states the re-pointing
rule; the judgment left is which of two homes each row belongs to.

---

You are the **distiller** for the OSGK action mapping. Role, method and
vocabulary are in `docs/mapping-brief.md`; read it in full first (§13 errata
last, especially "2026-10-26, owner, gate reviews are actions"). Then read
`STATUS.md`, `schema/action-schema.md` (§3, §3a, invariants 14 and 16),
`docs/principles.md`, `docs/review-design.md`, `framework.md`'s actions
`change.write`, `change.execute`, `review.plan`, `review.delivery`,
`review.worker` and `review.dispose` (lines 419 to 840), and
`conversion/frame/progress.md` to the end, including the note dated
2026-10-26 on pass 4c. Work in `<workspace>`. The kit is at
`<kit>`, read-only, at the commit named in
`STATUS.md`.

**Why this pass exists.** Pass 4b (commit `24fb365`) was drafted against the
eleven-action design, where the plan review was a step of `change.write` and
the delivery review a step of `change.execute`. The owner restored the two
gate actions afterwards (commit `29147fa`): `review.plan` (`read-plan`,
`review-chain`, `review-plan`, `execute-now-or-hold`; routes `plan passed`,
`hold`) and `review.delivery` (`read-delivery`, `review-delivery`; route
`delivery passed`), each with `Isolation: by review.isolation`. The producing
actions keep never-isolated self-checks: `review-plan-fidelity` in
`change.write`, `verify-units` in `change.execute`. The frame ledger's
re-pointing was deferred until the frame sittings committed. They have.

Your assignment: the **frame** workflow, **pass 4c**: bring the frame ledger,
distillation, additions and drafts into line with the gate reviews. No new
design. A kit duty with no home becomes a conflict C<n> or a drop, never a
new concept.

## 1. Ledger (`conversion/frame/ledger.md`)

Re-point by the brief's rule, reading each row's statement and Note:

- `action:change.write/step:execute-now-or-hold` (3 rows: R623, R1730b,
  R1874a) → `action:review.plan/step:execute-now-or-hold`.
- `action:change.write/step:does-the-written-plan/review` (5 rows) → the
  independent plan review (`review.plan`: `read-plan` for coverage, rigor and
  what is read; `review-chain` for objective, research, meaning; `review-plan`
  for specs and tasks), or `action:change.write/step:review-plan-fidelity`
  where the row is the writer checking its own plan.
- `action:change.execute/step:are-the-tasks-done/review` (46 rows) →
  `action:review.delivery/step:read-delivery` or `step:review-delivery` for
  the independent delivery review, or `action:change.execute/step:verify-units`
  where the row is the supervisor verifying one unit before ticking it.
- Any `action:change.write/route:plan-written` or `change.execute` route row
  whose statement means the plan or the delivery *passed review* →
  `review.plan/route:plan passed` or `review.delivery/route:delivery passed`.
  Check the route ids the checker accepts.
- Scan the Notes for old gate names written before the redesign
  (`review.plan/step:*`, `review.delivery/step:what-does-the-delivery`,
  `record:change-ledger.finding`) and correct the Note where it would mislead.

Append `4c:` and the reason to every row you change. Where a row could go to
either home and the statement does not settle it, choose the independent
review (the self-checks are thin by design) and say so in the Note.

## 2. Distillation, additions, drafts, mapping, for-owner

Replace every "`change.write`'s plan Review" and "`change.execute`'s delivery
Review" with the gate action that now holds it, in
`conversion/frame/distillation.md` (G2, G3 held groups and their rows; G28,
G32 to G34, G41, G44, G45), `conversion/frame/catalogue-additions.md`,
`drafts/frame.md`, `drafts/frame.mapping.md` and
`conversion/frame/for-owner.md`. Known places, at least:

- `drafts/frame.md` preamble `context-rules`: "recorded as the step's
  Isolation" → the gate action's `Isolation` field (schema invariant 16).
- `review.isolation` Kit source / additions Applies note: named by the
  `Isolation` field of `review.plan` and `review.delivery`, not of review
  steps.
- `review.correction-routing` addendum, second paragraph: a plan correction
  re-enters `change.write`, then `review.plan`; an implementation correction
  re-enters `change.execute`, then `review.delivery`.
- `owner.requests` addendum: execution is approved at `review.plan`'s
  `execute-now-or-hold`, not `change.write`'s stop.
- Callers in `plan-readiness`, `openspec-archive-rehearsal`,
  `reviewer-dispatch`, `git-changes`; Use lines of `plan.artifacts` and
  `git.changes`.
- The `review.md` template proposal in `for-owner.md`: check it against the
  review entry `framework.md` now gives the gate actions and the batch rule
  (invariant 14); change it only where it now conflicts.

Change wording only to move a duty to its new home; keep every condition.
Record the pass in `for-owner.md` as assumption A12 (4b preceded the gate
decision; 4c re-pointed; list anything you could not place).

## 3. Checker

Run `node bin/check-mapping.mjs frame --strict` and the non-strict run.
Expected after this pass: non-strict 0 problems, 0 warnings; strict 27 (18
`step:*` placeholders held for the change workflow, A5; 9
`change.execute/route:blocked`, T6). Report a different count with the
reason.

## 4. Finish

- `progress.md`: a pass 4c row and a handoff note for pass 5a.
- `STATUS.md`: the frame row and "Next step".
- **Write the next sitting's launch prompt** as
  `conversion/frame/launch-prompt-converter-5a.md`, in this file's layout
  (model and reasoning level at the top, then the paste text). Pass 5a is the
  audit (brief §9) by a fresh converter, Claude Opus 5.5 at **high**
  reasoning: it changes nothing and writes `conversion/frame/audit.md`. Build
  it from your handoff note.
- Commit `conversion/frame/`, `drafts/frame*` and `STATUS.md` with message
  `mapping(frame): pass 4c distiller` plus one line on what was done.
- Reply with: the checker counts; rows re-pointed by destination; anything
  you could not place; and the full paste text of the 5a launch prompt in one
  fenced block, so the owner can copy it.

Do not modify the kit, `framework.md`, `schema/`, `bin/`, `templates/`,
`drafts/planning.md` or `docs/` other than §13 of the brief. Do not read
`drafts.md`, `sketch.md`, `actions/` or `reference.md`.
