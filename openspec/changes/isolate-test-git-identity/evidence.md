# Evidence and Acceptance Plan

## Automated evidence

1. **Guard test:** `tests/git-isolation.test.mjs` passes. Its `GIT_DIR` case
   proves that an inherited repository location cannot redirect fixture
   git commands. Its scan case proves that no test writes identity through
   `git config` and that every test file that runs git imports the helper
   (task 1.2 and task 2.1). The guard test also shows that `-c user.*` still
   wins over the helper's identity.
2. **Suite:** the full inventory passes, or each failure is shown to be
   pre-existing on the base. As an observation, the shared `.git/config` has
   no `user.*` keys before or after the run (task 3.2).
3. **Structure:** strict OpenSpec validation, `git diff --check` and a diff
   scope limited to proposal § Impact (task 3.3).

## Test retention

There is one new cheap fast-tier file: a temporary repository and a
filesystem scan. It protects a named repository-level risk: corrupting the
real repository's identity. It reuses no expensive apparatus, so it needs
only the short `docs/testing.md` note.

## Agent-behaviour surfaces

None. No instructions, skills or kit guidance change.

## Documentation Plan

- `docs/testing.md`: add the "Git fixtures" paragraph (task 3.1). This is
  project-owned testing guidance.
- No kit or user documentation changes.

## Human acceptance

None required beyond Change Review.

## Execution records

(Filled in by Change Execute.)
