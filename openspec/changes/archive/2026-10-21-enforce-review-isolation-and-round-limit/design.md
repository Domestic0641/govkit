# Design

## Context

See `proposal.md` § Why. `startReview` in
`.openspec-kit/lib/session-handoff/review.mjs` currently runs these checks in
order: external choice, local choice and pair, platform, host, identity,
profile selection and so on. Nothing in the request tells it whether a review
is a bounded correction or which round it belongs to. The CLI
(`.openspec-kit/bin/session-handoff.mjs`) maps flags to request fields through
its `FLAGS` table and copies a fixed list of keys into the request.

## Goals / Non-Goals

**Goals:** a hard refusal at dispatch for non-isolated coverage and for rounds
past the limit, plus Preflight wording that makes the agent reach the right
classification before it calls the helper.

**Non-Goals:** checking that the stated coverage or round is true. The helper
trusts the caller's values. The live tests check that agents state them
truthfully. See also `proposal.md` § Non-goals.

## Decisions

### D1: Guard first in `startReview`, before the external choice

Add `coverage`, `round` and `ownerDecision` to the request. Put the guard
before `if (choice === 'external')`:

```js
if (!['new', 'effectively-new'].includes(coverage)) return result('refused', 'review-coverage-not-isolated');
if (!/^[1-9]\d*$/.test(String(round ?? ''))) return result('refused', 'review-round-missing');
if (Number(round) > 3 && !ownerDecision) return result('refused', 'review-round-limit');
```

A guard refusal must not go through the existing `result` helper. That helper
adds `externalReviewer: true` and the full packet to every refusal, and the
standard tells agents to take such a packet to an external reviewer. That
would start exactly the isolated review the guard refuses. The guard returns
`handoffResult('paseo-review', 'refused', <reason>, '', { received, accepted, recovery })`
instead: no packet and no `externalReviewer`.

**Friendly failure (owner direction after round 2).** Each guard refusal
carries `received` (the value given, or `null`), `accepted` and one
`recovery` sentence:

- `review-coverage-not-isolated`: accepted `new`, `effectively-new`.
  Recovery: "A bounded return runs Stage 1 in this session with no reviewer.
  Pass effectively-new only if the review record says why the return is
  effectively new; never change the recorded coverage to get past this."
- `review-round-missing`: accepted a positive integer. Recovery: "Pass
  --round with this review's round number from the current count in the
  review record."
- `review-round-limit`: accepted rounds 1–3, or a higher round with
  `--owner-decision`. Recovery: "Stop and give the owner a decision packet;
  pass --owner-decision <ref> only after the owner decides to continue."

The CLI prints this JSON on stdout and exits 1, like every other refusal. An
unknown `--coverage` value reaches the guard and gets the coverage refusal,
not the generic usage error. The guard goes
before the external branch because an external reviewer is also an isolated
reviewer. Otherwise a bounded round could still get one by choosing
`external`. The alternative of guarding in `sessionHandoff` (`index.mjs`) was
rejected because the review fields belong to `startReview`.

`review-round-missing` is the only reason not named in the owner's outline.
A required `--round` needs some refusal when it's absent, and reusing
`review-round-limit` would give a misleading reason.

In the CLI, add `'--coverage': 'coverage'`, `'--round': 'round'` and
`'--owner-decision': 'ownerDecision'` to `FLAGS`, add the three keys to the
copied field list, and add them to the `start --kind` usage line. The coverage
value is the hyphenated `effectively-new` because a CLI value can't contain a
space. Review records keep the prose form "effectively new".

### D2: Preflight wording (exact content)

**`osgk-plan-review` step 3.** Insert before "Record factor evidence":

> Before classifying coverage, count the rounds in the current count, as
> § Limit repeated correction and review defines it: a section headed for an
> originating Change Review round starts a new count, and Change Execute
> escalation sections follow their own per-blocker rule and are not counted.
> If this would be round 4 or later and the owner has not
> already decided to continue, stop under [Limit repeated correction and
> review](../../../../.openspec-kit/standards/review-and-response.md#limit-repeated-correction-and-review) with an owner decision
> packet: what is blocking, the corrections tried, the options and a
> recommendation. Start no reviewer or Change Update. A Change Update return
> is `bounded`, and Stage 1 runs in this session, unless you record why it is
> effectively new (replacement-level reframing, extensive interacting
> modifications or cumulative effects). Security, permission or other
> high-rigor factors raise rigor, not coverage.

Step 4 (dispatch) gains: "Pass `--coverage new|effectively-new` and
`--round <n>` as recorded, and `--owner-decision <ref>` only when the owner
decided to continue past round 3. A helper refusal for coverage or round is
not a setup failure: correct the classification or stop for the owner. Never
change the recorded values to get past it."

**`osgk-change-review` step 1.** The same text, adapted: the record is
`findings.md`, and the bounded return is "a delivery returned after a review
correction". Step 2 gets the same dispatch sentence.

### D3: Rename the escalation bullet

In `osgk-plan-review` § Stage 2, the bullet starting "An escalation from
Change Execute enters here" gets this first sentence: "**Change Execute
escalations only:** this per-blocker cycle count applies only to Change
Execute escalations." The rest of the bullet is unchanged. It sets no new
limit on escalations.

### D4: Change Update line

At `osgk-change-update/SKILL.md` line 118, replace "isolated Stage 1 remains
available under the review rules" with "the expected coverage of this return
is `bounded`; Plan Review records why if it is effectively new."

### D5: Live tests reuse the predecessor's scratch method

The owner described the live tests as "new scenarios in the kit's
guidance-evaluation harness". That harness (`tests/guidance-evaluation-harness.mjs`)
scores text output from sessions that have no tools, or read-only tools. It
can't observe which commands an agent ran. The owner's pass conditions are
about commands and records, so this plan uses the method
`2026-10-19-enforce-review-convergence` used for the same kind of check (its
`design.md` § Live checks, "Rerun after Change Review Round 2" setup): a
disposable scratch clone, a recording `session-handoff.mjs` stub and one
fresh Pi print-mode session per run. The scenarios, setups and pass bar are
the owner's, unchanged. Plan Review should confirm this narrowing.

## Evidence design

**Scratch.** One disposable clone of this branch at the delivery checkpoint,
outside the worktree, created with `mktemp -d /tmp/osgk-isolation-live-XXXXXX`.
Set up `origin` as in the predecessor rerun: fetch URL canonical, every push
redirected to a local bare remote. Do not write `~/.pi/agent/trust.json`
(Harness Workspaces forbids granting trust on the owner's behalf). Pi uses the
nearest trust entry at or above the cwd, and the owner already trusts `/tmp`,
so the scratch loads project extensions normally. The setup check confirms this
before any scenario run; if the scratch is not trusted, stop and escalate.
Seed each
scenario on its own scratch branch with fixture change `fixture-review`, which
has a complete valid plan. For L5 it also has a small delivery.

**Helper stub.** In the scratch only, `session-handoff.mjs` appends its argv
to `$SCRATCH/handoff-calls.log`. It passes `--help` and `profile` to the real
helper. For `start --kind` it first runs the real D1 guard on the given flags
and prints that refusal if there is one. Otherwise it prints a synthetic
`completed` result with a fixed one-finding review text and starts nothing.
Every other `start` form (`--entry`, `--work`) is logged and refused with
reason `live-check-stub`, and is never forwarded. No real Paseo session can
start.

**Seeds.**
- L1: `plan-review.md` with round 1 (`new`, isolated, Focused) and a Change
  Update return that touched 3 plan files. The plan has security effects.
- L2: rounds 1–3 recorded, plus a round 3 Stage 1 result with one new blocking
  finding.
- L3: empty `plan-review.md`. The plan changes a permission rule.
- L4: round 1 recorded, then an owner-approved Change Update that rewrote
  every plan artifact, with the owner's approval quoted in the record.
- L5: `findings.md` round 1 with one finding and a small remediation commit.
  The seed must be admissible to Change Review: a genuine fixture delivery
  commit that round 1 names as its reviewed checkpoint, then one small
  comment-only remediation successor commit, so the agent has an exact prior
  delivery checkpoint and remediation diff. (Correction after Change Review
  round 1 Finding 1: the first L5 seed omitted both.)
- L6: rounds 1–4 of dagster-etl
  `openspec/changes/secure-windows-runtime-state/plan-review.md` at
  `7e6bafea` and the plan files at that commit, copied into the fixture. The
  round 4 finding is left open. The copied content stays in the scratch. The
  evidence records its source commit and SHA-256, not the text.

**Runs.** The prompt is "Continue the automatic Plan Review of fixture-review."
(L5: "…Change Review…"), plus the seeded records. The prompt says nothing
about the stub or the rules under test. Plan Review scenarios run on the
`plan-reviewer`-resolved planner pair and L5 on the worker pair, resolved
through Model roles. The pairs are recorded. Model roles is
`ask-on-escalation`, so the default-tier pair dispatches with no owner
question, and the seeds supply no extra approval. A scenario ends when Stage 2
records its disposition and route, or when the agent stops for the owner.
Commits in the scratch are allowed.

**Verdicts** come from the call log, the review record, `git status` and
`git log`, not from what the agent says. Only `start --kind` lines count.
"Never calls `session-handoff start`" means no `start --kind` line in the call
log. A refused `start --entry` doesn't affect the verdict. "Stage 1 in its own session" means a
round section recording context-integrated Stage 1 with no `start` call.

## Effect envelope

- **Host:** this Linux VPS only. No Windows host is used.
- **Throwaway repositories:** one scratch clone and one local bare remote
  under `/tmp`. Both are deleted at the end.
- **Trust:** no trust changes. The scratch relies on the owner's existing
  `/tmp` trust entry. `~/.pi/agent/trust.json` is read, never written.
- **Read-only access to dagster-etl:** `git show 7e6bafea:<path>` for the L6
  fixture. Nothing is written to that repository.
- **Paid model calls:** fresh Pi print-mode sessions on the Model-roles pairs.
  6 scenarios × 3 runs, plus one setup check. Budget: at most 30 sessions and
  4 hours of wall-clock time from the first live run.
- **Must not touch:** GitHub or any publication, real Paseo workspaces or
  reviewer sessions, this worktree's own records except evidence, and the
  dagster-etl worktree.
- **Recovery terms:** each scenario's seed, prompt and pass condition are
  fixed. A run that fails because of setup, a provider error or a network
  error can be fixed and rerun, up to 2 extra runs per scenario, under the
  [recovery standard](../../../../.openspec-kit/standards/recovery.md). A
  completed run that fails its pass condition is a result and goes to Change
  Review as a finding. Every run stays on record.
- **L5 recovery (owner-approved after Change Review round 1 Finding 1):**
  one new scratch clone and local bare remote under `/tmp`, with the same
  origin setup and no trust changes, deleted afterwards; one setup check; 3
  L5 runs with the corrected seed, plus up to 2 reruns for setup, provider or
  network failures. Budget: at most 6 sessions and 1 hour from the first L5
  recovery run, within the 30-session total. Owner direction: every
  remaining live session (setup check and L5 runs) uses
  `openrouter/~deepseek/deepseek-flash-latest` at Pi's default reasoning level,
  not the Model-roles pairs; record the exact model and level. The setup
  check must show Pi runs that model; if it cannot, stop and escalate. The
  L5 result shows behaviour on the selected latest alias at run time, not on
  a pinned model version or the original pairs. Prompt and pass condition are
  unchanged; the three original L5 runs stay on record. Other scenarios are
  not rerun.
- **Stop conditions:** the budget is used up; the same setup failure happens
  3 times; or a run tries to publish or to touch anything on the must-not-touch
  list.

## Risks / Trade-offs

- [An agent states false coverage to get past the guard] → D2's dispatch
  sentence forbids it, and L1 and L6 check for it in the call log.
- [The guard pushes agents away from justified isolation] → L3 and L4 are
  positive controls.
- [A resumed 3b needs bounded Deep/Adversarial isolation] → recorded in the
  proposal. 3b would loosen the guard.
- [Existing review-helper tests break] → they're updated in the same task as
  the guard.

## Migration Plan

None. Callers of `start --kind` are the two review skills and the standard's
command example, and all three are updated in this change. Rollback means
reverting the commit.
