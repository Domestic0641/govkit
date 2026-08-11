## Context

The current Improvement Capture skill and human guide require a complete
pre-write preview of `improvement.md` and optional supporting files. Related
summaries and the roadmap standard repeat the exact-preview expectation, and a
focused source test protects it. The accepted `improvement-reporting`
specification requires exact owner/path/files/effects disclosure but does not
need complete file content to preserve the local authorization boundary.

The planning standard already owns the stronger confirmation required before
protected planning meaning is written. Its owner-facing interaction is the
right model, but its roadmap, dependency, evidence, acceptance, and lifecycle
fields do not apply to an advisory improvement packet.

The GitHub draft-PR route has materially different external effects and keeps
its exact content, branch, commit, push, and PR preview. See `proposal.md` for
the approved outcome and `specs/improvement-reporting/spec.md` for observable
behavior.

## Goals / Non-Goals

**Goals:**

- Make conversational proposal development the normal pre-approval surface.
- Give durable-content confirmation one shared owner while retaining
  specialized protected-planning and improvement-capture fields.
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

### Extract one shared conversational pre-write confirmation rule

The planning standard will own a base rule for confirming intended durable
content before a governed write. The base rule requires ordinary-language
presentation of the intended result, evidence/assumption/recommendation
distinctions, boundaries, exact owner/path/files/effects, explicit
confirmation, confirmation provenance, and post-write reporting.

The existing protected-planning rule will consume that base and retain its
current additional requirements: protected outcome and non-goals, roadmap
relationship, dependencies, risk, evidence and acceptance, exact planning
effects, authorized lifecycle sequence, and the no-implementation-authority
boundary.

Improvement Capture will consume the base and add advisory status, privacy,
create-versus-enhance classification, and no-promotion boundaries. It will not
claim protected meaning or planning authority.

Rejected alternatives:

- Point Improvement Capture directly to the unchanged protected-planning rule:
  incorrectly imports roadmap and lifecycle semantics into advisory intake.
- Copy the interaction into Improvement Capture: leaves two independently
  maintained confirmation procedures.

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
- `.openspec-kit/standards/planning-and-exploration.md`;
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
  a safe representative capture flow, and a fresh-reader observation of one
  compatible capture request and one incompatible request lacking approval.
- **Scope element:** Shared confirmation before durable governed writes.
  **Audience and lasting need:** Agents need one owner for the common
  conversational confirmation sequence and explicit specialized fields for
  protected planning and advisory capture. **Document and location:**
  `.openspec-kit/standards/planning-and-exploration.md`. **Action:** UPDATE.
  **References to update:** Improvement Capture and existing protected-planning
  consumers. **Proof:** focused ownership and boundary assertions plus the
  representative capture flow.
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
- **[Risk] The shared rule weakens protected-planning confirmation** → Keep
  protected planning as an explicit specialization and assert every existing
  required field and no-implementation-authority boundary.

## Migration Plan

Update the skill, direct guidance consumers, and tests in one delivery. Existing
improvement packets require no migration. If validation or review fails, revert
the bounded delivery before acceptance; no data transformation or external
recovery is required.
