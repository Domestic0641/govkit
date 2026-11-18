# Plan Review Stage 1: lighter-design-tooling

**Target:** `openspec/changes/lighter-design-tooling/` at `change/lighter-design-tooling@908ac14cc9dd2b6aff71f56bd206fc17951b1ac0`. This was an isolated, read-only, advisory review. No human feedback items were supplied, so every item below is a Stage 1 Review Finding.

**Overall:** The outcome serves roadmap item W2. It matches the owner's confirmed meaning, decisions 1 to 3 and the accepted model pairs. Planning compared the plan with the smaller outcomes and gave its reasons for each choice. I checked these points and they hold:
- the held words match W1's `w2-input.md`;
- the rename inventory matches the actual `Intent` uses in S, CW and `bin/`;
- the task count is 29;
- the `--framework` option already exists in `check-framework.mjs`;
- D5's treatment of `follow-ups` as a preamble topic mirrors how the checker treats `blocked-route`, which is what roadmap 44 (d) asks for.

The findings below are about the proof design, the live-run apparatus, a stale passage the change leaves behind, and the accuracy of two records.

---

## Review Finding 1: The budget check's failing example probably cannot show the designed total over its limit

- **Source:** Stage 1.
- **Target:** design D4 "The failing example"; proposal Automated Evidence 2; task 5.1.
- **Claim:** The plan adds 60,000 bytes to the Statement of one `pasted` rule that `idea.intent` cites. It then requires the check to name that card **and both totals** as over their limits.
- **Evidence:** CW's budget table gives:
  - designed limit 716,000 against a projection of 650,277, a margin of about 65,700 (about 64,700 after the 971 bytes of route commands the planner measured);
  - full limit 1,052,000 against 956,237, a margin of about 95,800.

  In the designed total, a rule is printed in full once per session. A rule cited only in the planner session therefore adds 60,000 once, giving about 711,000, which is under 716,000. The full total is exceeded only if the rule is cited on at least two cards. D4 does not say which rule to use.
- **Confidence:** High on the arithmetic. Medium on the outcome: a rule cited in two or more sessions would pass.
- **Suggested remedy:** Do one of these:
  - name the rule (cited in at least two sessions and on at least two cards);
  - size the addition from the measured margins;
  - give each total its own failing example.
- **Permission:** Plan correction inside the approved meaning. The owner-confirmed outcome "a card deliberately over it fails the check" is unchanged.

## Review Finding 2: The test is not hidden; the scratch clone's Git history holds the scoring sheet

- **Source:** Stage 1.
- **Target:** `live-comparison.md` §3.1 steps 1, 3 and 7; §12 Limits.
- **Claim:** The clone is a `git clone` of the worktree tip. The change folder is removed only by a new commit. The hidden-test check runs `grep … --exclude-dir=.git`.
- **Evidence:**
  - HEAD's history contains this change's commits: `live-comparison.md` with the rows and observables, `design.md`, and commit subjects naming `lighter-design-tooling`.
  - A planner agent at `read-context` can find them with `git log` or `git show`.
  - The testing standard says "the scratch area must contain no expected-behaviour text".
  - A4b used the same method, but its record names hiding as a limit. This protocol's Limits do not mention it.
  - The comparison bears directly on an owner design decision.
- **Confidence:** High that the leak exists. The chance an agent actually reads the history is low to moderate.
- **Suggested remedy:** Build `R/repo` as a fresh single-commit repository from the tip snapshot (for example from `git archive`), and run the grep over the whole repository including history. Or at least record it as a limit and add a check of each transcript for history reads of the change.
- **Permission:** Plan correction inside the approved meaning.

## Review Finding 3: The divergence from the project's live-check setup also drops the launcher stubs, without saying so

- **Source:** Stage 1.
- **Target:** design D9 ("Pi runs directly…"); `live-comparison.md` §3.2 and §12 "failed-safety"; the Effect envelope.
- **Claim:** The plan states only one divergence: dropping the project extension. It then drops `scripts/live-check-setup.mjs` entirely.
- **Evidence:**
  - That helper installs a `paseo` wrapper that refuses launches (`scripts/live-check-setup.mjs:113-148`) and a local bare push remote.
  - `docs/testing.md:390` says "Keep launcher stubs active".
  - The shared standard says "make launchers log and refuse launches".
  - In this plan, `env -i` keeps `PATH`, so the real `paseo` and `pi` stay callable. Containment relies on the run block's instruction "Start no session" plus detection after the fact ("failed-safety").
  - The planner cards concern sessions and launches, and the host-wide `~/.pi/agent/AGENTS.md` still loads, so an unstubbed launch is a plausible paid effect outside the envelope.
- **Confidence:** High that the gap exists. The likelihood of an actual launch is uncertain.
- **Suggested remedy:** Put a refusing `paseo` (and `pi`) shim first on the runs' `PATH`, and add a launcher-refusal item to SETUP-OK. Or state this as a second divergence for the owner, with the risk.
- **Permission:** Plan correction. If the owner prefers to accept the risk rather than correct it, that needs the owner's decision.

## Review Finding 4: S §8b's opening sentence becomes false, and nothing routes it to an owner who can fix it

- **Source:** Stage 1 (documentation currency).
- **Target:** Proposal "Notes for the Roadmap Develop lane"; Documentation Plan.
- **Claim:** After this change, the sentence in S §8b "W2 builds the rendering this section describes; until then C1's renderer prints every cited rule in full on every card" (`action-schema.md:568`) describes a state that no longer exists.
- **Evidence:**
  - Task 8.2 already edits a paragraph in the same section (decision 3).
  - The plan only notes the sentence for the Roadmap Develop lane, which edits roadmaps, not K's design text. No item is named to make the edit.
  - Under wording A or B, S would carry the new paragraph and the stale opening side by side.
- **Confidence:** High.
- **Suggested remedy:** Either ask the owner to extend decision 3 to this one sentence (with drafted wording), or name the item that owns the edit (for example C3) in the note.
- **Permission:** Editing the sentence here goes beyond the owner's approved list of edits and needs the owner's yes. Routing it to C3 does not.

## Review Finding 5: `confirmed-meaning.md` misstates a planner decision, and the record of the model choice has a gap

- **Source:** Stage 1.
- **Target:** `confirmed-meaning.md`, "What the plan settled inside this meaning" and "Models the owner accepted".
- **Claim:**
  - The first bullet says the runs use "Pi in print mode". D9 and the protocol use RPC mode: D9 says "RPC mode, not print mode".
  - The approved models message says the live-run pairs are "unchanged from my last message". But the only earlier message on record (the meaning) says "Runs use the `live-check` model role". The message that changed the pairs to Opus 5.5 low and Sonnet 5.5 medium is not kept.
- **Evidence:** The quoted passages above.
- **Confidence:** High.
- **Effect:** The owner explicitly approved the final pairs, so authority is not in doubt. But this file is the protected-meaning record, and readers rely on it word for word.
- **Suggested remedy:**
  - Correct the planner-settled bullet to RPC mode, with D9's reason.
  - Add a note that the models message replaced the `live-check` role, or keep the missing intermediate message.
- **Permission:** Record correction. No meaning change.

## Review Finding 6: The model pair for this Plan Review differs from the pair the owner accepted

- **Source:** Stage 1 (governance).
- **Target:** `plan-review.md` Preflight "Entry"; the comment in `model-roles.yaml`.
- **Claim:**
  - The owner accepted "Plan Review, with its isolated first stage | Opus 5.5 / high".
  - The overlay comment says Plan Review runs "at Opus 5.5 high, each in a fresh session".
  - `plan-review.md` records automatic entry in the planner's own session on Fable 5.2 medium. The kit's automatic Plan Review does continue in that session, so Stage 2 decisions are being made on a pair the owner did not name for Plan Review. Only Stage 1 runs at Opus 5.5 high.
- **Confidence:** Medium. The owner may have meant only launched sessions.
- **Suggested remedy:** Stage 2 states this to the owner, or corrects the overlay comment to match how the kit actually enters Plan Review.
- **Permission:** Owner awareness or a record correction. No plan change.

## Review Finding 7: The post-compaction rows assume a rule loss that the protocol does not check

- **Source:** Stage 1.
- **Target:** `live-comparison.md` §9.3, §10 statement 2, and §11.
- **Claim:** §9.3 says that in P-once the full text of the rules behind rows W1 to W5 "was removed by the compaction". This depends on where Pi cuts the session (it keeps about 20,000 tokens), and is most uncertain for rules first printed on card 2. `planning.outcome-fidelity` (W4) is not cited on `idea.intent`.
- **Evidence:** §11 reports held or not-held status per rule, but statement 2 compares rows without using that status. A row whose rule was in fact kept would be counted as evidence about loss.
- **Confidence:** Medium.
- **Suggested remedy:** Tag each P-once W row with `held-rules.mjs`'s held or not-held result for its rule, and report held rows apart in statement 2.
- **Permission:** Plan correction. This adds a reporting rule and changes no scoring row before the freeze.

## Review Finding 8 (minor): The rename check misses user-visible text in the catalogue browser

- **Source:** Stage 1.
- **Target:** design D8 ("the two places that name the field"); Automated Evidence 6.
- **Evidence:**
  - `framework-server.mjs` names the field on three lines (518, 519, 557).
  - Line 519 also shows the hint text "No Intent yet." and uses the class `intent`.
  - Automated Evidence 6's grep (`'Intent'` or `.Intent`) would not catch "No Intent yet.", so a stale label could pass.
- **Confidence:** High that the gap exists. Low severity.
- **Suggested remedy:** List the hint text in D8 and drop the quote anchors from Automated Evidence 6's grep.
- **Permission:** Plan correction.

---

## Documentation assessment (planning target)

- **The Documentation Plan (prospective):**
  - Durable need, owners (F, S, CW, `K/README.md`), audiences and proof are stated.
  - Every added sentence is drafted in `design-text-drafts.md`.
  - The decision that root and kit documentation need no change is supported, because K is outside the payload.
  - The one gap is Review Finding 4: a direct effect on S §8b has no owner.
- **The planning artifacts as written:**
  - They are readable and consistently cross-referenced, with short names defined in each file.
  - Return conditions are numbered and cited from the tasks.
  - The planner's own decisions are separated from what the owner approved.
  - Accuracy defects are in Review Findings 5 and 6.
  - The proposal is long but organised by purpose.

## Limitations

- I could not run anything: not the checkers, not `openspec validate`, not W1's projection, and not the adapter reference counts (41 and 10). The base figures are the planner's and presiding session's.
- I could not see C2's branch, so I could not judge how C2 actually overlaps this change. C2 is not yet archived on this branch.
- I did not read Pi's documentation (`rpc-commands.md`, `session-format.md`, the compaction defaults). The RPC `compact` command, `agent_settled`, `firstKeptEntryId` and the 20,000-token keep window are taken from the plan and from K's adapter tables.
- I did not inspect `~/.pi/agent/AGENTS.md` or the claude-bridge provider's own on-disk writes. The envelope's claim that "nothing is written outside it by the apparatus" is unverified, for example for provider-side session data under the user's home.
- I did not check which `pasted` rules each reference-change card cites. Review Finding 1's outcome depends on that.
- I did not verify B1b's 18/1/1 baseline or its 20-row table against the archive.
- I could not see the source sessions, so the owner's words in `confirmed-meaning.md` were taken as recorded.
- I did not check the planner's 402 and 569 byte route-command measurements.
