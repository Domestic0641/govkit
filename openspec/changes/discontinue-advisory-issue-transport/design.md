# Design

## Context

External Advisory has two directions. Outbound, the governed agent publishes
the checkpoint and gives the advisor a handoff. Inbound, the advisor returns an
External Governed Work Packet. The inbound route currently offers Issue
publication with an owner preview, a direct publication question, Operations
binding and read-back, a receiver handoff, a complete body-and-comments read
and conditional closure. Manual return exists only as a fallback.

Roadmap item 4 removes the Issue route. Item 1 already removed advisory
pull-request intake.

## Goals

- Make manual handoff the only advisory return route in every eligible
  workflow.
- Keep packet content, applicability checks, host checks, disposition and
  repository-local preservation exactly as they are.
- Leave no instruction that still describes Issue publication, Issue reading
  or Issue closure for advisory work.

## Decisions

### D1. Manual return is complete when the material is returned

The advisor's return ends when it returns the complete packet, preceded for
external Plan Review and Change Review by the faithful Executive Summary. No
destination, publication question or receiver handoff follows. This replaces
"packet ready, not return complete" with a single terminal step.

*Alternative rejected:* keep Issue publication as an optional route. That
keeps the procedures, specs and owner questions the roadmap item removes.

### D2. Receivers consume only a pasted packet

A receiver consumes the complete packet supplied in the session. If it is
given only an Issue link, it asks the owner for the complete packet. It does not
read the Issue or its comments.

*Alternative rejected:* allow reading legacy Issues as an ordinary source. That
needs the same completeness and comment rules being removed and keeps a second
receipt path.

### D3. Legacy Issues stay as historical records

The 30 open return Issues are not closed, edited or migrated. Before the
receiving procedures are removed, execution checks that no active change,
active roadmap or active improvement packet relies on unconsumed advice in
them. The check reads the repository's own records: references to those Issue
numbers in active roadmaps and the active change set, and whether each such
reference already records a disposition. If any active dependency lacks one,
execution stops and returns to the owner; it does not consume the advice
itself.

### D4. Preservation rules stay, with the source renamed

The rule that a remote source must not be the only operational memory
remains. It now refers to the external return and its source conversation
instead of the return Issue. The rule that a packet grants no workflow entry
remains in the "reusable prior work" requirement.

### D5. Spec deltas

OpenSpec 1.14.1 refuses a MODIFIED block that drops scenarios, including
through a rename. Requirements that lose scenarios are therefore removed and
added again under a new name.

- Add "External advisory returns use manual handoff only" to `governed-work`.
- Replace "Owner-operated external advisory work is reusable prior work" with
  "External advisory work is reusable prior work". The new block keeps the
  requirement text and every non-Issue scenario word for word, drops 24
  Issue-transport scenarios and rewords "Manual return does not grant local
  inspection" to drop the Issue condition.
- Replace "External Capture has no repository-write exception" with "External
  Capture returns candidates without repository writes", dropping the Issue
  transport sentence and the "Published advisory response differs" scenario.
- Modify "Incorporation records…", "Native operation stays complete…" and
  "Operations owns transport…" to remove Issue references. The first now also
  carries the no-sole-memory rule.
- Remove the 16 requirements that exist only for Issue publication, receipt or
  closure.
- In `governed-review`, replace "Published external review shows the full
  packet without owner negotiation" with "External review returns show the
  summary and full packet". The name changes because nothing is published.

`improvement-reporting` "Capture integration does not promote advisory scope"
says capture does not use Issues. That remains true and is unchanged.

## Documentation realization

| Target | Change |
| --- | --- |
| `.openspec-kit/standards/external-advisory.md` | Intro and Authority boundary: drop "separately authorized Issue transport" wording. Outbound handoff paragraph: replace "follow Return advisory work through manual return or verified receiver handoff" with "return the summary and complete packet manually"; remove "No outbound Issue is required." Replace `## Return advisory work` steps 1–11 and the receiver-handoff paragraph with a short procedure: finish the packet (and the Executive Summary for external reviews), return it manually as the response, state its no-authority boundary, stop. Keep the several-independent-packets rule. `## Receive returned advisory work`: delete the Issue-backed paragraph and the closing closure paragraph; add one sentence that a receiver given only a link asks the owner for the complete packet. Keep steps 1–5. Downstream fidelity: replace "Issue" with "external return" where it names the remote source. |
| `.openspec-kit/standards/operations-and-handoffs.md` | Delete `### Return an external advisory packet through an Issue` and `### Read a complete advisory return Issue`. In "GitHub-only Improvement Capture route", delete "Issue return transport is unchanged and is not an intake alternative." Keep the External advisory work intro, adjusted to "checkpoint, publication, exact-state transfer and recovery mechanics". |
| `.openspec-kit/standards/review-and-response.md` | Replace the "Packet composition enters…" paragraph with: the advisor returns the summary then the complete packet manually; the receiver records local preservation before treating incorporation as complete. Remove Issue and closure wording. |
| `.openspec-kit/standards/improvement-proposals.md` | Delete "Existing separately authorized advisory Issue transport is unchanged." Change "Capture creates no GitHub Issue; separately authorized advisory transport Issues remain return channels only." to "Capture creates no GitHub Issue." |
| `.openspec-kit/standards/harness-workspaces.md` | Delete "Existing Issue transport is unchanged." |
| `.openspec-kit/docs/templates/external-governed-work-packet.md` | Delete the "For an Issue-backed locator…" field. |
| `.openspec-kit/docs/improvement-proposals.md` | Delete the sentence that Issue transport remains a return channel. |
| `.agents/skills/osgk-{improvement-capture,roadmap-develop,change-initiate,plan-review,change-review}/SKILL.md` | Delete each "For an Issue locator, follow complete Issue-backed receipt…" line. In plan-review and change-review "Outbound assignment", replace the publication-destination sentence and "Packet completion is terminal only if…Keep Issue mechanics with Operations." with "Return the Executive Summary and complete packet manually under External Advisory's return procedure." In improvement-capture, delete the two "advisory Issue transport remains unchanged" sentences. |

Change Initiate line 102 and Change Update line 66 ("An Issue or conversation
locator does not satisfy…", "remote Issue … alone may not") stay correct as
general fidelity rules but should read "external return or conversation
locator". Plan Review line 106 "chat- or Issue-only realization" becomes
"chat- or external-return-only realization".

## Risks

- **A missed reference leaves a contradictory instruction.** Mitigation: a
  final search over live kit, skill and spec paths for advisory Issue wording,
  with each remaining hit explained.
- **Unconsumed advice in a legacy Issue is lost.** Mitigation: D3 check
  before removal; the Issues themselves stay open and readable by people.
- **Installed projects relying on Issue return.** The change ships through the
  normal kit upgrade; release notes are owned by the release process, not this
  change.

## Evidence and Acceptance Plan

- **E1. Primary scenario walk-through.** Run a pasted-packet receipt in a
  fresh governed session at the delivery checkpoint, using an existing archived
  External Governed Work Packet as input, and record that the instructions
  reached contain no Issue step and lead to complete receipt. Record the
  session and result in `evidence.md`.
- **E2. Reference sweep.** `grep -rnE` for `Issue` across
  `.openspec-kit/standards`, `.openspec-kit/docs`, `.agents/skills/osgk-*` and
  `openspec/specs` after archive-equivalent application; each remaining hit is
  listed with a reason (generic "issue", capture-never-uses-Issues, history).
- **E3. Legacy dependency check.** The D3 result, with the Issue numbers and
  the records checked.
- **E4. Validation.** `openspec validate discontinue-advisory-issue-transport
  --strict`, `node --test tests/documentation-target-review.test.mjs` (anchor
  resolution, since two Operations anchors are removed), the full
  `node --test tests/` suite and `git diff --check`.

No new tests. The removed behavior has no executable implementation; prose
presence tests would not prove the procedure.

## Documentation Plan

All documentation edits are listed in the realization table above. No new
documents. Root `README.md` and `docs/` have no advisory Issue wording
(checked at `25154c6b`).
