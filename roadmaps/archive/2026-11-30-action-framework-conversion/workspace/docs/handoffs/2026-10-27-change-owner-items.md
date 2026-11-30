# Handoff: change workflow, owner items and cleanup (2026-10-27)

Start a new session with the working directory `~/Dev/osgk-design` and paste
the prompt below. It picks up after the converter sitting that applied change
remediation B, the owner's follow-up decisions, the label rename and the
provenance cleanup.

---

You are continuing work in `~/Dev/osgk-design`, a non-normative design
workspace that is its own git repository (not under OSGK governance; one
commit per sitting, checker at zero). The kit at
`<kit>` (`main@fdc4dc43`) is read-only.
Read `STATUS.md` (plan of record, decision log at the end) and
`docs/mapping-brief.md` before changing anything. The owner wants plain,
practical explanations with a recommendation, and asks before anything is
published or a service is started.

## Where things stand

Last work commit `d4e97f1` (only the handoff file follows it). Today's commits, oldest first:

- `a9b2ed6`, `d7c5ab4`: Change remediation B (AU4, AU6–AU10) and the owner's answers: AU4 sentences placed in `drafts/frame.md` and `drafts/planning.md`; R121, R133 → `superseded:M4`; Q3 (drafts folder) yes, tested on OpenSpec 1.14.1 and 1.8.0.
- `9787ff4`: Eleven cut-off step labels renamed (e.g. `does-the-written-plan` → `write-plan`, `does-the-approved-meaning` → `meaning-still-holds`, `how-far-back-does` → `correction-reach`); full map in the `STATUS.md` decision log. History files keep old labels. Check flags labels ending on a joining word.
- `cf1a944`: Owner items: a missing entry behind a Context contingency reads `same` (schema §6a); re-entry wording ("whole procedure runs") in schema §6/§6b, M14, review-design D9; AU11 closed; planning rows 68l, 831 → design entry (G77); origin template declares `change`, `idea`, `item`, `summary`; checker resolves actions from any drafts file (frame strict 18 → 1) and warns about other ledgers' rows for actions a workflow drafts that its distillation does not cite (AU12).
- `d4e97f1`: Provenance out of agent-read text: dates, "(owner, …)", "Draft by the agent", "replaces/earlier" history removed from Purpose, steps, routes, records and catalogue text in `framework.md` and the drafts (Notes and Kit source keep it); `framework.md`'s dated top paragraphs moved verbatim to `docs/framework-history.md`; check flags dates and owner tags. Fixed on the way: the frame's blocked-route "resumption starts at the blocked step".

Checker (`node bin/check-mapping.mjs <workflow> [--strict]`):

- change: 0 problems; `--strict` 23 (R225–R248, `change.execute/step:*`, held for the execute workflow on purpose).
- planning: 0 problems, 26 warnings (AU12, see below); `--strict` 0.
- frame: 0 problems; `--strict` 1 (R475b, held for execute).
- `change-initiate` and `research` fail as before (older stages; not to fix).
- `framework.md` parses with 0 problems.

Web interface: user service `osgk-framework` (running) serves
`bin/framework-server.mjs` on `<host>:8765`, public at
`<public-url>/drafts` behind the gateway sign-in
(`<infra-repo>`). Restart it after editing: `systemctl --user restart
osgk-framework`. One expected warning on the drafts page (the drafts entry's
template is "the target document's own form").

## Open, in priority order

1. **Propagation audit (owner leaning yes, not yet launched).** An independent
   reviewer (Claude Fable 5.1, high, fresh session; findings only, audit
   format, owner decides fixes) checks that every decision in the `STATUS.md`
   log from 2026-10-24 on reached every place it applies: `framework.md`,
   drafts, templates, schema, brief. Also rows held for another workflow and
   never taken up, and leftovers of retired terms. Not yet written: the
   launch prompt (proposed `conversion/review/launch-prompt-propagation-audit.md`)
   and its starting material. Starting material to prepare:
   - AU12 warnings for every workflow (`node bin/check-mapping.mjs <w>`);
   - retired-term hits in current files: "start at the step"/"re-enters at
     the" (framework 3), `review.delivery.dispose` (planning 1),
     `review.meaning` (framework 1), `review.plan` (templates 1),
     park/resume (~25, many legitimate "there is no park"), "Documentation
     Plan" (framework 2, planning 2), "meaning entry" (framework 1),
     `governance.routing`/`feedback.routing` and "routing layer" (check each).
   Ask the owner to confirm before writing the prompt.
2. **26 rows never absorbed into `drafts/planning.md`.** Frame distillation
   Part A G1 (24 rows for `change.propose`: purpose, `what-solution`,
   `target-name`, `write-meaning/blocked`, the meaning-written route, context)
   and change rows R69d, R69g. Needs a short planning sitting (distiller).
3. **Known stale sentence:** `framework.md` `review.dispose ›
   correction-reach` says a substance correction "re-enters at the developing
   step". Fix when review.dispose is drafted (or in the audit's remediation).
4. **Owner review of the change drafts** (`drafts/change.md` and the edits to
   planning and frame drafts; reading order was given to the owner: action
   `change.write`, preamble `open-items`, the `change` artifact item, the
   `change.write` command, rules `verification.by-risk` and the six with added
   sentences, then the cross-workflow edits listed in
   `drafts/change.mapping.md`). Owner judgments pending there: whether the
   long tasks entry should be split; `verification.by-risk` `Applies: pasted`.
   After review, `framework.md`'s `change.write` takes the draft, including
   the `plan-documentation` step and a `drafts` entry on the `change` artifact.
5. **Follow-up:** when the kit's archive-rehearsal helper is built for the new
   design, check it ignores `drafts/`.

## Practical notes

- Before and after any edit, snapshot every checker output and compare
  (`for w in change planning frame research change-initiate; do for s in ""
  --strict; ...`); the last sittings did this with a script in `/tmp`, not
  kept.
- To run a scratch copy of the web server, start it on `127.0.0.1:8799` and
  stop it by PID. Do not use `pkill -f` with a pattern that also matches your
  own shell command line: it kills the shell.
- `slug()` in `bin/lib/framework.mjs` still keeps four words; it makes route
  ids, so do not change it. Step labels are checked instead.
- Agent-read text must stay free of dates and attributions; put provenance in
  Notes, Kit source, the ledgers or the decision log (the check enforces it).
- History files (audits, progress logs, launch prompts, the decision log,
  brief §13) are never rewritten; record corrections as new entries.
