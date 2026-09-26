# Use governed-frame confirmation

This path helps the agent retain the target and the owner's authority without
reconstructing them on every governed turn. It returns an entry route, not an
admission decision. The newest human request remains the primary input.

## Begin a governed turn

From the repository root, run `./osgk governance.confirm-frame retrieve`
(`osgk.cmd` on Windows) before other task operations. Ordinary accepted
operations and explanations can stay outside development confirmation; a
mixed authority restriction or proposed contract change cannot be ignored.

Retrieval needs no change argument. The runtime finds the private session by
the verified repository, worktree, user, Codex thread, and Paseo agent. In a
new session on a `change/<id>` branch with an existing change directory, it
binds that change as a candidate. The agent still decides the target from the
owner's request. To work on a different target, retrieve again with
`--change '<target>'`; the option accepts any target identity, while only an
existing change directory adds change facts.

## Follow Stage 1

A usable baseline produces a compact instruction with the complete frame,
relevant facts, changes, an issued request reference, and exact output examples.
Interpret the newest human message. Choose inheritance, requalification, or
ordinary operation. Inheritance can return a different route without changing
the frame: workflow progress is not target or authority.

Submit the shown JSON through standard input or one private file using the
returned `decide` command. Do not repeat target, revision, or digest metadata.
The runtime verifies the bound context again before accepting the decision.

## Follow Stage 2 only when needed

Missing or incompatible state and material changes can require Stage 2.
Read the complete private instruction file. Establish target, authority, and
entry route. Submit the complete small frame, not retain/replace instructions
for each section. Use only the exact fields and command printed in the packet.

The submitted target must agree with the target to which the request and its
evidence were bound. If your determination changes the target, obtain a fresh
request for the intended target before submitting. An unbound first request can
establish a generic objective; it cannot replace target-specific evidence for
an OpenSpec change. A mismatch leaves the accepted frame unchanged and grants
no permission.

When a step names a rule as a path in backticks, read that section only if the
step's condition applies. The printed submission command uses the root
launcher and accepts a private file or standard input with `--judgment -`.
Use `./osgk governance.confirm-frame --help` for the eight operations and
`<operation> --help` for its options. A failed call prints a code and a fix;
follow that fix before relying on a result.

A pure operation returns without changing development state. Unresolved meaning
returns a specific reason and, when needed, an owner question. Do not rely on
an earlier broader grant after discovering a restriction or contradiction.

## Follow the result

After qualification or inheritance, follow the returned skill entry. Put the
verbatim short frame header before the substantive response. The skill owns exact
admission, scope, work, records, and handoff. It must still address the human's
request rather than treating the governance exchange as the task.

A normal authorized same-turn handoff uses existing lifecycle rules without
rewriting the frame. A later user turn runs Governance again and may route to
a different skill using the same frame. New permission or a changed target
requires reconsideration; completed tasks alone never supply authority.

## Understand storage and checkpoints

Confirmation updates private temporary state, not Git. The record holds one
frame, necessary binding/factual validity data, and only the latest accepted
request information needed for safe retry. It contains no raw prompts,
transcript, lifecycle ledger, or compatibility/status copy.

A governed checkpoint remains owned by its workflow. With a supported session,
run `./osgk governance.confirm-frame snapshot` to project the accepted frame
into `.osgk/governed-frame.yaml`. The command prints its path, SHA-256, and
accepted revision; it neither stages nor commits. The workflow stages only
authorized paths, creates the permitted coherent commit, and verifies the
exact committed bytes. An inherited
snapshot proves content association, not fresh authorization or acceptance.
The current snapshot uses a v1 outer envelope containing the exact v3 frame;
round-trip checks of that file do not establish a flat-v3 document.

Outside a supported client, no session frame exists. Follow Governance's
direct target-and-authority path and write the same envelope by hand, then
verify its exact committed blob. For example:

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

## Handle failure and uncertain responses

An identical retry returns the same accepted revision. A changed payload for
the same request is a conflict, not an exact retry. Recovery returns retained
historical material and requires fresh qualification before present reliance;
it is not an archive of every old revision. Concurrent or stale submissions
cannot overwrite the accepted record.

Missing state requires reconstruction from current evidence and an applicable
historical checkpoint, or a truthful stop. Do not fake session identifiers to
claim supported-client success. Keep filesystem privacy and containment errors
visible; do not relax them to make a smoke test pass.

An older v2 private record is an incompatible candidate. Retrieval enters
Stage 2 and reports that limit; a current, qualified judgment can replace it
through the normal atomic session update. Earlier committed snapshots retain
their historical bytes. The next workflow checkpoint projects the v3 frame;
confirmation itself does not edit Git.

## Read a trusted source when the candidate is untrusted

Use the known source checkpoint recorded by the owning workflow, not an
assumed current `HEAD`. Read `git show <qualified-source-commit>:.openspec-kit/GOVERNANCE.md`
and the relevant linked skills/standards from the same qualified version where
needed. Do not create a backup copy or assume a readable working-tree file is
known-good. If that source is unavailable, report the exact gap.

Older text cannot restore revoked owner permission. Candidate diagnostics grant
no authority and do not restore normal reliance by themselves. The workflow
retains its review, acceptance, and scoped restoration decision.

## Maintain the reusable action boundary

The runtime keeps finite action registration, declared input/output contracts,
selected facts, referenced rules, inert templates, private request transport,
and reusable record mechanics. Each stage's Markdown source owns its procedure
and layout. The definition lists facts observed on every call in `facts` and
marks CLI-only facts in `mechanicalFacts`; change facts join only for a bound
change. A procedure's links select its rule sections and fact IDs select its
standing facts. An unobservable named fact is shown with its reason. A missing
linked rule section stops the instruction. Source tests catch broken links,
duplicate or missing headings, unknown and mechanical fact references, and
shown facts that no stage names.
Validate insertion anchors in the instruction source before substitution.
Text inserted from a frame, fact, or quoted source is data even when it contains
anchor-looking braces or Markdown fences. Preserve it exactly; do not process
it as a second template. Packet writing and verification must accept the same
framing while still rejecting altered or malformed requests.
Do not add executable YAML or a lifecycle engine.

## Interpret evidence honestly

This is an agent-invoked Codex-through-Paseo experiment, not a host-enforced
pre-turn guarantee or Pi production claim. Distinguish generated instructions,
mechanical tests, real client behaviour, and explicit owner acceptance. Use
existing session records and exchanged files; do not add an audit logger.
