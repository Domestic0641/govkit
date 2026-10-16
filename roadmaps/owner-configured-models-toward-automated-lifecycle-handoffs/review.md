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

Result recorded at `4e5a6e85`: strategy stable, with one owner decision for the out-of-scope link repairs. The independent review below withdraws that result.

## Independent review (owner-requested)

### Provenance

After the stable result, the owner asked for an independent review by GPT-6 Astra at medium thinking, and for the reviewer to read this session's transcript as a reference to the owner's feedback, intent and the evolution of the discussion. The review helper starts only Plan Review and Change Review reviewers, so the presiding session launched one fresh read-only session with the owner's approval of that request:

- `paseo run --provider pi-reviewer --model openai-codex/gpt-6-astra --thinking medium`, Paseo agent `85106f37-31fa-4621-b002-66a70ebddf57`; observed model `openai-codex/gpt-6-astra`, thinking `medium`. Archived after collection.
- Prompt: the standard's Stage 1 section, the review identity at `4e5a6e85`, no owner feedback, and the transcript snapshot (`~/.cache/osgk-roadmap-review/owner-session-2026-10-16.jsonl`, SHA-256 prefix `8dd29357607a38f2`) as reference only, not authority.
- Paseo recorded the canonical checkout as the session's working directory; the reviewer read the roadmap worktree by absolute path and identified `4e5a6e85` from the branch ref. It had no git diff and no state-changing commands. The worktree stayed clean.

This is owner-operated external Stage 1 work supplied through human entry. It is not an internally isolated OSGK reviewer run. Stage 2 stays in the presiding session.

### Findings and Stage 2 disposition

1. **Hybrid fallback against completion (accepted; protected-meaning correction).** Item 2 allows the hybrid fallback, which keeps Paseo creating sessions, but item 2's outcome and proof and the roadmap's completion criterion require Pi-created sessions. Proposed: state that a hybrid result delivers origin records and parent links while Paseo still creates sessions, that Paseo-as-display is then not yet realized, and that item 2 returns to Roadmap Develop for an owner decision before 2b or later items build on it.
2. **Graph views have no owner (accepted; protected-meaning correction).** The `cli-agent-actions` session reader reports per-session metrics; it doesn't provide the packet's graph queries, lineage and review-loop views. Proposed: item 2 and `disposition.md` say the reader is reused for per-session metrics, and the graph views move to Later direction with ownership undecided.
3. **`cli-agent-actions` boundary misstated (accepted; factual correction).** The post-review-routing exclusion belongs only to that roadmap's item 4 candidate, and bounded effects are in its follow-on pool. Its roadmap-wide boundary is "no model router or orchestration framework". Proposed: item 4 says transitions reuse the delivered runtime, and 4a qualifies any runtime extensions, effect contracts and recovery proof it needs. Transitions use plan-named agents rather than a model router.
4. **Archiving can retire a session with work left (accepted; protected-meaning correction).** A presiding session that launched an isolated reviewer still owes Stage 2. Proposed: "no remaining work" also requires no outstanding lifecycle responsibility, including an expected return. A launched reviewer is archived when its result is collected, and the presiding session stays open.
5. **Review mode basis (accepted).** For automatic entry, effectively new coverage and Focused rigor, the review standard selects isolated Stage 1, which for a roadmap means a manual or External Advisory packet. The in-session review chose context-integrated Stage 1 without a recorded exception. That record stays as history; its stable result is withdrawn. This independent review now supplies the independent analysis.

Earlier open decision, unchanged: the four link effects outside the authoring paths.

Result: not stable. Corrections 1–4 and the link repairs wait for owner confirmation; nothing has been applied to `roadmap.md` or `disposition.md`. Publication and remote branch deletion are not authorized.

## Reconciliation with published `main` (resumed Stage 2)

### Provenance

The original presiding session was archived before it finished Stage 2. On 2026-10-16 the owner asked a fresh session to resume Stage 2 from this record, then asked for a reconciliation plan that loses no detail of the revision, and approved it. Published `main` had moved from the branch base `19242653` to `7b83bbb5`. The 20 commits in between complete and archive `govern-improvement-lifecycle-and-deduplication`.

### Merge

`main@7b83bbb5` was merged into this branch (merge commit, no rebase). Commits `c493d704`, `4e5a6e85` and `8c71c579` keep their hashes. No file changed on both sides. After the merge, every file in this collection and in `improvements/archive/2026-10-16-session-provenance-graph/` is byte-identical to `8c71c579`, and the active `improvements/features/session-provenance-graph/` source remains absent. On `main` that packet was unchanged, so this branch's intact move still applies.

### Rule changes and their effect

- **Improvement packets.** Roadmap Develop step 4 and the roadmaps standard now require a full scan: the title and summary of every active packet, plus active roadmap items and changes, recorded with a judgment in this file. The revision recorded only `session-provenance-graph`. The scan below closes that gap.
- **Packet disposition wording.** "Adoption" is now a full-use planning disposition carried in the roadmap checkpoint. The existing move already enumerates the source, intact destination, disposition and roadmap link, so it satisfies the new rule unchanged.
- **Other drift.** `direct-integration-and-clean-branches` marks its item 3 Done, and the roadmap-development spec was updated to match. Neither changes this roadmap's strategy or invalidates a review claim.

### Full scan (`main@7b83bbb5`)

Active packets:

- `features/session-provenance-graph`: fully used by item 2, archived in this revision (unchanged).
- `features/windows-paseo-workspaces-and-session-handoffs`: related but separate. The owner deferred Windows support; the roadmap already links it under Not included. No change.
- `features/add-bounded-cheap-classifier`: related but separate. It proposes an optional typed decision layer for tool-call risk and repository triage, not owner-configured lifecycle roles, review independence or handoffs. It could later use item 3's profiles, but neither depends on the other. No change.
- `features/optimize-harness-context-compaction`: related but separate. It concerns context size within a session; item 2c concerns archiving sessions with no remaining work. No change.
- `bugs/harden-release-command`, `bugs/preserve-working-state-after-refused-confirmation`, `bugs/resume-completion-after-unrehearsed-archive`, `bugs/untrusted-worktree-correlation-diagnostics`, `features/cross-platform-line-endings`, `features/documentation-family-authoring-in-planning`: unrelated to this objective.

Active roadmaps: `cli-agent-actions` is covered by findings 2 and 3; `direct-integration-and-clean-branches` is unrelated beyond the drift noted above.

Active changes: none are published under `openspec/changes/`. Unpublished change branches: `update-default-model-roles` is paused for this roadmap and may overlap item 3 (3b–3d); its route stays an owner decision after this review. *(Superseded below: the change was completed standalone on `main@4bf8cfcc`.)* `harden-release-command`, `isolate-direct-side-work`, `preserve-confirmation-state-and-trust-diagnostics` and `resume-completion-after-unrehearsed-archive` are unrelated.

### Result

The reconciliation adds no finding and changes no strategy. The independent-review result stands: not stable. Corrections 1–4 and the link repairs still wait for owner confirmation.

## Correction Authoring (owner-confirmed)

The owner approved corrections 1–4 and the recommended link repairs ("approve all", 2026-10-16). Applied:

1. **Hybrid fallback.** Item 2 Boundaries: under the fallback Paseo still creates sessions, which get origin records and parent links; Paseo as display only is not yet realized; item 2 returns to Roadmap Develop for an owner decision before 2b or any later item builds on it.
2. **Graph views.** Item 2's adopted-proposal line and `disposition.md`: per-session metrics reuse the `cli-agent-actions` session reader; graph queries, lineage views and review-loop views move to a new Later direction entry, with ownership undecided.
3. **`cli-agent-actions` boundary.** Item 4 relationship: transitions reuse the delivered runtime; that roadmap's boundary is no model router or orchestration framework; the post-review-routing exclusion applies only to its item 4 candidate and bounded effects sit in its follow-on pool. 4a now qualifies runtime extensions, effect contracts and recovery proof.
4. **Archiving.** Item 2c: "no remaining work" also requires no owed lifecycle work such as an expected return; a session that launched an isolated reviewer stays open for Stage 2, and the reviewer is archived once its result is collected.
5. **Links.** The moved review's two relative links now resolve from `review-history/`. The preserve-accepted-findings disposition's destination now points to item 3; its body text is left as the historical adoption record. The archived session-provenance-graph `improvement.md` is unchanged; its sibling link records where the packet lived.

Unchanged: objective, principles, items 1 and 3, item 4 rollout order, sequence, simpler alternative, Not included, completion criterion. All links in the edited files resolve. Each correction states the accepted meaning only; no other strategy changed.

### Stage 2 — bounded recheck of the corrections

Coverage: bounded to the five applied corrections and their direct effects. Rigor: Focused. The independent Stage 1 of this revision already ran in isolation (finding 5); this recheck covers only Authoring's returned impact, so it runs in the presiding context as Stage 2 allows.

- **1. Hybrid fallback:** Boundaries, outcome, proof and the completion criterion now agree. The fallback no longer counts as realizing item 2 without an owner decision.
- **2. Graph views:** item 2, the Later direction entry and `disposition.md` say the same thing. No item claims the views.
- **3. Boundary:** checked against `cli-agent-actions/roadmap.md` at this commit. "No … model router or orchestration framework" is its architecture boundary; the post-review-routing exclusion sits under item 4 in "Retained conditional opportunities"; checkpoint and bounded effects are in "Follow-on candidates". The wording "item 4 candidate" was corrected to "retained conditional item 4" and "follow-on pool" to "follow-on candidates". Wording only.
- **4. Archiving:** item 2c and item 4's "archives the source session" agree; item 4 archives through item 2's rule.
- **5. Links:** all resolve.

No new defect. Result: **stable** at the commit that records this recheck. Publication to `main` and deletion of the remote roadmap branch are not authorized.

## Second reconciliation with published `main` (`4bf8cfcc`)

Before publication, `main` had moved to `4bf8cfcc`: `update-default-model-roles` was completed and archived as a standalone change, by the owner's choice recorded in its proposal. That settles its route; it is not part of item 3. No file changed on both sides. The merge left every file in this collection and in `improvements/` byte-identical.

The change made three roadmap statements stale. The owner approved these corrections ("yes", 2026-10-16):

1. **Item 1.** The outcome now lists all three delivered settings (`always-ask`, `ask-on-escalation`, `always-external`) instead of "starting at `always-ask`", and its detail links the standalone change and states what it changed.
2. **`ask-on-escalation`.** The principle and 3d now say item 1 already delivered it for role defaults and it is the Kit default; 3d extends it to plan-named agents and runtime escalation, and delivers `never-ask`.
3. **`plan-reviewer`.** The principles and 3c recognise the existing role for isolated plan review; 3c decides how it fits with the planner levels.

The scan record above is annotated, not rewritten.

### Stage 2 — bounded recheck

Coverage: bounded to these three corrections. Rigor: Focused, presiding context. Checked against `main@4bf8cfcc`: `model-roles.yaml` has `launch-approval: ask-on-escalation` and a `plan-reviewer` role for `stage-1-plan-review`; `profiles.mjs` accepts `always-ask`, `ask-on-escalation` and `always-external`. Item 1, the principles, 3c, 3d, the sequence and the completion criterion agree. `never-ask` still arrives only after 3d. All links resolve. No new defect.

Result: **stable** at the commit that records this recheck. Publication and remote branch deletion are not yet authorized.
