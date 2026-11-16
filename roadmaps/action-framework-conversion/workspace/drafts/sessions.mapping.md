# Mapping: sessions drafts → rows, held text and routes

S1 of change `design-planner-session-and-launches` (roadmap item A6b), Claude Fable 5.2 high, 2026-11-16. For `drafts/sessions.md`, this file gives:

- what each draft item carries;
- the rows by draft item (the cell for each row is in `conversion/sessions/rows.md`);
- the held items `H-S<n>`, each with its exact target and the text A4b adopts;
- a clause table for each replaced Definition or Effects;
- the route table;
- the settlement of A6a's held items and of the design review's items 2, 7 and 8;
- the drafting choices, each with its reason;
- the departures from the roadmap text and the confirmed meaning;
- the items held for A1d, A4b, C1 and the runtime;
- the inputs read and not taken.

Nothing in `openspec-kit2/`, in the kit, in another draft or in a ledger is edited. Every change one of them needs is a held item here.

Short names used below: K is `openspec-kit2/`; W is `roadmaps/action-framework-conversion/workspace/`; "design D5" is the change's `design.md`, decision D5; "point 3" is point 3 of D5's settled design.

## Draft items

| Draft item | Point of D5 | What it carries |
|---|---|---|
| `sessions.planner` | 1 | One planner session per target; an idea's planner session and its label; the four ways a session becomes a planner session; never two; a session the owner opens by hand; only the planner session talks with the owner; picking up at each owner message; no state line (decision 1, with command `session` › `label`). Rows R982, R985, R2376b, DR8 (the idea's label). Settles H-A6b-4 and design-review item 2, with H-S1 |
| `sessions.route-kinds` | 2 | The three kinds; how a route's command settles the kind from the target action's Context and Profile; how a fresh session returns; a fresh planner; the return to the planner session and its three outcomes; what a packet holds; when a session has finished. Row DR6 (in part). The route table below applies it to every route |
| `sessions.owner-questions` | 3 | A worker or executor never asks and never waits; the exact question in the return or the blocker entry; the planner's stop quotes it and names the session; the answer in the owner's words; the answer reaches the next worker from the records. Settles H-A6b-5 and design-review item 7, with H-S13 and H-S14; records H-A6b-6 and design-review item 8 |
| `sessions.launches` | 4 | Only through the interface; no manual owner step; the model; who approves which launch; the launch setting; the approval recorded once; a session outside a route; where a session runs; a refused or uncertain start; limits. Rows R9b, R274, R2311b, R2311h, R2316, R2324, R2344b, R2352b, R2359, R2362, REG2, DR2, DR3, DR4, DR5, DR7, DR9, DR10, SD1, SD3 |
| `sessions.from-a-follow-up` | 5 | One call turns a follow-up taken "now" into a fresh planner session; what the call does; the destination that already has a planner session; the owner's "now" is the approval; found later from the commits. Settles H-A6b-1, with H-S18 |
| `sessions.waiting` | 8 | A short session is waited for in the turn; how a short wait ends badly; read what the session did; a long session ends the turn; the two ways a result is picked up; a session with no owner. Row SD7, with H-S12 |
| `sessions.orchestration` | 9 | The default pattern; the owner prescribes; the owner asks for a design; the four limits; an unavailable model; running it; a project's own sessions. Rows DR7 (in part), DR8 |
| `sessions.cleanup` | 10 | When cleanup runs; the three classes of decision 2; when the list is shown; a later answer; the guards; the report. Rows SD10, SD11. Settles H-L1, with H-S9, H-S10 and H-S16 |
| `sessions.another-repository` | 11 | The owner's yes; sensitive detail removed; a qualified checkout on this host; a planner session there, with nothing returning; the sanitized handoff. Rows R2317, R2319, SD5 (in part). Settles H-A6b-8, with H-S18 |
| command `session` | 6 and 7 | The seven operations, what each takes and returns; the reference; the states; the packet; the label and the name (decision 1). Rows R2311c, R2314, R2320, R2360, R2361, R2379b, REG1, DR6, SD2, SD4, SD5, SD6, SD9. Settles H-A6b-2 and H-A6b-7; gives H-A4b-4 what it asks |
| `# Harness adapters` | 6 | The Pi table (22 lines) and the Claude Code table (12 lines). No row |

## Rows by draft item

Every one of the 34 rows and the 13 drift rows `SD1` to `SD13` has one Home in `conversion/sessions/rows.md`. This table groups them.

| Home | Locator | Rows |
|---|---|---|
| drafted | `sessions.planner` | R982, R985, R2376b |
| drafted | `sessions.launches` | R9b, R274, R2311b, R2311h, R2316, R2324, R2344b, R2352b, R2359, R2362, REG2, DR2, DR3, DR4, DR5, DR7, DR9, DR10, SD1, SD3 |
| drafted | `sessions.another-repository` | R2317, R2319 |
| drafted | `sessions.orchestration` | DR8 |
| drafted | `sessions.waiting` | SD7 |
| drafted | `sessions.cleanup` | SD10, SD11 |
| drafted | command `session` | R2311c, R2314, R2320, R2360, R2361, R2379b, REG1, DR6, SD2, SD4, SD5, SD6, SD9 |
| held-text | H-S4 and H-S5 (`session-launch`) | R2344, R2352 |
| held-text | H-S9 (`branch-cleanup`) | SD12 |
| held-text | H-S7 (`worktree`) | SD13 |
| retired | Paseo's workspace records | SD8 |

Notes on the rows:

- **The stale rows.** Ten rows cite text the kit has since changed: R9b, R274, R2311c, R2311h, R2316, R2320, R2324, R2359, R2361 and R2362, with the register mention REG1 (`conversion/sessions/drift.md`). Each is placed by the duty it still states. The direct `paseo run` that five of them name was removed from the kit (DR2). What survives is the offer of a session outside a route, and the check of its place before the packet is delivered. Both are drafted.
- **Two clauses are not carried.** R2311h and R2360 say that a Roadmap Develop or Improvement Capture launch "sets no role labels, closes no session and never returns to a planner". Under point 1 the session for an idea is the idea's planner session and has a label. The rest of the clause holds: nothing returns from it to the session that started it, and it closes no session.
- **The note-only rows.** R2344 and R2352 are parent rows that A6a did not hold. Their part about lifecycle handoffs is carried by `session-launch` in K, through the ledger rows R621 and R2236 that these two rows supersede. So their home is that command's held replacement. Their Roadmap Develop and Improvement Capture parts are the sub-rows R2344b and R2352b.
- **SD8 is retired in part only.** Its two statements about Paseo's workspace records are retired. Its third, that an unset `origin/HEAD` is derived from the remote, is one of the values `start` derives from Git and can prove (command `session`, "What `start` checks first").

## Held items for A4b (exact text)

Each item names its target exactly, gives the passage as it stands and the text A4b adopts. No replacement text names a harness. Items H-S3, H-S6, H-S11, H-S19 and H-S20 cover lines whose wording survives: each gives the passage as it stands after adoption and says what the name `session-launch` then refers to.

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

### H-S1 · schema §6a: `same` reworded

- **Target:** `openspec-kit2/schema/action-schema.md`, §6a "Context and profile", the bullet that begins "`Context:` `same`".
- **As it stands:** "`Context:` `same` (the invoking session continues) | `fresh` (a new session with the payload only) | `fork` (a new session carrying the invoking one's context)."
- **Text A4b adopts:**

  > `Context:` `same` (the session of this action's profile for this target: for a `planner` action, the target's planner session, whichever session took the route) | `fresh` (a new session with the payload only) | `fork` (a new session carrying the invoking one's context).

- **Why:** point 1. If `same` meant "the invoking session", `review.delivery` and `review.dispose` would run in the executor's session once `change.execute` runs fresh (design-review item 2). The rest of §6a stands. Its sentence "The action itself runs in the planner's session (`Context: same`)" now follows from the definition.

### H-S2 · schema §7: the session trailer

- **Target:** `openspec-kit2/schema/action-schema.md`, §7 "Commit convention": the trailer block, and one paragraph after the paragraph that begins "`git log --format=%(trailers)` is the routing log."
- **Text A4b adopts**, one line added to the trailer block after `Osgk-Target:`:

  > `Osgk-Session: planner <reference>`

  and the paragraph:

  > `Osgk-Session` names the session that made the commit: its profile, then its reference, as `osgk session` issued it. The line is repeated for each worker session whose drafts the commit carries. A target's sessions are found from these lines (command `session`, `find`). A line records who made a commit. It never says which session is the target's planner session now: the session's own label says that.

- **Why:** points 5 and 6 need a target's sessions to be found from commits, with no stored index. The schema has no session trailer today. The B3 spike proved the lookup with two provisional trailer names (`Osgk-Session` and `Osgk-Session-Entry`) and said they were not decisions. This item proposes one line with the profile in it. The final name is the runtime's to confirm when it builds `find`.

### H-S3 · `session-launch`: the heading

- **Target:** `openspec-kit2/framework.md`, line 2675.
- **As it stands after adoption**, word for word: `## session-launch · Session launch`
- **What the name now refers to:** the route command that moves the work to the session the target action runs in. It settles the route's kind and, where a session is started or reached, calls `osgk session` (H-S4). The id is kept so that the 85 ledger rows whose Destination names `session-launch` still resolve (`conversion/sessions/README.md`).

### H-S4 · `session-launch`: the Definition

- **Target:** `openspec-kit2/framework.md`, `session-launch`, the whole Definition (line 2684).
- **Text A4b adopts:**

  > Run by the route command of every `next` and `re-route` route, after the route's commit; also the manual fallback. It settles the route's kind from the target action's Context and Profile (`sessions.route-kinds`): continue here, start a fresh session, or return to the target's planner session. Where a session is started or reached, it calls `osgk session` (command `session`): `start` for a fresh session, in the change's worktree or, for an idea, in the project's primary checkout; `return` for the target's planner session, which starts a fresh planner session when none is open. A target whose Context is `fork` is not served: no action has one. The command composes the packet from structured fields: the approval the transition rests on (the owner's words, or the owner act that covers the launch), the target action and its target, the branch and checkpoint. The smallest transfer that gives the receiving session the exact governed state it needs is the route's commit plus this packet. The packet routes the session and restates no scope, tasks, procedure or plan content; the receiver reads the repository and takes its authority from its own action and records. One command from the worktree derives repository, branch, change and checkpoint; the caller never supplies them. A launch confirmation setting (`always-ask`, `ask-on-escalation`, `always-external`) is the command's install-time configuration, applied to lifecycle and reviewer launches alike; when it asks, the question is part of the transition, not a stop of the work. The recorded approval covers that one handoff only. The receiver's command runs its own admission and placement checks; a mismatch means the approval does not apply. Nothing is sent to an existing session except the one `return`; no session is started, reached or closed around `osgk session`.

- **Clause table:** below, "Clause tables".

### H-S5 · `session-launch`: the Effects

- **Target:** `openspec-kit2/framework.md`, `session-launch`, the whole Effects (line 2687).
- **Text A4b adopts:**

  > Continues in this session; or starts the target action's session and delivers the packet; or delivers the packet to the target's planner session, starting a fresh planner session when none is open and leaving the result in the records when the packet cannot be delivered now. A declined or unavailable launch returns the same packet as a copyable manual handoff. A verified shared-local or same-session transfer verifies the exact local checkpoint and never pushes merely for a handoff, and a handoff never publishes because another agent is taking over.

- **Clause table:** below.

### H-S6 · `session-launch`: the Kit source line

- **Target:** `openspec-kit2/framework.md`, `session-launch`, the Kit source (line 2690).
- **As it stands after adoption:** the line as it is, word for word, with one sentence added at its end:

  > Redefined by roadmap item A6b (`drafts/sessions.md`: `sessions.route-kinds` and command `session`): the id is kept, and the command now settles each route's kind and starts or reaches sessions through `osgk session`; the clause tables are in `drafts/sessions.mapping.md` (H-S4, H-S5).

- **What the name now refers to:** `command:session-launch` in `conversion/frame/catalogue-additions.md` still declares this command. The line names no harness. Its 29 row ids stay as they are.

### H-S7 · `worktree`: the Definition

- **Target:** `openspec-kit2/framework.md`, `worktree`, the whole Definition (line 2718).
- **Text A4b adopts:**

  > Run by the action command of `change.execute` at entry, and by every command before a change-relative mutation. Before any change-relative mutation it verifies from Git that the process is in the one registered non-primary worktree for the canonical `change/<change-name>` branch at the required checkpoint, and refuses the primary checkout and any missing, wrong, duplicate, detached or ambiguous placement; ordinary authorized dirt is neutral to placement. At execution entry it resolves or creates the change's branch and worktree, once: reuse exactly one matching worktree; an absent branch is created with branch-off from the qualified default at the authorized checkpoint; an existing unoccupied branch is checked out with its exact history and a disclosed comparison limitation; an occupied foreign checkout is never attached, duplicated, deleted or recreated. One branch per change, reused across sessions and corrections; no second branch or nested worktree. Transfer precedes mutation for a session outside the change's worktree: the helper creates or reuses the worktree, verifies path, branch and checkpoint, and stops; it starts no session and moves none (that is `session-launch`, through `osgk session`), and where no session can be started it returns one complete copyable continuation. The destination verifies its own placement. Immediately before a runnable handoff the recipient's exact local access is verified read-only (the qualified repository, a registered accessible worktree on the named branch, the exact checkpoint present), requalifying and reporting the actual checkpoint if state moved and refusing while an active Git operation, divergence or occupancy conflict makes access unreliable. When automation is unavailable or one attempt stays unresolved after read-only reconciliation, it returns one exact manual command for one owner-run attempt after a fresh precheck, never fabricated. Git and OpenSpec are the live sources of operational state, rediscovered at entry, resumption, handoff, completion and cleanup; later actions rediscover the live branch, tip, worktree, cleanliness and OpenSpec state rather than reading a copied label, and handoffs carry only refreshed facts. No registry or disposition machine. A caller outside the governed actions may name another branch prefix for a branch of its own (`<prefix>/<name>`); the actions never do, and `change/` stays the default.

- **Clause table:** below.

### H-S8 · `worktree`: the Effects

- **Target:** `openspec-kit2/framework.md`, `worktree`, the whole Effects (line 2721).
- **Text A4b adopts:**

  > At execution entry, creates or reuses the change's one branch and worktree. Otherwise refuses a wrong placement before any change-relative mutation.

- **Clause table:** below.

### H-S9 · `branch-cleanup`: the Definition

- **Target:** `openspec-kit2/framework.md`, `branch-cleanup`, the whole Definition (line 2411).
- **Text A4b adopts:**

  > Run by `integrate` after verified publication, or by `change.complete`'s local-only route; run read-only before an integrating action's last owner stop, to take the inventory; and run by the agent to apply the owner's answer to a cleanup list (`sessions.cleanup`). Acts only after verified integration: completion tip and accepted checkpoint present in the result, exact parents, clean worktree, no recovery artifacts, no other worktree or running session needing the branch, no unresolved Git operation. It removes a branch only on one of two releases. The operation's own release covers the branch that the same operation created and has finished with. The owner's release names a branch exactly, in the owner's words. A branch or a worktree that the operation did not create is reported and preserved, and is never removed to satisfy cleanup. The other leftovers (other branches already merged, and worktrees whose branch is gone or merged) are listed for the owner at every integration, each with its tip, its worktree and one recommendation, and removed only on the owner's release (`sessions.cleanup`); listing or removing them is never a prerequisite or an acceptance condition of `change.complete`. An unmerged branch is listed and never removed. A caller may add branch families for one run (`--eligible-prefix <prefix/>`): `archive` prefixes are refused, the default branch is never selected, and every guard still applies; `integrate` passes the declared prefixes only to its cleanup after publication. It removes branches and worktrees only: sessions are closed by `osgk session close` and follow-ups are changed by `osgk follow-up`.

- **Clause table:** below.

### H-S10 · `branch-cleanup`: the Effects

- **Target:** `openspec-kit2/framework.md`, `branch-cleanup`, the whole Effects (line 2414).
- **Text A4b adopts:**

  > Removes the worktree and deletes the merged local branch without force; deletes the branch's remote copy when its tip is the one observed and the published default contains it; and may fast-forward an idle, clean primary checkout that is not the caller. A retained local default is a note for the owner, never a stop. Failure or uncertainty retains the branch and worktree and reports branch, tip, cleanliness, publication state, failed operation and recovery owner. Every candidate is reported as removed, or as kept with the reason. The inventory run is read-only.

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

### H-S13 · preamble `blocked-route`: the question is quoted

- **Target:** `openspec-kit2/framework.md`, preamble `blocked-route`, Statement, third paragraph: one sentence added after the sentence that ends "(schema §4, where a step may stop)."
- **Text A4b adopts:**

  > The blocker entry gives the question word for word and names the session that asks; the stop that asks it quotes it exactly and names that session (`sessions.owner-questions`).

- **Why:** point 3, and the design review's "Text implied" for Q4.

### H-S14 · `drafts/execute.md`: where the owner sees an executor's question

- **Target (a):** `W/drafts/execute.md`, `change.execute`, Purpose (line 13), the sentence "Runs whole on every entry, first and re-entry alike; what the owner decides at review.dispose's stop comes back as an open item."
- **Text A4b adopts:**

  > Runs whole on every entry, first and re-entry alike; what the owner decides, at the stop the question is routed to, comes back as an open item.

- **Target (b):** `W/drafts/execute.md`, `change.execute`, the blocked route's Information (line 69), the closing clause "what the owner sees (what is blocked and why, the remaining tasks) is review.dispose's stop".
- **Text A4b adopts:**

  > what the owner sees (what is blocked and why, the remaining tasks, and any question quoted word for word with the session that asked) is shown in the target's planner session, at the stop of the action that `review.dispose` routes it to (`sessions.owner-questions`)

- **Why:** design-review item 7. `review.dispose` stops only at the round limit, so it never asks the owner about one item. Schema §4 already says that it routes a blocker to the earliest action whose stop can ask. If the Purpose sentence in (a) is the owner's own wording, A4b confirms the change with the owner before making it.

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

  > At cutover the session interface, `osgk session` (command `session`), takes the place of today's session helper. Its `start` replaces the helper's `start`; `return` replaces the return to the planner; `wait` replaces the review poll; `close` replaces the close of a source session; and the session's label, with profile `planner`, replaces the planner mark. The session's name in the harness's own list takes the place of the footer (`sessions.planner`, "No state line"). A follow-up the owner wants started now gets a fresh planner session in one step (`sessions.from-a-follow-up`). A session in another repository starts as `sessions.another-repository` says.

- **Why:** A6a wrote A7 as a note that A6b would design launches. This is that design, in the adapter list's own form.

### H-S18 · `drafts/routing.md`, preamble `follow-ups`: "Start now" and "Another repository"

- **Target (a):** the paragraph "**Start now.**", its last sentence: "When the owner answers "now", that is a request to work on the follow-up's target now, and it is routed as a new request (`routing.owner-messages`, "New requests and switches")."
- **Text A4b adopts:**

  > When the owner answers "now", that is a request to work on the follow-up's target now. Start a fresh planner session for that target in one step (`sessions.from-a-follow-up`). This session keeps its own target.

- **Target (b):** the paragraph "**Another repository.**", step 3: "Switch to a checkout that is verified to be the other repository (a qualified checkout), and run that repository's own `idea.intent` with the note. Until the Governance Kit runs these actions, use its Improvement Capture workflow (`osgk-improvement-capture`)."
- **Text A4b adopts:**

  > Start a planner session in a checkout on this host that is verified to be the other repository (a qualified checkout), with the note. It enters that repository's own `idea.intent`, and nothing returns here (`sessions.another-repository`). Until the Governance Kit runs these actions, that session uses its Improvement Capture workflow (`osgk-improvement-capture`).

- **Why:** points 5 and 11; A6a's H-A6b-1 and H-A6b-8. Steps 1, 2 and 4 of "Another repository" stand. The Kit source of the preamble topic says "How a session is started in another repository is roadmap item A6b's"; at adoption A4b points it at `sessions.another-repository`.

### H-S19 · `drafts/review.md`: the plan passed route's command

- **Target:** `W/drafts/review.md`, `review.planning`, Notes (line 102).
- **As it stands after adoption**, word for word: "The plan passed route's command (`session-launch`) starts execution; the branch and worktree are execution's. Hold is the kit's plan-only choice, an unmet recorded dependency or a declined launch."
- **What the name now refers to:** the route command of H-S4. It settles this route's kind from `change.execute`'s Context and Profile. Once H-A4b-1 makes that Context `fresh`, it starts the executor's session through `osgk session start`, and the planner session ends its turn (`sessions.waiting`, "A long session: end your turn"). "A declined launch" is the owner's no under `always-ask`.

### H-S20 · `drafts/review.mapping.md`: the route command in the Notes row

- **Target:** `W/drafts/review.mapping.md`, line 24, the row "Notes" of `review.planning`.
- **As it stands after adoption**, word for word: "The route set, the batch through review.worker, the item 29 decision (owner 2026-11-09, question 1) and its held items, the `session-launch` route command"
- **What the name now refers to:** the route command of H-S4.

### H-S21 · `change.execute` and a profile for the executor (with A6a's H-A4b-1)

- **Target (a):** `W/drafts/execute.md`, `change.execute`, the Context and Profile fields, when A4b applies the owner's Q7 answer, point 1 (H-A4b-1 of `drafts/routing.mapping.md`).
- **Text A4b adopts:**

  > **Context:**
  > fresh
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
  > The level the plan names for the change's execution, resolved through `model-roles`.
  >
  > **Definition:**
  > Runs `change.execute` in a fresh session of its own: hands units to workers, checks each result against the plan and ticks the tasks. It never talks with the owner. What it needs, and what it finishes, reaches the target's planner session by its routes. Its session is never the target's planner session, whatever its model.

- **Why:** `sessions.route-kinds` settles a route's kind from the target action's Profile. If `change.execute` ran fresh with Profile `planner`, its session would count as a fresh planner and would replace the planner session. The owner's Q7 answer asks that the executor's level be "strong enough to verify the work" and takes it from the plan, not from the planner's role (`drafts/execute.mapping.md`, Q7, points 1 and 4). The executor levels themselves are C1's. This is question Q1 on the owner's sheet.

### H-S22 · `drafts/routing.md`, `routing.focus`: two sentences

- **Target (a):** `W/drafts/routing.md`, rule `routing.focus`, Statement, "**A label, not authority.**", the sentence "A new session, a fork or a session in another worktree has no label until it gets its own from current direction."
- **Text A4b adopts:**

  > A session that you open, a fork or a session in another worktree has no label until it gets its own from current direction. A session that a route starts is labelled at its start for the route's target and action, and its own admission confirms that label.

- **Target (b):** the same rule, "**Admission at each action start.**", one sentence added after "The command checks admission from the records, writes the label for GOVERNED, and shows the action with the always-on rules again."
- **Text A4b adopts:**

  > Before it writes the label, it looks for the target's planner session, and it does not start the work in a second one (`sessions.planner`, "Never two").

- **Why:** under point 6, `start` gives a session its label. A6a's sentence reads as if no new session could have one. Both sentences are in the always-on set that A6a tested live, so they are held with A6a's H-A4b-5 and proved live by A4b with the rest of that set.

## Clause tables

One table for each replaced Definition or Effects. Each clause is given as it stands in `openspec-kit2/framework.md` at the base and marked **kept** (word for word), **reworded**, **moved** or **retired**, with its place in the replacement or the reason. A clause is retired only when it exists because of Paseo (owner, 2026-11-16: nothing in the design depends on Paseo). "Added" rows are new sentences, each with its source.

### `session-launch` · Definition (H-S4)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "Run by the route command of every `next` and `re-route` route whose target's Context is `fresh` or `fork`; also the manual fallback." | reworded | Sentence 1: it now runs for every `next` and `re-route` route, because the kind is settled for each one (point 2). `fork` moves to sentence 4: "is not served: no action has one" (roadmap item A6b adds a fork only when a real case needs it) |
| 2 | "After the route's commit, starts the target action's session where its Context calls for one, in the change's worktree, and delivers a packet the command composes from structured fields: the approval the transition rests on (source and the owner's words), the target action and its target, the branch and checkpoint." | reworded | Sentences 1 to 3 and 5. "After the route's commit" is in sentence 1. The start is one of three kinds, through `osgk session`. "in the change's worktree" is kept, and the idea's place is added. "(source and the owner's words)" becomes "(the owner's words, or the owner act that covers the launch)": the kit retired the approval source (drift row SD9) |
| 3 | "The smallest transfer that gives the receiving session the exact governed state it needs is the route's commit plus this packet." | kept | Sentence 6 |
| 4 | "The packet routes the session and restates no scope, tasks, procedure or plan content; the receiver reads the repository and takes its authority from its own action and records." | kept | Sentence 7 |
| 5 | "One command from the worktree derives repository, branch, change and checkpoint; the caller never supplies them." | kept | Sentence 8 |
| 6 | "A launch confirmation setting (`always-ask`, `ask-on-escalation`, `always-external`) is the command's install-time configuration, applied to lifecycle and reviewer launches alike; when it asks, the question is part of the transition, not a stop of the work." | kept | Sentence 9 |
| 7 | "The recorded approval covers that one handoff only." | kept | Sentence 10 |
| 8 | "The receiver's command runs its own admission and placement checks; a mismatch means the approval does not apply." | kept | Sentence 11 |
| 9 | "Never a direct send to an existing session;" | reworded | Sentence 12, first half: "Nothing is sent to an existing session except the one `return`". The return to the planner session is the third route kind (point 2), and today's kit already has it (DR2) |
| 10 | "never direct Paseo commands around the helper." | reworded | Sentence 12, second half: "no session is started, reached or closed around `osgk session`". The condition is kept; only the name Paseo goes |

### `session-launch` · Effects (H-S5)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "Starts the target action's session and delivers the packet;" | reworded | Sentence 1: the three kinds, with the two outcomes of a return that does not deliver |
| 2 | "a declined or unavailable launch returns the same packet as a copyable manual handoff." | kept | Sentence 2 |
| 3 | "A verified shared-local or same-session transfer verifies the exact local checkpoint and never pushes merely for a handoff," | kept | Sentence 3 |
| 4 | "and a handoff never publishes because another agent is taking over." | kept | Sentence 3 |

### `worktree` · Definition (H-S7)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "Run by the action command of `change.execute` at entry, and by every command before a change-relative mutation." | kept | Sentence 1 |
| 2 | "Before any change-relative mutation it verifies from Git that the process is in the one registered non-primary worktree for the canonical `change/<change-name>` branch at the required checkpoint, and refuses the primary checkout and any missing, wrong, duplicate, detached or ambiguous placement; ordinary authorized dirt is neutral to placement." | kept | Sentence 2 |
| 3 | "At execution entry it resolves or creates the change's branch and worktree, once: reuse exactly one matching workspace; an absent branch is created with branch-off from the qualified default at the authorized checkpoint; an existing unoccupied branch is checked out with its exact history and a disclosed comparison limitation; an occupied foreign checkout is never attached, duplicated, deleted or recreated." | reworded | Sentence 3. One word changes: "matching workspace" becomes "matching worktree", because the only workspace left is the worktree |
| 4 | "One branch per change, reused across sessions and corrections; no second branch or nested worktree." | kept | Sentence 4 |
| 5 | "Transfer precedes mutation for a Paseo-bound session outside the canonical workspace:" | reworded | Sentence 5: "for a session outside the change's worktree". The condition is kept for every session; "Paseo-bound" goes |
| 6 | "the helper provisions or reuses, verifies id, title, path, branch and checkpoint," | reworded | Sentence 5: "creates or reuses the worktree, verifies path, branch and checkpoint". The id and the title were those of a Paseo workspace and are retired with it (owner, 2026-11-16) |
| 7 | "returns one complete copyable continuation and stops;" | reworded | Sentence 5: it still stops; the continuation is returned "where no session can be started", because a session is otherwise started by `session-launch` with no manual step (point 4) |
| 8 | "it launches nothing (that is `session-launch`)." | reworded | Sentence 5: "it starts no session and moves none (that is `session-launch`, through `osgk session`)" |
| 9 | "The destination verifies its own placement." | kept | Sentence 6 |
| 10 | "Immediately before a runnable handoff the recipient's exact local access is verified read-only (the qualified repository, a registered accessible worktree on the named branch, the exact checkpoint present), requalifying and reporting the actual checkpoint if state moved and refusing while an active Git operation, divergence or occupancy conflict makes access unreliable." | kept | Sentence 7 |
| 11 | "When automation is unavailable or one attempt stays unresolved after read-only reconciliation, it returns one exact manual command for one owner-run attempt after a fresh precheck, never fabricated." | kept | Sentence 8 |
| 12 | "Git and OpenSpec are the live sources of operational state, rediscovered at entry, resumption, handoff, completion and cleanup; later actions rediscover the live branch, tip, worktree, cleanliness and OpenSpec state rather than reading a copied label, and handoffs carry only refreshed facts." | kept | Sentence 9 |
| 13 | "No registry or disposition machine." | kept | Sentence 10 |
| 14 | (added) "A caller outside the governed actions may name another branch prefix for a branch of its own (`<prefix>/<name>`); the actions never do, and `change/` stays the default." | added | Sentence 11. Drift row SD13: the kit added this provision after the frame ledger's base |

### `worktree` · Effects (H-S8)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "At execution entry, creates or reuses the change's one branch and worktree" | kept | Sentence 1 |
| 2 | "(for a Paseo-bound session, provisions or reuses its workspace)." | retired | It exists only because a Paseo session needs a Paseo workspace beside the worktree (owner, 2026-11-16). After cutover a session's place is the worktree itself, and `osgk session start` runs the session there |
| 3 | "Otherwise refuses a wrong placement before any change-relative mutation." | kept | Sentence 2 |

### `branch-cleanup` · Definition (H-S9)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "Run by `integrate` after verified publication, or by `change.complete`'s local-only route." | reworded | Sentence 1: kept, with two more callers added, the read-only inventory and the agent applying the owner's answer (point 10) |
| 2 | "Acts only after verified integration: completion tip and accepted checkpoint present in the result, exact parents, clean worktree, no recovery artifacts, no other workspace needing the branch, no unresolved Git operation." | reworded | Sentence 2. One phrase changes: "no other workspace needing the branch" becomes "no other worktree or running session needing the branch". Every condition is kept |
| 3 | "Human-managed Paseo workspaces, their worktrees and held branches are reported and preserved, never archived to satisfy cleanup." | reworded | Sentence 6: "A branch or a worktree that the operation did not create is reported and preserved, and is never removed to satisfy cleanup." The condition is kept for everything a person or another session made; the name Paseo goes, and so does "archived", which was Paseo's word for putting a workspace away |
| 4 | "Historical cleanup of other branches is a separately invoked maintenance operation, never a step, prerequisite or acceptance condition of `change.complete`." | reworded | Sentence 7. "never a … prerequisite or acceptance condition of `change.complete`" is kept. "a separately invoked maintenance operation, never a step" changes: the other leftovers are now listed at every integration, by the owner's decision 2 (confirmed meaning) and the roadmap's A6b item. They are still removed only on the owner's release |
| 5 | (added) "It removes a branch only on one of two releases. The operation's own release covers the branch that the same operation created and has finished with. The owner's release names a branch exactly, in the owner's words." | added | Sentences 3 to 5. Today's release rules, which point 10 starts from (`.openspec-kit/standards/operations-and-handoffs.md#Assess and clean integrated residue`, step 2; drift rows SD10 and SD11) |
| 6 | (added) "An unmerged branch is listed and never removed." | added | Sentence 8. Decision 2, "Never removed" |
| 7 | (added) "A caller may add branch families for one run (`--eligible-prefix <prefix/>`): `archive` prefixes are refused, the default branch is never selected, and every guard still applies; `integrate` passes the declared prefixes only to its cleanup after publication." | added | Sentence 9. Drift row SD12. Its guard for a branch held by Paseo is covered by clause 2, "no other worktree or running session needing the branch" |
| 8 | (added) "It removes branches and worktrees only: sessions are closed by `osgk session close` and follow-ups are changed by `osgk follow-up`." | added | Sentence 10. It keeps the cleanup's three kinds of removal with the three commands that guard them |

### `branch-cleanup` · Effects (H-S10)

| # | Clause as it stands | Mark | Place or reason |
|---|---|---|---|
| 1 | "Removes the plain-Git worktree and deletes the merged local branch without force," | reworded | Sentence 1: "Removes the worktree and deletes the merged local branch without force". "plain-Git" set a Git worktree apart from a Paseo-managed workspace, and goes with it |
| 2 | "and may fast-forward an idle, clean primary checkout that is not the caller;" | kept | Sentence 1 |
| 3 | "a retained local default is a note for the owner, never a stop." | kept | Sentence 2 |
| 4 | "Failure or uncertainty retains the branch and worktree and reports branch, tip, cleanliness, publication state, failed operation and recovery owner." | kept | Sentence 3 |
| 5 | (added) "deletes the branch's remote copy when its tip is the one observed and the published default contains it" | added | Sentence 1. Decision 2 removes the integrated branch "local and remote". Today's command already deletes the remote copy under these conditions (the same standard, step 4) |
| 6 | (added) "Every candidate is reported as removed, or as kept with the reason." | added | Sentence 4. Drift row SD11 |
| 7 | (added) "The inventory run is read-only." | added | Sentence 5. Drift row SD10 |

## Route table

Every route of the adopted actions in `openspec-kit2/framework.md` and of the drafted actions in `W/drafts/`, with its kind under `sessions.route-kinds`:

- **here**: continue here.
- **fresh**: start a fresh session, which returns to its caller.
- **planner**: return to the target's planner session.
- **back to the caller**: a route of schema Kind `return`. It is the second half of a fresh worker's session: the worker returns its drafts to the session that started it.

"From" is the session that takes the route. Until A4b applies the owner's Q7 answer (H-A4b-1, with H-S21), `change.execute` is `same` and `planner`: it runs in the planner session, and every route into and out of it is **here**. The table gives the kind once `change.execute` runs fresh, and marks those rows "(Q7)".

### Adopted actions (`openspec-kit2/framework.md`)

| Action | Route → target | Schema Kind | Target's Context, Profile | From | Kind |
|---|---|---|---|---|---|
| `idea.intent` | pursue now → `idea.research` | next | same, planner | planner session | here |
| `idea.intent` | route elsewhere → `governance.routing` | re-route | none (the routing layer) | planner session | here |
| `idea.research` | no research → `idea.propose-sequence` | next | same, planner | planner session | here |
| `idea.research` | research complete → `idea.propose-sequence` | next | same, planner | planner session | here |
| `research.execute` | return → caller | return | n/a | worker | back to the caller |
| `idea.propose-sequence` | sequence written → `change.propose` | next | by coverage, planner | planner session | here; fresh when the coverage is effectively new (a fresh planner) |
| `idea.propose-sequence` | single change → `change.propose` | next | by coverage, planner | planner session | here; fresh when the coverage is effectively new |
| `change.propose` | meaning written → `change.write` | next | same, planner | planner session | here; this session becomes the new change's planner session |
| `change.propose` | several after all → `idea.propose-sequence` | re-route | same, planner | planner session | here |
| `change.propose` | route elsewhere → `governance.routing` | re-route | none | planner session | here |
| `change.propose` | withdraw → withdrawn | end | none (an outcome) | planner session | here |
| `change.write` | plan written → `review.planning` | next | same, planner | planner session | here |
| `change.execute` | delegate → `execute.worker` | next | fresh, worker | executor (Q7) | fresh |
| `change.execute` | tasks done → `review.delivery` | next | same, planner | executor (Q7) | planner |
| `execute.worker` | return → caller | return | n/a | worker | back to the caller |
| `change.complete` | archived → archived | end | none | planner session | here |
| `change.complete` | not accepted → `review.dispose` | re-route | same, planner | planner session | here |
| `review.planning` | plan passed → `change.execute` | next | fresh, executor (Q7) | planner session | fresh |
| `review.planning` | hold → held | end | none | planner session | here |
| `review.delivery` | delivery passed → `change.complete` | next | same, planner | planner session | here |
| `review.worker` | return → caller | return | n/a | reviewer | back to the caller |
| `review.dispose` | revise objective → `idea.intent` | re-route | by coverage, planner | planner session | here, or planner when another open session is the idea's planner session; fresh when the coverage is effectively new |
| `review.dispose` | more research → `idea.research` | re-route | same, planner | planner session | here, or planner when another open session is the idea's planner session |
| `review.dispose` | revise sequence → `idea.propose-sequence` | re-route | same, planner | planner session | here, or planner as above |
| `review.dispose` | revise meaning → `change.propose` | re-route | by coverage, planner | planner session | here, or planner as above; fresh when the coverage is effectively new |
| `review.dispose` | correct plan → `change.write` | re-route | same, planner | planner session | here |
| `review.dispose` | rework → `change.execute` | re-route | fresh, executor (Q7) | planner session | fresh |
| every action | blocked → `review.dispose` (preamble `blocked-route`) | blocked | same, planner | planner session | here |
| every action | blocked → `review.dispose` | blocked | same, planner | executor (Q7) | planner |
| every action | findings → `review.dispose` (preamble `findings-route`) | re-route | same, planner | planner session | here |
| every action | findings → `review.dispose` | re-route | same, planner | executor (Q7) | planner |

A worker has only its return route, so the default blocked and findings routes are never taken from a worker's session: a worker returns what stopped it with its result (schema §4).

### Drafted actions (`W/drafts/`)

| Draft | Action | Route → target | Schema Kind | Target's Context, Profile | From | Kind |
|---|---|---|---|---|---|---|
| `routing.md` | `idea.intent` | left for now → left at its intent | end | none | planner session | here |
| `routing.md` | `idea.intent` | route elsewhere → `governance.routing` | re-route | none | planner session | here |
| `routing.md` | `idea.intent` | withdraw → withdrawn | end | none | planner session | here |
| `review.md` | `review.planning` | plan passed → `change.execute` | next | fresh, executor (Q7) | planner session | fresh |
| `review.md` | `review.planning` | hold → held | end | none | planner session | here |
| `review.md` | `review.planning` | blocked → `review.dispose` | blocked | same, planner | planner session | here |
| `review.md` | `review.delivery` | delivery passed → `change.complete` | next | same, planner | planner session | here |
| `review.md` | `review.delivery` | blocked → `review.dispose` | blocked | same, planner | planner session | here |
| `review.md` | `review.worker` | return → caller | return | n/a | reviewer | back to the caller |
| `review.md` | `review.dispose` | revise objective → `idea.intent` | re-route | by coverage, planner | planner session | here, or planner when another open session is the idea's planner session; fresh when the coverage is effectively new |
| `review.md` | `review.dispose` | more research → `idea.research` | re-route | same, planner | planner session | here, or planner as above |
| `review.md` | `review.dispose` | revise sequence → `idea.propose-sequence` | re-route | same, planner | planner session | here, or planner as above |
| `review.md` | `review.dispose` | revise meaning → `change.propose` | re-route | by coverage, planner | planner session | here, or planner as above; fresh when the coverage is effectively new |
| `review.md` | `review.dispose` | correct plan → `change.write` | re-route | same, planner | planner session | here |
| `review.md` | `review.dispose` | rework → `change.execute` | re-route | fresh, executor (Q7) | planner session | fresh |
| `review.md` | `review.dispose` | resume → the raising action | re-route | the raising action's | planner session | here for a planner action; fresh for `change.execute` (Q7) |
| `execute.md` | `change.execute` | tasks done → `review.delivery` | next | same, planner | executor (Q7) | planner |
| `execute.md` | `change.execute` | blocked → `review.dispose` | blocked | same, planner | executor (Q7) | planner |
| `execute.md` | `execute.worker` | return → caller | return | n/a | worker | back to the caller |
| `complete.md` | `change.complete` | archived → archived | end | none | planner session | here |
| `complete.md` | `change.complete` | not accepted → `review.dispose` | re-route | same, planner | planner session | here |
| `complete.md` | `change.complete` | blocked → `review.dispose` | blocked | same, planner | planner session | here |

### Delegate steps

A delegate step is not a route, but it starts sessions in the same way: each unit starts a fresh worker session, and the worker's return route goes back to the caller.

| Caller | Delegate step → worker | Kind | Waiting (`sessions.waiting`) |
|---|---|---|---|
| `idea.research` | `delegate-research` → `research.execute` | fresh | short: the planner session waits in its turn |
| `review.planning`, `review.delivery` | the review batch → `review.worker`, through `reviewer-dispatch` | fresh | short: the planner session waits in its turn |
| `change.execute` (`drafts/execute.md`) | `delegate-tasks` → `execute.worker` | fresh | the executor waits in its turn, with repeated calls |

## Settlement of the held items

| Item | Where it came from | Settled by | Locator |
|---|---|---|---|
| H-A6b-1 | A6a: the session for a follow-up the owner wants started now | One call starts a fresh planner session for the follow-up's destination | `sessions.from-a-follow-up`; command `session` › "`start`" (`--from-follow-up`); H-S18 (a) |
| H-A6b-2 | A6a: where the label is stored and shown | Stored with the session; shown as the session's name in the harness's own list | command `session` › "`label`"; H-S15; the Pi table, lines for `label` |
| H-A6b-3 | A6a: the 34 launch and session rows | Every row has a Home and a Locator | `conversion/sessions/rows.md`; "Rows by draft item" above |
| H-A6b-4 | A6a and design-review item 2: `Context: same` once Execute runs fresh | `same` is "the session of this action's profile for this target" | H-S1; `sessions.planner` › "One session"; `sessions.route-kinds` › "How the kind is settled"; H-S21 |
| H-A6b-5 | A6a and design-review item 7: where an executor's owner question is asked | The blocked return carries the question word for word; the planner's stop quotes it and names the session | `sessions.owner-questions`; H-S13; H-S14 |
| H-A6b-6 | A6a and design-review item 8: "no relay agent" against "one session" | Recorded: the owner's direction of 2026-11-15 (one owner-facing session per target; questions come through the planner) sets the older line aside until after cutover | `sessions.owner-questions`, Kit source; "Recorded direction" below |
| H-A6b-7 | A6a: the footer | No written state line. The label is the session's name in the harness's list. A written line is added only if A4b's live test shows the agent loses track without one | `sessions.planner` › "No state line"; command `session` › "`label`"; "Held for others" below (A4b) |
| H-A6b-8 | A6a: a session in another repository | After the owner's yes, in a qualified checkout on this host, under that repository's rules, with sensitive detail removed; nothing returns; otherwise a sanitized handoff | `sessions.another-repository`; H-S18 (b) |
| H-L1 | A6a: a wider cleanup protocol | Cleanup at every integration, with the three classes of decision 2, and a third moment for the orphaned follow-ups | `sessions.cleanup`; H-S9; H-S10; H-S16 |
| H-A4b-4 | A6a: the label write shows the label it replaces | `set` and `clear` return the label they replaced | command `session` › "`label`"; H-S15 (a). A4b proves it live |
| Design-review item 2 | `evidence/2026-11-15-simplest-design-review.md`, section 3 | As H-A6b-4 | H-S1; H-S21 |
| Design-review item 7 | the same | As H-A6b-5 | `sessions.owner-questions` › "Quote it"; H-S14 |
| Design-review item 8 | the same | As H-A6b-6 | "Recorded direction" below |

**Recorded direction (H-A6b-6, design-review item 8).** Two older texts say that the owner answers outside the working sessions: the proposed line "No relay agent" in `openspec-kit2/docs/infrastructure-requirements.md` (§4), and the note of 2026-10-18 in `W/STATUS.md` that the owner answers escalations in a control interface. The owner's direction of 2026-11-15 says the opposite for now: one owner-facing session per target, with questions coming through the planner. This design follows the newer direction. Delivering the owner's reply live to the session that asked needs the inbox, which is item 5 of the roadmap `owner-configured-models-toward-automated-lifecycle-handoffs`, after cutover. The two older texts are background documents and are not edited here.

## Drafting choices and their reasons

Design D5 left these to drafting.

1. **Ids and titles.** The rules are `sessions.<topic>` and the command is `session`. No item of `openspec-kit2/framework.md` or of another draft has one of these ids (checked against every `## ` heading of those files). `session` sits beside the two ids it relates to, `session-launch` and `session-label`. The command `session-launch` keeps its id (H-S3), because 85 ledger rows name it.
2. **How a route gets its kind.** From the target action's Context and Profile only, in five cases (`sessions.route-kinds`, the table). Schema §6 already says that routes carry no context or profile and that the target action settles both. So no route needs a new field, and no action card changes.
3. **A planner session continues into a target that has none.** A change is created by its idea's planner action (`change.propose`), and `change.write` is `same`. Read strictly, "the session of this action's profile for this target" would find no session for the new change and start a fresh one, which would lose the conversation the plan is written from. So a planner session that takes a route to a target with no planner session continues, and becomes that target's planner session. The same case covers a correction that goes back from a change to its idea.
4. **`sessions.planner` applies always.** Three of its paragraphs are needed outside any action: "Never two", "At each owner message" and "No state line". The other eight rules are pasted with the actions that need them. An always-on rule needs live proof, so this is held for A4b ("Held for others").
5. **The executor needs its own profile.** See H-S21. The alternative was an exception by name ("the session of `change.execute` is never the planner session"). A profile is the simpler rule, and the owner's Q7 answer already gives the executor its own level.
6. **Where an agreed orchestration is recorded.** In the plan's design when it is agreed during planning, as this change's own sittings are in its design (D1). Otherwise in the entry that the current action commits, with the owner's words. Both are existing records of the target, and no new store is added.
7. **How sessions are found.** Each route's commit carries a trailer for the session that made it and one for each worker whose drafts it carries (H-S2). `find` reads those trailers for the target, then asks the adapter for each session's state and label as they are now. The planner session is the open one whose label names the target and whose profile is `planner`. The trailers give the candidates and the label decides, because one session may be the planner session of an idea and later of its change. The B3 spike proved the two lookups this needs: a target's commits by trailer, and a session's file by its id. A session that has committed nothing is not found this way. That is accepted: such a session is at most minutes old, the session that started it holds its reference, and its first route commit records it.
8. **`return` may leave the result in the records.** Today's helper starts a fresh planner when the planner is busy. Here, a busy planner session, or one that cannot be reached, is left alone. The result is already committed, and the planner session picks it up at the owner's next message (decision 5: "The design must work without live delivery"). This avoids a second planner session for the target. A fresh planner session is started only when none is open.
9. **The cleanup list is shown with the last owner stop.** Decision 2 fixes what is listed, not when. Where the integrating action has an owner stop, the list goes with that stop's question: one ask, as the batching rule requires (schema §4), and the route's commit can carry the follow-up answers. A6a already lists the orphaned follow-ups at that stop. Where there is no stop, the list is in the closing message. This is question Q3 on the owner's sheet.
10. **What each operation takes and returns.** Command `session`, one paragraph for each operation. Each option comes from a baseline behaviour: `--replaces` from the improvement packet's K2, `--ceiling` from the review's sixty minutes, `uncertain` from today's bounded launch recovery, where the issued reference takes the place of the title marker.
11. **How each operation maps to a harness.** `# Harness adapters`. The Pi table cites Pi's documentation by file and heading. Two parts have no Pi feature and are the adapter's own: the memory check, and the closed state.
12. **A session for governed work is labelled at its start.** Under point 6, `start` gives a session its label. A session for work that is not governed gets a title and no label, because a DIRECT or OPERATE label needs the owner's yes in that session (A6a's `session-label`, "Who writes it").

## Departures

From the roadmap text or the confirmed meaning. Each is also on the owner's sheet (`conversion/sessions/for-owner.md`).

- **D1. A return may not be delivered.** The roadmap's second and third route kinds read as if a return always arrives. Here a return to a planner session that cannot take it now leaves the result in the records (choice 8). It follows decision 5 of the confirmed meaning, and it changes what "return to the target's planner session" means when the session is busy. Owner's sheet, Q2.
- **D2. An executor profile.** The roadmap and the confirmed meaning name no new profile. H-S21 proposes one, so that point 1's wording is exact once `change.execute` runs fresh. Owner's sheet, Q1.
- **D3. Two clauses of the baseline are not carried.** "sets no role labels" and "never returns to a planner" for a Roadmap Develop or Improvement Capture launch (rows R2311h and R2360). Point 1 gives an idea's planner session a label. Nothing returns from it to the session that started it, as before.
- **D4. `session-launch` keeps its id and its heading.** Design D5 asks for replacement text for its heading and its Kit source line. Both stay word for word, and the held items say what the name now refers to, as D5 allows for a name that survives.

No other departure was found. In particular: no operation names a harness, there is no stored session index, no inbox, no session graph, and nothing is built.

## Held for others

| Item | Owner | Why it is held |
|---|---|---|
| H-S1 to H-S22 | A4b | A4b adopts the drafts and applies each held text to `openspec-kit2/` and to the other drafts |
| `sessions.planner` joins the always-on set | A4b | A new always-on rule needs the live proof A4b gives that set, with A6a's H-A4b-3 to H-A4b-6 |
| A written state line | A4b | Decision 1: added only if A4b's live test shows that the agent loses track of the label without one |
| H-S21 with A6a's H-A4b-1 and H-A4b-2 | A4b, C1 | A4b applies the owner's Q7 answer to `change.execute` and to the `worker` profile; C1 owns the executor levels in `model-roles` and the plan's marks |
| The order in which `model-roles` resolves a pair | A4b, C1 | `sessions.launches` › "The model" puts the pair the plan or an agreed orchestration names before the profile's role. `model-roles` says only that an owner-named pair overrides the role; H-K12 of the execute mapping already holds "unless the plan or the owner names a pair" |
| The session trailer's final name | runtime | H-S2 proposes it. The B3 spike's names were provisional, and the runtime confirms the name when it builds `find` |
| The live proofs of every interface operation | runtime | Nothing is built here. Every line of the Pi table marked "documented, not proven here" is proven when the runtime builds the adapter. A gap found then returns to this design as a correction |
| Delivering a return into a session the owner has open | runtime | Pi documents it only from inside the session's process, through an extension. The design works without it |
| The action command looks for the planner session before it writes a label | runtime | `sessions.planner` › "Never two" states it. The command is the runtime's |
| The memory limits `start` uses | runtime | Today's values are in `.openspec-kit/config/session-admission.yaml`. The check is kept, and its settings move with the helper |
| A follow-up changed outside an action | A1d | A cleanup answer about a follow-up that comes after the route has committed waits for the next route's commit (H-S16 (b)). A1d already holds how the helper commits to the `ideas` branch and shows uncommitted follow-up files (A6a's H-A1d-1) |
| The packet carries the follow-up's text | A1d | `sessions.from-a-follow-up` puts the follow-up's text in the packet, because the file may be uncommitted when the new session starts. Once A1d makes uncommitted follow-up files visible, the id alone is enough |
| Integration of the `ideas` branch | A1d | `sessions.cleanup` applies to every route that integrates a branch into the default branch. Today's action set has one, `change.complete`'s archived route. Whether the `ideas` branch is integrated or only published is A1d's |
| The roadmap's own text | the roadmap, at completion | The A6b item's Outcome is reconciled with what was designed when the change completes, including the departures above |

## Inputs read and not taken

- **Resuming an existing worker** (improvement packet `title-close-and-resume-job-workers`, K3). Not designed. A worker never waits, and the next worker reads the records (point 3). The packet stays active for its owner.
- **A context-carrying fork.** Not designed. The roadmap adds it only if a real case shows that the conversation itself was the needed input. Schema §6a keeps the value `fork`, and no action uses it.
- **Compaction settings** (improvement packet `optimize-harness-context-compaction`). The design relies on the harness's own compaction and adds none. The packet's settings are left to it.
- **`never-ask` and the escalation ladder** (roadmap `owner-configured-models-toward-automated-lifecycle-handoffs`, item 5). After cutover. `sessions.launches` keeps today's three settings, and an escalation needs the owner's approval under each.
- **A session panel or graph** (the same roadmap, item 7). After cutover. The owner opens sessions from the harness's own list, by name.
