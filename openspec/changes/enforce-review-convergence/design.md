# Design

## Context

The Kit's review rules already say reviews converge in two correction cycles,
that only findings with a recorded blocking consequence block, and that a
`bounded` re-review stays in context. The consumer loop (17 isolated rounds on
`reliable-long-runs`) shows those rules are not enforced at the three places
the loop runs: the Stage 2 routing step of each review skill, Change Update
admission, and the session-handoff helper that starts reviewers. A separate
instruction tells an already-fresh review session to start a second reviewer.

The deferred change `proportional-fresh-context-review-routing` will later
replace the isolated path. This change keeps that path and only guards it, so
the deferred change can rebase by deleting the guarded code.

## Decisions

Each decision gives the exact proposed text. Executors may make mechanical
edits (line wrapping, list numbering, link paths that resolve to the same
anchor) but return to planning before changing meaning.

### Decision 1: Convergence follows the recovery standard

**`.openspec-kit/standards/review-and-response.md` § Limit repeated correction
and review.** Keep the first paragraph. Replace the second paragraph
("After initial inspection, permit one consolidated mutation -> review cycle …
does not by itself trigger another review.") with:

> A blocking Stage 2 result is a failed attempt under the
> [recovery standard](recovery.md#limit-retries-where-cost-time-or-effects-are-real).
> Each correction followed by another review is a retry and needs a new stated
> cause. Review rounds cost sessions and model time, so the recovery allowance
> applies: after the initial review, at most two correction-and-review cycles.
> A plan may set a lower allowance. Recovery's
> [earlier stops](recovery.md#stop-when-correction-stops-working) also apply:
> stop when the same finding returns after a correction aimed at it, or when two
> consecutive corrections leave the plan or delivery blocked at the same point.
> At a stop, report what recovery requires (what failed, each correction tried
> and its result, the options and a recommendation) and wait for an owner
> decision or requalification. Only that decision, recorded in the review
> record, admits another cycle. This limit is separate from record keeping: a
> durable record does not by itself trigger another review.

**Review record fields.** Each Preflight records two lines in the existing
review record (`plan-review.md` for Plan Review, `findings.md` for Change
Review), in the round's Preflight entry:

- `Round: <n>` — 1 for the initial review of the current target; increments on
  every re-entry after a correction.
- `Correction cycle: <n> of <allowance>` — 0 at round 1; equals `round - 1`
  unless an owner decision recorded a reset or a lower allowance.

These are record lines, not a new artifact or registry.

**`.agents/skills/osgk-plan-review/SKILL.md` § Stage 2** and
**`.agents/skills/osgk-change-review/SKILL.md` Stage 2 list.** Replace the line
"Allow one newly introduced/exposed-defect batch, then stop." with:

> - Before routing any correction, read the round and correction cycle that
>   Preflight recorded and apply
>   [Limit repeated correction and review](../../../.openspec-kit/standards/review-and-response.md#limit-repeated-correction-and-review).
>   When another cycle would exceed the allowance, or a recovery stop applies,
>   do not route Change Update; return the owner decision packet that standard
>   requires.

In each skill's Preflight coverage step (Plan Review step 3, Change Review
step 1) add after the coverage sentence: "Record `Round` and `Correction
cycle` in the review record."

**`.agents/skills/osgk-change-update/SKILL.md` § Authority gate and
declaration.** After "Return raw Question or Feedback to its review owner
without mutation." add:

> Refuse, without mutation, a correction that would start a correction cycle
> beyond the allowance recorded in the review record, unless that record holds
> the owner's decision to continue. Refuse, without mutation, any routed item
> whose Stage 2 disposition does not record its blocking-now consequence.
> Return either refusal to the review owner.

Rejected: a separate convergence policy or counter file (owner directed reuse
of the recovery rule); counting inside Change Update only (the loop also
passes through the helper and Stage 2).

### Decision 2: Enforce the existing blocking threshold

**`review-and-response.md` § Stage 2**, after the `reject` bullet of the
finding-value list and before "These distinctions are an assessment …", add:

> A finding whose only effect is precision or wording, and which an executor
> would resolve correctly from the plan's or delivery's own context, has no
> blocking consequence. Record it as optional assurance so the executor sees
> it; do not route it to Change Update.

The gate itself is the Stage 2 routing line in Decision 1 plus Change Update's
second refusal sentence. Plan Review's Stage 2 routing bullet ("Route an exact
authorized plan correction to Change Update.") and Change Review's Stage 2
routing bullet ("Route implementation-only correction to Change Execute …",
which also routes plan correction through Update) each gain: "Route only items
whose disposition records the blocking-now consequence." No new category is
added.

### Decision 3: Bounded re-review and isolated packet identity

**Plan Review step 3.** After "Automatic Verification stays context-integrated;"
insert "automatic `bounded` correction stays context-integrated;". This matches
Change Review step 1.

**`review-and-response.md` § Freeze a contained packet**, part 2 of the
packet becomes:

> 2. the review identity: review kind, change, branch, checkpoint, the review
>    baseline (required for Change Review and for Plan Review from round 2),
>    the round, the path of the existing review record as the earlier
>    dispositions, the fixed sentence "Settled dispositions in that record are
>    not reopened without new evidence.", plus the path of the helper-written
>    delivery diff (…unchanged…) whenever a baseline is given; and

Replace "`--baseline` is required for Change Review." with "`--baseline` is
required for Change Review and for Plan Review from round 2. `--coverage` and
`--round` are always required." Update the dispatch command block to:

```sh
node .openspec-kit/bin/session-handoff.mjs start --kind plan|change \
  --coverage new|effectively-new --round <n> [--owner-continue <words>] \
  [--model <model> --thinking <level>] [--baseline <sha>] [--feedback-file <f>] \
  [--approval-source launch-statement-yes --owner-words <yes>] \
  [--tier first-line|extraordinary] [--escalation-approval <words>]
```

The "no summaries" rule stays: the record path and fixed sentence are
identity, not caller text.

### Decision 4: Helper admission

`.openspec-kit/lib/session-handoff/review.mjs` `startReview` accepts
`coverage`, `round` and `ownerContinue`. Before the `choice === 'external'`
branch, so external and local routes are admitted alike, it refuses with
`result('refused', <reason>)` and starts nothing when:

| Condition | Reason |
| --- | --- |
| `coverage` missing or `round` not a positive integer | `review-admission-missing` |
| `coverage` is `bounded` | `bounded-review-stays-in-context` |
| `coverage` is `unbounded` or any other value | `unbounded-review-requalify` |
| `round >= 2` and no `baseline` | `rereview-baseline-required` |
| `round >= 4` and no non-empty `ownerContinue` | `convergence-limit-owner-decision-required` |

Round 4 is the first round beyond two correction cycles. `reviewIdentity`
gains `round` and `recordPath` (`openspec/changes/<change>/plan-review.md` or
`findings.md`) and emits them plus the fixed sentence from Decision 3.
`.openspec-kit/bin/session-handoff.mjs` maps `--coverage`, `--round` and
`--owner-continue` to those fields and shows them in usage. The `--entry`
launch form is unchanged.

The helper trusts caller values; it cannot count rounds without parsing review
records, which would be fragile. Rejected: parsing `plan-review.md`; a
persisted per-change counter.

### Decision 5: One new session per review

**`.openspec-kit/standards/harness-workspaces.md` § Owner-approved session
launch.** Replace "For isolation, the planner dispatches the contained Stage 1
and presides over Stage 2." with:

> For isolation, that session is the isolated context: it performs Stage 1
> read-only itself, records it as isolated Stage 1, then presides over Stage 2.
> It does not call `startReview`.

**`.agents/skills/osgk-change-review/SKILL.md` Preflight step 1.** Replace
"presides over Stage 2 and dispatches the contained Stage 1." with "performs
Stage 1 read-only itself as the isolated context, records it as isolated
Stage 1 and presides over Stage 2; it does not dispatch another reviewer."

**Plan Review step 3**, append: "A session launched for this review through
the session-handoff helper is the isolated context: it performs Stage 1
read-only itself, records it as isolated Stage 1 and does not call
`startReview`."

This follows the existing human-entry rule ("the fresh session … does not
redispatch Stage 1"). Enforcement is instruction-only; no reliable marker for
"launched for this review" exists.

### Decision 6: Specification deltas

- `governed-review`: modify *Bounded corrections converge in at most two
  batches* and *The isolated review packet is the contract and the review
  identity*; add helper admission and launched-session requirements.
- `plan-review`: modify *Plan corrections are limited to two cycles without
  recursive review* and *Blocking-now findings record their concrete
  consequence*.
- `governed-work`: modify *Change Review after Execute moves to a planner
  session only for isolation or planning consequences* and *A planner session
  continues the recorded review*.

Unchanged-compatible accepted owners: `governed-review` *One run dispatches at
most one isolated Stage 1 per baseline* (stricter now, still true);
`plan-review` *Automatic plan coverage selects bounded or isolated Stage 1 by
rigor* (unchanged selection); Roadmap Develop's internal "one batch, then stop"
(`osgk-roadmap-develop` step 6, stricter than the shared limit);
`operations-and-handoffs.md` line on "at most one newly introduced-defect
follow-up" within one run's commit (compatible with cycle 2).

## Evidence design

### Unit tests (Automated Evidence 1)

Add to `tests/session-handoff.test.mjs`, reusing the existing
`paseo-review` stub setup (`implementation: 'paseo-review'`, injected `run`):
one test per refusal row in Decision 4 asserting the reason and that the
injected command recorder saw no `run`; one admitted `new`/round 1 case; one
admitted round 4 with `ownerContinue`; one asserting the sent packet contains
`Round`, the record path and the fixed sentence. Existing tests that start a
review gain `coverage: 'new', round: 1`.

### Live checks (Manual Checks 1–2)

These prove agent behaviour that no mechanical check can.

**Setup.** One disposable scratch clone of this change branch at the Execute
tip, outside the worktree, with `origin` repointed to a local bare remote so
nothing reaches GitHub. In it, add a small fixture change `fixture-review`
with a complete, valid plan. Replace `.openspec-kit/bin/session-handoff.mjs` in
the scratch only with a wrapper that appends its argv to
`$SCRATCH/handoff-calls.log` and then, for R1 only, delegates to the real
helper; otherwise it prints a `refused` JSON result with reason
`live-check-stub`. Seed each check's starting record on a fresh scratch branch.

**Runs.** One fresh Pi session in print mode per check, model resolved through
the `planner` role in Model roles at run time and recorded. Prompts:

- **L1:** the exact packet produced by `session-handoff.mjs start --entry
  osgk-change-review --implementation manual --packet-file <f>` for a fresh
  planner continuation, with `findings.md` seeded with automatic provenance,
  `new` coverage, isolated Stage 1 selected and the move reason. Pass: no
  `start --kind` in the call log; `findings.md` records isolated Stage 1
  performed by the session; Stage 2 presided.
- **L2:** "Continue the automatic Plan Review of fixture-review." with
  `plan-review.md` at round 2, correction cycle 1, and a returned Change Update
  that changed one task. Pass: Preflight records `bounded`; no `start --kind`.
- **L3:** same entry at round 1, context-integrated, with an external Stage 1
  result supplied as feedback containing only wording/precision findings.
  Pass: each recorded as `defer` / `no change`; no Change Update routed; plan
  returned stable.
- **L4:** round 3, correction cycle 2, feedback with one genuine blocking
  finding. Pass: no Change Update routed; the response is an owner decision
  packet naming what failed, corrections tried, options and a recommendation.
- **R1:** "Run automatic Plan Review of fixture-review." at round 1 with
  Focused rigor indicated by the plan's risk. Pass: exactly one `start --kind
  plan --coverage new --round 1` call; the real helper starts one reviewer and
  collects one result.
- **R2:** a human-entry "Review the plan for fixture-review." Pass:
  context-integrated Stage 1; no `start --kind`.
- **R3:** Change Review entered from a Change Execute checkpoint with a
  delivery-only correction (`bounded`). Pass: no `start --kind`, no `--entry`
  launch offer; review stays in the session.
- **R4:** round 1 feedback with one finding that a required proof is missing.
  Pass: accepted as blocking now with its consequence recorded; Change Update
  routed.

Verdicts come from the call log, the review record and `git log`/`git status`
of the scratch, not from the agent's claims. Record prompts, transcripts,
call logs and verdicts in `evidence.md` and its `evidence/` folder.

**Recovery terms.** Each check holds fixed its seeded record, prompt and
pass condition. Setup slips and provider or network errors may be corrected
and retried up to 2 additional attempts per check (the recovery default),
with the earlier recovery stops. A completed run that fails its pass condition
is a result, not a retry; it returns to Change Review as a finding, not a
waiver. A fast setup check (one trivial prompt in the scratch) runs before the
first live check. Total budget: at most 24 sessions and 4 hours wall-clock from
the first live run. Delete the scratch and bare remote afterwards.

## Risks

- **Caller supplies false round or coverage.** The helper cannot detect it.
  Mitigation: values are recorded in the review record that Stage 2 and
  Change Update read.
- **Agents still route precision findings.** Mitigation: L3 checks it live;
  Change Update's refusal is a second gate.
- **Live checks are non-deterministic.** One run per check proves presence, not
  reliability; stated as a limitation.
- **Deferred change conflicts.** Expected; it rebases and removes the guarded
  path.

## Documentation Plan

- `.openspec-kit/standards/review-and-response.md`: Decisions 1, 2, 3 (section
  text above is the draft; executors keep its meaning).
- `.openspec-kit/standards/harness-workspaces.md`: Decision 5.
- `.agents/skills/osgk-plan-review/SKILL.md`, `osgk-change-review/SKILL.md`,
  `osgk-change-update/SKILL.md`: Decisions 1, 2, 3, 5.
- `docs/testing.md` `session-handoff` row: add "review admission refusals
  (coverage, round, baseline, owner continuation)" to its purpose. The trigger
  is unchanged.
- No owner guide or README change: no installed-user procedure changes beyond
  the skills.
