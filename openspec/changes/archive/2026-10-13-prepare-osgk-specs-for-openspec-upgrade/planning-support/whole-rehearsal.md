# Whole-payload planning rehearsal

This record supports the first plan. It does not establish actual accepted completion, Human Acceptance or execution authority. See [identities and results](whole-rehearsal.json), [source/destination clauses](initial-clause-map.json), [exact Purpose regions](purpose-body-patches.json) and [design](../design.md).

## Inputs and method

Accepted sources remain the baseline recorded in `baseline.md`; every source-file SHA256 is in the local result manifest. Native `specs/<owner>/spec.md` is the sole payload. Use the existing selected OpenSpec 1.8.0 and existing exact candidate 1.14.1; no installation or activation occurred.

1. Copy accepted specs, this complete native change and OpenSpec configuration into one owned disposable root. Do not use accepted files as output paths.
2. Before archive, predict each target from the accepted prefix, original ordered requirements with native MODIFIED replacements, and ordered native ADDED requirements. Preserve unaffected blocks. Account for upstream blank-line normalization and final blank line. Freeze these target hashes before running archive; do not use actual archive output as the oracle.
3. In that root invoke the exact 1.8.0 CLI: `node <qualified-1.8.0-cli> archive prepare-osgk-specs-for-openspec-upgrade --yes --json`. Compare all 23 actual native targets with the pre-frozen target hashes.
4. Apply only the two exact Purpose regions from `purpose-body-patches.json` to the copied result and independently predicted target. Compare every combined owner byte.
5. Invoke both exact CLIs with `validate --specs --strict --json`. Inspect all findings, not just exit codes. Compare every original requirement and its complete scenario bodies against the copied result; distinguish copied success from accepted-tree verification.

## Actual observations

- Early eleven-operation known-answer proof remains at `/tmp/osgk-spec-migration-known-target-p1wx7zli`; identity/no-update and initial newline-prediction failures remain distinct failed or insufficient observations.
- First whole rehearsal `/tmp/osgk-whole-migration-t41p_9qj` synchronized all operations but failed predicted byte equality on the final blank line. It is not a passed equality check.
- Fresh corrected target `/tmp/osgk-whole-migration-known-target-br95eviy` passed. Actor clarification invalidated its payload identity, so that result is not the current final-payload proof.
- Fresh updated-payload rehearsal `/tmp/osgk-whole-migration-sb0_3ysp` archived 322 MODIFIED and 1,978 ADDED operations, no removals or renames, and matched all 23 predetermined native targets. Both exact Purpose regions then matched the combined targets. Candidate strict validation passed all 23 owners without warnings/errors. Every one of the 1,937 original scenario bodies remained under its original requirement header.
- Source-clause span checks found no missing or overlapping original text. Grouped map order is not always source order; source spans, not naive concatenation, establish coverage. Destination descriptions and original source-file identities match the map.

These checks establish structural coverage, archive applicability and exact copied results. Direct source/target judgment and independent Plan Review still own semantic fidelity; no hash, validator or mapping assertion substitutes for that judgment. No accepted specification, runtime, generated integration, roadmap strategy or Dagster file changed.

## Reuse and recovery

Reuse this rehearsal only while its native/source/Purpose identities remain identical. Repeat only invalidated proof in a fresh owned copy. Preserve failed or uncertain states; do not silently relabel them passed. Actual Completion later requires independent delivery review, exact owner acceptance and separate completion authority, followed by archive once, exact Purpose-body repairs and actual whole-result validation before dependent effects. Archive success followed by repair/validation failure is partial state, not completion; preserve it and qualify exact recovery instead of re-archiving, destructive restoration or blind retry.
