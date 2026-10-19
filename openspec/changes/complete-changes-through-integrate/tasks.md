## 1. Spec-combination proof

- [ ] 1.1 Do design D4 in `rehearse`
  (`.openspec-kit/bin/openspec-archive-rehearsal.mjs`): second quarantined
  archive with **T**'s specs, byte comparison per touched spec,
  `spec-combination-mismatch` result with paths and digests. Update `--help`.
  Change no other result. Verify: Automated Evidence 1 fixtures pass.
- [ ] 1.2 Add the three Automated Evidence 1 fixtures to
  `tests/openspec-archive-rehearsal.test.mjs`, reusing its existing
  repository setup. Verify: they fail on the unchanged helper where the new
  result is expected, and pass after 1.1.

## 2. Completion through `./osgk integrate`

- [ ] 2.1 Add the Automated Evidence 2 fixture to
  `tests/default-branch-integration.test.mjs`, reusing its bare-remote setup:
  integrate with D2's arguments succeeds; **A..C** paths alone stop on scope.
  If the command rejects the D2 lineage, stop and return to planning. Verify:
  fixture passes.
- [ ] 2.2 Revise `.agents/skills/osgk-change-complete/SKILL.md` steps 10–13
  to design D1 and D2: publishing route through `./osgk integrate`, result
  handling, local route unchanged, post-archive spec-change stop from D4.
  Keep every existing recheck, packet, roadmap and recovery safeguard.
  Verify: the steps name D2's exact arguments and both routes.

## 3. Judged stops

- [ ] 3.1 Revise step 5 and `## Mechanical resolution and judged stops` to
  route `spec-combination-mismatch` to a judged stop and list design D3's three
  choices. Verify: text matches D3.

## 4. Documentation and verification

- [ ] 4.1 Do the Documentation Plan: operations standard
  `### Integrate approved work directly` and the `.openspec-kit/docs/` check;
  record results in `evidence.md`.
- [ ] 4.2 Run Automated Evidence 3 and record results in `evidence.md`.
