# Use governed-frame confirmation

The supported Codex-through-Paseo path carries one target and the owner's continuing authority across related governed turns. The newest authentic human message decides whether that frame still applies. Confirmation does not admit a workflow or grant permission by itself.

## Begin a governed turn

From the repository root, run and await `./osgk governance.confirm-frame` (`osgk.cmd` on Windows) before dependent work on every turn in the qualified local runtime. A remote-only External Advisory actor follows its exact handoff instead of this local command.

Entry reads the private session and compares its repository, canonical worktree, branch, and genuine Codex-through-Paseo binding. It is read only and returns a labelled candidate or an unusable-state reason. It does not classify the newest message, invoke OpenSpec, contact Paseo, write a packet, or write a snapshot. An unfinished qualification is reported without making it authority.

Read the newest request. Pure OPERATE follows its accepted contract; mixed requests retain every development restriction. For BUILD/CHANGE, decide target and continuing authority. A question alone does not narrow a broader grant unless the owner changes permission. Reuse an applicable frame without a write. For new BUILD/CHANGE discussion without a broader grant, first qualify baseline read-only inspection and discussion authority. Put the established Target, concise Authority, and actual Next in the assistant response before substantive governed content. A real [Governance route](../GOVERNANCE.md#entry-routes) enters its own admission gate; discussion can have no route. An authorized same-turn lifecycle handoff does not restart entry solely because the receiving route changes.

## Change authority or requalify

For a changed grant on the same target, obtain the current `generation` with read-only `./osgk governance.confirm-frame --json`. Send a complete replacement authority object containing only `grant` and `provenance`:

```sh
./osgk governance.confirm-frame amend-authority --if-generation N --amendment -
```

For example, standard input can be `{"grant":"The complete current permission and limits.","provenance":["Current owner direction."]}`. The command checks the generation, binding, core facts, and current private-record schema under the session lock, then atomically replaces the authority and increments generation. A stale generation fails. A newly understood restriction applies immediately; if persistence fails, stop dependent work.

Run `./osgk governance.confirm-frame requalify --change '<target>'` when the newest request changes target, state is missing or unusable, core facts differ, or meaning is materially uncertain. Ordinary retrieve and no-argument entry never create or replace a packet. A `change/<id>` branch supplies a read-only candidate only; even a new BUILD/CHANGE discussion for that candidate uses `requalify --change '<id>'` before submission. No current consumer needs `retrieve --change`, so that option is removed. Read the complete private instruction through `OSGK_CONFIRM_FRAME_PACKET_COMPLETE`. A new requalification replaces the unfinished current packet under the lock. Submit semantic JSON with `submit --judgment -` or `submit --judgment <private-json-file>`: `outcome: qualified` carries `target`, `authority`, and an optional real `route`; `operate` carries only its outcome; `unresolved` carries its reason and optional question. Do not copy packet identity, schema, generation, or other mechanical fields into the judgment. The CLI resolves and checks the current packet privately. Malformed input leaves it available; stale context refuses persistence. Operate and unresolved consume it without changing the accepted frame.

A successful fresh result presents the established target, grant, and one Next directly. Route absence skips route resolution and grants no mutation. If meaning is unresolved, identify the missing meaning and request an owner decision only when needed. Command failure has no successful unconfirmed mode: stop dependent work. Use `./osgk governance.confirm-frame --help` and `<operation> --help` for options.

## Checkpoint the accepted frame

The private session contains one ephemeral accepted frame, binding, small core baseline, internal generation guard, and at most one current qualification packet. It contains no stored route, pending registry, replay history, separate contract counter, transcript, or lifecycle ledger. An installed incompatible change updates the private-record schema identifier or shape so old state is rejected as unusable. Reconstruct from the current owner request and applicable historical snapshot or evidence, then requalify. The durable frame remains v3 target plus authority.

Only an authorized workflow checkpoint calls `./osgk governance.confirm-frame snapshot`. It writes `.osgk/governed-frame.yaml` and returns its path and SHA-256. The workflow stages authorized paths and verifies the committed blob under the [Operations checkpoint rule](../standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run). The snapshot remains a v1 envelope containing the exact v3 frame. Historical bytes do not establish current permission or acceptance.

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

This local path does not authorize unsupported clients. Client and platform qualification and the paired pre-default gate remain separate prerequisites for wider rollout.

## Recover safely

After a lost or truncated submit or amendment response, run ordinary entry. It reports only state it can reconstruct; an old guarded amendment fails after a successful generation advance. There is no exact mutation replay or revision-recovery command. An old or unsafe private record cannot establish permission. Do not invent session identifiers, delete state as a shortcut, or weaken filesystem protection. A historical snapshot is evidence for reconstruction, not a current grant.

## Maintain this runtime

The action definition selects facts before suppliers run. Entry and amendment use only core facts; requalification and submission add the committed snapshot for candidate reconstruction. Receiving workflows still perform their own admission. Keep the current packet's binding, target, context, bytes, completion marker, and generation checks under the existing lock and atomic-file primitives. Rendering takes supplied values and performs no observation or write.

This is an agent-invoked experiment on the supported Codex-through-Paseo path. Instructions and scripted tests do not prove host-level pre-turn enforcement, Pi support, Human Acceptance, or default-release readiness.
