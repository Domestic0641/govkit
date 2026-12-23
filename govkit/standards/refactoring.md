# Refactoring standard

Use for refactoring, cleanup changes and audits of existing code or tests.

1. **Subtract first.** Measure with `govkit hotspots`, then ask the owner which features, modes and settings can go. Restructure only what is left.
2. **A cleanup is a change of Kind `simplify`.** That Kind restarts the count for the next offer.
3. **Set the boundary first.** Add the exact check for the structure you want, with today's breaks listed, before moving code.
4. **Hold behaviour still.** Pin outputs at the boundary with a few temporary tests, move the code, then delete those tests (`testing`).
5. **Work in whole slices.** Take one subsystem at a time, with a builder who can hold all of it in context. Commit each slice only when its tests pass, and leave no old path beside the new one.
6. **Replace slow tests by what they protect.** List it for each old test, then keep, replace or drop it. Break the behaviour on purpose once to see the replacement fail. Delete the old tests in the same slice.
7. **Separate the goal from the measurement.** State the starting figure and the expected saving. At the first miss, ask the owner whether to accept the result or go on.
