# Audit

Work session S5 of change `account-for-mechanics-and-code` (roadmap item A1d), Claude Opus 5.5 high, 2026-11-17. This is the independent audit of design D7 of the inventory that S1 to S4 wrote in this folder. It fixes nothing and chooses no homes. Where it finds a missed candidate, it names it only as a candidate. Each finding is numbered `A<n>` and listed in part 10.

Paths:

- `framework.md` and `schema/` are under `openspec-kit2/`.
- `drafts/` is `roadmaps/action-framework-conversion/workspace/drafts/`.
- Code paths without a root are under `.openspec-kit/`.
- Row ids are those of this folder.

## Seed and samples

The seed is `S5-A1d-2026-11-17`. A throwaway script under `/tmp` drew every sample from it, in two ways:

- **Ranked picks (code files and steps).** Each candidate was ranked by `sha256(seed + "|" + label + "|" + item)`, and the first ones were taken. The labels were:
  - `code-file-session-handoff` for one file of `lib/session-handoff/`;
  - `code-file-other` for four more code files;
  - `step-complete` for two steps of `change.complete`;
  - `step-other` for six more steps.
- **Row samples (one row in *n*).** The rows were taken in file order. The offset is the first eight hex digits of `sha256(seed + "|" + label)`, as a number, modulo *n*. Every row whose position modulo *n* equals the offset was taken. The labels were:
  - `rows|<file>` for one row in ten of `steps.md`, `code-behaviours.md`, `code-observers.md` and `tests.md`;
  - `rows|facts-needed.md` for one in five;
  - `single-rows` for one `single` row in ten, in the order of `candidates.md`.

What the samples gave:

- **Code files:**
  - `pi/package/extensions/index.ts`;
  - `lib/session-handoff/admission.mjs`;
  - `lib/openspec-runtime/bash-init.sh`;
  - `bin/agent-action-tools.mjs`;
  - `lib/agent-action-runtime/governance-family.mjs`;
  - `lib/integrate.mjs`.
- **Steps:**
  - `change.complete/owner-acceptance`;
  - `change.complete/ready-to-archive`;
  - `review.dispose/correction-reach`;
  - `idea.intent/read-context`;
  - `change.propose/review-meaning`;
  - `change.execute/plan-executable`;
  - `idea.research/conduct-here`;
  - `idea.research/delegate-research`.
- **Row samples:**

  | File | Offset | Rows |
  |---|---|---|
  | `steps.md` | 8 | 23 rows, M9 to M229 |
  | `code-behaviours.md` | 5 | 25 rows, K6 to K246 |
  | `code-observers.md` | 5 | 8 rows, O6 to O76 |
  | `tests.md` | 0 | 42 rows, T1 to T411 |
  | `facts-needed.md` | 3 | FN4, FN9, FN14, FN19, FN24, FN29, FN34, FN39 |
  | `single` rows | 0 | 31 rows: M4, M18, M33, M55, M87, M109, M140, M163, M179, M217, FN34, K191, K193, K246, K159, K190, T106, T116, T126, T153, T171, T182, T202, T212, T225, T239, T297, T327, T397, T407, T417 |

## 1. Units, mechanical

`node openspec/changes/account-for-mechanics-and-code/bin/mechanics-inventory.mjs --check join`, run once at `4a92f5d5`:

```text
check join at 4a92f5d5 (base 9c653ade); rows that need a home: 998

## steps: ok

## facts: ok

## code: ok

## tests: ok

## join: ok

## held: ok

## scope: ok
exit 0
```

Every mechanical check passes. The other row counts agree with the 998:

- steps 231;
- facts 43;
- code behaviours 247;
- code parts 57;
- tests 417;
- `X` rows 3;
- `candidates.md` 998.

No item comes from part 1.

## 2. What the lists cannot hold

### Code files

| File | Read in full | Guards, refusals, limits or state reads that no `K` or `O` row carries |
|---|---|---|
| `pi/package/extensions/index.ts` | yes | **A1.** `envelopeFor` (`:150-176`) decides to force a fresh context from three states: awaiting the first delivery, a missing projection, and a failed delivery (`:158-164`). No `K` row states this rule. O1 lists the reads, not the decision, and P11's `K` column (K22, K45) does not carry it either.<br>**A2.** A prepared delivery that was never projected marks the history as uncertain (`:296`). No row carries this.<br>Checked and carried: the attempt-file validation (`:494-544`) by K36, with its causes and both size limits; the native-entry filter (`:166-168`) by K111 and O26. |
| `lib/session-handoff/admission.mjs` | yes | **A3.** An unreadable or unparseable admission config file is refused, with the detail `path:code` (`:39-40`). K153 names only a bad key or variable. |
| `lib/openspec-runtime/bash-init.sh` | yes | None. K119 carries the file. |
| `bin/agent-action-tools.mjs` | yes | None. K197 and K198 carry it. |
| `lib/agent-action-runtime/governance-family.mjs` | yes | **A4.** Rule references are deduplicated by `path#anchor` before they are rendered (`:28`). K76 to K78 do not state this. |
| `lib/integrate.mjs` | yes | None. K135 to K139 and O38 carry the guards and reads. Part 4 has one gap in O38's wording (A28). |

### Steps

| Step | Source | Fixed-procedure reads or writes that no `M` row carries |
|---|---|---|
| `change.complete/owner-acceptance` | `drafts/complete.md:24-38` | **A5.** The read of the earlier acceptance entry's results, so that only an unmet item is asked again (`:30`).<br>**A6.** The routed owner questions: reading the routed blocker's options, and writing `pre-integration check: waived` with the tree id when the owner waives the check (`:35`).<br>**A7.** M62 lists the acceptance entry's fields but not the realized answer that the step writes into it. |
| `change.complete/ready-to-archive` | `drafts/complete.md:42-52` | **A8.** The spec comparison (`:44-45`): the deltas against the accepted specs, the scenario sets, the design's statement of spec impact, and the change's metadata.<br>**A9.** Incoming links into the change folder, and executable dependencies on its paths (`:48`).<br>**A10.** The drift read: what changed on the default branch since the base, and whether that change belongs to the change (`:50`).<br>**A11.** After a recorded stop, reading the earlier run's effects (`:51`). M226 carries only the archived-ledger read. |
| `review.dispose/correction-reach` | `drafts/review.md:218-223` | **A12.** Each disposition line records the reach, class, coverage, set of affected surfaces and authority of the finding (`:218`, `:223`). No `M` row carries this write. M93 belongs to `verify-each-finding`. M94 and M230 cover only the round count. M92 covers the read of the execution approval. |
| `idea.intent/read-context` | `framework.md:170` | None. M1 to M4 carry it. |
| `idea.research/conduct-here` | `framework.md:252` | **A13.** The read of each question's budget and stop condition from the research plan. |
| `idea.research/delegate-research` | `framework.md:255` | None. |
| `change.propose/review-meaning` | `framework.md:433-437` | **A14.** The step's `Against:` reads (the proposal and the design) and the change folder's name. M36 carries only the `Produces:` write. The same pattern recurs in M21, M79 and M89: each lists a review step's write but not its `Against:` reads. |
| `change.execute/plan-executable` | `drafts/execute.md:28` | **A15.** Marking the blocker as a safety escalation, and keeping the observation in the evidence. |

## 3. Rows against sources

What was checked:

- **`steps.md`.** 23 rows; each source passage was opened.
- **`code-behaviours.md`.** 25 rows, read against the code. K6, K26, K46, K56, K116, K166, K236 and K246 were checked clause by clause.
- **`code-observers.md`.** 8 rows.
- **`tests.md`.** 42 rows.
  - A throwaway script checked that every quoted literal is in the named test file.
  - The only misses are literals that the tests build, such as `'continue-' + mode`.
  - T71, T101, T201, T231, T261 and T321 were read in full.
- **`code-parts.md`.** All 57 rows. A script checked each line range against its file and each name against its range. No problems.

Rows that say more than the source, or leave out one of its conditions:

- **A16.** M69 leaves out two conditions of `openspec-archive` (`drafts/complete.md:268`): skipping the spec update happens only on the exact decision the step's text names, and validation is never skipped.
- **A17.** M129 (`drafts/routing.md:104`) leaves out "with the owner's words, when the owner agrees".
- **A18.** M209 (`drafts/sessions.md:660`) leaves out the passage's status "Documented, not proven here".
- **A19.** O16 cites `facts.mjs:212` for combining `session.binding`. The code does it at `facts.mjs:205`.
- **A20.** In seven `P` rows (P1, P8, P9, P11, P14, P21 and P24), the `K` column lists rows that *use* the part, not rows that carry its behaviour. P11 (`envelopeFor`) lists K22 and K45, and neither states the fresh-context rule (A1).

Checked with no finding:

- the other sampled step rows;
- every sampled `K` row;
- every sampled `T` row.

M139 names helper `admission` where the source says "the action command checks admission". `helpers.md:7` defines `admission` as that check (`framework.md:2385`), so this is not an overstatement.

## 4. Facts

### Facts that `facts-needed.md` lacks

These are for the eight steps and every step of `change.complete`:

- **A21.** The results of the earlier acceptance entry (`drafts/complete.md:30`).
- **A22.** Whether the difference since the delivery commit is records only (`drafts/complete.md:43`).
- **A23.** Whether a spec path the change touches has changed on the default branch since the practice archive (`drafts/complete.md:72`, a "Blocked if" condition).
- **A24.** The recorded execution approval of the plan, which `correction-reach` reads (`drafts/review.md:218`).
- **A25.** That the change exists only at its archive location (`drafts/complete.md:62`).
- **A26.** That the last item of the sequence is not dropped (`drafts/complete.md:32`). It can be derived from FN5.

One more finding:

- **A27.** FN11 (current commit) cites `drafts/complete.md:43`, but its "Read by" column omits M64 (`ready-to-archive`).

### One `FN` row in five: can each named `O` row supply the fact?

| FN | `O` rows named in `candidates.md` | Result |
|---|---|---|
| FN4 | none | Consistent. No `O` row reads spec text for a step. |
| FN9 | none | Consistent. `code-observers.md` has no match for "follow-up". |
| FN14 | O38, O36, O65 | O38 supplies the default tip. The ancestry test it relies on (`integrate.mjs:128`) is not in O38's row (**A28**). O36 tests ancestry only for local branches. O65 supplies the fact only through O38. |
| FN19 | none | Consistent. There are no matches for "trailer" or `git log`. |
| FN24 | O46 | Supplies the model pair (`profiles.mjs:62`, `:76`). |
| FN29 | O46 | Supplies the `launch-approval` setting and its default (`profiles.mjs:62`, `:76`). |
| FN34 | none | Consistent. |
| FN39 | none | Consistent. |

## 5. The replay

`replay.md` replays tool calls 1 to 51 of the Change Complete run of `draft-execute-workflow` on 2026-11-09 against the drafted `change.complete` (six steps) and the inventory. The session file was present and readable.

- **Rows.** The run took 51 tool calls, which make 39 replay rows.
  - 19 were by hand.
  - 8 called a helper.
  - 2 were failure codes.
  - 10 used a fact.
- **Steps.** Every step of `change.complete` except `resolve-before-archive` occurs. That step had nothing to resolve in this run.
- **Carried.** 28 rows. 11 rows hold a `GAP`.
- **Failure codes hit.** There were exactly two:
  - `osgk-native-bash-overlap-unsupported` (RP6, carried by K28 and T279);
  - `osgk-native-timeout` (RP14, carried by K44).
- **Pre-integration check.** The check before the archive is RP29. The check on the merged tree after the archive is RP35 and RP36.

The gaps:

- **A29.** The cost record's session mapping (RP10, RP12, RP13, RP15, RP16 and RP17). No step of `change.complete` writes a cost record. To find the session file of each agent id, the run needed the Paseo agent records under `~/.paseo/agents/` (their persisted native handle). `paseo inspect` gave no file, and a search of the Paseo data folder timed out. FN23 names O57 and O48:
  - O57 reads a reviewer's text log, not a session file.
  - O48 reads only the calling session.
  - The third candidate, `osgk session read`, is not built.
- **A30.** Building the merged tree after the archive (RP35). The run built the tree by hand with `git merge-tree --write-tree`, made a throwaway two-parent commit, and then ran `integration-check` on it (RP36; the skill describes this at `.agents/skills/osgk-change-complete/SKILL.md:447-451`). M72 names only the check. K245 builds a merged tree, but only inside the practice archive.
- **The drift read (RP19).** This gap is A10, with the fact of A23.
- **Incoming links (RP22).** This gap is A9.
- **The metadata and spec-impact reads (RP24).** This gap is A8.
- **A31.** The check of what the completion commit may contain (RP33). Before committing, the run checked that only the change folder and the roadmap were staged.

The replay also found a missed candidate, A32 in part 6. The run archived through the kit's pinned OpenSpec entry, `bin/openspec-native.mjs archive` (RP30). `helpers.md:29` lists `command:openspec-archive` as "not built".

## 6. Candidates

### One `single` row in ten

31 rows were checked against the design text and the code.

- **Missed candidates.** One row has one: A33.
- **Wrong labels.** One row is labelled `single` wrongly: A34.
- **The others.** These hold:
  - M140 and M18 go to the record template.
  - M217 reads uncommitted follow-up files under H-A1d-1.
  - M179's `framework` home includes the route's writes, which covers "in the route's commit" (`drafts/sessions.md:164`).
  - FN34 has no `O` row.
  - The `T` rows follow single helpers, or are `outside-conversion` (T171).

The findings:

- **A33.** M109 (`drafts/complete.md:175-180`, archived-change limits) is `single` `not-mechanical`, with the reason "names no read or write". But the limits are guards on writes: never archive again or unarchive, and never edit acceptance or review records. A credible candidate is a refusal in `command:admission` or `command:openspec-archive`. Today's K103 already admits an archived change only for named entries.
- **A34.** T116 is `single`, but it names three helpers (`integrate`, `branch-cleanup` and `session`), while its own reason says "only that helper".

### Missed candidates in open rows

- **A32.** M69, M115 and M116 (archiving) list `command:openspec-archive` as "not built". Today's kit archives through `bin/openspec-native.mjs archive` (K222, O73), and the replay used it (RP30). That is a credible `kit-command` candidate for these rows.
- **A35.** K28 (the overlap refusal) and K29 (unreadable Pi settings) give the drop reason "the Bash tool exists to carry the confirmation". K44 (the timeout) gives the binding's drop reason (`drafts/routing.md:720`, `:722`). None of these rows weighs that these guards act on every Bash call, not only on confirmations. The replay hit K28 and K44 (RP6, RP14). A credible candidate is a row of the Pi adapter table (`drafts/sessions.md:631`), as harness behaviour.

### Open rows with `none found`

There are 78 such rows. Each group's places looked in were judged as follows:

| Rows | Places looked in | Judgment |
|---|---|---|
| K6 to K17 (12) | `runtime.md`, `drafts/routing.md`, `drafts/sessions.md`, `framework.md`, for a binding guard | Right places. The drafts' mapping files hold the binding's held items and were not searched (part of A37). |
| K18, K20 to K23, K25, K26 (7) | `runtime.md`, `drafts/sessions.md`, for session start, fork and compaction | Mostly right. The Pi adapter table's kit sources (Pi's own session documentation, cited from `drafts/sessions.md:631`) were not searched (part of A37). |
| K30, K31, K65 (3) | `runtime.md`, for failure delivery into the context | Right. |
| K24 (1) | `runtime.md` | Too narrow. `drafts/routing.md:9` (named in the brief) is the nearer passage (part of A37). |
| K27 to K29 (3) | `runtime.md`, `drafts/sessions.md` | Right places, but the drop reason is wrong for K28 and K29 (A35). |
| K59 to K113, 30 rows of the action runtime | The commands the design defines (`units.md:141-170`) | Right. |
| K114 (1) | The design text, for CR LF | Right. |
| K119 to K125, K196, K222 (9) | `runtime.md` only | Wrong places. The design text names "the kit's exact-version runtime entry" in `openspec-archive` (`drafts/complete.md:268`), and `openspec-preflight` "resolves the exact runtime" (`framework.md:2556`). Neither was weighed (**A36**). |
| K2, K3, K116, K118 (4) | `runtime.md`; the Pi table version | Right. |
| K117 (1) | Points to H-M79 | Right. |
| K153, K162, K177, K184 (4) | The five drafts, for a Linux-only or `PASEO_HOST` limit | Right places. Part 7 has a problem with K153's meaning (A43). |
| P29, P30 (2) | The nine operations | Right. |
| K1 (1) | "runtime-guard: none found", with no place named | Not judgeable (part of A37). |

## 7. Held items

`drafts/mechanics.mapping.md` holds 85 candidate items, H-M1 to H-M85. For each item, the checks were:

- does its target exist as named;
- is its text in the shape of `schema/action-schema.md`;
- does it carry its rows without adding meaning;
- does it hold a note that is not rule text.

Items are grouped where every answer is the same.

| Items | Target exists | Shape | Carries rows without adding meaning | Note that is not rule text |
|---|---|---|---|---|
| H-M1 to H-M15, H-M21, H-M36, H-M37 (step rewrites) | Yes. Every named action, step and item was found. | No (**A38**). `Ref:` names H items and new helpers (`H9`, `H17` to `H22`) that are in no catalogue. Schema check 9 (`schema/action-schema.md:493`) requires every `Ref` to resolve. `Produces:` reads "the entry its prose names", which is not a catalogue entry (check 4, `:486`). | Yes, but each lists every candidate home, so the text is a menu, not a step. | Yes (A38). Row ids such as "(M1, M2, M3, M4)" sit inside the text. |
| H-M14, H-M15, H-M21 | Yes | Their kind is "a step rewrite", but the targets are information items (**A50**). | Yes | As A38. |
| H-M16, H-M22, H-M39 to H-M46, H-M59, H-M60 (additions to a command) | Yes | Yes: one sentence in a Definition. Some name new helpers (A38). | Yes | Row ids in the text (A38). |
| H-M23, H-M58 | Yes | Yes | No (**A39**). Each is circular. `openspec-archive` "reads and writes only through helper `openspec-archive`", and `session` "only through helper `session`". The word "only" adds an exclusivity that no row states. | Row ids in the text. |
| H-M17 to H-M20, H-M24 to H-M35, H-M47 to H-M57 (rule statement additions) | Yes | Yes: one sentence after the Statement. Some name new helpers (A38). | Yes | Row ids in the text (A38). |
| H-M38 | Yes | Yes | Yes | Row ids in the text. |
| H-M61 to H-M64 | Their targets are other held items or mapping rows (`drafts/routing.mapping.md:320`, `drafts/execute.mapping.md:72`, `drafts/complete.mapping.md:68`, `drafts/review.mapping.md:133`), not design text (**A45**). | H-M61 calls H-A1d-1 and H14 "helpers" (A45). | Yes | Row ids in the text. |
| H-M65 | Yes (`framework.md:2245`) | Yes | Yes | Yes (**A44**). The text continues: "The candidates differ on who reads it…". That is a planning note. |
| H-M66, H-M67, H-M69 to H-M73 | Yes | Yes | Yes | No |
| H-M68 | Yes (`drafts/routing.md:322`) | Yes | Yes | Yes (A44): "If the planner keeps `not-a-fact`…". |
| H-M74 | Yes (`drafts/review.md:349`) | Yes | Yes | Yes (A44): "If the planner keeps `not-a-fact`…". |
| H-M75 | No (**A40**). The target is "a new rule after `routing.focus`" in `framework.md`, but `routing.focus` is not in `framework.md` (it is at `drafts/routing.md:480`). | No (A40). The Statement is "the text of `MAIN_PROGRESS_GUIDANCE` (`index.ts:18`)": a pointer to code, not rule text. | Not judgeable, because the text is not stated. | No |
| H-M76 | Yes, but the item first names `runtime.md` and says it is not adopted. | Yes | No (**A41**). K5's recovery classes belong to the extension's confirmation failures. The text gives them to "every `osgk` command that fails". | No |
| H-M77 | Yes (`drafts/routing.md:685`) | Yes | No (**A42**). The text gives two refusals: a target that does not exist, and an action that is not admitted. Its rows K32 and K33 classify failure details, and K56 resolves the entry and placement. The text carries none of these. | No |
| H-M78 | Yes (`framework.md:2385`) | Yes | Partly (**A49**). It names change markers only. K100 also reads roadmap and improvement markers, and K102 refuses partial or unavailable sources. | No |
| H-M79 | Yes (`drafts/sessions.md:627`) | No (**A46**). The row has three cells, but the Pi table has five columns (`:631`). | Yes | No |
| H-M80 | Yes ("a paragraph" in the commands section) | Yes | Yes | Partly (A44). It cross-refers to "the item 'Recovery classes'", which is another held item, not design text. |
| H-M81 | Yes | Partly (**A47**). A new command without the `Effects:` and `Kit source:` fields that the drafted commands carry (`drafts/complete.md:259-275`). | Yes | No |
| H-M82 | Yes (`framework.md:2556`) | Yes | Yes | No |
| H-M83 | Yes (`framework.md:2539`) | Yes | Partly (**A48**). "Reports a file with mixed line endings" is weaker than the tested behaviour: the practice archive *blocks* with `mixed-line-endings` and does not run the declared check (T225). | No |
| H-M84 | Yes (`drafts/sessions.md:688`) | Yes | No (**A43**). K153 is the memory admission of a session start: cost, reserve and pressure limit. On a platform other than Linux it returns `skipped`; it does not refuse. The text carries K153 as a host limit and drops its meaning. | No |
| H-M85 | Yes (`drafts/sessions.md:462`) | Yes | Yes | Yes (A44). "(Each clause stands only for the K rows the planner keeps.)" is a planning note. |

## 8. Balance

This part was written before `opinions.md` was read. All 32 questions of `brief.md` were checked:

- every option gives evidence for and against, and what follows (a script counted the three parts of every option);
- the order of the options follows the row's vocabulary, as the brief states.

The findings by question:

| Q | Leaning, weighting or missing fact |
|---|---|
| Q1, Q3, Q4, Q5, Q7, Q11, Q12, Q13, Q16, Q17, Q26, Q29, Q30, Q31 | None found. |
| Q2 | Missing fact (**A55**). The replay shows the recovery class `retry-safe` leading the agent to rerun alone (RP6, RP7). That is evidence for keeping the recovery classes. |
| Q6 | Leans toward drop (**A51**). The facts and the drop option say "the Bash tool exists to carry the confirmation". They omit K28 (the overlap refusal) and K29 (the settings refusal), and K44's timeout, which acts on every Bash call. The replay hit two of these (RP6, RP14). "An unsupported Pi fails later and less clearly" is an unmarked prediction (**A53**, `brief.md:204`). |
| Q8 | "Without it there is no way to install v2" is stated as fact, with no source (A53). |
| Q9 | Missing fact. `drafts/complete.md:268` names "the kit's exact-version runtime entry", which supports the helper option (A36). The brief also omits that today's archive runs through that entry (A32). |
| Q10 | "Windows checkouts would fail the comparison" is an unmarked prediction (A53, `brief.md:293`). |
| Q14 | "Today's labels are what works in daily use" is an unsourced claim used as evidence (**A52**). |
| Q15, Q16 | Locators without a file (`:617`, `:473`) make the evidence hard to check (**A54**). |
| Q18 | "Most of these parts are proven in daily use" is an unsourced claim (A52, `brief.md:503`). |
| Q19 to Q21, Q23 to Q25 | Thin evidence against two homes (A54). Against `h-new` the whole case is "new". Against `framework` the brief says "none found", although part 2 found review and record steps whose reads the record template does not carry (A14). In Q25, the `kit-command` option finds nothing against `branch-cleanup`, although Q15 records a conflict in it. |
| Q22 | Leans toward `kit-command` (A52). Its only evidence for is "proven in daily use" (`brief.md:596`), with no source. The `design-command` option counts `openspec-archive` as "not built" and omits today's `openspec-native.mjs archive` (A32). The facts omit the reads of A8 and A9. |
| Q27 | Missing fact (A55). The replay needed Paseo's agent records to map agent ids to session files (RP15), and no `O` row reads them (A29). |
| Q28 | "An agent reading records can miscount; that is why H9 exists" is an unmarked judgment (A53). |
| Q32 | Missing fact (A55). The replay used roadmap content protection, H16, at RP19 and RP26, but the brief lists H16 among the items "no row names" without saying so. |

Opinions and preferences outside a marked opinion section:

- **`brief.md`.** The claims and predictions at A52 and A53.
- **`for-owner.md`, parts 1 to 3.** "Checks proven in daily use" (`for-owner.md:76`, A52), and "Windows checkouts would fail text comparisons" (`:68`, A53).
- **`candidates.md`.** No preference words were found by a search for "should", "better", "best", "recommend", "prefer", "likely", "probably" and "clearly". Its drop reasons quote passages.
- **`helpers.md`.** None found by the same search.

**After reading `opinions.md`.** Yes: opinions appear outside it. Four of its views reappear in `brief.md` or `for-owner.md`, unmarked, as evidence:

| View in `opinions.md` | Where it reappears unmarked | Item |
|---|---|---|
| Q18 and Q22: "proven" | `brief.md:402`, `:503` and `:596`; `for-owner.md:76` | A52 |
| Q8: no route to install | `brief.md:247` | A53 |
| Q28: counting is where an agent goes wrong | `brief.md:747` | A53 |
| Q6: the Bash bridge exists only for the confirmation | Stated as a fact in `for-owner.md:53` and in the facts of Q6 | A51, A56 |

No opinion was found in `candidates.md` or `helpers.md`.

## 9. The owner sheet, read alone

Only parts 1 to 3 of `for-owner.md` were read for this part:

- "What was counted";
- "What is asked of you";
- "What is not known".

The counts in part 1 add up: 231 + 43 + 247 + 57 + 417 + 3 = 998. So do the 18 questions that involve the owner (Q1 to Q18).

### Can each item be answered from the sheet alone?

| Item | Answerable from the sheet alone? | What is missing |
|---|---|---|
| Drop 1 (Q1) | Yes | Nothing. It is the only item with an explicit "Question for you". |
| Drop 2 (Q2) | Partly | No question is asked. Keeping the recovery classes alone, without the checks, is not offered as a choice. "Frame" and "cutover" are not explained. |
| Drop 3 (Q3) | Partly | "Decision (M4)" is not explained, and it looks like the row id M4. The owner is not told whether to answer now or wait for A6b. |
| Drop 4 (Q4) | Partly | "Target", "frame" and `admission` are not explained. |
| Drop 5 (Q5) | Yes | It does not say what the guidance says. |
| Drop 6 (Q6) | No (**A56**) | "The Bash tool exists only for the confirmation" is not accurate. The tool also refuses overlapping calls and enforces the timeout (K28, K44), and the replay hit both. The owner would weigh the drop on a false premise. |
| Drop 7 (Q7) | Partly | "The one action they serve" is not named. |
| Drop 8 (Q8) | Yes | Whether installation is in scope is listed as not known. |
| Drop 9 (Q9) | Yes | It does not say that today's archive also runs through the pinned entry (A32). |
| Drop 10 (Q10) | Yes | Nothing. |
| Drop 11 (Q11) | Yes | Nothing. |
| Drop 12 (Q18, Q13) | Partly | Two decisions share one item: the helper's checks and the Linux host limit. The host limit's row, K153, is a memory admission, not a host check (A43). |
| Drop 13 (Q17) | Partly | "`label` operation" and "kit extension" are not explained. |
| Gap 1 (Q12) | No (**A57**) | No question and no choice: it does not say what the owner approves (returning the parts to A6b, or dropping them). |
| Gap 2 (Q13) | No (A57) | As gap 1. It also states no loss. |
| Conflict 1 (Q14) | No (A57) | It states the two sides and the loss, but no question and no options. |
| Conflict 2 (Q15) | No (A57) | No loss, no question and no options. |
| Conflict 3 (Q16) | No (A57) | It states a loss but no question. |

Two more findings:

- **A58.** Only drop 1 states a question. Drops 2 to 13 leave the owner to infer that the question is "approve the drop?".
- **A60.** "What is not known" lists Q28 ("execution stop"), which none of the sheet's items asks about. The sheet also uses "M4" for a design decision while the inventory uses M4 as a row id.

### Terms the sheet does not explain (A59)

- frame;
- frame confirmation;
- provenance;
- entry;
- target;
- cutover;
- session label;
- `label` operation;
- kit extension;
- `admission`;
- `osgk session` and "the nine operations" (counted but not listed);
- A4b;
- A6b (glossed only as "the session design");
- planner;
- decision M4;
- live check;
- reserve reminder rule;
- instruction file;
- action runtime;
- "the one action";
- Paseo;
- launcher;
- model pair;
- workspace;
- statuses;
- per-request hooks;
- recording an invocation;
- poll;
- reviewer dispatch;
- pinned OpenSpec version;
- runtime store;
- execution stop.

## 10. List of items

Each item has one severity:

- **Material:** a read, write, guard, fact or statement whose absence or error would change a procedure, a safety check or a decision.
- **Minor:** a dropped qualifier, a wrong locator, a fact that another row can supply, or a presentation fault.

| Item | Severity | Kind | Locator | Finding |
|---|---|---|---|---|
| A1 | material | missing row | `.openspec-kit/pi/package/extensions/index.ts:158-164`; P11 | No `K` row states when the extension forces a fresh context: awaiting the first delivery, a missing projection, or a failed delivery. |
| A2 | minor | missing row | `.openspec-kit/pi/package/extensions/index.ts:296` | No row says that a prepared delivery that was never projected marks the history as uncertain. |
| A3 | minor | missing row | `.openspec-kit/lib/session-handoff/admission.mjs:39-40`; K153 | K153 omits the refusal of an unreadable or unparseable admission config file. |
| A4 | minor | missing row | `.openspec-kit/lib/agent-action-runtime/governance-family.mjs:28`; K76 to K78 | No row says that rule references are deduplicated by `path#anchor`. |
| A5 | material | missing row | `drafts/complete.md:30`; M60 to M63 | `owner-acceptance` reads the earlier acceptance entry's results, and no `M` row carries that read. |
| A6 | material | missing row | `drafts/complete.md:35` | No `M` row carries the routed owner questions: the read of the blocker's options, and the write of `pre-integration check: waived`. |
| A7 | minor | wrong row | M62; `drafts/complete.md:24-38` | M62 leaves out the realized answer written into the acceptance entry. |
| A8 | material | missing row | `drafts/complete.md:44-45`; RP24 | No `M` row carries the spec comparison of `ready-to-archive` (deltas, scenario sets, spec-impact statement, metadata). |
| A9 | material | missing row | `drafts/complete.md:48`; RP22 | No `M` row carries the read of incoming links and executable dependencies. |
| A10 | minor | missing row | `drafts/complete.md:50`; RP19 | No `M` row carries the drift read against the default branch. |
| A11 | minor | wrong row | M226; `drafts/complete.md:51` | M226 carries only part of reading an earlier run's effects after a recorded stop. |
| A12 | material | missing row | `drafts/review.md:218`, `:223` | No `M` row carries the per-line disposition output of `correction-reach` (reach, class, coverage, affected surfaces, authority). |
| A13 | minor | missing row | `framework.md:252` | No `M` row carries `conduct-here`'s read of each question's budget and stop condition. |
| A14 | material | missing row | `framework.md:433-437`; M36, M21, M79, M89 | Review steps' `Against:` reads, and the change folder's name, are not carried. The rows hold only the `Produces:` write. |
| A15 | minor | missing row | `drafts/execute.md:28` | No `M` row carries `plan-executable` marking a safety escalation and keeping the observation in the evidence. |
| A16 | minor | wrong row | M69; `drafts/complete.md:268` | M69 drops two conditions: the spec update is skipped only on an exact decision, and validation is never skipped. |
| A17 | minor | wrong row | M129; `drafts/routing.md:104` | M129 drops "with the owner's words, when the owner agrees". |
| A18 | minor | wrong row | M209; `drafts/sessions.md:660` | M209 drops "Documented, not proven here". |
| A19 | minor | wrong row | O16 | The locator `facts.mjs:212` should be `facts.mjs:205`. |
| A20 | minor | wrong row | P1, P8, P9, P11, P14, P21, P24 | The `K` column lists rows that use the part, not rows that carry its behaviour. |
| A21 | material | fact | `drafts/complete.md:30` | `facts-needed.md` lacks the fact "the earlier acceptance entry's results". |
| A22 | material | fact | `drafts/complete.md:43` | `facts-needed.md` lacks the fact "the difference since the delivery commit is records only". |
| A23 | material | fact | `drafts/complete.md:72`; RP19 | `facts-needed.md` lacks the fact "a spec path the change touches changed on the default branch since the practice archive". |
| A24 | material | fact | `drafts/review.md:218` | `facts-needed.md` lacks the fact "the recorded execution approval of the plan". |
| A25 | minor | fact | `drafts/complete.md:62` | `facts-needed.md` lacks the fact "the change exists only at its archive location". |
| A26 | minor | fact | `drafts/complete.md:32`; FN5 | `facts-needed.md` lacks the fact "the sequence's last item is not dropped"; it can be derived from FN5. |
| A27 | minor | wrong row | FN11 | FN11's "Read by" omits M64, though the row cites `drafts/complete.md:43`. |
| A28 | minor | observer | O38; `.openspec-kit/lib/integrate.mjs:128`; FN14 | O38 supplies the default tip. Its row does not state the ancestry test that FN14 also needs. |
| A29 | material | replay gap | `replay.md` RP10, RP12, RP13, RP15 to RP17; FN23, O48, O57 | Mapping agent ids to Pi session files for the cost record needed Paseo's agent records. No row or step carries this, and no `O` row reads those records. |
| A30 | material | replay gap | `replay.md` RP35; M72, K245; `.agents/skills/osgk-change-complete/SKILL.md:447-451` | No row carries building the merged tree for the check after the archive. M72 names only the check. |
| A31 | minor | replay gap | `replay.md` RP33; M111 | No row carries the check of what the completion commit may contain. |
| A32 | material | missed candidate | M69, M115, M116; K222, O73; `helpers.md:29`; `replay.md` RP30 | Today's `bin/openspec-native.mjs archive` is a credible `kit-command` candidate. `helpers.md` lists the archive command as "not built". |
| A33 | material | missed candidate | M109; `drafts/complete.md:175-180` | The archived-change limits are guards on writes. `command:admission` or `command:openspec-archive` is a credible candidate, and the row is marked `single`. |
| A34 | minor | wrong row | T116 | T116 is marked `single`, but it names three helpers. |
| A35 | material | missed candidate | K28, K29, K44; `drafts/sessions.md:631`; `replay.md` RP6, RP14 | The drop reasons ignore that these guards act on every Bash call. A Pi adapter row is a credible candidate. |
| A36 | material | missed candidate | K119 to K125, K196, K222; `drafts/complete.md:268`, `framework.md:2556` | The search looked only in `runtime.md`. Two design passages name the exact-version runtime entry. |
| A37 | minor | missed candidate | K6 to K18, K20 to K26, K1 | Some `none found` searches left out nearby places: the mapping files, the Pi table's sources, and `drafts/routing.md:9`. K1 names no place at all. |
| A38 | material | held item | `drafts/mechanics.mapping.md`: the step rewrites, and every item from H-M1 to H-M64 that names an H helper; `schema/action-schema.md:486`, `:493` | Two problems:<br>- `Ref:` names helpers that are in no catalogue, and `Produces:` names no entry, which breaks schema checks 4 and 9.<br>- The text carries row ids and lists every candidate home. |
| A39 | material | held item | H-M23, H-M58 | Each says that a command reads and writes "only through" itself. That is circular, and "only" adds a limit that no row states. |
| A40 | material | held item | H-M75; `drafts/routing.md:480` | The target is "after `routing.focus`" in `framework.md`, which has no such rule. The Statement points to code instead of stating text. |
| A41 | material | held item | H-M76; K5 | The text extends the extension's recovery classes to every `osgk` command. |
| A42 | material | held item | H-M77; K32, K33, K56 | The text does not carry K32, K33 or K56. |
| A43 | material | held item | H-M84; K153; brief Q13 | K153 checks memory before a session starts, and is skipped on platforms other than Linux. The text turns it into a refusal by host. |
| A44 | material | held item | H-M65, H-M68, H-M74, H-M80, H-M85 | The item text holds planning notes and cross-references to other held items. |
| A45 | minor | held item | H-M61 to H-M64 | Two problems:<br>- The targets are held items or mapping rows, not design text.<br>- H-M61 calls H items "helpers". |
| A46 | minor | held item | H-M79; `drafts/sessions.md:631` | The row has three cells, but the table has five columns. |
| A47 | minor | held item | H-M81; `drafts/complete.md:259-275` | The new command lacks the `Effects:` and `Kit source:` fields. |
| A48 | minor | held item | H-M83; T225 | "Reports" understates the behaviour: the practice archive blocks on mixed line endings. |
| A49 | minor | held item | H-M78; K100, K102 | The text omits roadmap and improvement markers, and the refusal of a partial source. |
| A50 | minor | held item | H-M14, H-M15, H-M21 | The kind is "step rewrite", but the targets are information items. |
| A51 | material | balance | `brief.md` Q6 (`:181-207`) | The case for dropping rests on "the Bash tool exists to carry the confirmation". It omits K28, K29 and K44, and the replay hits. |
| A52 | material | balance | `brief.md:402`, `:503`, `:596`; `for-owner.md:76` | "Proven in daily use" is unsourced and unmarked. It is an opinion from `opinions.md` used as evidence, and it weights Q22 toward `kit-command`. |
| A53 | minor | balance | `brief.md:204`, `:247`, `:293`, `:747`; `for-owner.md:68` | Predictions and judgments are stated as facts, without a source or an opinion mark. |
| A54 | minor | balance | `brief.md` Q15, Q16, Q19 to Q25 | Locators without a file, thin evidence against `h-new`, "none found" against `framework` despite A14, and against `kit-command` despite Q15. |
| A55 | minor | balance | `brief.md` Q2, Q27, Q32 | Facts from the replay that bear on these questions are missing: RP6, RP7, RP15, RP19 and RP26. |
| A56 | material | owner sheet | `for-owner.md:53` (drop 6) | The sheet states a false premise: the Bash tool does more than carry the confirmation. |
| A57 | material | owner sheet | `for-owner.md:84-104` (gaps 1 and 2, conflicts 1 to 3) | These items give no question and no options, and two give no loss. The owner cannot answer them from the sheet. |
| A58 | minor | owner sheet | `for-owner.md:34-82` (drops 2 to 13) | No explicit question is asked, and drop 12 joins two decisions. |
| A59 | minor | owner sheet | `for-owner.md:1-116` | 32 terms are not explained; part 9 lists them. |
| A60 | minor | owner sheet | `for-owner.md:116`, `:41` | "Not known" cites Q28, which no item asks about. "M4" collides with a row id. |

**Counts:** 60 items: 28 material and 32 minor.

| Kind | Items | Material | Minor |
|---|---|---|---|
| missing row | 13 | 7 | 6 |
| wrong row | 9 | 0 | 9 |
| fact | 6 | 4 | 2 |
| observer | 1 | 0 | 1 |
| replay gap | 3 | 2 | 1 |
| missed candidate | 5 | 4 | 1 |
| held item | 13 | 7 | 6 |
| balance | 5 | 2 | 3 |
| owner sheet | 5 | 2 | 3 |
| scope | 0 | 0 | 0 |

No scope item was found: the scope check of part 1 passed, and this sitting changes only `audit.md`, `replay.md` and `progress.md`.
