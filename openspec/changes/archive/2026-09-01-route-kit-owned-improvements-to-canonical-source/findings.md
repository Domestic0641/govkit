# Change review findings

## Review Finding 1: Enhancement zero-candidate and canonical-source reconstruction are incomplete

- **Source:** isolated Change Review Stage 1, `gpt-5.6-sol`, medium
- **Delivery checkpoint:** `9d69352`
- **Concern:** The canonical standard allowed zero matching PRs to enter new-intake preview without conditioning that route on creation, while the guide required an enhancement to have one existing PR. The standard also did not name the repository-owned identity/base-branch source and reconstruction checks completely.
- **Evidence:** Direct comparison of the accepted specification, delta, standard, skill, and guide.
- **Assessment:** Blocking now. An enhancement could incorrectly create another intake, and an agent could not deterministically recover the canonical base branch.
- **Disposition:** accept
- **Response:** plan correction for accepted-scenario preservation, followed by implementation-only correction
- **Authority:** The owner-approved outcome requires both deterministic create/enhance routing and preservation of the existing preview-without-remote-authority behavior. No new effect or choice is added.
- **Affected paths:** `specs/improvement-reporting/spec.md`, `.openspec-kit/standards/improvement-proposals.md`, `.agents/skills/osgk-improvement-capture/SKILL.md`, `.openspec-kit/docs/improvement-proposals.md`, focused tests, `evidence.md`
- **Route:** Change Update -> bounded Plan Review -> bounded Change Execute remediation -> originating Change Review
- **Status:** resolved — accepted scenario preserved; canonical source/default-branch reconstruction and create-versus-enhancement cardinality are explicit; strict validation and focused tests passed

## Review Finding 2: Focused tests and walkthrough evidence overstate coverage

- **Source:** isolated Change Review Stage 1
- **Delivery checkpoint:** `9d69352`
- **Concern:** Existing regex assertions do not independently cover all claimed ordering, creation/enhancement cardinality, fork identity, Kit-local, separate authorization, duplicate, and residual-state cases. `evidence.md` also lacks concrete walkthrough inputs and observations.
- **Evidence:** Direct comparison of `tests/improvement-organization.test.mjs`, tasks 3.1–4.2, and Automated Evidence 1–3.
- **Assessment:** Blocking now because completed task and proof claims exceed observed evidence.
- **Disposition:** accept
- **Response:** implementation-only correction
- **Authority:** Existing execution authority explicitly includes focused semantic assertions and representative non-remote walkthrough evidence.
- **Affected paths:** `tests/improvement-organization.test.mjs`, `evidence.md`, and this findings record
- **Route:** bounded Change Execute remediation -> originating Change Review
- **Status:** resolved — section-bounded assertions and five concrete non-remote walkthroughs now cover the claimed routes

## Review Finding 3: Fresh Reader evidence omits required packet details

- **Source:** isolated Change Review Stage 1
- **Delivery checkpoint:** `9d69352`
- **Concern:** The durable record lacks the audience/task, risk questions, passages and scope constraints, representative cases, stable-packet basis, and requested/actual runtime details required by the documentation standard.
- **Evidence:** Fresh Reader execution record compared with `evidence.md` and the documentation procedure.
- **Assessment:** Blocking now because documentation evidence is not fully reproducible.
- **Disposition:** accept
- **Response:** implementation-only correction
- **Authority:** Existing execution authority covers preserving the already-run dispatch packet and result. No rerun is required unless remediation materially changes routing or the reader task.
- **Affected paths:** `evidence.md` and this findings record
- **Route:** bounded Change Execute remediation -> originating Change Review
- **Status:** resolved — the durable evidence now preserves the audience, reader task, passages, scope, questions, representative cases, stable-packet basis, requested settings, result, disposition, rerun decision, and limitation

## Feedback Item 1: Delivered guidance is repetitive and too dense

- **Source:** owner feedback after reviewed delivery
- **Concern:** The new standard section used long sentences, the remote-gate sentence was unclear, and the Capture skill repeated rules already owned by the standard.
- **Assessment:** Blocking acceptance clarity, but not protected behavior. The standard must remain complete; the skill needs only timing, local action, and a link; the owner guide needs a short journey summary.
- **Disposition:** accept
- **Response:** implementation-only documentation correction
- **Affected paths:** shared standard, Capture skill, owner guide, focused tests, findings, and evidence
- **Resolution:** Renamed and rewrote the standard in shorter ordered rules. Reduced both skill passages to local actions and canonical links. Kept a short owner-guide summary because owners need the permission boundary without reading agent procedure. No routing, identity, permission, stop, or correction rule was removed.
- **Status:** resolved — focused tests and strict validation passed; Fresh Reader follow-up found no remaining material or optional finding after the default-branch lookup was made executable

## Stage 2 result

All three findings were corrected in one consolidated bounded remediation. Bounded Plan Review preserved the accepted preview-without-remote-authority scenario and passed strict validation and direct archive-applicability comparison. Bounded Change Review rechecked the affected implementation, documentation, tests, and evidence; all focused checks passed. The owner subsequently accepted Human Acceptance 1 and 2 explicitly; `evidence.md` records that decision and its reviewed basis.
