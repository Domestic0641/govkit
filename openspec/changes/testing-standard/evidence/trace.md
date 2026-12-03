# Source trace · rule `verification.testing-standard`

Where each practice of the rule comes from. "dagster" is the dagster-etl repository's `.agents/rules/testing.md`; "dagster evidence E<n>" and "kit improvement K<n>" are in its `roadmaps/test-suite-standards/evidence.md` and `roadmap.md` (appendix "Kit improvements to propose"). All read-only, as read on 2026-12-02. "Research" is `ideas/coding-and-testing-standards/research.md` on the `ideas` branch, cited by its unit's report and summary line. The rule's Kit source points here.

| Part | Practice | Source | Proven in a hosted project |
|---|---|---|---|
| Purpose | Drift from many reasonable decisions with no number attached | Research, unit dagster-etl-history ("the lane drifted back to 350-440 s after its 304 s low"); round 1 synthesis, intent question 6 | dagster-etl (observed) |
| Policy | The kit fixes which limits exist; each project sets its numbers on a named machine | The test-suite contract this rule replaces (`docs/testing.md`, spec `test-suite-contract`); dagster lines 228-280 | dagster-etl, this repository |
| Policy | The owner does not approve ordinary tests; owner decides only cost or risk | Owner, meaning correction after change ledger entry 3 ("Appprve"); dagster lines 84, 216-217 (raised limits and quarantine need the owner) | dagster-etl (owner decisions only) |
| Policy | Two kit blocks: plan readiness, completion's size review | Design decision 4; existing `change.complete` large-test review (change `carry-v1-changes`) | this repository (completion review) |
| Levels | Start, Growing, Large; move up only on a measured trigger | Research, unit general-practice report 1 ("four candidate rungs"); round 1 synthesis, intent question 6; design decision 1 | partly: dagster-etl reached Large by need |
| Start 1 | One behaviour, cheapest level, through the outside interface | dagster line 113 ("prove one claim, at the cheapest level"); rule `verification.proportionate-tests`; research, general-practice report 1 (Fowler 2021, Searls: tests that "only fail for useful reasons") | dagster-etl |
| Start 2 | Sizes by what a test touches, small by default, hermetic | dagster lines 134-141; kit improvement K3; research, general-practice report 1 (SWE at Google ch. 11); dagster-etl-history, remedy enforced-test-sizes (11-25) | dagster-etl, this repository |
| Start 3 | A fix's test fails on the old code; no test-first mandate | Research, general-practice report 1 (TDD meta-analysis, Rafique and Misic 2013: "small positive effect on quality") | not as a rule |
| Start 3 | Claim tests named in the plan, committed before the code | Research, agentic-frameworks report 1 and agentic-frameworks-deep (TDFlow 94.3% with human-written tests against 69.8% with its own, arXiv 2510.23761v2) | no: the rule says so |
| Start 3 | Unit tests are the executor's, written with the code | Owner, meaning correction after change ledger entry 3; design decision 2, "What can be known in advance" | no |
| Start 4 | A Tests section in every plan | dagster lines 156-163 and kit improvement K1 (its Test obligations section, moved from the design to the plan by the owner's correction) | dagster-etl (in the design) |
| Start 5 | Timeouts catch hangs only; overrun reported; command names failures and its log | dagster lines 242-262; the replaced contract's Budget and timeout and Failure reporting parts | dagster-etl, this repository |
| Start 6 | Flaky tests fixed or quarantined, never rerun to pass, deleted only with the owner | dagster lines 202-217; kit improvement K6; research, general-practice report 1 (Google flaky-test posts 2016, 2017) | dagster-etl |
| Start 7 | A written time target; the lowest supported runtime | Research, general-practice report 1 (Fowler's ten-minute commit build); dagster line 71; the replaced contract's Lowest runtime part | dagster-etl, this repository |
| Growing entry | Over the time target, a shared host, a release that depends on tests | Research, dagster-etl-history (one run became several per change on a shared host); this repository's check growth from about 175 s to about 520 s | dagster-etl, this repository |
| Growing 1 | Time classes; long tests only in a scheduled slow lane with a record; agents never run it | dagster lines 10, 139-146, 242-246, 268-280; kit improvement K11 | dagster-etl |
| Growing 2 | Tests by category; an unmapped path runs its category; selection proven first | dagster lines 53, 121, 127, 198; kit improvement K2; research, dagster-etl-history (selection superseded in four days: 936 paths on 81 of 212 commits ran no proof) | dagster-etl (after the failure) |
| Growing 3 | Changed lines no test runs shown as a signal, never a gate | Research, general-practice report 1 (coverage as a per-change signal); agentic-frameworks-deep (64.8% of 4,882 agent Python PRs, arXiv 2607.18057v1) | no |
| Growing 4 | Limits only go down; one limits list; moving tests checks every limit | dagster lines 84, 232; the replaced contract's Limits list and Only down parts; dagster evidence E1 (the nightly release group timed out at its 600 s limit) | dagster-etl, this repository |
| Growing 5 | Lane time printed every run, watched as a trend | Research, dagster-etl-history (lane 541 s to about 304 s, then back to 350-440 s); this repository's `lane:` line | dagster-etl, this repository |
| Growing 6 | Cost review of slow tests at delivery | dagster lines 191-194; kit improvement K5 | dagster-etl |
| Large 1 | Suite budgets in processor seconds; block only when selected and noise is under half the headroom; lock waits never count | dagster lines 172-187, 279; kit improvement K4 | dagster-etl |
| Large 2 | A named reference machine for lane timings | dagster lines 272-273 | dagster-etl |
| Large 3 | The runner enforces sizes | dagster lines 80-84 (its static check) | dagster-etl |
| Large 4 | A tightening check states its effect and gives a grace period | kit improvement K8; dagster evidence E1 to E7, in particular E4 (a runtime file timed out once under load) and E6 (workflow lessons for the Kit) | dagster-etl |
| Left out | Coverage target, test-first mandate, shape ratio, mutation testing | Research, general-practice report 1 (Fowler 2021 on shapes; Google TSE 2021: whole-codebase mutation intractable); design decision 2 | not applicable |
