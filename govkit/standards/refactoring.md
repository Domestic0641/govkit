# Refactoring standard

Applies when auditing existing code or tests for standards alignment and planning behaviour-preserving refactors.

1. Baseline mechanically first: run `govkit hotspots` to rank code files by size, commit frequency, and diff churn, and test files by recorded duration (JSON or JUnit XML), before choosing targets.
2. Sequence large refactors as one Phase 1 wanted-item set: from one baseline, propose bounded items linked by dependencies—pure-core extraction and structural guards first (by subsystem, callee-first), then test replacement and caching, then lane or remaining-hotspot follow-ups.
3. Inventory seams and dependencies before slicing: for each ranked hotspot module and any I/O shell it imports, catalogue exported functions, shared pure helpers, and duplicated constants as extract-core, consolidate, thin-shell, or keep, and map internal import cycles.
4. Decompose for cheap execution: produce the seam and test disposition tables in planning or research before delegating, then slice callee-first with one module or one test file per mechanical task and exact write boundaries.
5. Separate goal from measured floor: state the baseline and expected saving per mechanism, and offer the owner an accept-floor and follow-up choice at the first measured miss.
6. Replace slow tests rather than adding beside them: catalogue each candidate test as delete-redundant (with pure-core proof), cache-stage, or keep before delegating, and verify fixture contracts against the core.
7. Lock boundaries with allowlist guards: enforce `code-design.md` Rule 5 using an allowlist for zero-I/O pure-core imports rather than a blocklist.
8. Verify safely: keep task proofs snapshot-safe with no `.git` dependency, verify name patterns match at least one test, cover affected consumers' exports, and leave full-suite timing to delivery check.
