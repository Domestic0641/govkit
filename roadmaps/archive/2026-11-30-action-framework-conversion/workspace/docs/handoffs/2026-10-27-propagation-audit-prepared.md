# Handoff: propagation audit prepared (2026-10-27)

Start a new session with the working directory `~/Dev/osgk-design` and paste
the prompt below. It picks up after the sitting that prepared the propagation
audit's launch prompt and starting material.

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

Last work commit before this sitting: `d4e97f1` (provenance out of agent-read
text). This sitting added `conversion/propagation/` (the audit's launch prompt
and starting material) and a note in `STATUS.md` "Next step"; no checked file
changed. Checker unchanged: change 0 (strict 23, held for execute), planning 0
with 26 AU12 warnings (strict 0), frame 0 (strict 1, R475b), `framework.md`
0 problems. `change-initiate` and `research` fail as before (older stages).

Web interface: user service `osgk-framework` serves `bin/framework-server.mjs`
on `<host>:8765`, public at `<public-url>/drafts`
behind the gateway sign-in. Restart after editing: `systemctl --user restart
osgk-framework`.

## Open, in priority order

1. **Propagation audit: launch when the owner confirms.** Prompt
   `conversion/propagation/launch-prompt-audit.md` (Claude Fable 5.1, high,
   fresh session, findings only, writes `conversion/propagation/audit.md`).
   Starting material `conversion/propagation/starting-material.md`. The owner
   has two choices to make first: the secondary document set (recommended
   yes) and whether the 26 AU12 rows go in before the audit (recommended
   no). If the owner wants the folder elsewhere (the earlier proposal was
   `conversion/review/`), move both files and fix the paths inside them.
   Leads the preparation found, for the owner's interest, all in the starting
   material §3: brief §5 says "The 17 actions" and names `review.plan`;
   `framework.md` `review.dispose` Notes (line 804) and `correction-reach`
   (749) keep the retired start-step reading; `review.delivery.dispose`
   survives in `drafts/planning.md` 551 and brief M5; `framework.md` 360
   (imported spreadsheet text, "PARK the idea") and 1170 ("which resumes");
   `docs/infrastructure-requirements.md` still names `research.worker` and
   `review.meaning.dispose`; `framework.md`'s rules have no Intent field.
2. **26 rows never absorbed into `drafts/planning.md`** (frame G1's 24 rows
   for `change.propose`; change R69d, R69g). A short planning sitting
   (distiller), after the audit unless the owner says otherwise.
3. **Known stale sentence:** `framework.md` `review.dispose › correction-reach`
   ("re-enters at the developing step"). Fix with review.dispose or in the
   audit's remediation.
4. **Owner review of the change drafts** (`drafts/change.md` and the edits to
   the planning and frame drafts; reading order in the previous handoff,
   `docs/handoffs/2026-10-27-change-owner-items.md`). Pending judgments: the
   long tasks entry split; `verification.by-risk` `Applies: pasted`. After
   review, `framework.md`'s `change.write` takes the draft.
5. **Follow-up:** the kit's archive-rehearsal helper, when built for the new
   design, must ignore `drafts/`.

## Practical notes

- Before and after any edit, snapshot every checker output and compare
  (`for w in change planning frame research change-initiate; do for s in ""
  --strict; do node bin/check-mapping.mjs $w $s > /tmp/snap-$w$s.txt 2>&1;
  done; done`). `framework.md` alone:
  `node -e "import('./bin/lib/framework.mjs').then(m=>console.log(m.check(m.parse(require('fs').readFileSync('framework.md','utf8'))).length))"`.
- To run a scratch copy of the web server, start it on `127.0.0.1:8799` and
  stop it by PID. Never `pkill -f` with a pattern that matches your own shell.
- `slug()` in `bin/lib/framework.mjs` keeps four words and makes route ids;
  do not change it.
- Agent-read text stays free of dates and attributions (the check enforces
  it); provenance goes in Notes, Kit source, the ledgers or the decision log.
- History files (audits, progress logs, launch prompts, the decision log,
  brief §13, `docs/framework-history.md`) are never rewritten.
