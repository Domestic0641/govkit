# Proposal: honor ask-on-escalation for lifecycle launches

## Why

The kit's default `launch-approval` setting is `ask-on-escalation`, both in
`.openspec-kit/config/model-roles.yaml` and in the owner's host file. Under that
setting the standard's table says a default-tier launch should "Launch the
configured pair", and the roadmap says agents named in the plan are used without
asking. The helper does not honor that:

- `startProblems` (`.openspec-kit/lib/session-handoff/paseo.mjs`) refuses every
  lifecycle start that has no `--approval`, with `approval-missing`.
- `harness-workspaces.md` "Confirm the launch" says "Every launch passes the
  owner's words once as `--approval`".
- The governed-work requirement "The agent states the launch before it starts"
  requires the same refusal.

The authority for a lifecycle launch is usually a confirmed plan or an approved
transition, often given in another session. The launching agent then has no
owner words to quote, reads `approval-missing` as "go and get some", and stops
to ask the owner. That is the friction this kit setting exists to remove.

## Origin

- **Owner direction:** found while working on `fix-phase4-finished-batch-reuse`.
  The owner said "ok initiate a change to fix this". After the planner traced
  the cause to an earlier change, the owner chose option A: "A sounds good. ...
  it also should be allowed to orchestrate without approval once the job is
  approved. its when the agent wants to start a new session outside of governed
  work/established operational procedure where we want the helper to be usable
  but with user approval". The owner then approved the relaunch of this
  planning session with "APPROVE".
- **Cause:** design decision D1 of the archived change
  `2026-11-09-reduce-session-launch-friction` folded the old approval flags
  into one `--approval "<owner words>"` and made it required on every
  lifecycle, non-change and work start. Before D1, an agent could record an
  agent-asserted source such as a plan confirmation. D1 removed that option.
- **Supersession:** this change partly supersedes D1. It removes the D1
  requirement only for lifecycle starts under `ask-on-escalation`. D1 still
  applies to non-change and work starts, to review starts, and to every start
  under `always-ask`.
- **Roadmap trace:** a corrective follow-up to item 1 (Done) of
  `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs`. The
  roadmap is not edited.
- **Improvement packets:** 8 active packets scanned; none relate to launch
  approval. None are used or changed.
- **Overlap:** no other active change in this repository touches the
  session-handoff helper.

## What Changes

- Under `ask-on-escalation`, a lifecycle start (`start --entry <lifecycle
  entry>`) without `--approval` is no longer refused. The packet header records
  `Launch approval: no launch approval needed under ask-on-escalation`,
  the escalation approval words when they authorized the launch, and the
  optional `--note` text, marked as an agent note, that names the covering
  act, such as a confirmed plan or an approved transition. This includes a
  named Initiate launch (`--entry osgk-change-initiate --target <name>`) from
  another checkout, which a confirmed planning meaning covers. A return to the planner without `--approval`
  records the same automatic provenance instead of an empty value.
- Unchanged:
  - `always-ask` still refuses a start without `--approval`, with
    `launch-confirmation-required`;
  - higher-tier escalation still needs `--escalation-approval` under every
    setting;
  - `always-external` still returns the manual packet.
- Non-change starts (`osgk-improvement-capture`, `osgk-roadmap-develop`) and
  work starts (`--work`) still require `--approval`. Their `approval-missing`
  fix text tells the agent to pass the owner's existing request words or
  recorded approval. The agent asks the owner only for a session it starts on
  its own outside governed work or an established procedure.
- The standard, the spec and the CLI usage text say that `approval-missing`
  is never a reason to ask again for a launch already covered by a request or
  a recorded approval.

## Constraint: dagster-etl compatibility

On its unmerged branch `change/fix-change-etl-session-orchestration`,
dagster-etl's change controller (`src/dagster_etl/change/launch.py`) starts job
sessions with:

```
session-handoff.mjs start --work --task-file … --model … --thinking … \
  --workspace … --approval "<recorded job approval>" --work-id …
```

The `--work` contract and its `--approval` requirement stay exactly as they
are. A test shows that such a start still launches under `ask-on-escalation`.
This follows the owner's rule: an approved job or an established procedure runs
on the approval already given, while a session outside governed work or an
established procedure needs the owner's words.

## Capabilities

### Modified Capabilities

- `governed-work`: the requirement "The agent states the launch before it
  starts" and its scenario "Forms that need approval".

## Impact

- Code: `.openspec-kit/lib/session-handoff/paseo.mjs` (`startProblems`,
  `approvalText` and the packet composers) and
  `.openspec-kit/bin/session-handoff.mjs` (the CLI form check and
  `correctedCommand`).
- Standard: `.openspec-kit/standards/harness-workspaces.md`.
- Tests: `tests/session-handoff.test.mjs`.
- Out of scope:
  - `never-ask`, which is roadmap item 5;
  - any change to escalation;
  - roadmap writes.
