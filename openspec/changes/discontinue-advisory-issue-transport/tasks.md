# Tasks

## 1. Check legacy return Issues

- [ ] 1.1 List open advisory return Issues (`gh issue list --state open`) and
  search active roadmaps, `openspec/changes/` (excluding `archive/`) and
  `improvements/features/` for references to those numbers. For each
  reference, confirm a recorded disposition. Record the result as E3 in
  `evidence.md`. If an active dependency has no disposition, stop and return
  to the owner. Do not read, edit or close any Issue beyond listing.

## 2. Update standards

- [ ] 2.1 Edit `.openspec-kit/standards/external-advisory.md` as described in
  the design's realization table (Return, Receive, intro, authority boundary,
  downstream fidelity). Keep packet content rules, the outbound handoff
  envelope and outbound checkpoint publication unchanged.
- [ ] 2.2 Edit `.openspec-kit/standards/operations-and-handoffs.md`: delete the
  two Issue sections and the "Issue return transport is unchanged" sentence.
- [ ] 2.3 Edit `review-and-response.md`, `improvement-proposals.md` and
  `harness-workspaces.md` as in the realization table.

## 3. Update docs, template and skills

- [ ] 3.1 Edit `.openspec-kit/docs/templates/external-governed-work-packet.md`
  and `.openspec-kit/docs/improvement-proposals.md` as in the realization
  table.
- [ ] 3.2 Edit the five skill files as in the realization table, plus the
  fidelity wording in `osgk-change-initiate`, `osgk-change-update` and
  `osgk-plan-review`.

## 4. Verify

- [ ] 4.1 Run E2 (reference sweep) and fix or explain each hit in
  `evidence.md`.
- [ ] 4.2 Run E1 (pasted-packet receipt walk-through) and record it.
- [ ] 4.3 Run E4 validation and record results.
