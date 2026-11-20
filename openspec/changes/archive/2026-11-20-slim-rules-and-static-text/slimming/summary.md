# One line for each rule

This is the summary the owner asked for in place of a stop to read the table (proposal, "Confirmed meaning", decision 2). Each line gives a rule's size before and after, how many of its sentences were kept, shortened, and cut or moved, and the reason for its largest cut. The full table for a rule is in [`table/`](table/), and its new text in [`reduced/`](reduced/).

The sizes are of the Statements alone. Rendered sizes of the cards and of the static text, which add headings and the rest of a card, are in [`design.md`](../design.md), D8.

**One exception to "boundary text stays".** 28 boundary sentences are cut because the same sessions still read the same boundary: in the same rule, in a preamble topic, in an always-on rule, or in a rule that is on every card this rule is on. `tools/check-codelivery.mjs` checks the last case. Every other boundary sentence is kept or shortened.

`node tools/check.mjs <K at the base> --summary` prints this table.

| Rule or topic | Where | Bytes before | Bytes after | Sentences kept / shortened / cut or moved | The largest cut, and why |
|---|---|---|---|---|---|
| `blocked-route` | static | 2,350 | 1,757 | 2 / 8 / 2 | "Only when one concrete blocker remains" repeats the definition in 1.2. |
| `context-rules` | static | 1,319 | 1,059 | 2 / 3 / 1 | A heading sentence. |
| `record-header` | static | 2,315 | 1,261 | 1 / 3 / 5 | The header's lines and their order are what helper `record-header` writes; its Definition lists every field, and the templates show them. Information `idea` already says that a sequence item's fields are `key: value` lines under its heading. |
| `findings-route` | static | 729 | 615 | 5 / 0 / 2 | How review steps are batched is the procedure's own order (schema §3). |
| `open-items` | static | 4,788 | 3,028 | 17 / 11 / 5 | What the command pastes and where. The pasted block shows it. |
| `follow-ups` | static | 11,256 | 8,100 | 23 / 57 / 10 | Where drafts are written, the `.gitignore` entries and what `git status` shows are in the Definition of `follow-up` ("Committing"). |
| `routing.owner-messages` | static | 2,437 | 2,092 | 14 / 5 / 5 | Restates the split between "Answers" and "New requests and switches". |
| `routing.working-mode` | static | 2,879 | 2,824 | 23 / 3 / 1 | "Only GOVERNED has a target" is the label's shape (command `session-label`, Definition). |
| `routing.target` | static | 3,301 | 2,747 | 11 / 13 / 3 | Whether several changes may be active is decided under "Overlapping targets". |
| `routing.entry-action` | static | 3,636 | 2,955 | 14 / 11 / 7 | That routing is not repeated follows from "Entry is not progress". |
| `routing.feedback` | static | 1,698 | 1,627 | 5 / 9 / 0 | Nothing is cut. |
| `routing.primary-idea-first` | static | 2,001 | 1,903 | 6 / 10 / 0 | Nothing is cut. |
| `routing.close-with-a-trace` | pasted | 4,711 | 2,166 | 15 / 5 / 20 | A copy of the disposition template, which the agent already writes into. |
| `routing.follow-up-outcomes` | pasted | 7,390 | 4,938 | 12 / 31 / 13 | The exact test is command `follow-up`'s (Definition, "`list`", `--orphaned`), which says each case and prints at use. |
| `routing.focus` | static | 4,012 | 3,425 | 21 / 13 / 3 | `osgk session start` labels the session it starts (command `session-label`, "Who writes it"). |
| `routing.progress` | static | 187 | 187 | 3 / 0 / 0 | Nothing is cut. |
| `sessions.planner` | static | 1,319 | 1,146 | 6 / 4 / 3 | How the planner session is recognised is command `session`'s work (`osgk session find`). |
| `sessions.planner-session` | pasted | 4,861 | 2,551 | 7 / 23 / 9 | The idea's label is command `session-label`'s Definition ("What it is", "Who writes it"). Where an idea's sessions run is in `sessions.launches` ("Where a session runs"). |
| `sessions.route-kinds` | pasted | 4,625 | 2,130 | 12 / 12 / 15 | The table is what route command `session-launch` computes. It moves to that Definition, as paragraph "The kinds, by target action". The Definition today points here for it. |
| `sessions.context` | pasted | 4,282 | 2,982 | 14 / 26 / 2 | A reset the action's fields require is settled and recorded by the command. |
| `sessions.owner-questions` | pasted | 3,253 | 2,320 | 3 / 21 / 6 | Applies `sessions.context` to this case and adds nothing. |
| `sessions.launches` | pasted | 7,135 | 4,818 | 16 / 39 / 18 | Requirements on a harness's display, held as L1 to L4 in `docs/harness-adapters.md`, and `find`'s overview in command `session`. |
| `sessions.from-a-follow-up` | pasted | 2,350 | 1,240 | 2 / 13 / 7 | What `--from-follow-up` does is command `session`'s. Its Definition names the option and points here, so the three sentences move there as paragraph "`--from-follow-up`". |
| `sessions.waiting` | pasted | 3,853 | 2,791 | 12 / 17 / 8 | The meanings of `stalled` and `failed` are in command `session` ("`wait`"). The review's ceiling of sixty minutes is in `reviewer-dispatch`. |
| `sessions.orchestration` | pasted | 3,224 | 2,377 | 6 / 16 / 5 | Restate `sessions.context` ("Changing the model partway") and `sessions.waiting`. |
| `sessions.cleanup` | pasted | 5,660 | 3,256 | 7 / 33 / 18 | An idle session the cleanup may not close is an "open session of a closed target", which "Listed with a recommendation" covers. |
| `sessions.another-repository` | pasted | 1,570 | 1,177 | 9 / 4 / 3 | Preamble `follow-ups` ("Another repository") says when to ask. |
| `planning.explore-stance` | pasted | 2,672 | 1,739 | 7 / 6 / 8 | Thinking deeply and opening directions is what a capable model does in discovery. |
| `planning.minimum-sufficiency` | pasted | 6,568 | 4,152 | 5 / 19 / 4 | A design point about testing that the general rule covers. |
| `planning.outcome-fidelity` | pasted | 5,693 | 4,075 | 8 / 21 / 3 | A list of triggers for reconsideration "without being a prohibition". |
| `planning.protected-meaning` | pasted | 4,569 | 3,933 | 7 / 15 / 0 | Nothing is cut. |
| `planning.change-boundaries` | pasted | 3,619 | 3,239 | 3 / 17 / 1 | Names the two steps that decide it. |
| `planning.unique-meaning` | pasted | 2,542 | 1,927 | 5 / 6 / 2 | A rare case (two unfinished changes on one behaviour) whose handling follows from "Overlapping active changes". |
| `planning.compose-existing` | pasted | 1,879 | 1,364 | 2 / 5 / 3 | Preferring the more maintainable design is ordinary practice. |
| `records.privacy` | static | 958 | 889 | 3 / 1 / 0 | Nothing is cut. |
| `roadmap.relationship` | pasted | 3,952 | 3,340 | 2 / 15 / 1 | Fact `sequence.item-status` defines each status in the same words, and helper `sequence-status` (built) derives and prints it. |
| `roadmap.sequencing` | pasted | 1,313 | 1,238 | 1 / 6 / 1 | `planning.minimum-sufficiency` ("Not minimum files or words") says it. |
| `research.sources-and-depth` | pasted | 3,878 | 1,858 | 2 / 10 / 7 | Planning the evidence before gathering it; "Budget and stop" keeps the limit. |
| `research.credible-choices` | pasted | 1,579 | 1,014 | 3 / 3 / 3 | Framing the problem before narrowing. |
| `evidence.validate-relative-to-claim` | pasted | 4,734 | 3,022 | 7 / 9 / 7 | The six claims of an experiment, a rare case; `evidence.experiments` governs it. |
| `evidence.exploratory-vs-confirmatory` | pasted | 854 | 834 | 2 / 1 / 0 | Nothing is cut. |
| `evidence.least-elaborate-method` | pasted | 2,929 | 2,595 | 4 / 8 / 0 | Nothing is cut. |
| `evidence.reuse-truthfully` | pasted | 2,294 | 1,746 | 3 / 6 / 2 | Preserving a terminal disposition and keeping supplements in scope follow from 1.1. |
| `evidence.experiments` | pasted | 5,677 | 3,345 | 4 / 13 / 6 | The two lists and the catalogue of failure cases: technique for a rare activity, which "Check the scored route" bounds. |
| `evidence.live-behaviour-check` | pasted | 3,818 | 3,187 | 4 / 15 / 2 | Recording that an alias's build is unknown. |
| `verification.by-risk` | pasted | 859 | 751 | 0 / 5 / 0 | Nothing is cut. |
| `verification.proportionate-tests` | pasted | 3,974 | 2,402 | 3 / 8 / 5 | A special case about link tests. |
| `verification.observable-completion` | pasted | 3,988 | 3,311 | 3 / 12 / 2 | "Keep their own owners and stops" changes nothing an agent does. |
| `build.coding` | pasted | 1,424 | 1,041 | 4 / 3 / 3 | Conventions belong to each project. |
| `review.rigor` | pasted | 4,912 | 3,249 | 10 / 12 / 5 | Where judgment stays, and testing a changed procedure's routing when the plan requires it. |
| `review.isolation` | pasted | 1,647 | 1,443 | 2 / 8 / 1 | "The first delivery review of that plan then follows" says it carries forward. |
| `review.correction-routing` | pasted | 8,300 | 6,676 | 12 / 33 / 7 | Restates "Where a correction goes". |
| `recovery.bounded` | pasted | 6,614 | 4,837 | 5 / 28 / 5 | "When to stop and escalate" says it. |
| `recovery.mechanical-resolution` | pasted | 1,063 | 959 | 2 / 2 / 1 | "What carries it" is required only of a `linked` rule. The helper is named in the first paragraph. |
| `recovery.spec-restoration` | pasted | 683 | 637 | 2 / 0 / 1 | "What carries it" is required only of a `linked` rule. The helper is named in the first paragraph. |
| `recovery.archived-change` | pasted | 606 | 528 | 5 / 0 / 1 | "What carries it" is required only of a `linked` rule. |
| `owner.authority` | pasted | 7,565 | 6,766 | 1 / 33 / 2 | "An unresolved idea states the minimum safe investigation." |
| `owner.requests` | static | 1,708 | 1,662 | 8 / 3 / 0 | Nothing is cut. |
| `owner.continue-or-stop` | pasted | 2,545 | 1,883 | 3 / 7 / 3 | Preambles `blocked-route` and `findings-route`, both in the static text, say where a need stops and where it blocks. |
| `owner.clear-communication` | pasted | 3,006 | 1,710 | 4 / 7 / 4 | `evidence.validate-relative-to-claim` ("Observed apart from inferred") holds the distinction. |
| `work.delegation` | pasted | 527 | 527 | 5 / 0 / 0 | Nothing is cut. |
| `docs.one-owner` | pasted | 4,244 | 2,426 | 7 / 9 / 6 | Grouping consumers, and what consumers state. |
| `docs.quality` | pasted | 3,145 | 2,003 | 6 / 6 / 4 | A pointer back to `owner.clear-communication`, which points here. |
| **Static text, Statements** | | 46,893 | 37,277 | | |
| **Pasted rules, Statements** | | 166,586 | 116,503 | | |
