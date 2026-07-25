# Coding

Use this standard when implementing or reviewing code.

- Make the smallest focused change that satisfies the approved behavior.
- Every changed line must support the approved outcome, including necessary
  documentation, evidence, migration, and cleanup. Do not confuse a small diff
  with a complete change.
- Follow the project's existing structure, naming, error handling, dependency,
  and configuration patterns unless the approved plan changes them.
- Keep interfaces narrow, dependencies explicit, and side effects near clear
  boundaries.
- Make deterministic logic independently understandable and testable without
  reshaping production design solely for tests.
- Prefer clear names and data structures over ad hoc string handling or
  comments that restate mechanics.
- Document public behavior and comment non-obvious decisions, constraints, and
  reasons rather than line-by-line mechanics.
- Fail visibly with actionable context. Do not swallow errors without an
  explicit recovery contract.
- Extract shared logic only when reuse or a stable production boundary is
  demonstrated.
- Remove dead code introduced by the change. Treat unrelated pre-existing
  cleanup as follow-up unless it is in scope.
- Preserve unrelated edits and avoid formatting churn or opportunistic
  rewrites.

Languages, frameworks, formatters, linters, dependency commands, and local code
placement rules belong in project-owned guidance.
