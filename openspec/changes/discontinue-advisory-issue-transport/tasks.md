# Tasks

## 2. Update standards

- [x] 2.1 Edit `.openspec-kit/standards/external-advisory.md` as described in
  the design's realization table (outbound handoff paragraph, Return, Receive,
  Authority boundary, downstream fidelity). Keep packet content rules, the
  outbound handoff envelope and outbound checkpoint publication unchanged.
- [x] 2.2 Edit `.openspec-kit/standards/operations-and-handoffs.md`: delete the
  two Issue sections and the "Issue return transport is unchanged" sentence.
- [x] 2.3 Edit `review-and-response.md`, `improvement-proposals.md`,
  `harness-workspaces.md` and `documentation.md` as in the realization table.

## 3. Update docs, template and skills

- [x] 3.1 Edit `.openspec-kit/docs/templates/external-governed-work-packet.md`
  and `.openspec-kit/docs/improvement-proposals.md` as in the realization
  table.
- [x] 3.2 Edit the five skill files as in the realization table, plus the
  fidelity wording in `osgk-change-initiate`, `osgk-change-update` and
  `osgk-plan-review`.

## 4. Delete the legacy return Issues

- [x] 4.1 After tasks 2–3 are committed, delete each Issue listed in the
  design's D3 with `gh issue delete <n> --yes`, under D3's failure rule.
  Touch no other Issue. Record Automated Evidence 2.

## 5. Verify

- [x] 5.1 Run Automated Evidence 1 and fix or explain each hit in
  `evidence.md`.
- [x] 5.5 Before task 5.2, prepare the pinned test dependency under effect
  envelope entry 3 (`npm install --no-save` in this worktree). Check that
  `node_modules/@earendil-works/pi-coding-agent/package.json` reports
  0.84.4 and that `git status` shows no tracked change.
- [x] 5.2 Run Automated Evidence 3 and record the results.
- [ ] 5.3 Run Automated Evidence 4: write the Change Review Stage 1 packet for
  this change at the delivery checkpoint, paste it into a fresh governed
  session, and record the session ID and observed steps.
- [x] 5.4 Prepare the Human Acceptance 1 preview for Change Review. Do not
  record an owner answer.
