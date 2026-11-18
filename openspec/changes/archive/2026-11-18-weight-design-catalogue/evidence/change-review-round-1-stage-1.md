# Change Review Stage 1: weight-design-catalogue

Target: `change/weight-design-catalogue@db58947ddfa7fae93c58fa3a61a422f892c13258`, baseline `f5b76c4a473719c592c44b797df3e2b687a35267`. Read-only and advisory. No Feedback Item was supplied.

The delivery matches the plan in structure. I confirmed these by reading the files:

- All 18 `linked` rules are now `pasted`, in 18 one-line hunks.
- The 37 command entries each open with a "Not built yet" paragraph.
- The 36 new fact entries and 9 new helper entries are present.
- `catalogue-map.md` has 18 helper rows and 39 fact rows.
- Card weight's budget table agrees with `evidence/projection-w1.txt` and the ×1.1 rule.
- The held words are not adopted: `framework.md:254` and `:515` still read `review.coverage`.
- Only K files and the change folder changed.

I ran no command, so every checker, script and digest result is the executor's record, not mine.

Six findings follow. None gives permission to change anything; each preserves the owner's and Stage 2's authority to disposition it.

## Review Finding 1: The default "Not built yet" sentence contradicts several Definitions it opens

- **Source:** Stage 1, delivered `openspec-kit2/framework.md` (task 5.5, design D6).
- **Claim:** Seventeen commands open with "Until it is built, do by hand what this Definition says." For several, the Definition or a pasted rule forbids exactly that.
- **Evidence:**
  - `record-header` (`framework.md:4830`): the same Definition ends "The agent never composes the header by hand."
  - `admission` (`:4303`): the Definition says its facts are "observed by the command, never asked of the agent" and "Never agent-facing."
  - `session` (`:4931`): `sessions.launches` says "Start, reach, read and close sessions only through `osgk session`… Never start a session in any other way."
  - The same sentence opens `session-label` (`:5074`), `execution-stop` (`:4405`) and `change.write` (`:4364`), whose Definitions also describe work the command does itself. I did not check those three for a contradiction as explicit as the three above.
  - D6 says to name today's command where one does the same work. That was applied to `session-launch` and `reviewer-dispatch` but not to `session`, which the same `session-handoff.mjs` serves, nor to the `openspec-*` wrappers and `git-changes`, whose work today's CLI does.
- **Why it matters:** Schema §8 says a card shows this paragraph with the whole Definition until the command is built. The first live runs in W2 and C3 would therefore show agents an instruction that conflicts with the rule text beside it.
- **Origin:** The sentence is the plan's (D6), so the delivery conforms. The defect is in the resulting text.
- **Confidence:** High for the three quoted cases.
- **Suggested remedy:** Give each affected entry a sentence that names today's command or says what the agent does instead, such as stop and report. Stage 2 decides whether that is a delivery correction or a plan correction.

## Review Finding 2: One moved sentence lost a duty of the agent, and the sentence check cannot see such a loss

- **Source:** Stage 1, `sessions.launches`, `mechanics-mapping.md`, Automated Evidence 5.
- **Claim:** The removed sentence "Pass the owner's words to `start` once, as they were said" told the agent to pass the words unaltered. No remaining text says that.
- **Evidence:**
  - The mapping marks the row "already there" and cites `session` › `start`: "the approval: the owner's words, once, or the owner act that covers the launch" (`framework.md:4946`).
  - The rule's replacement pointer reads "Command `session` takes the owner's words once and puts the approval in the packet."
  - A search of `framework.md` for "as they were said" finds nothing.
  - A command cannot enforce what the agent passes to it, so this clause is agent conduct, which D4 keeps in the rule.
- **The proof is weaker than stated:** For an "already there" row, `project-cards.mjs --sentences` checks only that the cited destination text exists in the framework. Equivalence of the 14 "already there" rows rests on reading. I read all 16 rows. Apart from this one, I found only one small narrowing: "a route that publishes nothing, as `change.complete`'s local-only route" became only that route in `branch-cleanup` Effects.
- **Related stale provenance:** The `sessions.cleanup` Kit source (`framework.md:1981`) still says the rule itself keeps "the local-only route's rule of no remote query and no remote change". That sentence now lives only in `branch-cleanup`.
- **Confidence:** High.
- **Suggested remedy:** Restore "as they were said" in the rule's pointer sentence, or put it in the destination. Update the Kit source clause. Describe Automated Evidence 5 as proving presence, not equivalence.

## Review Finding 3: Durable K documents point into the change folder, which the archive will move

- **Source:** Stage 1, `openspec-kit2/docs/rule-mechanics.md`, `openspec-kit2/docs/card-weight.md`.
- **Claim:** Two settled design documents depend on paths that stop existing at Change Complete, for content that lives nowhere else in K.
- **Evidence:**
  - `rule-mechanics.md:102` cites `openspec/changes/weight-design-catalogue/catalogue-map.md` for each drop's reason and return condition.
  - Its "Steps name what they read" paragraph says the reading steps "are listed in the map above". No map is above; it means that file.
  - `card-weight.md:172` gives `openspec/changes/weight-design-catalogue/evidence/project-cards.mjs` as the script that reproduces every figure, and points to "the change's `evidence.md`".
  - These are code-span paths, not Markdown links, so a link rewrite at archive would not catch them. That last point is my inference; I did not inspect how Complete rewrites links.
  - Elsewhere K cites archived changes by their archive path, as schema §8b does for B1b.
- **Why it matters:** W2 and C7 are the named readers of card weight and need the script and the baseline method. The owner's drop decisions rest on reasons kept only in the map.
- **Confidence:** High on the paths; medium on the archive behaviour.
- **Suggested remedy:** Cite the change by name, as the Kit sources do, or correct the paths at archive. Fix "the map above".

## Review Finding 4: The first-paragraph rule is stated for every command, but was applied only to helpers a step cites

- **Source:** Stage 1, schema §8 and §8b, `framework.md` Commands, `w2-input.md` section 3.
- **Claim:** Schema §8 gives every command a first paragraph of at most 600 bytes and has a card show a fact's observer by that paragraph. Task 5.4 covered only the twelve helpers a step cites. The exceptions handed to W2 are therefore incomplete.
- **Evidence:**
  - `integrate-paths` reaches the `change.complete` card as the observer of `git.default-tip` and `git.spec-drift`, which task 7.1 cited there. Task 6.2 added two sentences to its single paragraph. I estimate it at about 700 bytes; I could not measure it.
  - It is not in `evidence.md` 5.4's list, nor among the "three first paragraphs" in `w2-input.md`.
  - Other single-paragraph Definitions are far over 600 bytes, including `branch-cleanup`, `integrate` and `model-roles`. Schema §2 says route commands are also shown by first paragraph.
  - Schema §8's style rule asks for a bold lead on every paragraph once a Definition exceeds one paragraph. With the not-built paragraph, every Definition now does. The body paragraph has no lead in at least `branch-cleanup`, `git-changes`, `github-repository-policy`, `integrate`, `integrate-paths`, `kit-update`, `model-roles`, `project-context`, `record-header`, `sequence-status` and `change.write`.
  - Schema §8b, "What a card shows of a command", cites the rule as "§8, 'Statement style'". The rule is in the separate paragraph "A command's first paragraph".
- **Effect on the budget:** None. The projection counts these paragraphs at their real size.
- **Confidence:** High on scope and the cross-reference; medium on the byte estimate.
- **Suggested remedy:** Complete the list of exceptions in `w2-input.md`, or state the rule's scope in schema §8. Correct the cross-reference. Say whether the not-built paragraph counts toward the lead rule.

## Review Finding 5: The v1 baseline counts the isolated reviewer's launch as 104 bytes, which is only the marker message

- **Source:** Stage 1, `evidence/session-weight.mjs`, `evidence.md` 2.3, `cutover-cost-recommendation.md`.
- **Claim:** The reviewer session's real packet is in no class, and the evidence presents 104 bytes as that session's whole load.
- **Evidence:**
  - The script's launch pattern matches "OSGK session-handoff launch", "Launch approval:" and "Invoke the osgk-".
  - Session `01a16985…` shows static 0, workflow 0, launch 104.
  - The launch I received for this review came as two messages. The first, a one-line "reply only ready" marker, is about that size. The second, the Stage 1 contract and review identity, is several kilobytes and holds none of the three markers.
  - That session's largest request was 12,353 tokens, which a 104-byte load does not explain.
- **Why it matters:** `evidence.md` and the recommendation call the span difference "small (104 bytes, 4 requests)". The general limit in 2.1 does not tell the reader that it applies here.
- **Direction:** v1 is understated, so the comparison is harsher on v2. It does not change which side is heavier (366,832 against 660,016).
- **Confidence:** High on the mechanism; medium that the October packet had the same two-message form.
- **Suggested remedy:** State this limit beside the figure, or count the second message.

## Review Finding 6: Small inaccuracies in owner-facing and durable text

- **Source:** Stage 1, `evidence.md`, `card-weight.md`.
- **Items:**
  - `evidence.md` 8.1 says the designed total is "47.1% below the v1 figure of 1,247,017". That number is v2's render at the base. In this record v1 means 366,832. The Human Acceptance 1 prompt words it correctly.
  - The Human Acceptance 1 prompt does not say that six cards exceed their own limit until their commands are built. The interim sizes are `change.complete` 144,750 against 123,000, `review.planning` 163,270 against 159,000, `review.delivery` 125,574 against 117,000, `change.execute` 130,897 against 123,000, `execute.worker` 57,540 against 48,000 and `idea.research` 84,332 against 78,000. Task 10.2 asks that each prompt be readable without another file, and the owner is confirming limits the real cards will not meet during the build.
  - The Human Acceptance 3 prompt gives the static text as "47,749 bytes: 22,757 … and 24,136". Those sum to 46,893; the other 856 bytes are headings, which the prompt does not say.
  - `card-weight.md` calls W1 an item "of the conversion roadmap". The roadmap is `action-framework`.
- **Confidence:** High.
- **Suggested remedy:** Correct the wording, and add the interim line to the Human Acceptance 1 prompt.

## Limitations

- **No commands run.** I had read and search tools only. I did not run `check-framework`, `check-server`, `openspec validate`, the projection, the sentence check, the always-on digest or any `git` command. All of Automated Evidence 1 to 10 is the executor's record.
- **Diff read in part.** I read the framework's rule and preamble hunks and checked the hunk list. The 1,300-line Facts and Commands hunk I read through the resulting file, not line by line against the base. I did not independently confirm "words unchanged" for the eight split Definitions, nor that step lines changed only in `Ref`.
- **Facts sampled.** I read the fact rows in the map, not all 36 fact entries. I did not open the inventory files (`facts-needed.md`, `homes.md`, `decisions.md`, `helpers.md`), so homes, J32 states and the reading-step list are unchecked against their sources.
- **No session records opened.** Baseline selection, windows and figures are unchecked beyond internal consistency and the script's logic.
- **`7.3-search-hits.md` read in part.** I read the first 40 of 109 rows. I did not look for contradictions outside the five search terms beyond one extra search.
- **Not checked:** `evidence/baseline-capture.txt`, the other projection outputs, `model-roles.yaml`, the `build-ledger-layer` branch, and the owner's quotes against the source session.
- **Outcome note, not a finding.** The designed small change (660,016 bytes, cards and static text only) is about 1.8 times the measured v1 run. The roadmap makes the card budget a cutover condition, so the limits set here admit that weight. The delivery discloses this in card weight, in Human Acceptance 1 and in the cutover recommendation. Whether it serves the owner's intent is the owner's decision at acceptance.
- **Unproven by design.** No live run shows that agents comply with a card whose rules were given earlier in the session. The plan assigns that proof to W2 and C3.