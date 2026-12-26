# Test operations standard

Use for work that changes test sets, budgets or the project's check.

| Set | Holds | Runs |
|---|---|---|
| Everyday | tests in memory: no process, network or sleep | whole, at every delivery |
| Feature | real processes and services on this machine, one folder for each feature | when that feature's code changes, and all before a release |
| Live | real external tools | when a change depends on them |

These match small, medium and large tests. A smoke test joins the cheapest set that can run it. End-to-end tests cover only a few critical paths.

**Fast by construction.** A guard in the everyday folder fails a test that starts a process, uses the network or sleeps. Rewrite the test in memory, move it to a feature set, or remove it. Moving a test does not excuse it from the three conditions in `testing`.

**Flaky tests.** A test that passes and fails on the same code is fixed, or skipped with a comment that names its follow-up and `until: <date>`. It is never rerun until it passes.

**The check command.** Delivery runs it in a clean copy that holds only committed files, apart from a link to `node_modules`. A project that keeps a list of old breaks commits it (the Python starter compares with the default branch instead), and a Python project builds its environment there with `uv run --locked`. Print failures last: a long output is shortened. A line that starts with `review: ` goes to the reviewer and does not fail the run. To share a pure-module list with delivery review in any language, print `review: pure modules (<source>): <items>` first.

**Setting up.** Copy `govkit/records/project-guide.md` for the project's own guide. Starter files for Python and Dagster are in `govkit/examples/python/`, and for Node in `govkit/examples/`. The project owns its copies; an update never changes them.
