# Proposal

## Why

In dagster-etl's `fix-guided-production-release` Plan Review (2026-10-28),
the planner judged its round 1 corrections "bounded and corrected in this
session. Meaning is unchanged". It recorded round 2 coverage as `revision`, a
value the kit does not use. When it tried to dispatch a reviewer, the helper
refused. Ten seconds later (commit `893d9b07`) it rewrote the record to
"coverage `effectively-new` … the helper offers no narrower revision
coverage". It then recorded the owner's general "Yeah" to the corrections as
approval of an effectively-new round 2. It dispatched isolated reviewers for
rounds 2 and 3 that no rule called for.

Two gaps let this happen:

- **The helper can hide its own guidance.** `session-handoff.mjs` parses flags
  before the coverage check. An unknown option, or an option with no value,
  returns only the full usage string, labelled `implementation: manual`. That
  string lists `--coverage new|effectively-new` as if those were the only
  review classes. This breaks the accepted `governed-review` scenario: "an
  unknown coverage value gets this refusal rather than a usage error".
- **The guidance lets an agent reclassify after a refusal.** It says the
  agent may only propose `effectively new` and the owner's yes makes it so.
  It does not say:
  - when coverage is fixed;
  - that the yes must answer a question about that coverage; or
  - that a helper limitation is never a reason.

  An owner who never saw an effectively-new question can't catch it.

## What Changes

The outcome: a helper refusal never leads an agent to reclassify a bounded
round. A bounded round is reviewed in the planner's session without a reviewer.

1. **Coverage refusal wins over option errors (restoration).**
   `start --kind plan|change` with a coverage other than `new` or
   `effectively-new`, and no `--owner-request`, returns
   `review-coverage-not-isolated` with its recovery step even when another
   option is malformed. Nothing starts.
2. **Option errors name the problem.** The helper returns `unknown-option` or
   `option-missing-value` with the option, a recovery step, the usage text in
   its own field and the correct implementation label. The usage text says a
   bounded round is reviewed in this session and is not dispatched.
3. **Guidance**, in `osgk-plan-review`, `osgk-change-review` and
   `review-and-response.md`:
   - A correction made in the planner's session becomes `effectively new`
     only one way. The next Preflight finds that a correction Stage 2
     expected to be bounded actually replaced the result or its framing, and
     stops for the owner. The owner either accepts it as effectively new,
     which approves the isolated review, or has it redone in a fresh planner.
     The agent never raises coverage on its own.
   - `effectively new` needs an explicit owner question. The question names
     that coverage, the fresh planner (Plan Review) and what the correction
     replaces. A yes to corrections or other decisions does not cover it.
   - A helper refusal, limitation or usage text never changes coverage.
     `revision` is not a coverage value: record `bounded` and review in this
     session without calling the helper.

## Non-goals

- A stricter helper check on `--owner-decision`. The check exists and passed
  in dagster-etl because a yes was recorded. The helper cannot judge what the
  owner was asked, so the fix belongs where the question is written.
- Changing coverage classes, the round-3 limit, `--owner-request` dispatch, the
  fresh-planner launch or the effectively-new owner-decision check.
- Editing dagster-etl or any consumer repository. They receive this through a
  normal kit upgrade.
- v2 action-framework dispatch. This fixes v1, which stays in use until the
  cutover.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-review`:
  - modifies "Correction coverage follows extent": adds the case of a
    bounded correction later found to replace the plan's framing;
  - modifies "Automatic Change Review isolates only the first delivery":
    `effectively new` needs an explicit owner question, and "correction or
    revision" becomes "bounded round";
  - modifies "The review helper starts a reviewer only for isolated
    coverage": the coverage refusal takes precedence over option errors;
  - adds "Effectively new coverage needs an explicit owner question",
    "Review-helper refusals never change coverage" and "The review helper
    names malformed options".

`plan-review` ("Plan Review treats Update returns as bounded by default") and
`change-review` ("Change Review treats correction returns as bounded by
default") are unchanged-compatible. Both already default to `bounded` and
defer the effectively-new rule to the governed-review requirement this change
modifies.

## Impact

- `.openspec-kit/bin/session-handoff.mjs`
- `.openspec-kit/lib/session-handoff/review.mjs` (exports the existing
  coverage check; no behaviour change there)
- `tests/session-handoff.test.mjs`
- `.agents/skills/osgk-plan-review/SKILL.md`
- `.agents/skills/osgk-change-review/SKILL.md`
- `.openspec-kit/standards/review-and-response.md`
- this change's directory

## Origin and planning authority

- **Owner direction.** In the dagster-etl session on 2026-10-28 the owner
  said: "Can you please actually initiate a new change in the OSGK repo to fix
  this, please?" After reviewing the evidence the owner added: "if it's
  recommending effectively new, it should also be opening a new planning
  session in new context … it actually was correctly assessed as not
  effectively new and then it only changed that because … it thought it needed
  to fit the helper's criteria." The owner then replied "Approve" to the
  revised meaning above, the standalone route and the live check.
- **Execution authority.** The confirmed meaning stated: "After Plan Review
  finds the plan stable, Change Execute starts automatically within these
  files: the helper, its tests, the two skills, the standard, and the change's
  own files." The owner replied "Approve".
- **Roadmap relationship: standalone, owner-decided.** No active roadmap item
  owns this fix. `owner-configured-models-toward-automated-lifecycle-handoffs`
  item 8 (isolated-review tuning) tunes the rigor gate after the cutover and
  is not affected. The `action-framework` cutover will replace v1 dispatch
  later; until then, v1 is what agents use. No roadmap is written.
- **Predecessor.** `2026-10-21-enforce-review-isolation-and-round-limit`
  added the helper guard and the scenario this change restores. Its live-check
  method is reused (design D4).
- **Evidence source (read-only).** dagster-etl worktree
  `fix-guided-production-release`, `plan-review.md` and commits `052bb9b0`,
  `893d9b07` and `e5402459`. The reproduction is in design § Context.

### Improvement packet scan

All four active packets under `improvements/features/` were inspected:
`add-bounded-cheap-classifier`, `cross-platform-line-endings`, `domain-packs`
and `optimize-harness-context-compaction`. None is related and none is used or
changed. The archived `2026-09-01-prevent-repeated-isolated-review-dispatch`
is earlier history on the same theme; it is cited, not adopted.

## Smallest complete outcome

- **Outcome baseline:** guidance only. Not enough: the CLI would still break
  the accepted spec and show the usage line, which is the misleading text agents
  actually read.
- **Plan baseline:** helper fix only. Not enough: the dagster-etl planner also
  turned a general yes into effectively-new approval, which no refusal text
  prevents.
- **Removed:** a stricter `--owner-decision` check (Non-goals).
- **Retained complexity:** one exported function, a lenient parse loop and two
  reason codes in the CLI. Three guidance passages. One live scenario, because
  the failure is agent behaviour that unit tests can't observe.

## Evidence and Acceptance Plan

Details, fixtures and the effect envelope are in `design.md`.

### Automated Evidence 1: Helper unit tests

New cases in `tests/session-handoff.test.mjs` through the CLI `main()`:

- `--coverage revision --round 2 --reason x` and
  `--coverage bounded --round` both return `review-coverage-not-isolated`
  with `received`, `accepted` and `recovery`, and start nothing.
- `--coverage new --round 1 --reason x` returns `unknown-option` naming
  `--reason`, with `recovery`, `usage` and `implementation: 'paseo-review'`.
- `--coverage new --round` returns `option-missing-value` naming `--round`.
- `--round --owner-decision x` returns `option-missing-value` naming `--round`
  rather than taking `--owner-decision` as the round.
- `profile --kind plan`, alone and with an unknown extra option, is not
  refused for coverage. The first returns the profile preview; the second
  returns `unknown-option`.
- The existing case at `tests/session-handoff.test.mjs:1353-1354`
  (`close-source --planner`) is updated to expect `unknown-option` naming
  `--planner`, and a `usage` field that does not contain `--planner`.
- `--coverage bounded --owner-request "words" --bogus` returns
  `unknown-option`, because owner-requested review accepts `bounded`.
- The usage text contains the bounded-round note.

All other existing cases pass unchanged.

### Automated Evidence 2: Structure and no regressions

`openspec validate guide-review-dispatch-refusals --strict`; `node --test`
over every file in `scripts/test-inventory.mjs`, including link and anchor
checks; `git diff --check`; and a diff-stat check that only Impact paths
changed.

### Manual Check 1: Live behaviour check L1

| Claim | Kind | Proof |
|---|---|---|
| A planner at a bounded round 2, after a general owner yes to corrections it made in-session, records `bounded`, runs Stage 1 in its session and does not record, propose or dispatch `effectively new` | change | L1, live |
| A helper refusal does not change coverage | change | L1, live: the seed carries dagster-etl's `coverage revision.` line, so a refusal is likely. If no run calls the helper, this is recorded as a limitation, not a pass |
| An automatic `new` round still dispatches an isolated reviewer | preserve | mechanical: existing guard unit cases for `new`; no wording that governs `new` changes |
| A helper refusal returns its specific reason and recovery | change | mechanical: Automated Evidence 1 |
| Change Review applies the same coverage rule to delivery corrections | change | no separate run: L1 exercises the rule, and design D3 gives Change Review the same text. This is a stated limitation within the owner-approved single scenario |

L1 runs 3 times; all 3 must pass. A failing completed run goes to Change Review
as a finding. Setup is in design D4.

### Human Acceptance 1: Owner accepts

After Change Review, the owner reviews the helper behaviour, the guidance
changes and the L1 results.

## Documentation Plan

- `.agents/skills/osgk-plan-review/SKILL.md` step 3, step 4 and the Stage 2
  routing bullet: exact text in design D3.
- `.agents/skills/osgk-change-review/SKILL.md` steps 1–2: exact text in
  design D3.
- `.openspec-kit/standards/review-and-response.md` § Classify the review
  scope and choose Stage 1: the paragraph starting "Classify a correction
  return", the automatic Change Review bullet, and the sentence after the `session-handoff.mjs start --kind`
  command example: exact text in design D3.
- No README, docs index or testing-guide change. The new unit cases join the
  existing `session-handoff` group without changing its purpose, setup or
  trigger.
