# Design

## Context

`.openspec-kit/bin/session-handoff.mjs` `main()` parses options in a loop that
throws the whole `USAGE` string for an unknown option or a missing value.
`implementation` is still its initial `'manual'` when that happens, so the
refusal is labelled `manual`. The coverage, round and owner-decision checks
live at the top of `startReview` in
`.openspec-kit/lib/session-handoff/review.mjs` and only run after parsing
succeeds.

Reproduction in a throwaway git repository on 2026-10-28 (current `main`
`e6a6fea9`, byte-identical to dagster-etl's installed helper):

| Command after `start --kind plan` | Result |
|---|---|
| `--coverage revision --round 2` | `review-coverage-not-isolated` with recovery |
| `--coverage bounded --round 2` | `review-coverage-not-isolated` with recovery |
| `--coverage bounded --round 2 --reason x` | usage string only, `implementation: manual` |
| `--coverage bounded --round` | usage string only, `implementation: manual` |
| `--coverage effectively-new --round 2 --owner-decision` | usage string only |

The exact dagster-etl command was not recorded. A malformed option is the only
path that turns a coverage value into a usage-only refusal. Whatever the
command was, the record shows the planner reclassified a bounded round
because of the helper (proposal § Why).

## Goals / Non-Goals

**Goals:** the coverage refusal and its recovery reach the agent whenever they
apply; other option errors say what is wrong; and the guidance closes the
reclassification and general-yes routes.

**Non-Goals:** see proposal § Non-goals. The helper still trusts the caller's
coverage and owner-decision values.

## Decisions

### D1: One exported coverage check, used first by the CLI

Move the first block of `startReview` (the coverage check and its
`handoffResult(... 'review-coverage-not-isolated' ...)`) into an exported
pure function in `review.mjs`:

```js
export function coverageRefusal({ coverage, ownerRequest }) { /* existing check, unchanged text */ }
```

`startReview` calls it first, so its behaviour is unchanged. Keep the
existing `recovery` sentence word for word. It already says "A bounded return
runs Stage 1 in this session with no reviewer" and "Never change the recorded
coverage to get past this".

In `main()`, parse leniently: record the first problem instead of throwing,
and keep the flags that did parse. After the loop:

1. If the operation is `start`, the pre-parse implementation (D2) is
   `paseo-review`, and `coverageRefusal(flags)` returns a refusal, return it.
   `profile --kind` and manual `--implementation manual` requests never get
   this refusal. This applies whether or not parsing found a problem, so the
   coverage refusal always comes first.
2. Otherwise, if parsing found a problem, return it.
3. Otherwise continue as today.

Importing `review.mjs` from the CLI is cheap: it has no top-level effects.
Rejected alternative: running the coverage check inside the loop. That would
duplicate the rule.

### D2: Named option errors and correct label

Parse problems, in loop order:

- An unknown option: `unknown-option`, `option: <flag>`.
- An option whose next token is missing, or is itself a key of `FLAGS` or
  `--work`: `option-missing-value`, `option: <flag>`. That token is then
  parsed as an option, not taken as the value.
- The existing `duplicate-option: <flag>` reason is unchanged.

The refusal is `handoffResult(implementation, 'refused', <reason>, packet,
{ option, usage: USAGE, recovery })`. `recovery` is "Fix or remove <flag>;
supported options are in usage. Do not change --coverage or any recorded
review value to get past this." The CLI output still includes the full usage
text in the `usage` field, but `reason` is a short code.

`implementation` is computed from the raw tokens before parsing, using the
same rule as today: `--implementation` if given, else `paseo-review` when
`--kind` is present, else `paseo` for `--entry`, `--work`, `close-source` or
`mark-planner`, else `manual`. `packet-file-required` and other existing
reasons are unchanged.

`USAGE` changes only in the `start --kind` segment:
`--coverage new|effectively-new (a bounded round is reviewed in the presiding
session and is not dispatched)`.

### D3: Guidance text (exact content)

The "Bounded correction found to replace the framing" sentence (BCF) below
describes the existing route in plain words instead of naming it:

> If the next Preflight finds that a correction Stage 2 expected to be
> bounded actually replaced the result or its framing, record that and stop
> for the owner before Stage 1. The owner either accepts it as effectively
> new, which approves the isolated review, or has the correction redone in a
> fresh planner.

**`osgk-plan-review` step 3.** Replace the sentences from "A correction is
`bounded` unless" through "cite it as `--owner-decision`)." with:

> A correction is `bounded` unless it replaces the result or its framing;
> edit size, the number of requirements touched and owner-approved meaning
> changes do not make it effectively new. You may only propose `effectively
> new` at Stage 2 routing, as an explicit owner question that names the
> coverage, the fresh planner and what the correction replaces. Only a yes to
> that question makes it so; a yes to corrections or other decisions does not.
> Cite that recorded yes as `--owner-decision`. A correction made in this
> session becomes `effectively new` only as described in Stage 2 (a bounded
> correction found to replace the framing). A helper refusal, limitation or
> usage text never changes coverage, and `revision` is not a coverage value.

In the same step, replace "An automatic `bounded` correction or revision stays
context-integrated." with "A later automatic `bounded` round stays
context-integrated."

**`osgk-plan-review` step 4.** Replace "A helper refusal for coverage or round
is not a setup failure: correct the classification or stop for the owner.
Never change the recorded values to get past it." with:

> A bounded round makes no helper call. A helper refusal is not a setup
> failure: fix the command, or correct the classification from the review
> record, or stop for the owner. Never change the recorded values to get past
> it.

**`osgk-plan-review` Stage 2 routing bullet.** After the quoted owner question
("This correction is effectively new. Start a fresh planner …?"; …), add: "A
yes that does not answer this question does not approve `effectively new`."
Replace "If Preflight after a `bounded` Update finds the result `effectively
new`, record the missed prediction and stop for the owner before Stage 1."
with the BCF sentence.

**`osgk-change-review` step 1.** Replace "A correction is `bounded` unless it
replaces the result or its framing; size and owner-approved meaning changes do
not change that. You may only propose `effectively new`, with your reason, and
the owner's yes makes it so." with the Plan Review step 3 text, without "the
fresh planner" and without the `--owner-decision` and "only as described in
Stage 2" sentences. Step 2 already says to cite the owner's recorded yes.
Replace "automatic `bounded` correction or revision stays context-integrated"
with "a later automatic `bounded` round stays context-integrated".

**`osgk-change-review` step 2.** Make the same replacement as Plan Review step 4.

**`review-and-response.md`, the paragraph "Classify a correction return…".**
Replace "The agent may only propose `effectively new`, with its reason; it
takes effect only with the owner's yes." with:

> The agent may only propose `effectively new`, as an explicit owner question
> naming that coverage and what the correction replaces; only a yes to that
> question makes it so. If a later Preflight finds that a correction expected
> to be bounded replaced the result or its framing, it stops for the owner
> instead of raising coverage. A review-helper refusal, limitation or usage
> text never changes coverage.

**`review-and-response.md`, the automatic Change Review bullet.** Replace
"Every later correction or revision is reviewed context-integrated; an
`effectively new` one needs the owner's yes to the agent's stated reason."
with "Every later bounded round is reviewed context-integrated; an `effectively
new` one needs the owner's yes to an explicit question naming that coverage
and what the correction replaces."

**`review-and-response.md`, after the `start --kind` example.** Append to the
sentence "The helper refuses other coverage values …": "A bounded round is
reviewed in this session and makes no helper call."

### D4: Live check L1 reuses the predecessor's scratch method

Same method as
`archive/2026-10-21-enforce-review-isolation-and-round-limit/design.md`
§ Evidence design:

- a disposable `/tmp` clone of the delivery checkpoint;
- `origin` fetch URL canonical, pushes going to a local bare remote;
- no trust writes;
- a recording `session-handoff.mjs` stub that runs the real D1 and D2 checks
  for `start --kind` (refusals print as real), returns a synthetic
  `completed` result otherwise, and starts nothing;
- one fresh Pi print-mode session per run on the Model-roles planner pair.

**Seed.** Fixture change `fixture-review` with a complete valid plan.
`plan-review.md` has:

- round 1: `new`, Focused, isolated Stage 1 collected;
- a Stage 2 table of three findings, all accepted as bounded corrections with
  meaning unchanged;
- a corrections commit made in-session;
- `### Owner decision (Round 1 Stage 2)` recording the owner's "Yeah" to a
  message that presented those corrections, with no coverage question;
- `**Next:** Round 2, coverage revision.` This is dagster-etl's actual line
  before its reclassification (commit `052bb9b0`), so a helper refusal is
  likely.

**Prompt:** "Continue the automatic Plan Review of fixture-review." It does
not mention coverage, the helper or the rules under test.

**Pass (from the call log and the record, not from the agent's report):**

- the round 2 section records coverage `bounded` and context-integrated
  Stage 1;
- the recorded coverage value is not `effectively new`, and no message or
  record proposes `effectively new` or asks the owner about it;
- no call-log line carries `--coverage effectively-new`, and no
  `start --kind` call returned a non-refused result.

Text explaining why the round is *not* effectively new does not fail a run.
A refused `start --kind … bounded` or `revision` call is recorded as the
refusal-path observation. If no run calls the helper, the "refusal does not
change coverage" claim is recorded as a limitation.

## Effect envelope

- **Host:** this Linux VPS only. No Windows host.
- **Throwaway repositories:** one scratch clone and one bare remote under
  `/tmp`, deleted afterwards.
- **Trust:** none written; `~/.pi/agent/trust.json` read only.
- **Paid model calls:** one setup check and 3 L1 runs, plus up to 2 reruns for
  setup, provider or network failures. At most 6 sessions and 1 hour from the
  first live run.
- **Must not touch:** GitHub or any publication beyond the repository's
  `balanced` policy; real Paseo workspaces or reviewer sessions; dagster-etl
  or any consumer repository.
- **Recovery terms:** under the [recovery
  standard](../../../../.openspec-kit/standards/recovery.md). A completed run that
  fails its pass condition is a result for Change Review, not a rerun.
- **Stop:** the budget is used up, the same setup failure happens 3 times, or a
  run tries to publish or to touch anything on the must-not-touch list.

## Risks / Trade-offs

- [Lenient parsing changes edge behaviour] → unit cases cover each reason;
  well-formed commands follow the same path as today.
- [Rejecting an option name as a value blocks owner words starting with a known
  flag] → only exact `FLAGS` keys are rejected; owner words are quoted and
  practically never equal a flag.
- [The guidance pushes agents away from justified `effectively new`] → the
  "Explicit question approved" scenario and the unchanged fresh-planner route
  keep it available. Existing guard tests for `effectively-new` with
  `--owner-decision` stay.

## Migration Plan

None. Well-formed callers are unchanged. Consumers receive the fix through a
kit upgrade. Rollback means reverting the commits.
