# Use governed-frame confirmation

The supported Codex-through-Paseo path carries one governed roadmap, improvement or change target and the workflow the owner authorized entering. The newest authentic human message decides whether those fields still apply. Confirmation does not admit a workflow by itself.

## Begin a governed turn

From the repository root, run and await `./osgk governance.confirm-frame` (`osgk.cmd` on Windows) before dependent work on every turn in the qualified local runtime. A remote-only External Advisory actor follows its exact handoff instead of this local command.

Entry reads the private session and compares its repository, canonical worktree, branch, and genuine Codex-through-Paseo binding. It is read only and returns a labelled candidate or an unusable-state reason. It does not classify the newest message, invoke OpenSpec, contact Paseo, write a packet, or write a snapshot. An unfinished qualification is reported without making it authority.

The human-readable result renders the source-owned retrieval instruction in `config/agent-actions/procedures/confirm-frame-retrieve.md`. Its Procedure lists the agent's next steps; Facts shows the candidate and selected core observations with their sources and limits; Rules points to the governing standards. `--json` keeps the compact machine result without this prose.

Read the newest request. Pure OPERATE follows its accepted contract; mixed requests retain every development restriction. Qualified direct work and standalone documentation follow [supporting paths](../GOVERNANCE.md#supporting-paths) after awaited entry and leave any earlier frame unchanged. For governed BUILD/CHANGE, decide whether target kind, identity or authorized entry changed. If none changed, make no frame write. A question, operation, phase progression, stop, hold, no-write direction, or automatic handoff does not itself change these fields. Use null entry for discussion without lifecycle entry. Present Target and Authorized workflow before substantive governed content. A non-null [Governance entry](../GOVERNANCE.md#entry-routes) still requires its own gate. An automatic handoff may enter a different receiver under the unchanged originating entry when its exact predecessor result and receiving gate permit it.

## Change authority or requalify

For a changed authorized entry on the same target, obtain the current `generation` with read-only `./osgk governance.confirm-frame --json`. Send a complete replacement authority object containing only `authorizedEntry` and `provenance`:

```sh
./osgk governance.confirm-frame amend-authority --if-generation N --amendment -
```

For example, standard input can be `{"authorizedEntry":"osgk-change-review","provenance":["Current owner direction."]}`. Use null for discussion. The command checks the generation, binding, core facts, current private-record schema, and target/entry compatibility before atomically replacing authority. A stale generation fails. Current-session stop, hold, and no-write directions apply without a frame write; only explicit later-boundary directions are carried in an existing workflow record or handoff.

Run `./osgk governance.confirm-frame requalify` when the newest request changes target, state is missing or unusable, core facts differ, or meaning is materially uncertain. Ordinary entry never creates a packet or the full catalog. Requalification supplies compact active roadmap, improvement and change candidates, canonical branch evidence and current/default placement. The agent reads the newest owner message already in its conversation; no raw message is copied into qualification state. A `change/<id>` branch and optional `--change` hint are candidate evidence only. Read the complete private instruction through `OSGK_CONFIRM_FRAME_PACKET_COMPLETE`. A new requalification replaces the unfinished packet. Submit semantic JSON with `submit --judgment -` or a private JSON file: `qualified` carries target kind, identity and authority; `operate` carries only its outcome; `unresolved` carries its reason and optional question. Do not add a separate route or mechanical fields. Malformed input leaves the packet available; stale context refuses persistence. Operate and unresolved consume it without changing the accepted frame. A return to a prior target restores its earlier entry only from trustworthy, still-applicable owner or workflow evidence; revocation or supersession prevents restoration.

A successful fresh result presents Target and Authorized workflow without a confirmation `Next`. A workflow control return still states its next recommendation. If meaning is unresolved, identify the missing meaning and request an owner decision only when needed. Command failure stops dependent work. Use `./osgk governance.confirm-frame --help` and `<operation> --help` for options.

## Checkpoint the accepted frame

The private session contains one accepted frame, binding, small core baseline, generation guard, and at most one current qualification packet. It contains no directive registry, replay history, transcript, or lifecycle ledger. The v6 private-record contract rejects incompatible v4 state; reconstruct from current owner input and applicable historical evidence, then requalify. The current durable frame is v5.

Only an authorized workflow checkpoint calls `./osgk governance.confirm-frame snapshot`. It writes `.osgk/governed-frame.yaml` and returns its path and SHA-256. The workflow stages authorized paths and verifies the committed blob under the [Operations checkpoint rule](../standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run). Current checkpoints use a v3 envelope containing the v5 frame. Historical snapshots remain Git evidence; current validators need not accept them.

```yaml
frame:
  authority:
    authorizedEntry: "osgk-change-review"
    provenance:
      - "Current owner direction."
  schema: "osgk-governed-frame/v5"
  target:
    kind: "change"
    identity: "example-change"
schema: "osgk-governed-frame-snapshot/v3"
```

This local path does not authorize unsupported clients. Client and platform qualification and the paired pre-default gate remain separate prerequisites for wider rollout.

## Recover safely

After a lost or truncated submit or amendment response, run ordinary entry. It reports only state it can reconstruct; an old guarded amendment fails after a successful generation advance. There is no exact mutation replay or revision-recovery command. An old or unsafe private record cannot establish permission. Do not invent session identifiers, delete state as a shortcut, or weaken filesystem protection. A historical snapshot is evidence for reconstruction, not a current grant.

## Maintain this runtime

The action definition selects facts before suppliers run. Entry uses only core facts; requalification adds a compact repository candidate catalog and the committed snapshot. Submission rechecks the catalog, binding and packet context under the existing lock. Receiving workflows still perform their own admission and classify canonical placement before mutation. Rendering takes supplied values and performs no observation or write.

This is an agent-invoked experiment on the supported Codex-through-Paseo path. Instructions and scripted tests do not prove host-level pre-turn enforcement, Pi support, Human Acceptance, or default-release readiness.
