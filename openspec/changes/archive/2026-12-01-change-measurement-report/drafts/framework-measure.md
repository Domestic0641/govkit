<!-- Supporting draft: a new section of .openspec-kit/framework.md, inserted whole between "## link-inventory · Link inventory" and "## model-roles · Model roles" (task 3.1). -->
## measure · Measure

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is for.** `osgk measure "change <name>"` and `osgk measure "idea <slug>"` report where a target's time, tokens, estimated cost and owner involvement went, from the target's records and its sessions' own records. The owner or an agent runs it to see what a change cost, and to compare changes before and after a saving is adopted (measurement before adoption). It writes nothing.

**What it counts.** Work is counted against the target it was done for. Each session's record is split into segments by its label (target and action) over time, and a segment counts for the target its label names. A change's report counts the change's segments. An idea's report counts the idea's own segments, split by action, then gives one summary line for each change the idea became (its `became` dispositions), and the total of both. Idea work done before a change existed is never shared out among changes, so nothing is counted twice.

**Which sessions.** The target's sessions are those whose records hold a label naming the target or a kit packet that starts a session for it, found among the session records of the project's primary checkout and of the change's worktree folder, and every session that one of them started (the "started by" link each session stores). An isolated reviewer, which stores no label, is found by the packet it was sent. A session that started the target's planner without a label of its own (a hand-off) is listed apart and not counted in the totals.

**What it prints.** One line per session (its reference, profile, model and reasoning, and the actions it worked on), then the totals, then the split by action:
- requests, and tokens by kind: input, output, cache read, cache write;
- estimated cost;
- elapsed time (first to last entry) and active time (model and tool time);
- context: the largest single request, and the number of compactions;
- owner involvement: owner messages, approval stops and other questions.

An owner message is a message to a session that the kit did not send (not a launch, packet, notice or review contract). An approval stop is a distinct owner decision for the target: owner words quoted in an entry's `authority` or in the design's `## Owner answers`, counted once however many entries repeat or cite them; the other owner messages count as questions. The smooth path is three approval stops for an idea with one change: the objective, then the change's meaning and its completion.

`--json` prints the same data as JSON. The output holds counts, session references and action names only: no message text and no paths.

**Cost is an estimate.** The harness may record cost as 0, so cost is estimated from the tokens and a dated price table: the kit's `config/prices.yaml`, replaced per model by the host file (`$XDG_CONFIG_HOME/osgk/prices.yaml` or `~/.config/osgk/prices.yaml`) and then by the project's `.osgk/prices.yaml`. The report prints the table's source and date. When a record carries a non-zero cost, it is shown beside the estimate. A model with no price shows its tokens and "no price" instead of a cost.

**Limits.** The report reads only what the records hold. A compaction's own request may carry no usage, so its tokens are missing. Owner time spent reading cannot be told apart from an agent waiting on another session. When the harness's adapter cannot read session records, the report says so and gives the records' counts only.

Refusals: a target that is neither `change <name>` nor `idea <slug>`, or that no record names, is refused and nothing is printed.

**Effects:**
Read-only: reads the repository's records and this host's session records; writes nothing.

**Kit source:**
Change `change-measurement-report` (idea `action-framework`, sequence item 2), design decisions 1 to 7; the method of idea research entry 5.
