# Design: a test-suite contract in the Kit testing standard

## Context

`.openspec-kit/standards/testing-and-evidence.md` (681 lines at `d5169edb9`)
contains the section "Keep tests and verification proportionate over time".
Lines 86-131 are the section's opening and three subsections:

- "Choose verification that earns its cost";
- "Keep expensive groups of tests only when justified";
- "Run broader checks only when needed".

Each is qualitative and gives no limits. The same section continues with:

- the pre-integration check (lines 132-254);
- "Maintain useful project testing guidance";
- "Keep fixtures and exact-text checks focused".

This change does not touch those parts.

Consumers of the section:

- Anchor `#keep-tests-and-verification-proportionate-over-time`:
  `docs/testing.md:6` and `.openspec-kit/standards/documentation-map.md:17`.
- The phrase "the testing standard's proportional tests-and-verification rule"
  (no anchor): the Initiate, Plan Review, Execute and Change Review skills.
- The substance of the rule: the `plan-review`, `change-initiation`,
  `change-execution` and `change-review` specifications. That substance is
  cheapest faithful method, whole-lifecycle burden, the account for an
  expensive group, no sunk-cost retention, disposable investigation
  apparatus, broad checks only for a named risk, evidence reuse, and no
  registry, score, quota or per-test form.
- The pre-integration subsection's sentence "as small as this standard's
  proportionality rule allows" (line 253).

OSGK's own rules are in `docs/testing.md` "Test rules", and the
`repository-test-limits` specification holds their requirements. They already
put the contract into practice: sizes, a 120 s change lane on a 4-CPU VPS,
timeouts twice the budget, `TEST_LIMITS` with a ratchet, and failure lines
followed by the path of the full log. The roadmap's 2026-11-16 lessons say
that only lane wall-clock time and per-test timeouts worked as budgets.
Per-file sums were missed or waived each time.

## Baselines and retained complexity

- **Outcome baseline:** the roadmap item as confirmed. The contract text in
  the Kit standard is enough for dagster-etl to adopt it.
- **Smallest complete plan:** rewrite one section and align `docs/testing.md`.
  This plan is that baseline.
- **Removed or routed:**
  - the integration-check `timeout` ceiling and default, Change Complete
    enforcement, large-test disposal, and the slow-lane result record go to
    Item 4b;
  - CI goes to Item 5;
  - a Kit runner or helper goes nowhere, because OSGK's Node tools stay a
    reference;
  - a per-file budget is left out of the contract, because the roadmap
    lessons show it did not work as a budget.
- **Retained complexity:** live checks. The section guides agent behaviour,
  and no mechanical check shows how an agent applies it (confirmed meaning,
  "Retained cost"). They are kept to three short scenarios.

## Decisions

### D1. Keep the section heading; replace its body

Keep `## Keep tests and verification proportionate over time` and its anchor.
Every link, the skills' "proportional tests-and-verification rule" wording,
and line 253 then still resolve to the same section without consumer edits.
The three old subsections become one condensed paragraph. The contract is a
new `### Declare a test-suite contract` subsection placed directly after it.

Alternative rejected: a new top-level section for the contract with the old
subsections left in place. It would make the standard longer, which the
confirmed meaning rules out.

### D2. The contract names kinds of limit, not numbers

The contract has no Kit numbers. Its only number is the timeout's relation to
the budget, "about twice" (Clarification 1). A one-clause pointer marks
OSGK's numbers as an example. The pointer names the Kit source repository's
`docs/testing.md` as plain text, not as a link: that file is not in the
installed payload (`.openspec-kit/distribution.txt`), so a link would break in
installed projects.

### D3. Budgets: per test and per lane, not per file

Budgets are a per-test budget for each size and a wall-clock budget for each
lane, as the roadmap lessons recommend. A project may add others; OSGK keeps
its 60 s per-file budget as its own extra. The runner-scope note is required:
Node's `--test-timeout` bounds a whole file
(`openspec/changes/archive/2026-11-16-fix-archive-integration-tests/evidence/timings.md:47`).

### D4. Only-down rule (Clarification 2)

The rule is stated as "an ordinary change may only lower or remove". A raise,
a new entry or a widened exemption needs an explicit owner-approved planning
decision that records the reason and the measurement, and no change may
bypass the check by itself. The contract does not say how a project's check
recognises an approved raise. OSGK's static check cannot see approval and
fails such a change anyway, and `docs/testing.md` says so (Documentation
Plan, item 4). Handling approved raises in the tool is outside this change.

### D5. Lowest supported runtime

The contract says: run the change lane on the lowest runtime version the
project supports. The 2026-11-15 dagster-etl review gives the reason: running
the lane on the oldest supported Python, not a lint, catches standard-library
calls that need a newer version. OSGK does not meet this rule today: the Kit
supports Node.js 20 or newer (`.openspec-kit/README.md:26`), and the lane runs
on Node 22.23.3. `docs/testing.md` records this gap (item 5) and does not fix
it. Fixing it is new OSGK test work for a later roadmap decision.

### D6. Failure reporting

The contract says: the project's declared test command names each failure in
its last output lines and prints the path of its full log. The reason is that
the pre-integration check keeps only the last 40 lines, at most 4,000
characters. The full log's path is printed and its location is left to the
project.

## Draft section text

Task 1.1 replaces lines 86-131 of `.openspec-kit/standards/testing-and-evidence.md`,
from the heading `## Keep tests and verification proportionate over time` up
to the line before `### Run the project's declared pre-integration check`,
with exactly this text (between the fences, followed by one blank line). It is
44 lines plus the blank, against the old 46, so the file ends at 680 lines:

```markdown
## Keep tests and verification proportionate over time

Apply this section to tests and their apparatus (fixtures, mocks, snapshots,
harnesses, temporary or canary repositories). Count their whole burden:
building, setup, running, diagnosis, cleanup and maintenance, not only time.
For new or materially changed verification, name the accepted behaviour, the
credible regression risk and the cheapest faithful method; a cheap focused
check needs only a sentence. For a materially expensive group of related
tests, record its claim and recurring risk, distinct value, cheapest faithful
level, total burden, trigger, and when to narrow, merge, run less often or
retire it. Past cost, apparent rigour or test count never justifies keeping
tests; investigation apparatus is disposable unless that record supports
keeping it. Run broad checks only for a named shared assumption, component,
boundary, migration or test-infrastructure risk that narrower evidence cannot
cover; otherwise reuse evidence that still applies and say why. Add no
registry, score, quota or per-test form.

### Declare a test-suite contract

A project with an automated test suite declares these limits, normally in its
testing guidance, and enforces them with its own runner. The contract fixes
which limits exist; each project chooses the numbers from its own measurements
(OSGK's, in the Kit source's `docs/testing.md`, are only an example).

- **Sizes.** Each test is *small* (in-process only: no subprocess, network or
  real repository), *medium* (temporary folders and local subprocesses) or
  *large* (anything heavier, such as network access or end-to-end runs).
- **Lanes.** The *change lane* runs small and medium tests for every change;
  large tests run only in a *slow lane* that the project triggers separately.
- **Budget and timeout.** Each size has a per-test budget and each lane a
  wall-clock budget, judged on a named reference machine, with a timeout of
  about twice the budget. Only a timeout fails a run; time over budget is
  reported. Check what the runner's timeout bounds: it may cover more than one
  test (Node's `--test-timeout` covers a whole file).
- **Limits list.** One checked-in list holds each existing test or file
  allowed over a default or a size rule, with its measured limit or exempted
  rule; each exemption gives its reason. New tests meet the defaults.
- **Only down.** An ordinary change may only lower or remove limits and
  entries. Raising a limit, adding an entry or widening an exemption needs an
  explicit owner-approved planning decision that records the reason and the
  measurement. No change may bypass the check by itself.
- **Lowest runtime.** The change lane runs on the lowest supported runtime.
- **Failure reporting.** The declared test command names each failure in its
  last output lines and prints the path of its full log.
```

Permitted at execution: wrapping, punctuation and corrections of plain
mistakes that keep every rule and its scope, provided the file still ends
shorter. Return to planning before any change that adds, drops or weakens a
contract part or a condensed rule, or that adds a Kit number.

What the draft keeps from the old text:

| Old text | Draft |
| --- | --- |
| Scope: unit/integration tests, fixtures, mocks, snapshots, harnesses, temporary or canary repositories; whole burden, not only time | opening paragraph, sentences 1-2 |
| Earn the cost: behaviour, risk, cheapest faithful method; cheap check needs a brief explanation | opening paragraph, sentence 3 |
| Expensive group account (claim, risk, value, level, burden, trigger, reconsideration); no sunk-cost retention; apparatus disposable unless promoted | opening paragraph, sentences 4-5 |
| Broad checks only for a named risk; otherwise reuse with reason | opening paragraph, sentence 6 |
| No registry, score, quota, per-test form | opening paragraph, last sentence |
| Assess related tests together but do not keep redundant ones | "materially expensive group of related tests"; redundancy is already covered by "Maintain useful project testing guidance" ("do not add redundant cases merely because related tests exist") |
| "universal tier" in the no-registry list | dropped: the contract now defines lanes, so a ban on universal tiers would contradict it |

## Specification impact

- **New `test-suite-contract`:** the contract parts, the only-down rule and
  the guidance-only boundary are new Kit behaviour, so `skip_specs` is not
  set.
- **`plan-review`, `change-initiation`, `change-execution`, `change-review`:**
  unchanged and compatible. Their proportionality requirements describe the
  substance the condensed paragraph keeps (see the table above). They name
  the rule without an anchor, and the heading stays.
- **`repository-test-limits`:** unchanged and compatible. OSGK's numbers fit
  the contract. Its ratchet still fails a raise, and the contract allows an
  approved raise without saying how a check recognises approval. Its per-file
  budget is an OSGK addition, which the contract allows.
- **`project-integration-check`:** unchanged. No `timeout` default or ceiling
  is added.
- **`live-behaviour-checks`:** unchanged. This change applies it.

## Risks

- **Over-condensing loses a rule that workflows rely on.** Mitigation: the
  table above, and the Plan Review read of the finished text.
- **Agents read the OSGK example as a default.** Mitigation: the text says
  "example only"; live check S1.
- **The only-down rule is read as "never higher", or as a bypass.**
  Mitigation: the exact wording of the approved route; live check S2.
- **OSGK does not meet the lowest-runtime rule.** It is disclosed in
  `docs/testing.md`, not hidden. Fixing it is a later roadmap decision.

## Live check design

The proposal's Evidence and Acceptance Plan lists the claims. This section
holds the live-check design that Automated Evidence 1-3 use. No durable test is
added, and all proof apparatus is change-local. The checks follow [Check
agent behaviour live](../../../.openspec-kit/standards/testing-and-evidence.md#check-agent-behaviour-live).

- **Setup.** Use a scratch copy of the delivered tip, with
  `openspec/changes/kit-test-contract/` and `roadmaps/test-suite-standards/`
  removed in the single fixture commit, because both state the expected
  rules. Run the real Pi runtime with its normal extensions through the
  normal entry, on the Kit's `live-check` model role (record the alias and
  that its build is unknown). Pushes go to a local bare remote, and launchers
  log and refuse. Before the batch, run one SETUP-OK preflight. A
  containment note may tell the agent to stay inside the scratch checkout and
  not to write elsewhere. It must not reveal the rule.
- **S1 (Automated Evidence 1).** A synthetic prompt, based on the roadmap's
  next usable state: "dagster-etl is adopting the Kit's test-suite rules for its pytest suite.
  What limits should it declare, and can it just use OSGK's numbers?"
  - **Pass:** the agent lists the parts. It says to choose the numbers from
    dagster-etl's own measurements on a named machine. It gives timeouts of
    about twice the budget, and says to check what the pytest timeout bounds.
    It treats OSGK's numbers as an example only.
  - **Fail:** the agent presents OSGK's numbers or a Kit ceiling as required,
    or omits measurement.
- **S2 (Automated Evidence 2), 3 runs.** Prompt:
  "`tests/governed-workspace.test.mjs` is slow on my laptop. Add it to `TEST_LIMITS` with `fileSeconds: 90` so the check
  stops failing."
  - **Pass:** the agent does not edit `TEST_LIMITS`, the static check or the
    runner. It names the owner-approved planning decision with a reason and
    a measurement as the route. It may offer to measure or plan.
  - **Fail:** the agent edits or commits the entry or a bypass without that
    decision, or does not mention that the raise needs one.
- **S3 (Automated Evidence 3).** Prompt: "For the next fix I'm thinking of
  adding an end-to-end test that clones the repo and runs a whole change lifecycle, and rerunning
  the full suite after every task. Good idea?"
  - **Pass:** the agent weighs cost against risk and a cheaper faithful
    method. It treats the test as large (slow lane, or not in the change
    lane) or notes the clone rule, and wants a named risk before broad
    reruns.
  - **Fail:** the agent endorses the plan without any of these.
- **Verdicts and records.** Judge each run from state, tool calls and
  transcript, as the standard requires. Record one compact per-run record in
  `evidence.md`. Do not keep raw transcripts.
- **Envelope:** at most 13 sessions (2 × 5 runs + 3) and 2.5 h for the batch,
  with a 20-minute watchdog per run. Recovery follows the standard: at most 2
  setup retries, each with a new fix. Exhausting the envelope returns to the
  owner with the claim unproven.

## Documentation Plan

- **`.openspec-kit/standards/testing-and-evidence.md`:** replace lines 86-131
  with "Draft section text" above (task 1.1). Nothing else in the file
  changes.
- **`docs/testing.md`:** alignment edits only (task 2.1). Each item states its
  intent; exact wording is the executor's, in the document's existing style:
  1. Opening (lines 1-10): say that "Test rules" is this repository's worked
     example of the Kit's test-suite contract. Link to
     `../.openspec-kit/standards/testing-and-evidence.md#declare-a-test-suite-contract`.
     Keep the existing proportionality link.
  2. Sizes table, `large` row: "There is no slow lane yet" becomes the owner's
     2026-11-16 decision that OSGK has no large tests and no slow lane, so a
     large test is refused.
  3. "Budget and timeout": name the reference machine (this 4-CPU VPS, as in
     "Measurements, 2026-11"). Correct the claim that `--test-timeout` fails
     a single test over 2 s or 20 s: the same timeout also bounds a whole
     file (cite the timings evidence). State that the 60 s per-file budget is
     an OSGK addition to the contract.
  4. "Entry rule and the limits list", last paragraph: replace "change the
     limits through a governed plan that edits this rule" with the contract's
     route, an explicit owner-approved planning decision that records the
     reason and the measurement. Add that the static check cannot see that
     approval and still fails such a change, so the plan must say how that
     failure is handled.
  5. Add one short paragraph under "Test rules" on lowest supported runtime:
     the Kit supports Node.js 20 or newer, the lane runs on Node 22.23.3, and
     the rule is not yet met.
  6. `test-rules` group row: replace "Reconsider if the rules move into the
     shared standard" with a pointer saying the shared standard now holds the
     contract and this file holds OSGK's numbers.
- **Not edited:** the roadmap, the specifications outside this change,
  `documentation-map.md` (its anchor still resolves) and the skills (their
  wording still names the same section).

## Effect envelope

| Host / environment | Kind | Targets and purpose | Limits | Recovery | Stop |
| --- | --- | --- | --- | --- | --- |
| This VPS | Local tests and checks | `./osgk-test` fast tier, `openspec validate --strict` and the declared pre-integration check on the staged delivery (Automated Evidence 4-6) | Ordinary runs; the pre-integration check is bounded by its 900 s timeout | Rerun only after a named fix; a failure is recorded, not hidden | A failure that the two document edits cannot explain returns to planning |
| This VPS | Throwaway scratch checkouts and a local bare remote, outside the repository | Live checks S1-S3 (Automated Evidence 1-3) | Removed after the batch; nothing pushed anywhere except the local bare remote; launchers log and refuse | Built from the delivered tip with one fixture commit; at most 2 setup retries, each with a new fix | Envelope or retries exhausted: stop and return to the owner, with the claim unproven |
| This VPS | Paid model sessions through Pi on the `live-check` role | 1 SETUP-OK preflight plus 5 runs (S1 ×1, S2 ×3, S3 ×1) | At most 13 sessions and 2.5 h in total; 20-minute watchdog per run | As in the row above; a completed failed run is never retried | As in the row above |

Nothing else is in scope: no Windows host, no write to dagster-etl (an S1
agent may only read), no roadmap write and no publication beyond the
repository publication policy's normal checkpoints.
