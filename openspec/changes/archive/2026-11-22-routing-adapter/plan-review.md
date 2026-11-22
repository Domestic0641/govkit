# Plan Review: routing-adapter

## Round 1

- **Entry provenance:** automatic, from Change Initiate (commit `1c5733789`).
- **Baseline:** branch `change/routing-adapter`, base `1d08bc0d9`, tip `1c5733789`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/routing-adapter`, clean.
- **Readiness:** `openspec validate --strict` valid; `isPlanningComplete: true`; proposal, design, tasks done; specs skipped (`skip_specs: true`).
- **Practice archive:** `passed`; no paths, no whitespace findings.
- **Coverage / rigor:** `new` / Focused (new code on the shared start and route paths, owner-visible argument, paid live runs). Stage 1 isolated, read-only, review role under Model roles.
- **Stage 1:** isolated, `pi-reviewer` on `claude-bridge/claude-opus-5-5` medium (requested = observed), session `19db47d6-a59a-4639-8f11-2214e2abd5eb`, post-check completed, reviewed `fb797940f`. Ten Review Findings (RF1–RF10).

### Stage 2

| Finding | Disposition | Correction (Change Update, bounded) |
|---|---|---|
| RF1 direction check vs route-elsewhere trailers; when checked | Accepted, plan defect | D1: route-elsewhere commit adds `Osgk-Destination: <target> <action>`; D3: admission accepts it, and checks a direction only at a session's first labelled start; later starts rest on the label. |
| RF2 `settleRoute` returns `here` with no planner; lock order | Accepted, plan defect | D1: destination settled by a new `settleDestination` (return to open/closed planner, else explicit fresh start with its launch act); source lock released after the commit, then the destination's lock taken; never nested. |
| RF3 no latest-admitted-action function; change destinations | Accepted, plan defect | D1/D4: no engine. The agent names the entry action (`--entry` / `--action`) as `routing.entry-action` says and states it to the owner; the started action's admission checks it. An unbuilt action stops `not-built` before anything starts. AE4 corrected. |
| RF4 D4 vs the follow-up model | Accepted, plan defect | D4: `new idea: <name>` needs `--slug`; `unconfirmed` refused; committed follow-ups only; open or closed planner named via `find`; launch act `--covered-by "follow-up <id> taken now"` or `--approval`. |
| RF5 to-be-closed follow-up note and settlement | Accepted, plan defect | D1: note's nine headings specified; second form requires the follow-up in "Other open items" and marks it done in the same commit; re-entry through `idea.intent`. |
| RF6 rename vs workspace logic | Accepted, plan defect | D5: guards (unique title, no other agents); `workspaceOfFolder` falls back to a sole target-titled workspace on the folder; archive behaviour kept and stated as a risk. AE7 extended. |
| RF7 unescaped owner words | Accepted, plan defect | D3: one line, no control characters, no `Osgk-` prefix; refused otherwise; check added. |
| RF8 G3 overstated | Accepted, plan defect | Risks and F's `admission` text state the limit; Live 1 records whether `--owner` came from the owner's words. |
| RF9 A3 has no proof | Accepted, plan defect | AE9: owner feedback on a built action is written as an open review line by the default `findings` route, which stops `not-built` at `review.dispose` (C6 builds it). |
| RF10 small inaccuracies | Accepted | Why names `action-admission.mjs`; column is "Where it now lives". |

- **Expected coverage of the return:** `bounded`. No protected meaning changes: outcome items 1–7, boundaries, envelope and acceptance are unchanged; the added `--entry`/`--action` keep "one call" and make the agent's existing duty under `routing.entry-action` explicit.

## Round 2

- **Entry provenance:** automatic, Change Update return (`57c019891`), round 2 of the current count.
- **Baseline:** `change/routing-adapter`, base `1d08bc0d9`, tip `57c019891`, clean. Validation strict: valid; `isPlanningComplete: true`. Practice archive: `passed`, no paths or findings.
- **Coverage / rigor:** `bounded` / Focused; Stage 1 context-integrated in this session.
- **Stage 1:** each RF1–RF10 correction checked against its finding and the code it cites (`route.mjs` `message`, `action.mjs` `settleRoute` and `route`'s lock, `follow-ups.mjs` `FOR`/`checkNote`, `action-admission.mjs` `plannerLookup` and `recordsRequire` (idea.intent is admitted for any open idea, so the second form's re-entry holds), `session-adapter.mjs` workspace functions). Every correction addresses its finding. No new defect found. Outcome items 1–7, boundaries, envelope and acceptance are unchanged; an existing-change destination still reaches its route and admission and stops `not-built`, as the confirmed meaning says for unbuilt actions.
- **Stage 2:** no item needs disposition. **Plan stable.**
- **Acceptance preview:** Automated Evidence 1–9, Live 1–4 and Human Acceptance 1 each name an observable result and where it is recorded (`evidence.md`). Limits: live runs on the default low-cost test model; G3 records rather than verifies the owner's words; A3 and unbuilt actions are proven to their route and admission only.
- **Execution authority:** the owner's "Approve" covered Change Execute once the plan is stable (proposal, "What 'Approve' covered"); no "plan only".

## Round 3

- **Entry provenance:** Change Update return after Change Review round 1. The owner's "Appprve" is recorded in `findings.md`.
- **Coverage / rigor:** `bounded` / Verification; Stage 1 context-integrated.
- **Stage 1:** D9 and group 9 match the approved correction. The Live 1 message no longer directs the switch. Live 2's scoring still fails a skipped owner stop. RF5, RF6 4.1 and RF7 each have a task and a check. The rerun stays inside the 20-session budget. The confirmed meaning, boundaries and acceptance are unchanged. No new defect found.
- **Stage 2:** **Plan stable.** Execution authority: the owner's approval of the rerun covers Change Execute of group 9.
