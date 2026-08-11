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
- Extract a shared conversational pre-write confirmation rule for durable
  governed content. Keep protected planning as its stronger specialization and
  apply the base rule to advisory improvement capture without granting plan
  meaning or lifecycle authority.
- Retain a pre-write disclosure of the owner, exact packet path, intended
  files, create-versus-enhance result, and local effects, followed by explicit
  owner approval to capture the packet.
- Author the approved packet from the settled conversation and report the
  written paths and result after the write.
- Preserve privacy filtering, related-proposal and roadmap assessment,
  non-promotion boundaries, and the separate exact preview and authorization
  required for branch, commit, push, and draft-PR effects.
- Reconcile the distributed skill, human-facing guidance and summary,
  shared planning standard, roadmap-standard consumer, focused regression
  checks, and accepted improvement-reporting behavior.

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
accepted improvement-reporting contract. The shared confirmation rule changes
no existing protected-planning requirement or authority. There is no active
roadmap, no roadmap status or pointer effect, no new lifecycle phase, and no
change to the stricter authorization required for remote writes.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: The shared confirmation rule preserves ownership and authority boundaries

- **Check:** Run focused structural assertions over the shared rule, its
  protected-planning specialization, Improvement Capture, direct guidance
  consumers, and the unchanged Governance Kit draft-PR gate.
- **Expected result:** Every consumer points to one shared conversational
  confirmation owner; protected planning retains all additional fields and no
  implementation authority; improvement capture remains advisory and requires
  exact local effects plus explicit capture approval; remote effects retain
  separate exact authorization.

#### Automated Evidence 2: Representative improvement capture honors both approval boundaries

- **Check:** Exercise the closest safe representative capture flow in a
  disposable project for one project-owned proposal and one Governance Kit
  proposal, covering conversation, exact effects disclosure, unapproved stop,
  approved local write, post-write report, and remote-write refusal.
- **Expected result:** No file exists before local capture approval; after
  approval only the disclosed packet files exist and their paths/result are
  reported; the Kit-owned case performs no branch, commit, push, or draft-PR
  effect without the separate exact authorization.

#### Automated Evidence 3: The corrected source remains coherent and valid

- **Check:** Run strict OpenSpec validation, focused tests, repository link and
  structure checks, the supported source suite, and `git diff --check`.
- **Expected result:** All checks pass with no contradictory complete-preview
  requirement or unsupported change outside the approved surface.

#### Automated Evidence 4: A fresh reader can apply the corrected interaction

- **Check:** Run the documentation fresh-reader check with the intended owner
  task, the corrected passages, one compatible capture request, and one
  incompatible request lacking local approval.
- **Expected result:** The reader identifies the conversational summary,
  exact-effects disclosure, approval, write/report sequence, advisory
  boundary, and correct stop without relying on planning context.

### Human Acceptance

#### Human Acceptance 1: Conversational-first capture matches the owner's intended experience

- **Observation or decision:** After independent Change Review, inspect the
  delivered interaction and representative evidence and decide whether it
  provides the same clear pre-write meaning confirmation as protected planning
  without requiring complete Markdown previews or granting lifecycle scope.
- **Expected result:** The owner confirms that the interaction is clear,
  appropriately bounded, and preserves separate local and remote authority.
- **Timing:** After independent review and any authorized remediation.
