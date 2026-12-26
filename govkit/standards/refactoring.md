# Refactoring standard

Use for refactoring, cleanup changes and audits of existing code or tests.

1. **Subtract first.** Before the shape, search for what can go and write it in the Intent's `## Removals`. `govkit hotspots` shows where to look; the project's dead-code tool, or a search for each name, shows what nothing uses. Read each piece a tool names: it may be used in its own file, by name, in settings or by a scheduler, or only by a test. Add features, modes and settings that are used but may not be worth keeping. The owner decides on each. The first task removes what goes; restructure only what is left. The plan review repeats the search.
2. **A cleanup is a change of Kind `simplify`.** That Kind restarts the count for the next offer.
3. **Agree the shape, then set the boundary.** The Intent's `## Target shape` names the modules the work ends with, what each decides or does, and which are pure. Name what you leave mixed, and why. Before moving code, the first slice adds the rule in the project's own check that keeps I/O out of each pure module, naming the pure modules in one place that both the check and the delivery review read.
4. **Hold behaviour still.** Pin outputs at the boundary with a few temporary tests, move the code, then delete those tests (`testing`).
5. **Work in whole slices.** Take one subsystem at a time, with a builder who can hold all of it in context. Commit each slice only when its tests pass, and leave no old path beside the new one.
6. **Replace slow tests by what they protect.** List it for each old test, then keep, replace or drop it. Break the behaviour on purpose once to see the replacement fail. Delete the old tests in the same slice.
7. **Separate the goal from the measurement.** The plan's `## Expected lengths` gives each module's length today and the length expected. At the first miss, ask the owner whether to accept the result or go on; acceptance stops on a module well over its figure.
8. **Answer for the shape.** Before delivery, read each module against the four judged rules of `code-design`. Fix what is not met, or ask the owner to leave it. Passing checks do not show that the shape was reached.
