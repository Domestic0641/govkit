# Tasks

All host effects stay inside the design's effect envelope. Record evidence
in `evidence.md` as each task completes.

## 1. Card rendered and approved by the owner

- [x] 1.1 Create the scratch clone per design D3 steps 1–5. Check: `~/.cache/osgk-b1-run/` did not exist before. Afterwards `git -C ~/.cache/osgk-b1-run remote` prints nothing, the branch is `b1-run`, the D3 step 2 and step 3 paths are absent, `grep -rl 'idea\.intent' . --exclude-dir=.git --exclude-dir=improvements` in the clone prints nothing (hits under `improvements/` are recorded, not removed), and `git status --porcelain` is empty. Record the clone's `HEAD` (the card's `base`) and any extra folders removed under D3 step 3.
- [x] 1.2 Collect the fact values for design D2 item 10 in the clone: `openspec list`, `openspec list --specs`, the `openspec/config.yaml` context, and the stand-in packet list. Run the `project.spec-text` helper command once on one spec to show it works. Check: each value and the working helper command are recorded in `evidence.md`. If the helper fails, record the failure and use reading `openspec/specs/<id>/spec.md` as the card's fallback.
- [x] 1.3 Write `card.md` in this change folder per design D1–D2, copying source text verbatim from the files named in design § Context. Revised after Plan Review round 3: build the drafted rules' always-on lines from their `Intent` text, reword the specs note and fix the inventory's "two parts" wording per D2 item 10. Revised after Plan Review round 5: add "How to read a step" (design D2 item 4) and close the research template's code fence. Check: sections appear in D2's order, no section summarizes or links where D2 says to paste, and the only text written for the card is what D2 lists.
- [x] 1.4 Record Automated Evidence 1 in `evidence.md`: a checklist of every D2 item, every rule id cited in the action's procedure and Notes, every `Applies: always` rule, every preamble topic (including the two schema texts in D2 item 5), every fact and every template, each marked present in full on the card. Check that every code fence closes with a matching fence. Also record the card's size in bytes (design D5 step 1).
- [x] 1.5 Owner card review per design D4: stop and show the owner the card's path and outline, the exact launch command from design D5 step 1, the linked-rules rendering choice (design D2), and any rendering choices D2 did not settle. Apply requested changes and ask again. Check: the owner's approval words are recorded in `evidence.md` (Human Acceptance 1). Without approval, the run does not start. At Plan Review round 10 the owner approved the card as it stands and the launch command ("yes to both"); record that in `evidence.md` with the card's `sha256sum` and close this task.

## 2. The run

- [x] 2.1 Before the launch, record the first part of Automated Evidence 2 in `evidence.md`: the clone checks from 1.1 still hold and the card is unchanged since approval (its `sha256sum`). Then launch the run session with the approved command (design D5 step 1). Record the launch output, the Paseo agent id and the matching Pi session id.
- [x] 2.2 Wait for the owner to say the run has ended (design D5 steps 2–4). Send the run agent nothing. Check: the owner's end-of-run message is recorded in `evidence.md`. A relaunch or second run follows design D5 step 4 only.

## 3. Outputs collected

- [x] 3.1 Copy the run's entries into `run/` per design D6 step 1, and record the clone's `git status --porcelain`. Check: `run/` holds each file the run wrote under `ideas/`. Any change outside `ideas/` is noted for the report.
- [x] 3.2 From the run's Pi session file, per design D6 step 2: record its path and the first-message comparison with the approved card in `evidence.md` (the rest of Automated Evidence 2), then write `run/run-record.md`. Check: the record has the compliance table (design D6 step 2) with a row for every step, stop, ask, write and review the card prescribes; it covers each of the seven procedure steps and each owner stop, with brief quotes; it lists every file the agent opened beyond the card's inputs; paths are written with `~`; and no credentials or personal data appear. The session file is not committed.
- [x] 3.3 Record Automated Evidence 3: compare each entry in `run/` line by line with its template on the card (header lines in order, then headings in order). Record matches and differences in `evidence.md`.
- [x] 3.4 Ask the owner B1's fifth criterion per design D6 step 3: was the run no worse than today's Change Initiate start, and why? Check: their words are recorded in `evidence.md` (Human Acceptance 2). Then archive the run's Paseo agent and delete `~/.cache/osgk-b1-run/` per design D6 step 4.

## 4. Report and closure

- [x] 4.1 Write `report.md` per design D7 from `run/run-record.md`, the entries and `evidence.md`. Check: each of the five criteria has a pass or fail verdict that cites recorded evidence, criteria 1, 2 and 4 from the compliance table. Section 7 lists ranked phase 2 hypotheses, each with its card change, expected saving, compliance risk and test, including the owner's three examples. Each C1 requirement states what C1 must do and its evidence, including the two planning-time requirements D7 lists. The "Not tested by B1" section names re-entry (B2 case 2) as the owner's initiation question.
- [x] 4.2 Record Automated Evidence 4 in `evidence.md`: `openspec validate runtime-hand-rendered-card-run --strict` passes; `git diff --check` is clean; `git diff 84d9fe35 --stat` lists only paths in this change folder; `~/.cache/osgk-b1-run/` is gone; `paseo ls` no longer lists the run agent as active.
