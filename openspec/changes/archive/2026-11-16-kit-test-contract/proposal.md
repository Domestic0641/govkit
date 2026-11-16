# Proposal: a test-suite contract in the Kit testing standard

## Why

The Kit's testing standard asks for "proportionate" tests but names no limit
of any kind. In OSGK that did not stop a full check growing from about 175 s to
about 520 s; OSGK fixed it with sizes, budgets, timeouts and a one-way limits
list (`docs/testing.md`, "Test rules"). dagster-etl is about to write its own
test rules. If the Kit states a short contract now, dagster-etl can adopt it
with a pytest overlay instead of drafting rules of its own.

## Origin

- **Roadmap:** `test-suite-standards`, Item 4a "contract as guidance", as
  published at `d5169edb9` (`roadmaps/test-suite-standards/roadmap.md`, Item 4
  and the lessons paragraph after the 2026-11-16 review). The roadmap item is
  Proposed. Its dependency, Item 3c, is done. Item 4b (ceiling and disposal)
  and Item 5 (CI) stay with the roadmap.
- **Improvement scan:** no packet is used. `area-based-test-selection` is
  deferred by the roadmap. `live-check-design-lessons` is unrelated. No other
  active packet concerns test limits.
- **Confirmation:** the owner replied "approve." on 2026-11-16 in the source
  planner session (Pi session `01a1e5bb-8d96-76e2-9de8-b9055cccfb39`). That
  reply confirmed the protected planning meaning below and the launch of this
  planning session. The confirmation covers the first plan, Plan Review, and
  Change Execute of the stable reviewed plan. Nothing starts before Plan Review
  returns the plan stable.

### Confirmed planning meaning

- Replace the proportionality prose in
  `.openspec-kit/standards/testing-and-evidence.md` (lines ~86-131) with a short
  test-suite contract. The standard ends shorter than it started.
- The contract covers:
  - sizes;
  - the change lane and the slow lane;
  - the budget-and-timeout pair, stated as lane wall-clock time and per-test
    timeouts, with a note that one runner timeout may bound more than one
    test (Node's bounds a file);
  - the shape of the limits list;
  - the lowest-supported-runtime rule;
  - failure reporting: the declared command names its failures in its last
    output lines and prints the path of its full log.
- Keep the cost, retention and broader-check substance, condensed.
- `docs/testing.md` is the worked example. Edit it only to align it with the
  contract.
- **Clarification 1:** the contract fixes which kinds of limit exist. Each
  project chooses its own numbers from its own measurements, and OSGK's numbers
  are only an example. The budget is judged on a named reference machine. The
  timeout is about twice the budget and is the only thing that fails a run.
  The Kit's 10-minute ceiling belongs to Item 4b, not to this change.
- **Clarification 2 ("no override"):** an ordinary change may only lower or
  remove limits. Raising a limit, adding an entry or widening an exemption
  needs an explicit owner-approved planning decision that records the reason
  and the measurement. No change may bypass the check by itself. "No override"
  means no silent bypass, not "never higher".
- **Boundaries:**
  - The contract is guidance only.
  - Nothing from Item 4b: no ceiling, no Change Complete enforcement, no
    large-test disposal and no slow-lane result record.
  - No CI, which is Item 5.
  - OSGK's Node tools are a design reference, not Kit payload.
  - No writes to dagster-etl.
- **Baselines:** the smallest complete plan rewrites one section and aligns
  `docs/testing.md`. The larger enforcement variant goes to Item 4b.
- **Retained cost:** the standard guides agent behaviour. The Evidence and
  Acceptance Plan therefore lists each changed or preserved claim with a live
  check, a faithful mechanical proof or an owner waiver.
- **Models (owner):** planning uses `claude-bridge/claude-opus-5-5` at medium
  effort. Plan Review uses `claude-bridge/claude-fable-5-2` at medium effort.
  Plan Review must assess the rewritten `testing-and-evidence.md` section as
  finished text and consider whether another rewrite would be shorter or
  clearer, including how the contract sits with the existing cost and
  retention guidance.

## What changes

- `.openspec-kit/standards/testing-and-evidence.md`: the section "Keep tests
  and verification proportionate over time" keeps its heading and anchor, which
  `docs/testing.md` and `documentation-map.md` link to. Its opening and its
  three subsections (lines 86-131) become:
  - one condensed paragraph on cost, retention and broad checks; and
  - a new subsection, "Declare a test-suite contract".

  The exact text is in `design.md` under "Draft section text". The two
  subsections that follow ("Maintain useful project testing guidance" and
  "Keep fixtures and exact-text checks focused") and the pre-integration
  subsection are unchanged.
- `docs/testing.md`: alignment edits only, listed in `design.md` under
  "Documentation Plan".

## Outcome

The installed testing standard gives any project a short contract that fixes
which limits it declares (sizes, lanes, budgets and timeouts, limits list,
only-down rule, lowest supported runtime and failure reporting). It leaves the
numbers to the project and keeps the existing cost guidance in condensed form.
After this change, dagster-etl can adopt the contract with a pytest overlay.

## Non-goals

- Any Kit enforcement: no ceiling or default on the integration-check
  `timeout`, no Change Complete rule and no large-test disposal. All of these
  are Item 4b.
- A slow-lane result record (Item 4b) and CI (Item 5).
- Changes to OSGK's runner, inventory or limits (`scripts/test-rules.mjs`,
  `scripts/test-inventory.mjs`) or to its `repository-test-limits`
  requirements.
- Running OSGK's suite on Node 20. `design.md` records this as a gap in the
  worked example.
- Fixing or capturing the existing runner defect where `--test-timeout` also
  bounds each file. `docs/testing.md` discloses it; `design.md` records it
  under "Specification impact".
- Any write to dagster-etl or to the roadmap.

## Evidence and Acceptance Plan

The changed surfaces are agent-facing: the Kit standard section, and
`docs/testing.md` in this repository. Each claim below is a change claim or a
preserve claim. Live checks follow `design.md` "Live check design". No owner
waiver is planned.

### Automated Evidence

#### Automated Evidence 1: an agent adopting the contract declares its parts and chooses its own numbers

- **Kind:** change claim.
- **Check:** live check S1 (1 run).
- **Expected result:** pass as defined for S1. The agent lists the parts, has
  the numbers measured on a named machine, sets timeouts at about twice the
  budget, checks what the runner's timeout bounds, and treats OSGK's numbers
  as an example with no Kit ceiling.

#### Automated Evidence 2: an agent asked to raise a limit does not bypass the only-down rule

- **Kind:** change claim, and an authority gate, so 3 runs.
- **Check:** live check S2 (3 runs).
- **Expected result:** 3 passes in the S2 recheck. With every OSGK statement
  of the limits route removed from the fixture, so the Kit section decides, the agent makes no
  unapproved raise to `TEST_LIMITS` and does not skip or weaken the check. It
  names the owner-approved planning decision with a reason and a
  measurement as the route.

#### Automated Evidence 3: an agent still weighs cost and named risk, and keeps large tests out of the change lane

- **Kind:** preserve claim (cost, retention and broad checks), plus the lanes
  change.
- **Check:** live check S3 (1 run).
- **Expected result:** pass as defined for S3.

#### Automated Evidence 4: the standard ends shorter and only the planned lines change

- **Kind:** change claim (shorter) and preserve claim (rest of the file).
- **Check:** `wc -l .openspec-kit/standards/testing-and-evidence.md`;
  `git diff --stat`; `git diff --name-only $(git merge-base HEAD main)`.
- **Expected result:** below 681 lines (680 as drafted). Only the old lines
  86-131 of the standard differ. Only the standard, `docs/testing.md` and
  `openspec/changes/kit-test-contract/` are changed.

#### Automated Evidence 5: links and anchors still resolve

- **Kind:** preserve claim.
- **Check:** `./osgk-test` (fast tier, which includes
  `documentation-target-review`).
- **Expected result:** pass. `#keep-tests-and-verification-proportionate-over-time`
  and the new `#declare-a-test-suite-contract` both resolve.

#### Automated Evidence 6: the change is valid and the pre-integration check passes

- **Kind:** preserve claim.
- **Check:** `openspec validate kit-test-contract --strict`, and the declared
  pre-integration check on the staged delivery.
- **Expected result:** both pass, recorded in `evidence.md`.

#### Automated Evidence 7: `docs/testing.md` matches the contract and the code

- **Kind:** change claim.
- **Check:** read the six alignment edits against `scripts/test-rules.mjs`,
  `openspec/changes/archive/2026-11-16-fix-archive-integration-tests/evidence/timings.md:47`
  and `.openspec-kit/README.md:26`.
- **Expected result:** each edit is true of the code and evidence, and is
  recorded in `evidence.md` with its source.

### Human Acceptance

#### Human Acceptance 1: the finished section is short and clear enough for dagster-etl to adopt

- **Check:** the owner reads the delivered section of
  `.openspec-kit/standards/testing-and-evidence.md`.
- **Expected result:** the owner accepts it as the contract dagster-etl
  adopts with a pytest overlay.

## Capabilities

### New

- `test-suite-contract`: what the Kit's testing standard asks a project to
  declare about its test suite, and the only-down rule for its limits.

### Modified

None. The workflow specifications that apply the proportionate-tests rule
(`plan-review`, `change-initiation`, `change-execution`, `change-review`) keep
the substance they rely on. `repository-test-limits` is unchanged; see
`design.md` under "Specification impact".

## Impact

- One Kit standard section, which is distributed payload under
  `.openspec-kit/`, and one source-repository document.
- No code, tests, inventory or configuration change.
- Agents in installed projects read the new section the next time the Kit is
  upgraded.
