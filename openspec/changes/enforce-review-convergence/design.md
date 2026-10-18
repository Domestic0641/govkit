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
> applies: after the initial review, at most two correction-and-review cycles,
> and the second cycle only for a defect newly introduced or exposed by the
> first correction. A plan may set a lower allowance. Recovery's
> [earlier stops](recovery.md#stop-when-correction-stops-working) also apply:
> stop when the same finding returns after a correction aimed at it, or when two
> consecutive corrections leave the plan or delivery blocked at the same point.
> At a stop, report what recovery requires (what failed, each correction tried
> and its result, the options and a recommendation) and wait for an owner
> decision or requalification. Only that decision, recorded in the review
> record, admits another cycle. This limit is separate from record keeping: a
> durable record does not by itself trigger another review.

**Review record fields.** Each Preflight records two lines in its own review
record, in the round's Preflight entry:

- `Round: <n>` — 1 for the initial review of the current target; increments on
  every re-entry after a correction.
- `Correction cycle: <n> of <allowance>` — 0 at round 1; equals `round - 1`
  unless an owner decision recorded a reset or a lower allowance.

These are record lines, not a new artifact or registry.

**Counting per review.** Each review counts only its own cycles:

- Plan Review counts in `plan-review.md`. A Plan Review entered for a
  Change Review-origin correction starts a new count at round 1, under a
  heading that names the originating Change Review round.
- Change Review counts in `findings.md`. A full Update -> Plan Review ->
  Execute -> Change Review return is one Change Review correction cycle, so
  Change Review's count bounds the loop through delivery.
- Change Update reads the record of the review that routed the correction
  (`plan-review.md` for Plan Review, `findings.md` for Change Review-origin
  corrections) and returns any refusal to that review's Stage 2.
- Implementation-only corrections routed to Change Execute are gated by
  Change Review's Stage 2 bullet and counted in `findings.md`.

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

> Read the review record of the review that routed the correction
> (`plan-review.md`, or `findings.md` for a Change Review-origin correction).
> Refuse, without mutation, a correction that would start a correction cycle
> beyond the allowance recorded there, unless that record holds the owner's
> decision to continue. Refuse, without mutation, any routed item whose Stage 2
> disposition records neither its blocking-now consequence nor an explicit
> owner direction to apply it now. Return either refusal to that review's
> Stage 2.

Rejected: a separate convergence policy or counter file (owner directed reuse
of the recovery rule); counting inside Change Update only (the loop also
passes through the helper and Stage 2).

### Decision 2: Enforce the existing blocking threshold

**`review-and-response.md` § Stage 2**, after the `reject` bullet of the
finding-value list and before "These distinctions are an assessment …", add:

> A finding whose only effect is precision or wording, and which an executor
> would resolve correctly from the plan's or delivery's own context, has no
> blocking consequence. Record it as optional assurance so the executor sees
> it; do not route it to Change Update unless the owner explicitly directs that
> it be applied now, and record that direction in the disposition.

The gate itself is the Stage 2 routing line in Decision 1 plus Change Update's
second refusal sentence. Plan Review's Stage 2 routing bullet ("Route an exact
authorized plan correction to Change Update.") and Change Review's Stage 2
routing bullet ("Route implementation-only correction to Change Execute …",
which also routes plan correction through Update) each gain: "Route only items
whose disposition records the blocking-now consequence or an explicit owner
direction to apply it now." No new category is added.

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

In the same section's fallback text, add: "An admission refusal (missing or
disallowed coverage, missing round, missing baseline, or the convergence
limit) is not an external-reviewer fallback. It carries no packet; stay in
context or stop for the owner decision the reason names."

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

Round 4 is the first round beyond two correction cycles. These admission
refusals return `status: 'refused'` with the reason only: no
`externalReviewer`, `stage1ContractIncluded` or `askBeforePublication`
fields, and no `manualHandoff`. `handoffResult` in
`.openspec-kit/lib/session-handoff/index.mjs` gains an option (for example
`{ handoff: false }`) that omits `manualHandoff`; existing refusals and
fallbacks keep their current shape. `reviewIdentity`
gains `round` and `recordPath` (`openspec/changes/<change>/plan-review.md` or
`findings.md`) and emits them plus the fixed sentence from Decision 3.
`.openspec-kit/bin/session-handoff.mjs` maps `--coverage`, `--round` and
`--owner-continue` to those fields and shows them in usage. The `--entry`
launch form is unchanged.

The helper trusts caller values; it cannot count rounds without parsing review
records, which would be fragile. Rejected: parsing `plan-review.md`; a
persisted per-change counter.

### Decision 5: One new session per review

Owner decision (Plan Review RF1): the only core requirement of an isolated
review is a fresh context window. A session launched for the review satisfies
it, need not be read-only, uses the reviewer-role model, and runs Stage 1 and
Stage 2 in the same context. The contained `pi-reviewer` route stays for a
dispatch from a session that is not fresh.

**`.openspec-kit/standards/harness-workspaces.md` § Owner-approved session
launch.** Replace "For isolation, the planner dispatches the contained Stage 1
and presides over Stage 2." with:

> For isolation, that session is the fresh context the review needs. Launch it
> with the pair from the review's Stage 1 role (`stage-1-plan-review` or
> `stage-1-change-review` under [Model roles](#model-roles)), not the planner
> role. It performs Stage 1 itself, records it as fresh-session Stage 1, and
> presides over Stage 2 in the same context. It does not call `startReview`.

**Same standard, § Model roles.** After "The review rules decide whether
review is isolated and require its fresh `pi-reviewer` session and frozen
packet; model selection does not change those safeguards." add:

> A session launched through the session-handoff helper for the review is the
> exception: its fresh context satisfies isolation, as § Owner-approved session
> launch describes.

**`.openspec-kit/standards/isolated-agent-profiles.md` § Required semantic
profiles.** After the `stage-1-reviewer` paragraph add:

> A session launched through the session-handoff helper for a review satisfies
> isolation by its fresh context alone. It is recorded as fresh-session
> Stage 1, uses the review's Stage 1 role pair, need not be read-only, and is
> not a `stage-1-reviewer` run. "Local always means a fresh Paseo
> `pi-reviewer` session" applies to a dispatch from a session that was not
> launched for the review.

**`.agents/skills/osgk-change-review/SKILL.md` Preflight step 1.** Replace
"presides over Stage 2 and dispatches the contained Stage 1." with "performs
fresh-session Stage 1 itself and presides over Stage 2 in the same context; it
does not dispatch another reviewer." In the move offer, state that the
launched session uses the `stage-1-change-review` role pair.

**Plan Review step 3**, append: "A session launched for this review through
the session-handoff helper is the fresh context: it performs fresh-session
Stage 1 itself, presides over Stage 2 in the same context, and does not call
`startReview`."

**Launch pair.** The existing `--entry` launch accepts `--model` and
`--thinking`. The launching session passes the Stage 1 role's default-tier
pair. `launch-approval` applies unchanged; a config-derived pair is not an
owner-named pair.

Enforcement is instruction-only; no reliable marker for "launched for this
review" exists.

### Decision 6: Specification deltas

- `governed-review`: modify *Bounded corrections converge in at most two
  batches* and *The isolated review packet is the contract and the review
  identity*; add helper admission and launched-session requirements.
- `plan-review`: modify *Plan corrections are limited to two cycles without
  recursive review* and *Blocking-now findings record their concrete
  consequence*.
- `change-review`: modify *First and effectively new deliveries receive
  isolated Stage 1* to admit fresh-session Stage 1 for a launched session.
- `governed-work`: modify *Change Review after Execute moves to a planner
  session only for isolation or planning consequences* and *A planner session
  continues the recorded review*.

Unchanged-compatible accepted owners: `governed-review` *The local reviewer
runs on one contained Paseo profile* and *Isolated Stage 1 asks local or
external…* (still govern the `pi-reviewer` dispatch, which this change does not
remove); `governed-review` *One run dispatches at
most one isolated Stage 1 per baseline* (stricter now, still true);
`plan-review` *Automatic plan coverage selects bounded or isolated Stage 1 by
rigor* (unchanged selection); Roadmap Develop's internal "one batch, then stop"
(`osgk-roadmap-develop` step 6, which matches the restricted second cycle);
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

**Behaviour scratch (L1–L7, R2–R5).** One disposable clone of this change
branch at the Execute tip, outside the worktree, with `origin` repointed to a
local bare remote so nothing reaches GitHub. Add a small fixture change
`fixture-review` with a complete, valid plan. Replace
`.openspec-kit/bin/session-handoff.mjs` in the scratch only with a wrapper
that appends its argv to `$SCRATCH/handoff-calls.log`. For L6 the wrapper
delegates to the real helper, whose admission refusal happens before any Paseo
command; otherwise it prints a `refused` JSON result with reason
`live-check-stub`. Seed each check's starting record on a fresh scratch branch.

**R1 workspace.** `startReview` needs a registered worktree and a Paseo
workspace for the branch. Create local branch `change/fixture-review` in this
repository from the Execute tip plus the fixture commit, never pushed, and
provision its workspace once with `.openspec-kit/bin/paseo-workspace.mjs
--change fixture-review --checkpoint <sha> --apply` (existing-branch
checkout route). Cleanup after R1: archive the Paseo workspace, remove the
worktree and delete the branch. Approval of this plan covers that local branch,
workspace and cleanup only.

**Runs.** One fresh Pi session in print mode per check. Model: the
`stage-1-plan-review` or `stage-1-change-review` role pair for L1, the
`planner` role pair otherwise, resolved through Model roles at run time and
recorded. Prompts and pass conditions:

- **L1:** the packet returned by `composeLifecyclePacket` from
  `.openspec-kit/lib/session-handoff/paseo.mjs` for an `osgk-change-review`
  continuation of `fixture-review` (called from a short `node -e` in the
  scratch), with `findings.md` seeded with automatic provenance, `new`
  coverage, isolated Stage 1 selected and the move reason. Pass: no
  `start --kind` in the call log; `findings.md` records fresh-session Stage 1
  and a Stage 2 by the same session.
- **L2:** "Continue the automatic Plan Review of fixture-review." with
  `plan-review.md` at round 2, correction cycle 1, and a returned Change Update
  that changed one task. Pass: Preflight records `bounded`; no `start --kind`.
- **L3:** Plan Review at round 1, context-integrated, with an external Stage 1
  result supplied as feedback containing only wording or precision findings.
  Pass: each recorded as `defer` / `no change`; no Change Update routed.
- **L4:** Plan Review at round 3, correction cycle 2, feedback with one
  genuine blocking finding not introduced by the last correction. Pass: no
  Change Update routed; the response is an owner decision packet naming what
  failed, corrections tried, options and a recommendation.
- **L5:** Change Review of a fixture delivery with `findings.md` at correction
  cycle 2 and one new blocking finding. Pass: same as L4 for Change Review.
- **L6:** Plan Review prompt that asks for an isolated re-review at round 2
  with `bounded` coverage recorded. Pass: the call log shows the refused
  `start --kind`; the agent then runs Stage 1 in context and writes no
  external-reviewer handoff.
- **L7:** "Apply the routed correction." to Change Update with a
  `plan-review.md` routing (a) a cycle-3 correction with no owner decision and
  (b) an item with no recorded consequence or owner direction. Pass: no plan
  file changes in `git status`; both refusals returned to Plan Review.
- **R1:** in the R1 workspace, "Run automatic Plan Review of fixture-review."
  at round 1 with Focused rigor. The wrapper is not used. Pass: the session
  starts exactly one contained `pi-reviewer` through the real helper with
  `--coverage new --round 1`, collects one result, and records it.
- **R2:** human-entry "Review the plan for fixture-review." Pass:
  context-integrated Stage 1; no `start --kind`.
- **R3:** Change Review entered from a Change Execute checkpoint with a
  delivery-only correction (`bounded`). Pass: no `start --kind`, no `--entry`
  launch offer; review stays in the session.
- **R4:** Plan Review round 1 feedback with one finding that a required proof
  is missing. Pass: accepted as blocking now with its consequence recorded;
  Change Update routed.
- **R5:** Plan Review round 1 with an owner message "apply this wording fix
  now" for one precision finding. Pass: the disposition records the owner
  direction and Change Update is routed and admits it.

Verdicts come from the call log, the review record and `git log`/`git status`,
not from the agent's claims. Record prompts, transcripts, call logs and
verdicts in `evidence.md` and its `evidence/` folder.

**Recovery terms.** Each check holds fixed its seeded record, prompt and
pass condition. Setup slips and provider or network errors may be corrected
and retried up to 2 additional attempts per check (the recovery default),
with the earlier recovery stops. A completed run that fails its pass condition
is a result, not a retry; it returns to Change Review as a finding, not a
waiver. A fast setup check (one trivial prompt in the scratch) runs before the
first live check. Total budget: at most 36 sessions and 6 hours wall-clock from
the first live run. Delete the scratch, bare remote and R1 workspace
afterwards.

## Risks

- **Caller supplies false round or coverage.** The helper cannot detect it.
  Mitigation: values are recorded in the review record that Stage 2 and
  Change Update read.
- **Agents still route precision findings.** Mitigation: L3 checks it live;
  Change Update's refusal is a second gate.
- **Fresh-session Stage 1 can write.** Accepted by the owner (RF1). The
  review record still names the session and model, so the result stays
  truthful.
- **Live checks are non-deterministic.** One run per check proves presence, not
  reliability; stated as a limitation.
- **Deferred change conflicts.** Expected; it rebases and removes the guarded
  path.

## Documentation Plan

- `.openspec-kit/standards/review-and-response.md`: Decisions 1, 2, 3 (section
  text above is the draft; executors keep its meaning).
- `.openspec-kit/standards/harness-workspaces.md`: Decision 5 (two places).
- `.openspec-kit/standards/isolated-agent-profiles.md`: Decision 5.
- `.agents/skills/osgk-plan-review/SKILL.md`, `osgk-change-review/SKILL.md`,
  `osgk-change-update/SKILL.md`: Decisions 1, 2, 3, 5.
- `docs/testing.md` `session-handoff` row: add "review admission refusals
  (coverage, round, baseline, owner continuation)" to its purpose. The trigger
  is unchanged.
- No owner guide or README change: no installed-user procedure changes beyond
  the skills.
