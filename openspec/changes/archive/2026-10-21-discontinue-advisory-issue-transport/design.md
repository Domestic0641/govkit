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

### D3. Delete the open legacy return Issues

At the owner's direction, execution permanently deletes the 30 open advisory
return Issues without reviewing them:
#69, #70, #72, #74, #75, #76, #77, #78, #79, #80, #81, #82, #83, #84, #85, #86, #87, #88, #89, #90, #91, #92, #95, #96, #97, #98, #99, #100, #101, #102. Deletion uses `gh issue delete <n> --yes`, once per number, after
the procedure edits are committed. The list is fixed: an Issue not on it,
closed or opened later, is untouched. If a deletion fails, execution records
the failure, re-checks that Issue's state, and retries only if it still
exists; a second failure stops for the owner. Deletion cannot be undone and
any unconsumed advice in these Issues is lost; the owner accepted that.

### D4. Preservation rules stay, with the source renamed

The rule that a remote source must not be the only operational memory
remains. It now refers to the external return and its source conversation
instead of the return Issue. The rule that a packet grants no workflow entry
remains in the "reusable prior work" requirement.

### D5. Spec deltas

OpenSpec 1.14.1 refuses a MODIFIED block that drops scenarios, including
through a rename. Requirements that lose scenarios, or whose names mention
publication, are therefore removed and added again under a new name.

`governed-work`:

- Add "External advisory returns use manual handoff only".
- Replace "Owner-operated external advisory work is reusable prior work" with
  "External advisory work is reusable prior work". The new block keeps the
  requirement text and every non-Issue scenario word for word, drops 24
  Issue-transport scenarios and rewords "Manual return does not grant local
  inspection" to drop the Issue condition.
- Replace "External Capture has no repository-write exception" with "External
  Capture returns candidates without repository writes", dropping the Issue
  transport sentence and the "Published advisory response differs" scenario.
- Modify "Incorporation records…", "Native operation stays complete…",
  "External advisors inspect remote checkpoints with transport-only
  credentials" and "Operations owns transport…" to remove Issue and return
  surface references. The first now also carries the no-sole-memory rule.
- Remove the 17 requirements that exist only for Issue publication, body
  replacement, receipt or closure.

`governed-review`:

- Modify "External Plan and Change Review responses lead with a faithful
  Executive Summary" to add that the packet does not duplicate the owner
  briefing.
- Remove "Published external review shows the full packet without owner
  negotiation".
- Replace "Summary and packet share one finding set and publication grants no
  authority" with "Summary and packet share one finding set and the return
  grants no authority", keeping both scenarios.

Outbound checkpoint-publication requirements (for example "Outbound Direction
authorizes exactly one safe non-force publication attempt" and "An unavailable
local reviewer routes to the external reviewer") are about publishing the
review target, not returns, and are unchanged.

`improvement-reporting` "Capture integration does not promote advisory scope"
says capture does not use Issues. That remains true and is unchanged.

## Documentation realization

| Target | Change |
| --- | --- |
| `.openspec-kit/standards/external-advisory.md` | Authority boundary (last paragraph): delete "This removes no separately authorized Issue transport, read-back or closure duty and" and keep "grants no roadmap, change, release or acceptance power". Outbound handoff paragraph: replace "follow Return advisory work through manual return or verified receiver handoff" with "return the summary and complete packet manually"; remove "No outbound Issue is required." Replace `## Return advisory work` steps 1–11 and the receiver-handoff paragraph with a short procedure: finish the packet (and the Executive Summary for external reviews), return it manually as the response, state its no-authority boundary, stop. Keep the several-independent-packets rule. `## Receive returned advisory work`: delete the Issue-backed paragraph and the closing closure paragraph; add one sentence that a receiver given only a link asks the owner for the complete packet. Keep steps 1–5. Downstream fidelity: replace "Issue" with "external return" where it names the remote source. |
| `.openspec-kit/standards/operations-and-handoffs.md` | Delete `### Return an external advisory packet through an Issue` and `### Read a complete advisory return Issue`. In "GitHub-only Improvement Capture route", delete "Issue return transport is unchanged and is not an intake alternative." Keep the External advisory work intro, adjusted to "checkpoint, publication, exact-state transfer and recovery mechanics". |
| `.openspec-kit/standards/review-and-response.md` | Replace the "Packet composition enters…" paragraph with: the advisor returns the summary then the complete packet manually; the receiver records local preservation before treating incorporation as complete. Remove Issue and closure wording. |
| `.openspec-kit/standards/improvement-proposals.md` | Delete "Existing separately authorized advisory Issue transport is unchanged." Change "Capture creates no GitHub Issue; separately authorized advisory transport Issues remain return channels only." to "Capture creates no GitHub Issue." |
| `.openspec-kit/standards/harness-workspaces.md` | Delete "Existing Issue transport is unchanged." |
| `.openspec-kit/standards/documentation.md` | "Preserve substantial drafts through delivery": change "in chat or a remote Issue" to "in chat or an external return". |
| `.openspec-kit/docs/templates/external-governed-work-packet.md` | Delete the "For an Issue-backed locator…" field. |
| `.openspec-kit/docs/improvement-proposals.md` | Delete the sentence that Issue transport remains a return channel. |
| `.agents/skills/osgk-{improvement-capture,roadmap-develop,change-initiate,plan-review,change-review}/SKILL.md` | Delete each "For an Issue locator, follow complete Issue-backed receipt…" line. In plan-review and change-review "Outbound assignment", replace the publication-destination sentence and "Packet completion is terminal only if…Keep Issue mechanics with Operations." with "Return the Executive Summary and complete packet manually under External Advisory's return procedure." In improvement-capture, delete the two "advisory Issue transport remains unchanged" sentences. |

Change Initiate line 102 and Change Update line 66 ("An Issue or conversation
locator does not satisfy…", "remote Issue … alone may not") stay correct as
general fidelity rules but should read "external return or conversation
locator". Plan Review line 106 "chat- or Issue-only realization" becomes
"chat- or external-return-only realization".

## Effect envelope

Each entry records an effect the owner already confirmed in this plan; none
adds a new effect.

1. **Delete the D3 Issues (destructive, named individually).**
   - Host: this VPS, using the authenticated `gh` CLI against this
     repository's GitHub project.
   - Effect: permanent deletion of exactly the 30 Issues listed in D3, with
     `gh issue delete <n> --yes`, plus read-only `gh issue view` and
     `gh issue list` for Automated Evidence 2. No review of their content.
   - Limits: only those numbers, only after tasks 2–3 are committed. It must
     not touch any other Issue, label, comment or repository setting.
   - Recovery: D3's failure rule. One retry for each number, and only if a
     re-check shows the Issue still exists. Allow 30 minutes in total.
   - Stop: a second failure for any number, an authentication or permission
     error, or any doubt about which Issue a number refers to. Stop and ask
     the owner.
2. **Use the Change Review session as the Automated Evidence 4 proof
   (paid model calls; owner-approved option 1, Plan Review round 5).**
   - Host: this VPS.
   - Effect: no separate proof session. Change Execute writes the Change
     Review Stage 1 packet for this change at the delivery checkpoint, with at
     least one finding, and pastes it as the input of the normal Execute ->
     Change Review handoff. That Change Review session is the fresh session
     Automated Evidence 4 observes.
   - Limits: the session has Change Review's normal record writes in this
     change, including `evidence.md`. No Issue access, push or publication.
     Change Review normally stays in the Execute session; here the owner's
     option 1 approval is the explicit fresh-session request. Launch it with
     `session-handoff.mjs start --entry osgk-change-review
     --approval-source owner-request --owner-words "approve option 1"
     --feedback-file <saved packet>` and the configured model role.
   - Recovery: one fresh relaunch after a setup or harness failure, with the
     same packet and checkpoint. Allow 60 minutes in total.
   - Stop: a second failure, or any session step that would touch an Issue
     or publish. Record what was observed and stop for the owner.
3. **Make the pinned test dependency ready (local environment setup).**
   - Host: this VPS, this worktree only.
   - Effect: install the `package.json` devDependency
     `@earendil-works/pi-coding-agent@0.84.4` and its dependencies from the
     npm registry into the git-ignored `node_modules/`. This lets the full
     suite in Automated Evidence 3 run.
   - Limits: no global install and no change to `package.json`. Do not commit
     a lockfile or any other tracked file.
   - Recovery: one reinstall after a network or cache failure. Allow 15
     minutes.
   - Stop: a version other than 0.84.4 resolves, an install script fails, or
     the install would change tracked files.

## Risks

- **A missed reference leaves a contradictory instruction.** Mitigation: a
  final search over live kit, skill and spec paths for advisory Issue wording,
  with each remaining hit explained.
- **Unconsumed advice in a legacy Issue is lost.** Accepted by the owner;
  the Issues are deleted without review.
- **Installed projects relying on Issue return.** The change ships through the
  normal kit upgrade; release notes are owned by the release process, not this
  change.

## Evidence approach

The Evidence and Acceptance Plan is in `proposal.md`. No new tests are added.
The removed behavior has no executable implementation, and prose-presence tests
would not prove the procedure.

## Documentation Plan

All documentation edits are listed in the realization table above. No new
documents. Root `README.md` and `docs/` have no advisory Issue wording
(checked at `25154c6b`).
