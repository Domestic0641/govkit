# Use governed-frame confirmation

The supported Codex-through-Paseo path keeps one target and owner authority across related governed turns. The newest authentic human message still decides whether that frame applies. Confirmation supplies no workflow admission or permission by itself.

## Begin a governed turn

From the repository root, run `./osgk governance.confirm-frame` (`osgk.cmd` on Windows) at the start of every turn in the qualified local runtime. Explicit `retrieve` has the same behavior. The command supplies a candidate and interpretation instructions; it does not classify the newest message. A remote-only External Advisory actor consumes its exact handoff instead of running this local command.

Healthy entry reads the current private record and compares the repository, actual canonical worktree, actual branch, and genuine Codex-through-Paseo binding. It returns a labelled candidate frame. It creates no session directory, packet, instruction file, lock, snapshot, or other OSGK state. It does not run OpenSpec, contact Paseo, inspect full Git status, or hash all qualification sources. A core pass is mechanical evidence, not a judgment about the newest request.

Read the newest request. Pure OPERATE follows its accepted contract; a mixed request still applies every development restriction. For BUILD/CHANGE, confirm target and authority. A question alone preserves a broader applicable grant unless the owner explicitly or clearly implicitly changes permission. If both still apply, reuse the frame without a write. For new BUILD/CHANGE discussion with no broader grant, establish baseline read-only inspection and discussion authority through qualification before presentation. Present target, authority, and one `Next`; discussion can omit a route. A real [Governance route](../GOVERNANCE.md#entry-routes) enters its own skill gate. A same-turn authorized handoff does not restart entry solely because the receiving workflow changed.

## Change authority or requalify

For an owner-directed change to the grant on the **same target**, submit one complete replacement authority object:

```sh
./osgk governance.confirm-frame amend-authority --amendment <private-json-file>
./osgk governance.confirm-frame amend-authority --amendment -
```

The JSON has exactly `expectedRevision`, `expectedContractRevision`, and `authority` with complete `grant` and `provenance`. Run read-only `./osgk governance.confirm-frame --json`: copy `acceptedRevision` to `expectedRevision` and `contractRevision` to `expectedContractRevision`. Send the complete JSON on standard input when using `--amendment -`. Do not use `snapshot` to find revisions; it writes a repository file. The command rechecks current core facts and both revisions under the update lock, then atomically replaces authority. Fresh success returns the accepted target and grant directly. An identical retry is labelled historical; a changed payload or stale revision does not overwrite it. A newly understood restriction applies immediately. If its write fails, stop dependent work and report that persistence did not succeed.

Run `./osgk governance.confirm-frame requalify` when the target changes, the record is missing or incompatible, core facts differ, or meaning remains uncertain. The `--change` and `--reason` options are optional. Use `--change '<target>'` when the intended target differs from the branch candidate or accepted target.

Read the private instruction printed by `requalify` through `OSGK_CONFIRM_FRAME_PACKET_COMPLETE`. Submit its exact request with `submit --judgment <private-json-file>` or `submit --judgment -` with JSON on standard input. Choose target and authority from the owner's request; a `change/<id>` branch only supplies a candidate. Include `route` only when a real receiving workflow is selected. Fresh success returns the established target, grant, and one `Next` directly. Route absence runs no route resolution and admits no mutation.

If consequential meaning remains unresolved, report the exact missing meaning and ask for the owner's decision only when needed. Command failure has no successful unconfirmed mode; stop dependent work. Use `./osgk governance.confirm-frame --help` and `<operation> --help` for the current interface. The obsolete `decide` command returns a migration fix.

## Checkpoint the accepted frame

The private record contains the frame, binding, core comparison values, record revision, action-owned `contractRevision`, optional short basis, and latest mutation retry identity. It contains no stored route, per-turn observation log, broad baseline, qualification source digest, prompt, transcript, or lifecycle ledger. The finite action and fact catalogs still make all fourteen facts available to their proper operations. Bump `contractRevision` only when an installed contract change makes a prior private record unsafe to reuse. An incompatible record requires full requalification; its old grant is not silently migrated.

A governed checkpoint remains workflow-owned. When that workflow has authority to write its checkpoint, run `./osgk governance.confirm-frame snapshot` to project the accepted frame into `.osgk/governed-frame.yaml`. This is a repository file write even though the command does not stage or commit. It prints the path, SHA-256, and accepted revision. The workflow commits only authorized paths and verifies the exact committed blob. The snapshot's v1 envelope holds the exact v3 frame. A historical blob proves content association, not current permission or acceptance.

The snapshot envelope remains:

```yaml
frame:
  authority:
    grant: "The exact current owner permission and limits."
    provenance:
      - "Current owner direction."
  schema: "osgk-governed-frame/v3"
  target:
    identity: "example-change"
schema: "osgk-governed-frame-snapshot/v1"
```

This format does not authorize unsupported clients to operate through a manual
confirmation path. Client and platform qualification and the paired
pre-default gate remain separate prerequisites before wider rollout.

## Recover safely

An identical mutation retry returns its existing accepted revision. `recover --revision <revision>` reports retained historical material; fresh retrieval is required before current reliance. A malformed, missing, foreign, or unsafe record never creates owner permission. Missing state requires reconstruction from current owner input, applicable evidence, and a qualified historical checkpoint, or a truthful stop. Do not invent session identifiers or weaken filesystem protection.

Command failure, unsafe state, or unsupported binding stops dependent work. A
historical snapshot cannot substitute for current permission. Reconstruct an
incompatible record from current owner input and applicable evidence through
qualification; do not silently migrate its old grant.

## Maintain this runtime

The action definition selects facts before each supplier runs. Entry and direct amendment use only core facts. Requalification and submission add only the committed snapshot needed for candidate reconstruction; Governance does not run OpenSpec Preflight, Status, Apply, Archive, or template checks. Receiving workflows retain their independent admission. Qualification packets retain issued request, source, and body integrity. Rendering takes supplied values and performs no observation or state write. Keep the root launcher, standard input, coded fixes, completion marker, snapshot projection, and independent workflow gates.

This is an agent-invoked experiment on the supported Codex-through-Paseo path. Instructions and generated tests do not prove host-level pre-turn enforcement, Pi support, Human Acceptance, or default-release readiness.
