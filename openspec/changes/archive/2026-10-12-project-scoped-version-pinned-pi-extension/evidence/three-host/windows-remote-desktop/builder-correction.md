# Existing GNU tar: bounded builder correction

## Result and authority

The existing Windows Server 2016 host GNU tar 1.35 builds the ordinary release fixture after correcting the builder's platform assumption. No utility download, global configuration change, installer change or model call was needed.

The owner approved selecting GNU/BSD ownership flags by implementation, focused regression checks and deterministic archive metadata verification. This lifts the earlier product freeze only for the builder correction and directly related tests/evidence. Receive checkpoint: `9a10ea4cd16e68239d55c1e239529c7f0296c7ef`; prior reviewed product: `7ee42364becfd57f290ea3d96a7f59808ff8c18a`; stable plan: `b704f18df2af901a5b9c58505efd4257c38754fa`. The [original blocked receipt](report.md) remains unchanged and historical.

## Changes and smallest sufficient implementation

- `scripts/osgk-release-bundle.mjs` selects existing GNU or BSD ownership arguments from `tar --version`, refusing unknown implementations. It no longer assumes every Windows tar is BSD tar.
- GNU tar on Windows receives `--force-local` and forward-slash paths so drive letters are not interpreted as remote archive destinations.
- The existing epoch timestamp is explicitly UTC. Local timezone interpretation was contradicted by the first native regression run.
- `tests/osgk-release-bundle.test.mjs` reuses the existing committed candidate fixture. One pure argument-selection case covers GNU, BSD and unknown output. The existing native packaging case builds twice, compares complete gzip bytes and checks every archived entry's zero uid/gid, epoch mtime and ustar header. Existing protocol/manifest digest assertions remain.
- `docs/testing.md` records these checks and the native-versus-fixture limitation; test inventory membership is unchanged.

This is a supporting implementation correction to ordinary candidate preparation, not a new installation contract or protected-plan requirement. Requiring a second utility, bundling DLLs, introducing an archive library or creating a new test harness would add unnecessary acquisition and maintenance. Existing payload enumeration, predecessor binding, source validation, publication gates and staging cleanup are preserved.

## Observed checks, 2026-10-11

Environment: Windows Server 2016 host; Node `v24.13.0`; installed `tar (GNU tar) 1.35`. Exact OpenSpec `1.8.0` healthy preflight, supported Status/Apply and actual owner-started Paseo session placement passed at the receive checkpoint.

1. First `node --test tests/osgk-release-bundle.test.mjs`: 13 passed, 1 failed, no skips, 104588.821585 ms. Packaging succeeded and repeat gzip bytes matched, but the metadata assertion found mtime `18000`, not `0`, because the unchanged date lacked a timezone.
2. After explicitly adding UTC, the same full release group: 14 passed, 0 failed, no skips, 91783.778895 ms. Two native archives were identical; all checked headers had uid/gid/mtime zero; existing same-source protocol and manifest digest checks passed.
3. `node --check` for both revised scripts, `git diff --check` and `openspec validate project-scoped-version-pinned-pi-extension --strict --json` passed.

Both runs emitted Git LF-to-CRLF warnings in disposable fixture copies; these were warnings, not failed checks or changes to the source payload. The test's existing finally/after cleanup returned without errors. Temporary fixture-path absence was not independently enumerated; no stronger cleanup claim is made.

## Proof and handoff boundary

This directly qualifies native GNU packaging on this host. BSD argument selection is fixture-tested, not a new native BSD execution claim. Older BSD tar versions may still lack the builder's existing mtime capability; this correction does not expand that support contract. Repeat builds establish determinism under this host's tested inputs, not cross-platform byte equality.

The correction changes only maintenance builder code, tests and related explanation, not managed Kit payload bytes or the Pi runtime. Prior Linux/laptop runtime evidence retains its exact sources and limitations; prior archive digests are not reassigned to newly built archives. Task 7.3 stays unchecked at 32/33: live installation, loading/cardinality, Governance journey, contained reviewer and supported session continuity or an explicit host-specific fresh-session decision remain unproved here.

Freeze a local execute successor and enter originating bounded Change Review automatically. Publication of product-correction bytes is not inferred from the earlier evidence-only push permission. No acceptance, rollout, archive, main merge or release publication is claimed.

Writing reconciliation: this receipt and the revised testing row were simplified around the existing-tool result, exact correction and failed-then-passed metadata check. Required source identities, authority limits, direct/fixture proof, prior-host applicability and cleanup limits were retained. The inventory remains the sole owner of test membership.
