Log of the search-notes change (plain words)

Errors and refusals
- route check "intent approved and planning": exit 1, "authority-set": I had filled the authority line myself. Message said what to do (leave empty). Fixable from the message.
- Plan "plan written" --check (first time): exit 1 "plan-invalid" because tasks were not written yet. The message told me exactly what to do next, and it also printed the owner text. An error code for an expected step is confusing.
- Plan "plan written" --check in worktree: exit 1, "Read names no file that exists at HEAD". Message did not say that file names need backticks. I guessed backticks; it worked.
- delivery-review route check: exit 1, "Proofs run" section empty. The card says the command writes the mechanical check into the draft, but it did not. Message said which section; I filled "Proofs run" and "Mechanical check" myself with record submit --section.

Guesses
- Whether to skip research for a clear one-line request: I wrote "none needed" and deleted nothing; the unused question/report/note drafts did not block.
- Review level: I chose check; guessed from the rule text.
- reviewer field: template text is garbled ("same context | independent> · <model"); I wrote "same context · claude-sonnet-5-5".
- The ask after "plan written" --check: the owner had effectively seen the same text at the meaning stop, so I asked twice (Ask 2 and Ask 3). Unclear whether the second ask is wanted.
- Evidence "worker" field: wrote "here".
- Proof line: wrote "passed" at the end as the instruction says.

Unclear, contradictory or missing instructions
- Step 12 says draft the plan, step 13/14 ask before open, but "plan written" --check before open fails because tasks are missing; not obvious that the meaning ask comes from that failed check.
- Plan template item-table says "fill the last two cells" but the table has a placeholder in "What the owner will see" only; ok but confusing.
- Plan template: "What changes where" is optional; I deleted it by script. Not told how.
- Completion Scenarios lines end "accepted on the proof" while the check says "accepted on the proof: <which>"; I had to guess to add the test name.
- Output of help is one very long line.
- Output of record submit repeats the full list of missing fields after every call.

Things I typed that the command could have written
- Item summary, concerns, item title/bullets are mine (fine), but also: the "Approved" section of the intent entry (just the item id); the Record block of the item (summary).
- Plan table rows "What the owner will see" and "Confirmed by" for scenarios that are all plain tests.
- Review sections ("Proofs run", "Mechanical check" in delivery review) copied from the command's own printout.
- Completion: summary, outcome, and the three "none" sections (Waived, Follow-ups raised, Not accepted) for an ordinary acceptance.
- Evidence: task number, outcome, worker (task is 1 of 1, done here).
- The test file name in the Scenarios lines.
- Plan-review "Read" lines and the "meaning unchanged" facts.

How text got into records
- Intent approval, item, plan, plan-review, delivery-review (most sections): edited the draft files with a script.
- Plan tasks: rewrote the plan file in the worktree directly.
- Evidence (all fields and sections) and delivery-review Proofs run / Mechanical check, completion Waived / Follow-ups / Not accepted: record submit --field / --section with standard input.
- Completion summary/outcome and Scenarios lines: sed on the draft file.

Totals
- ./govkit commands run: about 52 (counted by hand from my calls).

Five most useful suggestions
1. Have the delivery-review draft fill "Proofs run" and "Mechanical check" itself as the card says.
2. Make "plan written --check" before open say plainly that it is the expected step (not an error exit), or write the tasks template before.
3. Let ordinary fields default: evidence task/outcome/worker, completion summary/outcome and the "none" sections.
4. Say in the error that file names in "Read" need backticks; fix the garbled reviewer field template.
5. Make record submit print only the remaining missing items (short), and put help on several lines.
