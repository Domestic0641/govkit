## delivery-review · Verify the real diff and tests

**Goal:** Independently verify the delivered branch against approved Intent, Plan, and engineering standards.

**What to check:**
- Inspect the actual `git diff` against the default branch and the passing test output—never rely on the author's summary alone.
- Verify the change achieves Intent, matches `Upkeep:` against the diff, stays in scope (safe adjacent edits included), and breaks no requirements.
- **New code earns its place:** grep each new module, command, setting and dependency against existing owners, and test the plan's reason for it against the code.
- **Nothing loosened unseen:** read every test the mechanical check lists as removed, skipped or loosened, and every added exception, silenced warning or changed rule. Confirm that what it protected is gone or still protected. Read the plan's `## Tests that go` beside the old tests, and look for a case that went from inside a larger test without a line. For any group marked not worth keeping, check it against the requirements and the exclusion for publishing, loss of data or access.
- Check against `govkit standard code-design` and `testing`. Judge the growth, and what the check lists for review: duplicate code, unused code, and files that are new or grown past 400 lines.
- **Answer for the shape:** where the record has `## Shape`, judge the module as it now stands, not whether the plan was followed. A decision left beside I/O is "not met", even when every check passes. No tool tests your answer, and the owner reads it. Where there is no `## Shape` and the diff restructures existing code, write a `[note]`; raise a finding only for a real problem the new structure causes, and name it. Follow the `Pure list:` prompt in `## Shape` when the shape names pure modules. A fault older than the change and outside what the Intent set out to restructure is `[note]` (saying `older`) and listed under `### Improvements` as a follow-up, not `[open]`.
- Check that each planned `V<n>` line in the evidence shows the behaviour, that the choice of proof is right both ways, and that temporary tests are gone when the plan says.
- **Look for each fault elsewhere:** when you find one, search the rest of the change for the same fault, and write it once with every place.

**Rules & Standards:** `govkit rule findings`, `follow-ups` · `govkit standard code-design`, `testing`.
