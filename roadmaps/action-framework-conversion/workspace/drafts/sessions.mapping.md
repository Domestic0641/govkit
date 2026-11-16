# Mapping: sessions drafts → rows, held text and routes

S1 of change `design-planner-session-and-launches` (roadmap item A6b), Claude Fable 5.2 high, 2026-11-16. F1 of the same change (Claude Fable 5.2 high, the same day) brought it into line with the owner's answers at the early read: the corrections C1, C2 and C3, the answer Q1 and the text changes A3, A8, A10 and A11, as the change's design D5 settles them ("Owner corrections at the early read"). F2 of the same change (Claude Fable 5.2 high, the same day) fixed the items that the audit listed (`conversion/sessions/audit.md`, part 10); "Items F2 changed" below gives each one. F3 of the same change (Claude Fable 5.2 high, the same day) applied the owner's answers after the audit, as design D5 settles them ("Owner's answers after the audit"): where a change's planner session works (N2), the owner's condition on that answer, with Paseo as one adapter of the session interface, and the model marks of a plan (N1). "Items F3 changed" below gives each one. F4 of the same change (Claude Fable 5.2 high, the same day) applied the corrections after the review of the delivery, as design D5 settles them ("After Change Review round 1"): how the primary checkout is brought up to date after an integration (point C), a held row on sessions that share the primary checkout (point D, item 1), and the route for the roadmaps (point D, item 3). "Items F4 changed" below gives each one. For `drafts/sessions.md`, this file gives:

- what each draft item carries;
- the rows by draft item (the cell for each row is in `conversion/sessions/rows.md`);
- the held items `H-S<n>`, each with its exact target and the text A4b adopts;
- a clause table for each replaced Definition or Effects;
- the route table, with each route's default under the context rule, and the actions that face that choice;
- the settlement of A6a's held items and of the design review's items 2, 7 and 8;
- the drafting choices, each with its reason;
- the departures from the roadmap text and the confirmed meaning;
- the items held for A1d, A4b, C1, the runtime and the roadmap;
- the inputs read and not taken.

Nothing in `openspec-kit2/`, in the kit, in another draft or in a ledger is edited. Every change one of them needs is a held item here.

Short names used below: K is `openspec-kit2/`; W is `roadmaps/action-framework-conversion/workspace/`; "design D5" is the change's `design.md`, decision D5; "point 3" is point 3 of D5's settled design; C1, C2, C3 and Q1 are the owner's corrections in D5, "Owner corrections at the early read"; A1 to A12 are the owner's points at the early read, as the change's `plan-review.md` sorts them ("Execute escalation: owner's read (design D6)", "Sorting of the answers"); N1 and N2 are the two questions that the owner answered after the audit, and "the owner's condition" is the condition on N2, which D5 reads as five points ("Owner's answers after the audit"; the owner's words are in the same `plan-review.md`, "Execute escalation: SA-4 not fixed (design D8)"). "The Paseo layout, L4" is line L4 of the second Paseo table in `drafts/sessions.md`, `# Harness adapters`. Points A to D are the four points that the owner approved after the review of the delivery (D5, "After Change Review round 1"; the owner's word is in the same `plan-review.md`, "Change Review round 1: possible plan change", "Owner's answer").

## Draft items

The last column gives the owner's point at the early read that the item carries, where F1 changed or added it.

| Draft item | Point of D5 | What it carries | Owner's point (F1) |
|---|---|---|---|
| `sessions.planner` | 1 | The always-on part: one planner session per target; never two, and a take-over only on the owner's explicit yes; picking up a result and reporting progress at each owner message; no state line (decision 1, with command `session` › `label`) | A11 (the split); A10 ("Never two"); A3 ("At each owner message") |
| `sessions.planner-session` | 1 | The part shown with the actions: where planner actions run, and where the planner session works; how a change's commands reach its worktree; which session it is; an idea's planner session and its label; the four ways a session becomes a planner session; the check before a label is written; taking over or replacing; a session the owner opens by hand; only the planner session talks with the owner; a long session. Rows R982, R985, R2376b, DR8 (the idea's label). Settles H-A6b-4 and design-review item 2, with H-S1 | A11 (the split); A10 ("Taking over or replacing") |
| `sessions.route-kinds` | 2, with C2 item 8 | The three kinds, the second now "hand the work to another session"; how a route's command settles the kind from the target action's Profile and Context; which session the work is handed to; how a session returns; a new planner session; the return to the planner session and its three outcomes; what a packet holds; when a session has finished. Row DR6 (in part). The route table below applies it to every route | A2 (C2, item 8); A10 ("A new planner session", "When a session has finished") |
| `sessions.context` | C2 | Where the rule applies; resume as the default; the seven reasons for a reset; fresh and branch; a branch carries the work on; who settles it; each action's considerations; the one-line record; the two fixed contexts; changing the model partway; the fallback when neither can be done. With H-S1, H-S2 and H-S30 | A2 (C2, items 1 to 11) |
| `sessions.owner-questions` | 3, as C1 replaces it | A worker never asks the owner and writes its exact question into the records; a worker's question becomes its caller's; the planner settles it when it may; what goes to the owner; the planner brings it in its own words and never changes the issue or the facts; the answer in the owner's words; briefing the worker; after the answer. Settles H-A6b-5 and design-review item 7, with H-S13 and H-S14; records H-A6b-6 and design-review item 8 | A1 (C1, items 1 to 6); A2 ("After the answer") |
| `sessions.launches` | 4 | Only through the interface; no manual owner step; the model, and a profile that never fixes one; who approves which launch; execution follows the approval of the meaning; the launch setting; the approval recorded once; no second session for the same work; a session outside a route; where a session runs, and what the owner's display must show; a refused or uncertain start; limits. Rows R9b, R274, R2311b, R2311h, R2316, R2324, R2344b, R2352b, R2359, R2362, REG2, DR2, DR3, DR4, DR5, DR7, DR9, DR10, SD1, SD3 | A6 (Q1: "The model"); A5 (C3: the table's second row and "Execution follows the approval of the meaning"); A8 ("No second session for the same work"); A2 (`send`) |
| `sessions.from-a-follow-up` | 5, with C2 items 4 and 9 | One call turns a follow-up taken "now" into a planner session; fresh, or a branch; what the call does; the destination that already has a planner session; the owner's "now" is the approval; found later from the commits. Settles H-A6b-1, with H-S18 | A2 ("Fresh, or a branch") |
| `sessions.waiting` | 8 | A short session is waited for in the turn; how a short wait ends badly; read what the session did; a long session ends the turn; the two ways a result is picked up; what is running, and how far it is; a session with no owner. Row SD7, with H-S12 | A3 ("Say what is running, and how far it is") |
| `sessions.orchestration` | 9 | The default pattern; the owner prescribes; the owner asks for a design; the four limits; an unavailable model; running it; a project's own sessions. Rows DR7 (in part), DR8 | A2 (a part's session, and a branch for another model) |
| `sessions.cleanup` | 10 | When cleanup runs, and from where; the three classes of decision 2; the sessions in a worktree that is removed; the target's own planner session; when the list is shown; a later answer; the guards; the report. Rows SD10, SD11. Settles H-L1, with H-S9, H-S10 and H-S16 | A10 (no other session closed without the owner's answer) |
| `sessions.another-repository` | 11 | The owner's yes; sensitive detail removed; a qualified checkout on this host; a planner session there, started fresh, with nothing returning; the sanitized handoff. Rows R2317, R2319, SD5 (in part). Settles H-A6b-8, with H-S18 | A2 (always fresh) |
| command `session` | 6 and 7, with C2 item 10 | The nine operations, what each takes and returns; the reference; the states; the packet; the label and the name (decision 1); the overview that `find` gives with no target. Rows R2311c, R2314, R2320, R2360, R2361, R2379b, REG1, DR6, SD2, SD4, SD5, SD6, SD9. Settles H-A6b-2 and H-A6b-7; gives H-A4b-4 what it asks | A2 (`branch` and `send`); A8 (the overlap check of `start`, and `--unit`); A10 (the conditions of `close`) |
| `# Harness adapters` | 6, with C2 items 10 and 11 | The Pi table (29 lines), the Claude Code table (18 lines) and the two Paseo tables (25 lines for the operations and 7 for the layout). Row SD8, in the Paseo layout | A2 (five new lines for Pi and three for Claude Code: `branch`, `send` and the overlap check) |

The owner's points that change no draft item: A4 (the future idea of assigning a model by judgment and detail) is under "Held for others"; A7, A9 and A12 agree with what S1 drafted (Q2, Q3, Q6, D3 and D4), and A10 and A11 answer Q4 and Q5 with the changes above. What F3 changed for the owner's answers after the audit is in "Items F3 changed" below, and what F4 changed after the review of the delivery is in "Items F4 changed".

## Rows by draft item

Every one of the 34 rows and the 13 drift rows `SD1` to `SD13` has one Home in `conversion/sessions/rows.md`. This table groups them.

| Home | Locator | Rows |
|---|---|---|
| drafted | `sessions.planner-session` | R982, R985, R2376b |
| drafted | `sessions.launches` | R9b, R274, R2311b, R2311h, R2316, R2324, R2344b, R2352b, R2359, R2362, REG2, DR2, DR3, DR4, DR5, DR7, DR9, DR10, SD1, SD3 |
| drafted | `sessions.another-repository` | R2317, R2319 |
| drafted | `sessions.orchestration` | DR8 |
| drafted | `sessions.waiting` | SD7 |
| drafted | `sessions.cleanup` | SD10, SD11 |
| drafted | command `session` | R2311c, R2314, R2320, R2360, R2361, R2379b, REG1, DR6, SD2, SD4, SD5, SD6, SD9 |
| held-text | H-S4 and H-S5 (`session-launch`) | R2344, R2352 |
| held-text | H-S9 (`branch-cleanup`) | SD12 |
| held-text | H-S7 (`worktree`) | SD13 |
| drafted | `# Harness adapters`, the Paseo layout (L2); command `session` | SD8 |

Notes on the rows:

- **The stale rows.** Ten rows cite text the kit has since changed: R9b, R274, R2311c, R2311h, R2316, R2320, R2324, R2359, R2361 and R2362, with the register mention REG1 (`conversion/sessions/drift.md`). Each is placed by the duty it still states. The direct `paseo run` that five of them name was removed from the kit (DR2). What survives is the offer of a session outside a route, and the check of its place before the packet is delivered. Both are drafted.
- **A send to an existing session (F1).** R274, R2324 and DR2 carry today's rule that nothing is sent to an existing session except through the helper's return to the planner. S1 carried it as "only through the interface", with `return` as the one operation that sends. The owner's correction C2 adds `send`, for a session that its caller started (item 10). The rows keep their home: nothing is sent around the interface, and no session is reached that the caller neither started nor returns to.
- **Rows that moved with the split of the planner rule (F1).** R982, R985 and R2376b, and the second locators of R2311b, DR6 and DR8, now name `sessions.planner-session`, where their paragraphs went. No row's home changed.
- **Two clauses are not carried.** R2311h and R2360 say that a Roadmap Develop or Improvement Capture launch "sets no role labels, closes no session and never returns to a planner". Under point 1 the session for an idea is the idea's planner session and has a label. The rest of the clause holds: nothing returns from it to the session that started it, and it closes no session.
- **The note-only rows.** R2344 and R2352 are parent rows that A6a did not hold. Their part about lifecycle handoffs is carried by `session-launch` in K, through the ledger rows R621 and R2236 that these two rows supersede. So their home is that command's held replacement. Their Roadmap Develop and Improvement Capture parts are the sub-rows R2344b and R2352b.
- **SD8 is placed again (F3).** S1 retired its two statements about Paseo's workspace records, because Paseo was to go. After the audit the owner settled that Paseo stays, as one adapter (departure D7), so both are carried by the Paseo layout, line L2. Each is changed by the layout that the owner requires. The first: when more than one workspace fits, the adapter refuses and lists every record. It now looks by the target's title in the repository's project, where today's helper looks by the folder, because every target's workspace has the primary checkout as its folder. The second: there is no one default workspace now, because each idea has a workspace of its own, and a session with no target starts in the workspace of the session that starts it. Its third statement is Git and is drafted: when `origin/HEAD` is not set locally and the remote advertises its default branch, `start` records it with `git remote set-head origin --auto` and uses it (command `session`, "What `start` checks first", its last paragraph). F2 added that sentence to the command: S1 had named the recovery here and not carried it.
- **The abandoned review of SD7 (F2).** SD7's last sentence has two parts. The first is a review that its caller no longer waits for, which today runs on. Here the caller closes a session when the wait for it ended badly or was given up (`sessions.waiting`, "When a short wait ends badly"; command `session`, `close`), and the cleanup at an integration closes one that is left (`sessions.route-kinds`, "When a session has finished"). The second is the helper's private state and diff, which a later call removes. The interface keeps no state of its own outside the session, and what an adapter keeps for a wait is the runtime's ("Held for others").
- **A transition never approves a session outside it (F2).** R2311h and R2362 say that a lifecycle-transition approval never approves a Roadmap Develop or Improvement Capture launch, and the current kit keeps that (`openspec/specs/governed-work/spec.md`, "Non-change launches need an explicit owner request or offer yes"). `sessions.launches`, "Who approves which launch", says it in the sentence after the table: entering an action or approving a route never covers a session outside any route.

### Items F1 drafted

F1 drafted these items from the owner's answers. None carries a ledger row: each carries a point of the owner's read.

| Home | Locator | Owner's point |
|---|---|---|
| drafted | `sessions.context` | A2 (C2) |
| drafted | `sessions.planner-session` (split from `sessions.planner`) | A11, A10 |
| drafted | `sessions.owner-questions`, rewritten | A1 (C1) |
| drafted | `sessions.route-kinds` › "Three kinds", "Which session the work is handed to", "A new planner session", "When a session has finished" | A2 (C2, item 8), A10 |
| drafted | `sessions.launches` › "The model" | A6 (Q1) |
| drafted | `sessions.launches` › "Who approves which launch" (second row) and "Execution follows the approval of the meaning" | A5 (C3) |
| drafted | `sessions.launches` › "No second session for the same work"; command `session` › "What `start` checks first" | A8 |
| drafted | `sessions.waiting` › "Say what is running, and how far it is"; `sessions.planner` › "At each owner message" | A3 |
| drafted | `sessions.planner` › "Never two"; `sessions.planner-session` › "Taking over or replacing"; `sessions.cleanup` › "Removed without asking"; command `session` › "`close`" | A10 |
| drafted | `sessions.from-a-follow-up` › "Fresh, or a branch"; `sessions.another-repository` › "It is a planner session there"; `sessions.orchestration` › "Running it" | A2 (C2, item 6: the considerations of the rules of this file) |
| drafted | command `session` › "`branch`" and "`send`"; `# Harness adapters`, the lines for `branch` and `send` | A2 (C2, items 10 and 11) |
| held-text | H-S1 and H-S2 (schema §6a and §7), H-S30 (each action's considerations) | A2 (C2) |
| held-text | H-S13 and H-S14 (the question in the planner's words) | A1 (C1) |
| held-text | H-S21 (the executor profile) | A6 (Q1) |
| held-text | H-S23 to H-S29 (execution follows the approval of the meaning) | A5 (C3) |

### Items F2 changed

F2 changed these items for the audit's list (`conversion/sessions/audit.md`, part 10). The result for each of the twelve items is in `conversion/sessions/progress.md`, "Sitting F2".

| Audit item | Where | What changed |
|---|---|---|
| SA-1 | H-S29, items 14 to 18, and the second passage of item 6 | Replacement text for the drafted copies of the example files in `W/drafts/templates/`, and for one more sentence of `review.dispose` |
| SA-2 | H-S10, with clause 5 of its table; `sessions.cleanup` › "Every removal is guarded" | The local-only route makes no remote query and changes nothing remote |
| SA-3 | H-S9, with clauses 3 and 5 of its table; `sessions.cleanup` › "Removed without asking" | The operation's own release covers the integrated branch and its worktree, whichever session created them |
| SA-4 | Nothing changed. "Held for others" below; the owner's sheet, N2 | Not fixed: it needs the owner's choice |
| SA-5 | H-S29, item 5; H-S24 (c) and H-S25 (c); drafting choice 25 | Where the owner's word to start a held plan is recorded, and that an unchanged plan is not reviewed again |
| SA-6 | `sessions.launches` › "Who approves which launch", the sentence after the table | Entering an action or approving a route never covers a session outside any route |
| SA-7 | Command `session` › "What `start` checks first", its last paragraph, and the Effects | The recovery of an unset `origin/HEAD` |
| SA-8 | `sessions.waiting` › "When a short wait ends badly"; command `session` › "`close`" | A session whose wait ended badly or was given up is closed by its caller |
| SA-9 | `# Harness adapters`, the Claude Code table | One line added for the stall check of `wait`, marked as a gap |
| SA-10 | `sessions.route-kinds` › "Which session the work is handed to"; the route table, six rows and its list of kinds | A reset of a planner action's context is the third kind, with a new planner session |
| SA-11, SA-12 | The owner's sheet only | Wording |

### Items F3 changed

F3 changed these items for the owner's answers after the audit (design D5, "Owner's answers after the audit"). The result for each point is in `conversion/sessions/progress.md`, "Sitting F3".

| Point of D5 | Where | What changed |
|---|---|---|
| N2, items 1 to 3 | `sessions.planner-session` › "Where planner actions run" (its last two sentences) and "A change's commands run in its worktree"; H-S7, sentences 2 and 3, with clauses 2 and 15 of its table | The planner session works in the primary checkout for the whole life of its target. Once the change's worktree exists, it runs every command for the change inside it. The placement check looks at where a write lands |
| N2, item 4 | `sessions.cleanup` › "From where" | The integration and the cleanup run from the primary checkout |
| N2, item 5 | `sessions.launches` › "Where a session runs" (its first paragraph); `sessions.cleanup` › "The sessions in a worktree that is removed" | Every other session of a change runs in its worktree. What becomes of each kind of session there when the worktree is removed |
| N2, item 6: the passages that a search found | `sessions.from-a-follow-up` › "What the call does"; `sessions.waiting` › "Say what is running, and how far it is"; command `session` › "`start`" (the place), "What `start` checks first" (the caller's change, and the values derived from Git) and "`return`"; H-S4, sentence 6, with clause 2 of its table | Each said or assumed that a change's sessions, the planner session among them, sit in the change's worktree |
| The owner's condition, point 1 | `sessions.planner-session` › "An idea has one too" and "How a session becomes one"; command `session` › "`label`" | The three checks hold, and each is now said: the name is set at an idea's first step, it follows the session into the change, and two sessions in one checkout are told apart by their names |
| The owner's condition, point 2 | `sessions.cleanup` › "The target's own planner session"; `sessions.launches` › "Where a session runs" | The list of leftovers names the finished target's planner session and proposes to close it. It is closed only on the owner's answer |
| The owner's condition, point 3 | Command `session` › "`find` with no target: the overview" and "No list of sessions"; one line in each adapter table | One entry for each idea and change underway, with the source of each part. No operation and no stored list are added |
| The owner's condition, point 4 | `# Harness adapters`: the line "The harness's own list" of the Pi table and of the Claude Code table; the owner's sheet, "Without Paseo" | What each harness's own list can show, and what is missing |
| The owner's condition, point 5 | `sessions.launches` › "Where a session runs" (the three things asked of the owner's display); `# Harness adapters`, its opening and "Paseo"; row SD8 and six clauses placed again ("Clause tables"); "Held for others", with the held note; departure D7 | Paseo is one adapter, chosen by a setting, and each idea and each change is one workspace |
| N1 | No draft text changed. H-S29, one line of its table of passages that stand; "Held for others", one line | The owner approved the reading that the draft already follows |

### Items F4 changed

F4 changed these items for the corrections after Change Review round 1 (design D5, "After Change Review round 1"). The owner answered the planner's four points, A to D, with "approve." (owner, 2026-11-16; the change's `plan-review.md`, "Change Review round 1: possible plan change", "Owner's answer"). The result for each point is in `conversion/sessions/progress.md`, "Sitting F4".

| Point of D5 | Where | What changed |
|---|---|---|
| C, items 1 to 3 | H-S10, sentence 2, with clause 2 of its table | Run from the primary checkout, the cleanup brings that checkout's default branch up to date itself, by a fast-forward, when the checkout is clean and on the default branch. Otherwise it keeps the checkout and reports the reason. Clause 2 is marked reworded, with its text before and after. Every other clause is as it was |
| C, item 4 | `sessions.cleanup` › "From where" (its last two sentences) and "Report" (its last sentence); "Held for others", the row on the local default branch | The rule says what H-S10 says, and the closing message says what is left to do when the checkout was kept. The row is closed as decided |
| D, item 1 | "Held for others": the row on sessions that share the primary checkout, with "Sessions that share the primary checkout: the two cases" below the table | Two cases are named, each with what the adopted text gives and what is left to decide. Nothing is decided, and no rule is added |
| D, item 3 | "Held note for the roadmap", "The route"; departure D7, its last paragraph; "Held for others", the row on the roadmap and the control panel | The route for the roadmaps is named: a Roadmap Develop update, which the owner starts, for three roadmaps. This change edits no roadmap |
| A, B, and D, items 2 and 4 | No draft item and no held text. The owner's sheet (`conversion/sessions/for-owner.md`), `conversion/sessions/progress.md` and the A6b section of `W/STATUS.md` | The sheet records the owner's confirmations, shows the layout as confirmed and lists every step that is left to the owner. Two stale lines are corrected |

## Held items for A4b (exact text)

Each item names its target exactly, gives the passage as it stands and the text A4b adopts. No replacement text names a harness. Items H-S3, H-S6, H-S11, H-S19 and H-S20 cover lines whose wording survives: each gives the passage as it stands after adoption and says what the name `session-launch` then refers to. H-S1 to H-S22 are S1's. F1 changed H-S1, H-S2, H-S4, H-S5, H-S13, H-S14, H-S17, H-S18, H-S19, H-S21 and H-S22, each because it quotes a rule that the owner's answers changed, and added H-S23 to H-S30: H-S23 to H-S29 for execution that follows the approval of the meaning (C3), and H-S30 for each action's considerations under the context rule (C2). F2 changed H-S9, H-S10, H-S24 (c), H-S25 (c) and H-S29 for the audit's list ("Items F2 changed" above). F3 changed H-S4 and H-S7 for the owner's answer on where a change's planner session works, and placed again, in the clause tables, the clauses that S1 had retired or shortened only because Paseo was to go ("Items F3 changed" above). F4 changed H-S10 for the owner's answer on the primary checkout after an integration ("Items F4 changed" above).

The nine lines of `conversion/sessions/mentions.md`, "Adopted and drafted text", are covered as follows:

| File and line | Names | Held item |
|---|---|---|
| `openspec-kit2/framework.md`:2411 | Paseo | H-S9 |
| `openspec-kit2/framework.md`:2514 | `session-launch` | H-S11 |
| `openspec-kit2/framework.md`:2675 | `session-launch` | H-S3 |
| `openspec-kit2/framework.md`:2684 | Paseo | H-S4 |
| `openspec-kit2/framework.md`:2690 | `session-launch` | H-S6 |
| `openspec-kit2/framework.md`:2718 | Paseo, `session-launch` | H-S7 |
| `openspec-kit2/framework.md`:2721 | Paseo | H-S8 |
| `W/drafts/review.mapping.md`:24 | `session-launch` | H-S20 |
| `W/drafts/review.md`:102 | `session-launch` | H-S19 |

### H-S1 · schema §6a: `same` reworded, and the context rule

- **Target (a):** `openspec-kit2/schema/action-schema.md`, §6a "Context and profile", the whole bullet that begins "`Context:` `same`".
- **As it stands:** "`Context:` `same` (the invoking session continues) | `fresh` (a new session with the payload only) | `fork` (a new session carrying the invoking one's context). How many sessions a delegation opens is the delegate step's business (§3): the presiding agent decides the units, and each unit starts the worker with the worker's own `Context`."
- **Text A4b adopts:**

  > `Context:` `same` (the session of this action's profile for this target: for a `planner` action, the target's planner session, whichever session took the route; when that profile has no open session for the target, one is started) | `fresh` (a new session with the payload only) | `fork` (a new session that starts from a copy of another session's conversation, which is left as it was). How many sessions a delegation opens is the delegate step's business (§3): the presiding agent decides the units, and each unit starts the worker with the worker's own `Context`. A unit that is handed back to the worker that did it continues in that worker's session (rule `sessions.context`).

- **Target (b):** the same section: one paragraph added after the paragraph that begins "Context rules that hold for every action (principle 13:".
- **Text A4b adopts:**

  > **The field is the default, and the route settles the session (owner, 2026-11-16).** An action's `Context` and `Profile` say where the action belongs. When a route to the action is taken, rule `sessions.context` settles which session runs it. Resume is the default: the work continues in the session that already holds it, which for `same` is the session the field names. A reset needs one of that rule's reasons. It is `fresh`, or `fork` when the conversation itself is needed and the same session cannot continue. An action that a route enters with `Context: fresh` states such a reason itself, and is not resumed. A reset that the fields do not require is written as one line with the route's commit (§7). An action whose incoming routes carry this choice gives its own considerations in its Notes, in a paragraph that begins "**Session context.**". The tool shows that paragraph with every route that leads to the action.

- **Why:** (a) is point 1, as S1 held it, with two additions by F1. If `same` meant "the invoking session", `review.delivery` and `review.dispose` would run in the executor's session once `change.execute` has a session of its own (design-review item 2). F1 added "when that profile has no open session for the target, one is started", so that `same` also names the executor's own session (H-S21), and reworded `fork`, because a branch may copy a session other than the one that takes the route. The sentence on a unit handed back is C2, item 2. (b) is C2, items 1 to 6: the schema said that the action's field settles the context, and the owner's rule settles it at each route, with resume as the default. The rest of §6a stands. Its sentence "The action itself runs in the planner's session (`Context: same`)" now follows from the definition. The Isolation paragraph of §6a has one clause changed for C3 (H-S29, item 3).

### H-S2 · schema §7: the session trailer, and the line for a reset

- **Target:** `openspec-kit2/schema/action-schema.md`, §7 "Commit convention": the trailer block, and two paragraphs after the paragraph that begins "`git log --format=%(trailers)` is the routing log."
- **Text A4b adopts**, two lines added to the trailer block after `Osgk-Target:`:

  > `Osgk-Session: planner <reference>`
  >
  > `Osgk-Context: fresh, <reason>`

  and the paragraphs:

  > `Osgk-Session` names the session that made the commit: its profile, then its reference, as `osgk session` issued it. The line is repeated for each worker session whose drafts the commit carries. A target's sessions are found from these lines (command `session`, `find`). A line records who made a commit. It never says which session is the target's planner session now: the session's own label says that.
  >
  > `Osgk-Context` is written only when the session context was reset for a reason that the target action's own fields do not require (rule `sessions.context`, "Record a reset"). It names the choice, `fresh` or `branch`, and its reason, in one line. The route's command writes it in the route's commit. When a reset follows a delivery that failed after that commit, the line is stored with the session that was started, and that session's first commit carries it. A route that resumes writes no such line.

- **Why:** points 5 and 6 need a target's sessions to be found from commits, with no stored index. The schema has no session trailer today. The B3 spike proved the lookup with two provisional trailer names (`Osgk-Session` and `Osgk-Session-Entry`) and said they were not decisions. This item proposes one line with the profile in it. The final name is the runtime's to confirm when it builds `find`. F1 added `Osgk-Context` for C2, item 5: the one-line record of a choice that is not the default. A trailer keeps it with the transition it belongs to, and needs no new entry.

### H-S3 · `session-launch`: the heading

- **Target:** `openspec-kit2/framework.md`, line 2675.
- **As it stands after adoption**, word for word: `## session-launch · Session launch`
- **What the name now refers to:** the route command that moves the work to the session the target action runs in. It settles the route's kind and, where a session is started or reached, calls `osgk session` (H-S4). The id is kept so that the 85 ledger rows whose Destination names `session-launch` still resolve (`conversion/sessions/README.md`).

### H-S4 · `session-launch`: the Definition

- **Target:** `openspec-kit2/framework.md`, `session-launch`, the whole Definition (line 2684).
- **Text A4b adopts:**

  > Run by the route command of every `next` and `re-route` route; also the manual fallback. Before the route's commit, it settles the route's kind from the target action's Profile and Context (`sessions.route-kinds`): continue here, hand the work to another session, or return to the target's planner session. It also settles which session receives the work (`sessions.context`): the session that already holds it, which is the default; a branch of that session; or a fresh one. It settles a reset itself where the records and the sessions show the reason, takes one that the session taking the route names with its reason, and writes a reset as one line in the route's commit. It shows the target action's own considerations with the route (schema §6a). After the route's commit, where a session is started or reached, it calls `osgk session` (command `session`): `send` for a session that already holds the work; `start` for a fresh session and `branch` for a branch, in the place that `sessions.launches` gives for it ("Where a session runs"); `return` for the target's planner session, which starts a fresh planner session when none is open. The command composes the packet from structured fields: the approval the transition rests on (the owner's words, or the owner act that covers the launch), the target action and its target, the branch and checkpoint. The smallest transfer that gives the receiving session the exact governed state it needs is the route's commit plus this packet. The packet routes the session and restates no scope, tasks, procedure or plan content; the receiver reads the repository and takes its authority from its own action and records. One command from the worktree derives repository, branch, change and checkpoint; the caller never supplies them. A launch confirmation setting (`always-ask`, `ask-on-escalation`, `always-external`) is the command's install-time configuration, applied to lifecycle and reviewer launches alike; when it asks, the question is part of the transition, not a stop of the work. The recorded approval covers that one handoff only. The receiver's command runs its own admission and placement checks; a mismatch means the approval does not apply. Nothing is sent to an existing session except through `send` and `return`; no session is started, reached or closed around `osgk session`.

- **Clause table:** below, "Clause tables".

### H-S5 · `session-launch`: the Effects

- **Target:** `openspec-kit2/framework.md`, `session-launch`, the whole Effects (line 2687).
- **Text A4b adopts:**

  > Continues in this session; or hands the work to the target action's session, which it resumes, branches or starts fresh, and delivers the packet; or delivers the packet to the target's planner session, starting a fresh planner session when none is open and leaving the result in the records when the packet cannot be delivered now. A declined or unavailable launch returns the same packet as a copyable manual handoff. A verified shared-local or same-session transfer verifies the exact local checkpoint and never pushes merely for a handoff, and a handoff never publishes because another agent is taking over.

- **Clause table:** below.

### H-S6 · `session-launch`: the Kit source line

- **Target:** `openspec-kit2/framework.md`, `session-launch`, the Kit source (line 2690).
- **As it stands after adoption:** the line as it is, word for word, with one sentence added at its end:

  > Redefined by roadmap item A6b (`drafts/sessions.md`: `sessions.route-kinds` and command `session`): the id is kept, and the command now settles each route's kind and starts or reaches sessions through `osgk session`; the clause tables are in `drafts/sessions.mapping.md` (H-S4, H-S5).

- **What the name now refers to:** `command:session-launch` in `conversion/frame/catalogue-additions.md` still declares this command. The line names no harness. Its 29 row ids stay as they are.

### H-S7 · `worktree`: the Definition

- **Target:** `openspec-kit2/framework.md`, `worktree`, the whole Definition (line 2718).
- **Text A4b adopts:**

  > Run by the action command of `change.execute` at entry, and by every command before a change-relative mutation. Before any change-relative mutation it verifies from Git that the command itself runs in the one registered non-primary worktree for the canonical `change/<change-name>` branch at the required checkpoint, and refuses the primary checkout and any missing, wrong, duplicate, detached or ambiguous placement; ordinary authorized dirt is neutral to placement. It checks where the write lands, not where the session that runs the command was started: the target's planner session works from the primary checkout for the change's whole life, and runs each change-relative command inside the worktree (`sessions.planner-session`). At execution entry it resolves or creates the change's branch and worktree, once: reuse exactly one matching worktree; an absent branch is created with branch-off from the qualified default at the authorized checkpoint; an existing unoccupied branch is checked out with its exact history and a disclosed comparison limitation; an occupied foreign checkout is never attached, duplicated, deleted or recreated. One branch per change, reused across sessions and corrections; no second branch or nested worktree. Transfer precedes mutation for a session outside the change's worktree: the helper creates or reuses the worktree, verifies path, branch and checkpoint, and stops; it starts no session and moves none (that is `session-launch`, through `osgk session`), and where no session can be started it returns one complete copyable continuation. The destination verifies its own placement. Immediately before a runnable handoff the recipient's exact local access is verified read-only (the qualified repository, a registered accessible worktree on the named branch, the exact checkpoint present), requalifying and reporting the actual checkpoint if state moved and refusing while an active Git operation, divergence or occupancy conflict makes access unreliable. When automation is unavailable or one attempt stays unresolved after read-only reconciliation, it returns one exact manual command for one owner-run attempt after a fresh precheck, never fabricated. Git and OpenSpec are the live sources of operational state, rediscovered at entry, resumption, handoff, completion and cleanup; later actions rediscover the live branch, tip, worktree, cleanliness and OpenSpec state rather than reading a copied label, and handoffs carry only refreshed facts. No registry or disposition machine. A caller outside the governed actions may name another branch prefix for a branch of its own (`<prefix>/<name>`); the actions never do, and `change/` stays the default.

- **Clause table:** below.

### H-S8 · `worktree`: the Effects

- **Target:** `openspec-kit2/framework.md`, `worktree`, the whole Effects (line 2721).
- **Text A4b adopts:**

  > At execution entry, creates or reuses the change's one branch and worktree. Otherwise refuses a wrong placement before any change-relative mutation.

- **Clause table:** below.

### H-S9 · `branch-cleanup`: the Definition

- **Target:** `openspec-kit2/framework.md`, `branch-cleanup`, the whole Definition (line 2411).
- **Text A4b adopts:**

  > Run by `integrate` after verified publication, or by `change.complete`'s local-only route; run read-only before an integrating action's last owner stop, to take the inventory; and run by the agent to apply the owner's answer to a cleanup list (`sessions.cleanup`). Acts only after verified integration: completion tip and accepted checkpoint present in the result, exact parents, clean worktree, no recovery artifacts, no other worktree or running session needing the branch, no unresolved Git operation. It removes a branch only on one of two releases. The operation's own release covers the integrated branch and that branch's worktree, whichever session created them. The owner's release names a branch exactly, in the owner's words. A branch or a worktree that neither release covers is reported and preserved, and is never removed to satisfy cleanup. The other leftovers (other branches already merged, and worktrees whose branch is gone or merged) are listed for the owner at every integration, each with its tip, its worktree and one recommendation, and removed only on the owner's release (`sessions.cleanup`); listing or removing them is never a prerequisite or an acceptance condition of `change.complete`. An unmerged branch is listed and never removed. A caller may add branch families for one run (`--eligible-prefix <prefix/>`): `archive` prefixes are refused, the default branch is never selected, and every guard still applies; `integrate` passes the declared prefixes only to its cleanup after publication. It removes branches and worktrees only: sessions are closed by `osgk session close` and follow-ups are changed by `osgk follow-up`.

- **Clause table:** below.

### H-S10 · `branch-cleanup`: the Effects

- **Target:** `openspec-kit2/framework.md`, `branch-cleanup`, the whole Effects (line 2414).
- **Text A4b adopts:**

  > Removes the worktree and deletes the merged local branch without force; deletes the branch's remote copy when its tip is the one observed and the published default contains it, except on `change.complete`'s local-only route, which makes no remote query and changes nothing remote; and may fast-forward an idle, clean primary checkout that is not the caller. Run from the primary checkout, it brings that checkout's default branch up to date itself, by a fast-forward, when the checkout is clean and on the default branch; a primary checkout that is not clean, or is on another branch, is kept as it is and reported with the reason. A retained local default is a note for the owner, never a stop. Failure or uncertainty retains the branch and worktree and reports branch, tip, cleanliness, publication state, failed operation and recovery owner. Every candidate is reported as removed, or as kept with the reason. The inventory run is read-only.

- **Clause table:** below.

### H-S11 · `model-roles`: the sentence that names `session-launch`

- **Target:** `openspec-kit2/framework.md`, `model-roles`, Definition, first sentence (line 2514).
- **As it stands:** "Run read-only by `session-launch` and `reviewer-dispatch`, and by the presiding agent to compose a launch statement."
- **Text A4b adopts:**

  > Run read-only by `osgk session start` (command `session`), which `session-launch` and `reviewer-dispatch` call, and by the presiding agent to compose a launch statement.

- **What the name now refers to:** `session-launch` is the route command of H-S4. Every start goes through `osgk session start`, so the pair is resolved and checked in one place, for a route's session, a reviewer, a worker and a session outside a route alike. The rest of the Definition stands.

### H-S12 · `reviewer-dispatch`: how it waits

- **Target:** `openspec-kit2/framework.md`, `reviewer-dispatch`, Definition, the sentence that begins "Starts exactly one fresh, contained, read-only reviewer session" (line 2650).
- **As it stands:** "Starts exactly one fresh, contained, read-only reviewer session (the `reviewer` profile) in the change's workspace, delivers only the frozen packet, waits within the ten-minute ceiling, collects one labelled advisory result and ends the session."
- **Text A4b adopts:**

  > Starts exactly one fresh, contained, read-only reviewer session (the `reviewer` profile) in the change's workspace through `osgk session start`, delivers only the frozen packet, waits for the result in the same turn with `osgk session wait` (each call up to ten minutes, and sixty minutes in all; `sessions.waiting`), collects one labelled advisory result and closes the session.

- **Why:** drift row SD7. The kit replaced the single ten-minute wait by a wait across several calls, with a five-minute stall and sixty minutes in all. A stalled or timed-out reviewer is a technical failure, which the Effects already handle ("no start, no or blank result"), and "No partial result is ever used" already holds. The rest of the Definition and the Effects stand. `reviewer-dispatch` names no harness, so no other clause changes.

### H-S13 · preamble `blocked-route`: the question in the blocker entry

- **Target:** `openspec-kit2/framework.md`, preamble `blocked-route`, Statement, third paragraph: one sentence added after the sentence that ends "(schema §4, where a step may stop)."
- **Text A4b adopts:**

  > The blocker entry gives the question exactly as the session means it and names the session that asks. The planner settles it when it may, and otherwise brings it to the owner in its own words, without changing the issue or the facts (`sessions.owner-questions`).

- **Why:** point 3, as the owner corrected it at the early read (C1). S1's text had the stop quote the question exactly. The owner's answer replaces the quotation: the exact question stays in the records, and the planner presents it.

### H-S14 · `drafts/execute.md`: where the owner sees an executor's question

- **Target (a):** `W/drafts/execute.md`, `change.execute`, Purpose (line 13), the sentence "Runs whole on every entry, first and re-entry alike; what the owner decides at review.dispose's stop comes back as an open item."
- **Text A4b adopts:**

  > Runs whole on every entry, first and re-entry alike; what the owner decides, at the stop the question is routed to, comes back as an open item.

- **Target (b):** `W/drafts/execute.md`, `change.execute`, the blocked route's Information (line 69), the closing clause "what the owner sees (what is blocked and why, the remaining tasks) is review.dispose's stop".
- **Text A4b adopts:**

  > what the owner sees (what is blocked and why, the remaining tasks, and any question that needs the owner, which the planner brings in its own words) is shown in the target's planner session, at the stop of the action that `review.dispose` routes it to (`sessions.owner-questions`)

- **Why:** design-review item 7. `review.dispose` stops only at the round limit, so it never asks the owner about one item. Schema §4 already says that it routes a blocker to the earliest action whose stop can ask. The owner agreed to the change of (a) at the early read (Q6: "fine"). F1 reworded (b) for C1: the question is no longer quoted, and a question that the planner settles itself never reaches a stop.

### H-S15 · `drafts/routing.md`, `session-label`: where the label is kept, and who writes it

- **Target (a):** `W/drafts/routing.md`, command `session-label`, Definition, the paragraph "**Where it is kept.**"
- **Text A4b adopts:**

  > **Where it is kept.** The label belongs to the session, not to the repository, and is never committed. It is stored with the session, and is read and written through `osgk session label` (command `session`). Each write also sets the session's name in the harness's own list of sessions, and `set` and `clear` return the label they replace. Where the command does not exist, the label is the file `.osgk-session-label` at the root of the session's checkout, with the same lines, and the agent reads and writes that file in the command's place.

- **Target (b):** the same Definition, the paragraph "**Who writes it.**": one sentence added after its first sentence.
- **Text A4b adopts:**

  > `osgk session start` writes the label of a session that it starts for governed work, and that session's own admission confirms it.

- **Why:** points 6 and 7, and A6a's H-A6b-2 and H-A4b-4. The last sentence of (a) is the stand-in that A6a's plain-language item D25 proposed to keep. A4b may remove it once the command exists. Two sessions in one checkout would share that file, which is a limit of the stand-in only.

### H-S16 · `drafts/routing.md`: a third cleanup moment

- **Target (a):** `W/drafts/routing.md`, rule `routing.follow-up-outcomes`, Statement, the paragraph "**Cleanup.**"
- **Text A4b adopts:**

  > **Cleanup.** List the orphaned follow-ups for the owner at three moments only: at `change.complete`'s acceptance stop, before the archive; at the stop that closes an idea or confirms its sequence realized; and in the cleanup that ends any other route that integrates a branch into the default branch (`sessions.cleanup`). Do not list them at any other time, such as the start of an action.

- **Target (b):** the same rule, the paragraph "**A cleanup answer.**": one sentence added at its end.
- **Text A4b adopts:**

  > An answer that comes after that route has committed is applied in the same way, and waits for the next route's commit.

- **Target (c):** the same rule, the paragraph "**At the close.**", the sentence "One the owner does not take up stays a proposed idea, and is brought forward again only when later planning finds it aligned ("Proposed ideas")."
- **Text A4b adopts:**

  > One the owner does not take up stays a proposed idea. It is brought forward again when later planning finds it aligned ("Proposed ideas"), or at a cleanup, once its origin has closed and nothing has taken it up (`sessions.cleanup`).

- **Target (d):** `W/drafts/routing.md`, preamble `follow-ups`, Statement, the paragraph "**Cleanup.**"
- **Text A4b adopts:**

  > **Cleanup.** A follow-up whose destination will never be worked on is listed for the owner at three cleanup moments only (`routing.follow-up-outcomes`, "Cleanup").

- **Why:** point 10 and H-L1. For `change.complete` the first moment and the cleanup are the same stop, so the third moment adds integrations of other targets. Item (c) carries the roadmap's "It also covers proposed ideas that never align with any work". A proposed idea is still never orphaned: at a cleanup the owner drops it or keeps it.

### H-S17 · `drafts/routing.md`: adapter item A7

- **Target:** `W/drafts/routing.md`, `# Adapter`, item "A7 · Launches", its whole text.
- **Text A4b adopts:**

  > At cutover the session interface, `osgk session` (command `session`), takes the place of today's session helper. Its `start` replaces the helper's `start`; `return` replaces the return to the planner; `wait` replaces the review poll; `close` replaces the close of a source session; and the session's label, with profile `planner`, replaces the planner mark. `send` and `branch` have no counterpart in today's helper, which starts a fresh session at every handoff: they carry work on in the session that holds it, or in a copy of it (`sessions.context`). The session's name in the harness's own list takes the place of the footer (`sessions.planner`, "No state line"). A follow-up the owner wants started now gets a fresh planner session in one step (`sessions.from-a-follow-up`). A session in another repository starts as `sessions.another-repository` says.

- **Why:** A6a wrote A7 as a note that A6b would design launches. This is that design, in the adapter list's own form. F1 added the sentence on `send` and `branch` (C2, item 10).

### H-S18 · `drafts/routing.md`, preamble `follow-ups`: "Start now" and "Another repository"

- **Target (a):** the paragraph "**Start now.**", its last sentence: "When the owner answers "now", that is a request to work on the follow-up's target now, and it is routed as a new request (`routing.owner-messages`, "New requests and switches")."
- **Text A4b adopts:**

  > When the owner answers "now", that is a request to work on the follow-up's target now. Start a planner session for that target in one step: fresh from the follow-up's note, or as a branch of this session when the conversation itself is needed (`sessions.from-a-follow-up`). This session keeps its own target.

- **Target (b):** the paragraph "**Another repository.**", step 3: "Switch to a checkout that is verified to be the other repository (a qualified checkout), and run that repository's own `idea.intent` with the note. Until the Governance Kit runs these actions, use its Improvement Capture workflow (`osgk-improvement-capture`)."
- **Text A4b adopts:**

  > Start a planner session in a checkout on this host that is verified to be the other repository (a qualified checkout), with the note. It enters that repository's own `idea.intent`, and nothing returns here (`sessions.another-repository`). Until the Governance Kit runs these actions, that session uses its Improvement Capture workflow (`osgk-improvement-capture`).

- **Why:** points 5 and 11; A6a's H-A6b-1 and H-A6b-8. F1 added the branch to (a), for the owner's correction C2 (item 4). Steps 1, 2 and 4 of "Another repository" stand. The Kit source of the preamble topic says "How a session is started in another repository is roadmap item A6b's"; at adoption A4b points it at `sessions.another-repository`.

### H-S19 · `drafts/review.md`: the plan passed route's command

- **Target:** `W/drafts/review.md`, `review.planning`, Notes (line 102).
- **As it stands after adoption**, word for word: "The plan passed route's command (`session-launch`) starts execution; the branch and worktree are execution's. Hold is the kit's plan-only choice, an unmet recorded dependency or a declined launch."
- **What the name now refers to:** the route command of H-S4. It settles this route's kind from `change.execute`'s Profile and Context. Once H-S21 gives `change.execute` its own profile, it hands the work to the executor's session: through `osgk session start` at the first entry, and through `send` when that session is resumed (`sessions.context`). The planner session then ends its turn (`sessions.waiting`, "A long session: end your turn"). The second sentence agrees with C3 as it stands: execution starts without a further question, and "hold" is the owner's "plan only" or an unmet recorded dependency (H-S25). "A declined launch" is the owner's no under `always-ask`.

### H-S20 · `drafts/review.mapping.md`: the route command in the Notes row

- **Target:** `W/drafts/review.mapping.md`, line 24, the row "Notes" of `review.planning`.
- **As it stands after adoption**, word for word: "The route set, the batch through review.worker, the item 29 decision (owner 2026-11-09, question 1) and its held items, the `session-launch` route command"
- **What the name now refers to:** the route command of H-S4.

### H-S21 · `change.execute` and a profile for the executor (with A6a's H-A4b-1)

- **Target (a):** `W/drafts/execute.md`, `change.execute`, the Context and Profile fields, when A4b applies the owner's Q7 answer, point 1 (H-A4b-1 of `drafts/routing.mapping.md`).
- **Text A4b adopts:**

  > **Context:**
  > same
  >
  > **Profile:**
  > executor

- **Target (b):** `openspec-kit2/framework.md`, `# Profiles`: one new item, after `worker`.
- **Text A4b adopts:**

  > ## executor · Executor
  >
  > **Status:**
  > draft
  >
  > **Model:**
  > The level the plan names for the change's execution, resolved through `model-roles`. A profile says what a session is for and what it may do. It never fixes a model. The model comes from the plan, from an agreed orchestration or from the owner's words, and from the profile's role only when none of them names one.
  >
  > **Definition:**
  > Runs `change.execute` in a session of its own, apart from the target's planner session: hands units to workers, checks each result against the plan and ticks the tasks. It never talks with the owner. What it needs, and what it finishes, reaches the target's planner session by its routes. When the work comes back to it, its session is resumed (`sessions.context`). Its session is never the target's planner session, whatever its model.

- **Why:** `sessions.route-kinds` settles a route's kind from the target action's Profile. If `change.execute` kept the Profile `planner`, its session would count as a planner session and would replace the owner's. The owner's Q7 answer asks that the executor's level be "strong enough to verify the work" and takes it from the plan, not from the planner's role (`drafts/execute.mapping.md`, Q7, points 1 and 4). The executor levels themselves are C1's. The owner answered yes to this profile at the early read (Q1), and F1 added the sentences that a profile never fixes a model.
- **Why `same` and not `fresh`.** S1 held `Context: fresh`, from the Q7 answer's "Execute runs fresh". Under H-S1, `same` with the Profile `executor` means the executor's own session for this change. At the first entry there is none, so one is started from the records, in a session apart from the planner's, as the Q7 answer asks. At a later entry that session is resumed when it is still open, which is the owner's correction C2 (item 2). `fresh` would forbid that. This changes the last clause of the Q7 answer's point 1 ("after a stop and a revised plan it starts fresh again"): a fresh executor is now the choice when the context rule gives a reason, not at every re-entry (H-S30 (g)).

### H-S22 · `drafts/routing.md`, `routing.focus`: two sentences

- **Target (a):** `W/drafts/routing.md`, rule `routing.focus`, Statement, "**A label, not authority.**", the sentence "A new session, a fork or a session in another worktree has no label until it gets its own from current direction."
- **Text A4b adopts:**

  > A session that you open, a fork or a session in another worktree has no label until it gets its own from current direction. A session that a route starts, fresh or as a branch, is labelled at its start for the route's target and action, and its own admission confirms that label.

- **Target (b):** the same rule, "**Admission at each action start.**", one sentence added after "The command checks admission from the records, writes the label for GOVERNED, and shows the action with the always-on rules again."
- **Text A4b adopts:**

  > Before it writes the label, it looks for the target's planner session, and it does not start the work in a second one (`sessions.planner`, "Never two").

- **Why:** under point 6, `start` gives a session its label. A6a's sentence reads as if no new session could have one. Both sentences are in the always-on set that A6a tested live, so they are held with A6a's H-A4b-5 and proved live by A4b with the rest of that set.

### H-S23 · `change.propose`: what the approval of the meaning does

- **Target (a):** `openspec-kit2/framework.md`, `change.propose`, step 5 `approve-meaning`, the sentence that begins "State what approval does:".
- **As it stands:** "State what approval does: the change folder is created and the proposal and design written, review follows, and execution is approved separately once the plan passes; approval authorizes no implementation and no effect outside the envelope."
- **Text A4b adopts:**

  > State what approval does: the change folder is created and the proposal and design written, review follows, and execution starts by itself once the plan passes review, inside the effect envelope, when every review finding was fixed inside the approved meaning; the owner may say "plan only" with the approval, which holds the reviewed plan until the owner starts it; a finding that needs a change of meaning comes back to the owner; approval authorizes no implementation before the plan has passed review and no effect outside the envelope.

- **Target (b):** the same action, route "meaning written", Information, the closing words of the line that begins "writes `change-ledger`: origin entry:".
- **As it stands:** "and any planning-only exception, or none"
- **Text A4b adopts:**

  > and any planning-only exception or the owner's "plan only", or none

- **Why:** C3, items 1 to 3. The step's Options, Stop and Ask stand: the owner still approves the meaning at this stop, and says "plan only" in the same answer when they want the plan held. (b) gives that word a record that `review.planning` reads: the origin entry already carries a planning-only exception.
- **Clause table:** below.

### H-S24 · `review.planning` (`openspec-kit2/framework.md`): no second approval

- **Target (a):** `openspec-kit2/framework.md`, `review.planning`, Purpose, its second sentence.
- **As it stands:** "Report findings, decide nothing about them, and, when nothing is open, ask the owner once per approved meaning to execute now or hold."
- **Text A4b adopts:**

  > Report findings, decide nothing about them, and, when nothing is open, settle from the approval of the meaning whether execution starts now or the plan is held; the owner is not asked again.

- **Target (b):** the same action, step 8 `execute-now-or-hold`, whole, with its fields.
- **As it stands:**

  > 8. judge `execute-now-or-hold` · Execute now, or hold?
  >    Only when no line is open. Ask the owner, once per approved meaning, to approve execution within the effects the approved design names, or to hold the plan (the kit's plan-only). The effects themselves were approved with the meaning. The approval persists through fidelity and bounded plan corrections; a meaning correction clears it.
  >    - Options: execute now / hold
  >    - Ref: rules `owner.authority`
  >    - Stop: only if no execution approval is recorded for this meaning
  >    - Ask: approve execution of the reviewed plan within the approved effects now, or hold it
  >    - Produces: `change-ledger` › review

- **Text A4b adopts:**

  > 8. judge `execute-now-or-hold` · Execute now, or hold?
  >    Only when no line is open. Do not ask the owner: execution follows the approval of the meaning. Answer execute now when the owner approved the meaning that this plan carries and every finding of the reviews was fixed inside that meaning; execution then stays within the effects the approved design names. Answer hold when the owner said "plan only" at that approval (the kit's plan-only) and has not since said to start the plan, or when a recorded dependency is unmet. The effects themselves were approved with the meaning. The answer persists through fidelity and bounded plan corrections; a meaning correction goes back to the owner at `change.propose`, and the approval of the corrected meaning covers execution again.
  >    - Options: execute now / hold
  >    - Ref: rules `owner.authority`
  >    - Produces: `change-ledger` › review

- **Target (c):** the same action, the routes "plan passed" and "hold".
- **As they stand after adoption**, word for word: both routes keep their Kind, their `Decided by` lines (the six review steps, then "`execute-now-or-hold` → execute now" for plan passed and "`execute-now-or-hold` → hold" for hold) and their Information.
- **What they now mean:** the step's answer is read from the records and is no longer the owner's reply to a question. "Plan passed" is therefore taken without an owner stop, and its command starts execution (H-S19). "Hold" ends at `held` for the owner's "plan only" or an unmet recorded dependency. A plan held as "plan only" starts when the owner says so: that word enters this action again (H-S29, item 5), and step 8 then answers execute now. The word is recorded as the authority of the review entry that the action then commits, with `execution-approved: yes`. The change ledger is append-only, so nothing is added to the origin entry, which keeps the owner's "plan only". Step 8 reads the later word from that review entry from then on. When the plan is unchanged since it passed, no check is repeated: the recorded results of the review steps stand (H-S29, item 5).
- **Why:** C3. The step keeps its id, its Options and its place, because the routes, the Records line, the Notes and other ledgers name them (`drafts/review.mapping.md`, "Renames": none). The review entry's property `execution-approved` keeps its name and its two values (H-S29, item 4).
- **Clause table:** below.

### H-S25 · `review.planning` as drafted (`W/drafts/review.md`): no second approval, and the acceptance preview stays

- **Target (a):** `W/drafts/review.md`, `review.planning`, Purpose, its last sentence.
- **As it stands:** "Report findings and decide nothing about them; when nothing is open, ask the owner once per approved meaning to execute now or hold."
- **Text A4b adopts:**

  > Report findings and decide nothing about them; when nothing is open, settle from the approval of the meaning whether execution starts now or the plan is held, and present the acceptance preview; the owner is not asked again.

- **Target (b):** the same action, step 8 `execute-now-or-hold`, whole, with its fields.
- **As it stands:**

  > 8. judge `execute-now-or-hold` · Execute now, or hold?
  >    Only when no line is open. Present the acceptance preview with the ask: what execution must prove automatically (each task's proof) and what the owner will later observe or decide (the items marked for them), why each owner item remains necessary, and the task shape the plan takes, inviting feedback or a request for more detail; nothing here is recorded as acceptance. Then ask the owner, once per approved meaning, to approve execution within the effects the approved design names, or to hold the plan. Plan stability alone supplies no execution authority, and the approval is recorded apart from it; the approval persists through fidelity and bounded plan corrections, and a meaning correction clears it.
  >    - Options: execute now / hold
  >    - Ref: rules `owner.authority`, `owner.clear-communication`
  >    - Stop: only if no execution approval is recorded for this meaning
  >    - Ask: approve execution of the reviewed plan within the approved effects now, or hold it; the acceptance preview is presented with the ask
  >    - Produces: `change-ledger` › review

- **Text A4b adopts:**

  > 8. judge `execute-now-or-hold` · Execute now, or hold?
  >    Only when no line is open. Do not ask the owner: execution follows the approval of the meaning. Answer execute now when the owner approved the meaning that this plan carries and every finding of the reviews was fixed inside that meaning; execution then stays within the effects the approved design names. Answer hold when the owner said "plan only" at that approval and has not since said to start the plan, or when a recorded dependency is unmet. Plan stability alone supplies no execution authority: the authority is the approval of the meaning, and the answer is recorded with the approval it rests on. The answer persists through fidelity and bounded plan corrections; a meaning correction goes back to the owner at `change.propose`, and the approval of the corrected meaning covers execution again. Present the acceptance preview in the reply that reports the result: what execution must prove automatically (each task's proof) and what the owner will later observe or decide (the items marked for them), why each owner item remains necessary, and the task shape the plan takes, inviting feedback or a request for more detail; nothing here is recorded as acceptance, and the preview asks nothing.
  >    - Options: execute now / hold
  >    - Ref: rules `owner.authority`, `owner.clear-communication`
  >    - Produces: `change-ledger` › review

- **Target (c):** the same action, the routes "plan passed" and "hold": as in H-S24 (c). They stand word for word, and a plan held as "plan only" starts in the same way.
- **Why:** C3, with its condition that the acceptance preview stays. The preview was presented "with the ask". There is no ask now, so it is presented in the reply that reports the plan's result, beside the few lines on what was launched (`sessions.waiting`, "A long session: end your turn"). The owner can still answer it, and can stop the execution (`owner.continue-or-stop`, "An owner stop applies at once"). The Notes sentence "Hold is the kit's plan-only choice, an unmet recorded dependency or a declined launch" stands (H-S19).
- **Clause table:** below.

### H-S26 · `owner.continue-or-stop`: a passed plan continues into execution

- **Target (a):** `openspec-kit2/framework.md`, rule `owner.continue-or-stop`, Statement, the paragraph "**Permission to act is not permission to continue.**", whole.
- **As it stands:** "**Permission to act is not permission to continue.** Permission to act is recorded separately from permission to continue immediately in the same session; a plan that has passed review stops before execution when continuation was not explicitly authorized, even if execution permission remains available for a later invocation."
- **Text A4b adopts:**

  > **Permission to act is not permission to continue.** Permission to act is recorded separately from permission to continue immediately in the same session. A plan that has passed review continues into execution under the approval of its meaning, which also approves execution inside the approved effects. It stops before execution only when the owner said "plan only" at that approval, even though the owner may start it at a later invocation, or when a finding needs a change of meaning, which goes back to the owner.

- **Target (b):** the same rule, Intent, its last clause.
- **As it stands:** "or execution started on a passed plan without explicit permission to continue."
- **Text A4b adopts:**

  > or execution started on a passed plan that the owner held as "plan only".

- **Target (c):** the same rule, Kit source: one sentence added at its end.
- **Text A4b adopts:**

  > The permission-to-continue paragraph and the Intent's last clause were reworded by roadmap item A6b on the owner's direction of 2026-11-16: execution follows the approval of the meaning, as in today's kit (`.openspec-kit/standards/planning-and-exploration.md#Add requirements for protected planning meaning`); the clause table is in `drafts/sessions.mapping.md` (H-S26).

- **Why:** C3, item 4, fourth passage. The paragraph's first sentence stays: it is a general rule, and "plan only" is its case.
- **Clause table:** below.

### H-S27 · `owner.requests`: one request for a spanning correction

- **Target:** `openspec-kit2/framework.md`, rule `owner.requests`, Statement, the paragraph "**One request for a spanning correction.**", whole.
- **As it stands:** "**One request for a spanning correction.** A correction that spans a meaning change and its remediation gets one consolidated request: the meaning is re-approved at `change.propose` and execution at `review.planning`'s execution approval, and the owner is never made to invoke internal workflows by hand."
- **Text A4b adopts:**

  > **One request for a spanning correction.** A correction that spans a meaning change and its remediation gets one consolidated request: the meaning is re-approved at `change.propose`, that approval again covers execution once the corrected plan has passed review, and the owner is never made to invoke internal workflows by hand.

- **Why:** C3, item 3 and item 4, fifth passage.
- **Clause table:** below.

### H-S28 · `owner.authority`: what the approval of a meaning reaches

Found by the search of C3, item 5.

- **Target (a):** `openspec-kit2/framework.md`, rule `owner.authority`, Statement, "**What an approval reaches.**", its last clause.
- **As it stands:** "; the execution approval is asked once per approved meaning."
- **Text A4b adopts:**

  > ; execution follows the approval of the meaning and is not asked again.

- **Target (b):** the same rule, "**What an approval does not reach.**", its first sentence.
- **As it stands:** "Approving an intent creates no change and authorizes no implementation; approving a meaning authorizes no acceptance, completion, archive or later phase and no effect outside the envelope; planning authority never authorizes implementation."
- **Text A4b adopts:**

  > Approving an intent creates no change and authorizes no implementation; approving a meaning authorizes the execution of its plan once the plan has passed review, inside the envelope and unless the owner said "plan only", and authorizes no acceptance, completion, archive or later unnamed phase and no effect outside the envelope; a request to plan and a planning-only approval never authorize implementation.

- **Target (c):** the same rule, Kit source: one sentence added at its end.
- **Text A4b adopts:**

  > The clause "the execution approval is asked once per approved meaning" (C2, R1885) and the first sentence of "What an approval does not reach" were reworded by roadmap item A6b on the owner's direction of 2026-11-16: execution follows the approval of the meaning (`drafts/sessions.mapping.md`, H-S28).

- **Why:** both passages depend on a separate execution approval. In (b), "later phase" would exclude execution, so it becomes "later unnamed phase", which is today's kit wording ("no acceptance, completion, archive or later unnamed phase authority"). The held paragraph "The envelope is the grant" of the execute mapping (H-R1) already says that the envelope approved with the meaning is execution's grant, and agrees.
- **Clause table:** below.

### H-S29 · the other passages that depend on a separate execution approval

Found by the search of C3, item 5. The search read `openspec-kit2/framework.md`, `openspec-kit2/schema/action-schema.md`, `openspec-kit2/templates/` and every file of `W/drafts/` for the words "execution approval", "approved separately", "execute now", "execution-approved", "plan only", "permission to continue" and any line that has both "execution" and "approv". Each passage that depends on a separate approval is below with its replacement. The passages that the search found and that stand are listed after them, each with its reason. Items 9 to 13 cover the example files of `openspec-kit2/templates/`. `W/drafts/templates/` holds a drafted copy of the same files, which A4b adopts (`drafts/review.mapping.md`, "Drafted templates"). Its line numbers differ, and it has one more example file. F1's list left that copy out. F2 added items 14 to 18 for it, and the second passage of item 6 (audit item SA-1).

| # | Target | As it stands | Text A4b adopts |
|---|---|---|---|
| 1 | `openspec-kit2/schema/action-schema.md`, §3, "Two kinds of review step" | "`review.planning` (the whole chain from objective to tasks, then the execution approval)" | "`review.planning` (the whole chain from objective to tasks, then whether execution starts or the plan is held)" |
| 2 | The same file, §4, "Approve, write, review" | "The execution approval is `review.planning`'s, asked after the plan passes;" | "Execution follows the approval of the meaning: when the plan passes, `review.planning` settles from that approval whether execution starts or the plan is held, and asks nothing more (owner, 2026-11-16);" |
| 3 | The same file, §6a, "Isolation" | "records findings and, for the plan, asks the execution approval;" | "records findings and, for the plan, settles whether execution starts or the plan is held;" |
| 4 | The `change-ledger` item, write rule "Review entry": `openspec-kit2/framework.md`, and the two drafted copies of the item in `W/drafts/review.md` and `W/drafts/complete.md` | "`execution-approved` yes or held, set by `review.planning`'s execution approval only." | "`execution-approved` yes or held, set by `review.planning`'s `execute-now-or-hold` step only: yes when execution follows the approval of the meaning, held when the owner said "plan only" or a recorded dependency is unmet." |
| 5 | `W/drafts/routing.md`, rule `routing.entry-action`, "**Direction that is also an approval.**", its second sentence | "Asking to execute a reviewed plan is the execution approval once `review.planning` has passed it." | "Asking to execute a reviewed plan that is held as "plan only" is the owner's word to start it. `review.planning` is entered again, and the review entry that it commits records the owner's words as its authority. When the plan is unchanged since it passed, repeat no check: the recorded results of the review steps stand, and the last step answers execute now." |
| 6 | `W/drafts/review.md`, `review.dispose`: step `correction-reach`; and the Notes, the sentence that begins "Rework needs" | Step: "the delivery route needs the recorded execution approval of the plan it corrects, and without it the correction reaches the plan." Notes: "Rework needs the recorded execution approval of the plan it corrects;" | Step: "the delivery route needs the plan it corrects to have passed review with `execution-approved: yes`, and without that the correction reaches the plan." Notes: "Rework needs the plan it corrects to have passed review with `execution-approved: yes`;" |
| 7 | `W/drafts/review.mapping.md`, the row of step `execute-now-or-hold`, its last cell | "The acceptance preview presented with the ask (departure D3); Ref adds `owner.clear-communication` (the preview's presentation, G52); Stop and Ask as the card, Ask naming the preview" | "The acceptance preview, presented in the reply that reports the result (departure D3); Ref adds `owner.clear-communication` (the preview's presentation, G52); no Stop and no Ask: execution follows the approval of the meaning (owner, 2026-11-16; `drafts/sessions.mapping.md`, H-S25)" |
| 8 | The same file, the row of route `rework` → change.execute, its last cell | "Under the recorded execution approval; no command" | "Under the approval of the meaning, recorded as `execution-approved: yes`; no command" |
| 9 | `openspec-kit2/templates/examples/change-ledger-run.md` and `templates/examples/change-ledger/review.md`, the opening comment | "with the execution approval" (the run); "then the execution approval" (the review example) | "with the start of execution" (the run); "then the start of execution under the approval of the meaning" (the review example) |
| 10 | The same two files, the header of the `review.planning` entry | "purpose: the independent review of the plan before execution, then the one execution approval"; "authority: owner, 2026-12-02, "Execute now, local only as approved.""; "summary: pass; execution approved" | "purpose: the independent review of the plan before execution, then the start of execution under the approval of the meaning"; "authority: owner, 2026-12-02, "Approve the meaning as presented. Start now." (the meaning approval, which also approves execution)"; "summary: pass; execution starts under the approval of the meaning" |
| 11 | The same two files, the line of step `execute-now-or-hold` | "### execute-now-or-hold · the execution approval" and "No line was open. The owner was asked once for this meaning to approve execution within the approved effects or to hold. Answer: "Execute now, local only as approved." Recorded as `execution-approved: yes`." | "### execute-now-or-hold · execution follows the approval of the meaning" and "No line was open. The owner approved the meaning on 2026-12-02 and did not say "plan only", and no finding needed a change of meaning. The owner was not asked again. Recorded as `execution-approved: yes`." |
| 12 | `templates/examples/change-ledger-run.md` and `templates/examples/change-ledger/evidence.md`, every later `authority:` line that gives "Execute now, local only as approved." | "authority: owner, 2026-12-02, "Execute now, local only as approved."", alone or followed by "(the execution approval recorded on the review entry of 2026-12-02)" or "(the execution approval; the delivery review needs none of its own)" | "authority: owner, 2026-12-02, "Approve the meaning as presented. Start now."", alone or followed by "(the meaning approval, which also approves execution; `execution-approved: yes` on the review entry of 2026-12-02)" or "(the meaning approval, which also approves execution; the delivery review needs none of its own)" |
| 13 | `openspec-kit2/templates/examples/timeline.md`, item 10 and the last list | "`execution-approved: yes` from the owner's one answer"; "and the execution approval is read from the planning review's entry" | "`execution-approved: yes` from the approval of the meaning"; "and whether execution may start is read from the planning review's entry (`execution-approved`)" |
| 14 | `W/drafts/templates/examples/change-ledger-run.md`, the drafted copy of the run: the opening comment (line 4); the header of the `review.planning` entry (lines 85, 86 and 88); and the line of step `execute-now-or-hold` (lines 130 and 131) | "with the execution approval"; "purpose: the independent review of the plan before execution, then the one execution approval"; "authority: owner, 2026-12-02, "Execute now, local only as approved.""; "summary: pass; execution approved"; "### execute-now-or-hold · the execution approval" and "No line was open. The owner was asked once for this meaning to approve execution within the approved effects or to hold. Answer: "Execute now, local only as approved." Recorded as `execution-approved: yes`." | The words that items 9 to 11 give for the run: "with the start of execution"; "purpose: the independent review of the plan before execution, then the start of execution under the approval of the meaning"; "authority: owner, 2026-12-02, "Approve the meaning as presented. Start now." (the meaning approval, which also approves execution)"; "summary: pass; execution starts under the approval of the meaning"; "### execute-now-or-hold · execution follows the approval of the meaning" and "No line was open. The owner approved the meaning on 2026-12-02 and did not say "plan only", and no finding needed a change of meaning. The owner was not asked again. Recorded as `execution-approved: yes`." |
| 15 | The same file, the `authority:` line of each later entry (lines 150, 191, 232, 273 and 314) | "authority: owner, 2026-12-02, "Execute now, local only as approved."", followed by "(the execution approval recorded on the review entry of 2026-12-02)" on lines 150, 191, 232 and 273, and by "(the execution approval; the delivery review needs none of its own)" on line 314 | "authority: owner, 2026-12-02, "Approve the meaning as presented. Start now."", followed by "(the meaning approval, which also approves execution; `execution-approved: yes` on the review entry of 2026-12-02)" on lines 150, 191, 232 and 273, and by "(the meaning approval, which also approves execution; the delivery review needs none of its own)" on line 314 |
| 16 | `W/drafts/templates/examples/change-ledger/review.md`: the opening comment (line 4), the entry's header (lines 15, 16 and 18) and the line of step `execute-now-or-hold` (lines 60 and 61); and `W/drafts/templates/examples/change-ledger/evidence.md`, the `authority:` line (line 15) | The review example: "then the execution approval"; then the header lines and the step's two lines, in the same words as in item 14. The evidence example: "authority: owner, 2026-12-02, "Execute now, local only as approved." (the execution approval recorded on the review entry of 2026-12-02)" | The review example: "then the start of execution under the approval of the meaning"; then the header lines and the step's two lines as item 14 gives them. The evidence example: "authority: owner, 2026-12-02, "Approve the meaning as presented. Start now." (the meaning approval, which also approves execution; `execution-approved: yes` on the review entry of 2026-12-02)" |
| 17 | `W/drafts/templates/examples/timeline.md`, item 10 (line 28) and the last list (line 37) | "`execution-approved: yes` from the owner's one answer"; "and the execution approval is read from the planning review's entry" | "`execution-approved: yes` from the approval of the meaning"; "and whether execution may start is read from the planning review's entry (`execution-approved`)" |
| 18 | `W/drafts/templates/examples/change-ledger/review-disposition.md`, which exists only in the drafted copy: the `authority:` line (line 15), and the line "Affected surfaces and authority" (line 34) | "authority: none needed (the correction stays within the approved meaning; the execution approval of 2026-12-02 stands for the corrected plan)"; "within the approved meaning and the recorded execution approval, so no owner question." | "authority: none needed (the correction stays within the approved meaning; the approval of the meaning of 2026-12-02 stands for the corrected plan and covers its execution)"; "within the approved meaning, whose approval covers execution (`execution-approved: yes`), so no owner question." |

In items 10 to 12 and 14 to 16 the example's owner words change, because the example run no longer has a second answer. "Approve the meaning as presented. Start now." is the meaning approval that the same example already records on its origin entry. The example's effect envelope is "Local delivery only" (the review entry of its idea ledger), which is where that limit belongs.

**Passages the search found that stand, with the reason:**

| Passage | Reason it stands |
|---|---|
| `openspec-kit2/framework.md`, preamble `record-header`: "(for example the review entry's `execution-approved` property)" | The property survives with its name and its values, and is still the record that the next boundary reads. The same holds for each line `execution-approved: yes` of the example files, in both copies |
| `change.propose`, Purpose: "Nothing here starts implementation: a request that asks to build or fix authorizes planning only" | Still true: execution starts after the plan has passed review, and it rests on the approval of the meaning, not on the request |
| `review.planning`: the Records line, the two `Decided by` lines and the Notes sentence that name `execute-now-or-hold` | They name the step, which keeps its id (H-S24, H-S25) |
| `roadmap.sequencing`, "Dependencies and planning ahead": "never infer execution permission or launder missing evidence" | A kept condition: a change planned ahead of an unmet dependency is held. Step 8 answers hold for it |
| `openspec-kit2/templates/change-ledger/review.md` and its drafted copy `W/drafts/templates/change-ledger/review.md`, the comment and the line `execution-approved: yes \| held` | They say that the step sets the property, which is still so |
| `W/drafts/review.md`, `review.planning`, Notes: "Hold is the kit's plan-only choice, an unmet recorded dependency or a declined launch." | It agrees with C3 word for word (H-S19) |
| `W/drafts/execute.mapping.md`, H-R1, "The envelope is the grant" | It already says that the envelope approved with the meaning is execution's grant, with no further approval |
| `W/drafts/execute.mapping.md`, Q7, point 3: "the owner's execution approval covers them" (the plan's marks for each task's context and executor level) | A record of the owner's answer of 2026-11-09, not rule text. After C3 the approval of the meaning covers the reviewed plan with its marks. The owner approved that reading after the audit (2026-11-16: "approve second question"; the owner's sheet, N1) |
| The background documents of `openspec-kit2/docs/`: `context-transitions.md`, `domain-packs.md`, `framework-history.md`, `infrastructure-requirements.md`, `review-design.md` and `rule-mechanics.md` (14 lines) | Non-normative documents outside adoption, which describe earlier states of the design. They are not redrafted. Any later edit is the conversion roadmap's, at cutover |

- **Why:** C3, item 5. Every replacement keeps the conditions that are not the separate approval itself: the effects stay inside the approved envelope, "plan only" holds the plan, a meaning correction goes back to the owner, and the acceptance preview stays.

### H-S30 · each action's considerations for the context rule

- **Target:** the Notes of each action below: one paragraph added at the end, which begins "**Session context.**" (H-S1 (b)). The action's card is the drafted one where a draft replaces the adopted card, and otherwise the card in `openspec-kit2/framework.md`.
- **Text A4b adopts**, for each action:

| | Action | Card | Paragraph added to its Notes |
|---|---|---|---|
| (a) | `idea.intent` | `W/drafts/routing.md` | **Session context.** Resume: the owner's conversation is the input, so this action runs in the idea's planner session. A correction that comes back here from a change resumes that session too, when it is still the idea's planner session. Fresh only for a correction classed effectively new, on the owner's yes. A follow-up taken "now" starts the planner session of another target: fresh from the follow-up's note, or a branch when the conversation itself is needed (`sessions.from-a-follow-up`). |
| (b) | `idea.research` | `openspec-kit2/framework.md` | **Session context.** Resume: it runs in the planner session, which holds the objective that was just approved. The research itself goes to fresh workers when it is large, so that search output stays out of the planner's context (`research.execute`). |
| (c) | `idea.propose-sequence` | `openspec-kit2/framework.md` | **Session context.** Resume: the planner session holds the objective and the research that the sequence is built from. Fresh only for a correction classed effectively new. |
| (d) | `change.propose` | `openspec-kit2/framework.md` | **Session context.** Resume: the conversation that developed the objective is the input to the meaning. Fresh only for a correction classed effectively new, where the earlier reasoning must not be inherited. The older planner session is then closed only on the owner's yes that names it. |
| (e) | `change.write` | `openspec-kit2/framework.md` | **Session context.** Resume: it writes down what was just approved in this session. When the plan or an agreed orchestration names another model for writing the plan, start a branch, so that the conversation behind the approved meaning carries over. |
| (f) | `review.planning` | `W/drafts/review.md` | **Session context.** Resume: the action runs in the planner session, which knows exactly what was written. Its review steps run in a fresh reviewer when `review.isolation` says isolate, and that reviewer is never resumed. |
| (g) | `change.execute` | `W/drafts/execute.md` | **Session context.** At its first entry, fresh: execution runs in a session of its own, with the `executor` profile and the level the plan names, and the plan must be executable from the repository alone. When the work comes back, after a blocker was answered or a review asked for rework, resume the executor's session when it is still open and was on track: it knows the delivery, and it needed only the answer or the finding. Start fresh when a stop of the execution closed the session, when a long run has spent its context, when the blocker or the review shows that it misread the plan, or when the plan was corrected as effectively new. Use a branch only when the plan names another level for the remaining tasks and what the session learned is needed. |
| (h) | `execute.worker` | `W/drafts/execute.md` | **Session context.** A unit starts in a fresh worker: its assignment is bounded, and several units may run at once. A unit that `verify-units` hands back for a small correction resumes the worker that did it, when that session is still open. Start a fresh worker when the result shows that the worker was off track, or when the unit moves to another level. |
| (i) | `research.execute` | `openspec-kit2/framework.md` | **Session context.** A research question starts in a fresh worker. A follow-up on the same question resumes that worker, when its session is still open. A new question, or a worker whose result was off track, gets a fresh one. |
| (j) | `review.worker` | `W/drafts/review.md` | **Session context.** Always fresh, and never resumed or branched: the review must be independent of every earlier conversation, the presiding agent's and an earlier reviewer's alike. A later round that is isolated gets a new reviewer. |
| (k) | `review.delivery` | `W/drafts/review.md` | **Session context.** Resume: the action runs in the planner session, which holds the plan that the delivery is judged against. It never runs in the executor's session. Its review steps run in a fresh reviewer when `review.isolation` says isolate. |
| (l) | `review.dispose` | `W/drafts/review.md` | **Session context.** Resume: findings and blockers are disposed in the planner session, in planning context, whichever session raised them. When no planner session is open, a fresh one reads the records. |
| (m) | `change.complete` | `W/drafts/complete.md` | **Session context.** Resume: acceptance is the owner's, and the owner is asked in the planner session. A reset needs one of the shared reasons, such as a session whose context is spent. |

- **Why:** C2, item 6. These are the thirteen actions that a route or a delegate step leads to ("Actions that face the context choice", below the route table). The paragraphs add nothing to the shared rule's reasons: each says which of them matter for the action, and why. The rules of `drafts/sessions.md` that start sessions outside the actions carry their own considerations in the draft: `sessions.owner-questions` › "After the answer", `sessions.from-a-follow-up` › "Fresh, or a branch", `sessions.orchestration` › "Running it", `sessions.launches` › "A session outside a route" and `sessions.another-repository` › "It is a planner session there".

## Clause tables

One table for each replaced Definition or Effects, and one for each passage that C3 replaces. Each clause is given as it stands at the base and marked **kept** (word for word), **reworded**, **moved** or **retired**, with its place in the replacement or the reason. In the six tables for `session-launch`, `worktree` and `branch-cleanup`, S1 retired or shortened a clause only when it exists because of Paseo. After the audit the owner settled that Paseo stays, as one adapter of the session interface (owner, 2026-11-16; departure D7). F3 placed each of the six again. Its mark says **moved**, or **moved in part** where the rest of the clause is reworded, and its place is a line or the opening of "Paseo" in `drafts/sessions.md`, `# Harness adapters`. The replacement text itself still names no harness, and no clause of these six tables is retired now. F4 reworded one clause that F3 had kept word for word: clause 2 of the `branch-cleanup` Effects, on the owner's answer after the review of the delivery (point C). In the tables for C3, a clause is retired only when it is the separate execution approval itself (owner, 2026-11-16). "Added" rows are new sentences, each with its source.

### `session-launch` · Definition (H-S4)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "Run by the route command of every `next` and `re-route` route whose target's Context is `fresh` or `fork`; also the manual fallback." | reworded | Sentence 1: it now runs for every `next` and `re-route` route, because the kind and the session are settled for each one (point 2, and C2). `fork` is served: sentence 6 names `branch` for it (owner, 2026-11-16, C2, item 4) |
| 2 | "After the route's commit, starts the target action's session where its Context calls for one, in the change's worktree, and delivers a packet the command composes from structured fields: the approval the transition rests on (source and the owner's words), the target action and its target, the branch and checkpoint." | reworded | Sentences 2 to 7. The kind and the session are settled before the route's commit, so that the commit can carry a reset's one line (sentences 2 to 4); the session is started or reached after it, as before (sentence 6). The start is one of three kinds, through `osgk session`. "in the change's worktree" is now given by reference: "in the place that `sessions.launches` gives for it". A change's sessions other than its planner session still start in the change's worktree, so the condition is kept. A planner session, a fresh one included, starts in the primary checkout (owner, 2026-11-16, after the audit, N2), and so do an idea's sessions. "(source and the owner's words)" becomes "(the owner's words, or the owner act that covers the launch)": the kit retired the approval source (drift row SD9) |
| 3 | "The smallest transfer that gives the receiving session the exact governed state it needs is the route's commit plus this packet." | kept | Sentence 8 |
| 4 | "The packet routes the session and restates no scope, tasks, procedure or plan content; the receiver reads the repository and takes its authority from its own action and records." | kept | Sentence 9 |
| 5 | "One command from the worktree derives repository, branch, change and checkpoint; the caller never supplies them." | kept | Sentence 10 |
| 6 | "A launch confirmation setting (`always-ask`, `ask-on-escalation`, `always-external`) is the command's install-time configuration, applied to lifecycle and reviewer launches alike; when it asks, the question is part of the transition, not a stop of the work." | kept | Sentence 11 |
| 7 | "The recorded approval covers that one handoff only." | kept | Sentence 12 |
| 8 | "The receiver's command runs its own admission and placement checks; a mismatch means the approval does not apply." | kept | Sentence 13 |
| 9 | "Never a direct send to an existing session;" | reworded | Sentence 14, first half: "Nothing is sent to an existing session except through `send` and `return`". The return to the planner session is the third route kind (point 2), and today's kit already has it (DR2). `send` resumes a session that the caller started (owner, 2026-11-16, C2, item 10). The condition is kept: nothing reaches a session around the interface |
| 10 | "never direct Paseo commands around the helper." | reworded, and moved in part | Sentence 14, second half: "no session is started, reached or closed around `osgk session`". The condition is kept; only the name Paseo goes from the rule text. For the installation that uses Paseo, the adapter says the same of Paseo's own commands (`drafts/sessions.md`, `# Harness adapters`, "Paseo", its opening) |
| 11 | (added) "It also settles which session receives the work (`sessions.context`): the session that already holds it, which is the default; a branch of that session; or a fresh one. It settles a reset itself where the records and the sessions show the reason, takes one that the session taking the route names with its reason, and writes a reset as one line in the route's commit." | added | Sentences 3 and 4. Owner, 2026-11-16, C2, items 2 to 5 |
| 12 | (added) "It shows the target action's own considerations with the route (schema §6a)." | added | Sentence 5. C2, item 6; H-S1 (b) and H-S30 |

### `session-launch` · Effects (H-S5)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "Starts the target action's session and delivers the packet;" | reworded | Sentence 1: the three kinds, with the two outcomes of a return that does not deliver. The second kind resumes, branches or starts the session (C2) |
| 2 | "a declined or unavailable launch returns the same packet as a copyable manual handoff." | kept | Sentence 2 |
| 3 | "A verified shared-local or same-session transfer verifies the exact local checkpoint and never pushes merely for a handoff," | kept | Sentence 3 |
| 4 | "and a handoff never publishes because another agent is taking over." | kept | Sentence 3 |

### `worktree` · Definition (H-S7)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "Run by the action command of `change.execute` at entry, and by every command before a change-relative mutation." | kept | Sentence 1 |
| 2 | "Before any change-relative mutation it verifies from Git that the process is in the one registered non-primary worktree for the canonical `change/<change-name>` branch at the required checkpoint, and refuses the primary checkout and any missing, wrong, duplicate, detached or ambiguous placement; ordinary authorized dirt is neutral to placement." | reworded | Sentence 2. Three words change: "the process is in" becomes "the command itself runs in". The session that runs the command may sit in another checkout: the planner session works from the primary checkout (owner, 2026-11-16, after the audit, N2). The check and every refusal are kept |
| 3 | "At execution entry it resolves or creates the change's branch and worktree, once: reuse exactly one matching workspace; an absent branch is created with branch-off from the qualified default at the authorized checkpoint; an existing unoccupied branch is checked out with its exact history and a disclosed comparison limitation; an occupied foreign checkout is never attached, duplicated, deleted or recreated." | reworded | Sentence 4. One word changes: "matching workspace" becomes "matching worktree", because the rule names the Git worktree. A harness's own workspace is its adapter's (for Paseo: the Paseo layout, L5) |
| 4 | "One branch per change, reused across sessions and corrections; no second branch or nested worktree." | kept | Sentence 5 |
| 5 | "Transfer precedes mutation for a Paseo-bound session outside the canonical workspace:" | reworded, and moved in part | Sentence 6: "for a session outside the change's worktree". The condition is kept for every session; "Paseo-bound" goes from the rule text. What is Paseo's own, the workspace that such a session needs, is carried by the Paseo layout, L5 |
| 6 | "the helper provisions or reuses, verifies id, title, path, branch and checkpoint," | reworded, and moved in part | Sentence 6: "creates or reuses the worktree, verifies path, branch and checkpoint". The id and the title were those of a Paseo workspace. S1 retired them with it. F3 placed them again: the adapter verifies the workspace's id and title (`drafts/sessions.md`, `# Harness adapters`, the Paseo layout, L5), and the rule text names no harness |
| 7 | "returns one complete copyable continuation and stops;" | reworded | Sentence 6: it still stops; the continuation is returned "where no session can be started", because a session is otherwise started by `session-launch` with no manual step (point 4) |
| 8 | "it launches nothing (that is `session-launch`)." | reworded | Sentence 6: "it starts no session and moves none (that is `session-launch`, through `osgk session`)" |
| 9 | "The destination verifies its own placement." | kept | Sentence 7 |
| 10 | "Immediately before a runnable handoff the recipient's exact local access is verified read-only (the qualified repository, a registered accessible worktree on the named branch, the exact checkpoint present), requalifying and reporting the actual checkpoint if state moved and refusing while an active Git operation, divergence or occupancy conflict makes access unreliable." | kept | Sentence 8 |
| 11 | "When automation is unavailable or one attempt stays unresolved after read-only reconciliation, it returns one exact manual command for one owner-run attempt after a fresh precheck, never fabricated." | kept | Sentence 9 |
| 12 | "Git and OpenSpec are the live sources of operational state, rediscovered at entry, resumption, handoff, completion and cleanup; later actions rediscover the live branch, tip, worktree, cleanliness and OpenSpec state rather than reading a copied label, and handoffs carry only refreshed facts." | kept | Sentence 10 |
| 13 | "No registry or disposition machine." | kept | Sentence 11 |
| 14 | (added) "A caller outside the governed actions may name another branch prefix for a branch of its own (`<prefix>/<name>`); the actions never do, and `change/` stays the default." | added | Sentence 12. Drift row SD13: the kit added this provision after the frame ledger's base |
| 15 | (added) "It checks where the write lands, not where the session that runs the command was started: the target's planner session works from the primary checkout for the change's whole life, and runs each change-relative command inside the worktree (`sessions.planner-session`)." | added | Sentence 3. Owner, 2026-11-16, after the audit: the change's planner session stays in the primary checkout (design D5, "Owner's answers after the audit", N2, items 1 to 3; audit item SA-4). Design D5 asks for a word here only if the adopted sentence needs one. It does: "the process is in" could be read as the session's own place, which would refuse the planner session |

### `worktree` · Effects (H-S8)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "At execution entry, creates or reuses the change's one branch and worktree" | kept | Sentence 1 |
| 2 | "(for a Paseo-bound session, provisions or reuses its workspace)." | moved | To the Paseo adapter: `drafts/sessions.md`, `# Harness adapters`, the Paseo layout, L5. The clause exists only because a Paseo session needs a Paseo workspace beside the worktree, and S1 retired it when Paseo was to go. After the audit the owner settled that Paseo stays, as one adapter (owner, 2026-11-16; departure D7). So the clause is carried there, and the rule text still names no harness. In the layout the owner requires, the worktree needs no workspace of its own; in the fallback it is provisioned as today |
| 3 | "Otherwise refuses a wrong placement before any change-relative mutation." | kept | Sentence 2 |

### `branch-cleanup` · Definition (H-S9)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "Run by `integrate` after verified publication, or by `change.complete`'s local-only route." | reworded | Sentence 1: kept, with two more callers added, the read-only inventory and the agent applying the owner's answer (point 10) |
| 2 | "Acts only after verified integration: completion tip and accepted checkpoint present in the result, exact parents, clean worktree, no recovery artifacts, no other workspace needing the branch, no unresolved Git operation." | reworded | Sentence 2. One phrase changes: "no other workspace needing the branch" becomes "no other worktree or running session needing the branch". Every condition is kept. A harness's own workspace that holds the branch is its adapter's guard (for Paseo: the Paseo layout, L6) |
| 3 | "Human-managed Paseo workspaces, their worktrees and held branches are reported and preserved, never archived to satisfy cleanup." | reworded, and moved in part | Sentence 6: "A branch or a worktree that neither release covers is reported and preserved, and is never removed to satisfy cleanup." The condition is kept for every branch and worktree that is neither the integrated one nor released by the owner, which is everything a person or another session keeps; the name Paseo goes, and so does "archived", which was Paseo's word for putting a workspace away. A held branch is also kept by clause 2 ("no other worktree or running session needing the branch"), the integrated branch included. F2 reworded the sentence: "that the operation did not create" would have kept a change's own branch, which `change.execute` creates (audit item SA-3). F3 placed again what is Paseo's own in the clause: a workspace that a person manages is never archived to satisfy cleanup (`drafts/sessions.md`, `# Harness adapters`, the Paseo layout, L6) |
| 4 | "Historical cleanup of other branches is a separately invoked maintenance operation, never a step, prerequisite or acceptance condition of `change.complete`." | reworded | Sentence 7. "never a … prerequisite or acceptance condition of `change.complete`" is kept. "a separately invoked maintenance operation, never a step" changes: the other leftovers are now listed at every integration, by the owner's decision 2 (confirmed meaning) and the roadmap's A6b item. They are still removed only on the owner's release |
| 5 | (added) "It removes a branch only on one of two releases. The operation's own release covers the integrated branch and that branch's worktree, whichever session created them. The owner's release names a branch exactly, in the owner's words." | added | Sentences 3 to 5. Today's two releases, which point 10 starts from (`.openspec-kit/standards/operations-and-handoffs.md#Assess and clean integrated residue`, step 2; drift rows SD10 and SD11), with one widened by F2. Today's creator release covers only what the same operation created. Decision 2 removes the integrated branch and its worktree without asking, with no condition on who created them, and a change's branch and worktree are created by `change.execute`. So the operation's own release now covers the integrated branch itself (audit item SA-3). The owner's release is unchanged |
| 6 | (added) "An unmerged branch is listed and never removed." | added | Sentence 8. Decision 2, "Never removed" |
| 7 | (added) "A caller may add branch families for one run (`--eligible-prefix <prefix/>`): `archive` prefixes are refused, the default branch is never selected, and every guard still applies; `integrate` passes the declared prefixes only to its cleanup after publication." | added | Sentence 9. Drift row SD12. Its guard for a branch held by Paseo is covered by clause 2, "no other worktree or running session needing the branch". For the installation that uses Paseo, the Paseo layout, L6, carries the guard itself |
| 8 | (added) "It removes branches and worktrees only: sessions are closed by `osgk session close` and follow-ups are changed by `osgk follow-up`." | added | Sentence 10. It keeps the cleanup's three kinds of removal with the three commands that guard them |

### `branch-cleanup` · Effects (H-S10)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "Removes the plain-Git worktree and deletes the merged local branch without force," | reworded, and moved in part | Sentence 1: "Removes the worktree and deletes the merged local branch without force". "plain-Git" set a Git worktree apart from a Paseo-managed workspace, and S1 dropped the word when Paseo was to go. F3 placed the distinction again, with the adapter: `branch-cleanup` removes with Git only a worktree that no Paseo workspace holds (`drafts/sessions.md`, `# Harness adapters`, the Paseo layout, L6) |
| 2 | "and may fast-forward an idle, clean primary checkout that is not the caller;" | reworded | Sentences 1 and 2. **Before:** "and may fast-forward an idle, clean primary checkout that is not the caller;". **After:** "and may fast-forward an idle, clean primary checkout that is not the caller. Run from the primary checkout, it brings that checkout's default branch up to date itself, by a fast-forward, when the checkout is clean and on the default branch; a primary checkout that is not clean, or is on another branch, is kept as it is and reported with the reason." **Why:** the owner's answer after Change Review round 1 (owner, 2026-11-16, "approve." to point C, as the planner recommended it; the change's `plan-review.md`, "Change Review round 1: possible plan change"; design D5, "After Change Review round 1", C). Under the owner's answer after the audit (N2), the integration and the cleanup run from the primary checkout, which is then the caller. So the clause as adopted left that checkout's default branch behind after every integration. The clause's own words stay, and a primary checkout that is not the caller is treated as before. One case is added, for the caller's own checkout, with the owner's two conditions. F3 had kept the clause word for word and had left the choice open ("Held for others", the local default branch, now closed). "Clean" and "idle" are the adopted clause's words, and nothing here defines them further: what they ask when other sessions work in the same checkout is left to decide ("Held for others", sessions that share the primary checkout) |
| 3 | "a retained local default is a note for the owner, never a stop." | kept | Sentence 3 |
| 4 | "Failure or uncertainty retains the branch and worktree and reports branch, tip, cleanliness, publication state, failed operation and recovery owner." | kept | Sentence 4 |
| 5 | (added) "deletes the branch's remote copy when its tip is the one observed and the published default contains it, except on `change.complete`'s local-only route, which makes no remote query and changes nothing remote" | added | Sentence 1. Decision 2 removes the integrated branch "local and remote". Today's command already deletes the remote copy under these conditions (the same standard, step 4). The exception is today's too (the same standard, step 5; ledger rows complete R90b and frame R515, whose Destination is this command): the local-only route publishes nothing, so no published default contains the branch. Its remote copy stays and is reported as kept (clause 6). F2 added the exception, which the first text had lost (audit item SA-2) |
| 6 | (added) "Every candidate is reported as removed, or as kept with the reason." | added | Sentence 5. Drift row SD11 |
| 7 | (added) "The inventory run is read-only." | added | Sentence 6. Drift row SD10 |

### `change.propose` · step 5, "State what approval does" (H-S23)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "State what approval does: the change folder is created and the proposal and design written, review follows," | kept | Clause 1 |
| 2 | "and execution is approved separately once the plan passes;" | reworded | Clause 2: "execution starts by itself once the plan passes review, inside the effect envelope, when every review finding was fixed inside the approved meaning" (C3, item 1). The separate approval goes; "once the plan passes" and the envelope stay |
| 3 | "approval authorizes no implementation" | reworded | Last clause: "approval authorizes no implementation before the plan has passed review". The approval now reaches execution, but only after review |
| 4 | "and no effect outside the envelope." | kept | Last clause |
| 5 | (added) "the owner may say "plan only" with the approval, which holds the reviewed plan until the owner starts it" | added | Clause 3. C3, item 2; today's kit (`.openspec-kit/standards/planning-and-exploration.md#Add requirements for protected planning meaning`: "unless the owner withholds execution at confirmation (plan-only)") |
| 6 | (added) "a finding that needs a change of meaning comes back to the owner" | added | Clause 4. C3, item 3 |
| 7 | Route "meaning written": "and any planning-only exception, or none" | reworded | "and any planning-only exception or the owner's "plan only", or none". The exception is kept, and the owner's word gets the same record |

### `review.planning` · Purpose sentence, step 8 and its routes, in `openspec-kit2/framework.md` (H-S24)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | Purpose: "Report findings, decide nothing about them, and, when nothing is open," | kept | Purpose, the same words |
| 2 | Purpose: "ask the owner once per approved meaning to execute now or hold." | reworded | "settle from the approval of the meaning whether execution starts now or the plan is held; the owner is not asked again." The two outcomes stay, and the question goes |
| 3 | Step 8: "judge `execute-now-or-hold` · Execute now, or hold?" | kept | The step's type, id and title |
| 4 | "Only when no line is open." | kept | Sentence 1 |
| 5 | "Ask the owner, once per approved meaning, to approve execution within the effects the approved design names," | reworded | Sentences 2 and 3. The ask is retired with the separate approval. "within the effects the approved design names" is kept: "execution then stays within the effects the approved design names". The answer execute now needs the approved meaning and every finding fixed inside it (C3, item 1) |
| 6 | "or to hold the plan (the kit's plan-only)." | reworded | Sentence 4: hold when the owner said "plan only" at the approval (the kit's plan-only) and has not since said to start the plan |
| 7 | "The effects themselves were approved with the meaning." | kept | Sentence 5 |
| 8 | "The approval persists through fidelity and bounded plan corrections;" | reworded | Sentence 6: "The answer persists through fidelity and bounded plan corrections". The condition is kept; what persists is the answer that rests on the meaning's approval |
| 9 | "a meaning correction clears it." | reworded | Sentence 6: "a meaning correction goes back to the owner at `change.propose`, and the approval of the corrected meaning covers execution again" (C3, item 3) |
| 10 | "Options: execute now / hold" | kept | The same field |
| 11 | "Ref: rules `owner.authority`" | kept | The same field |
| 12 | "Stop: only if no execution approval is recorded for this meaning" | retired | It is the separate approval itself (owner, 2026-11-16, C3). The owner's stop for this is the approval of the meaning (H-S23) |
| 13 | "Ask: approve execution of the reviewed plan within the approved effects now, or hold it" | retired | As clause 12 |
| 14 | "Produces: `change-ledger` › review" | kept | The same field |
| 15 | (added) "or when a recorded dependency is unmet" | added | Sentence 4. Without a question, the step must say every case of hold. Today's kit returns the plan for "a recorded plan-only choice, an unmet recorded dependency or a declined launch" (`.agents/skills/osgk-plan-review/SKILL.md`, "Stop and return"); `roadmap.sequencing` already says that a change executes only when its item's dependencies are met; a declined launch is the route command's |
| 16 | Route "plan passed": Kind `next`; `Decided by` the six review steps and "`execute-now-or-hold` → execute now"; its Information | kept | Word for word |
| 17 | Route "hold": Kind `end`; `Decided by` the six review steps and "`execute-now-or-hold` → hold" | kept | Word for word |

### `review.planning` · Purpose sentence and step 8, as drafted in `W/drafts/review.md` (H-S25)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | Purpose: "Report findings and decide nothing about them; when nothing is open," | kept | Purpose, the same words |
| 2 | Purpose: "ask the owner once per approved meaning to execute now or hold." | reworded | "settle from the approval of the meaning whether execution starts now or the plan is held, and present the acceptance preview; the owner is not asked again." |
| 3 | Step 8: "judge `execute-now-or-hold` · Execute now, or hold?" and "Only when no line is open." | kept | The step's type, id and title; sentence 1 |
| 4 | "Present the acceptance preview with the ask:" | reworded | Last sentence: "Present the acceptance preview in the reply that reports the result:". The preview stays (C3); there is no ask to present it with |
| 5 | "what execution must prove automatically (each task's proof) and what the owner will later observe or decide (the items marked for them), why each owner item remains necessary, and the task shape the plan takes, inviting feedback or a request for more detail; nothing here is recorded as acceptance." | kept | Last sentence, word for word, with "and the preview asks nothing" added |
| 6 | "Then ask the owner, once per approved meaning, to approve execution within the effects the approved design names, or to hold the plan." | reworded | Sentences 2 to 4, as clauses 5 and 6 of the table for H-S24 |
| 7 | "Plan stability alone supplies no execution authority, and the approval is recorded apart from it;" | reworded | Sentence 5: "Plan stability alone supplies no execution authority: the authority is the approval of the meaning, and the answer is recorded with the approval it rests on." The condition is kept: a stable plan is not an authority |
| 8 | "the approval persists through fidelity and bounded plan corrections, and a meaning correction clears it." | reworded | Sentence 6, as clauses 8 and 9 of the table for H-S24 |
| 9 | "Options: execute now / hold" | kept | The same field |
| 10 | "Ref: rules `owner.authority`, `owner.clear-communication`" | kept | The same field. `owner.clear-communication` still governs the preview |
| 11 | "Stop: only if no execution approval is recorded for this meaning" | retired | It is the separate approval itself (owner, 2026-11-16, C3) |
| 12 | "Ask: approve execution of the reviewed plan within the approved effects now, or hold it; the acceptance preview is presented with the ask" | retired | The ask is the separate approval itself. The preview moves to the step's text (clause 4) |
| 13 | "Produces: `change-ledger` › review" | kept | The same field |
| 14 | (added) "or when a recorded dependency is unmet" | added | As clause 15 of the table for H-S24. The draft's own Notes already name it |
| 15 | The routes "plan passed" and "hold", and the route "blocked" | kept | Word for word |

### `owner.continue-or-stop` · "Permission to act is not permission to continue", and the Intent (H-S26)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "Permission to act is recorded separately from permission to continue immediately in the same session;" | kept | Sentence 1 |
| 2 | "a plan that has passed review stops before execution when continuation was not explicitly authorized," | reworded | Sentences 2 and 3. Continuation is now authorized by the approval of the meaning, so the plan continues. It stops when the owner said "plan only", which is the explicit withholding, or when a finding needs a change of meaning |
| 3 | "even if execution permission remains available for a later invocation." | reworded | Sentence 3: "even though the owner may start it at a later invocation" |
| 4 | Intent: "or execution started on a passed plan without explicit permission to continue." | reworded | "or execution started on a passed plan that the owner held as "plan only"." What is prevented is the same: execution against the owner's word |

### `owner.requests` · "One request for a spanning correction" (H-S27)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "A correction that spans a meaning change and its remediation gets one consolidated request:" | kept | Clause 1 |
| 2 | "the meaning is re-approved at `change.propose`" | kept | Clause 2 |
| 3 | "and execution at `review.planning`'s execution approval," | reworded | Clause 3: "that approval again covers execution once the corrected plan has passed review" (C3, item 3). The one request is now truly one |
| 4 | "and the owner is never made to invoke internal workflows by hand." | kept | Clause 4 |

### `owner.authority` · two sentences (H-S28)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "What an approval reaches": "the execution approval is asked once per approved meaning." | reworded | "execution follows the approval of the meaning and is not asked again." Ledger row R1885 ("once per approved meaning") stays covered: the one approval is the meaning's |
| 2 | "What an approval does not reach": "Approving an intent creates no change and authorizes no implementation;" | kept | Clause 1 |
| 3 | "approving a meaning authorizes no acceptance, completion, archive or later phase" | reworded | "authorizes no acceptance, completion, archive or later unnamed phase". Execution is the one later phase that the approval names |
| 4 | "and no effect outside the envelope;" | kept | The same words |
| 5 | "planning authority never authorizes implementation." | reworded | "a request to plan and a planning-only approval never authorize implementation." The condition is kept for every authority that is only for planning |
| 6 | (added) "approving a meaning authorizes the execution of its plan once the plan has passed review, inside the envelope and unless the owner said "plan only"," | added | C3, items 1 and 2 |

## Route table

Every route of the adopted actions in `openspec-kit2/framework.md` and of the drafted actions in `W/drafts/`, with its kind under `sessions.route-kinds`:

- **here**: continue here.
- **another session**: hand the work to another session, which returns to its caller.
- **planner**: return to the target's planner session.
- **a new planner session**: the third kind, when the context of a planner action is reset. A new session becomes the target's planner session and takes the work over, on the owner's yes that names the older one. Nothing returns to the older session (`sessions.route-kinds`, "A new planner session").
- **back to the caller**: a route of schema Kind `return`. It is the second half of a worker's session: the worker returns its drafts to the session that started it.

The last column gives the route's default under `sessions.context` (resume, branch or fresh) and the reason. "Resume" for a planner action means the target's planner session. "No choice" marks a route where the context cannot be reset: it has no target action, or it is a return. No route has a branch as its default: a branch is chosen only when another model is named and the conversation is needed.

"From" is the session that takes the route. Until A4b applies the owner's Q7 answer (H-A4b-1, with H-S21), `change.execute` is `same` and `planner`: it runs in the planner session, and every route into and out of it is **here**. The table gives the kind once `change.execute` has its own profile, and marks those rows "(Q7)".

### Adopted actions (`openspec-kit2/framework.md`)

| Action | Route → target | Schema Kind | Target's Context, Profile | From | Kind | Default under `sessions.context`, and why |
|---|---|---|---|---|---|---|
| `idea.intent` | pursue now → `idea.research` | next | same, planner | planner session | here | resume: the planner session holds the objective |
| `idea.intent` | route elsewhere → `governance.routing` | re-route | none (the routing layer) | planner session | here | no choice: no target action |
| `idea.research` | no research → `idea.propose-sequence` | next | same, planner | planner session | here | resume |
| `idea.research` | research complete → `idea.propose-sequence` | next | same, planner | planner session | here | resume: the research reports are in the records, and the planner session holds the objective |
| `research.execute` | return → caller | return | n/a | worker | back to the caller | no choice: a return |
| `idea.propose-sequence` | sequence written → `change.propose` | next | by coverage, planner | planner session | here; a new planner session when the coverage is effectively new | resume; fresh when the coverage is effectively new, because the earlier reasoning must not be inherited (reason 2), on the owner's yes that names the planner session |
| `idea.propose-sequence` | single change → `change.propose` | next | by coverage, planner | planner session | here; a new planner session when the coverage is effectively new | as the row above |
| `change.propose` | meaning written → `change.write` | next | same, planner | planner session | here; this session becomes the new change's planner session | resume: it writes what was just approved here |
| `change.propose` | several after all → `idea.propose-sequence` | re-route | same, planner | planner session | here | resume |
| `change.propose` | route elsewhere → `governance.routing` | re-route | none | planner session | here | no choice |
| `change.propose` | withdraw → withdrawn | end | none (an outcome) | planner session | here | no choice |
| `change.write` | plan written → `review.planning` | next | same, planner | planner session | here | resume: the session knows what was written. The review steps are isolated by `review.isolation` |
| `change.execute` | delegate → `execute.worker` | next | fresh, worker | executor (Q7) | another session | fresh at a unit's first start (reasons 1 and 7); resume when a unit goes back to the worker that did it |
| `change.execute` | tasks done → `review.delivery` | next | same, planner | executor (Q7) | planner | resume: the planner session holds the plan |
| `execute.worker` | return → caller | return | n/a | worker | back to the caller | no choice |
| `change.complete` | archived → archived | end | none | planner session | here | no choice |
| `change.complete` | not accepted → `review.dispose` | re-route | same, planner | planner session | here | resume |
| `review.planning` | plan passed → `change.execute` | next | same, executor (Q7) | planner session | another session | fresh at the first entry: another profile and its own model (reason 1; fixed). At a later entry, resume the executor's session when it is open |
| `review.planning` | hold → held | end | none | planner session | here | no choice |
| `review.delivery` | delivery passed → `change.complete` | next | same, planner | planner session | here | resume: acceptance is asked in the planner session |
| `review.worker` | return → caller | return | n/a | reviewer | back to the caller | no choice |
| `review.dispose` | revise objective → `idea.intent` | re-route | by coverage, planner | planner session | here, or planner when another open session is the idea's planner session; a new planner session when the coverage is effectively new | resume; fresh when the coverage is effectively new (reason 2), on the owner's yes |
| `review.dispose` | more research → `idea.research` | re-route | same, planner | planner session | here, or planner when another open session is the idea's planner session | resume |
| `review.dispose` | revise sequence → `idea.propose-sequence` | re-route | same, planner | planner session | here, or planner as above | resume |
| `review.dispose` | revise meaning → `change.propose` | re-route | by coverage, planner | planner session | here, or planner as above; a new planner session when the coverage is effectively new | resume; fresh when the coverage is effectively new (reason 2), on the owner's yes |
| `review.dispose` | correct plan → `change.write` | re-route | same, planner | planner session | here | resume |
| `review.dispose` | rework → `change.execute` | re-route | same, executor (Q7) | planner session | another session | resume the executor's session when it is open and was on track: it knows the delivery. Otherwise fresh (reasons 4 to 6) |
| every action | blocked → `review.dispose` (preamble `blocked-route`) | blocked | same, planner | planner session | here | resume |
| every action | blocked → `review.dispose` | blocked | same, planner | executor (Q7) | planner | resume: the blocker is disposed in the planner session |
| every action | findings → `review.dispose` (preamble `findings-route`) | re-route | same, planner | planner session | here | resume |
| every action | findings → `review.dispose` | re-route | same, planner | executor (Q7) | planner | resume |

A worker has only its return route, so the default blocked and findings routes are never taken from a worker's session: a worker returns what stopped it with its result (schema §4).

### Drafted actions (`W/drafts/`)

| Draft | Action | Route → target | Schema Kind | Target's Context, Profile | From | Kind | Default under `sessions.context`, and why |
|---|---|---|---|---|---|---|---|
| `routing.md` | `idea.intent` | left for now → left at its intent | end | none | planner session | here | no choice |
| `routing.md` | `idea.intent` | route elsewhere → `governance.routing` | re-route | none | planner session | here | no choice |
| `routing.md` | `idea.intent` | withdraw → withdrawn | end | none | planner session | here | no choice |
| `review.md` | `review.planning` | plan passed → `change.execute` | next | same, executor (Q7) | planner session | another session | fresh at the first entry (reason 1; fixed); at a later entry, resume the executor's session when it is open |
| `review.md` | `review.planning` | hold → held | end | none | planner session | here | no choice |
| `review.md` | `review.planning` | blocked → `review.dispose` | blocked | same, planner | planner session | here | resume |
| `review.md` | `review.delivery` | delivery passed → `change.complete` | next | same, planner | planner session | here | resume |
| `review.md` | `review.delivery` | blocked → `review.dispose` | blocked | same, planner | planner session | here | resume |
| `review.md` | `review.worker` | return → caller | return | n/a | reviewer | back to the caller | no choice |
| `review.md` | `review.dispose` | revise objective → `idea.intent` | re-route | by coverage, planner | planner session | here, or planner when another open session is the idea's planner session; a new planner session when the coverage is effectively new | resume; fresh when the coverage is effectively new (reason 2), on the owner's yes |
| `review.md` | `review.dispose` | more research → `idea.research` | re-route | same, planner | planner session | here, or planner as above | resume |
| `review.md` | `review.dispose` | revise sequence → `idea.propose-sequence` | re-route | same, planner | planner session | here, or planner as above | resume |
| `review.md` | `review.dispose` | revise meaning → `change.propose` | re-route | by coverage, planner | planner session | here, or planner as above; a new planner session when the coverage is effectively new | resume; fresh when the coverage is effectively new (reason 2), on the owner's yes |
| `review.md` | `review.dispose` | correct plan → `change.write` | re-route | same, planner | planner session | here | resume |
| `review.md` | `review.dispose` | rework → `change.execute` | re-route | same, executor (Q7) | planner session | another session | resume the executor's session when it is open and was on track; otherwise fresh (reasons 4 to 6) |
| `review.md` | `review.dispose` | resume → the raising action | re-route | the raising action's | planner session | here for a planner action; another session for `change.execute` (Q7) | resume in both cases: the planner session, or the executor's session with the answer, when it is open and needed only the answer; otherwise fresh |
| `execute.md` | `change.execute` | tasks done → `review.delivery` | next | same, planner | executor (Q7) | planner | resume: the planner session holds the plan |
| `execute.md` | `change.execute` | blocked → `review.dispose` | blocked | same, planner | executor (Q7) | planner | resume |
| `execute.md` | `execute.worker` | return → caller | return | n/a | worker | back to the caller | no choice |
| `complete.md` | `change.complete` | archived → archived | end | none | planner session | here | no choice |
| `complete.md` | `change.complete` | not accepted → `review.dispose` | re-route | same, planner | planner session | here | resume |
| `complete.md` | `change.complete` | blocked → `review.dispose` | blocked | same, planner | planner session | here | resume |

### Delegate steps

A delegate step is not a route, but it hands work to sessions in the same way: each unit goes to a worker session, and the worker's return route goes back to the caller.

| Caller | Delegate step → worker | Kind | Waiting (`sessions.waiting`) | Default under `sessions.context`, and why |
|---|---|---|---|---|
| `idea.research` | `delegate-research` → `research.execute` | another session | short: the planner session waits in its turn | fresh for a new question (reason 1: another profile; reason 7 when several run at once); resume for a follow-up on the same question |
| `review.planning`, `review.delivery` | the review batch → `review.worker`, through `reviewer-dispatch` | another session | short: the planner session waits in its turn | always fresh: the review must be independent (reason 2; fixed) |
| `change.execute` (`drafts/execute.md`) | `delegate-tasks` → `execute.worker` | another session | the executor waits in its turn, with repeated calls | fresh at a unit's first start (reasons 1 and 7); resume when `verify-units` hands a unit back to the worker that did it |

### Actions that face the context choice

Read from the tables above: every action that a route or a delegate step leads to, and so every action whose session could be resumed, branched or started fresh. Each has its own considerations as held text, H-S30. An outcome (`withdrawn`, `held`, `archived`, left at its intent) and the routing layer are not actions and face no choice.

| Action | Incoming routes and delegate steps | Considerations |
|---|---|---|
| `idea.intent` | `review.dispose` › revise objective; the owner's entry; a follow-up taken "now" | H-S30 (a) |
| `idea.research` | `idea.intent` › pursue now; `review.dispose` › more research | H-S30 (b) |
| `idea.propose-sequence` | `idea.research` › no research, research complete; `change.propose` › several after all; `review.dispose` › revise sequence | H-S30 (c) |
| `change.propose` | `idea.propose-sequence` › sequence written, single change; `review.dispose` › revise meaning | H-S30 (d) |
| `change.write` | `change.propose` › meaning written; `review.dispose` › correct plan | H-S30 (e) |
| `review.planning` | `change.write` › plan written | H-S30 (f) |
| `change.execute` | `review.planning` › plan passed; `review.dispose` › rework, resume | H-S30 (g) |
| `execute.worker` | `change.execute` › delegate (`delegate-tasks`) | H-S30 (h) |
| `research.execute` | `idea.research` › `delegate-research` | H-S30 (i) |
| `review.worker` | the review batch of `review.planning` and `review.delivery` | H-S30 (j) |
| `review.delivery` | `change.execute` › tasks done | H-S30 (k) |
| `review.dispose` | every action › blocked, findings; `change.complete` › not accepted | H-S30 (l) |
| `change.complete` | `review.delivery` › delivery passed | H-S30 (m) |

The rules of `drafts/sessions.md` that start a session outside these routes state their own considerations in the draft:

| Rule | Where | Default, and why |
|---|---|---|
| `sessions.owner-questions` | "After the answer" | resume the session that asked, when it was on track and needed only the answer; otherwise fresh |
| `sessions.from-a-follow-up` | "Fresh, or a branch" | fresh from the follow-up's note: the new session works on another target; a branch when the conversation itself is needed |
| `sessions.launches` | "A session outside a route" | fresh: no session holds the work yet; `send` for more work to a session that the caller started |
| `sessions.orchestration` | "Running it" | what the agreed orchestration names; otherwise the shared rule; a branch for a part that carries one conversation on with another model |
| `sessions.another-repository` | "It is a planner session there" | always fresh: the other repository's session must receive nothing of this conversation |

## Settlement of the held items

| Item | Where it came from | Settled by | Locator |
|---|---|---|---|
| H-A6b-1 | A6a: the session for a follow-up the owner wants started now | One call starts a planner session for the follow-up's destination: fresh from the follow-up's note, or a branch when the conversation itself is needed (owner, 2026-11-16, C2) | `sessions.from-a-follow-up`; command `session` › "`start`" (`--from-follow-up`) and "`branch`"; H-S18 (a) |
| H-A6b-2 | A6a: where the label is stored and shown | Stored with the session; shown as the session's name in the harness's own list | command `session` › "`label`"; H-S15; the lines for `label` of the Pi table and of the Paseo operations table |
| H-A6b-3 | A6a: the 34 launch and session rows | Every row has a Home and a Locator | `conversion/sessions/rows.md`; "Rows by draft item" above |
| H-A6b-4 | A6a and design-review item 2: `Context: same` once Execute runs fresh | `same` is "the session of this action's profile for this target" | H-S1; `sessions.planner-session` › "Where planner actions run"; `sessions.route-kinds` › "How the kind is settled"; H-S21 |
| H-A6b-5 | A6a and design-review item 7: where an executor's owner question is asked | The blocked return carries the exact question and names the session. The planner settles it when it may. Otherwise it brings it to the owner in its own words, at the stop of the action the question is routed to, without changing the issue or the facts (owner, 2026-11-16, C1) | `sessions.owner-questions`; H-S13; H-S14 |
| H-A6b-6 | A6a and design-review item 8: "no relay agent" against "one session" | Recorded: the owner's direction of 2026-11-15 (one owner-facing session per target; questions come through the planner) sets the older line aside until after cutover | `sessions.owner-questions`, Kit source; "Recorded direction" below |
| H-A6b-7 | A6a: the footer | No written state line. The label is the session's name in the harness's list. A written line is added only if A4b's live test shows the agent loses track without one | `sessions.planner` › "No state line"; command `session` › "`label`"; "Held for others" below (A4b) |
| H-A6b-8 | A6a: a session in another repository | After the owner's yes, in a qualified checkout on this host, under that repository's rules, with sensitive detail removed; nothing returns; otherwise a sanitized handoff | `sessions.another-repository`; H-S18 (b) |
| H-L1 | A6a: a wider cleanup protocol | Cleanup at every integration, with the three classes of decision 2, and a third moment for the orphaned follow-ups | `sessions.cleanup`; H-S9; H-S10; H-S16 |
| H-A4b-4 | A6a: the label write shows the label it replaces | `set` and `clear` return the label they replaced | command `session` › "`label`"; H-S15 (a). A4b proves it live |
| Design-review item 2 | `evidence/2026-11-15-simplest-design-review.md`, section 3 | As H-A6b-4 | H-S1; H-S21 |
| Design-review item 7 | the same | As H-A6b-5 | `sessions.owner-questions` › "Bring it in your own words"; H-S14 |
| Design-review item 8 | the same | As H-A6b-6 | "Recorded direction" below |

**Recorded direction (H-A6b-6, design-review item 8).** Two older texts say that the owner answers outside the working sessions: the proposed line "No relay agent" in `openspec-kit2/docs/infrastructure-requirements.md` (§4), and the note of 2026-10-18 in `W/STATUS.md` that the owner answers escalations in a control interface. The owner's direction of 2026-11-15 says the opposite for now: one owner-facing session per target, with questions coming through the planner. This design follows the newer direction. In this design the planner session carries the answer to the session that asked, and the recorded answer stays the authority (`sessions.owner-questions`, "Briefing the worker"). The owner answering a working session directly, outside the planner session, needs the inbox, which is item 5 of the roadmap `owner-configured-models-toward-automated-lifecycle-handoffs`, after cutover. The two older texts are background documents and are not edited here.

## Drafting choices and their reasons

Design D5 left these to drafting.

1. **Ids and titles.** The rules are `sessions.<topic>` and the command is `session`. No item of `openspec-kit2/framework.md` or of another draft has one of these ids (checked against every `## ` heading of those files). `session` sits beside the two ids it relates to, `session-launch` and `session-label`. The command `session-launch` keeps its id (H-S3), because 85 ledger rows name it.
2. **How a route gets its kind.** From the target action's Profile and Context and from the session that takes the route, in five cases (`sessions.route-kinds`, the table). Schema §6 already says that routes carry no context or profile and that the target action settles both. So no route needs a new field. Since F1, the kind says only that the work moves, and `sessions.context` settles which session receives it (choices 13 to 18). Since F2, a reset of a planner action's context is the third kind with a new planner session, and not the second: the second kind returns to its caller, and nothing returns to a planner session that was replaced (audit item SA-10).
3. **A planner session continues into a target that has none.** A change is created by its idea's planner action (`change.propose`), and `change.write` is `same`. Read strictly, "the session of this action's profile for this target" would find no session for the new change and start a fresh one, which would lose the conversation the plan is written from. So a planner session that takes a route to a target with no planner session continues, and becomes that target's planner session. The same case covers a correction that goes back from a change to its idea.
4. **`sessions.planner` applies always, and is kept short.** S1 made the whole planner rule always-on, with ten paragraphs. The owner asked that only what is essential stay always-on (A11). F1 kept the three paragraphs that are needed outside any action, "Never two", "At each owner message" and "No state line", with "One session", which says in two sentences what the other three are about. Each of the three applies at an owner message that arrives when no action is running: a request to work on a target, a message while another session works, and every reply. The other paragraphs apply when an action runs, and are the pasted rule `sessions.planner-session`. An always-on rule needs live proof, so this is held for A4b ("Held for others").
5. **The executor needs its own profile.** See H-S21. The alternative was an exception by name ("the session of `change.execute` is never the planner session"). A profile is the simpler rule, and the owner's Q7 answer already gives the executor its own level. The owner answered yes at the early read (Q1), and added that a profile never fixes a model.
6. **Where an agreed orchestration is recorded.** In the plan's design when it is agreed during planning, as this change's own sittings are in its design (D1). Otherwise in the entry that the current action commits, with the owner's words. Both are existing records of the target, and no new store is added.
7. **How sessions are found.** Each route's commit carries a trailer for the session that made it and one for each worker whose drafts it carries (H-S2). `find` reads those trailers for the target, then asks the adapter for each session's state and label as they are now. The planner session is the open one whose label names the target and whose profile is `planner`. The trailers give the candidates and the label decides, because one session may be the planner session of an idea and later of its change. The B3 spike proved the two lookups this needs: a target's commits by trailer, and a session's file by its id. A session that has committed nothing is not found this way. That is accepted: such a session is at most minutes old, the session that started it holds its reference, and its first route commit records it.
8. **`return` may leave the result in the records.** Today's helper starts a fresh planner when the planner is busy. Here, a busy planner session, or one that cannot be reached, is left alone. The result is already committed, and the planner session picks it up at the owner's next message (decision 5: "The design must work without live delivery"). This avoids a second planner session for the target. A fresh planner session is started only when none is open.
9. **The cleanup list is shown with the last owner stop.** Decision 2 fixes what is listed, not when. Where the integrating action has an owner stop, the list goes with that stop's question: one ask, as the batching rule requires (schema §4), and the route's commit can carry the follow-up answers. A6a already lists the orphaned follow-ups at that stop. Where there is no stop, the list is in the closing message. This was question Q3 on the owner's sheet, and the owner agreed.
10. **What each operation takes and returns.** Command `session`, one paragraph for each operation. Each option comes from a baseline behaviour: `--replaces` from the improvement packet's K2, `--ceiling` from the review's sixty minutes, `uncertain` from today's bounded launch recovery, where the issued reference takes the place of the title marker.
11. **How each operation maps to a harness.** `# Harness adapters`. The Pi table cites Pi's documentation by file and heading. Two parts have no Pi feature and are the adapter's own: the memory check, and the closed state.
12. **A session for governed work is labelled at its start.** Under point 6, `start` gives a session its label. A session for work that is not governed gets a title and no label, because a DIRECT or OPERATE label needs the owner's yes in that session (A6a's `session-label`, "Who writes it").

13. **The context rule's id and form (F1).** `sessions.context`, "Resume, branch or fresh". It is one pasted rule, placed after `sessions.route-kinds`, because the kind says that the work moves and this rule says to which session. No item of `openspec-kit2/framework.md` or of another draft has the id; the nearest is the preamble topic `context-rules`, which is about reading from the repository.
14. **`change.execute` is `same` with the profile `executor`, not `fresh` (F1).** See H-S21, "Why `same` and not `fresh`". Each value of the schema's `Context` then has one meaning: `same` is the session that holds the action's work, which may be resumed; `fresh` is a session that must not inherit a conversation; `fork` is a branch. If `fresh` also meant "a session of its own that is resumed later", the field would say two things.
15. **Who settles the context (F1).** The route's command settles what can be read: the fields, a named model, whether the session is open, and units that run at once. The session that takes the route judges what cannot be read: a spent context, a session that was off track, and whether the conversation is needed. The owner's words make the choice a judgment about what is effective, and a command cannot judge that. The session names its choice to the route's command, so that one place still starts and reaches sessions.
16. **Where the one line is recorded (F1).** In a trailer of the route's commit (H-S2). The commit is the record of the transition, and a trailer needs no new entry and no change to an entry's template. A reset that the action's own fields require writes no line, so that the two fixed contexts do not add a line to every plan passed and every review.
17. **Where an action's considerations live (F1).** In the action's Notes, in a paragraph that begins "Session context.", shown with every route that leads to the action (H-S1 (b), H-S30). The choice is made by the session that takes the route, in the action before, so the text must be shown there. Notes is an existing section, so no field is added to the action card.
18. **Which actions carry considerations (F1).** All thirteen that a route or a delegate step leads to. A planner action usually resumes, but its context can still be reset: for an effectively new correction, a named model or a spent context. Listing all of them leaves no route without an answer.
19. **What `send` and `branch` take and return (F1).** Command `session`. `send` reaches only a session that the caller started, as C2, item 10 says: a session that cannot be reached in that way gets a fresh successor. `send` changes nothing of the session, so another model always means a branch. `branch` takes what `start` takes and has one result more, `cannot-branch`, because the harness may not be able to copy a session.
20. **A branch that takes work over closes the session it copied (F1).** C2, item 4 says that the original is left as it was and that a branch does not multiply a session. The copied conversation stays untouched. The session is closed once the branch has started, so that two sessions never do the same work. A branch for another target, as for a follow-up, replaces nothing. A planner session is closed in this way only on the owner's yes that names it (A10).
21. **A session that has returned stays open (F1).** S1 had every fresh session close itself as its last act. Resume needs the session, so it now stays open and idle until its work needs it no more, and the session that started it closes it, or the cleanup at the integration does.
22. **Progress is read from the task ledger in the worktree (F1).** Design D5 words A3 as "what the executor has committed". Under schema §1 an action commits only at its route, so a running executor has committed nothing of its present run. The draft therefore reports what the executor has recorded: the ticks of the task ledger as `plan.progress` reads them, and its last commit. The handoff note of F1 names this for the audit.
23. **The question for a new planner session (F1).** Replacing a planner session needs the owner's explicit yes that names it (A10). For an effectively new correction, `review.dispose` already has the owner's yes at the proposing action cover the fresh planner. That yes counts when its question named the session. Otherwise the route's command asks, as part of the transition, in the way the launch setting does. No held text is needed in `drafts/review.md` for this.
24. **The overlap check (F1).** `start` and `branch` compare the target, the action and the profile with the target's open sessions, as `find` lists them (A8). A call names its unit when a plan or an agreed orchestration runs several at once. For the profile `planner` the action is not compared, which gives "never two" one mechanical check.
25. **How C3 is held (F1).** Step `execute-now-or-hold` keeps its id, its Options and its two routes, and loses its Stop and its Ask: it answers from the records. The property `execution-approved` keeps its name and values. The owner's "plan only" is recorded on the change's origin entry, beside the planning-only exception that the entry already carries. A plan held as "plan only" starts on the owner's word, which enters `review.planning` again. This keeps every label that other ledgers cite. F2 added where that word is recorded: as the authority of the review entry that the new entry of `review.planning` commits (preamble `record-header`: the approval an entry rests on is kept in the entry itself). The audit proposed the origin entry, beside "plan only". The change ledger is append-only, and its entries are never edited, so the word cannot be added there. F2 also added that an unchanged plan is not reviewed again (H-S29, item 5; audit item SA-5).

26. **Where the planner session's place is said (F3).** In `sessions.planner-session`: the last two sentences of "Where planner actions run", and a paragraph of its own, "A change's commands run in its worktree". Design D5 names the first paragraph. The instruction on commands is a second subject, and it has its own lead so that other text can cite it. `sessions.launches`, "Where a session runs", then gives the place of every kind of session in one paragraph.
27. **The words of the placement check (F3).** H-S7 changes "the process is in" to "the command itself runs in", and adds one sentence. Read strictly, the adopted words already pass a command that the planner session runs inside the worktree. They can also be read as the session's own place, which would refuse the planner session. Design D5 asks for a change to H-S7 only "if the adopted sentence needs a word", and this is that word.
28. **An idea's workers run in the primary checkout (F3).** As the planner reads the owner's condition, only planner sessions sit in the main checkout. An idea has no worktree, and the draft already runs an idea's sessions in the primary checkout (rows R2311b, R2344b, R2352b and R2359). So a worker of an idea's action, such as a research worker, runs there for as long as its unit takes, and is closed when its result has been read. What stays open there is the planner sessions. The owner's sheet says so.
29. **An idle session in a worktree that is removed (F3).** D5 has the cleanup close the operation's own finished worker sessions, and has the guard keep a worktree that a running session uses. It does not say what becomes of an idle session that the cleanup may not close, such as one that the owner asked for beside the change's routes. Decision 2 removes the integrated branch's worktree without asking, and lists the open sessions of closed targets. So the worktree goes, the session's record stays, and the session is listed with the recommendation to close it.
30. **The target's own planner session is on the list (F3).** The owner's condition, point 2. It is one more line of a list that decision 2 already has, "open sessions of closed targets", shown one cleanup earlier. So it needs no new stop and no new held text. A closed idea's planner session is listed at the next cleanup, in the same way.
31. **What "underway" means in the overview (F3).** A change counts from the commit that creates it until it is archived or withdrawn. An idea counts from its first action until it is closed, left at its intent, or carried on as its one change. Without the last two, every idea that was ever left at its intent would stay on the owner's list. The status is the action that the last recorded route leads to, which `routing.entry-action` already reads from the records.
32. **Where the label is stored under the Paseo adapter (F3).** In the provider's own session. Paseo's labels and titles hold a copy. Design D5 says that Paseo's titles and labels mirror the label, and that nothing reads them as the source. Paseo runs the harness's own process, so the provider's session is there to hold the label. The copy is still used to list candidates, as today's helper lists a change's planner by its labels.
33. **The workspace follows the planner session (F3).** D5 gives one workspace for each idea and each change, with the planner session in it. An idea's planner session continues into its change (choice 3), and Paseo's help text shows no command that moves an agent into another workspace. So the workspace's title follows the session's label (the Paseo layout, L3). An idea that is underway with no planner session open then has no workspace, and the overview as text still lists it.
34. **In the layout, the worktree has no workspace of its own (F3).** If it had one, the change would be listed twice. It has one only in the fallback, where the change is listed twice, as today (the Paseo layout, L5).
35. **Paseo is named in this file and in the conversion files as a locator (F3).** D5 names Paseo only in the adapters section, the held note, the departure and the owner's sheet. A row or a clause that is placed again needs a locator, and its locator is a line of the Paseo tables. No rule, no command text and no held replacement text names a harness.

## Departures

From the roadmap text or the confirmed meaning. Each is also on the owner's sheet (`conversion/sessions/for-owner.md`).

- **D1. A return may not be delivered.** The roadmap's second and third route kinds read as if a return always arrives. Here a return to a planner session that cannot take it now leaves the result in the records (choice 8). It follows decision 5 of the confirmed meaning, and it changes what "return to the target's planner session" means when the session is busy. Owner's sheet, Q2. **Answered by the owner at the early read (2026-11-16): agreed.**
- **D2. An executor profile.** The roadmap and the confirmed meaning name no new profile. H-S21 proposes one, so that point 1's wording is exact once `change.execute` has a session of its own. Owner's sheet, Q1. **Answered by the owner at the early read (2026-11-16): yes, and a profile never fixes a model.**
- **D3. Two clauses of the baseline are not carried.** "sets no role labels" and "never returns to a planner" for a Roadmap Develop or Improvement Capture launch (rows R2311h and R2360). Point 1 gives an idea's planner session a label. Nothing returns from it to the session that started it, as before.
- **D4. `session-launch` keeps its id and its heading.** Design D5 asks for replacement text for its heading and its Kit source line. Both stay word for word, and the held items say what the name now refers to, as D5 allows for a name that survives.

- **D5. A branch is designed now.** The roadmap's A6b item says that a context-carrying fork is added "only if a real case shows" that the conversation itself was the needed input. The owner reversed that line at the early read (2026-11-16, C2): `sessions.context` has a branch as one of its two ways to reset, command `session` has the operation `branch`, and both adapter tables have its lines. It is the owner's direction, and the roadmap is reconciled at Change Complete. With it, two earlier lines change. The last clause of the owner's Q7 answer, point 1: an executor that is entered again resumes its session by default, where that answer had it start fresh again (H-S21). And today's rule that nothing is sent to an existing session except the return to the planner: a session may now send to a session that it started ("Notes on the rows").
- **D6. The held text of C3 lies outside the roadmap's A6b item.** The item covers sessions, launches and cleanup. The owner's direction that execution follows the approval of the meaning (2026-11-16, C3) needs replacement text for planning actions and for three shared rules: H-S23 to H-S29. It is done here because the launch rules of this draft would otherwise disagree with the planning actions. It is the owner's direction, and the roadmap is reconciled at Change Complete.
- **D7. Paseo stays, as one adapter of the session interface.** Three texts said otherwise:
  - the roadmap's source direction and its principle: "After cutover the kit does not use Paseo";
  - the roadmap's A6b item: "Nothing in the design depends on Paseo", "A harness display may show sessions, but the kit does not depend on one", and "One session interface, with Pi as the only adapter designed in full";
  - this change's confirmed meaning: "After cutover you open sessions from the harness's own list, by label. There is no multi-session panel until the after-cutover item."

  After the audit the owner said that they work through Paseo and cannot use the kit without seeing the sessions there. The owner first asked for a Paseo layer on top of the engine, then asked whether Paseo should stay the engine, and chose that (owner, 2026-11-16, eight messages; the change's `plan-review.md`, "Execute escalation: SA-4 not fixed (design D8)", whose last word is "Owner's choice: A, with a requirement"; design D5, "The owner's condition on N2", point 5). So:
  - the rules and the command text still name no harness, and the kit can still run without Paseo, through another adapter;
  - `# Harness adapters` has a third adapter, Paseo, with the layout that the owner requires: one workspace for each idea and each change;
  - the line of the confirmed meaning now reads: after cutover the owner sees and works in the sessions in Paseo, one workspace for each idea and each change. Paseo is one adapter of the engine, and no rule depends on it;
  - the roadmap's sentence becomes "no rule depends on Paseo; it is one adapter", in the roadmap's own lane ("Held for others", the held note).

  The full control panel stays with its later item. It is the owner's direction, and the roadmap is reconciled at Change Complete.

  **The route for the roadmaps.** What this departure changes in the roadmaps reaches them through a Roadmap Develop update, which the owner starts. It covers three roadmaps: this one, `action-framework-conversion`; the runtime roadmap, `action-framework`; and item 7 of the roadmap `owner-configured-models-toward-automated-lifecycle-handoffs`, the control panel. This change edits no roadmap ("Held for others", "Held note for the roadmap", "The route").

No other departure was found. In particular: no operation names a harness, there is no stored session index, no inbox, no session graph, and nothing is built.

## Held for others

| Item | Owner | Why it is held |
|---|---|---|
| H-S1 to H-S30 | A4b | A4b adopts the drafts and applies each held text to `openspec-kit2/` and to the other drafts |
| `sessions.planner` joins the always-on set | A4b | A new always-on rule needs the live proof A4b gives that set, with A6a's H-A4b-3 to H-A4b-6. Since F1 it has four short paragraphs |
| Which Ref lines cite the pasted rules | A4b | `sessions.planner-session`, `sessions.context` and the other pasted rules are shown with the actions that need them. A4b adds the Ref to those actions' steps when it adopts: `sessions.context` on the deciding step of every action with a route in the route table whose default is not "no choice" |
| A written state line | A4b | Decision 1: added only if A4b's live test shows that the agent loses track of the label without one |
| H-S21 with A6a's H-A4b-1 and H-A4b-2 | A4b, C1 | A4b applies the owner's Q7 answer to `change.execute` and to the `worker` profile; C1 owns the executor levels in `model-roles` and the plan's marks |
| The order in which `model-roles` resolves a pair | A4b, C1 | `sessions.launches` › "The model" puts the pair the plan or an agreed orchestration names before the profile's role. `model-roles` says only that an owner-named pair overrides the role; H-K12 of the execute mapping already holds "unless the plan or the owner names a pair" |
| The session trailer's final name | runtime | H-S2 proposes it. The B3 spike's names were provisional, and the runtime confirms the name when it builds `find` |
| The live proofs of every interface operation | runtime | Nothing is built here. Every line of the Pi table marked "documented, not proven here" is proven when the runtime builds the adapter. That includes resuming an idle session (`send`) and branching one (`branch`, also on another model). Until then the design works with the fallback alone: a fresh session reads the records. A gap found then returns to this design as a correction |
| The Paseo adapter, and its two gaps | runtime | The owner's installation uses the Paseo adapter (departure D7). The runtime builds it first, from today's helper, and proves every line of the two Paseo tables that is not marked proven. Two lines are gaps: `branch`, and a session placed in its target's workspace while it works in the change's worktree (the Paseo layout, L4), with the fallback written below the tables. It also proves, before the adapter uses it, that archiving a target's workspace leaves the primary checkout untouched (L7) |
| The roadmap: Paseo, and the control panel | the roadmap `action-framework-conversion`, in its own lane; item 7 of the roadmap `owner-configured-models-toward-automated-lifecycle-handoffs` (the control panel); the runtime | "Held note for the roadmap", below this table: the route, which is a Roadmap Develop update that the owner starts; the owner's messages word for word; and three notes |
| Delivering a return into a session the owner has open | runtime | Pi documents it only from inside the session's process, through an extension. The design works without it |
| The action command looks for the planner session before it writes a label | runtime | `sessions.planner-session` › "Before a label is written" states it. The command is the runtime's |
| How the route's command takes a named reset, and shows an action's considerations | runtime | `sessions.context` › "Who settles it" and "Each action's considerations", H-S1 (b) and H-S4 state them. The command and the tool are the runtime's |
| The memory limits `start` uses | runtime | Today's values are in `.openspec-kit/config/session-admission.yaml`. The check is kept, and its settings move with the helper |
| What an adapter keeps for a wait outside the session, and when it removes it | runtime | Today's helper keeps a running review's state and diff outside every worktree, and a later call removes those of a review that nobody polled (drift row SD7). The interface keeps no state of its own outside the session (command `session`, "No list of sessions"). What an adapter needs beside the session to continue a wait, and how it clears it, is the runtime's |
| A follow-up changed outside an action | A1d | A cleanup answer about a follow-up that comes after the route has committed waits for the next route's commit (H-S16 (b)). A1d already holds how the helper commits to the `ideas` branch and shows uncommitted follow-up files (A6a's H-A1d-1) |
| The packet carries the follow-up's text | A1d | `sessions.from-a-follow-up` puts the follow-up's text in the packet, because the file may be uncommitted when the new session starts. Once A1d makes uncommitted follow-up files visible, the id alone is enough |
| Integration of the `ideas` branch | A1d | `sessions.cleanup` applies to every route that integrates a branch into the default branch. Today's action set has one, `change.complete`'s archived route. Whether the `ideas` branch is integrated or only published is A1d's |
| The roadmap's own text | the roadmap, at completion | The A6b item's Outcome is reconciled with what was designed when the change completes, including the departures above |
| The owner's future idea (A4), in the owner's words: "FUTURE IDEA- I will want to develop a planner capability to assess the nuance and complexity of a task to assign the right model... eg tasks requirement highly nuananced judgment + but low detail/compelxity may be fable low. OR tasks requiring nuanced judgment + average detail /complexity may be opus medium.... tasks with nuanced ugment and extremy detail - opus high ,,, thats a future idea that i want to impleemnt but will come later.," | the owner, as a later item | Not designed here. The owner said at the early read that it comes later. Nothing in the drafts blocks it: a profile never fixes a model (Q1), and the model comes from the plan, an agreed orchestration or the owner's words. The nearest existing work is the executor levels of the owner's Q7 answer, which C1 owns |
| Which model runs which planning step. The owner's example, in the owner's words: "what if i decide in the future that for 'idea objective, and propsoe meaning' i want fable, but for research and paln writing i want opus. that oculd enable that." | the owner, as a later item | Not designed here. This change designs only the mechanism, a branch on another model (`sessions.context`, "Changing the model partway"). Which step runs on which model stays with the default pattern and an agreed orchestration |
| The local default branch, when the integration runs from the primary checkout | Decided by the owner, 2026-11-16. A4b adopts the text; the runtime builds it | **Decided, and no longer held.** When the cleanup runs from the primary checkout, it brings that checkout's default branch up to date itself, if the checkout is clean and on the default branch. Otherwise it keeps the checkout as it is, and the closing message says so and says what is left to do (owner, 2026-11-16, "approve." to point C; the change's `plan-review.md`, "Change Review round 1: possible plan change"; design D5, "After Change Review round 1", C). The new text is in H-S10, sentence 2, with clause 2 of its table, and in `sessions.cleanup` › "From where" and "Report". Before the decision, `branch-cleanup` fast-forwarded a clean primary checkout only when that checkout was not the caller. Under the owner's answer on N2 the caller is the primary checkout, so its default branch was left behind after every integration. F3 had left the choice open, because either way changed an adopted safety clause that the owner's answers did not name. What the words "clean" and "idle" ask when other sessions work in the same checkout is in the next row |
| Sessions that share the primary checkout | A4b, with the complete drafts | Several sessions work in the primary checkout at the same time: the planner session of every open idea and change, an idea's workers, and each integration and cleanup. The drafts do not say what holds in two cases. Case 1: two sessions stage or commit there at the same time. Case 2: an integration or a cleanup finds another session's unsaved work there. "Sessions that share the primary checkout: the two cases", below this table, gives for each case what the adopted text already says, with its place, and what is left to decide. Nothing is decided here, and no rule is added (design D5, "After Change Review round 1", D, item 1; Change Review round 1, Review Finding 2 (b), in the change's `findings.md`) |
| The plan's marks for each task's context and executor level | A4b, C1 | The owner's Q7 answer of 2026-11-09 says that "the owner's execution approval covers them". After C3 there is no separate execution approval. The owner approved the reading after the audit (2026-11-16, N1: "approve second question"): the approval of the meaning covers the plan's choice of model for each task; Plan Review checks the marks; the preview that is shown when execution starts shows them; and a stronger model than the one the meaning names still needs the owner's approval. The draft follows this (`sessions.launches`, "Who approves which launch" and "The model"). The marks themselves are not part of this design. When A4b and C1 apply the Q7 answer, they read "the owner's approval of the meaning" for "the owner's execution approval", and they have the acceptance preview name each task's mark (H-S25) |

### Held note for the roadmap: Paseo, and the control panel

For the roadmap `action-framework-conversion`, in its own lane; for item 7 of the roadmap `owner-configured-models-toward-automated-lifecycle-handoffs`, the session graph and the control panel; and for the runtime, which builds the adapters. Nothing here edits a roadmap.

**The route.** A Roadmap Develop update, which the owner starts. It covers three roadmaps: this one, `action-framework-conversion`; the runtime roadmap, `action-framework`; and item 7 of the roadmap `owner-configured-models-toward-automated-lifecycle-handoffs`. This change edits no roadmap, and it starts no update. The change's planner recommends the update to the owner as the next action after this change, before the runtime builds its session work (the change's `proposal.md`, "Impact"; design D5, "After Change Review round 1", D, item 3).

**The owner's messages,** word for word and in order. All eight are of 2026-11-16, from the change's `plan-review.md`, section "Execute escalation: SA-4 not fixed (design D8)". Each is given with the heading that it stands under there.

1. "Owner's answer (2026-11-16)":

   ~~~~text
   ok 1 - as long we can visually see wich changes/ideas a given session relates to. and its not just a huge list of items in main checkout. this is a big change from teh paseo system though.
   approve second question.
   ~~~~

2. "Owner's further direction (2026-11-16)":

   ~~~~text
   ideally i just see a list of the ideas/changes underway, with its current satus, and the agent's attus/latest state, and then i can click into any one that i want to interact with.. i also want to be able to see the underlying sessions/agents as well if i want.
   ~~~~

3. "Owner's further direction (2026-11-16)":

   ~~~~text
   to be clear: this would be a paseo plugin or something to provide this control panel.
   ~~~~

4. "Owner's third message on the panel (2026-11-16)":

   ~~~~text
   and this would be organized by REPO - > TARGET -> Planner session + drillthrough to other sessions.
   ~~~~

5. "Owner's fourth message: Paseo is how the owner works (2026-11-16)":

   ~~~~text
   but i can't use this tool without some kind of control panel. i dont use CLI tools directly. i use paseo so i would need at least to see the sessions in paseo workspaces.
   ~~~~

6. "Owner's direction on Paseo (2026-11-16)":

   ~~~~text
   No, my direction, that's not my direction, um or that set of context. My direction is actually that um. To the passio is not the driver of session orchestration like it currently is, where we use passio CLI to orchestrate sessions, but we use The underlying harness to orchestrate the sessions, but then there would be a passio projection or controller. layer on top that the user uses to interact with the underlying session orchestration engine which is adapted for Py and Claude.
   ~~~~

7. "Owner's question: keep Paseo as the engine? (2026-11-16)":

   ~~~~text
   OR is it better to keep paseo as the orchestration engine? but optimize it to work as per the specs? My concern is that i rely on paseo as my development environment and i dont want to lose functionality. for example i use paseo plugin as mcp server for remote command execution on windows hosts.
   ~~~~

8. "Owner's choice: A, with a requirement (2026-11-16)":

   ~~~~text
   my requierment is that each idea/change is listed in a workspace and i can click and see the planning agent and its underlying sessions/subagents, to track everyhting happening. hoping we can adapt paseo to meet this requirement. sounds like A is the best option. I do find paseo orhcestratino clunky and error prone but maybe thats just the current implementaiton, although it has improved slowly as we worked on it.
   ~~~~

**What they settle** (design D5, "The owner's condition on N2"). The first message answers where a change's planner session works, with a condition. Messages 2 to 4 describe a control panel. Messages 5 to 8 settle what part Paseo plays: the owner asked for a Paseo layer on top of the engine (message 6), then asked whether Paseo should stay the engine (message 7), and chose that, with a requirement (message 8). Message 8 is the last word: Paseo runs the owner's sessions, as one adapter of the session interface, and each idea and each change is a workspace. The reading that followed message 6, "Paseo is a layer on top, and not the driver", is replaced, and is drafted nowhere.

**Three notes for the roadmap.**

1. **One sentence changes.** "After cutover the kit does not use Paseo" becomes "no rule depends on Paseo; it is one adapter". The A6b item's "Nothing in the design depends on Paseo", "A harness display may show sessions, but the kit does not depend on one" and "Pi as the only adapter designed in full" are widened in the same way: there is a third adapter, and no rule or command text names a harness. The roadmap's line that each part of today's kit that depends on Paseo is "retired at cutover or moved behind the session interface" now means moved, for the owner's installation. Any check of the runtime roadmap that no launch uses Paseo is affected too.
2. **The runtime builds the Paseo adapter first,** from today's helper, and proves the two gaps: `branch`, a copy of a conversation as a new session; and a session placed in a workspace other than its folder's, which the change's planner read in Paseo's code and nobody has run (`drafts/sessions.md`, `# Harness adapters`, "Paseo").
3. **The owner finds today's orchestration through Paseo "clunky and error prone".** The runtime carries today's recovery rules into the adapter, and says what it improves.

**The control panel.** The owner's ideal is one list of the ideas and changes that are underway, each with its status and its agent's latest state; a click into the one to work in; the sessions underneath on request; and all of it organized by repository, then target, then planner session. It is not designed here, and stays with its later item. Until then, Paseo's list of workspaces is the owner's list. A panel needs nothing beyond what `find` and `read` return (command `session`, "`find` with no target: the overview"). The owner names "a paseo plugin or something" as one way to provide it.

### Sessions that share the primary checkout: the two cases

For A4b, when it adopts these drafts together with the complete drafts (`W/drafts/complete.md` and its mapping). Nothing below is a rule, and nothing below decides either case.

**Why the cases arise.** In the adopted framework, sessions already share the primary checkout: the planning actions write a change's records on the default branch there until execution starts (`openspec-kit2/framework.md`, `change.propose`, step 6, `write-meaning`: "create the change folder under the approved name on the default branch", and "The branch and worktree come at execution"). This design adds three things. A change's planner session stays in the primary checkout for the whole life of the change (`sessions.planner-session` › "Where planner actions run"). An idea's planner session and its workers run there (`sessions.planner-session` › "An idea has one too"). The integration and the cleanup run from there (`sessions.cleanup` › "From where"). A Git checkout has one working tree and one staging area, and all of these sessions share them.

**Case 1: two sessions stage or commit there at the same time.** What the adopted text gives:

- A step changes only the working tree. Each transition is one commit, and the route's command makes it (`openspec-kit2/schema/action-schema.md`, §1, "The one commit invariant", and §7). So every commit is made by a route's command.
- An action's commit covers its own paths only, and includes no unrelated dirt (`owner.authority` › "Commits and publication").
- For a write, `admission` runs "immediately before the admitted commit" (`admission`, Definition).
- Each action resolves the exact files that it may change. Overlap matters only when concurrent work changes those files, or the files that the action's evidence depends on (`planning.unique-meaning` › "Resolve the write set and the evidence set"). Active changes may coexist while their write sets do not conflict, and no repository-wide lock, inventory, hidden state file or controller is created (the same rule, "Coexistence without machinery").
- Uncommitted changes need attribution: their presence alone "proves no authority and selects no route" (fact `git.changes`).
- An idea's records are committed to the `ideas` branch and not to the default branch (`change.propose`, route "meaning written"). How the helper commits there is already held for A1d (the row "A follow-up changed outside an action" above).

Left to decide:

- how a route's command stages and commits only its own paths when another session's changes, staged or not, are in the same checkout, and what it does when it finds them;
- what the command does when another session's commit lands on the default branch between its admission check and its own commit;
- whether two route commands in one checkout must run one after the other, and by what means, given that the adopted rule allows no repository-wide lock.

**Case 2: an integration or a cleanup finds another session's unsaved work there.** What the adopted and drafted text gives:

- `integrate` makes "a verified no-fast-forward merge" into the default branch, and "a conflicted or unverified worktree is retained and reported, and nothing is rolled back" (`openspec-kit2/framework.md`, `integrate`, Definition and Effects). The adopted text does not say in which checkout the merge is made, or what it asks of the checkout that it is run from. The complete drafts hold that the local-only route "creates and verifies the same merge on the local default" (`W/drafts/complete.mapping.md`, H-K3). Today's helper, on the publishing route, makes the merge in a temporary worktree of its own and leaves the checkout that it is run from untouched (`.openspec-kit/lib/integrate.mjs`).
- `branch-cleanup` acts only with a "clean worktree" and "no unresolved Git operation" (Definition; H-S9, sentence 2). It does not say which checkout "clean worktree" means when the caller is the primary checkout.
- The cleanup removes nothing that has uncommitted changes or that a running session uses (`sessions.cleanup` › "Every removal is guarded").
- Since the owner's decision of 2026-11-16, the cleanup fast-forwards the primary checkout that it runs from only when that checkout is clean and on the default branch. Otherwise it keeps the checkout and reports it (H-S10, sentence 2). So a primary checkout that is not clean is never updated by the cleanup.
- An approval never reaches unrelated work or destructive recovery (`owner.authority` › "What an approval does not reach" and "Commits and publication").
- `change.complete`'s cleanliness checks read the change's worktree, and not the primary checkout (helper `git-changes`: "in the change's worktree").

Left to decide:

- what "clean" asks of a checkout in which other sessions work. A step writes the working tree and commits only at its route, so another planner session's unsaved work is the usual state of the primary checkout while that session is in an action. If that work counts as not clean, the cleanup often keeps the checkout, and the update is left to the owner. If it does not count, the fast-forward changes files under a session that is at work. Today's command counts changes to tracked files, and counts untracked files only when they are in the way of the fast-forward (`.openspec-kit/standards/operations-and-handoffs.md#Assess and clean integrated residue`, step 4);
- what "idle" asks, in the clause that H-S10 keeps for a primary checkout that is not the caller, when sessions are at work in that checkout;
- which checkout the cleanup's "clean worktree" condition means when the cleanup runs from the primary checkout;
- on the local-only route, where the merge on the local default is made when the primary checkout holds another session's unsaved work;
- whether a session in the primary checkout is told that the default branch moved under it, or learns it at its next admission check.

## Inputs read and not taken

- **Resuming an existing worker** (improvement packet `title-close-and-resume-job-workers`, K3). S1 did not take it. The owner's correction C2 reversed that at the early read: resume is now the default, and command `session` has `send`. The packet stays active for its owner, and the runtime proves the operation live.
- **A context-carrying fork.** S1 did not design it, as the roadmap's A6b item said. The owner's correction C2 reversed that at the early read: a branch is designed (departure D5). Schema §6a keeps the value `fork`. No action has it as its fixed Context, because a branch is chosen at a route and is never an action's default.
- **Compaction settings** (improvement packet `optimize-harness-context-compaction`). The design relies on the harness's own compaction and adds none. The packet's settings are left to it.
- **`never-ask` and the escalation ladder** (roadmap `owner-configured-models-toward-automated-lifecycle-handoffs`, item 5). After cutover. `sessions.launches` keeps today's three settings, and an escalation needs the owner's approval under each.
- **A session panel or graph** (the same roadmap, item 7). After cutover. Until then the owner's list is the one that the owner's display gives by target (`sessions.launches`, "Where a session runs"): under the Paseo adapter, Paseo's list of workspaces. The owner's messages on the panel are in "Held for others", in the held note.
