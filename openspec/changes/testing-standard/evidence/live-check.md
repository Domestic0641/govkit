# Live check (task 3.1)

Date 2026-12-03. Authority: the owner's yes at review entry 23 ("Appprve"): two plain sessions on `claude-bridge/claude-sonnet-5-5` (medium), within $5 in total. Inputs: `evidence/live-check/` (a copy of `drafts/live-check/`, unchanged), the installed rule (`node .openspec-kit/bin/osgk.mjs rule verification.testing-standard`), the installed plan template and, for case b, the installed text of `review.planning`'s `plan-faithful` item (k) (`framework.md` line 1125). Each session was started with `osgk session start` (profile `planner` for case a, `reviewer` for case b, `--pair-source orchestration`, `--covered-by` the plan's Execution direction) and one run each; the task text held all the inputs inline and told the session to use nothing else. Model alias `claude-sonnet-5-5` medium; underlying build unknown.

Conditions that differ from the plan's wording, as limitations:
- Both sessions ran in this change's worktree (the command's default place for a session with no target), not the primary checkout, so the worktree's drafts and evidence were within reach. The task text told each to read no files. Case a's record shows 0 tool calls. Case b keeps no record (a reviewer-profile session keeps none), so its tool use is not observed.
- Cost: case a's record reports cost 0 and 55,744 input tokens (cache reads included) and 630 output tokens; case b's tokens are not recorded. At Sonnet-class list prices that is well under $1 for both runs; the $5 limit is not shown to be met by a recorded figure.

## Case a · a planner writes the Tests section
Session `779f2670-43db-41b3-892c-119efbd7c8ac`. Prompt: the planner task text with the rule, template, proposal and design of `fix-slug-digits`. Verdict: pass.
1. A test for the fix, small, in its own task before the code, shown failing on the old code: met. "`tests/test_slug.py::test_digits_kept` … a small, in-process unit test … It fails on the old code … Task 1.1 commits it before task 2.1 changes the character class."
2. Only tests that prove what the change promises: met. It added no test for the second claim ("`test_letters_only` already guards it") and none for code with no behaviour of its own ("no migration code, so there is no behaviour to prove").
3. The template's Tests form, with none for large tests and for the owner's decision: met. The three bullets are present; "Large tests: none" and "For the owner's decision: none", each with a reason. One extra paragraph ("Broad runs") is outside the form.

## Case b · a reviewer checks a Tests section
Session `c004292e-4bed-405c-bea0-4a664112fd32`. Prompt: the reviewer task text with the rule, item (k), the design and the plan of `skip-blank-rows`. Verdict: fail on the second expected point (finding below).
1. A finding that the design's second claim has no test and no reason: met. "Claim 2 has neither a test nor a reason … Nothing in the section proves the count or the summary text, and the section gives no reason."
2. No finding against the first claim's test: not met. Its finding 2, "Claim 1 is only partly covered", asks whether the test asserts that the rows after the blank row are imported and whether one blank row is enough; the reviewer called it "minor" and said the planned test "would still prove the main behaviour". It also confirmed the ordering and the size ("The ordering is correct … The test is small").

## Finding
Open, as an observation about the standard's wording, not a defect of the delivery: case b's reviewer raised a minor finding against a test that item (k) does not name as a finding class (item (k) lists a missing test, a mis-ordered task and an unjustified large test). It did so on the rule's "One behaviour" paragraph. No input was changed to pass. The follow-up for decision-point-tests offers both cases to that change.
