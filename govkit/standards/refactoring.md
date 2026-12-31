# Refactoring standard

Use for refactoring, cleanup changes and audits of existing code or tests.

1. **Subtract first.** Before the shape, search for what can go and write it in the Intent's `## Removals`. `govkit hotspots` shows where to look; the project's dead-code tool, or a search for each name, shows what nothing uses. Read each piece a tool names: it may be used in its own file, by name, in settings or by a scheduler, or only by a test. Add features, modes and settings that are used but may not be worth keeping. The owner decides on each. The first task removes what goes; restructure only what is left. The plan review repeats the search.
2. **A cleanup is a change of Kind `simplify`.** That Kind restarts the count for the next offer.
3. **Agree the shape, then set the boundary.** The Intent's `## Target shape` names the modules the work ends with, what each decides or does, and which are pure. Mark any module that decides and also does I/O as `both` with its reason, not `I/O`. Before the first plan review, list every caller, import and test patch of moved names by search, not from memory, and check every planned new import between the project's own modules for a cycle. Before moving code, the first slice adds the rule in the project's own check that keeps I/O out of each pure module, naming the pure modules in one place that both the check and the delivery review read. The check prints that list (`test-operations`).
4. **Hold behaviour still.** Pin outputs at the boundary with a few temporary tests and move the code; what the tests expect does not change in that step. Then run old and new code side by side on many made-up inputs, every agreed case among them, and compare the order of results as well as their content: a few recorded cases miss what this shows. Delete the temporary tests before delivery (`testing`), and keep the recorded outputs and the result of the comparison in the plan's folder until the review has passed.
5. **Work in whole slices.** Take one subsystem at a time, with a builder who can hold all of it in context. Commit each slice only when its tests pass, and leave no old path beside the new one.
6. **Replace slow tests by what they protect.** The Intent's `## Tests` says what happens to each set; the plan's `## Tests that go` names each test that goes, and each case inside a larger one. Read everything the old test checks, and by which path it gets there. After the move, add the new tests, break the code once for each line, see the named test fail, and record both. Only then delete the old test, in the same slice. Let someone else read the list: an author breaks only what they thought of. Set one time limit for the whole set, not one for each group.
7. **Separate the goal from the measurement.** The plan's `## Expected lengths` gives each module's length today and the length expected, counted after formatting to the project's code standard; before the first plan review, where functions are divided, divide and format one real function as a trial, derive the figures from it, and record the trial in `## Risks and assumptions` (`Assumes:`). At the first miss, ask the owner whether to accept the result or go on; acceptance stops on a module well over its figure.
8. **Answer for the shape.** Before delivery, read each module against the four judged rules of `code-design`. Fix what is not met, or ask the owner to leave it. Passing checks do not show that the shape was reached.

## Plan the sequence

For several refactors, or one too large for one change.

- **Choose** areas that change often, are slow to test or keep causing findings (`govkit hotspots`). Leave ugly code that rarely changes.
- **Divide** where parts need different proofs. New behaviour always gets a change of its own.
- **Order:** remove, secure with tests, reshape one area at a time, shrink the tests while the code stays as it is (when a set is over its budget or its tests are costly to change: start from what has to be protected and write the smallest set of tests that proves it, rather than trimming the old files), tighten the limits. If no test shows the behaviour from outside, that test is the first change.
- **Replan** after each change, from what it showed.
- **Stop** when the area meets its limits and its tests are within their time budget.
