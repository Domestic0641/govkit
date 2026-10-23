# Design

## Context

- The launch helper (`.openspec-kit/bin/session-handoff.mjs`) builds each
  packet from `--owner-words`, `--handoff` and an optional `--feedback-file`.
  `--handoff` is printed inside the `Launch approval: … at <handoff>` line, so
  anything a sender writes there reads as part of the owner's approval.
- `buildTitle` in `.openspec-kit/lib/session-handoff/launch.mjs` produces
  `OSGK <label> <change> [<marker>]`. Labels come from the entry
  (`paseo.mjs`, for example `osgk-change-complete`) or the review kind
  (`review.mjs`, `review <kind>`). Launch recovery matches the `[<marker>]`
  and canonical cwd in `paseo ls --all --json`.
- `paseo ls --all --json` returns entries with `id`, `name`, `cwd` (may start
  with `~/`) and `status`, and no workspace ID. `launch.mjs` already expands
  `~/` and compares realpaths during recovery.
- Completion's [Mechanical resolution and judged stops](../../../../.agents/skills/osgk-change-complete/SKILL.md#mechanical-resolution-and-judged-stops)
  sends "anything else" to a judged stop.
  [Recover proportionately](../../../../.openspec-kit/standards/workflow-rules.md#recover-proportionately)
  already defines bounded correction, but `recovery.md` does not override a
  workflow-specific stop.

## Goals

- Stop sender-only limits from reaching a receiver as apparent owner
  restrictions, both where handoffs are written and where Completion reads
  them.
- Let Completion correct its own invocation mistakes without the owner.
- Make session order visible in Paseo with no new state.

## Decisions

### D1. Three sentences, placed where the decision is made

Insert these sentences as written. Wording may be adjusted only for flow and
links; the meaning must not change.

1. `harness-workspaces.md`, Owner-approved session launch, step 4, directly
   after the command block:
   > Supply only what the receiving workflow needs: the owner's actual words,
   > the handoff point and, where the receiver accepts them, specific
   > questions, issues or initial ideas for it. Don't carry forward the
   > sending workflow's own limits, gates or disclaimers. The receiver takes
   > its authority and restrictions from its own skill, recorded approvals and
   > repository policy.
2. `osgk-change-complete/SKILL.md`, Authority gate, as its own paragraph
   before the **Entry** bullet:
   > Completion's authority and restrictions come only from quoted owner
   > words, recorded approvals and repository policy. Other launch-packet text
   > neither grants nor restricts.
3. `osgk-change-complete/SKILL.md`, Mechanical resolution and judged stops,
   immediately before the paragraph that begins "For anything else":
   > A failure caused by Completion's own invocation (wrong ref, argument or
   > path) is not a judged stop. Correct it under [Recover proportionately](../../../../.openspec-kit/standards/workflow-rules.md#recover-proportionately)
   > when the cause is known and the correction stays within existing scope
   > and authority. Record both results in evidence. Use the judged-stop
   > procedure only if recovery fails or the result is substantive.

Rejected: helper validation of `--handoff` text and a notes allow-list. These
add code and rules the owner judged unnecessary. Review handoffs should keep
carrying questions and ideas.

The accepted `governed-work` requirement "A launch packet only routes the
session" already says free caller text is refused, but the helper passes
`--handoff` through. This change does not close that gap. Sentence 1 guides
senders, and sentence 2 makes the receiver that caused the stop safe.

### D2. Invocation recovery reuses the existing rule

Sentence 3 does not add a retry count or status. Recover proportionately
already requires a known cause, scope and authority to stay unchanged, a new
reason for each retry, at most 2 additional attempts, and escalation when the
failure returns. The post-archive recovery-checkpoint rule still applies to
judged stops, which now begin only when recovery fails or the result is real.

### D3. Numbered titles

`buildTitle({ label, number, marker, limit })` returns
`#<number> <label> [<marker>]`, or `<label> [<marker>]` when `number` is
absent. It drops the `change` parameter and the `OSGK ` prefix. A leading
`osgk-` in the label is removed, so `osgk-change-complete` shows as
`change-complete`. The title is still capped at `min(200, limit)`; the label
is truncated if needed and the marker is never cut.

`launchSession` calls `run(['ls', '--all', '--json'])` once before the first
start. It counts entries whose expanded `cwd` realpath equals the workspace
`cwd` realpath, and sets `number = count + 1`. Archived sessions count, so
numbers do not repeat after archiving. An entry whose `cwd` is missing or
can't be resolved is not counted. If the listing fails or isn't an array, the
launch proceeds without a number. This is a
display value and must not block a handoff. The result records `titleNumber`
(number or `null`).

Two launches running at once can get the same number. This is accepted: the
marker still identifies each session, and the helper launches one session per
handoff.

The title-rejection retry keeps its rule and marker. Since there is no change
component, the shorter retry title truncates the label to 40 characters. Its
correction is recorded as `shorten-label`. The `change` argument stays on
`launchSession` callers for the packet and results; only the title stops
using it.

Rejected: a counter file or registry, which the standard forbids ("no
persistent registry"), and putting the number at the end, where long titles
would hide it.

## Effect envelope

- Repository writes only to the files listed in the proposal's Impact
  section and to this change's directory.
- Change Execute may run `node --test`, `openspec validate`, `git diff --check`
  and read-only `paseo ls`/`inspect` commands. The Change Review launch for
  Automated Evidence 4 is the ordinary Execute-to-Review handoff, not an extra
  effect.
- No publication, Paseo session archiving or Windows host action.

## Risks

- **Item 3 loosens a stop (medium-low).** An agent could label a real conflict
  as its own invocation error. Mitigation: Recover proportionately requires a
  known cause, both results stay in evidence, and a second failure goes to the
  judged stop.
- **Item 2 could ignore a real restriction written only in packet prose
  (low).** Owner words are quoted in the packet, and the receiver asks the
  owner when anything disagrees.
- **Item 4 can show a misleading number (low)** under concurrent launches or a
  listing failure. The marker still identifies the session.
- **Roadmap item 4 may later rework the handoff wording (low).** Accepted at
  the standalone decision.

## Evidence approach

Unit tests cover item 4's code. `grep` checks confirm the three sentences are
present; per the testing standard, prose presence is not tested by exact text.
A real Execute-to-Review launch observes a numbered title, and the owner
judges visibility in Paseo.

## Documentation Plan

- `harness-workspaces.md`:
  - step 4 gains sentence 1;
  - Bounded launch recovery replaces "a short title with an eight-hex attempt
    marker" with the `#<n> <workflow> [<marker>]` format and its counting rule;
  - "a strictly shorter change component" becomes "a strictly shorter label".
- `osgk-change-complete/SKILL.md` gains sentences 2 and 3.
- No README or user-guide change: titles are visible, and no installed-user
  procedure changes.
- New or revised prose follows the [documentation writing rules](../../../../.openspec-kit/standards/documentation.md#documentation-requirements).
