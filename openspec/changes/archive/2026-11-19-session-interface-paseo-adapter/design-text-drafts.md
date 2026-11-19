# Design text drafts

These are the exact words for the edits of design D9. Short names as in
`design.md`: K is `openspec-kit2/`, F is `K/framework.md`, HA is
`K/docs/harness-adapters.md`, TE is `K/docs/test-environment.md`. Each
"from" text is in its file once at the base, and the executor replaces it
with the "to" text and changes nothing else. F keeps each paragraph on
one line; the drafts do too.

**If the gap fixes are not built** (design D7, "The fallback"; return
condition 2), sections 2, 3 and 5 are not applied, the Effects of
section 4 keep their sentence on `return`, and the Kit source of section
4 loses its second sentence. The work returns to the planner before any
of this is decided.

## 1. F, `session`: the "Not built yet" paragraph

From:

> **Not built yet.** `read`, and `find` with a target, are built. Until the rest is built, run today's `.openspec-kit/bin/session-handoff.mjs`, which does this work for `start` (its `start`), `return` (its `return`) and `close` (its `close-source`); an operation that neither provides cannot be done any other way, so an action that needs one stops and reports it.

To:

> **Not built yet.** Two things are not built: `--from-follow-up`, an option of `start` and `branch`, and a session with the profile `reviewer`. Each call is refused, and an action that needs one stops and reports it; until the reviewer's session is built, run today's `.openspec-kit/bin/session-handoff.mjs start --kind plan|change` and its `review-poll`, as `reviewer-dispatch` says. `branch` returns `cannot-branch` wherever the adapter cannot copy a session's conversation, which is so for every adapter built so far.

## 2. F, `session`: `return`

From:

> **`return`.** `osgk session return` sends one packet back up: to the target's planner session, or to the session that started the caller. `send` is the only other operation that sends to a session that already exists, and it goes the other way. With a target, it goes to that target's planner session. With no target, it goes to the session that started the caller; this is for a session outside the actions. The packet names the route's commit, which holds the result. It finds the session from the target's commits, wherever that session works, and not from the caller's directory. It sends once and waits for no reply. It returns one of:
>
> - `delivered`: the session received the packet.
> - `started-fresh`: no planner session was open, so it started a fresh one with the packet, as `start` does, with the planner's role.
> - `left-in-records`, with the reason: the session is in a turn, the packet cannot be delivered into an open session, or more than one session claims the target. Nothing was sent, and the result waits in the records.
> - `self`: the caller is itself the session the return would go to. Nothing was sent.

To:

> **`return`.** `osgk session return` sends one packet back up: to the target's planner session, or to the session that started the caller. `send` is the only other operation that sends to a session that already exists, and it goes the other way. With a target, it goes to that target's planner session. With no target, it goes to the session that started the caller; this is for a session outside the actions. The packet names the route's commit, which holds the result. It finds the session from the target's commits, wherever that session works, and not from the caller's directory. It sends once and waits for no reply. It returns one of:
>
> - `delivered`: the session received the packet.
> - `queued`: the session is in a turn. The packet is delivered when that turn ends, with no message from the owner.
> - `started-fresh`: no planner session was open, so it started a fresh one with the packet, as `start` does, with the planner's role.
> - `left-in-records`, with the reason: the packet cannot be delivered into an open session, more than one session claims the target, or the harness cannot hold a packet for the end of a turn. Nothing was sent, and the result waits in the records.
> - `self`: the caller is itself the session the return would go to. Nothing was sent.

## 3. F, `session`: a new paragraph after `wait`

The new paragraph goes after the paragraph of `wait` that begins "It
sends the session nothing.", with one empty line before and after it.

> **When a started session's turn ends.** A session that `start` or `branch` started, other than a planner session, tells the session that started it when a turn that a packet started ends without a `return`. The interface sends one notice for that turn: the session's name and reference, how the turn ended, and its last reply. It sends none while the session that started it is waiting for it with `wait`, none while the session is being closed, and none for a turn that the owner started in that session. When the session that started it is closed or missing, the notice goes to the target's planner session; a session with no target then tells nobody. The notice is delivered as `return` delivers a packet: at once to an `idle` session, and at the end of its turn to one that is in a turn. A session whose process ends before its turn does sends nothing.

## 4. F, `session`: Effects and Kit source

In the Effects, from:

> `return` sends one packet, or starts one fresh planner session.

To:

> `return` sends one packet, at once or at the end of the receiver's turn, or starts one fresh planner session. A started session whose turn ends without a return sends one notice to the session that started it.

In the Kit source, from:

> `read`, and `find` with a target, were built by change `v2-session-and-test-environment` (roadmap `action-framework`, item C3a) as `openspec-kit2/bin/session.mjs`; the other operations and the overview are roadmap item S's.

To:

> `read`, and `find` with a target, were built by change `v2-session-and-test-environment` (roadmap `action-framework`, item C3a) as `openspec-kit2/bin/session.mjs`; the other operations and the overview by change `session-interface-paseo-adapter` (item Sa). That change also added `queued` to `return`, and the notice of "When a started session's turn ends" (owner, 2026-11-19, on the failure survey of today's helper: the change's `failure-catalogue.md`, rows F1 and F2; its `confirmed-meaning.md`). `--from-follow-up` is roadmap item Sb's, and the reviewer's session is item C4's.

## 5. F, `sessions.waiting`

One sentence is added to the first way of "Picking up a result". From:

> 1. The harness delivers the return, and the planner session starts the target action from the packet.

To:

> 1. The harness delivers the return, and the planner session starts the target action from the packet. A return that arrives while the planner session is in a turn is delivered when that turn ends.

One paragraph is added after the paragraph that begins "Both ways lead
to the same commit.", with one empty line before and after it:

> **A session that stops without returning.** A session that you started may end its turn without taking a route or returning: it finished and said so only in its own session, it asked a question there, it was stopped, or it failed. The interface then sends you one notice, with the session's last reply (command `session`, "When a started session's turn ends"). A notice is not a result. Read what the session did (command `session`, `read`). Then carry its work on in that session (`send`), take its question to the owner through the planner (`sessions.owner-questions`), or close it and do what the step that started it says for a failure. Never start a second session for the same work. No notice comes from a session whose process died, so the second way above still holds.

The rule's Kit source gains one sentence at its end:

> The sentence on a return that arrives during a turn, and "A session that stops without returning", were added by change `session-interface-paseo-adapter` (roadmap `action-framework`, item Sa; owner, 2026-11-19, on the failure survey of today's helper).

The Summary and `Applies` do not change.

## 6. F, `model-roles`

The paragraph below is removed, with the empty line after it:

> **Not built yet.** Until it is built, run today's `.openspec-kit/bin/session-handoff.mjs profile --entry <entry>` (or `--kind plan|change` for a reviewer), which resolves the pair and the launch-approval setting from the same role layers.

In the Definition, the paragraph that ends "the setting is
`always-ask`." gains one sentence at its end:

> From the same layers it returns the installation's `session-adapter` setting, which says which adapter `osgk session` uses; with none set, the adapter is detected from the calling session.

The Kit source gains one sentence at its end:

> Built by change `session-interface-paseo-adapter` (roadmap `action-framework`, item Sa) as `openspec-kit2/bin/model-roles.mjs`, which removed the "Not built yet" paragraph and settled where the adapter setting is kept (gap G1 of change `v2-session-and-test-environment`).

## 7. HA

**Three fixed sentences.** From:

> Which adapter an installation uses is a setting of that installation, and no rule or command text depends on the choice.

To:

> Which adapter an installation uses is the `session-adapter` setting of that installation, kept in the layered settings that helper `model-roles` reads; with none set, the adapter is detected from the calling session. No rule or command text depends on the choice.

From:

> Nothing was run when these tables were written. Change `v2-session-and-test-environment` (roadmap item C3a) built `session-label`, `read` and `find` for the Paseo adapter, with the storage in the Pi session, and proved the lines it uses; each of those lines says so in its Status.

To:

> Nothing was run when these tables were written. Change `v2-session-and-test-environment` (roadmap item C3a) built `session-label`, `read` and `find` for the Paseo adapter, with the storage in the Pi session. Change `session-interface-paseo-adapter` (item Sa) built the other operations, the overview and the layout. Each proved the lines it uses, and each of those lines says so in its Status.

From:

> Nothing was run against a session for these tables, and no workspace was made. The adapter is built in part (roadmap items C3a and S): the runtime builds it from today's helper, and proves every line that is not marked proven.

To:

> When these tables were written, nothing was run against a session and no workspace was made. The adapter was built from today's helper by roadmap items C3a and Sa, which proved the lines they use; a line that neither used is still marked as it was.

**The rule for a Status cell.** For each line of the Pi and Paseo tables
and of the layout that the built code relies on, the executor adds one
of these at the end of the cell, with the section of `evidence.md` that
holds the observation:

> Proven by Sa (change `session-interface-paseo-adapter`, `evidence.md`, <section>).

> Corrected by Sa: <what the harness does instead> (`evidence.md`, <section>).

> Gap, found by Sa: <what failed>; <the fallback in use> (`evidence.md`, <section>).

With a correction, the cell under "What Pi provides" or "What Paseo
provides" is corrected to match.

A line the code does not use is left as it is. The words "**Gap.**" at
the start of L4's Status, and the paragraph "**The two gaps, and the
fallback.**", are reworded only to say which of the two layouts of
design D6 holds, in one sentence each.

**One new line in each table,** after the last `return` line.

In the Pi table:

> | `return`, the notice | Deliver a packet when the receiving session's turn ends, and know from inside a session that its turn ended | The kit extension handles `agent_settled`, which Pi fires when it will not continue by itself. It sends the packets left for the session with `pi.sendUserMessage`, and Pi starts that turn after the settled handlers finish. `before_agent_start` gives the prompt that started the run | `extensions.md` › "agent_start / agent_end / agent_before_settle / agent_settled", "pi.sendUserMessage(content, options?)" | <Status by the rule above> |

In the Claude Code table:

> | `return`, the notice | Deliver a packet when the receiving session's turn ends, and know from inside a session that its turn ended | Not checked: `claude --help` shows no event at the end of a turn, and Claude Code's documentation of hooks was not read for this table. The adapter would need such an event | Not built; not checked. Without such an event, `return` to a session in a turn gives `left-in-records`, and no notice is sent |

In the Paseo table:

> | `return`, the notice | Deliver a packet when the receiving session's turn ends | Nothing of its own: the provider's session does it, as the provider's table says. Paseo shows the turn that the delivery starts as it shows any other | <Status by the rule above> |

**The `return` line of the Paseo table.** Its Status ends "so that one
check changes". The executor adds, by the rule above, that the planner
is now found from the target's commits and its stored label.

**L5, only if the fallback of design D6 is taken.** In L5's cell under
"What Paseo provides", from:

> In the fallback below, the worktree has a workspace, made as today: `paseo workspace create --isolation worktree`, with `--mode branch-off` or `checkout-branch`, titled with the branch. Its id, title, path, branch and checkpoint are verified before a session is placed in it

To:

> In the fallback below, the worktree has a workspace. `worktree` has already made the worktree with Git, so the adapter makes a local workspace on its folder: `paseo workspace create --isolation local --path <worktree> --project <id> --title "<target> · worktree"`. Its id, title and path are verified before a session is placed in it

If L4 holds, L5 is not changed.

## 8. TE

- **Section 2** gains, after the paragraph that names the project in
  use:

  > Two more checkouts were built from the same commit by change `session-interface-paseo-adapter`. `~/Dev/remote-exec-sessions` is a test environment for the session interface, with a fixture of one idea and one change. `~/Dev/remote-exec-baseline` is a plain clone with v1 left in place, used once to run today's helper beside the new interface; it is not a test environment and `check` does not apply to it.

- **Section 3** gains one sentence after "It also writes its marker":

  > A fixture may then give the checkout a bare remote of its own on the same host, so that a command that needs a default branch can prove one; `check` accepts only the remote the fixture recorded.

  The sentence of section 3 that says the build "writes a new repository
  with no remote" stays, because it is true of the build.
- **Section 4** gains, after the example of the owner's approval, one
  sentence that gives this change's approval in the same form: the
  commands, the scope and the budget of `design.md`, "Effect envelope".
- **Section 5:** the sentence on `reset` is corrected if the executor
  changes what `reset` removes.
- **Section 6** gains one row for each environment fault the runs meet,
  in the table's form.

## 9. `K/README.md`

"What is here" gains rows for `bin/model-roles.mjs`,
`bin/check-interface.mjs` and `config/`, and the rows of
`bin/session.mjs` and `pi/session-store.js` are reworded:

> | `bin/session.mjs` | Starts, reaches, reads, finds and closes sessions (command `session`). |
> | `bin/model-roles.mjs` | Resolves the model and reasoning pair of a profile, the launch setting and the adapter setting (helper `model-roles`). |
> | `bin/check-interface.mjs` | Checks the session interface without a model or a Paseo daemon. |
> | `config/` | The kit's default model roles and the thresholds of the host memory check. |
> | `pi/session-store.js` | The kit's Pi extension. It stores a session's state in the Pi session, delivers a packet left for the session when its turn ends, and reports a turn that ended without a return. |

The section "The session and the test environment" gains one paragraph
of at most ten lines: the operations, where the settings are, and that
the failure catalogue of the change says what the interface was built
against. It links to F and HA and repeats neither.

## 10. F, `session`: `return`, the action of a fresh planner (after Change Review round 1, RF6)

The owner approved this clause on 2026-11-19. In F's `return`, the
`started-fresh` and `left-in-records` lines become:

> - `started-fresh`: no planner session was open, so it started a fresh one with the packet, as `start` does, with the planner's role. The caller names the action that the fresh session enters, with `--action`.
> - `left-in-records`, with the reason: the packet cannot be delivered into an open session, more than one session claims the target, no planner session is open and the call names no action for a fresh one, or the harness cannot hold a packet for the end of a turn. Nothing was sent, and the result waits in the records.

## 11. F, `session-label`: the order of a session's name (the owner's feedback at Change Review)

In "The session's name", the first line of the block becomes:

> ```
> <profile> · <action> · <target>
> ```

and the paragraph that follows the block becomes:

> `<target>` is the target as the label has it, with its kind: `idea <slug>` or `change <name>`. The name starts with the profile and the action, because a harness's list cuts a long name short, and the sessions of one target differ only in these two. The target comes last, so that a name still says by itself what the session is for, as `planner · idea.research · idea export-formats` and `planner · review.planning · change add-export` do. The name is written again at every label write: it is set when an idea's first action starts, it changes with each action, and it follows the session when its idea becomes a change.

A session with no profile has `<action> · <target>`. Nothing else of
the command's text changes.
