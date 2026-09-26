# Use governed-frame confirmation

The supported Codex-through-Paseo path keeps one target and owner authority across related governed turns. The newest authentic human message still decides whether that frame applies. Confirmation supplies no workflow admission or permission by itself.

## Begin a governed turn

From the repository root, run `./osgk governance.confirm-frame retrieve` (`osgk.cmd` on Windows) before other task operations. Ordinary accepted operations and explanations follow their own rules. Preserve a development restriction even in a mixed operational request.

Healthy retrieval reads the current private record and compares the repository, actual canonical worktree, actual branch, and genuine Codex-through-Paseo binding. It returns the exact frame, accepted record revision, installed `contractRevision`, an optional short basis, and a core result. It creates no session directory, packet, instruction file, lock, snapshot, or other OSGK state. It does not run OpenSpec, contact Paseo, scan the repository, inspect full Git status, or hash all qualification sources. A core pass is mechanical evidence, not a judgment about the owner's newest request.

After a core pass, read the newest request and known context. If target and authority still apply, inherit the frame without another CLI call. Choose the current [Governance entry route](../GOVERNANCE.md#entry-routes) yourself and enter that skill's gate. A changed task focus, phase, route, HEAD, or Apply progress alone need not change the frame. Put a short faithful target, authority, and next-action header before substantive governed content.

## Change authority or requalify

For an owner-directed change to the grant on the **same target**, submit one complete replacement authority object:

```sh
./osgk governance.confirm-frame amend-authority --amendment <private-json-file>
./osgk governance.confirm-frame amend-authority --amendment -
```

The JSON has exactly `expectedRevision`, `expectedContractRevision`, and `authority` with complete `grant` and `provenance`. Use the revisions from retrieval. The command rechecks current core facts and both revisions under the update lock, then atomically replaces authority. It does not accept a target, route, status, or partial grant. An identical retry returns the accepted revision; a changed payload or stale revision does not overwrite it. A newly understood restriction applies immediately. If its write fails, stop dependent work and report that persistence did not succeed; do not rely on the old broader grant.

Run `./osgk governance.confirm-frame requalify` when the target changes, the record is missing or incompatible, core facts differ, or meaning remains uncertain after a core pass. This includes a question about unfinished governed work when retrieval reports missing or wrong-session state. The `--change` and `--reason` options are optional. Use `--change '<target>'` when the intended target differs from the branch candidate or accepted target.

Read the private instruction printed by `requalify` through `OSGK_CONFIRM_FRAME_PACKET_COMPLETE`. Submit its exact request with `submit --judgment <private-json-file>` or `submit --judgment -` with JSON on standard input. Choose target and authority from the owner's request; a `change/<id>` branch only supplies a candidate. The packet's route selects a receiving workflow, whose own gate still applies.

A standalone read-only explanation may proceed after missing or wrong-session retrieval without requalification only when its first non-empty paragraph says `Frame: unconfirmed`, it claims no governed phase or authority, and it makes no change. A pure accepted operation returns to its operating contract. These choices do not apply to unsupported binding. If consequential meaning remains unresolved, report the exact missing meaning and ask for the owner's decision only when needed. Neither path changes the accepted frame. Use `./osgk governance.confirm-frame --help` and `<operation> --help` for the current interface. The obsolete `decide` command returns a migration fix; do not submit an inheritance route.

## Checkpoint the accepted frame

The private record contains the frame, binding, core comparison values, record revision, action-owned `contractRevision`, optional short basis, and latest mutation retry identity. It contains no stored route, per-turn observation log, broad baseline, qualification source digest, prompt, transcript, or lifecycle ledger. The finite action and fact catalogs still make all fourteen facts available to their proper operations. Bump `contractRevision` only when an installed contract change makes a prior private record unsafe to reuse. An incompatible record requires full requalification; its old grant is not silently migrated.

A governed checkpoint remains workflow-owned. With a supported session, run `./osgk governance.confirm-frame snapshot` to project the accepted frame into `.osgk/governed-frame.yaml`. It prints the path, SHA-256, and accepted revision; it does not stage or commit. The workflow commits only authorized paths and verifies the exact committed blob. The snapshot's v1 envelope holds the exact v3 frame. A historical blob proves content association, not current permission or acceptance.

Outside a supported client, follow Governance's direct target-and-authority path and write the same envelope by hand, then verify the committed blob:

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

## Recover safely

An identical mutation retry returns its existing accepted revision. `recover --revision <revision>` reports retained historical material; fresh retrieval is required before current reliance. A malformed, missing, foreign, or unsafe record never creates owner permission. Missing state requires reconstruction from current owner input, applicable evidence, and a qualified historical checkpoint, or a truthful stop. Do not invent session identifiers or weaken filesystem protection.

When active work or the current branch changes the confirmation action, runtime, procedures, frame or routing standards, or Governance, read the known reliable source checkpoint recorded by the owning workflow. Read Governance and relevant linked skills and standards from that same checkpoint. Candidate CLI calls on that branch are experimental observations; their diagnostics cannot approve their own use. Restore ordinary reliance only after reviewed delivery, applicable Human Acceptance, and an explicit scoped owner decision.

## Maintain this runtime

The action definition selects facts by operation. Normal retrieval and direct amendment use only the core facts. Full requalification may use the complete catalog, including OpenSpec and committed-snapshot facts. Qualification packets retain issued request, source, and body integrity. Procedures and linked canonical rules remain inert Markdown; validate their anchors, fact references, and links. Treat inserted frame or fact text as data, even when it contains template-looking braces or Markdown fences. Keep the root launcher, standard input, useful coded fixes, completion marker, snapshot projection, and independent workflow gates.

This is an agent-invoked experiment on the supported Codex-through-Paseo path. Instructions and generated tests do not prove host-level pre-turn enforcement, Pi support, Human Acceptance, or default-release readiness.
