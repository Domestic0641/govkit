## 1. Write the shared method

- [x] 1.1 Update `research-and-decisions.md` with the short handoff from a worthwhile, clearly stated experiment into readiness. Keep experiment selection, expected value, and stopping there; do not copy the readiness procedure into it.
- [x] 1.2 Update `testing-and-evidence.md` with the complete readiness method: check the applicable real route, use known answers and selected failures, identify each setup and run, record assignments before dispatch, protect diagnostics, allow only one terminal state, quarantine invalid summaries, separate evidence claims, and requalify repairs.
- [x] 1.3 Add finite recovery envelopes to `testing-and-evidence.md`: maximum successors, eligible technical failures, permitted repairs, repeated checks, cumulative limits, unchanged decisions, and conditions that require new approval.
- [x] 1.4 Compare both standards with architecture, operations, planning, documentation, and distribution guidance. Remove duplicated rules, fixed checklists, open-ended retries, scores, registries, and any suggestion that the method grants experiment authority.

## 2. Give each lifecycle step one clear responsibility

- [x] 2.1 Update Change Initiate so experiment plans name the real route, relevant checks, omitted-component reasons, privacy and containment boundaries, evidence claims, and any finite recovery envelope.
- [x] 2.2 Update Plan Review so it challenges whether the checks and recovery limits are sufficient, understandable, and no more burdensome than the experiment warrants.
- [x] 2.3 Update Change Execute so it uses the checked setup, records assignments and run identities, preserves terminal results, and stops when a proposed repair exceeds its reviewed envelope.
- [x] 2.4 Update Change Review so it checks each evidence claim separately and rejects invalid, unqualified, or unauthorized conclusions.
- [x] 2.5 Confirm that the four skills link to the shared method instead of copying it or creating another state system.

## 3. Explain the method to installed users

- [x] 3.1 Inspect `.openspec-kit/README.md` and its directly linked guides, then place one concise walkthrough in the smallest suitable installed document.
- [x] 3.2 Use a concrete example to explain the value gate, checks, excluded pilot, scored runs, three terminal states, finite recovery, maintenance-only apparatus, authority, and the “too much effort” stop.
- [x] 3.3 Review the wording and links in context, then run the applicable independent Fresh Reader check for the recovery and proportional-stop explanation.
- [x] 3.4 Keep the distribution list unchanged and add no apparatus, fixture, injected failure, diagnostic, or raw evidence under distributed paths.

## 4. Build a maintenance-only proof example

- [x] 4.1 Add the smallest fixture-backed apparatus under existing `tests/` paths. Give its apparatus and generations explicit identities and expose no installed command or API.
- [x] 4.2 Add independent known answers for parsing, meaning-based comparison, aggregation, redaction, assignment recording, terminal transitions, and summary admission.
- [x] 4.3 Add only the failure cases needed to prove the requirements, including malformed responses, missing or duplicate results, timeouts, lost diagnostics, containment failures, premature summaries, final-redaction failures, and scored-run defects. Record why an apparently relevant case is omitted.
- [x] 4.4 Prove that invalid and safety-failed runs expose no comparison, preserve bounded technical evidence, and quarantine any premature summary without rewriting it.
- [x] 4.5 Prove that an eligible technical failure can enter a new, requalified generation inside a finite envelope, while result-driven changes, unknown repairs, changed decisions, and exhausted limits stop before another attempt.

## 5. Validate the delivery honestly

- [x] 5.1 Run focused tests for the shared owner, four thin lifecycle consumers, simple proportional cases, finite recovery, required stops, and the absence of a platform or open-ended loop.
- [x] 5.2 Install the include-only package into an empty test project and confirm that it contains the method, lifecycle guidance, and walkthrough but none of the maintenance apparatus or evidence.
- [x] 5.3 Run the relevant planning, review, documentation, distribution, generated-integration, and test-inventory checks, followed by the full project test command.
- [x] 5.4 Record Automated Evidence 1–3, Human Acceptance 1 as pending, commands, results, run identities, tested and omitted failures, terminal conclusions, installed-file inspection, checkpoint, and limitations in `evidence.md`.
- [x] 5.5 Inspect the structured OpenSpec delta inventory, compare each changed requirement with accepted behavior, run strict validation, and run `git diff --check` before delivery.
