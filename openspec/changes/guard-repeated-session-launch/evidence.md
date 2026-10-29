# Evidence and Acceptance Plan

- **Acceptance:** the spec scenario is proven by the spawn test (task 3.1); the full suite and strict validation pass (3.2).
- **Agent-behaviour surfaces:** the two standards gain one no-rerun sentence. That sentence is a procedural safeguard; the helper fix is proven mechanically. No live agent run is planned; the owner may ask for one.
- **Testing guidance:** one cheap test in the existing file; no new guide.

# Documentation Plan

- `.openspec-kit/standards/review-and-response.md` (`start --kind` block) and `.openspec-kit/standards/harness-workspaces.md` § Owner-approved session launch — task 2.1.

# Plan readiness

Complete: proposal, design, one governed-work delta (one added requirement), tasks (4). Accepted-owner reconciliation: governed-work launch requirements (6227–6655) and governed-review 2285–2420 unchanged-compatible; the change alters only stderr handling. `skip_specs` not set. Strict validation passes.

# Plan Review record

- Round 1 (isolated, new coverage): `plan-review-r1.md`. Findings 1, 2, 4 and 5 applied only to the dropped launch-key guard and are moot. Finding 3 (four runners, spawn proof, narrow scenario) is adopted. Finding 6 (proportionality) led to the owner's narrowing.
- Round 2 (bounded, presiding context, after owner-approved narrowing): stable. Every surface was checked against the code. The four runners exist at the cited lines. `PASEO_CLI` (`governed-workspace.mjs` `resolvePaseoLauncher`) lets a stub run, so task 3.1 now names it. The one spawn test covers `profiles.mjs`; the other runners are checked by inspection. No open findings.
