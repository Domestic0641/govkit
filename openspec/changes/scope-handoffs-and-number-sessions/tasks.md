# Tasks

## 1. Wording

- [x] 1.1 Insert design D1 sentence 1 into
  `.openspec-kit/standards/harness-workspaces.md`, Owner-approved session
  launch, step 4, directly after the command block. Change wording only for
  flow; keep the meaning.
- [x] 1.2 Insert design D1 sentences 2 and 3 into
  `.agents/skills/osgk-change-complete/SKILL.md` at the places D1 names.
  Sentence 3 links to `../../../.openspec-kit/standards/workflow-rules.md#recover-proportionately`.
  Make no other edit to judged stops, the resume route or recovery checkpoints.

## 2. Numbered titles

- [x] 2.1 In `.openspec-kit/lib/session-handoff/launch.mjs`, change
  `buildTitle` to `({ label, number, marker, limit })` per design D3:
  `#<number> <label> [<marker>]`, or `<label> [<marker>]` without a number.
  Remove the `OSGK ` prefix, any leading `osgk-` in the label and the change
  component. Keep the cap, the marker check and `title-cannot-fit`.
- [ ] 2.2 In `launchSession`, before the first start, list sessions once with
  `run(['ls', '--all', '--json'])`. Count entries whose `~/`-expanded `cwd`
  realpath equals the workspace `cwd` realpath, and pass `count + 1` as
  `number`. Resolve each entry separately; an entry whose `cwd` is missing or
  can't be resolved doesn't match. If the listing fails or isn't an array,
  pass no number and continue.
  Add `titleNumber` (number or `null`) to every result. Change the
  title-rejection retry to truncate the label to 40 characters with the same
  number and marker, and record the correction as `shorten-label`. Leave
  recovery, adoption and the `change` argument otherwise unchanged.
- [ ] 2.3 Update `tests/session-handoff.test.mjs`. Replace the title test with
  cases for: number counting (two matching sessions, one archived, plus one
  other cwd gives `#3`); no change name or handoff text in the title; the
  label `osgk-` prefix removed; the cap with the marker intact; and listing
  failure or non-array output giving an unnumbered title while the launch
  proceeds; and one entry with an unresolvable cwd that is not counted while
  the other entries still give the correct number. Adjust existing launch
  mocks for the extra pre-launch `ls` call.
  Keep the recovery and title-rejection tests passing.

## 3. Documentation

- [ ] 3.1 In `harness-workspaces.md`, Bounded launch recovery, describe the
  `#<n> <workflow> [<marker>]` title and its counting rule, and change "a
  strictly shorter change component" to "a strictly shorter label", per the
  design's Documentation Plan. State that sessions whose cwd can't be
  resolved are not counted, and that the title is `<workflow> [<marker>]`
  when the listing fails or can't be read.

## 4. Verify

- [ ] 4.1 Run Automated Evidence 1–3 from the proposal and record the results
  in `evidence.md`. After the Change Review round 1 correction, rerun them;
  Automated Evidence 4 and the Human Acceptance 1 preview are reused.
- [x] 4.2 At the delivery checkpoint, launch Change Review through the helper
  from this worktree. Record the observed `paseo ls --all --json` name of the
  new session as Automated Evidence 4.
- [x] 4.3 Prepare the Human Acceptance 1 preview for Change Review. Do not
  record an owner answer.
