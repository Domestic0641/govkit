## 1. Implement comparison setup

- [ ] 1.1 Add local-default qualification and a guarded version-1/version-2 metadata update in the existing governed-workspace library, preserving unrelated fields and recording verified changed/unchanged or failed results.
- [ ] 1.2 Run comparison setup after the CLI verifies creation or reuse; retain one-shot creation, report recovery facts on failure, and keep inspection and session verification read-only and session verification daemon-independent.

## 2. Verify behavior

- [ ] 2.1 Extend the existing workspace tests for creation/reuse, alternate default names, metadata preservation, malformed/unsupported input, update/readback failure, and read-only modes; run the focused suite for Automated Evidence 1 and 2.
- [ ] 2.2 Exercise the implemented helper and installed Paseo Git readers early on authorized created/reused state with known branch commits and an independently advanced base; record the actual diff/commit results and limits for Automated Evidence 3.
- [ ] 2.3 Register the workspace test exactly once in the integration inventory and verify inventory completeness and the required integration entry point for Automated Evidence 4.

## 3. Document and prepare delivery evidence

- [ ] 3.1 Update the harness-workspace standard and its governed-Git-lineage consumer to explain automatic comparison setup, supported metadata, local-default handling, and bounded failure recovery; verify factual consistency and links.
- [ ] 3.2 Add the workspace test group's rationale, apparatus, triggers, limitations, and reconsideration condition to docs/testing.md, keeping executable membership in the inventory.
- [ ] 3.3 Consolidate observed results under Automated Evidence 1–4 in evidence.md, run strict OpenSpec validation and git diff --check, and prepare the concrete created/reused Changes-pane observations for Human Acceptance 1 without claiming acceptance.
