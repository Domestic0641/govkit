# Windows host handoff: bundled Pi extension

## Receive the intermediate execution checkpoint

Repository: `https://github.com/Domestic0641/openspec-governance-kit.git`.
Branch: `change/project-scoped-version-pinned-pi-extension`.
Target/entry: change `project-scoped-version-pinned-pi-extension` /
`osgk-change-execute`. Standalone change; no roadmap effect.

Use the exact published SHA supplied with this handoff, not an assumed latest
branch tip. This document travels in that intermediate `execute:` checkpoint,
whose parent is reviewed planning checkpoint
`235435a6cfb04ee4d27f89f7cd6421927a587d1d`. It preserves implementation and evidence
for another machine; it does not declare execution complete or enter Change Review.
Published predecessor was `ecb68182be150cbbeb4427ebb22401981a470876`.

1. Fetch the canonical same-named remote branch using normal Git controls.
2. Verify the supplied checkpoint exists and is contained in the fetched branch.
3. Qualify the exact Windows checkout/branch, dirt, occupancy and any active Git
   operation before checkout or work. Do not reset, force, recreate from default,
   change another branch or silently discard local work.
4. For a Paseo-bound receiver, use the supported owner-started workspace route
   and actual-session placement check. The Linux executing-session placement
   waiver is **waived, not passed**, and does not transfer to a Windows session.
5. Confirm Governance for the current human instruction and resume the actual
   Execute gate. Run exact OpenSpec 1.8.0 preflight before governed record edits.

PowerShell read-only access checks after substituting the supplied SHA:

```powershell
$Checkpoint = '<exact SHA supplied by the sender>'
git fetch origin refs/heads/change/project-scoped-version-pinned-pi-extension:refs/remotes/origin/change/project-scoped-version-pinned-pi-extension
git cat-file -e "$Checkpoint^{commit}"
git merge-base --is-ancestor $Checkpoint origin/change/project-scoped-version-pinned-pi-extension
```

Check exit codes; a newer remote tip is not permission to substitute it.

## Do not activate the source checkout accidentally

The source owner's intentional local `.pi/settings.json` edit (`extensions: []`)
was explicitly excluded from this commit. The published tracked file therefore
still has the earlier direct extension path and conditional legacy package
suppression. Do not assume the owner's local settings arrived with the evidence.
The new tracked `.pi/extensions/osgk.ts` also participates in native discovery.
Starting Pi in this checkout without qualifying selections could create duplicate
OSGK instances or an orphan suppression capable of package acquisition.

Use a non-Pi or separately qualified stable governing environment to inspect and
prepare. A stable extension does not freeze helpers/policies in an edited checkout.
Follow [source development](../../../../README.md#source-pi-extension-development)
and the [canonical setup/transition](../../../../.openspec-kit/docs/install-or-upgrade.md#configure-the-pi-extension).
Do not modify source settings, global packages, trust, credentials or running
sessions simply to make tests pass. Obtain missing exact approval first.

## Preserved state and evidence

CLI progress is 25/26. Task 5.3 legacy-cutover observation remains incomplete.
Windows-sensitive native validation is also outstanding even though tasks 1–4
and bounded Linux tasks 5.1–5.2 have results. A checkbox is not platform readiness.
No implementation review, Human Acceptance, archive, release or rollout occurred.

Read the stable plan and current findings, then:

- [Execution evidence](execution-evidence.md): authority, successive failures,
  corrections, outcomes and limits.
- [Paired loading result](paired-loading-observation.json): direct RPC provenance
  plus matched direct SDK inventory; cross-process inference is explicit.
- [Installed candidate result](installed-candidate-observation.json): ordinary
  local-candidate fresh install/upgrade, recognized managed bytes and synthetic
  native SDK confirmation/history capture.
- [Isolation result](isolation-observation.json): two compatible fixture sources,
  tracked new worktree and unrelated repository, complete SDK arrays/errors.
- [Task ledger](tasks.md), [design](design.md), and
  [paired-proof realization](planning-context.md#paired-loading-proof-realization).

Linux checks: 61 affected fixtures and 59 native runtime/SDK cases passed; strict
OpenSpec and documentation links passed. No paid/provider inference was performed.
All approved Linux observation roots were removed. Fixture tags/source commits
in JSON are test identities, not fetchable published releases. Rebuild Windows
fixtures from the transferred product snapshot; do not try to fetch ephemeral
fixture commits or reuse their Linux paths/session identities.

Changed product surfaces are the web-free adapter/protocol/guard, thin managed
entry, distribution/updater incoming-path safeguards, bundled release binding,
read-only diagnostics and canonical setup/migration documentation. Test rationale
is maintained in [docs/testing.md](../../../../docs/testing.md); membership remains
in [scripts/test-inventory.mjs](../../../../scripts/test-inventory.mjs).

## Smallest Windows verification

The owner authorized preparation and publication of this handoff, **not effects
on an unspecified Windows host**. First identify host/Pi configuration, actual
checkout and disposable root, installed tools/dependencies and applicable trust.
Obtain bounded resource/code execution, temporary Git/worktree/session/trust and
cleanup authority. Dependency downloads, credentials, real provider calls and
legacy/global administration require their own disclosed approval; none is
implicit. Do not launch another agent for the owner.

With prerequisites admitted, use installed Node, Git, Pi 0.84.4 and OpenSpec 1.8.0.
Run focused existing checks rather than the whole Linux matrix:

```powershell
node --test tests/agent-action-runtime-platform.test.mjs tests/pi-isolated-review.test.mjs tests/osgk-updater.test.mjs tests/osgk-release-bundle.test.mjs tests/distribution-boundary.test.mjs tests/documentation-target-review.test.mjs
node --test tests/agent-action-runtime.test.mjs
```

Read [native SDK Windows guidance](../../../../docs/testing.md#running-the-native-sdk-fixture-on-windows)
first. Needed dependencies must already be qualified or separately approved for
installation. Fixture aliases are not normal host loading proof. Record Windows
junction/symlink permissions, command-length/cancellation limitations and actual
skips; do not elevate or change machine policy to erase them.

One separately approved disposable native journey should then:

1. Freeze the checkpoint/asset tuple, host versions, inputs, expected observations,
   effect boundaries, deadline, failure/stop criteria and cleanup before results.
2. Exercise the ordinary verified local-candidate install/upgrade path through
   `osgk.cmd` in fixture projects; preserve owner settings, refuse occupied entry/
   unsafe parents, and recognize exact incoming source hashes/modes.
3. Use the documented read-only diagnostic and explicitly qualified scratch-only
   trust/selection. Inspect complete public SDK inventory/errors before assertions,
   not merely tool names; expect one own non-web OSGK entry. Reuse the reviewed
   paired method only with known equivalent inputs and disclose CLI/Paseo differences.
4. Reuse the existing local no-network native SDK capture method for Bash,
   confirmation/source/session binding; retain synthetic-input and provider/disk
   durability limits. No real model call or authentication is implied.
5. Preserve observed output and conflicts/skips; close only fixture sessions,
   clean temporary clones/worktrees/configuration, and verify original settings
   and checkout state. Stop on unknown effect, unavailable dependency or uncertain
   operation; do not blindly retry or restore global OSGK.

This adds focused Windows-sensitive evidence; it does not require an exhaustive
new platform/model matrix. A Windows result cannot retroactively prove exact
Paseo-process cardinality, provider acceptance, old-session continuity or unknown
host migration. Native Windows release readiness must be resolved, not silently
waived, before claiming release suitability.

## Return control and evidence

Append a Windows result section to `execution-evidence.md`, linking any bounded
sanitized observation JSON. Report checkpoint/host/tools, exact fixture paths,
commands, actual outcomes, direct versus inferred source/cardinality, skips,
remaining limits, cleanup and whether the Windows release gate is supported,
contradicted or inconclusive. Do not overwrite Linux failures or review records.

Task 5.3 is separate: the previously proposed entirely disposable legacy cutover
has not been authorized or run. Coordinate its exact approval/actor rather than
administering this Windows user's real global configuration. Nothing here grants
that effect. Preserve the published execution checkpoint; later approved edits
use a linked successor, never amend an identity another host relies on.

Next governed action: admit and perform the bounded Windows-sensitive Execute
validation only after its missing exact host/effect approval. Once every delivery
and required proof obligation is complete, create the final qualified execution
successor and enter Change Review Preflight automatically. Do not accept/archive,
publish a release, merge or declare completion from this handoff.
