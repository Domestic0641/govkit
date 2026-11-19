# Confirmed meaning: v2-session-and-test-environment

This file keeps the protected planning meaning the owner confirmed for
roadmap `action-framework`, item C3a. The planner session that wrote this
plan copied the messages from the source session, word for word. Each
planner message is quoted without its closing status footer.

## Where it comes from

- **The first direction.** Owner, 2026-11-18: "approve." on the launch of
  Change Initiate for roadmap item C3, with a model overlay. That planner
  found C3 too large for one change and presented the split, five design
  decisions and the effects (message 1 below).
- **The owner's answer.** Message 2 below: "1. ok", a question on the test
  environment, and "AGREE to split".
- **The second presentation.** Message 3 below: the test environment as a
  hosted project, the models, and the roadmap update.
- **The approval.** Message 4 below: "approve." The roadmap update was
  merged into local `main` at `3704dfcbc`, which holds item C3a.
- **The launch.** The owner then approved the launch of this planning
  session ("approve."). The launch text is quoted under "The launch
  approval". It states the five confirmed points, the models, the effects
  and that Change Execute starts automatically after a stable Plan Review.
- **Source session.** Paseo agent `cef5cd90-fd90-4a5e-958a-d8820971d18a`,
  Pi session `01a1f05f-8286-7458-a080-c3d7ec33bf9d`.
- **Place.** Repository `/home/ubuntu/Dev/openspec-governance-kit`, branch
  `change/v2-session-and-test-environment`, created at
  `main@3704dfcbc869092540bbee1d001d834240197d1d`. Paseo workspace
  `wks_94403ee12594d5f2`.

## What the confirmation covers

- Roadmap item C3a as the roadmap states it, with the five points of the
  launch approval.
- The planning writes, the effects listed in the launch approval (the
  design's "Effect envelope" states them with their limits), and Change
  Execute of the stable reviewed plan.
- Design decision 4 of message 1 (`change.propose`'s route commit) belongs
  to C3b and is not part of this change.

## What the planner decided after the confirmation

The owner did not see these before the plan was written. Each is inside
the confirmed outcome, and `design.md` gives the reasons. Plan Review and
the owner can change any of them.

1. The test checkout is at `~/Dev/paseo-remote-exec-v2`, because Pi
   already trusts project extensions under `~/Dev`, so nothing is written
   to the host's Pi configuration (design D1, D5).
2. The record of which rules a session was given is read from the
   harness's own session record. No second record is stored (design D10).
   This changes one paragraph of the schema, §8b.
3. Each counted run is its own session, started and driven through the
   Paseo command line (`paseo run`, `paseo send`, `paseo wait`). The
   kit's rules forbid both outside the session helper, so this needed the
   owner's approval. The owner gave it at Plan Review ("The owner's
   answers at Plan Review" below; design D12).
4. The GOVERNED label each counted run starts from is stored by the run's
   driver, in the way `osgk session start` will store it, because no
   action command exists yet to write it (design D12).
5. `osgk session find` with no target (the overview) is left to roadmap
   item S, because it needs the list of active changes, which is not
   built (design D8).
6. The installed kit says in one line of `AGENTS.md` how `osgk` is run
   (`./osgk`), because an earlier live run failed where the command was
   not found (design D3).

## The owner's answers at Plan Review, 2026-11-18

Plan Review round 1 put two decisions to the owner (`plan-review.md`,
round 1, Stage 2): how the test sessions are driven, with option A
recommended, and the task text of the scoring session, shown in full.
The owner answered:

> Proceed as you recommended . Would be good to have a formal and repeatable process for building a test environment that we can refine and adapt for future chnages Z most often when doing live tests they fail do to fault env.

- **Decision 1, option A, is approved.** The driver may use `paseo run`,
  `send`, `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop` and
  `archive`, and `paseo project create` and `paseo workspace create` and
  `archive`. It acts only on agents it started itself, in the test
  checkout's workspace and in the workspace of the harness probe of task
  1.2. At most 10 test sessions run, on Opus 5.5 low. No kit lifecycle
  session is touched.
- **Decision 2.** The planner reads the same words as approval of the
  scoring task text as shown, `sittings/score-live-runs.md`, which the
  message asked the owner to approve or change.
- **The owner's request** for a formal, repeatable process for building a
  test environment is taken into this change: design D1 and the document
  `openspec-kit2/docs/test-environment.md`.

## Models

- **Planner** (Change Initiate, Change Update): Fable 5.2, medium.
- **Plan Review and Change Review** (isolated Stage 1): Opus 5.5, high.
- **Change Execute:** Opus 5.5, low.
- **Change Complete:** Sonnet 5.5, medium.
- **Counted test sessions:** Opus 5.5, low.
- **Scoring:** a session other than the executor, on Fable 5.2, medium.
  Change Review rechecks every judgment row.

Every Claude model is reached through the `claude-bridge` provider.
`model-roles.yaml` in this folder sets the lifecycle pairs.

## The launch approval

The owner's approval of this session's launch, as this session received
it:

> Launch approval: "approve." (Roadmap item C3a (roadmaps/action-framework/roadmap.md, 'C3a. The v2 session: test environment, static rules, label and session reading'), split from C3 at main@3704dfcbc (local, not pushed; origin/main is 76 behind). Worktree already provisioned (wks_94403ee12594d5f2); resume at --verify-session, then scaffold. Protected meaning confirmed by the owner in the source session ('1. ok', 'AGREE to split', 'approve.'): (1) static rule text as a generated AGENTS.md block written by an osgk step, with a check against the renderer; (2) test checkout built by a repeatable script from a snapshot of hosted project ~/Dev/paseo-remote-exec, v1 removed, v2 installed as a project receives it, no kit design or history, no remote, own Paseo project; (3) label stored in the Pi session by a small storage-only kit extension loaded only in test sessions, never installed in the host Pi config; PI_SESSION_ID was absent in the planner's shell, so prove the caller reference first; (4) one osgk v2 entry point wiring C2's scripts (G15), G9, CR5; session read and find; given-rules record with compaction detection; (5) counted test sessions on claude-bridge/claude-opus-5-5 low, scoring by a separate session on claude-bridge/claude-fable-5-2 medium, Change Review rechecks every judgment row; LC1 and LC2 at 3 of 3. Model overlay (model-roles.yaml): planner Fable 5.2 medium; plan-reviewer and change-reviewer Opus 5.5 high; Execute Opus 5.5 low; Change Complete Sonnet 5.5 medium. Effects: openspec-kit2/ code and design-text edits, the test checkout and its Paseo project, live Pi sessions through Paseo, run records under ~/.cache/osgk-work/; no push, no v1 change, no Windows host. Change Execute starts automatically after stable Plan Review. Use improvement packet live-check-design-lessons as advisory input.)

## Message 1: the planner, on the split and the design decisions

> C3 is too large for one change, so I recommend splitting it into two consecutive roadmap items. Nothing is written yet: no branch, no scaffold. I need your decision on the split before I plan.
>
> ## Why split
>
> The first part is everything a v2 session needs before any action command runs. The second part is the action commands themselves.
>
> - **Different risks.** The first part depends on Pi and Paseo behaviour that the adopted adapter table marks "documented, not proven". One example already differs: Pi documents `PI_SESSION_ID` and `PI_SESSION_FILE` for shell commands, and neither is set in this session. The second part's risk is agent behaviour on the cards and Git correctness.
> - **LC1 and LC2 need only the first part.** They test the label command and the static rules, with no action command. LC1 has failed twice (1 of 3, then 2 of 3), so it may need a fix and a rerun. That should not hold up, or be held up by, the end-to-end idea run.
> - **The second part plans on proven facts.** The action commands use the session reference, the stored label and the given-rules record. Planning them after those are proven should mean fewer review rounds; C2 alone took six.
> - **S can start earlier.** The roadmap already says S can run alongside "the later part of C3".
>
> The cost is one more cycle of review and completion, plus a short roadmap update first.
>
> ## The two items
>
> | | **C3a: the v2 session** (new change, name suggested: `v2-session-and-test-environment`) | **C3b: planning action commands** (`planning-action-commands`) |
> |---|---|---|
> | Builds | <ul><li>The v2 test environment</li><li>One `osgk` entry point for v2, wiring in C2's scripts</li><li>The static rule text in `AGENTS.md`</li><li>`osgk session-label`</li><li>`osgk session read` and `find`</li><li>The Paseo and Pi storage they need</li><li>The record of which rules a session was given in full, with compaction detection</li></ul> | <ul><li>The command skeleton and admission</li><li>The four same-context planning commands</li><li>One commit per route, with trailers</li><li>The end routes</li><li>The branch and worktree at `change.propose`</li><li>The open-items block and fact slots</li><li>Printing a rule in full once per session</li></ul> |
> | Proof | <ul><li>LC1 and LC2 at 3 of 3 valid runs</li><li>Each adapter line it uses proven live, or returned to the design as a gap</li></ul> | <ul><li>A real idea from `idea.intent` to `change.propose` with no manual step</li><li>A second idea from a vague request</li><li>The step-legend test</li><li>Your once-per-session revisit, on the real detection</li></ul> |
> | Carried items | C2's gap G9, G15, and CR5 | C2's gaps G3, G8, G14, G17 |
>
> The roadmap's C3 outcome, boundaries and proofs stay as they are, divided between the two items. v1 is untouched, and nothing ships to projects.
>
> ## Design decisions I recommend
>
> 1. **Static rules go into `AGENTS.md` as a generated block.**
>    - The 17 items (47,749 bytes) are written by an `osgk` step into the project where v2 is installed.
>    - A check confirms the block equals the renderer's output.
>    - I rejected a separate file that `AGENTS.md` points to: B1b found that text the agent must fetch saves nothing, and only `AGENTS.md` text is known to survive compaction.
> 2. **The test environment is a dedicated checkout outside this repository.**
>    - A repeatable script builds it from a snapshot of this repository, so it holds real ideas, plans and changes.
>    - v1's entry points are removed and v2 is installed.
>    - It has no remote and its own Paseo project. Later items reuse it.
> 3. **The label is stored in the Pi session by a small kit extension that does storage only.**
>    - It appends the entry and sets the session name, as the adopted adapter table describes.
>    - It is loaded only in test-environment sessions and is never installed in this host's Pi configuration.
>    - Admission, the label's rules and commits stay in `osgk` commands.
> 4. **`change.propose`'s route is committed even though `change.write` is C4's.**
>    - The design has the successor's command commit the route.
>    - The skeleton will commit the route, then report that the next command is not built and stop.
> 5. **Live runs are scored by a separate session.**
>    - The executor runs them; a session on Fable 5.2 medium scores them.
>    - Change Review rechecks every judgment row.
>    - The test sessions use the kit's default planner pair, Opus 5.5 low, unless you name another.
>
> ## What I would write and run
>
> - **Model overlay:** the change's `model-roles.yaml`, with the pairs you approved.
> - **Plan files:** only under `openspec/changes/<name>/`.
> - **Execution effects:**
>   - new code and design-text edits under `openspec-kit2/`;
>   - the test checkout and its Paseo project;
>   - live Pi sessions through Paseo on the models above;
>   - run records under `~/.cache/osgk-work/`.
> - **Not included:** no push, no change to v1, no Windows host.
> - **Execution start:** Change Execute starts automatically once Plan Review returns the plan stable, unless you say "plan only".
>
> ## Your decision
>
> - **"Split"** (recommended): I first update the roadmap through a short Roadmap Develop run, which has its own confirmation. Then I plan C3a under the name you choose. `planning-action-commands` stays reserved for C3b.
> - **"One change"**: this confirms the meaning above as a single change, `planning-action-commands`, covering both columns. I then create its branch and worktree and write the plan.
>
> In either case, tell me if you want a different name, different test-session models, or plan only.

## Message 2: the owner

> 1. ok
> 2. should the test environment not include all the context from planning and building the framework and the new osgk ... i worry that it will be biased/influenced by extraneous projet information that isnt realistic to a hosted project. should it simulate a hosted project?
> 3.
>
> AGREE to split. and what model choice do you recommend

## Message 3: the planner, on the test environment, the models and the roadmap update

> Yes to your point 2: the test environment should simulate a hosted project, and I've put that into the roadmap update below. Nothing is written yet; I need your confirmation of the update and one decision on how it lands.
>
> ## Test environment: a hosted project
>
> A snapshot of the kit's own repository would bias the runs. It carries the framework's design, the roadmaps and the archived changes that planned v2, so a test agent could read how it is supposed to behave. Earlier runs handled this by deleting folders and grepping for leaks, which is fragile.
>
> I recommend building the test checkout from a snapshot of a real hosted project instead:
>
> - **v1 removed, v2 installed as a project would receive it:** the runtime, `framework.md`, the templates and the generated `AGENTS.md` block. No design documents, conversion workspace or kit history.
> - **Real ideas from that project,** not ideas about the kit.
> - **Project: `paseo-remote-exec`.** It is small (331 files, 2 specs), has one open improvement and four archived ones to replay as real ideas, and holds no donor data. I'd avoid `ADR`, `adr-production` and `dagster-etl`, because their content would go to the model provider in test sessions.
> - **One limit remains:** the host-wide `~/.pi/agent/AGENTS.md` still loads, as it would for any hosted project on this host.
>
> ## Models
>
> - **Counted test sessions: Opus 5.5 low.** It is the kit's default planner pair, so it is what plans in real use. It is also the pair A4b used for LC1 and LC2, so the 3-of-3 results are comparable. A pass on the weaker pair is stronger evidence than a pass on Fable.
> - **Scoring: Fable 5.2 medium,** in a session separate from the executor.
> - **C3a's roles:** the overlay you already approved for C3 (Fable medium plans, Opus high reviews, Opus low executes, Sonnet medium completes).
>
> ## The roadmap update to confirm
>
> All edits are in `roadmaps/action-framework/roadmap.md`, with a record in its `review.md`.
>
> | Part | Before | After |
> |---|---|---|
> | Principle "The v2 test environment" | A dedicated test checkout with v2 installed and v1 not, using real ideas, plans and changes replayed there | The same, built from a snapshot of a real hosted project, with v2 installed as a project receives it and none of the kit's own design or planning history |
> | Item C3 | One item | **C3a, the v2 session**, and **C3b, planning action commands and route commits**, with the contents, proofs and carried items from the table in my last message |
> | Sequence | Thirteen changes: …C2, C3, S… | Fourteen: …C2, C3a, C3b, S… |
> | Dependencies | S, C4, E, C5 and others name C3 | S depends on C3a and can run alongside C3b; the others name C3b |
> | Item 44 (e) | Label command, LC1 and LC2 in C3 | In C3a |
>
> The objective, the cutover line, every other item and C3's combined outcome and boundaries stay as they are.
>
> ## Decision: how the update lands
>
> Local `main` is 74 commits ahead of `origin/main`, because the C2 and W2 completions were merged locally with no push. The roadmap procedure expects a published base and publishes its result, so one of these has to give:
>
> - **Local (recommended):** I branch `roadmap/action-framework` from local `main`, review the update, and merge it into local `main` with no push, as the two completions did. This waives the procedure's published-base and publication steps; I'd record them as waived, not passed. It matches your two choices today and pushes nothing.
> - **Publish:** you approve pushing `main` first (74 commits), then the update follows the normal procedure and is published too.
>
> ## Leftover branches
>
> The cleanup inventory lists four merged branches. Only the first is removable now, and only if you release it by name:
>
> - `change/weight-design-catalogue` at `bcf3b4cb3`, no worktree.
> - `change/build-ledger-layer` (`94551ae8c`) and `change/lighter-design-tooling` (`44b69358d`): kept by the tool, because their tips are not on `origin/main`.
> - `change/report-only-ci` (`d2c3a6bc5`): kept, because its local and remote tips diverge.
>
> Reply "confirm, local" or "confirm, publish", and say whether to release `change/weight-design-catalogue`. Also tell me if you want a different project or model. After the update is stable I start Change Initiate for C3a, suggested name `v2-session-and-test-environment`.

## Message 4: the owner

> approve.
