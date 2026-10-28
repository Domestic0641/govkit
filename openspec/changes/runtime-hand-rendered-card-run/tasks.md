# Tasks

All host effects stay inside the design's effect envelope. Record evidence
in `evidence.md` as each task completes.

## 1. Card rendered and approved by the owner

- [ ] 1.1 Create the scratch clone per design D3 steps 1–4. Check: `~/.cache/osgk-b1-run/` did not exist before. Afterwards `git -C ~/.cache/osgk-b1-run remote` prints nothing, the branch is `b1-run`, `AGENTS.md`, `.pi/`, `.agents/`, `.openspec-kit/`, `osgk` and `osgk.cmd` are absent, and `git status --porcelain` is empty. Record the clone's `HEAD` (the card's `base`).
- [ ] 1.2 Collect the fact values for design D2 item 7 in the clone: `openspec list`, `openspec list --specs`, the `openspec/config.yaml` context, and the stand-in packet list. Run the `project.spec-text` helper command once on one spec to show it works. Check: each value and the working helper command are recorded in `evidence.md`. If the helper fails, record the failure and use reading `openspec/specs/<id>/spec.md` as the card's fallback.
- [ ] 1.3 Write `card.md` in this change folder per design D1–D2, copying source text verbatim from the files named in design § Context. Check: sections appear in D2's order, and no section summarizes or links where D2 says to paste.
- [ ] 1.4 Record Automated Evidence 1 in `evidence.md`: a checklist of every D2 item, every rule id cited in the action's procedure and Notes, every preamble topic, every fact and every template, each marked present in full on the card.
- [ ] 1.5 Owner card review per design D4: stop and show the owner the card's path and outline, the exact launch command from design D5 step 1, and any rendering choices D2 did not settle. Apply requested changes and ask again. Check: the owner's approval words are recorded in `evidence.md` (Human Acceptance 1). Without approval, the run does not start.

## 2. The run

- [ ] 2.1 Before the launch, record Automated Evidence 2 in `evidence.md`: the clone listing from 1.1 still holds and the card is unchanged since approval (its `sha256sum`). Then launch the run session with the approved command (design D5 step 1). Record the launch output and the Paseo agent id.
- [ ] 2.2 Wait for the owner to say the run has ended (design D5 steps 2–4). Send the run agent nothing. Check: the owner's end-of-run message is recorded in `evidence.md`. A relaunch or second run follows design D5 step 4 only.

## 3. Outputs collected

- [ ] 3.1 Copy the run's entries into `run/` per design D6 step 1, and record the clone's `git status --porcelain`. Check: `run/` holds each file the run wrote under `ideas/`. Any change outside `ideas/` is noted for the report.
- [ ] 3.2 Write `run/transcript.md` from the run's Pi session file per design D6 step 2. Check: every owner and agent message appears in order, with tool calls in place. The session file's path is in `evidence.md`, and no credentials or personal data appear.
- [ ] 3.3 Record Automated Evidence 3: compare each entry in `run/` line by line with its template on the card (header lines in order, then headings in order). Record matches and differences in `evidence.md`.
- [ ] 3.4 Ask the owner B1's fifth criterion per design D6 step 3: was the run no worse than today's Change Initiate start, and why? Check: their words are recorded (Human Acceptance 2). Then archive the run's Paseo agent and delete `~/.cache/osgk-b1-run/` per design D6 step 4.

## 4. Report and closure

- [ ] 4.1 Write `report.md` per design D7 from the transcript, the entries and `evidence.md`. Check: each of the five criteria has a pass or fail verdict that cites recorded evidence. Each C1 requirement states what C1 must do and its evidence. The "Not tested by B1" section names re-entry (B2 case 2) as the owner's initiation question.
- [ ] 4.2 Record Automated Evidence 4 in `evidence.md`: `openspec validate runtime-hand-rendered-card-run --strict` passes; `git diff --check` is clean; `git diff 84d9fe35 --stat` lists only paths in this change folder; `~/.cache/osgk-b1-run/` is gone; `paseo ls` no longer lists the run agent as active.
