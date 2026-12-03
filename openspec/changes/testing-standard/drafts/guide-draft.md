# `docs/testing.md` edits (planner's draft, after the meaning correction)

This repository's testing guide follows the kit's testing-guide template (`.openspec-kit/templates/project/testing-guide.md`). The numbers stay where the guide's [Test rules](#test-rules) already state them; the new section names this repository's level and points to where each item of the template is met. Sentence replacements; each "Before" is exact text in `docs/testing.md`.

## G1 · the title

Before:
> # Test rules, test groups and the test-suite contract

After:
> # Test rules, test groups and the testing standard

## G2 · the intro bullet

Before:
> - the [test-suite contract](#test-suite-contract): which limits a project
>   declares for its tests. It is guidance for any project; this repository is
>   one example of it.

After:
> - the [testing standard](#testing-standard): this repository's level under
>   the kit's rule `verification.testing-standard`, and where this guide
>   declares each item the kit's testing-guide template asks for.

## G3 · the section "Test-suite contract", from its heading up to, not including, "### Share the host test lock" (section replacement)

Before: the section as it stands (lines 23 to 64 at the change's base).

After:
> ## Testing standard
>
> The kit's rule `verification.testing-standard` is the standard; print it
> with `./osgk rule verification.testing-standard`. This section follows the
> kit's testing-guide template and does not repeat the rule. The numbers are
> this repository's own, measured on its reference machine, this 4-CPU VPS.
>
> ### Level
>
> **Growing** (owner, change `testing-standard`). Several agents share this
> host, and the full pre-integration check once grew from about 175 s to about
> 520 s ([Test rules](#test-rules)).
>
> ### Every level
>
> - **Sizes.** [Sizes](#sizes) and the [static check](#static-check). This
>   repository has no large tests (owner, 2026-11-16).
> - **Lanes.** The change lane is one entry point's run
>   ([How the entry points run](#how-the-entry-points-run)). There is no slow
>   lane, because there are no large or long tests.
> - **Budgets and timeouts.** [Sizes](#sizes) and
>   [Budget and timeout](#budget-and-timeout).
> - **Time target.** The change lane's 120 s budget, and 15 s for the fast
>   tier. The lowest supported runtime is not yet met
>   ([Lowest supported runtime](#lowest-supported-runtime)).
> - **Failure reporting.**
>   [How the entry points run](#how-the-entry-points-run).
> - **Limits list.** `TEST_LIMITS`
>   ([Entry rule and the limits list](#entry-rule-and-the-limits-list)), and
>   the [kit check limits](#limits).
> - **Quarantine.** The `skip` option of `node:test`, with the follow-up's
>   name as its reason.
>
> ### Growing
>
> - **Time classes.** Every test is short or moderate: the size budgets (1 s
>   small, 10 s medium, 60 s a file) leave no room for a long test.
> - **Limits check.** The [static check](#static-check) compares
>   `TEST_LIMITS` with the merge base
>   ([Entry rule and the limits list](#entry-rule-and-the-limits-list)).
> - **Tests by changed path.** The kit's checks run by the
>   [changed-files map](#while-you-work-the-changed-files-run), with a fallback
>   to every checker; the
>   [pre-integration check](#pre-integration-check-selection) skips the suite
>   only for paths in its skip list. Neither selection is yet proven on a
>   sample of real changes.
> - **Lane time.** The `lane:` line of every run
>   ([Budget and timeout](#budget-and-timeout)).
> - **Slow-lane record.** None: there is no slow lane. A project with large
>   tests keeps a record of each slow-lane run: the commit, pass or fail, the
>   duration, the machine and the known failures. A project that also has a
>   release process runs the slow lane before each release and keeps its
>   record. Size limits and the lane timeout apply to every project. This
>   guide does not say where the slow lane runs.
> - **Cost review.** A test the delivery adds, or that a run reports as slow,
>   whose recorded time is over half its size budget (0.5 s small, 5 s
>   medium), or a file over 30 s.
> - **Changed lines.** Not yet measured.
>
> The items not yet met are follow-ups for idea coding-and-testing-standards.

## G4 · "Share the host test lock", its first paragraph

Before:
> need not add the lock. Like the contract, it is guidance that the project's

After:
> need not add the lock. It is guidance that the project's

## G5 · "Sizes", the per-file budget

Before:
> repository's addition to the contract, which sets only per-test and lane

After:
> repository's addition to the testing-guide template, which sets only per-test and lane

## G6 · "Entry rule and the limits list", the owner's route

Before:
> is not needed. Otherwise the route is the contract's: an explicit

After:
> is not needed. Otherwise the route is the testing standard's: an explicit

## G7 · "Lowest supported runtime"

Before:
> The contract asks for the change lane to run on the lowest runtime version the

After:
> The testing standard asks for the change lane to run on the lowest runtime version the

## G8 · `docs/documentation-map.md`, the testing guide row

Before:
> | Test rules, the test-suite contract and the rationale for each test group |

After:
> | Test rules, this repository's level under the testing standard and the rationale for each test group |

## G9 · "Entry rule and the limits list", no bypass (added by disposition entry 34)

The modified requirement "Test-suite limits only go down" asks this guide to state that no change may bypass the check by itself; G3 removed the bullet that said so. Apply by hand and rewrap the paragraph.

Before:
> A `ratchet` failure has no override. Fix the test so that the entry or raise

After:
> A `ratchet` failure has no override, and no change may skip, weaken or bypass the check by itself. Fix the test so that the entry or raise
