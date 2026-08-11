## Context

The current Improvement Capture skill and human guide require a complete
pre-write preview of `improvement.md` and optional supporting files. Related
summaries and the roadmap standard repeat the exact-preview expectation, and a
focused source test protects it. The accepted `improvement-reporting`
specification requires exact owner/path/files/effects disclosure but does not
need complete file content to preserve the local authorization boundary.

The GitHub draft-PR route has materially different external effects and keeps
its exact content, branch, commit, push, and PR preview. See `proposal.md` for
the approved outcome and `specs/improvement-reporting/spec.md` for observable
behavior.

## Goals / Non-Goals

**Goals:**

- Make conversational proposal development the normal pre-approval surface.
- Preserve an exact, inspectable local-effects disclosure and explicit capture
  approval before writing.
- Keep all privacy, ownership, roadmap, lifecycle, and external-write controls.
- Reconcile every direct distributed consumer and add regression coverage for
  the new boundary.

**Non-Goals:**

- Changing proposal templates or packet contents.
- Weakening the exact remote-write preview or authorization gate.
- Creating a generic approval abstraction, structured metadata system, new
  lifecycle phase, or automatic roadmap/change promotion.
- Capturing the separate CLI-assistance improvement as part of this change.

## Decisions

### Use conversational development plus an exact effects disclosure

The skill will discuss the intended proposal and support-brief substance in
ordinary prose. Before writing, it will identify the likely owner, exact dated
path, intended files, create-or-enhance result, and local effects, then ask for
explicit approval to capture. This retains informed authorization without
forcing the user to review rendered file bodies.

Rejected alternatives:

- Retain complete Markdown previews: preserves the current friction and
  duplicates the conversation.
- Allow a vague “save this” instruction with no effects disclosure: makes the
  target and write set less reliable.
- Reuse the local gate for GitHub submission: under-specifies external branch,
  commit, push, and draft-PR effects.

### Author from settled conversation after approval

After approval, the workflow writes only the disclosed packet, applying the
canonical templates and privacy rules. It then reports exact written paths,
whether it created or enhanced the packet, and any limitation. Approval does
not authorize later roadmap, change, GitHub, or implementation effects.

### Reconcile direct normative and user-facing surfaces

Implementation will update:

- `.agents/skills/osgk-improvement-capture/SKILL.md`;
- `.openspec-kit/docs/improvement-proposals.md`;
- `.openspec-kit/README.md`;
- `.openspec-kit/standards/roadmaps.md`;
- `tests/first-usable-release.test.mjs`; and
- the change task/evidence records.

The accepted specification changes only at completion through the normal delta
sync. The proposal templates remain unchanged because this correction changes
the approval interaction, not the packet format.

## Documentation plan

- **Scope element:** Improvement Capture's local approval interaction.
  **Audience and lasting need:** Project owners and agents need to know that
  proposal substance is discussed first and files are authored only after an
  exact local-effects disclosure is approved. **Document and location:**
  `.openspec-kit/docs/improvement-proposals.md` and the owning skill. **Action:**
  UPDATE. **References to update:** Kit README summary and roadmap-standard
  consumer. **Proof:** focused assertions, link/structure checks, source suite,
  and a fresh-reader observation of one compatible capture request and one
  incompatible request lacking approval.
- **Scope element:** Proposal packet format. **Audience and lasting need:** No
  enduring knowledge changes. **Document and location:** proposal, evidence,
  and support-brief templates. **Action:** NONE because file structure and
  content expectations are unchanged.
- **Scope element:** GitHub draft-PR submission. **Audience and lasting need:**
  No behavior changes. **Document and location:** Improvement Capture skill and
  guide. **Action:** NONE except preserving the current exact remote preview
  language in the edited neighborhood. **Proof:** focused regression assertion.

## Risks / Trade-offs

- **[Risk] Approval becomes ambiguous without complete content** → Require the
  settled conversational recommendation plus exact owner/path/files/effects
  disclosure, and limit the write to that disclosed packet.
- **[Risk] The authored packet diverges materially from discussion** → Require
  the post-write report and treat materially new content or files as outside
  the approved effects.
- **[Risk] Local and remote gates are accidentally conflated** → Preserve and
  test the separate exact GitHub preview and authorization language.
- **[Risk] Related guidance retains contradictory preview terminology** →
  search direct consumers and test the changed wording across the distributed
  surfaces.

## Migration Plan

Update the skill, direct guidance consumers, and tests in one delivery. Existing
improvement packets require no migration. If validation or review fails, revert
the bounded delivery before acceptance; no data transformation or external
recovery is required.
