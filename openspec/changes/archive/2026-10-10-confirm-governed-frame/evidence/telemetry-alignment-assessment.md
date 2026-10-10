# Active telemetry alignment: planning input for external advice

## Inspection and status

The first handoff at `9c7a7cd9` referenced the older session-provenance opportunity
and had not assessed the active telemetry change. This addendum corrects that gap.
The owner explicitly directed incorporation and an updated external assignment.

- Action-framework proposal baseline: `9c7a7cd9cfe74992b3a1f3452c77c2c630ba7bfb`.
- Active telemetry plan inspected: `95b2b28d7a8c3d74dc217d53084e0eea8c21c3cd`.
- Telemetry branch: `change/collect-agent-session-telemetry`.
- Remote telemetry ref observed: `31ac29856ecbe38e5a858be62a363157f476d496`.
- Two local successor commits qualify the latest integration/provenance correction
  and record stable Plan Review. The telemetry worktree was clean.
- Scope: focused inspection of proposal, design Decisions 1/1a/2/3/4/5,
  agent-session-telemetry delta, tasks and latest review result, plus the complete
  nine-file planning source inventory. No runtime, product, host or integration
  test was run. Telemetry remains a separately authorized planning result.

The [exact snapshot](telemetry-plan-95b2b28d/README.md) makes the latest plan
inspectable from this assignment without changing or publishing the telemetry
branch. Its copies preserve source bytes; [the manifest](telemetry-plan-95b2b28d/manifest.json)
identifies each original file and hash. Do not use the older published tip as if
it included these later corrections.

## Plan contracts that matter

Telemetry is a standalone, optional project-opt-in outcome: Phoenix preferred,
MLflow fallback, both Pi and Codex required, and all six product qualification
gates retained. Native public sources supply messages, calls/results, source
identity/cutoffs and observed Git creation. The selected product owns ingestion,
storage and UI; OSGK supplies only qualified gaps in policy, filtering,
associations, source retention and evidence export. No mandatory telemetry
service, first-party backend, continuous semantic reconstruction, parser fork,
permanent collector fork or generic adapter platform is implicitly authorized.

The latest plan explicitly separates raw factual Git provenance from later
Governance interpretation. Every successful observed policy-permitted commit
gets its actual SHA, session/source identity and source boundary even if its
Governance status is unknown. Later authoritative records enrich meaning on
demand, with provenance and bounded intervals; they do not rewrite creation facts.
Creation and contribution are distinct and can be many-to-many. Failed attempts
are not created commits, and superseded/intermediate observations remain available
within the finite retained period. Current HEAD, branch and timestamps do not
establish creation or authority.

Collection checks project/current policy before reading, copying and sending.
Credential filtering precedes telemetry copies and transport. Capture off,
revocation, finite retention, deletion, late retry and restored expired content
have explicit behavior. Collection failure is visible and bounded while agent
work can continue. These are intended contracts, not runtime qualification results.

## Alignment findings and required proposal treatment

| Topic | Alignment / tension | Required planning treatment |
| --- | --- | --- |
| Simple invocation log | Supplies precise structured action metadata and immediate results. Native telemetry records a wider scope of activity. | Complement native calls/messages rather than replacing them. Absence of another framework call is not proof of task completion. |
| Operational state vs optional telemetry | Governance may depend on local accepted state; opted-out/unavailable telemetry must not affect that authority. | Separate state/log persistence needed for correct operation from optional capture/export. External service availability never gates frame retrieval. Failure of authoritative state persistence still blocks affected state-dependent work. |
| Shared identifiers | Framework invocation IDs, native sessions/call IDs and original source boundaries can support an exact join. Backend trace IDs and timestamps cannot supply that meaning. | Preserve stable identities with provenance and unavailable reasons; define any public seam, avoid fabricated parents/cutoffs or replacement collector responsibility. |
| Input/output retention | The owner wants faithful immediate records. Telemetry creates credential-filtered derivatives under policy, not unmodified raw archives. | Specify operational log's data/permission/retention boundary separately; filter before telemetry copies/sends. Disclose redaction/omission. Do not enable collection by enabling actions. |
| State lookup | Latest applicable accepted Governance outcome can be useful operationally. Telemetry labels are descriptive observations. | Read validated operational records, not dashboards or inferred prose. Reset/non-governed/unknown outcomes cannot revive old authority. A telemetry copy is not a second state authority. |
| Commit receipts | A receipt can provide inspectable authority/scope/workflow meaning; telemetry must already record observed factual creation even when no receipt exists. | Join receipts as authoritative semantic evidence on demand. A receipt or invocation alone does not prove creation, consent or acceptance. Preserve original knowledge and source intervals. |
| Multi-run attribution | Both plans need several sessions contributing to one checkpoint or one session creating several checkpoints. | Attribute producing work/scopes and source boundaries, not merely the final frame or one guessed owner session; preserve supersession links. |
| Storage and upkeep | Telemetry has one private retained source/manifest store also serving retry/export, one selected app and bounded custom ownership. | Avoid a second telemetry queue/backend/provenance service. An operational invocation store is not automatically a reason to duplicate all retained native content or introduce a generic event platform. |
| Sequencing | Telemetry explicitly does not depend on the unaccepted confirm-governed-frame implementation and retains standalone qualification. | No reciprocal dependency. Identify an optional integration seam/versioned consumer contract; neither change's review or delivery is passed by the other. |
| Receipt publication and sharing | Full native/session content stays outside Git; explicit evidence export is separately sanitized. A small committed receipt has a different purpose. | Define receipt-safe content and bounded locators, without private paths/tokens. No automatic log dump, historical upload or publishing authority from a framework call. |

## Additional external-advisor assignment

Read the complete copied telemetry plan before recommending the action-framework
sequence. Incorporate its latest native-source, raw-Git-versus-meaning,
interval/identity, optionality, pre-copy privacy, retention and bounded collector
ownership contracts. Treat the older improvement packet as historical related
context, not the current telemetry plan.

Return a cross-change dependency and responsibility table. For each proposed
integration say which change owns it, whether the plan already permits it,
exact affected requirements/tasks/docs/implementation seams, preserved evidence,
necessary proof and any owner decision. Explicitly answer:

1. Can registered action calls/results already be observed through the planned
   native tool sources, with a small structured identity seam, or is new capture
   code needed? Distinguish source inspection from actual qualified behavior.
2. What minimal operational record is necessary for state lookup, and what can
   be reused in telemetry without a second source of authority or content queue?
3. How should the receipt enrich exact factual commit/source associations while
   preserving original unknown meaning and multi-session contribution intervals?
4. Can each change still deliver independently? Name one-way optional integration
   prerequisites, not a reciprocal acceptance dependency.
5. Do any recommendations expand telemetry collector ownership or contradict
   existing source/qualification/privacy/retention limits? Route those as explicit
   choices instead of assuming an adapter platform or automatic plan expansion.

Recommend concrete sequencing of the per-action YAML split, invocation/effect
separation, simple input/output logging, valid latest-outcome lookup, receipt
policy and telemetry integration. No telemetry plan mutation, implementation,
installation, collection, upload, historical export, product qualification,
formal acceptance or archive is authorized by this assignment.

## Local receiving requirements

Verify both source tips and successors before disposition. The snapshot is exact
planning evidence, not proof that the latest telemetry commit is reachable on its
original remote ref. Preserve the two canonical lineages. No merge, branch move,
worktree adoption or composition test was performed. Stage 2 owns selected plan
corrections; the originating telemetry owner must disposition any change to its
contracts. Current action-framework implementation and remaining proof tasks
are unchanged. The uncommitted prepared owner journey remains excluded.
