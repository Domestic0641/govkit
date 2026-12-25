# Code design standard

Use for work that changes code or tests.

1. **One owner.** Each decision likely to change, format contract and piece of mutable state lives in one module. A second copy, or a way round the owner, is a finding.
2. **Pure decisions, thin I/O.** Decisions are plain functions of their inputs. Files, git, network, processes and the clock stay in thin adapters, so a decision is tested in memory.
3. **Deep modules.** A small explicit interface hides the detail. No pass-through wrappers, leaked internals, or options for needs nobody has yet.
4. **New code earns its place.** Before adding a module, command, setting or dependency, look for code to extend, simplify or remove instead. Growth in proportion to new function is welcome; there is no quota.
5. **Share what must change together.** Merge copies that have to stay the same. Leave apart code that only looks alike: a shared function that gains a flag for each caller is worse than two copies.
6. **Exact rules are checks.** The project's own check enforces what a tool can decide without false alarms: forbidden dependencies between parts, import cycles, banned patterns, over-complex functions. Choose a few that follow how the code runs. Each message says how to fix the break. `check.covers` in `govkit.yaml` names the files that hold each kind, long files and duplicate code included, or says why a new break does not fail the check.
7. **Old breaks only shrink.** When a rule is switched on, list its existing breaks once in a committed file, and name that file under `check.covers`.
8. **Removal is whole.** Removing a requirement or feature removes its code, tests, settings and documents in the same change.

Tests that are hard to write or need heavy mocking show a boundary in the wrong place: fix it, and add no test-only hook to shipped code. Rules 1, 2, 3 and 5 are judged by a reader; in a refactor the delivery review answers each of them for each module. A check can hold only one part of them: that a module named as pure imports no I/O. It cannot see a decision left in a module that does I/O. A break of this standard is a finding of the review that reads it.
