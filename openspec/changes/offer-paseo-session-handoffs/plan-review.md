# Plan Review record — offer-paseo-session-handoffs

## Round 1 — baseline `a70c0724`

- **Entry:** automatic, from Change Initiate. Coverage: new. Rigor: Focused, isolated Stage 1.
- **Reviewer selection:** the owner chose Opus 5.5 at medium reasoning (current Direction). Pi's `osgk_isolated_review` refused it with `required-model-unavailable`, so nothing was dispatched and no other model was substituted.
- **Route:** the owner directed an external reviewer. The branch was pushed once, with no force, and `origin` was verified to equal `a70c0724`. The External Governed Work Packet came back by manual return (pasted by the owner); no Issue was created.
- **Local checks of the packet:**
  - the plan was still at `a70c0724`;
  - the four F1 sentences exist in the accepted `plan-review`, `change-review`, `change-execution` and `governed-work` specs;
  - the local Paseo was 0.8.0, and its `run` command requires a prompt and has `--background`, `--mode` and `--new-workspace`.

### Stage 2 dispositions (approved by the owner: "approve")

| Item | Disposition | Where applied |
| --- | --- | --- |
| F1: four accepted rules still forbid the launch | Accepted | MODIFIED deltas in `plan-review`, `change-review`, `change-execution`, and `governed-work` › *Governed mutation uses generic Git placement*; the direct-entry fresh-session instruction is kept |
| F2: fresh context instead of isolation (owner D1) | Accepted | `governed-review` delta; design; task 4.1 and 4.3 |
| F3: wider post-check | Accepted | `governed-review` delta; design; task 4.2 |
| F4: approved handoff is owner-authorized | Accepted | `governed-work` ADDED requirement; proposal; design header |
| F5: Paseo CLI sequence | Accepted, re-verified against the upgraded Paseo | design *Paseo start sequence*; tasks 1.1, 3.1, 3.2 |
| F6: helper, not an action | Accepted | proposal, design, specs, task 2.2 |
| F7: one project per repository, one workspace per change | Accepted (D2 include; D3 Paseo creates a missing project once) | new `governed-work` requirement; design; tasks 1.2, 1.3 |
| Minor items | Accepted | tasks 3.3, 3.4; `governed-work` ADDED requirement |
| D4: roadmap drift | The owner accepted it again | proposal *Roadmap relationship* |
| Added owner scope: upgrade Paseo to latest | Accepted ("upgrade paseo as part of this change") | proposal; design; task 1.1; anticipated permissions |

**Minimum-sufficiency after correction:**
- The outcome grows only by the owner's explicit placement rule and the Paseo upgrade.
- The plan loses the `./osgk` action.
- The added complexity (the resolver, the wider post-check, the holding-prompt start) each answers a named finding.

**Correction route:** Change Update, then a return to Plan Review Preflight. The next round's coverage is bounded to the corrected surfaces.
