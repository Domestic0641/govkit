# Execution plan input — Windows privacy

## Review Finding 1: Clarify whether PowerShell may qualify store ACLs

### Source and admission

Detection source: native Windows execution under the owner's approved 2-hour/1-GiB isolated envelope, resumed from published checkpoint `f4fb2c73bf8c1f9a161d1e0da305ae6206e9792a`. This is Execute-origin plan input admitted to Plan Review Stage 2, not a completed-delivery Change Review or an isolated Stage 1. Reviewed plan base remains `2a128c3a496da6f481c1c4f9f5d2e58f750f744c`. Plan artifacts and all 36 CLI-tracked tasks remain unchanged; delivery remains 4/36 complete. Fresh source legacy 1.8.0 preflight, strict validation and actual Git/Paseo placement passed before this record.

### Evidence and uncertainty

Design Decision 2 requires native user-private Windows storage. The trial helper `windows-store.mjs` uses a fixed Windows PowerShell command and .NET security APIs to read ownership/access rules. Explicit preparation initializes only a newly created store; an existing store with another allowed principal refuses without repair. Current-user, SYSTEM and Administrators access is permitted; no same-user or administrator tamper resistance is claimed. No policy bypass flag, machine policy change or OpenSpec CLI launch through PowerShell occurs.

The full modified `Exact global OpenSpec runtime prerequisite` in `specs/openspec-runtime-integration/spec.md` retains “It SHALL NOT use PowerShell” in its Windows launcher paragraph. This can mean either no PowerShell CLI transport or no PowerShell use anywhere in preflight. Since the resolver's privacy check is reached by shared-package preflight, the latter interpretation conflicts with this trial. The reviewed design supplies no explicit ACL exception or PowerShell host prerequisite. Native success does not settle that protected meaning. The helper and Windows descriptor edit remain uncommitted and unaccepted pending this decision; they are not shipping qualification.

### Stage 2 assessment and proposed correction

Initial disposition: **pending owner decision / plan correction**; the approval and correction return below supersede that pending authority, not the historical observations. The ambiguity blocks the affected Windows helper/preflight and dependent installer proofs now; it does not invalidate native package/Node/SDK observations recorded in evidence.md. No global tooling, live project/store, host extension, roadmap or accepted specification changes occurred.

Recommend an explicit narrow exception: Windows PowerShell may inspect store ACLs and, only during separately approved preparation, initialize the ACL of a newly created owned store. Use fixed scripts, environment-carried paths, no profiles and no execution-policy bypass. Missing/unusable PowerShell or unsafe ACLs must refuse. Existing store permissions must not be repaired implicitly. OpenSpec itself must still launch through Node argv or the retained restricted CMD adapter, never PowerShell.

Before: Windows privacy is required but the allowed host mechanism and the scope of the PowerShell prohibition are unresolved. After: this bounded ACL prerequisite and its refusal behavior are explicit, while CLI transport and machine-policy restrictions remain unchanged. A native ACL-only implementation without PowerShell is a credible alternative, but no equally small qualified read-only API is available in the current built-in Node implementation; introducing a native dependency or a generalized ACL parser solely to avoid clarification is not selected. The recommended fixed helper is retained only for the required Windows privacy safeguard, not as a general shell facility.

Proposed Change Update surfaces: design.md Decision 2 and host risks; the Windows paragraph of specs/openspec-runtime-integration/spec.md; task 5.2's host prerequisite/proof; runtime-guide-draft.md's setup/refusal section; planning-context.md's settled realization; proposal.md's applicable Windows evidence/limits only if needed for consistency. Preserve all existing MODIFIED scenario inventories, eight groups/36 tasks, Automated Evidence 1–6, Human Acceptance 1–2, Item 1 and later-item boundaries. No roadmap strategy/status change or new proof framework is proposed. Recheck modified requirement applicability, documentation/task coherence and strict validation after correction; recheck missing/unusable PowerShell, private ACL qualification and otherwise unchanged native transport during subsequent execution.

Requested route: owner confirms this exact protected correction → Change Update → Plan Review. Execution can resume only after the corrected plan is stable and receiving Execute admission succeeds under the existing bounded authority. No fresh/paid session, activation, publication, acceptance or archive authority follows. Until then, keep the affected implementation provisional and do not count task completion or Windows shipping support.

### Checkpoint and overlap

Current branch/worktree remains the exact registered non-primary change workspace. No Pi hook edits or concurrent design imports were made; accepted-extension source/release binding still needs requalification before that surface changes or candidate proof proceeds. Source compatibility remains legacy. Preserve the published predecessor; create only one execute-prefixed evidence-only recovery successor containing findings.md and the Windows evidence addition. Do not stage the provisional implementation/test/descriptor changes into that successor. Their exact paths and retained scratch recovery location are reported separately. This record does not review or accept those bytes.

### Owner approval and qualified Update packet

The owner replied **“Yes”** to the immediately preceding practical recommendation and authorization summary. Exact confirmed result: fixed PowerShell ACL inspection and initialization only of newly created approved stores; no policy bypass, implicit existing-store repair or OpenSpec launch through PowerShell; unavailable PowerShell refuses. Authorized sequence: Change Update → Plan Review → resume Execute after stable review within the existing Windows envelope. Disposition: **accept / plan correction**. No fresh/paid session, live activation, global change, publication or acceptance permission is added.

Incoming Review-owned content for the same-context Update batch is this approval/disposition packet in findings.md only. Update-owned paths are the six named existing plan/support files; retained execution dirt is separately owned and excluded. Immutable Update base is `b2a31d0501d7da87889a293d225558eb0046fbab`; preserve it and all earlier relied-upon checkpoints. One update-prefixed successor carries the confirmed correction and this exact record. Return the complete corrected plan automatically to Plan Review; Update does not declare stability.
