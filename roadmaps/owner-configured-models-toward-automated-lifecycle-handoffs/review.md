# Owner-configured models roadmap: context, provenance and transitions revision

Previous review: [item 1 completion reconciliation](review-history/2026-10-16-item-1-completion-reconciliation-review.md), preserved from `review.md` after its stable result, published at `19242653b00ca08b489a3f0915a317245b1c5a9c`. Its text is unchanged by the move.

## Authority and authoring scope

In a Roadmap Develop session on 2026-10-16, the owner reviewed the planning session of item 1 and the related improvement proposals, and gave direction across several messages. The owner then confirmed the protected-meaning preview ("I approve."). The confirmed meaning:

- **Principles:** context comes from the repository, with session context shared only for material not yet written down, and approved protected meaning → Change Initiate as today's only reference to a source session. Agent profiles are planner, deep planner, architect and worker, with a supervisor and an orchestrator later. Plans name their planning and review agents, with no separate complexity mode. `always-ask`, `ask-on-escalation` and `never-ask` cover session routing, launching and escalation only; every authority requirement stays with the owner.
- **Items:** 1 unchanged and Done. 2 is session provenance, split into 2a feasibility proof, 2b Pi-native creation and 2c Paseo display with automatic archiving of handed-on sessions; it adopts `session-provenance-graph` whole. 3 is agent profiles, review independence and escalation, split into 3a–3d, each its own change. 4 is one shared transition action with route definitions rolled out 4a–4f, keeping one approval per decision point.
- **Order:** 1 → 2a → 2b → 2c → 4a → 3c → 3d → 4b … 4f; 3a and 3b whenever there is capacity. The simpler alternative (escalation before provenance) was shown and rejected because it would be reworked when session creation moves to Pi.
- **Later direction:** orchestrator, structured protected-meaning action, explorer role, supervisor with a cheaper worker, display-only boards.
- **Unchanged:** objective and audience, item 1, independent review, no worker choosing its own model, no general scheduler, Windows deferred, `cli-agent-actions` separate and not edited.

Authorized sequence: workspace qualification, authoring, checkpoint, automatic Review. Publication to `main` and deletion of the merged remote branch `origin/roadmap/owner-configured-models-toward-automated-lifecycle-handoffs` are not authorized. No change initiation, implementation or Windows action is authorized.

Base: the isolated roadmap branch was fast-forwarded to published `main@19242653b00ca08b489a3f0915a317245b1c5a9c` before authoring.

Frozen authoring paths:

- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`
- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/review.md`
- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/review-history/2026-10-16-item-1-completion-reconciliation-review.md` (moved unchanged)
- `improvements/archive/2026-10-16-session-provenance-graph/improvement.md` and `evidence.md` (moved intact from `improvements/features/session-provenance-graph/`)
- `improvements/archive/2026-10-16-session-provenance-graph/disposition.md` (new)
- removal of the empty `improvements/features/session-provenance-graph/`

## Authoring result

`roadmap.md` now carries the revised source direction, a Principles section, the four items with their parts, the new order and simpler alternative, Later direction, and an updated Not included and completion section. Item 1's text is unchanged except its note that `never-ask` was deferred now points to item 3. The packet bytes match before and after the move (SHA-256 `ec1800df…` for `improvement.md`, `75611f78…` for `evidence.md`), the slug has no collision in `improvements/bugs/`, and the active source no longer exists.

Writing pass: the new and revised `roadmap.md` sections, this record and the new `disposition.md` were rewritten in the authoring conversation for the owner and the agents that plan each item. Two Source direction and Principles sentences were simplified ("deliberately decides", "Each profile's model is a setting"). The owner's quoted wording, `launch-approval` values, item identifiers and links were kept exactly because they are required tokens. The remaining text was compared and kept because no clearer faithful wording was found. No strategy changed.

Known link effects outside the authoring paths, carried to Review:

- the moved review's two relative links (`review-history/2026-10-16-one-approval-revision-review.md` and `../../openspec/changes/archive/2026-10-16-configurable-recoverable-session-handoffs/`) no longer resolve from `review-history/`;
- the intact `improvement.md` links its sibling `../windows-paseo-workspaces-and-session-handoffs/improvement.md`, which doesn't resolve from the archive;
- the archived [preserve-accepted-findings disposition](../../improvements/archive/2026-10-16-preserve-accepted-findings-across-review-returns/disposition.md) points to the former item 2 heading anchor, which no longer exists.

## Review

### Preflight

Entry is automatic from Authoring checkpoint `c493d704`. Coverage is effectively new: the item structure, order and principles were rebuilt, while item 1, the objective and the audience are unchanged. Rigor is Focused: the strategy was developed with the owner in this session, it starts no change, and every item still passes its own Plan Review. Stage 1 stays context-integrated; isolated review was considered and not selected, because the main risks are internal consistency and links, which direct inspection covers. The owner can still ask for a fresh-session review.

### Stage 1 — inspect and challenge

- **Objective and audience:** unchanged. Each item has an outcome, dependencies, boundaries, real-use proof and a next usable state.
- **Confirmed meaning:** principles, profiles, `launch-approval` settings, the authority boundary, items 2–4 with their parts, order, simpler alternative, Later direction and Not included match the confirmed preview.
- **Sequence:** the order matches the dependencies, except one inconsistency. The sequence allowed 3a "whenever there is capacity", while item 3 says 3d needs 3a.
- **Boundaries:** no setting covers authority; independent review stays independent; no worker chooses its own model; `cli-agent-actions` is linked, not edited; its post-review-routing and effect exclusions are disclosed as 4a planning work.
- **Adoption:** the packet moved intact (matching hashes), the disposition names date, authority, result and destination, the roadmap links the archived packet, and the active source is gone.
- **History:** the moved review is byte-identical to published `review.md` at `19242653` (SHA-256 `7e77b677…`).
- **Links:** all links written in this revision resolve. The four link effects listed under Authoring result remain, in files outside the authoring paths.

### Stage 2 — assess, decide, and route

1. **3a before 3d (corrected).** Routed to Authoring as a wording correction inside `roadmap.md`. The sequence now says 3a must be accepted before 3d. This states the existing dependency and changes no strategy. Bounded recheck: the dependency, order and "Why third" text now agree.
2. **Links outside the authoring paths (owner decision).** Repairing them would edit the moved review, the intact packet or another archived disposition, which this approval doesn't cover. Recommended: repair the moved review's two relative links, as the owner approved for the previous move, and update the preserve-accepted-findings disposition to point to item 3. Leave the archived `improvement.md` intact; its sibling link records where the packet lived. None of these affects strategy.

Result: strategy stable. One owner decision remains for the out-of-scope link repairs. Publication and remote branch deletion are not authorized.
