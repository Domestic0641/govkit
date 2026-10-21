# Tasks

## 1. Check legacy return Issues

- [ ] 1.1 Perform the design's D3 check (list, read-only classification,
  active-target comparison, disposition search for `#N`, `/issues/N` and
  comment IDs). Record the result as Automated Evidence 2 in `evidence.md`.
  If a return naming an active target has no recorded disposition, stop and
  return to the owner. Do not edit, comment on or close any Issue.

## 2. Update standards

- [ ] 2.1 Edit `.openspec-kit/standards/external-advisory.md` as described in
  the design's realization table (outbound handoff paragraph, Return, Receive,
  Authority boundary, downstream fidelity). Keep packet content rules, the
  outbound handoff envelope and outbound checkpoint publication unchanged.
- [ ] 2.2 Edit `.openspec-kit/standards/operations-and-handoffs.md`: delete the
  two Issue sections and the "Issue return transport is unchanged" sentence.
- [ ] 2.3 Edit `review-and-response.md`, `improvement-proposals.md`,
  `harness-workspaces.md` and `documentation.md` as in the realization table.

## 3. Update docs, template and skills

- [ ] 3.1 Edit `.openspec-kit/docs/templates/external-governed-work-packet.md`
  and `.openspec-kit/docs/improvement-proposals.md` as in the realization
  table.
- [ ] 3.2 Edit the five skill files as in the realization table, plus the
  fidelity wording in `osgk-change-initiate`, `osgk-change-update` and
  `osgk-plan-review`.

## 4. Verify

- [ ] 4.1 Run Automated Evidence 1 and fix or explain each hit in
  `evidence.md`.
- [ ] 4.2 Run Automated Evidence 3 and record the results.
- [ ] 4.3 Run Automated Evidence 4: write the Change Review Stage 1 packet for
  this change at the delivery checkpoint, paste it into a fresh governed
  session, and record the session ID and observed steps.
- [ ] 4.4 Prepare the Human Acceptance 1 preview for Change Review. Do not
  record an owner answer.
