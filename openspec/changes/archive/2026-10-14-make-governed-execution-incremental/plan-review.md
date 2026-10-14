# Plan Review

## Round 1 — Preflight (automatic entry from Change Initiate)

- **Baseline:** `5fb6f0fe` (initiate), branch `change/make-governed-execution-incremental`, clean worktree, ordinary preflight ready, strict validation passes, `isPlanningComplete: true`.
- **Complete-plan readiness:** pass. Groups are named for results; each checkbox states its deliverable, check and pass condition; the proof run's effects are listed as bounded authorization A1; review, acceptance and archive are outside the ledger; `skip_specs` is absent and a `change-execution` delta exists.
- **Coverage / rigor:** `new` / Focused. Automatic entry, so Stage 1 is isolated. The plan names no reviewer and the owner has not chosen one, so dispatch waits for the owner's choice.

## Stage 2 — owner feedback before Stage 1

- **Feedback F1 (owner, 2026-10-14):** evidence ledgers grow to thousands of lines. The agent should use discretion to record important evidence, and keep source material as attachments or support.
- **Disposition:** accepted; protected-meaning correction confirmed by the owner ("Ok go"). It extends the approved per-task evidence behaviour and does not change the outcome. Smallest-sufficiency comparison: a rigid one-line limit was rejected because it drops important source material. Keeping the general evidence standard unchanged limits the correction to this change's Execute rule.
- **Route:** Change Update (same context) → Plan Review Preflight. Changed surfaces: `proposal.md` (What Changes, confirmation), `design.md` (decision 6, E4, A1 retention, Evidence 2), `specs/change-execution/spec.md` (progress-record requirement and one scenario), `tasks.md` (1.4, 2.2, 2.3).

## Round 2 — Preflight after the update

- **Coverage / rigor:** still `new` / Focused.
- **Stage 1 route (owner, 2026-10-14):** "Route to external reviewer". Stage 1 is performed by an external advisor under the Plan Review skill's External Advisory section, against this record's published checkpoint. Preflight, Stage 2, stability and all writes stay local.

## Round 2 — external Stage 1 result and Stage 2

- **Source:** External Governed Work Packet for Plan Review Stage 1 at `1861d5af01ed7d47edae54a48a4dff6b724d651c`, returned manually by the owner in conversation on 2026-10-14 (not published to an Issue). The advisor worked read-only and made no push.
- **Local host checks:** H1 confirmed. Apply instructions return sequential task IDs and `progress {total, complete, remaining}`; `openspec status` lists artifacts only. H3 confirmed. The 1.14.1 `TASK_LINE_PATTERN` begins with `^\s*`, so nested checkboxes are counted as flat tasks. H2 (Pi in a `/tmp` copy) is deferred to A1's before-launch checks.
- **Dispositions:** every finding is accepted with the packet's replacement text, adapted only mechanically.
  - F1: status-line label and count source.
  - F2: all four Apply pause triggers mapped, plus a work-beyond-plan scenario.
  - F3: invocation covers local delivery. This restores the accepted invocation-approval requirement.
  - F4: labelled evidence keeps its required fields.
  - F5: a method defect is not a plan proof defect.
  - F6: split mechanics.
  - F7: faithful, bounded Evidence 2 with the Proof Method Gate.
  - F8: A1 consistency and a sanitized transcript.
  - F9: record-sufficiency check and control-return scenario.
- **Owner addition:** a real resume. A second fresh session resumes the fixture from records alone. Run 1 is stopped by the owner after two tasks to leave work for it. A1 now allows two sessions with one retry each. Task 2.3 was added and the old 2.3 became 2.4.
- **Owner confirmation:** "Ok add the real resume", given in answer to the paired request to confirm F1–F9 and add the resume.
- **Minimum sufficiency:** the outcome is unchanged and only the Execute skill changes. The added text is proof setup, limits and authority clarifications that the Proof Method Gate and the accepted spec require. The resume session is retained because recoverability is a core owner goal that would otherwise only be inferred. The clean-completion run was rejected because the Change Review handoff is unchanged.
- **Mechanical adaptation:** the evidence-concision rule was split into its own ADDED requirement, "Execution evidence stays concise with linked attachments", to satisfy the strict requirement-length check. Its meaning is unchanged.
- **Route:** Change Update in the same context, then back to Plan Review Preflight.

## Round 3 — Preflight and verification

- **Baseline:** this checkpoint. Strict validation passes, `isPlanningComplete: true`, and Apply `progress` is 0/12.
- **Archive applicability:** the MODIFIED "Existing approval covers corrections for the same result" requirement body and its two accepted scenarios are byte-identical to the accepted spec; one scenario is added. No ADDED requirement name collides with an accepted one.
- **Coverage / rigor:** `bounded` / Verification. The corrections were realized exactly from a reviewed packet, so Stage 1 is context-integrated.
- **Verification:**
  - Each packet correction appears in its named surface.
  - The proposal, design, spec and tasks agree on the label and count source, the pause classes, the envelope wording, split mechanics, A1 limits and the two-run proof.
  - No task requires rediscovering a design decision.
  - Review, acceptance and archive stay outside the ledger.
- **Result:** stable. There are no open findings.
- **Acceptance preview:**
  - Automated Evidence 1 covers the text and validation checks.
  - Automated Evidence 2 covers the two-session fixture behaviour under A1, which needs owner approval at Execute entry.
  - Human Acceptance stays with Change Review and the owner.
- **Execution authority:** none granted by stability.
