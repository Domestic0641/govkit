## Why

Improvement Capture currently requires the agent to reproduce complete proposed
Markdown files before the owner can approve a local packet write. That makes a
thinking workflow read like a file diff, duplicates ideas already discussed in
the conversation, and places formatting ahead of the owner's substantive
decision.

The owner approved a bounded correction on 2026-08-11: develop and present the
proposal and optional support-brief ideas in ordinary conversation, disclose
the exact local capture effects, and author the files only after capture is
approved. The owner also authorized Change Initiate followed by Change Execute,
with the normal Plan Review and Change Review gates retained.

## What Changes

- Require Improvement Capture to present analysis, recommendations, and the
  intended proposal/support-brief content conversationally instead of emitting
  complete pre-write Markdown file content.
- Retain a pre-write disclosure of the owner, exact packet path, intended
  files, create-versus-enhance result, and local effects, followed by explicit
  owner approval to capture the packet.
- Author the approved packet from the settled conversation and report the
  written paths and result after the write.
- Preserve privacy filtering, related-proposal and roadmap assessment,
  non-promotion boundaries, and the separate exact preview and authorization
  required for branch, commit, push, and draft-PR effects.
- Reconcile the distributed skill, human-facing guidance and summary,
  roadmap-standard consumer, focused regression checks, and accepted
  improvement-reporting behavior.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `improvement-reporting`: Change the local proposal-capture approval boundary
  from a complete Markdown/file preview to conversational development plus an
  exact packet-effects disclosure and explicit capture approval.

## Impact

This standalone change affects the Kit-owned Improvement Capture workflow,
related Kit documentation and standards, its focused source tests, and the
accepted improvement-reporting contract. There is no active roadmap, no
roadmap status or pointer effect, no new lifecycle phase, and no change to the
stricter authorization required for remote writes.
