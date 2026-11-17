# Brief

Work session S4, 2026-11-17. This file lists the questions the planner decides for the mechanics inventory, with the evidence for each option. It decides nothing. Each question below has four parts: the question and the rows it decides, the facts with their locators, the options, and what is not known. Each option gives the evidence for it, the evidence against it, and what follows from choosing it. Options appear in the order of the row's vocabulary in `README.md` (design D3), so the order says nothing about weight.

Paths. `framework.md` is `openspec-kit2/framework.md`; `drafts/` is `roadmaps/action-framework-conversion/workspace/drafts/`; `roadmap.md` is `roadmaps/action-framework-conversion/roadmap.md`; `runtime.md` is `openspec-kit2/runtime.md`, cited only as evidence that the runtime already plans a behaviour. Code paths without a root are under `.openspec-kit/`. `H-M<n>` items are in `drafts/mechanics.mapping.md`.

## The questions

| Q | Question | Open rows |
|---|---|---|
| Q1 | Binding and per-message delivery: drop, or keep as rule or guard | 25 K |
| Q2 | Frame confirmation code: drop, or carry into `session-label` and the runtime | 50 K |
| Q3 | Footer: drop, or keep as a rule | 1 K |
| Q4 | Target qualification: drop with the frame, or carry into `admission` | 8 K |
| Q5 | Progress guidance: rule, runtime guard or drop | 1 K |
| Q6 | Pi extension load guards and Bash bridge | 9 K |
| Q7 | Guards of today's action runtime | 30 K |
| Q8 | Installer and updater | 26 K |
| Q9 | OpenSpec runtime selection and store | 9 K |
| Q10 | Line-ending tolerance | 1 K |
| Q11 | Local residue | 1 K |
| Q12 | Extension parts with a session-design gap | 23 P |
| Q13 | Paseo host limit and other session-design gaps | 4 K, 11 P |
| Q14 | Conflict: reading labels to find sessions | 5 K |
| Q15 | Conflict: preserving Paseo workspaces | 1 K |
| Q16 | Conflict: saved review state | 2 K |
| Q17 | Class of the extension's entry, imports and project check | 3 P |
| Q18 | Session-handoff checks and Paseo parts | 26 K, 20 P |
| Q19 | Steps: idea.intent, idea.research, research.execute, idea.propose-sequence | 10 M |
| Q20 | Steps: change.propose and change.write | 7 M |
| Q21 | Steps: change.execute and the worker | 13 M |
| Q22 | Steps: change.complete | 24 M |
| Q23 | Steps: the review actions | 16 M |
| Q24 | Steps: routing items and H-A1d-1 | 34 M |
| Q25 | Steps: session items | 34 M |
| Q26 | Facts the design defines: which observer | 5 FN |
| Q27 | Git and session facts with several observers | 14 FN |
| Q28 | Admission, record and review facts | 14 FN |
| Q29 | Tests of code with a drop candidate | 163 T |
| Q30 | Tests of session and workspace code | 94 T |
| Q31 | Tests of documents and of OpenSpec itself | 10 T |
| Q32 | The state of H1 to H16 | none |

**Rows marked `single`.** 304 of the 998 rows: 93 `M`, 10 `FN`, 48 `K`, 150 `T` and 3 `X`. A row is `single` only when the sources leave it one candidate, and its line in `candidates.md` says why no other applies. In practice:
- An `M` row is `single` when it has one candidate and the design text names that candidate, or the candidate is `framework` or `not-mechanical`.
- An `FN` row is `single` when no `O` row can supply the fact and the design defines one observer.
- A `K` row is `single` when a command the design defines states the behaviour in its Definition (13 commands, listed in the summary of `helpers.md`).
- A `T` row is `single` when every `K` row of the code under test has one helper candidate, or the test checks this repository's own tooling (`outside-conversion`).
- The three `X` rows are `single` because their vocabulary has one word.

No row with a candidate `drop`, `dropped`, `retired` or `gap-a6b` is `single`. The other 694 rows are `open`. The questions below decide them.

## Drops

### Q1 · Binding and per-message delivery: drop, or keep as a rule or a runtime guard

**Question.** Today's Pi extension binds each session to its confirmed frame, delivers the Governance instructions with each owner message, and reminds the agent within a turn. Does v2 drop this code, or keep part of it as a rule or a runtime guard? Rows: K6 to K26, K30, K31, K65, K78.

**Facts.**
- `drafts/routing.md:768` (A6): "The per-message delivery of instructions, the within-turn reminder and the session binding are not carried."
- `drafts/routing.md:492` (`routing.focus`): "Nothing is added to a message, nothing binds the session to a recorded context, and no tool is guarded."
- `roadmap.md:808-809`: the failure codes of the context binding "take one disposition, retired with the binding, when A6a retires it."
- `roadmap.md:41-43` (owner, 2026-10-28): "v2 keeps a per-message scope check and drops the session-integrity binding."
- `drafts/routing.md:519` (owner, 2026-11-15, "No per-message hook") is the kit source of `routing.focus`, which is later than the 2026-10-28 direction.
- `drafts/routing.md:521-524`: rule `routing.focus-reminder` is "held in reserve; not adopted (design D8: adopted only if the live check fails without it and passes with it)". K19 is the code closest to it.
- K24 (the loaded-rules check) has a near passage: `drafts/routing.md:9` names the text a session needs in its instruction file.
- No passage of `runtime.md` or of the drafts states a binding guard (searched for "binding", "per-message" and "reminder").

**Options.**
1. **rule.** Keep the reminder (K19) through `routing.focus-reminder`, or the loaded-rules check (K24) through the instruction file.
   - For: the reserve rule exists in the design text (`drafts/routing.md:521`).
   - Against: the rule is not adopted, and D8 adopts it only after a live check fails without it.
   - What follows: K19 and K24 wait for the live check; the other rows still need a disposition.
2. **runtime-guard.** The runtime keeps a per-message check.
   - For: `roadmap.md:41-43` asks for a per-message scope check.
   - Against: no passage of `runtime.md` plans one, and `drafts/routing.md:492` says nothing is added to a message.
   - What follows: the design needs a new passage, and the 2026-11-15 direction would need the owner to revisit it.
3. **drop.**
   - For: the passages at `drafts/routing.md:768` and `:492`, and the roadmap disposition at `roadmap.md:808-809`.
   - Against: a drop stands only on an owner answer or on a judgment that cites a direction the owner already gave (`README.md`); the two owner directions above differ on a per-message check.
   - What follows: the owner's sheet asks for the drop; tests T1 to T61 and others go with the code (Q29).

**Not known.** Whether the 2026-11-15 direction replaces the per-message scope check of 2026-10-28, or only the hook that carried it. Whether the live check of D8 has run.

### Q2 · Frame confirmation: drop, or carry into `session-label` and the runtime

**Question.** Today's `./osgk governance.confirm-frame` validates the frame's fields, records each confirmation as an `osgk.action` entry, and maps each failure to one of five recovery classes. At cutover the session label takes its place. Which of its checks does v2 keep? Rows: K5, K32 to K58, K79 to K87, K91, K94, K95, K110, K111, K197 to K199, K237 to K241.

**Facts.**
- `drafts/routing.md:720`: `session-label` "takes the place of `./osgk governance.confirm-frame` and the frame's fields at cutover".
- `drafts/routing.md:722`: "Cutover is a straight replacement: none of today's routing runs beside the actions."
- `drafts/routing.md:685` (`session-label`) states `show`, `set` and `clear` and none of the confirmation's checks: phases and causes from finite lists (K32), required facts (K50), the confirmation transport (K79), the action history (K110) and the generated outputs (K237 to K241).
- `runtime.md:41-45` names `governance.confirm-frame` as what "the existing runtime does today".
- K5 holds the recovery table. `roadmap.md:810-811` names "the recovery classes (`retry-safe`, `re-establish`, `new-session`, `owner-action`, `stop`)" as code that needs a home. No design passage states recovery classes.
- Held item H-M77 drafts the checks that `session-label` could keep. H-M76 drafts the recovery classes.

**Options.**
1. **helper.** `command:session-label` keeps chosen checks (H-M77); a command keeps the recovery classes (H-M76).
   - For: the label takes the frame's place, so its command is where a check of the target and action would sit.
   - Against: `drafts/routing.md:685` states no check, and most of these rows check fields that v2 does not have, such as mode, entry and provenance.
   - What follows: A4b adopts H-M77 and H-M76 as far as the planner keeps them; the helper list grows.
2. **runtime-guard.** The runtime keeps the recovery classes and the record checks.
   - For: `runtime.md:41-45` plans to reuse today's runtime.
   - Against: `runtime.md` is not design text, and no design passage states these guards.
   - What follows: the design needs a passage such as H-M76.
3. **drop.**
   - For: the passages at `drafts/routing.md:720` and `:722`.
   - Against: it needs an owner answer; the recovery classes are named by the roadmap as needing a home.
   - What follows: the confirmation's tests go with it (Q29).

**Not known.** Whether any v2 command reports a failure with a recovery class. The question applies to every helper, not only the label.

### Q3 · Footer: drop, or keep as a rule

**Question.** Today's footer check (K92) requires a footer in each reply. Does v2 keep a reply line? Row: K92.

**Facts.**
- `drafts/execute.mapping.md:138` records decision M4, which removed footers (D6).
- `drafts/routing.md:722`: none of today's routing runs beside the actions after cutover.
- Held item H-A6b-7 (`drafts/routing.mapping.md:326-331`) leaves it to A6b to decide whether a line the agent writes in each reply is kept, starting from the harness display.

**Options.**
1. **rule.** H-A6b-7 keeps a reply line.
   - For: the held item exists.
   - Against: A6b has not decided it.
   - What follows: K92 waits for A6b.
2. **drop.**
   - For: decision M4.
   - Against: it needs an owner answer; H-A6b-7 is still open.
   - What follows: the row closes before A6b decides.

**Not known.** A6b's decision on H-A6b-7.

### Q4 · Target qualification: drop with the frame, or carry into `admission`

**Question.** Today's runtime maps each entry to a target kind and checks the target's markers in the checkout and every worktree. Does `admission` keep these checks? Rows: K98 to K105.

**Facts.**
- `framework.md:2385` (`admission`) "checks that the current frame admits the action and the write (the target, the owner-authorized entry and the authority they rest on), reading the records". It names no markers.
- `drafts/routing.md:720` and `:722`: the frame is replaced at cutover.
- `command:target-creation-check` (`framework.md:2692`) checks a new target before it is created.
- Held item H-M78 drafts a sentence for `admission`.

**Options.**
1. **helper.** `admission` reads the markers (H-M78).
   - For: `admission` reads the records of the target, and the markers are how today's kit finds the target.
   - Against: v2 has no entry, so K98 (entry to kind) has nothing to map.
   - What follows: K99 to K105 move into `admission`; K98 still needs a disposition.
2. **drop.**
   - For: the frame is replaced.
   - Against: it needs an owner answer; `admission` still needs to find the target.
   - What follows: `admission` states its own reading when it is built.

**Not known.** How `admission` finds a target that has only an archive.

### Q5 · Progress guidance: rule, runtime guard or drop

**Question.** Today's extension appends `MAIN_PROGRESS_GUIDANCE` (`index.ts:18`) to the system prompt at each agent start. Where does it go? Rows: K4 (and the parts P2 and P4, Q12).

**Facts.**
- No design passage states the guidance (searched `framework.md`, the five drafts and `runtime.md` for "progress guidance" and `MAIN_PROGRESS_GUIDANCE`).
- `drafts/routing.md:492`: "Nothing is added to a message."
- Held item H-M75 drafts it as rule `routing.progress`.

**Options.**
1. **rule.** Stated once in the instruction file (H-M75).
   - For: the instruction file is read at session start.
   - Against: no design passage states it.
   - What follows: A4b adopts H-M75.
2. **runtime-guard.** The runtime adds it at each agent start.
   - For: that is what the code does today.
   - Against: it adds text to the prompt, which `routing.md:492` rules out for messages; the system prompt is not a message, and the drafts do not say whether that passage covers it.
   - What follows: the Pi adapter keeps a hook (P2, P4).
3. **drop.**
   - For: the design does not carry it.
   - Against: it needs an owner answer; the guidance shapes how agents report progress.
   - What follows: the text is lost at cutover.

**Not known.** Whether `routing.md:492` covers the system prompt.

### Q6 · Pi extension load guards and the Bash bridge

**Question.** Today's extension checks the Pi version and its own source when it loads, and registers a `bash` tool that carries the confirmation. What happens to them? Rows: K1, K2, K3, K27 to K29, K116 to K118.

**Facts.**
- `drafts/sessions.md:657` (Pi table, `label` row): `label` uses "a command or tool that a kit extension registers", so a kit extension stays.
- `drafts/sessions.md:629` names Pi 1.5.2 and states no minimum version.
- `bin/pi-compatibility-preflight.mjs` (K228) runs the version and source checks outside the extension today.
- `drafts/routing.md:492`: "no tool is guarded"; the Bash tool exists to carry the confirmation (K27, P18).
- K117 reads Pi's trust; only the native context reason (K97) uses it.
- Held item H-M79 drafts a Pi compatibility row for the Pi adapter.

**Options.**
1. **helper.** The Pi adapter keeps the version and source checks (H-M79); K1 stays as the entry of the extension that `label` needs.
   - For: `drafts/sessions.md:657`; today's preflight already does the checks.
   - Against: no design passage names a version guard.
   - What follows: the adapter row is added; the Bash bridge rows (K27 to K29) still need a disposition.
2. **runtime-guard.**
   - For: the guards run at load today.
   - Against: none found in `runtime.md`.
   - What follows: a new passage.
3. **drop.**
   - For: the Bash bridge and the binding go (`drafts/routing.md:492`, `:768`).
   - Against: it needs an owner answer; without a version check, an unsupported Pi fails later and less clearly.
   - What follows: tests of the extension go (Q29).

**Not known.** The minimum Pi version the v2 extension needs.

### Q7 · Guards of today's action runtime

**Question.** Today's action runtime loads action packages, validates paths, binds facts to suppliers, checks platform paths and records each invocation. Its registry holds one action, `governance.confirm-frame`. Which guards does v2's runtime keep? Rows: K59 to K64, K66 to K77, K88 to K90, K93, K96, K97, K106 to K109, K112, K113.

**Facts.**
- `runtime.md:3-5`: "There is one runtime: the kit's existing action runtime (command → observations → route → action → instructions + facts + rules + effects)". `runtime.md:24-25` plans "recording the invocation".
- `drafts/routing.md:720` and `:722`: the one action it runs today is replaced.
- No design passage states these guards (K59 unsafe action path, K70 the fact registry, K88 Windows path forms).
- Held item H-M80 drafts a paragraph "What the runtime checks".

**Options.**
1. **runtime-guard.** The runtime keeps them (H-M80).
   - For: `runtime.md` plans to reuse the existing runtime.
   - Against: `runtime.md` is not design text; the guards were written for one action.
   - What follows: A4b adopts H-M80; the guards' tests stay.
2. **drop.**
   - For: the action they serve is replaced.
   - Against: it needs an owner answer; path and platform guards apply to any action.
   - What follows: the runtime is rebuilt without them.

**Not known.** Which of these guards the v2 runtime reuses; the runtime work (`runtime.md`) has not said.

### Q8 · Installer and updater

**Question.** Today's kit installs and upgrades itself (`bin/osgk-updater.mjs`, `bin/osgk-upgrade.mjs`), writes the host's model-role file, and checks Pi after an upgrade. Does v2 name this? Rows: K160, K200 to K221, K223, K228, K231.

**Facts.**
- No design passage names installation, upgrade or release (searched `framework.md`, `runtime.md` and the five drafts for "install", "upgrade", "updater" and "release").
- The nearest passage is `framework.md:1970` ("never to an installed copy").
- Held item H-M81 drafts a helper `kit-update`.

**Options.**
1. **helper.** A kit helper outside the actions (H-M81).
   - For: the kit must still be installed.
   - Against: no design passage.
   - What follows: the helper list grows by one; the updater's tests stay.
2. **drop.**
   - For: the design does not name it.
   - Against: it needs an owner answer; without it there is no way to install v2.
   - What follows: installation is left to another roadmap item.

**Not known.** Whether installation is in the scope of this roadmap.

### Q9 · OpenSpec runtime selection and store

**Question.** Today's kit runs OpenSpec from a private store that `osgk runtime prepare` fills, with Windows handling and a Bash hook. Does `openspec-preflight` carry it? Rows: K119 to K125, K196, K222.

**Facts.**
- `framework.md:2556` (`openspec-preflight`) "Resolves the exact runtime and consumes `doctor --json`"; it names no store, preparation or Windows handling.
- No passage of `runtime.md` names them.
- Held item H-M82 drafts a sentence for `openspec-preflight`.

**Options.**
1. **helper.** `openspec-preflight` keeps them (H-M82).
   - For: "the exact runtime" needs somewhere to live.
   - Against: the store is not named.
   - What follows: A4b adopts H-M82.
2. **runtime-guard.**
   - For: the Bash hook (K119) runs for every command today.
   - Against: none found in `runtime.md`; the Bash bridge may go (Q6).
   - What follows: a new passage.
3. **drop.**
   - For: not named.
   - Against: it needs an owner answer; OpenSpec would run from `PATH`.
   - What follows: the pinned version is not enforced.

**Not known.** Whether v2 keeps a pinned OpenSpec version outside the preflight.

### Q10 · Line-ending tolerance

**Question.** Today's kit reads CR LF as LF and reports mixed line endings (K114). Where does that go? Row: K114.

**Facts.**
- `framework.md:2539` (`openspec-archive-rehearsal`) runs "the bounded whitespace policy"; it does not name line endings.
- No rule names CR LF.
- Held item H-M83 drafts one sentence.

**Options.**
1. **helper.** The rehearsal states it (H-M83).
   - For: the rehearsal is the command that compares text.
   - Against: other commands read text too.
   - What follows: one sentence in the Definition.
2. **drop.**
   - For: not named.
   - Against: it needs an owner answer; Windows checkouts would fail the comparison.
   - What follows: the line-ending tests go.

**Not known.** Whether any other v2 command compares text.

### Q11 · Local residue

**Question.** `lib/local-residue.mjs` decides whether a local branch can be removed from eight facts. No kit code imports it (P32). Row: K115.

**Facts.**
- `framework.md:2402` (`branch-cleanup`) "Acts only after verified integration: … clean worktree, no recovery artifacts, no other workspace needing the branch".
- S2 records that no kit code imports `lib/local-residue.mjs` (`code-parts.md`, P32).

**Options.**
1. **helper.** `branch-cleanup` carries the decision.
   - For: its Definition names some of the same facts.
   - Against: today's `branch-cleanup` does not use this file.
   - What follows: the facts are checked against the Definition.
2. **drop.**
   - For: the code is not used.
   - Against: it needs an owner answer.
   - What follows: its tests go (Q29).

**Not known.** Why the file is kept in the kit.

## Gaps for the session design

### Q12 · Extension parts with a session-design gap

**Question.** These parts of today's Pi extension inject text into, or read, each model request or tool call: the progress hook, the binding, the delivery, the failure messages and the Bash bridge. For each part: dropped, moved into an `osgk` command, kept in the Pi adapter, or returned to A6b's design as a gap? Rows: P2, P4, P6 to P26.

**Facts.**
- `drafts/sessions.md:470`: `osgk session` has nine operations: `start`, `branch`, `send`, `return`, `wait`, `read`, `find`, `label` and `close`. None of them injects text into, or reads, each model request.
- `drafts/routing.md:768` (A6) and `:492`: the delivery, reminder and binding are not carried, and no tool is guarded.
- `roadmap.md:804-805`: a part that fits no operation "is a gap returned to A6b's design".
- P6 to P8 and others carry the recovery classes and failure details; an `osgk` command could return those (Q2, H-M76).
- P18, P20 and P21 carry the Bash tool and its OpenSpec runtime hook; `osgk runtime exec` (K196) already runs OpenSpec with the project runtime.
- P11 reads the caller's reference, which `start` reads on its own (`drafts/sessions.md:710`).

**Options.**
1. **dropped.**
   - For: A6 and `routing.focus`.
   - Against: it needs an owner answer for each part.
   - What follows: the extension shrinks to what `label` needs (Q17).
2. **osgk-command.** For P6 to P8, P12, P14, P16, P17, P19, P22 to P26 (failure classes and details) and P18, P20, P21 (OpenSpec runtime).
   - For: the command returns its failure itself.
   - Against: it depends on Q2 and Q9.
   - What follows: these parts follow the answers to Q2 and Q9.
3. **pi-adapter.** For P11 (the caller's reference).
   - For: `start` reads it.
   - Against: only if the adapter needs the extension to read it.
   - What follows: one part stays in the adapter.
4. **gap-a6b.**
   - For: no operation does what the part does.
   - Against: the design chose not to have such an operation (`drafts/routing.md:492`).
   - What follows: A6b reopens per-request hooks; the list is in `drafts/mechanics.mapping.md`, "Gaps for the session design".

**Not known.** Whether A6b would accept a per-request operation.

### Q13 · Paseo host limit and other session-design gaps

**Question.** Today's helper runs Paseo only on the local Linux host and refuses when `PASEO_HOST` is set. Other Paseo parts make workspaces, record invocations, check pairs or resume polls. None of the nine operations does these things. Rows: K153, K162, K177, K184; P29, P30, P35 to P40, P43, P48, P54.

**Facts.**
- No design passage states a Linux-only or no-`PASEO_HOST` limit (searched the five drafts, `framework.md` and `runtime.md` for "Linux" and `PASEO_HOST`).
- `drafts/sessions.md:688` opens the Paseo adapter, and `:699` says "The adapter is not built: the runtime builds it from today's helper".
- `drafts/routing.md:770` (A7): today's helper handles launches only "Until roadmap item A6b designs them".
- P35 to P38 and P40 make workspaces. `drafts/sessions.md:739` (layout L5) says "the worktree has no workspace of its own: `worktree` makes it with Git", and `start` runs "in a named workspace" (`:705`).
- P29 and P30 record invocations. `runtime.md:24-25` plans "recording the invocation" without naming a session field.
- P39 checks whether a harness holds a worktree. Layout L6 (`drafts/sessions.md:740`) preserves such workspaces.
- P43 shows every profile's pair. `start` checks the pair with `paseo provider ls --json` (`:707`); showing pairs is `model-roles` (`framework.md:2505`).
- P54 resumes a poll from saved state. `drafts/sessions.md:473` keeps no session index.
- Held item H-M84 drafts the host limit.

**Options.**
1. **rule / runtime-guard / helper** (K rows). The adapter keeps the host limit (H-M84).
   - For: the limit exists because Paseo runs locally.
   - Against: the design keeps no host limit.
   - What follows: one sentence in the adapter's opening paragraph.
2. **retired / drop.**
   - For: A7 and `:699`.
   - Against: it needs an owner answer; without the limit, a remote Paseo would be called with local paths.
   - What follows: these parts end at cutover.
3. **paseo-adapter.** For P35 to P40, P43 and P54, each through the operation its candidate names.
   - For: the layouts and `start`'s workspace.
   - Against: making a workspace is not an operation.
   - What follows: the adapter's `start` makes the workspace.
4. **gap-a6b.**
   - For: no operation does it.
   - Against: the layouts may cover it.
   - What follows: A6b decides.

**Not known.** Whether `start` in "a named workspace" includes making it.

## Conflicts between the design and today's code

### Q14 · Conflict: reading labels to find sessions

**Question.** Today's helper finds planners and workers by Paseo labels and requires the same worktree. The design finds sessions from commits and never reads labels as the record. Which wins? Rows: K163, K168, K169, K175, K179.

**Facts.**
- `drafts/sessions.md:473`: a target's sessions are found "from the target's commits".
- `drafts/sessions.md:623`: "No adapter's titles, names or labels are ever read as the record".
- `drafts/sessions.md:717` (Paseo `return` row): "Under this design the planner session works in the primary checkout"; today's K168 requires the same cwd for a change route.
- The Paseo table keeps `paseo ls --json --label` only to list candidates.

**Options.**
1. **helper.** `session` `find` and `return` replace the label reading.
   - For: the design passages.
   - Against: today's labels are what works in daily use.
   - What follows: the label checks of K168 are rewritten around commits.
2. **drop.**
   - For: the design replaces them.
   - Against: it needs an owner answer.
   - What follows: today's label scheme ends at cutover.

**Not known.** How `find` handles a session with no commit yet.

### Q15 · Conflict: preserving Paseo workspaces

**Question.** Today's `branch-cleanup` lists Paseo workspaces to preserve them. The design says nothing depends on Paseo. Row: K132.

**Facts.**
- `framework.md:2402` (`branch-cleanup`): "Human-managed Paseo workspaces, their worktrees and held branches are reported and preserved".
- `drafts/sessions.md:617`: "Nothing in the design depends on Paseo".

**Options.**
1. **helper (`branch-cleanup`).**
   - For: its Definition names Paseo.
   - Against: `:617`.
   - What follows: the command calls Paseo.
2. **helper (`session`).** The check moves behind the adapter.
   - For: `:617`.
   - Against: no operation lists workspaces.
   - What follows: a gap for A6b (Q13).

**Not known.** Whether `framework.md:2402` was written before `:617`.

### Q16 · Conflict: saved review state

**Question.** Today's reviewer dispatch saves state so that a later call can poll again. The design keeps no index of sessions. Rows: K187, K188.

**Facts.**
- `framework.md:2641` (`reviewer-dispatch`) waits "within the ten-minute ceiling" and states no saved state.
- `drafts/sessions.md:473`: "The interface keeps no list or index of sessions"; saved review state is such a store.
- `session` `wait` and `read` with `sessions.waiting` let a caller wait again from the records.

**Options.**
1. **helper (`reviewer-dispatch`).**
   - For: today's behaviour.
   - Against: `:473`.
   - What follows: a store is kept.
2. **helper (`session`).**
   - For: `sessions.waiting`.
   - Against: not proven.
   - What follows: the state files go.
3. **drop.**
   - For: `:473`.
   - Against: it needs an owner answer.
   - What follows: a wait that times out is not resumed from saved state.

**Not known.** Whether a review that outlives the ceiling is found again from records.

## Extension part classes

### Q17 · Class of the extension's entry, imports and project check

**Question.** P1 (imports), P3 (project check) and P5 (entry). Rows: P1, P3, P5.

**Facts.**
- `drafts/sessions.md:657`: `label` uses "a command or tool that a kit extension registers".
- `bin/pi-compatibility-preflight.mjs` (K228) runs the project check outside the extension.
- Held item H-M79.

**Options.**
1. **dropped.**
   - For: the hooks they serve go.
   - Against: `label` needs an extension.
   - What follows: no kit extension.
2. **osgk-command** (P3).
   - For: the preflight exists.
   - Against: none found.
   - What follows: the check runs outside Pi.
3. **pi-adapter.**
   - For: `:657`.
   - Against: none found.
   - What follows: a minimal extension stays.

**Not known.** What the `label` tool needs from the extension API.

## Paseo part classes

### Q18 · Session-handoff checks and Paseo parts

**Question.** Today's session-handoff helper has many checks (launcher resolution, model pairs, workspace, labels, statuses) and Paseo parts. Which move behind `osgk session` through the Paseo adapter, and which retire? Rows: K144, K145, K148 to K152, K156 to K158, K164 to K167, K170 to K174, K176, K178, K180, K224 to K227; P27, P28, P31 to P34, P41, P42, P44 to P47, P49 to P53, P55 to P57.

**Facts.**
- `drafts/sessions.md:462` (`session`), `:694` (the proven code list) and `:699` ("the runtime builds it from today's helper").
- `drafts/routing.md:770` (A7): today's helper handles launches only until A6b designs them.
- The Paseo table marks operations "Proven by today's kit": `start` `:705-713`, `send` `:716`, `return` `:717`, `wait` `:718-720`, `read` `:721-722`, `close` `:728-729`.
- P56 and P57 are fixed text only and make no Paseo call (S2).
- Held item H-M85 drafts the checks `start`, `send` and `close` could keep.

**Options.**
1. **helper / paseo-adapter.** Each check or part moves behind the operation its candidate names.
   - For: the adapter is built from today's helper.
   - Against: the Definition of `session` states none of these checks.
   - What follows: A4b adopts H-M85 for the kept rows.
2. **drop / retired.**
   - For: A7.
   - Against: it needs an owner answer; most of these parts are proven in daily use.
   - What follows: the adapter is written anew.

**Not known.** Which of today's checks the runtime keeps when it builds the adapter.

## Steps

The seven step questions share one shape. A step or draft item spells out a read or write in prose. Its row lists every home that could carry it, and the planner keeps one home per row. The homes, in the order of the `M` vocabulary:

- `kit-command`: a command of today's kit.
- `design-command`: a command the design defines that the kit does not have yet.
- `fact`: the reading of a fact.
- `h-existing`: an H item of `docs/rule-mechanics.md`, or H-A1d-1.
- `h-new`: one of H17 to H22 in `helpers.md`.
- `framework`: the record template and the route's writes (`schema/action-schema.md:214`, `:258`, `:379`).
- `not-mechanical`: no fixed procedure.

Held items H-M1 to H-M64 hold the text a step would need to name its home. That text lists every candidate, and the planner's choice removes the rest.

What follows from each kind of choice is the same for every step question:
- **kit-command or design-command:** the step's `Ref:` names the command. A design command is built before cutover, and `helpers.md` lists it.
- **fact:** the step reads the fact, and the fact's `FN` row decides its observer (Q26 to Q28).
- **h-existing or h-new:** the H item is kept, or added to `docs/rule-mechanics.md`.
- **framework:** the step's `Produces:` names the entry, and nothing is built.
- **not-mechanical:** the prose stays as it is.

### Q19 · Steps: idea.intent, idea.research, research.execute, idea.propose-sequence

**Question.** Which home does each of these rows keep? Rows: M1, M2, M3, M7, M9, M12, M16, M20, M25, M231.

**Facts.**
- The 10 rows name 27 candidates: 13 `fact` (FN1 to FN5), 6 `design-command` (`openspec-show` 3, `follow-up` 2, `admission` 1), 4 `h-existing` (all H9), 2 `h-new` (H17) and 2 `framework`.
- Held items H-M1, H-M2 and H-M64.
- `framework.md:2245` to `:2315` define the facts the steps read.

**Options.**
1. **design-command.** `openspec-show` and `follow-up`. For: defined in `framework.md:2573` and `drafts/routing.md:648`. Against: neither is built. What follows: both are built.
2. **fact.** For: the facts are defined. Against: FN1 and FN5 have no observer today (Q26, Q28). What follows: the steps read facts.
3. **h-existing (H9).** For: the ledger query reads earlier entries. Against: no ledger exists today. What follows: H9 is built.
4. **h-new (H17).** For: a chain read at a commit. Against: new. What follows: H17 joins the list.
5. **framework.** For: the writes are record entries. Against: none found. What follows: no build.

**Not known.** Whether `idea.summary` stays a fact (Q26).

### Q20 · Steps: change.propose and change.write

**Question.** Which home does each row keep? Rows: M29, M30, M32, M34, M37, M39, M40.

**Facts.**
- 19 candidates: 9 `fact`, 2 `design-command` (`openspec-show`), 5 `h-existing` (H9 3, H3 1, H4 1), 1 `h-new` (H18) and 2 `framework`.
- M30 reads every active change's design for overlap, which is H3 (`docs/rule-mechanics.md:81`).
- Held items H-M5 and H-M6.

**Options.**
1. **design-command (`openspec-show`).** For: `framework.md:2573`. Against: not built. What follows: built.
2. **fact.** For: `project.context` and `project.spec-text`. Against: neither has an observer today. What follows: `project-context` is built.
3. **h-existing (H3, H4, H9).** For: H3 is the overlap check M30 describes. Against: none of them is built. What follows: H3 stays on the list (Q32).
4. **h-new (H18).** For: checkout state. Against: new. What follows: H18 joins.
5. **framework.** For: plan writes. Against: none found. What follows: no build.

**Not known.** None beyond the facts' observers.

### Q21 · Steps: change.execute and the worker

**Question.** Which home does each row keep? Rows: M43 to M48, M50, M53, M56, M58, M104, M223, M225.

**Facts.**
- 41 candidates: 13 `fact` (mostly `git.changes` and `plan.progress`), 7 `h-existing` (H9 6, H12 1), 1 `h-new` (H17), 4 `framework`, 5 `design-command` (`session` 2, `follow-up`, `openspec-apply-instructions`, `admission`) and 1 `not-mechanical`.
- `openspec-apply-instructions` (`framework.md:2522`) is marked "To build".
- M225 concerns held item H-K11 (`drafts/execute.mapping.md:72`).
- Held items H-M7, H-M8, H-M17 and H-M62.

**Options.**
1. **design-command.** For: defined. Against: not built. What follows: built.
2. **fact.** For: `git.changes` and `plan.progress` have observers today (O14, O24). Against: these are today's observers, not the design's (Q26). What follows: the steps read facts.
3. **h-existing.** For: H9 and H12 are named. Against: not built. What follows: kept.
4. **h-new.** For: H17. Against: new. What follows: added.
5. **framework.** For: the ticks and evidence entries. Against: none found. What follows: no build.
6. **not-mechanical** (M58). For: S1 found no fixed read. Against: none found. What follows: the prose stays.

**Not known.** None beyond the facts' observers.

### Q22 · Steps: change.complete

**Question.** Which home does each row keep? Rows: M60, M62 to M72, M74, M75, M106 to M108, M110, M113 to M116, M226, M228.

**Facts.**
- 56 candidates: 22 `kit-command` (`openspec-archive-rehearsal` 12, `integration-check` 8, and others), 11 `design-command` (`openspec-archive` 4, `follow-up` 3, `openspec-show` 3, `admission` 1), 5 `fact`, 4 `h-existing`, 9 `h-new` (H18 6, H19 2, H17 1) and 5 `framework`.
- Today's kit has the rehearsal and the integration check (`bin/openspec-archive-rehearsal.mjs`, `lib/integration-check.mjs`).
- Held items H-K1 to H-K4 (`drafts/complete.mapping.md:66-69`) already add to `admission`, the rehearsal, `integrate` and `branch-cleanup`.
- Held items H-M9, H-M18, H-M19, H-M21 to H-M23 and H-M63.

**Options.**
1. **kit-command.** For: proven in daily use. Against: the design names the command, not today's code. What follows: today's code is kept.
2. **design-command.** For: `drafts/complete.md:242`, `:259`. Against: `openspec-archive` and `follow-up` are not built. What follows: built.
3. **fact.** For: `sequence.item-status`. Against: no observer (Q26). What follows: as above.
4. **h-existing.** For: H9 and H14. Against: not built. What follows: kept.
5. **h-new.** For: H18 (checkout state) and H19 (link inventory, for the archive's link rewrites). Against: new. What follows: added.
6. **framework.** For: the completion entries. Against: none found. What follows: no build.

**Not known.** Whether H19's link rewrites belong to `openspec-archive`.

### Q23 · Steps: the review actions

**Question.** Which home does each row keep? Rows: M76 to M78, M80, M85, M86, M90, M92, M94, M95, M98, M100, M102, M103, M222, M224.

**Facts.**
- 34 candidates: 9 `h-existing` (H12 4, H9 4, H4 1), 6 `h-new` (H17 3, H18 2, H20 1), 9 `framework`, 4 `fact`, 1 `kit-command` and 5 `design-command` (`execution-stop` 3, `reviewer-dispatch`, `record-header`).
- `execution-stop` is named at `drafts/review.md:384`. `record-header` is `framework.md:55`.
- M224 concerns held item H-K13 (`drafts/execute.mapping.md:73`).
- Held items H-M10 to H-M16.

**Options.**
1. **kit-command.** For: `reviewer-dispatch` exists (`lib/session-handoff/review.mjs`). Against: its saved state conflicts with `sessions.md:473` (Q16). What follows: Q16 decides.
2. **design-command.** For: defined. Against: not built. What follows: built.
3. **fact.** For: review coverage. Against: no observer (Q28). What follows: as Q28.
4. **h-existing.** For: H9 and H12 are what review needs. Against: not built. What follows: kept.
5. **h-new.** For: H17, H18 and H20. Against: new. What follows: added.
6. **framework.** For: review entries. Against: none found. What follows: no build.

**Not known.** None beyond Q16 and Q28.

### Q24 · Steps: routing items and H-A1d-1

**Question.** Which home does each row keep? Rows: M117, M122 to M127, M130 to M132, M134 to M139, M145, M146, M148 to M154, M157 to M159, M161, M215, M216, M218 to M220.

**Facts.**
- 66 candidates: 28 `design-command` (`follow-up` 17, `session-label` 6, `record-header` 2, `session` 2, and others), 12 `h-new` (H18 10, H21 1, H22 1), 11 `h-existing` (H-A1d-1 6, H6 4, H14 1), 8 `framework`, 3 `fact`, 3 `not-mechanical` and 1 `kit-command`.
- H-A1d-1 (`drafts/routing.mapping.md:320`) holds how follow-up files are named, committed from another checkout, found while uncommitted and published. This change (A1d) answers it.
- M219 concerns H-S16 (`drafts/sessions.mapping.md:316`).
- Held items H-M24 to H-M26, H-M28 to H-M30, H-M33 to H-M36, H-M39, H-M40 and H-M61.

**Options.**
1. **kit-command.** For: `target-creation-check` exists. Against: none found. What follows: kept.
2. **design-command.** For: `follow-up` and `session-label` are defined. Against: not built. What follows: built.
3. **fact.** For: `follow-ups.open`. Against: none found. What follows: the fact's observer is `follow-up`.
4. **h-existing (H-A1d-1, H6, H14).** For: H-A1d-1 is held for this change. Against: its text is not yet written. What follows: held item H-M61 names its options.
5. **h-new (H18, H21, H22).** For: checkout state, repository identity and publication policy are read in several places. Against: new. What follows: added.
6. **framework.** For: record writes. Against: none found. What follows: no build.
7. **not-mechanical.** For: the owner-message rules are judgments. Against: none found. What follows: the prose stays.

**Not known.** How H-A1d-1 finds uncommitted follow-up files (FN37).

### Q25 · Steps: session items

**Question.** Which home does each row keep? Rows: M170 to M173, M175, M177, M180, M184 to M188, M192, M195 to M199, M201 to M214, M221, M229.

**Facts.**
- 48 candidates: 28 `design-command` (`session` 24, `follow-up` 3, `branch-cleanup` 2, and others), 7 `h-new` (H18 6, H21 1), 4 `h-existing` (H9 3, H14 1), 5 `framework` and 4 `kit-command`.
- `drafts/sessions.md:462` defines `session` with nine operations; the Paseo adapter is not built (`:699`).
- Held items H-M47 to H-M50, H-M52 to H-M54 and H-M56 to H-M60.

**Options.**
1. **kit-command.** For: `branch-cleanup`, `integrate` and `model-roles` exist. Against: none found. What follows: kept.
2. **design-command (`session`).** For: defined. Against: not built. What follows: built.
3. **h-existing.** For: H9 and H14. Against: not built. What follows: kept.
4. **h-new (H18, H21).** For: placement and identity checks. Against: new. What follows: added.
5. **framework.** For: record writes. Against: none found. What follows: no build.

**Not known.** None beyond Q18.

## Facts and observers

For an `FN` row the vocabulary is `observer-exists` (code of today's kit observes it; see its `O` row), `observer-h` (its observer is an H item or a command not built yet) and `not-a-fact` (it is the content of a record the step already reads). `helpers.md`, "Facts and observers", lists the `O` rows for every fact. Held items H-M65 to H-M74 state the ten facts that the text has the agent remember or reconstruct.

### Q26 · Facts the design defines: which observer

**Question.** The design defines `idea.summary`, `project.inventory`, `git.changes`, `plan.artifacts` and `plan.progress` as facts, each with a named observer command. Today's kit observes some of them with other code. Which observer does each keep? Rows: FN1, FN2, FN6, FN7, FN8.

**Facts.**
- The definitions are at `framework.md:2245`, `:2262`, `:2332`, `:2349` and `:2366`.
- The design's observers: `project-context` (`:2607`), `git-changes` (`:2437`, "To build"), `plan-readiness` (`:2590`) and `openspec-apply-instructions` (`:2522`, "To build"). For `idea.summary` the observer is the record field `idea` › intent.summary (`:2251`).
- Today's observers: O18 (`targets.mjs#targetCatalog`, every change marker and archive, no task status); O14 (`facts.mjs#collectSelectedFacts`, fact-today `git.changes`), O40, O39 and O64; O23 (the artifact list); O24 (task totals).
- No `O` row reads idea records; today's kit has no `ideas` branch.
- Held item H-F1 (`drafts/complete.mapping.md:65`) widens who reads `plan.progress`. Held item H-M65 states `idea.summary`'s observer.

**Options.**
1. **observer-exists.**
   - For: the code runs today, so the observer is proven.
   - Against: O18 reads no task status, and the design names other commands.
   - What follows: the design's command wraps today's code.
2. **observer-h.**
   - For: the design names the commands.
   - Against: none is built.
   - What follows: the commands are built, and today's code may serve as their source.
3. **not-a-fact** (FN1 only).
   - For: the summary is a line of a record.
   - Against: `framework.md:2245` defines it as a fact.
   - What follows: the fact is removed and the steps read the record.

**Not known.** Whether O18's change list can carry task status.

### Q27 · Git and session facts with several observers

**Question.** Branch, commit, default branch, uncommitted changes, remote tip, session id, planner session, wait results, launch approval, branch merged state, worktree placement, repository identity and OpenSpec version are each observed by several pieces of today's code. Which observer does each keep? Rows: FN10 to FN14, FN18, FN20, FN22, FN23, FN29, FN40 to FN43.

**Facts.**
- `drafts/sessions.md:504` gives `osgk session` as the observer of branch, commit and default branch.
- The `O` rows per fact are in `helpers.md`, "Facts and observers": for example FN10 has O7, O11, O40, O60 and O69, and FN12 has O35, O38, O49 and O65.
- FN20 (the planner session) has O51, which finds agents by Paseo labels. `drafts/sessions.md:623` says no adapter's labels are read as the record (Q14).
- FN29 (launch approval) has O46, which reads the setting at `profiles.mjs:62` with the default `always-ask` (`:76`).
- FN13 can also be read from `git.changes` (FN6).
- Held items H-M69 and H-M70.

**Options.**
1. **observer-exists.**
   - For: several proven readings.
   - Against: several readings of one fact can disagree.
   - What follows: one is chosen and the rest call it.
2. **observer-h.**
   - For: `session`, `admission`, `worktree` and H21 are named or listed.
   - Against: not built.
   - What follows: built from today's code.
3. **not-a-fact** (FN13).
   - For: `git.changes` already gives it.
   - Against: none found.
   - What follows: the row merges into FN6.

**Not known.** Which of today's readings agree in edge cases, such as an unset `origin/HEAD` (`drafts/sessions.md:617`, F2 addition).

### Q28 · Admission, record and review facts

**Question.** Admission facts, the latest admitted action, acceptance, the action card's profile, review coverage, the review baseline, the correction round count, the execution stop, the publication policy, the integration check, saved practice results, uncommitted follow-ups, open ledger lines and an idea's state. Is each one a fact with an observer, or a record that the step reads? Rows: FN15 to FN17, FN24 to FN28, FN30 to FN32, FN37 to FN39.

**Facts.**
- `framework.md:2394`: admission facts are "observed by the command, never asked of the agent". `drafts/routing.md:322`: "The action command checks admission from the records".
- `drafts/review.md:27`: "Settle coverage from the records". `drafts/review.md:349`: an idea's state is "derived from its records, never written".
- FN27's count is held item H-R1 (`drafts/review.mapping.md:122`).
- For FN28, S1 found no source for the fact.
- FN30: no `O` row reads the instruction file's publication policy; O37 reads GitHub settings.
- FN37 is held for A1d through H-A1d-1.
- Held items H-M67, H-M68 and H-M71 to H-M74.

**Options.**
1. **observer-exists.**
   - For: O17, O25, O28, O39, O46, O58 and O69 read parts of these today.
   - Against: none reads ledgers.
   - What follows: today's code is reused where it matches.
2. **observer-h.**
   - For: `admission`, H9, H12, H20 and H22.
   - Against: not built.
   - What follows: the helpers are built.
3. **not-a-fact.**
   - For: most of these are entries the step reads.
   - Against: an agent reading records can miscount; that is why H9 exists.
   - What follows: no fact is defined, and the step names the entry.

**Not known.** Where FN28 comes from (S1).

## Tests

For a `T` row the vocabulary is `covered` (a draft rule or helper covers the behaviour), `gap` (`design` for behaviour v2 keeps, `outside-conversion` for a test of this repository's own tooling) and `retired-with-code` (the code it tests is dropped).

### Q29 · Tests of code with a drop candidate

**Question.** These tests check code whose `K` or `P` row has a drop candidate: the binding, the confirmation, the action runtime, the updater, the OpenSpec runtime store, line endings, local residue and Pi trust. Each goes with its code or stays with it. Rows: T1 to T53, T55 to T61 and the other rows of `candidates.md` marked Q29 (163 rows).

**Facts.**
- Each row names the `K` or `P` rows of its code.
- 32 test files. The largest groups are `agent-action-runtime-targets` (16), `osgk-updater` (17), `agent-action-runtime-routing` (11), `pi-extension` (9) and `agent-action-runtime-bash` (9).
- Where the code also has a helper candidate, the row names it as `covered`.

**Options.**
1. **covered.** For: the helper would carry the behaviour. Against: it depends on Q2 to Q11. What follows: the test is ported.
2. **gap (`design`).** For: no draft names the behaviour. Against: none found. What follows: a design item is added.
3. **retired-with-code.** For: it follows the drop. Against: it depends on the owner's answer. What follows: the test is removed at cutover.

**Not known.** The answers to Q1 to Q11, which these rows follow.

### Q30 · Tests of session and workspace code

**Question.** The same choice for tests of `session-handoff` (80), `governed-workspace` (13) and the release bundle (1), whose code is in Q13 to Q18. Rows: the rows of `candidates.md` marked Q30 (94 rows).

**Facts.**
- The code they test is today's session helper. `drafts/sessions.md:699` says the Paseo adapter is built from it.
- The rows name `session` or `worktree` as `covered`.

**Options.**
1. **covered.** For: the adapter is built from the code. Against: the operations differ. What follows: tests are ported to the operations.
2. **gap (`design`).** For: some checks have no design text (H-M85). Against: none found. What follows: added.
3. **retired-with-code.** For: A7. Against: depends on Q18. What follows: removed.

**Not known.** The answers to Q13 to Q18.

### Q31 · Tests of documents and of OpenSpec itself

**Question.** Six tests check kit documents that the v2 instruction files replace (T54, T130, T142 to T144, T176). Four check the OpenSpec CLI's own archive (T227 to T230). Rows: T54, T130, T142, T143, T144, T176, T227 to T230.

**Facts.**
- No draft names a check of the documents.
- `drafts/complete.md:259` (`openspec-archive`) uses OpenSpec's own archive.

**Options.**
1. **covered** (T227 to T230).
   - For: `openspec-archive`.
   - Against: these tests test OpenSpec, not the kit.
   - What follows: kept as a contract test.
2. **gap (`design` or `outside-conversion`).**
   - For: the documents go at cutover, and v2 documents would need their own tests.
   - Against: none found.
   - What follows: new document tests, or none.

**Not known.** Whether v2 keeps tests of its own instruction text.

## The state of H1 to H16

### Q32 · The state of H1 to H16

**Question.** For each H item of `docs/rule-mechanics.md`: still needed, renamed, or covered by a command defined since? No row decides this; `helpers.md` records each item's state, and A4b updates `docs/rule-mechanics.md`.

**Facts.**
- `docs/rule-mechanics.md:6-8` merges H4, H6 and H7 into `osgk targets`.
- H2 matches `plan-readiness` (`framework.md:2590`).
- Rows of this sitting name H3, H4, H6, H9, H12 and H14. No row names H1, H2, H5, H7, H8, H10, H11, H13, H15 or H16.
- H13 and H15 are conditional ("Only if needed", "Not needed if transitions never amend", `docs/rule-mechanics.md:86`, `:88`).

**Options.**
1. **still needed.** For: the rows that name them. Against: none found. What follows: kept on the list.
2. **renamed.** For: H4, H6 and H7. Against: none found. What follows: the list names `osgk targets`.
3. **covered by a defined command.** For: H2 and H6. Against: none found. What follows: removed from the list.

**Not known.** Whether the items no row names are still wanted by any later roadmap item.
