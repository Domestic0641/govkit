# Drafts: frame

Drafts for the frame workflow, in `framework.md`'s format: catalogue items (pass 4a, converter, Claude Opus 5.5, 2026-10-26); the preamble topics, the rules (since 2026-10-26 in `drafts/rules.md`), two observing helpers and the pass 4a corrections (pass 4b, distiller, Claude Fable 5.1, 2026-10-26). The frame workflow drafts no action; it feeds the preamble, the catalogues and the profiles. The element-to-row mapping is `drafts/frame.mapping.md`. Drafted only from the distillation groups named in each item's `Kit source` (`conversion/frame/distillation.md`) and the ids declared in `conversion/frame/catalogue-additions.md`. Nothing here is accepted design; every item is `draft`. Since the PA14 catalogue merge (remediation R2+R4 part 2, distiller, 2026-10-27) no item here is an addendum: every catalogue item is drafted once, whole, in one file. `admission` and `openspec-show` here carry the planning copies merged in, and the preamble topics `blocked-route` and `record-header` carry the planning groups' statements (G80, G81); the former addenda to `research`, `project.context` and `planner` are merged into the whole items in `drafts/planning.md`, and the frame's `change` item into the one in `drafts/change.md`, each with a one-line pointer here. The Information items keep the entry lists, write modes and templates `framework.md` already has; the complete item (`change-ledger`) also keeps its Definition and Write rules text, and the groups' statements are added to them.

# Preamble

Stated once for every action and never per action: the default `blocked` and `findings` routes, the context rules, the batching rule for owner asks, the record header, how to work an action and how to read a step. The batching rule is schema §4's text and `owner.requests` (planning G79) and has no frame item. Each topic carries Status, Summary, Statement and Kit source, the rule layout without Applies (assumption A10). The two topics planning also fed (G80, G81) carry the planning groups' statements merged with the frame's, so each topic's Statement is its whole text. The Summary line (A3, owner 2026-11-02) is the topic in one line, like a rule's Intent, so a card can list topics briefly.

## blocked-route · Default blocked route

**Status:**
draft

**Summary:**
Every action's one default route to review.dispose, taken when a concrete blocker stops progress.

**Statement:**
Every action has one default `blocked` route to `review.dispose`, stated here once. Blocked means that a concrete safety, access, external-state or inseparable-work condition prevents progress and no safe action within the action's current authority can resolve it; it is distinct from an owner decision or permission that remains, which is not a blocker (below), and a blocker is not made valid by calling it approved.
Take it when required input is missing, truncated, inaccessible or inconsistent, rather than reconstructing or summarizing it; a prerequisite artifact the action reads that is missing is such a cause, and the action asks nothing and reconstructs nothing. Take it also when the target or the authorized entry contradicts the records; when git, identity, validation or the commit fails; when an overlap cannot be separated; when a written entry cannot be reconciled with its approval; when an interrupted write left an artifact partly written (on re-entry the procedure runs from its first step and writes only what is missing); when the command finds an incomplete correction packet at step 0; and on unbounded review coverage or missing or untrusted baseline facts, which fail closed. An isolated review that fails is not a blocked cause: `reviewer-dispatch` says what the presiding agent does by failure mode.
Return through it only when one concrete blocker remains. An owner decision or permission that remains is not a blocker: the action stops for it only at a step whose `Stop` permits it; at any other step it records the need as an open line, and the findings route carries it to `review.dispose` (schema §4, where a step may stop). Otherwise finish the action.
The route writes the blocker entry (what stopped, at which step, what would unblock it); a material planning correction found on the way is analysed into an exact proposal before the route, when possible, so `review.dispose` receives a decision to make and not a symptom.

**Kit source:**
`conversion/frame/distillation.md` G55 (R109, R995, R998a, R1447c, R1755b, R1817a, R1967); owner decision 2026-10-26 (Q1: an isolated review's failure is handled in `reviewer-dispatch`, not by the blocked route). `conversion/planning/distillation.md` G80 (R2d, R61d, R78a, R155a, R239): the five input, contradiction, failure, overlap and reconciliation causes and the return condition, merged from the planning group's statement, which no drafts file carried (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `drafts/frame.mapping.md`). G80's target "the routing layer" is not carried: the target is `review.dispose` (schema §6, owner 2026-10-26; frame departure F3). Re-entry from the first step: schema §6b. Conflict settled (owner, 2026-11-02, A3): G55's reading. G80's "one exact owner decision" is not carried; a lone remaining owner decision is not the blocked route: it is asked at a step whose `Stop` permits it, or recorded as an open line (schema §4; A4a, 2026-11). Which steps may stop for it: only a step whose `Stop` permits (schema §4, A4a, 2026-11; owner, 2026-11-02, STATUS decision log (2), restated 2026-11-03: "a non blocking stop is only possible when the action itself requires or allows user input").

## context-rules · Context rules

**Status:**
draft

**Summary:**
Read every input from the repository at the observed commit, never from memory; a route carries only what its Information names.

**Statement:**
Context rules that hold for every action, stated once. Read every artifact and record from the repository at the commit the command observed, never from conversation memory: a dependency artifact seen earlier in the session is re-read from disk before it is used, because it may have changed. A route passes only what its Information names: the owner's actual words where the receiver needs them, the handoff point and, where the receiving action accepts them, specific questions, issues or initial ideas; it carries none of the sending action's limits, gates or disclaimers, and no scope, files, tasks, procedure or plan content, which the receiver takes from the repository. The receiving action takes its authority and restrictions from its own definition, the recorded approvals and the records, never from the route. An isolated reviewer receives no presiding-agent summary, claim map, risk list or conversation; it reads the products, the diff from the baseline and the evidence itself. Whether a review is isolated is decided by `review.isolation`, named by the `Isolation` field of the two gate review actions, `review.planning` and `review.delivery`, and never by a review step; the profile's model and reasoning are chosen by `model-roles` and never change that decision, and no agent decides its own session.

**Kit source:**
`conversion/frame/distillation.md` G56 (R226, R248, R874, R906, R914, R1018, R1042, R1088, R1120, R1127, R2292). Schema §6a; the gate actions' `Isolation` field: schema invariant 16.

## record-header · Record header

**Status:**
draft

**Summary:**
The key: value header the record-header helper writes at the top of every entry.

**Statement:**
Every entry starts with the record header, which the command writes through the `record-header` helper; the agent writes the body under the template's headings. The header is a block of `key: value` lines, one record with the entry's declared properties. Its lines, in order: `entry` (ledger entries, numbered chronologically within their ledger) or `version` (artifact entries); `kind`; `record`; `idea` or `change`; `action`; `route`; `date`; `session`; `source` (what the action read or worked on); `purpose` (what it set out to do and why); `authority` (the owner's words it rests on, or none needed); `base` (the commit observed at entry); `summary` (the result in one line); then the entry's declared properties in the same block, so the whole block is one queryable record. The heading names the number, the kind, the action and the route; the date is a field, not the heading. Sequence items carry their fields as `key: value` lines under the item heading, so ideas, sequences and their items, and changes are all observable from their front matter.
The base commit every entry carries is the commit the command observed at entry, distinct from the trusted checkpoint the route committed. The approval an entry rests on is preserved in the entry itself, as the owner's words and the sequence they authorized, and no separate confirmation artifact exists; an earlier owner message is reused as the approval only when it covers the exact explanation and sequence. What an action declares before it writes (the authorized entry, the authority evidence, the workflow and gate, the approved scope, the branch and the checkpoint) is this header plus the route's commit and trailers; the working mode and the target are the routing layer's.
An owner direction about what must happen at a later boundary is carried as the approval recorded on the entry that boundary's step reads (for example the review entry's `execution-approved` property), applied and discharged when the boundary is reached and never copied into a route; a current-session stop, hold or no-write direction lives in the session and needs no record; no directive registry exists; a receiving action checks the exact predecessor result and its own gate under the unchanged originating authority even when the entry names differ.

**Kit source:**
`conversion/frame/distillation.md` G57 (R336, R622, R1814a). `conversion/planning/distillation.md` G81 (R45d, R50c, R51–R58, R113–R121, R133c, R506b, R1216): "the header the command writes", the reuse of an earlier owner message as the approval, and the pre-write declaration (the kit's declaration of working mode, target, authorized entry, authority evidence, workflow and gate, approved scope, branch and checkpoint) as the header plus the route's commit and trailers, merged from the planning group's statement, which no drafts file carried (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `drafts/frame.mapping.md`). The header's shape: owner decision of 2026-10-27 (STATUS decision log; planning decision row R1216), which both statements already carried.

## findings-route · Default findings route

**Status:**
draft

**Summary:**
Every action's one default route to review.dispose, taken when its review entry has an open line.

**Statement:**
Every action has one default `findings` route, a re-route to `review.dispose`, stated here once. Consecutive review steps run as one batch. An `open` line stops the procedure at the first non-review step after it, and the findings route leaves there; the agent does not carry a known prior finding into an approval or a write. No terminal route is taken while a line is open. Local findings never interrupt: they are corrected in place and the line is marked `corrected`. `review.dispose` receives the whole review entry, so a batch's open lines are disposed together. An owner decision, permission or direction needed at a step whose `Stop` does not permit a stop is recorded as an open line too, and leaves by this route.

**Kit source:**
Schema §3 (review: batches and interruption), §3a, §6 (the default `findings` route) and invariant 14. Schema §4, where a step may stop (A4a, 2026-11). Added as a preamble topic at A3 (owner, 2026-11-02; B1 card question: the default route and the open-line stop had no topic).

## how-to-work · How to work an action

**Status:**
draft

**Summary:**
The order of work for any action: rules, procedure, entries, route.

**Statement:**
1. Read the always-on rules first.
2. Follow the procedure step by step. At each step, check the rules and facts it references.
3. Write each entry under its template, with the header the `record-header` topic describes.
4. Finish by taking the route the procedure selects.

**Kit source:**
The "How to work this action" text B1b accepted (`openspec/changes/archive/2026-10-29-runtime-card-efficiency/cards/baseline-v2.md`), without its card-layout pointers, which are C1's. Added at A3 (owner, 2026-11-02; B1 card question: text written only for the card needs a design source).

## how-to-read-a-step · How to read a step

**Status:**
draft

**Summary:**
What each step type and step field means; the glossary for agents.

**Statement:**
Each step in a procedure has a type, a label, a sentence and fields.
Step types:
- **observe** reads something and changes nothing.
- **judge** applies rules to facts and settles something. Without `Options` it develops content, usually with the owner; with `Options` it chooses among them.
- **review** checks the output of earlier steps and adds its line to the action's review entry. It has no Options and no Stop: it reports, and `review.dispose` decides.
- **act** changes the working tree as the action's work (writing an artifact in place, implementation). It never commits.
- **delegate** hands a bounded task to another session and waits for its return.
Fields:
- `Ref`: the facts, rules and helpers the step uses, by id; a `Ref` of `steps` names an earlier step. A helper is a command the step may run to read a fact.
- `Of`: the earlier steps whose output a review checks.
- `Against`: the catalogue entries the product is checked against.
- `Produces`: the record entry the step drafts or writes.
- `Mutates`: what changes, as a class.
- `Options`: the possible answers.
- `Stop`: `always`, or `only if <condition>`.
- `Ask`: what the owner is asked: approve an entry or thing, choose among options, or answer a question.
- `Blocked if`: a condition that takes the blocked route.
- `Invokes`: the worker action a delegate step starts; each unit it opens starts the worker with the worker's own Context.
- `Passes`: the information handed to the worker.
- `Expects`: the drafts the worker leaves.
- `Then`: what the action does with the worker's result.
An action's Notes and every Kit source are provenance for maintainers; they are not part of what the agent runs and are not rendered for it.

**Kit source:**
The "How to read a step" text B1b accepted (`cards/baseline-v2.md` in the archived runtime-card-efficiency change), which quotes schema §3 and §4; the `delegate` type and its four fields are added from schema §3 (`delegate`), since this topic covers every action; the last sentence answers the B1 card question whether Notes are for the agent. Added at A3 (owner, 2026-11-02; B1 card questions: a design source for card-only text, and a glossary of step types and fields).

# Rules

The 23 rule items this workflow drafted (pass 4b, 2026-10-26: `build.coding`, `docs.agent-instructions`, `review.isolation` complete, and twenty addenda to the planning rules) live in `drafts/rules.md` since the rules merge sitting (distiller, 2026-10-26; owner decision of 2026-10-26: whole rules, no addenda). The addenda are merged into the planning Statements there, each item carries an Intent and the lead-phrase style, and its Kit source names this workflow's groups (G6–G31); `drafts/rules.mapping.md` traces every paragraph and records the duplicates cut.

# Information

Retired here: the `change` item (Change artifacts) is drafted whole in `drafts/change.md`, and the `research` item (Research artifact) whole in `drafts/planning.md`, each with this file's former text merged in (PA14 catalogue merge).

## change-ledger · Change ledger

**Category:**
record

**Status:**
draft

**Definition:**
One timeline per change: reviews (one entry per action run, with a line per reviewed step and per incoming finding), evidence, acceptance and completion. Its first entry, origin, is written by change.propose's route and links the idea and, for a sequence item, the item at the sequence commit read; its properties (the change, the idea, the item or none, the summary) make the change observable like an idea, and the proposal stays pure OpenSpec. Every entry's header carries a summary, so a reader takes the change's latest entry for its current state.
The one durable home of actual results from execution on; the ledger stays with the change after archive.

**Location:**
default branch, `openspec/changes/<name>/ledger.md`

**Write rules:**
Append only, newest last; entries are never edited. The canonical meaning lives in the change artifacts; the ledger records how it was reviewed, delivered, accepted and completed.
Every number given to a done item, a task's proof or a review line stays unchanged from its first durable record through tasks, evidence, review, acceptance, completion and archive. Each material item is a readable section with headings and lists, never a Markdown table.
Origin entry. Written by change.propose's meaning written route, once per change. It records the idea and the commit of its records the change was created from; for a sequence item, the item at the sequence commit read, the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded; and any planning-only exception: the owner's planning-only authority under which the change was planned ahead of an unmet prerequisite, naming the prerequisite, the reason, the planning-only effect and the later condition for going further, or none. The entry is attribution, never a second lifecycle cursor.
Review entry. One `review` entry per action run, drafted as the procedure runs and committed in its final state by the terminal route. Its `subject` property names the records reviewed, one or more of intent, research, proposal and design, specs and tasks, implementation: the independent review before implementation (`review.planning`) names the whole chain, a self-check names what its action wrote. Its `rigor` is Verification, Focused, Deep or Adversarial, as `review.rigor` defines them; its `result` pass, corrected or open; `execution-approved` yes or held, set by `review.planning`'s execution approval only. Its first section records, before any check, the reviewed commit and baseline, the coverage and rigor with their evidence, the round number within the current count, whether the action's review steps were isolated (only `review.planning` and `review.delivery` can be; a self-check entry says none) and, when they were, the reviewer's selection: the owner's selection source (an owner-named pair, or the role and tier through `model-roles`), the selected pair after validation, the requested pair sent to the harness, and the actual pair the harness independently reported or observed, left unknown when no independent source exposes it, since neither the selection nor matching selected and requested values establish the actual value; overrides, frozen-condition conflicts, unsupported choices, request mismatches, the returned validation report and, for a flagged result, the usable-or-unusable decision and its reason; and the containment limits disclosed. Then one line per reviewed step and per incoming item, in step order, as the template says, each a readable section and never a Markdown table: the product and commit checked, the reference, the result (pass; corrected with what was found, what changed and the attempt count; open with the finding's claim, evidence, confidence or limitation, smallest remedy and affected surface) and, for open lines once `review.dispose` has decided, the class, the reach, the disposition with its reason and the resolution or remaining condition. When several open lines reach several layers, `review.dispose` disposes every line and takes one route, to the earliest action any line reaches; the other lines wait in the committed entry, and each later action receives its own when the ordinary routes reach it. The action a line is addressed to records its resolution: applied, or overtaken with the reason when the upstream revision made the correction moot, so a stale correction is never applied. Owner feedback and the review's own findings are kept apart by source. The entry never transcribes the conversation, copies tasks or evidence, or becomes a parallel task system; a round that follows a correction is a new entry, and a reset by owner direction removes or renumbers nothing.
Evidence entries. Record actual automated checks and real-use observations per task proof: command or observation, result, path or commit, limitation. Each proof's result is one terminal result: passed; delegated, naming the accepted source and its result; not applicable, with why; or waived, recording the exact owner waiver and the known limitation, never passed. An applicable check whose evidence is missing or unusable is not verified, with the specific reason, and is kept apart from not applicable. A claim's evidence is reported as supported within tested conditions, contradicted, inconclusive or superseded, with its limitation, never as a score. A permitted correction during execution is recorded in the entry of the proof it affected, as the change and the reason, with the failed run preserved unchanged. The verification of a task's result against its task and proof (`verify-units`) is the Verification section of that task's evidence entry, written in the same run and the same commit as the evidence.
Acceptance entry. Records what the owner accepted, the delivery commit and the approval; no separate acceptance artifact exists.
Completion entry. Records the initial binding, the relied-upon checkpoints, the consequential publication, integration and cleanup results, the archive and synchronization outcome, and the facts needed to recover from an abnormal stop (for dirty, untracked, failed, unmerged, occupied, missing or ambiguous state: repository, worktree, branch, tip, cleanliness, publication, failed operation and recovery owner).
Every entry starts with the record header (preamble `record-header`): a block of `key: value` lines, one record carrying the entry number (chronological within this ledger), kind, record, change, action, route, date, session, source, purpose, authority (the owner's words, or none needed), base commit and summary, followed by the entry's declared properties; the heading names the number, the kind, the action and the route.

**Entries:**
- **origin**
  - Write: append
  - Template: `templates/change-ledger/origin.md`
  - Properties: change, idea, item, summary
- **review**
  - Write: append
  - Template: `templates/change-ledger/review.md`
  - Properties: subject, coverage, rigor, result, execution-approved
- **evidence**
  - Write: append
  - Template: `templates/change-ledger/evidence.md`
- **acceptance**
  - Write: append
  - Template: `templates/change-ledger/acceptance.md`
- **completion**
  - Write: append
  - Template: `templates/change-ledger/completion.md`

**Kit source:**
`conversion/frame/distillation.md` G52 (review entry: R316, R317, R318, R319, R320, R321, R444, R1724, R1843, R1865, R1941b, R1942, R1943, R1995a), G53 (evidence, acceptance and completion entries; write rules: R445a, R536, R1891, R1944b, R1994, R1995b; departure D3: the kit's label classes are not carried, the numbers' stability is). Definition, origin entry and the header line: `framework.md`. Remediation C of the change workflow (distiller, 2026-10-27; owner decisions of 2026-10-27, Q5 and the several-findings rule, leave Q4): the origin entry's four properties (change row R69i; reverses the proposal front-matter decision of the same day), the one-route rule and the `overtaken` resolution on the review entry's lines. The ledger replaces the kit's plan-review.md, findings.md and evidence.md (the clause moved here from the Definition, remediation R2+R4 part 1, audit PA19).

# Facts

Retired here: the `project.context` fact (Project context) is drafted whole in `drafts/planning.md`, with this file's former addendum merged in (PA14 catalogue merge).

## git.changes · Worktree changes

**Status:**
draft

**Definition:**
The worktree's changed and untracked paths, observed by the `git-changes` helper (`git status --porcelain=v1 --untracked-files=all`), which the step that needs them calls. Read by `review.delivery` (`read-delivery`) and `change.complete`'s cleanliness checks. Dirt needs semantic attribution: its presence alone proves no authority and selects no route.

**Observed by:**
git-changes

**Use:**
selective

**Kit source:**
`conversion/frame/distillation.md` G32 (R337); `conversion/frame/catalogue-additions.md` `fact:git.changes` and `command:git-changes`. Observer chosen in pass 4b under the owner's decision of 2026-10-26 (T4; `for-owner.md` A9): a selective fact needs a helper the step calls.

## plan.artifacts · Plan artifacts

**Status:**
draft

**Definition:**
The ordered inventory of the change's planning artifacts with their paths, as OpenSpec status reports them. Read by `review.planning`; its command pastes it for `read-plan`. Presence is structural only and says nothing about quality.

**Observed by:**
plan-readiness

**Use:**
always

**Kit source:**
`conversion/frame/distillation.md` G33 (R346); `conversion/frame/catalogue-additions.md` `fact:plan.artifacts`.

## plan.progress · Plan progress

**Status:**
draft

**Definition:**
The task ledger's total, complete and remaining tasks, the next task's location in the tasks entry, and its state (blocked, ready, all done) with the CLI's completion criteria, observed through the `openspec-apply-instructions` helper (`openspec instructions apply --json`) by the action commands of `change.execute`, `review.delivery` and, on re-entry, `change.write`, which paste it with the action. Read by `change.execute`, by `review.delivery`'s `read-delivery` and by `change.write`'s `read-approved-meaning`, so a plan revision sees which tasks are ticked and leaves them unedited. The CLI-controlled states and criteria are the fact's values and are preserved; a blocked state is a blocked cause for the route. The supervising agent ticks the tasks entry after verifying each unit; workers never call the CLI or tick. Task state is not proof, review or acceptance.

**Observed by:**
openspec-apply-instructions

**Use:**
always

**Kit source:**
`conversion/frame/distillation.md` G34 (R347, R1247); `conversion/frame/catalogue-additions.md` `fact:plan.progress` and `command:openspec-apply-instructions`. Observer chosen in pass 4b under the owner's decision of 2026-10-26 (T4; `for-owner.md` A9): an always fact is observed by the action command, which runs the helper and pastes the result. `change.write` added as a reader by the change workflow's remediation C (distiller, 2026-10-27; change for-owner A4, leave Q4).

# Commands

## admission · Admission

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by every action command and route command. It checks that the current frame admits the action and the write (the target, the owner-authorized entry and the authority they rest on), reading the records; no stored mode, and no entry merely naming the action, supplies admission, and a frame entry grants no effect beyond the action's own definition. It checks that the selected change's identity and its root agree, from OpenSpec status and apply instructions, fresh per invocation, a check that grants no authority. The facts admission reads (target existence, archive conflicts, entry compatibility, worktree and ancestry) are observed by the command, never asked of the agent. For a write it runs immediately before the admitted commit. A transfer to another session or environment verifies the exact accessible checkpoint before the action starts. Entry authority never waives it. Never agent-facing.

**Effects:**
None on the working tree or the records. A contradiction returns the action `blocked` before the procedure, by the default blocked route.

**Kit source:**
`conversion/frame/distillation.md` G36 (R8a, R103b, R172a, R345); `conversion/frame/catalogue-additions.md` `command:admission` (re-homed from planning). `conversion/planning/distillation.md` G72 (R2c, R4c, R84c, R524c, R1147; `conversion/planning/catalogue-additions.md` `command:admission`) and `conversion/change/distillation.md` G36 (R140b: the transfer checkpoint; change remediation B, owner leave 2026-10-27), merged from the planning copy, now retired (PA14 catalogue merge, remediation R2+R4 part 2; the duplicates cut are in `drafts/frame.mapping.md`). The planning copy's "to the routing layer" in Effects is not carried: the default blocked route goes to `review.dispose` (schema §6, owner 2026-10-26; frame departure F3). The helper replaces the kit's per-skill admission gates and "immediately before the write" checks.

## branch-cleanup · Branch cleanup

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `integrate` after verified publication, or by `change.complete`'s local-only route. Acts only after verified integration: completion tip and accepted checkpoint present in the result, exact parents, clean worktree, no recovery artifacts, no other workspace needing the branch, no unresolved Git operation. Human-managed Paseo workspaces, their worktrees and held branches are reported and preserved, never archived to satisfy cleanup. Historical cleanup of other branches is a separately invoked maintenance operation, never a step, prerequisite or acceptance condition of `change.complete`.

**Effects:**
Removes the plain-Git worktree and deletes the merged local branch without force, and may fast-forward an idle, clean primary checkout that is not the caller; a retained local default is a note for the owner, never a stop. Failure or uncertainty retains the branch and worktree and reports branch, tip, cleanliness, publication state, failed operation and recovery owner.

**Kit source:**
`conversion/frame/distillation.md` G37 (R280, R394, R515, R516, R533, R534, R2117, R2118, R2119, R2260); `conversion/frame/catalogue-additions.md` `command:branch-cleanup`.

## git-changes · Git changes

**Kind:**
helper

**Status:**
draft

**Definition:**
Called from a step: `review.delivery`'s `read-delivery` and `change.complete`'s cleanliness checks. Observes `git.changes`: runs `git status --porcelain=v1 --untracked-files=all` in the change's worktree and returns the changed and untracked paths with their status, fresh at each call. To build: the kit observes this fact only inside its action runtime, with no helper a step can call.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G32 (R337; R393 for the runtime that observes it today); `conversion/frame/catalogue-additions.md` `command:git-changes`, declared in pass 4b under the owner's decision of 2026-10-26 (T4).

## github-repository-policy · GitHub repository policy

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `integrate` before and immediately before integration. Read-only report of a GitHub repository's effective integration policy: default branch, merge strategies, every active rule for the branch including organization rulesets, classic protection and delete-on-merge. Returns only `direct-eligible`, `pull-request`, `incompatible` or `unresolved`; empty rulesets or a 404 never prove protection absent; a required pull request, disabled merge commits or an unsupported route is never `direct-eligible`. Settings constrain the route.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G38 (R396, R493, R495, R2106, R2107, R2108); `conversion/frame/catalogue-additions.md` `command:github-repository-policy`.

## integrate · Integrate

**Kind:**
route

**Status:**
draft

**Definition:**
Run by `change.complete`'s `archived` route command after the acceptance stop. Integrates the accepted completion tip into the qualified default with a verified no-fast-forward merge whose parents are the target then the completion commit, preserving every relied-upon checkpoint; recovery checkpoints the result needs must be contained first. Resolves one publishing destination from Git configuration; requires a direct-eligible repository policy, re-read immediately before integration (`github-repository-policy`); any other result stops with no pull-request fallback, bypass or settings change. A remote-aware view keeps three roles apart: the qualified published default or prerequisite ref is the comparison base, the local change branch is the governed lineage, the same-named remote topic branch is the publication destination; tracking configuration, push remotes and an older topic checkpoint never change the first. A bounded diff is reported as unavailable only when the relationship is insufficient or unknown and cannot be corrected safely. Fetches and compares the target before merging, verifies parents and tree scope, pushes once without force and reads the result back. Verified refs establish the result. Takes the paths from the read-only `integrate-paths` report and runs `branch-cleanup` once after verified publication. Updates from the default merge, never rebase: an active branch that must take a default update merges default history and never rebases or rewrites relied-upon checkpoints; drift that touches meaning or evidence returns to its owning action. Authority is the calling action's. Publication cadences are the install-time policy.

**Effects:**
Merges into the qualified default and pushes once without force; no extra evidence commit, tag or note. `stopped` or `partial` is not success, a conflicted or unverified worktree is retained and reported, and nothing is rolled back.

**Kit source:**
`conversion/frame/distillation.md` G39 (R398, R475a, R489, R491, R492, R497, R499, R503, R504, R505, R527, R528, R530, R532, R1908, R2116, R2120, R2121, R2124, R2226, R2257, R2258, R2259); `conversion/frame/catalogue-additions.md` `command:integrate`.

## integrate-paths · Integrate paths

**Kind:**
helper

**Status:**
draft

**Definition:**
Run read-only by `change.complete`'s completion and by `integrate`, and callable on its own. Reports the literal repository-relative paths integration checks for an accepted completion tip, from the planning base, the completion tip and the qualified default, including both sides of renames and deletions. The caller passes every reported path unchanged and computes no Git paths itself.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G39 (R398, R497, R499, R530); `conversion/frame/catalogue-additions.md` `command:integrate-paths`. Callable on its own (owner, 2026-11-02, A3; reverses mapping Q2's "kept as text").

## model-roles · Model roles

**Kind:**
helper

**Status:**
draft

**Definition:**
Run read-only by `session-launch` and `reviewer-dispatch`, and by the presiding agent to compose a launch statement. Resolves the model and reasoning pair for a profile from the kit's role configuration and the project overlay: a role names its default, first-line and extraordinary tiers; the keys `stage-1-plan-review` and `stage-1-change-review` serve the `reviewer` profile. Roles choose only model and reasoning, never whether a review is isolated. An owner-named pair overrides the role and counts as approval (`user-selected`). A tier above default is a situational recommendation with reasons and needs the owner's recorded approval under every setting; no automatic criterion selects a tier. No usable profile (missing, malformed, cyclic, uncovered) refuses before any launch and asks the owner for one pair, recommending one with a short reason and listing the options; an in-context review asks no reviewer question, and nothing is inferred from the producer, provider defaults or earlier reviews. The producer's current harness, model and reasoning are resolved only after isolation is selected and only as a diagnostic record; an earlier configuration transition in the thread stays diagnostic and never replaces an unambiguous current value or selects the reviewer. The pair is validated against the live inventory by exact id and thinking option; an unavailable pair stops and is never substituted.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G40 (R217, R227, R231, R232, R289, R292, R293, R294, R1756, R1757a, R1758, R1840, R1850b, R1861, R1862, R2267, R2268, R2270, R2271, R2281); `conversion/frame/catalogue-additions.md` `command:model-roles`.

## openspec-apply-instructions · OpenSpec apply instructions

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by the action commands of `change.execute` and `review.delivery`, which paste the result with the action; a step may call it again after ticking a task. Observes `plan.progress`: runs `openspec instructions apply --change <name> --json` for the selected change and returns the task totals, the next task's location in the tasks entry and the CLI's state (blocked, ready, all done) with its completion criteria, unchanged. To build: the kit's apply skill called the CLI directly and no kit helper wraps it; the CLI's own behaviour is OpenSpec's.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G34 (R347, R1247; R1158 for the CLI command it runs); `conversion/frame/catalogue-additions.md` `command:openspec-apply-instructions`, declared in pass 4b under the owner's decision of 2026-10-26 (T4) and C3.

## openspec-archive-rehearsal · OpenSpec archive rehearsal

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `plan-readiness`, by `review.delivery`, and by `change.complete`'s `archived` route command before the real archive. Rehearses the pinned archive in a temporary copy: records the OpenSpec version, compares each `MODIFIED` requirement's complete accepted scenario set with the delta (never titles or a passing validator alone), requires explicit replacement operations for an intended scenario-set replacement, validates the specs strictly, checks the prospective tree and merge against the target, and fails closed when validator and archive guards disagree. A rehearsal that cannot be set up fails readiness; merge conflicts it finds are reported and do not block. It adds evidence and never replaces the direct comparison; the judgment Show cannot establish (notes, migration meaning, authority, recovery) stays with the review. At completion it also runs the bounded whitespace policy: preserved captured evidence proven byte-identical is non-blocking, the synchronized-spec end-of-file correction is rehearsed first, and the final prepared commit is checked against the target with the accepted checkpoint as baseline. Never ignore whitespace globally. Labelled findings are not review findings and never go to the owner.

**Effects:**
Never mutates the active change or accepted specs. At completion, completion-owned output gets only the supported formatting corrections with the original failure and byte diff preserved, and the synchronized-spec end-of-file correction is applied only as recorded. The result is recorded in the completion entry.

**Kit source:**
`conversion/frame/distillation.md` G41 (R399, R543, R544, R545, R546, R547, R548, R549, R551, R564a, R1990); `conversion/frame/catalogue-additions.md` `command:openspec-archive-rehearsal`. Callers as G44 states them. `conversion/change/distillation.md` G35 (R141c: the setup failure and the merge conflicts; change remediation B, owner leave 2026-10-27).

## openspec-preflight · OpenSpec preflight

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by the action command of every action that writes OpenSpec artifacts or records, before the write. Compatibility preflight against the pinned OpenSpec contract: the kit pins one OpenSpec version and contract (supported tools, the commands the kit uses, the structured fields it reads, the skill roots). Resolves the exact runtime and consumes `doctor --json`; uses Status for the selected root and action context and `context --json` only when Status leaves the relationship ambiguous, stopping rather than inventing a root selector. Admits only that one mutation boundary; it is not reused as proof later in the run. Its three results (runtime version and compatibility, Doctor health, schema identity) are the command's own, never agent-facing: an action reads none of them. Runtime identity, health and schema agreement establish neither plan quality nor readiness. The selected change's identity agreement is checked by `admission`.

**Effects:**
Read-only. Stops on an unhealthy, error or conflicting result, preserving unfamiliar warnings exactly for the record.

**Kit source:**
`conversion/frame/distillation.md` G42 (R13a, R330, R342, R343, R344, R401, R554, R555); `conversion/frame/catalogue-additions.md` `command:openspec-preflight`.

## openspec-show · OpenSpec show

**Kind:**
helper

**Status:**
draft

**Definition:**
Called from a step. Shows one spec in full, with scenarios, or one existing change's artifacts, for `project.spec-text`, including the `--deltas-only` inventory of changed requirements and scenarios that the archive-applicability check preserves for `plan-readiness` and `review.delivery`, together with the exact CLI version used. The CLI's own behaviour is OpenSpec's.

**Effects:**
Read-only; none.

**Kit source:**
`conversion/frame/distillation.md` G43 (R560); `conversion/frame/catalogue-additions.md` `command:openspec-show` (re-homed from planning). `conversion/planning/distillation.md` G22 (R300, R317; `conversion/planning/catalogue-additions.md` `command:openspec-show`): "for `project.spec-text`", merged from the planning copy, now retired (PA14 catalogue merge, remediation R2+R4 part 2).

## plan-readiness · Plan readiness

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `change.write`'s route command before the plan's commit and by `review.planning`'s command, whose `read-plan` reads the result; `review.delivery` and `change.complete`'s archive route re-run the archive rehearsal rather than the whole readiness check; an upstream pass waives neither. Complete-plan readiness check: from OpenSpec's status result, confirm every required artifact exists, the proposal and design are unchanged since the approval commit, every task names its proof, every numbered done item in the intent is named by a task's proof or marked for the owner's observation, the task ledger matches the plan, and every planned delta passes archive applicability (`openspec-archive-rehearsal`), comparing the plan's stated specification result with the actual accepted requirements, their complete scenarios and the proposed operations, including planned removals of duplicate scenarios, so a later phase is never the first to find a discrepancy already visible in the planning sources. Unresolved repeated scenario names are a failure even when strict validation passes, unless the current OpenSpec runtime demonstrably requires temporary pre-archive multiplicity and the plan contains one exact completion-owned post-synchronization normalization task with direct final-inventory proof. Content is `review.planning`'s business, not this helper's.

**Effects:**
Records one readiness result: ready, or the exact failure.

**Kit source:**
`conversion/frame/distillation.md` G44 (R559, R565, R1991, R2129); `conversion/frame/catalogue-additions.md` `command:plan-readiness` (re-homed from planning: R532, R533, R538a, R539, R561b, R821, R832). `conversion/change/distillation.md` G33 (R138: the repeated-name rejection and its runtime exception; change remediation B, owner leave 2026-10-27).

## record-header · Record header

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by every action command and route command that writes an entry, before the agent writes the body. Writes the record header, the block of `key: value` lines the `record-header` preamble topic describes, from structured fields the command holds: the entry number or version, the kind, the record, the idea or change, the action, the route, the date, the session, the source, the purpose, the authority, the base commit observed at entry and the summary, followed by the entry's declared properties in the same block. Numbers ledger entries chronologically within their ledger. The agent never composes the header by hand.

**Effects:**
Writes the header block of one entry in the working tree; commits nothing (the route commits the entry).

**Kit source:**
`conversion/frame/catalogue-additions.md` `command:record-header`; the `record-header` preamble topic and its Kit source (frame G57, planning G81); schema §8a "the helper". Declared by A2 (clean-planning-mapping, 2026-11), audit PA29.

## reviewer-dispatch · Reviewer dispatch

**Kind:**
helper

**Status:**
draft

**Definition:**
Invoked by the tool for the review steps of `review.planning` and `review.delivery`, the actions whose `Isolation` is `by review.isolation`, when that rule says isolate; it starts `review.worker`, and the action waits for the drafts. The action's consecutive review steps are one batch, so one dispatch serves them all, as the one-reviewer-per-target-and-baseline rule below already requires. Starts exactly one fresh, contained, read-only reviewer session (the `reviewer` profile) in the change's workspace, delivers only the frozen packet, waits within the ten-minute ceiling, collects one labelled advisory result and ends the session. The packet is the shared review contract (inserted by the helper so the presiding agent cannot omit it), a review identity block built from structured fields (review kind, change, branch, checkpoint and, for a delivery review, the baseline), the calling action's review steps as defined (each step's criteria sentence and its `Against` entries, which are the product and the references `review.worker` reads), the coverage and rigor from the review entry's first line, and any owner feedback verbatim; it carries no presiding-agent summaries, claim maps, risk lists or conversation. The reviewer reads the artifacts, the diff from the baseline and the evidence at the checkpoint itself. Before dispatch the helper verifies the reviewer profile's command, binary and bridge entry against the documented snippet; it edits no host configuration. It refuses to start unless the request states coverage `new` or `effectively new` and a round number of at most three (an owner decision lifts the limit); the round guard counts rounds within one count, so an owner request, which starts a new count, is admitted at a baseline an earlier automatic review already covered. At most one isolated reviewer per target and baseline; a finding starts no reviewer. After collection the presiding agent's command compares the repository snapshot with the frozen baseline (HEAD, refs, index, working tree, worktree entry, shared configuration, apart from a versioned harness-residue allowlist); any change makes the result inadmissible. A result that follows the packet is returned with a validation report; format problems are warnings, returned with the decision text under Effects; an unlocated packet, empty or oversized text is refused. No follow-up, model substitution or send to an existing session; one retry only as the Effects say.

**Effects:**
Starts and ends one read-only reviewer session and returns its result to the waiting action. A failure is handled by its mode. When the post-check finds the repository moved, the collected report is returned marked inadmissible as a result and reusable as input: the presiding agent runs the action's review steps in context starting from it, re-checks each finding against the current state, and records the review as in context from the isolated report at its commit. For a technical failure (no start, no or blank result, oversized text, a refused dispatch) the presiding agent assesses the cause under `recovery.bounded`: a credible correction within its own authority and scope (a mis-invocation, for example) is made and the dispatch retried once; a mysterious cause, a failed retry or anything beyond its authority stops and asks the owner to choose retry or review in context. No partial result is ever used as a review result; no model substitution; a failed attempt does not count against the one-reviewer-per-target-and-baseline guard. With a flagged result the helper inserts, after the result and its validation report, the one decision the presiding agent records before relying on the drafts: usable, admitting them with the format problems as limitations; or unusable, with the reason; neither permits a retry, a follow-up or a model substitution. The decision and its reason go in the review entry's first section, so the text travels with the result and reaches the presiding agent only when the decision has to be made. The containment limits (configured read-only access plus the repository post-check, not a sandbox; extensions run with the process's permissions; the post-check cannot see pushes or writes outside the repository; missing external evidence is a reported limitation and no reason to widen tools) are recorded in the review entry with the result.

**Kit source:**
`conversion/frame/distillation.md` G45 (R307, R309, R310, R311–R313 (the usable-or-unusable decision, re-targeted in pass 4b from the plan review, which 4b had drafted inside `change.write` and 4c re-pointed to `review.planning`), R314, R1751b, R1759, R1761, R1844, R1845, R1851, R1852, R1853, R1854, R1855, R1856, R1857, R1859, R1860, R1866, R1867); `conversion/frame/catalogue-additions.md` `command:reviewer-dispatch`. Pass 5b: the batch rule cites schema §3 (AU9); the packet names the calling steps' criteria, references, coverage and rigor as structured fields, from `framework.md`'s `review.worker` (Notes and `read-product`'s Blocked if) and schema §3's step fields (AU2); the failure handling by mode is the owner's decision of 2026-10-26 on Q1 (AU1; R1845, R1856, narrowed: the kit's external route is M7).

## session-launch · Session launch

**Kind:**
route

**Status:**
draft

**Definition:**
Run by the route command of every `next` and `re-route` route whose target's Context is `fresh` or `fork`; also the manual fallback. After the route's commit, starts the target action's session where its Context calls for one, in the change's worktree, and delivers a packet the command composes from structured fields: the approval the transition rests on (source and the owner's words), the target action and its target, the branch and checkpoint. The smallest transfer that gives the receiving session the exact governed state it needs is the route's commit plus this packet. The packet routes the session and restates no scope, tasks, procedure or plan content; the receiver reads the repository and takes its authority from its own action and records. One command from the worktree derives repository, branch, change and checkpoint; the caller never supplies them. A launch confirmation setting (`always-ask`, `ask-on-escalation`, `always-external`) is the command's install-time configuration, applied to lifecycle and reviewer launches alike; when it asks, the question is part of the transition, not a stop of the work. The recorded approval covers that one handoff only. The receiver's command runs its own admission and placement checks; a mismatch means the approval does not apply. Never a direct send to an existing session; never direct Paseo commands around the helper.

**Effects:**
Starts the target action's session and delivers the packet; a declined or unavailable launch returns the same packet as a copyable manual handoff. A verified shared-local or same-session transfer verifies the exact local checkpoint and never pushes merely for a handoff, and a handoff never publishes because another agent is taking over.

**Kit source:**
`conversion/frame/distillation.md` G46 (R9a, R10b, R105, R229, R230, R238a, R240d, R243, R246, R249, R252, R272, R273, R408, R620a, R621, R626, R629, R1858, R1914, R2236, R2237, R2240, R2241, R2243, R2256, R2265, R2266, R2282); `conversion/frame/catalogue-additions.md` `command:session-launch`; the launch confirmation setting is assumption A1.

## target-creation-check · Target creation check

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `change.propose`'s write step before the change folder is created, and by the routing layer for a new target. Before the first effect that creates a new target, one bounded read-only observation of the default branch, every accessible live branch head and every open unmerged pull request head (drafts and necessary forks included), pagination exhausted and content reads pinned to immutable ids, plus the active and archive marker paths for the same kind and identity. Returns `clear`, `collision`, `changed` or `incomplete` with its coverage limits; only `clear` is eligible, and inaccessible sources, truncation, rate limits or uncertain identity stop creation with a diagnostic. The observation is bound to repository, identity, default, branch and PR membership and object ids; an earlier observation is reused only after its mutable dependencies are rechecked, and a timestamp is not freshness. Code search and already-fetched refs alone never clear remote duplicates. A negative result shows only no demonstrated duplicate within the evidenced coverage; it is not authority or a reservation.

**Effects:**
Read-only; the scanner polls nothing and moves no refs.

**Kit source:**
`conversion/frame/distillation.md` G47 (R409, R453, R454, R456, R457b, R461, R462, R2227, R2228, R2229, R2231, R2232, R2233); `conversion/frame/catalogue-additions.md` `command:target-creation-check`.

## worktree · Worktree

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by the action command of `change.execute` at entry, and by every command before a change-relative mutation. Before any change-relative mutation it verifies from Git that the process is in the one registered non-primary worktree for the canonical `change/<change-name>` branch at the required checkpoint, and refuses the primary checkout and any missing, wrong, duplicate, detached or ambiguous placement; ordinary authorized dirt is neutral to placement. At execution entry it resolves or creates the change's branch and worktree, once: reuse exactly one matching workspace; an absent branch is created with branch-off from the qualified default at the authorized checkpoint; an existing unoccupied branch is checked out with its exact history and a disclosed comparison limitation; an occupied foreign checkout is never attached, duplicated, deleted or recreated. One branch per change, reused across sessions and corrections; no second branch or nested worktree. Transfer precedes mutation for a Paseo-bound session outside the canonical workspace: the helper provisions or reuses, verifies id, title, path, branch and checkpoint, returns one complete copyable continuation and stops; it launches nothing (that is `session-launch`). The destination verifies its own placement. Immediately before a runnable handoff the recipient's exact local access is verified read-only (the qualified repository, a registered accessible worktree on the named branch, the exact checkpoint present), requalifying and reporting the actual checkpoint if state moved and refusing while an active Git operation, divergence or occupancy conflict makes access unreliable. When automation is unavailable or one attempt stays unresolved after read-only reconciliation, it returns one exact manual command for one owner-run attempt after a fresh precheck, never fabricated. Git and OpenSpec are the live sources of operational state, rediscovered at entry, resumption, handoff, completion and cleanup; later actions rediscover the live branch, tip, worktree, cleanliness and OpenSpec state rather than reading a copied label, and handoffs carry only refreshed facts. No registry or disposition machine.

**Effects:**
At execution entry, creates or reuses the change's one branch and worktree (for a Paseo-bound session, provisions or reuses its workspace). Otherwise refuses a wrong placement before any change-relative mutation.

**Kit source:**
`conversion/frame/distillation.md` G48 (R87, R179a, R190, R196, R197, R198, R201, R204, R210, R211, R214, R215, R406, R466b, R467, R470, R471, R472, R474, R628, R1910, R1912, R1913, R2095, R2096, R2097, R2133, R2134, R2135, R2139, R2140, R2141, R2142, R2143, R2145, R2149, R2219, R2249, R2250, R2252); `conversion/frame/catalogue-additions.md` `command:worktree`.

# Profiles

Retired here: the `planner` profile (Planner) is drafted whole in `drafts/planning.md`, with this file's former addendum merged in (PA14 catalogue merge).

## worker · Worker

**Status:**
draft

**Model:**
From the kit's worker role through `model-roles`: default `claude-bridge/claude-sonnet-5-5` thinking medium; first-line `claude-bridge/claude-opus-5-5` thinking low; extraordinary resolves to the planner role's same tier.

**Definition:**
Runs in a fresh session on one delegated packet, such as a research question; returns results to the planner and never talks with the owner. `execute.worker` and `research.execute` render for it; `change.execute` and `change.complete`, which the kit's role covered, are the planner's or the owner's call in their own Profile fields. It is the cheap delegated worker for research and discovery: work handed to it keeps search output out of the planner's context, and it runs at the worker role's model.

**Kit source:**
`conversion/frame/distillation.md` G59 (R327). First Definition sentence: `framework.md`. Explorer question (STATUS Q6 of 2026-10-18): no new profile; research.execute on this profile is the explorer, and its model is a model-role choice (owner, 2026-11-02, A3).

## reviewer · Reviewer

**Status:**
draft

**Model:**
The `stage-1-plan-review` role (kit default `claude-bridge/claude-opus-5-5` thinking medium) for the plan review, the `stage-1-change-review` key (the planner role) for the delivery review, through `model-roles`, unless the owner names a pair.

**Definition:**
The isolated reviewer (`review.worker`): fresh, read-only by configuration (repository read tools only; no web, no skills, no project instructions, no inherited extensions), started and ended by `reviewer-dispatch` on one frozen packet, returning one advisory result and never talking with the owner. It mutates no reviewed meaning, implementation, record, route, staging or checkpoint, and its selection grants no authority. Containment is configured access plus the repository post-check, not a sandbox; its limits are disclosed with the result.

**Kit source:**
`conversion/frame/distillation.md` G60 (R287, R326, R1738); `conversion/frame/catalogue-additions.md` `profile:reviewer`; `framework.md` (draft, 2026-10-26). Planning G34 (R141) (A2, 2026-11).

## user-selected · User selected

**Status:**
draft

**Model:**
The model and reasoning pair the owner names.

**Definition:**
Runs in whatever session the owner starts it from, with the model they chose. An owner-named model and reasoning pair overrides the profile's role and the launch setting and counts as model and launch approval for that launch. The owner names the pair when a work launch or an action no role covers needs one, or when a profile's configuration is missing, unsupported or ambiguous: the agent recommends one pair with a short reason, lists the available options and dispatches only the owner's choice, recorded as owner-provided and selected-only; an earlier choice is never reused silently.

**Kit source:**
`conversion/frame/distillation.md` G61 (R1757b, R2263, R2269). First Definition sentence: `framework.md`.
