# Retired-material sweep (task 7.2)

This sweep reads the material that the retirement would archive, and lists what
a kept idea would otherwise lose: a requirement, a lesson or an open question
that no kept idea or `action-framework` roadmap item already states.
It proposes candidates only. It changes no draft and no roadmap (design D8).
Task 7.3 confirms or drops each one; task 7.4 applies the accepted ones.

**How to read an entry.**

- **Quote** is verbatim from the source file. Only line wraps and Markdown
  list or quote markers are collapsed. A script checked every quote against its
  source file (see the end of this file).
- **Target** is one of the four kept ideas: `action-framework` (its items L,
  O1, O2, O3, H, V, or its list "Not yet assigned after cutover"),
  `guard-bulk-rewrite-commands`, `domain-packs` or
  `optimize-harness-context-compaction`.
- **Part** says whether the candidate is an item, a decision or an open
  question of the target.
- "In the roadmap" below means `roadmaps/action-framework/roadmap.md` as read
  for this sweep.

**Coverage limit (read this first).** The conversion workspace is about 12 MB
(`roadmaps/action-framework-conversion/workspace/`). I did not read it in full.
I read its entry files and the files that hold open items, and searched the rest
by keyword. "Sources read" lists exactly what I read and what I only searched.
The ledgers, distillations, drafts and mapping files are the mapping evidence
behind the adopted `framework.md`; I treat them as adopted, not as a source of
open items, because `HANDOFF.md` section c and the adoption owner sheet list
every item the owner left open. A reader who wants to check that assumption
should start with the "Not read" list at the end.

## A. Candidates for `action-framework`, item L (live tests and test rules)

### S1. Rules with numbers and automatic checks

- **Target:** `action-framework`, item L; part: decision.
- **Source:** `roadmaps/test-suite-standards/roadmap.md`
- **Quote:** Qualitative proportionality rules already existed and did not prevent this, so the rules here have numbers and automatic checks.
- **Why:** Item L says it "states how it meets or replaces the interim test-run budget" in `docs/testing.md`. That budget is six qualitative-plus-numeric limits. This is the reason the numbers were added in v1 and the evidence that wording alone failed. Without it, L can re-derive a prose-only rule. Four more points of that roadmap's 2026-11-15 review are the causes the numbers answer: no limit to stop local decisions, heavier whole-world tests as the answer to wrong-place defects, reviews that only add tests, and "run once" becoming three to six runs.

### S2. Budgets that proved meaningful, and failure reporting

- **Target:** `action-framework`, item L; part: decision.
- **Source:** `roadmaps/test-suite-standards/roadmap.md`
- **Quote:** only lane wall-clock time and per-test timeouts proved meaningful as budgets (summed file-time shares were missed or waived each time); naming failures in the last output lines plus a kept full log turned failed checks into named causes.
- **Why:** L reports cost per run and per batch and prints "a cost line". This says which budget measures survive contact with real work and that a run should name its failures in its last lines and keep a full log. L's "Counts and cost" bullet and the interim budget rule 2 (10 minutes per command) do not state either.

### S3. Concurrent heavy runs on one host fail by timeout

- **Target:** `action-framework`, item L; part: open question.
- **Source:** `roadmaps/test-suite-standards/roadmap.md`
- **Quote:** Test runs from different checkouts on this 4-CPU host overlapped: two integration checks for `fix-cancellation-test-race-and-failure-logging` failed with file timeouts at load averages of 6.5 to 8
- **Why:** The roadmap has no word about concurrent runs, and v2 live batches (L) and test runs will share this host with other sessions. Open question for L: does a batch need a one-at-a-time rule for heavy runs (v1 chose `flock` on one host-wide file, heavy runs only, per-group holds, waiting never counted against a time limit), or does the "preflight refuses to start" list gain a load check? The retired roadmap's Item 3f also records that a hand-wrapped `flock` on a single-file run queued behind a 12 to 34 minute holder, so any rule must say which runs take it. Item 5b of that roadmap proposed CI as the long-term answer; see S7.

### S4. Starting and checking a run from outside the session

- **Target:** `action-framework`, item L; part: open question.
- **Source:** `roadmaps/test-suite-standards/roadmap.md`
- **Quote:** Concerns: the run must be fully detached so agent-tool process cleanup does not kill it
- **Why:** L's "run command" must be started, left to run, and read later (a paid dagster-etl live proof took 1.46 hours; see the live-check packet's evidence). The retired roadmap's first future idea is the same shape: a helper to start a run, do other work, and check whether it is waiting, running (with the age of its last output), passed or failed. Its two concerns carry over to L's run command: detachment, and new instructions with live checks of agent behaviour. Its rule for a stuck holder also carries: "Never kill a holder automatically", an agent judges progress from the log and kills only a truly stalled one.

### S5. Test selection must fall back to the full run

- **Target:** `action-framework`, item L; part: open question.
- **Source:** `improvements/archive/2026-11-30-area-based-test-selection/improvement.md`
- **Quote:** Any area mapping must never let a change pass without running the tests that cover the changed paths. The fallback is always the full suite.
- **Why:** The owner cut the packet, and v2 chose targeted runs per task (interim budget rule 1), with the practice archive running the declared check. What the retirement would lose is the one invariant that makes any selection safe, and its open points: whether selection reads the diff against the default branch or against the last passing tree, where reuse records live, and how a reused pass is reported. Also the Dagster ETL precedent: "Passes are recorded and keyed on the clean checked tree." Weak candidate: carry it only if L wants to say how it treats selection. The packet's own revisit condition is "if the suite becomes fast enough that three full runs cost little".

### S6. Proportion, decidability and the spend ladder

- **Target:** `action-framework`, item L; part: decision.
- **Source:** `improvements/archive/2026-11-30-live-check-design-lessons/improvement.md`
- **Quote:** Any proof that costs paid model time or more than a few minutes climbs a ladder, and each rung must pass before the next one is paid for
- **Why:** The disposition says the packet was "adopted into the action-framework idea, item L", and L names it as "the main input". L's text keeps the K3 lessons but not these. Missing from L, each with its lesson number in the packet: the ladder (free checks, a model-free rehearsal, the smallest paid probe, then one counted run under a watchdog; 20); decidability before any paid run, "state which result means yes and which means no", with comparable arms (18); a proportionate route, where a low-risk change to agent instructions defaults to a bounded real-use observation (17); Plan Review asks what the cheapest first failure is and which apparatus could be removed (21); and measured sources with a checker tested on real dry-run output (22). Ask 7.3 to treat these as one candidate and take or drop it whole.

### S7. "Invalid (setup)" against L's "no run is set aside by a rule"

- **Target:** `action-framework`, item L; part: open question.
- **Source:** `improvements/archive/2026-11-30-live-check-design-lessons/improvement.md`
- **Quote:** A run spoiled by its setup is recorded as **invalid (setup)**, never as a product failure or a pass.
- **Why:** L (owner, 2026-11-29) says "No run is set aside by a rule: a reader may flag one only with a reason and a quote, and it stays listed." Lesson 23 and lesson 28 (triage before scoring) are the opposite default and the packet shows they came from real losses (an attempt that found the fault and reproduced 1,799 of 1,799 rows was scored as a failure). The two can be reconciled (a reader flags a run invalid, with a quote, and it stays listed), but L must say so. This is a conflict the owner should see, not a gap to fill silently.

### S8. Calibrate limits, judge the outcome, stop only for death and safety

- **Target:** `action-framework`, item L; part: decision.
- **Source:** `improvements/archive/2026-11-30-live-check-design-lessons/improvement.md`
- **Quote:** Every time limit and threshold is set from a measured baseline (for example a prior real run), at about three times the expected time.
- **Why:** L says each batch has "its count, model, cost cap and stop rule" but gives no rule for choosing the stop. Lessons 26, 27 and 30 give one: limits at about three times a measured baseline; pass criteria name the result and treat process steps as observations; automatic stops only for a generous wall-clock backstop and real safety events, never for activity heuristics or regex over agent prose. The packet records a 5-minute "first action" stop that failed every smoke when the real run took about 14 minutes to its first call. L's "A stop names what each session is waiting on" does not replace it.

### S9. Reset with an independent review after two runs that do not decide

- **Target:** `action-framework`, item L; part: decision.
- **Source:** `improvements/archive/2026-11-30-live-check-design-lessons/improvement.md`
- **Quote:** After two consecutive counted or smoke runs that do not decide the question, stop tuning.
- **Why:** L is written to stop the K3 loop of tuning and re-running, but states no stopping point for the method itself. Lessons 32 and 33 add one: decide the fallback only with an "invalid (setup)" outcome and a setup that passed the free rungs, and after two non-deciding runs commission an isolated review of the method, changing one variable at a time and not switching models while the method is in doubt. The dagster-etl change that produced it passed first time in 628 s after dropping most of the apparatus.

### S10. A clean environment and cleanup for live runs

- **Target:** `action-framework`, item L; part: item (preflight and cleanup list).
- **Source:** `improvements/archive/2026-11-30-live-check-design-lessons/improvement.md`
- **Quote:** Start the test agent in a clean environment (for example `env -i` keeping only `HOME`, `PATH`, `LANG` and `TERM`), with no path to the real checkout, and verify both before counted runs.
- **Why:** L's preflight list refuses a wrong kit commit, a wrong commit order, an open name and a changed provider. It has no environment leak check, which the packet records as an apparatus defect (inherited `PASEO_*` and `OSGK_*` variables led agents to the real change and plan), and no cleanup step for scratch projects, workspaces and agents ("confirm with `paseo project ls` and `paseo ls` that nothing remains"). v2 live runs will use the same Paseo adapter, so both apply.

## B. Candidates for `action-framework`, items O3, H, O2 and the unassigned list

### S11. Escalation counts the same unresolved issue

- **Target:** `action-framework`, item O3; part: decision (boundary).
- **Source:** `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`
- **Quote:** Escalation should only occur when the same issue comes up and is not resolved multiple times. Not for each new issue that comes up. The assessment should be situational.
- **Why:** O3 says it chooses "configured profiles" and "escalate[s] on bounded triggers, without unapproved jumps in tier", and notes the retired roadmap "was cut on 2026-11-30 and replaced by this item". That roadmap's ladder is what the cut loses: retry on the same model up to a set number of times, then the next tier, then ask the owner; counts, tiers and threshold as settings with a project overlay; and "No automatic difficulty detection" as a boundary (O3's text has automatic assessment by stakes, so this conflicts and the owner should choose). The quote is the owner's own wording of 2026-10-16 and is not in O3.

### S12. No setting covers authority

- **Target:** `action-framework`, item O3; part: decision (boundary).
- **Source:** `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`
- **Quote:** No setting covers authority. Protected meaning, human acceptance, publication and any other authority requirement stay with the owner.
- **Why:** Whatever O3 lets an agent decide (model, level, escalation, launch without asking), this bounds it. The same roadmap defines `never-ask` as "never ask me": the agent routes and escalates sessions on its own judgment, and authority decisions are never covered. O3 states "unapproved jumps in tier" but no authority line. v2's `routing.*` rules may already hold this; 7.3 should check before accepting.

### S13. The inbox: one list of everything waiting on the owner

- **Target:** `action-framework`, list "Not yet assigned after cutover"; part: open question.
- **Source:** `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`
- **Quote:** Every question or approval that any session is waiting on appears in one list. The owner's reply reaches the session that asked, word for word. Nothing waits silently.
- **Why:** The action-framework roadmap says "Later work moves to the owner-configured models roadmap. The session graph, panel, inbox and escalation, the isolated-review tuning ... come after cutover" and lists "C8 (the session graph, control panel and inbox)" as moved. Cutting that roadmap leaves no home for the inbox. Interim position to carry with it: until the inbox exists, the planner session carries worker questions and the owner's answers quoted exactly, with workers returning blocked and not waiting (the simplest-design review's question 4, in `roadmaps/action-framework-conversion/evidence/2026-11-15-simplest-design-review.md`). The owner's wish to answer "without being inside the agent loop" is the reason for the item.

### S14. The session graph and control panel

- **Target:** `action-framework`, list "Not yet assigned after cutover"; part: open question.
- **Source:** `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`
- **Quote:** The panel only displays and relays; the ledgers and route commits stay the record.
- **Why:** Same loss as S13. The retired item 7 is one view of all governed work (every target with its sessions, parent links, roles, models and what each waits on), with a first step "the Paseo panel spike": can a Paseo plugin list sessions grouped by target, mark one waiting, and relay a typed answer word for word, and installing a plugin "runs trusted, unsandboxed code in the Paseo daemon and needs the owner's approval". The conversion owner sheet for sessions (`roadmaps/action-framework-conversion/workspace/conversion/sessions/for-owner.md`) says "The full control panel ... stays with its later item, after cutover, and is not designed here", and that the owner's messages on the panel are "recorded word for word for that item".

### S15. Is isolated review worth its cost?

- **Target:** `action-framework`, list "Not yet assigned after cutover" (or O1, which may touch `review.isolation`); part: open question.
- **Source:** `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`
- **Quote:** Does an isolated `review.worker` find what an in-context review misses often enough to justify its cost at Focused rigor and above?
- **Why:** The roadmap lists "the draft's B4 (whether isolated review is worth its cost)" as moved after cutover; it is in no remaining item. Retired item 8 keeps the shape of the answer: on real plans and deliveries, compare material findings, tokens and time of in-context and isolated reviews, and keep the gate if isolation finds material issues at an agreed rate. It needs L's method to run. Change only the `review.isolation` gate.

### S16. A launch must fit the host's memory

- **Target:** `action-framework`, item H or the unassigned list; part: open question.
- **Source:** `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`
- **Quote:** A session launch must not push the host beyond its memory capacity, and a session that has handed off with no remaining work is closed (archived in Paseo).
- **Why:** Delivered in v1 as `session-memory-admission` after the host ran out of memory repeatedly; the delivered rule refuses a launch when available memory minus one session's expected cost falls below a reserve, when pressure is high, or when a concurrent-session cap is reached. v2's session interface lists "a host with too little memory" as a limit (`openspec-kit2/framework.md`, "Limits") but states no reserve, cap or closing rule, and v1's launch helper retires at cutover. Open assumption from the source: whether archiving in Paseo returns the session's memory was to be verified by that change.

### S17. Resuming and closing job workers

- **Target:** `action-framework`, item H; part: open question.
- **Source:** `improvements/archive/2026-11-30-title-close-and-resume-job-workers/improvement.md`
- **Quote:** A route sends a new task file to an existing idle worker of the same work identity, instead of starting a new one.
- **Why:** Item H says "its substance belongs here" but states the substance only as moving each use of v1's session launcher. The packet's substance is three requests with rules: sessions titled by role (K1); a replaced worker closed only when its labels prove it belongs to the work identity, it is in the same workspace, is idle and not archived, and is not the caller (K2); and resume only when the plan basis, the worker pair and the context size are unchanged and the worker is idle (K3). dagster-etl carries three stopgaps (S1 to S3) that H would retire, and its S2 uses `paseo stop` and `paseo archive` outside the kit's session rules, with the owner's interim approval. The packet's own request to confirm that use conflicts with the kit's session rules is still unanswered.

### S18. A line-ending policy for projects that install the kit

- **Target:** `action-framework`, item H; part: open question.
- **Source:** `improvements/archive/2026-11-30-cross-platform-line-endings/improvement.md`
- **Quote:** Offer option A at install or upgrade, with a preview and owner approval, including the separate renormalize commit.
- **Why:** v1 had a policy for its own repository (`* text=auto eol=lf`, CRLF for `.cmd` and `.bat`) and none for installed projects; the installer on Windows can write CRLF files, which the packet names as a likely source of mixed endings. H writes a procedure that installs v2 into other projects, so it either offers the policy or records why not. The packet puts the priority low while the owner is not using OSGK on Windows. Several v2 modules mention CRLF patterns (a keyword search matched `check-complete.mjs`, `records.mjs` and `yaml.mjs`, among others); I did not check whether they share one reader, which was the packet's option B.

### S19. Text equivalence is not byte integrity

- **Target:** `action-framework`, item H; part: open question.
- **Source:** `improvements/archive/2026-11-30-cross-platform-line-endings/improvement.md`
- **Quote:** Future work must distinguish text equivalence from exact managed-byte integrity and preserve genuine-drift detection.
- **Why:** If v2 recognises its installed files by exact bytes, a converted checkout reports drift; the packet reproduced this on Linux with `core.autocrlf=true`. Whether v2's install manifest comparison has the same property is a question for H's "refuses while a change is in flight" command. Also in the same packet: upgrade can write a mixed ending into `AGENTS.md`. Drop if 7.3 finds v2 compares normalised text.

### S20. Moving an active change under a new sequence

- **Target:** `action-framework`, item O2 (`plan.shape`); part: open question.
- **Source:** `roadmaps/action-framework-conversion/roadmap.md`
- **Quote:** moving an active change under a new sequence (A6a's held item H-X2), an open question for the runtime's idea-relationship build.
- **Why:** The same open question is now written only inside item R2a (Done), under Boundaries, as "left for after cutover; R2a does not design it". An open question sitting in a finished item is easy to lose. O2's `plan.shape` decides single change or sequence and is the natural owner. The adoption owner sheet (`workspace/conversion/adoption/for-owner.md`, AD124) also records "moving an active change under a new sequence is not designed", with an interim rule I read only in part.

### S21. One more CI result, decided from numbers

- **Target:** `action-framework`, list "Not yet assigned after cutover"; part: open question.
- **Source:** `roadmaps/test-suite-standards/roadmap.md`
- **Quote:** what the lifecycle does when the local and CI results disagree.
- **Why:** Item 5b was the only open item of that roadmap. Its two decisions were: whether to run CI on a branch pushed before integration (which touches the publication policy) or on `main` only, and this one. Report-only CI (5a) measured 204.4 s for the change lane on a 2-CPU hosted runner, against a 120 s budget. I did not find CI in v2’s design. Weak candidate, because the owner cut the roadmap and v2's checks differ from v1's; carry it only as a note so a later "add CI" is not re-derived. Rejected options it recorded: a self-hosted runner on this VPS, `act`, a local Forgejo or Gitea, and a separate test machine.

## C. Candidates for the other three ideas

### S22. A semantic check may add a stop and never remove one

- **Target:** `guard-bulk-rewrite-commands`; part: open question (if a semantic check is ever added to option 3, the optional hook).
- **Source:** `improvements/archive/2026-11-30-add-bounded-cheap-classifier/improvement.md`
- **Quote:** A semantic decision may add a stop, warning, or confirmation requirement. It may never remove an approval, sandbox, deterministic prohibition, authority gate, or other restriction that otherwise applies.
- **Why:** The guard idea starts from a deterministic rule (note `git status`, give tools only owned paths, restore only exact paths). Its third option is an optional pre-tool hook that refuses directory-wide fixers and bare `git checkout --`. The cut classifier packet is the only place that states what any smarter check may and may not do: advisory only, deterministic first, shadow mode before blocking, absence never makes the kit unusable, and it is "defense in depth". Carry as one open question: "does the hook ever use a classifier, and under which invariant".

### S23. Guarding one tool surface is not a boundary

- **Target:** `guard-bulk-rewrite-commands`; part: open question.
- **Source:** `improvements/archive/2026-11-30-add-bounded-cheap-classifier/improvement.md`
- **Quote:** Its own observations also show why this cannot be treated as a complete security boundary: an agent may route an effect through another tool surface if only one path is guarded.
- **Why:** The guard idea's option 3 would block a command in a hook. The lesson applies directly: a hook on Bash does not stop the same rewrite through an editor tool or a script, so the owned-path check (option 2, at progress points and before the checkpoint) is the backstop, not the hook. The idea's own text says hooks are "harness-specific and outside the Kit's control"; this adds a reason.

### S24. Avoid ingesting content, not only compact it

- **Target:** `optimize-harness-context-compaction`; part: open question.
- **Source:** `improvements/archive/2026-11-30-add-bounded-cheap-classifier/improvement.md`
- **Quote:** This proposal owns avoiding unnecessary primary-context ingestion and making small semantic judgments before the primary model needs the content.
- **Why:** The compaction idea has one lever: compact earlier. The classifier packet separates a second lever, keeping content out of the expensive context in the first place (a cheap scout returns paths and typed decisions and not the rejected files). Its rule if ever used: "The scout identifies where to look. It does not replace the source", and the primary agent must still read a file before editing, quoting or relying on it. The packet states that "Jev-driven compaction is outside this proposal", so the two do not overlap, and says a first proof should wait for cutover so it can be measured against the v2 scope check.

### S25. Measured cost: turns times context, not the model

- **Target:** `optimize-harness-context-compaction`; part: evidence (under "Context has a real usage cost"); also bears on `action-framework` item O3.
- **Source:** `roadmaps/action-framework-conversion/evidence/2026-11-09-s2-model-comparison.md`
- **Quote:** Cost follows turns × context size, not the model.
- **Why:** Measured in the conversion: two models did the same sitting for the same weighted tokens (5.85M and 5.86M) because the cheaper-per-turn model took twice the turns. Early compaction figures from the same file: Fable under a 400k limit used 0.032M weighted per turn against 0.046M before, "the limit works but does not prove it". Both are owner-run measurements on this setup, and the compaction idea's 150,000 threshold currently rests on external documentation. For O3: Opus 5.5 at high was not cheaper than Fable 5.1 at high on that work, and was judged lower in quality by both assessors (low confidence, one run each).

### S26. The mapping method is the pilot's method

- **Target:** `domain-packs`; part: open question.
- **Source:** `roadmaps/action-framework-conversion/conversion-process.md`
- **Quote:** Conversion maps every element that informs or drives agent behaviour to exactly one element of the action schema.
- **Why:** The idea's pilot is to "map an existing organisation's process and standards with the ledger method". That method (passes 1 to 5b, three sittings per workflow, an independent audit, a checker that cannot judge) and its evidence (models per sitting, the 2026-11-09 comparison, the checkers in `workspace/bin/`) live only in the conversion roadmap and its workspace, which this change archives. The idea should say where the method is kept (the archived folder, with `mapping-brief.md`, the canonical procedure) or what is carried out of it, or the pilot will not find it. Its three properties are coverage, fidelity and economy.

## Considered and not carried

Notable items I read and decided not to carry, each with the reason.

- **Domain-pack hygiene.** The three rules the domain-packs idea lists (keep
  OpenSpec and Git touchpoints inside commands, prefer role words, note
  generic or software in each rule's source) already cover what the
  conversion found; nothing carries.
- **`persist-isolated-review-results` (all of it).** The packet describes
  `.openspec-kit/lib/session-handoff/review.mjs`, which retires with v1. The
  one lesson that outlives the helper is "never replaced by re-running the
  review, and the agent must not report the result as lost until those sources
  are checked" (the 2026-11-04 incident: a 23 KB result found in the reviewer's
  Pi session file after a presiding agent kept only the last 6,000
  characters). I could not tell from `openspec-kit2/framework.md` whether
  `review.worker` writes its result to a ledger entry before its session ends.
  If it does, nothing carries; if not, it is a candidate for item O1 as an open
  question. Task 7.3 should check this one first. Not carried because I could
  not confirm the gap.
- **Persona contexts (long planner context, fresh executor).** Delivered in v1
  and now `sessions.planner` and `sessions.context` in v2; the closing note can
  say so.
- **Pi-native session creation, Paseo as display, "move things upstream".**
  These are principles of the action-framework conversion roadmap and runtime
  roadmap (`Move things upstream`, harness-neutral session interface) and are
  built in Sa and R.
- **Item 6 (Pi-native session creation, conditional).** Overtaken by runtime
  item B3 and R, as its own text says.
- **Test-suite items 1 to 4b, 3a2 and 3g.** Done in v1 and tied to v1 files
  (`scripts/test-rules.mjs`, `docs/testing.md`, the integration-check helper).
  Item 3g (one full run per change) already holds in v2: `change.execute`
  runs "the tests that cover what was changed" and the practice archive runs
  the declared check. Nothing is lost.
- **Test-suite "Host lock: future ideas" 2, 5, 6, 7 (inspectable holder,
  no-overlap proof, origin in the holder line, CPU priority).** Refinements of
  a lock that v2 does not have. S3 and S4 carry the two that bear on L.
- **Live-check lessons 1, 2, 12, 13 (model role, prompt as first message,
  scripted owner replies, real launches).** L's owner decision of 2026-11-30
  ("No simulated owner") replaces scripted replies, and the others are
  details of v1's `live-check` role and `paseo send` limit. L is planned as a
  change and can read the packet itself (L says so). Lessons 5, 6 and 9 are
  small and are better left to that planning.
- **Live-check lesson 34 (place captured records under `evidence/`).** A rule
  about v1's Change Complete archive helper, which retires.
- **Live-check lesson 10 (keep transcripts) against L's "Raw data outside
  Git".** The owner said in 2026-11-13 that committed session logs were
  acceptable; L's 2026-11-30 direction is the later one. Not carried.
- **Cross-platform line endings, options B and C, and the other LF-only
  readers.** They name v1 modules (`openspec-preflight.mjs`,
  `osgk-updater.mjs`, and others) that retire. S18 and S19 carry what H needs.
- **Classifier: Jev, OpenJev, local GPU, Codex hooks, privacy model,
  experiments A to E.** All specific to a model and backend the owner cut; the
  reconsideration conditions say to abandon it if native controls get simpler.
  S22 to S24 carry the three transferable rules only.
- **Per-message scope check as a classifier consumer.** The packet itself says
  the check "is built to work without this proposal"; v2 made it a static rule.
- **Conversion roadmap: "Track the kit as it moves", the drift registers, the
  mapping ledgers, distillations and audits.** They map v1 text to
  `framework.md`; v1 retires, and each drift item was settled in an item.
- **Conversion HANDOFF item 44 (a) to (f) and Q2 to Q11.** The roadmap's items
  W2, C1 and P already take the held Context words (Q10), the workers' drafted
  follow-ups (Q11), the label command and the live claims LC1, LC2 and LC4;
  Q2 to Q9 are dispositioned in item P. Nothing is lost.
- **Q1 note ("copied in full or referenced with a quick ability for the agent
  to retreive them on demand").** The roadmap's cards (W3, M3) read rules and
  facts on demand. I did not check that the specific nine session rules are
  covered; 7.3 may confirm.
- **Q14 state line ("not now") and the entry cases of every action.**
  Recorded by the owner as not wanted now; no later trigger was stated.
- **Windows support.** The owner deferred it; item H already says "Windows
  waits for its own work".
- **S2 model comparison, the assessors' reports.** I read the summary and cost
  tables only. The defects both assessors found in the Opus output are in the
  adopted `framework.md`; see S25 for the one finding that carries.
- **Review histories of the models roadmap and the test-suite roadmap.** They
  record approvals and review results of v1 roadmap edits; the closing note
  can link them.

## Counts

- Candidates listed: 26 (S1 to S26).
- By target idea: `action-framework` 21 (L: S1 to S10; O3: S11, S12; O2: S20;
  H: S17, S18, S19, S16 as H or unassigned; unassigned list: S13, S14, S15,
  S21), `guard-bulk-rewrite-commands` 2 (S22, S23),
  `optimize-harness-context-compaction` 2 (S24, S25), `domain-packs` 1 (S26).
- Weak candidates I would drop first: S5, S21, S19.
- Highest value, in my judgement: S7 (a conflict inside L), S11, S13 to S15
  (the retired roadmap's remaining items have no other home), and S6.

## Sources read

Read in full, or the parts named. Every path exists in this worktree at the
checkpoint named in the task.

**Change files**

- `openspec/changes/governed-cutover/design.md` (D7, D8 in full; headings of the rest)
- `openspec/changes/governed-cutover/proposal.md` ("Packet scan" section)
- `openspec/changes/governed-cutover/tasks.md` (tasks 7.1 to 7.6, by keyword)

**Retired roadmap: `roadmaps/test-suite-standards/`**

- `roadmaps/test-suite-standards/roadmap.md` (all)
- `roadmaps/test-suite-standards/review.md` (lines 1 to 200 and the section headings; the per-review records from "Improvement scan" on were not read)

**Retired roadmap: `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/`**

- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md` (all)
- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/review.md` (all)
- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/review-history/2026-10-23-persona-contexts-isolated-review.md` (first 3,500 characters)
- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/review-history/2026-10-28-action-framework-revision-review.md` (first 1,800 characters)
- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/references/2026-10-28-pre-action-framework-roadmap.md` (headings only)

**Retired roadmap: `roadmaps/action-framework-conversion/`**

- `roadmaps/action-framework-conversion/roadmap.md` (headings, "Supersedes", "The cutover line", "Principles", "Concurrency", A3 and "Completion")
- `roadmaps/action-framework-conversion/conversion-process.md` (first 60 lines)
- `roadmaps/action-framework-conversion/evidence/2026-11-09-s2-model-comparison.md` (all, cut to 500 characters a line)
- `roadmaps/action-framework-conversion/evidence/2026-11-15-simplest-design-review.md` (headings, section 1, section 3, section 4 and "Limits")
- `roadmaps/action-framework-conversion/workspace/README.md` (first 50 lines)
- `roadmaps/action-framework-conversion/workspace/HANDOFF.md` (section c, items 1 to 44, each cut to a few hundred characters; headings of the rest)
- `roadmaps/action-framework-conversion/workspace/conversion/adoption/README.md` (all)
- `roadmaps/action-framework-conversion/workspace/conversion/adoption/ops/30-open-points.md` (first 9,000 characters)
- `roadmaps/action-framework-conversion/workspace/conversion/adoption/for-owner.md` (lines 62 to 80 and 436 to 452, plus keyword lines)
- `roadmaps/action-framework-conversion/workspace/conversion/routing/for-owner.md` (Q14, lines 422 to 440)
- `roadmaps/action-framework-conversion/workspace/conversion/sessions/for-owner.md` (lines 110 to 125)
- `roadmaps/action-framework-conversion/workspace/STATUS.md` (lines 1060 to 1072 only)

**Retired packets (all under `improvements/archive/2026-11-30-<slug>/`)**

- `persist-isolated-review-results/improvement.md`, `evidence.md`, `disposition.md` (all)
- `add-bounded-cheap-classifier/improvement.md` (all), `disposition.md` (last lines), `support-brief.md` (headings and "Reconsideration conditions")
- `area-based-test-selection/improvement.md`, `disposition.md` (all)
- `cross-platform-line-endings/improvement.md` (all), `disposition.md` (lines 3 to 9 and the last line)
- `title-close-and-resume-job-workers/improvement.md` (all), `disposition.md` (lines 3 to 9 and the last line)
- `live-check-design-lessons/improvement.md`, `evidence.md` (all), `disposition.md` (lines 3 to 9 and the last line)

**Kept material read for comparison (not retired)**

- `roadmaps/action-framework/roadmap.md` (headings, items L, O3, H, V, R2a boundaries, C7b, and keyword hits)
- `improvements/archive/2026-11-30-guard-bulk-rewrite-commands/improvement.md` (all)
- `improvements/archive/2026-11-30-domain-packs/improvement.md` (first 30 and lines 140 to 185)
- `improvements/archive/2026-11-30-optimize-harness-context-compaction/improvement.md` (lines 11 to 29 and 265 to 292)
- `docs/testing.md` ("Test-run budget" section)
- `openspec-kit2/framework.md` (keyword lines only)

**Searched by keyword and not read**

- `roadmaps/action-framework-conversion/workspace/STATUS.md`, `HANDOFF.md`, and the `for-owner.md` files under `workspace/conversion/*/` for "after cutover", "not now", "later direction" and "waiting for".
- `roadmaps/action-framework-conversion/review.md` (keyword hits only).

## Not read

I did not read these, and no candidate relies on them. The roadmap's own
text says each one is adopted or retired history.

- `roadmaps/action-framework-conversion/evidence/2026-11-09-s2-model-comparison/assessor-1-report.md` and `assessor-2-report.md`
- `roadmaps/action-framework-conversion/review-history/` (all 3 files) and `review.md` (apart from keyword hits)
- `roadmaps/action-framework-conversion/workspace/history/adopted-drafts/` (all drafts, mapping files and templates)
- `roadmaps/action-framework-conversion/workspace/docs/`, `bin/`, `drafts.md`
- `roadmaps/action-framework-conversion/workspace/conversion/` except the five files named above: the ledgers (about 3.5 MB), distillations, mapping, audits, progress files, launch prompts, `adoption/ops/10-exact.md`, `20-placing.md`, `40-answers.md`, `60-corrections.md`, `adoption/register.md`, `sweep.md`, `decisions.md`, `units.md`, `hunks.md`
- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/review-history/` (11 of its 13 files) and the body of `references/2026-10-28-pre-action-framework-roadmap.md`
- `roadmaps/test-suite-standards/review.md` from "Improvement scan" onward
- `improvements/archive/2026-11-30-add-bounded-cheap-classifier/support-brief.md` (body)
