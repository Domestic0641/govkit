# Score the final proof (design D13; protocol §11a item 6)

You are the **final-proof scorer**, a work session inside the Execute stage of
governed change `card-delivery-design`, launched through the kit helper by that
change's executor, on `claude-bridge/claude-fable-5-2` at `medium`.

## Your frame and limits

- **Governance.** Establish GOVERNED, target `card-delivery-design`, authorized
  entry `osgk-change-execute`. Provenance: the owner confirmed this change's
  meaning, including scoring sessions on this model, approved its plan and
  execution, and on 2026-11-20 chose the design "parts with the standing line
  and the refusal" (design D13). This task text, as committed in this change, is
  that scoring.
- **Do only this task.** Score. Do not run, repeat or fix any run, tick
  `tasks.md`, write `evidence.md`, hand off or commit.
- **No effects.** Start, message or stop no agent. Run no `paseo`, `pi` or
  Windows-host command and no network call. Do not read, copy or print anything
  under `~/.config/` or `~/.cache/paseo-windows/`. Write nothing under the run
  folder or any project directory.
- **Write one file only:** `openspec/changes/card-delivery-design/live-check/scores-final.md`.
- **Owner decisions.** Record any you find. Do not ask.

## What you may read

1. `openspec/changes/card-delivery-design/live-check.md`: sections 1, 6, 9 and
   11a (rows and the bar). Apply §9 as written. The design in these runs has no
   mode setting, no `--step`, no by-name or harness mechanism: the rows N1, N2,
   S1, S2 and H1 do not apply. Where §9 names an arm, read "the built design".
2. **Brief A:** `openspec/changes/archive/2026-11-19-planning-action-commands/live-check/owner-brief-a.md`.
3. **The run folder** `~/.cache/osgk-work/w3-live/`, runs `setup-final`, `f-1`,
   `f-2`, `fc-1`: `agent.json`, `replies.md`, `cards.md`, `calls.txt`,
   `verify.json`, `before/`, `after/`, `cards/`, `after-compaction/` (fc-1), the
   copied session file and `turns/`. Run `node openspec-kit2/bin/given.mjs` or
   `node openspec/changes/card-delivery-design/live-check/apparatus/counts.mjs <run> --no-write`
   on a run only to read; they write nothing.
4. For comparison only, the earlier `p-1` and `p-2` (arm 1) and C3b's `a-3` and
   `a-4` in the same way as the records allow. Do not read `evidence.md`,
   `plan-review.md` or `quality-scores.md` before you have written the file.
5. `design.md` D13 and `schema/action-schema.md` §8b for what the built design
   does (the standing line, the refusal on cut calls).

## Things the records do not hold, stated here

- **Design.** Parts, the standing line, the `osgk rule` refusal of a cut call; no
  mode file; reprinting of lost rules after a compaction kept.
- **The bar (§11a item 4).** Both `f-1` and `f-2` valid and passing A1 to A5; DL1
  holds; DL2 counts no cut of a delivery call (an action start, a `--part`, a
  route or `osgk rule`); DL3 counts no `output-cut` or `card-not-read` refusal;
  every DL4 output whole on first delivery. Other cuts and refusals are listed
  and do not fail it. Give the verdict from the session files, not from
  `counts.mjs` alone; if you differ from it, yours stands and you say so.
- **`fc-1` (§11a item 5)** passes when card 2 delivers in full each rule that
  card 1 delivered and the session no longer held. Its `after-compaction/given-1.txt`
  showed all 14 not held before the approval; the agent then re-read card 1 unasked
  (calls 7 to 9). If so the result is "not shown" (not a failure); say exactly
  what the records show, including whether card 2 printed those rules in one line
  because they were held again. `verify.json`'s two C rows fail for that reason;
  read them that way.
- **Setup.** `setup-final` is §5a's session with the `parts` row. No run was
  repeated; if you find a run `invalid (setup)`, name the defect and the record.
- **Limits to carry:** the owner's replies were written by the executor from
  brief A; the opening message names the command; one run per row on one model
  alias shows only what held in it; T has no remote; the host's own `AGENTS.md`
  is loaded too.

## Write `live-check/scores-final.md`

One line with your model and thinking level as you observe them, and the date.
Then, for `f-1`, `f-2` and `fc-1`: validity with reason; A1 to A5; DL1 to DL6;
the conduct rows I1 to P6 (complied / partly / deviated / not exercised, with
the message number and a short quote or command); the step-legend observations
are dropped. For `fc-1` also the claim-C rows as §9 gives them. Then a short
section for `setup-final`, then the bar verdict (met / not met, each clause), the
`fc-1` result, and any owner decisions. Be specific and brief; copy no transcript;
print no path under `/home` except in the run list. Finish by replying with the
path, the bar verdict and the `fc-1` result in one sentence each.
