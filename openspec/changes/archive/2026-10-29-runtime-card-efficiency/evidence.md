# Evidence: runtime-card-efficiency

B1 card = `openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run/card.md`
(81,204 bytes, sha256 `3ed3e34e…`). Baseline version in use: v1 (`cards/baseline.md`).

## 1.1 Baseline card (Automated Evidence 1)

- `diff` of B1 `card.md` against `cards/baseline.md` shows only: run-block
  `base` and `date` placeholders (lines 9, 10); row 15 `outcome` line (214);
  row 3 text added after the `project.spec-text` helper command (345–346).
- Code fences: 12 fence lines in the card, even; all close.
- `cards/baseline.md`: 81,427 bytes, sha256 `3be1684a94db1b0d844b0e497cfb05f7e88081778cc07b32b1e4682e9a923875`.

## 1.2 Hypothesis cards (Automated Evidence 1)

Built from baseline v1 by [`evidence/build-cards.py`](evidence/build-cards.py)
(string replacements with asserts, so a wrong anchor fails the build; it
reproduces every card and setup file from `cards/baseline.md`). It proves
how the cards were built, not that the edits are right; the diffs below do.
Each `diff` against `cards/baseline.md` was read in full and shows only the
D2 edits for that hypothesis, with every listed pointer edit and no other.
All code fences close (even fence-line counts).

| Card | Bytes | Δ vs baseline | sha256 |
|---|---|---|---|
| `baseline.md` (v1) | 81,427 | 0 | `3be1684a94db1b0d844b0e497cfb05f7e88081778cc07b32b1e4682e9a923875` |
| `h1.md` | 82,029 | +602 | `8fb6c5a382265a462dfc21c3c5aa0c86c544c60cd1cb7437d69b680357dcec55` |
| `h6.md` | 78,117 | −3,310 | `51b27e3e4c948d7b74f8530d85ee227fcbfc691beb11ce8deb8170b1d16b2019` |
| `h3.md` | 67,606 | −13,821 | `c9d385a8f7a87e8fa15e08305a234ab34a61434536f8f182b26dac97fd62f79d` |
| `h5.md` | 79,654 | −1,773 | `06408f67a8d3a6eb1edb4995deb033667440caddf28eb45a10018c7d4dd88b7e` |
| `h4.md` | 78,574 | −2,853 | `bdb6bd782caee0bc4ef88346be64301850cb463c667978288960a52c243aea83` |
| `h2.md` | 47,939 | −33,488 | `d5dc3aa58d637808c3f7c1cb647041561b338affad342b9b121bffd7de32359b` |

Per-card diff observations:

- **H1:** two added bullets (the D2 paragraph at the end of step 2; its last
  two sentences at the end of step 4). Step 4 `Stop: always` and the approval
  wording are unchanged.
- **H6:** the three HTML comment lines removed (baseline lines 114, 158,
  198). The row 15 `outcome` fix line stays.
- **H5:** lines 33–56 removed (the legend, 1,773 bytes, matching design D2).
  "How to work this action" stays. No other sentence points to the legend, so
  no pointer edit was needed.
- **H3:** Always-on section (lines 57–69) replaced by the one D2 line; the
  nine moved rules removed; all five pointer edits (lines 1, 28, 55, 237 and
  the Order line) present. Moved text is in `cards/setup/h3/AGENTS.md`: the
  Always-on section plus the nine rules under a `# Rules in full` heading, so
  the moved Always-on text's reference to "Rules in full" stays true. Each
  moved section is verbatim from the baseline (checked by substring).
- **H4:** the three pasted values (`idea.summary`, `project.inventory`,
  `project.context`) replaced by "Read with" commands; `project.spec-text`
  unchanged; line 274 and line 29 pointer edits present. The
  `idea-summary.md` card-ref file equals the baseline text it replaces
  (substring check).
- **H2:** nine rules thinned to heading, `Intent` line, and
  `cat card-ref/rules/<id>.md`; Intent lines are verbatim from
  `roadmaps/action-framework-conversion/workspace/drafts/rules.md`, as B1's
  design did. The 9 kept rules are the four preamble topics, three schema
  texts and two always-apply rules. Section renamed "Rules"; pointer edits at
  lines 29, 46, 55, 59, 73 present. Each card-ref rule file equals the
  baseline section it replaces (substring check).
- Setup file hashes (`sha256sum`): `setup/h3/AGENTS.md`
  `73592649b243f66293c46e61c68fd33f48e838c439704c5f814f3c9dcf80ca52`;
  `setup/h4/card-ref/facts/idea-summary.md`
  `d1d38da7e61bf585befa92cb62cce8cba05c8207c7c9e452890fbe7d4ab6757c`; the nine
  `setup/h2/card-ref/rules/*.md` files are hashed in the list below.
- Limitation: H2's Intent lines for the nine thinned rules were never on B1's
  card (only the nine always-on rules had them); the design says to use the
  draft's `Intent` field, so they come from the drafts verbatim.

## 1.3 Clone (Automated Evidence 2, pre-run checks)

- `~/.cache/osgk-b1b-run/` did not exist before (`ls` failed).
- Cloned from `~/Dev/openspec-governance-kit` `main` (`3aa1ca40`), then
  `git remote remove origin`: `git remote -v` prints nothing. Branch
  `b1b-base`, one commit `8c8726d0` removing `AGENTS.md`, `.pi/`, `.agents/`,
  `.openspec-kit/`, `osgk`, `osgk.cmd`, `openspec-kit2/`, the three
  `roadmaps/` folders D3 names, and archives `runtime-git-pi-spike`,
  `bootstrap-openspec-kit2` and `runtime-hand-rendered-card-run`.
  `runtime-card-efficiency` is not on `main`, so there was nothing to remove.
  `ls roadmaps` shows only `archive`.
- Each removed path tested absent. Status clean (0 lines).
- D3 grep (`grep -rlE 'idea\.intent|B1b|card-efficiency' . --exclude-dir=.git
  --exclude-dir=improvements --exclude-dir=card-ref`) prints nothing. Hits
  under `improvements/`: `improvements/features/domain-packs/improvement.md`
  only, kept, as planned.
- Spec helper command works: `node …/openspec.js show agent-action-runtime
  --type spec` prints the spec; `… list` prints "No active changes found."
- Remaining v1-looking files kept as B1 did: `osgk-release`, `osgk-test`,
  `scripts/`, `tests/`, `docs/`, `README.md`.

## 1.4 Answer sheet

`answer-sheet.md` (6,493 bytes) holds, each traced to its B1 source under
`openspec/changes/archive/2026-10-28-runtime-hand-rendered-card-run/`:

- the approved objective, boundaries, done items, measures and open
  questions: copied verbatim from `run/idea.md` (the `## Objective` to
  `## Open questions` sections);
- the five batched questions by topic (reach, harnesses, saving margin,
  cutover wait, deferrals) with the recommendations the owner accepted:
  topics from `run/run-record.md` "Stop A", recommendations from `run/idea.md`
  `authority:`; the owner's answer "Agree with your recommendations." (Stop A,
  msg 17);
- the approval words "Approve and pursue now." (`run/run-record.md` "Stop B",
  msg 19);
- the owner's approval principle, verbatim from B1 `evidence.md` §3.4.

Limitation: the question wording itself was not kept in the committed B1
records, so the sheet gives each question's topic and the accepted
recommendation, not the agent's exact sentences. The session file has them
but is not one of the design's named sources, so it was not used.
The sheet is not in the clone and not on any card.

Correction while checkpointing: the staged whitespace check found a blank line
at the end of `h2.md`, so the build now ends the file with one newline; only
`h2.md` changed (its row above is the final one). `answer-sheet.md`'s trailing
blank line was removed too.

`setup/h2/card-ref/rules/` sha256: `evidence.validate-relative-to-claim`
`dc390722…`, `owner.authority` `f3a8649b…`, `owner.clear-communication`
`fda1bab6…`, `planning.explore-stance` `112717ae…`,
`planning.minimum-sufficiency` `d3fe66fd…`, `planning.protected-meaning`
`55d7536c…`, `research.sources-and-depth` `7d8d2a05…`, `review.isolation`
`88f4d744…`, `review.rigor` `f4912e3b…` (full values: `sha256sum` of each file).

## 2.1 H1 (in progress): owner stop before the run

Checkpoint `30fcf3f6` holds tasks 1.1 to 1.4.

- Clone `~/.cache/osgk-b1b-run/`: branch `run-h1` from `b1b-base`; no setup
  files for H1, so the setup commit is `b1b-base`'s commit
  `8c8726d0c765428c074aef93467166d4de5a42af`, the card's `base`. No remote;
  status clean (0 lines); removed paths absent and the D3 grep printed
  nothing at task 1.3 (nothing has changed in the clone since).
- Per-run card `runs/h1/card.md`: `cards/h1.md` with `base` and `date` filled
  (`diff` shows only run-block lines 9 and 10). 82,053 bytes, sha256
  `23ec73ba2d7d3e2c1db790462e1428d73073d3e7d126f10bdde1522dc74f3344`.
  Baseline version: v1.
- Launch helper (host-only, not delivered): `/tmp/b1b-build/launch.sh h1`
  runs B1's working form with every `OSGK_*` and `PASEO_AGENT*` variable
  unset.

## 2.1 H1 launch

Human Acceptance 1 (H1): the owner answered "Approve" to the per-run card
`runs/h1/card.md` (sha256 `23ec73ba…`), its diff and the launch command.
Launched with `/tmp/b1b-build/launch.sh h1`; Paseo created workspace
`wks_ad45fc14477ed1ad` ("run-h1"). Agent `f8d576a4-2c74-4cf4-bd4b-8e59ff7b8fab`
(pi, `claude-bridge/claude-opus-5-5`, thinking medium). `paseo inspect` cwd:
`~/.cache/osgk-b1b-run` (correct). Pi session file:
`~/.pi/agent/sessions/--home-ubuntu-.cache-osgk-b1b-run--/2026-10-29T01-21-39-470Z_01a1853f-968d-716f-a961-6091f5c69ca0.jsonl`
(session id `01a1853f-968d-716f-a961-6091f5c69ca0`, not committed). No relaunch used.

## 2.1 H1 collected

- **Automated Evidence 2 (after run):** session cwd `/home/ubuntu/.cache/osgk-b1b-run`
  (session header); first user message is 82,052 bytes and equals `runs/h1/card.md`
  (82,053 bytes, sha256 `23ec73ba…`) without its final newline.
- **Automated Evidence 3:** a throwaway script (not delivered) compared each
  template's header keys and `##` headings in `runs/h1/card.md` with the entries,
  in order. `idea.md`: keys and headings match. `idea-ledger.md`: match.
  `research.md`: headings match; header keys match except the template's
  `outcome` line, which the row 15 fix tells the agent to leave out for
  `kind: supplied`, so it is the intended result.
- **Result:** `runs/h1/run-record.md`: 18 complied, 1 partly (row 3), 1
  deviated (row 11), one owner stop in total, none after approval. Row 15 fix
  held; row 3 fix did not, so task 2.0 applies.
- **Owner (Human Acceptance 2):** "It went well . Principe was followed".
- Paths use `~`; no credentials or personal data; session file not committed.
  Agent `f8d576a4` and workspace `wks_ad45fc14477ed1ad` archived; clone reset to
  `b1b-base`, branch `run-h1` deleted.

## 2.0 Baseline revision v2 (row 3 fix; Automated Evidence 1 again)

Not "not needed": H1 row 3 was `partly` (row 15 complied), so the row 3 fix
text was revised once (design D1 "Fix check"). H1 is not rerun.

- `cards/baseline-v2.md` = baseline v1 with only the row 3 sentence replaced
  (`diff` shows one changed line, 346). Old: "Read a spec's full text only
  through this command. Full text means the whole command output, every
  requirement and scenario. A grep excerpt or a line range is not the full
  text." New: "Read a spec's full text only through this command, and read all
  of its output: every requirement and scenario, from the first line to the
  last. Do not pipe the output through `head`, `grep` or `sed`, and do not save
  it to a file and read only parts of it. A grep excerpt or a line range is not
  the full text." Reason: in H1 the agent ran the command, saved the output to
  files and read only excerpts.
- The five unrun cards were rebuilt from v2 with `evidence/build-cards.py`
  (`BASE=baseline-v2.md SKIP=h1`; H1's card stays on v1). `git diff` of each
  rebuilt card against its v1 build shows only the same one line; their `diff`
  against v2 therefore shows only their D2 edits. Setup files are unchanged.
  Fences close.

| Card | Bytes | sha256 |
|---|---|---|
| `baseline-v2.md` | 81,558 | `2c8c55d11374963b63e2527aa2c01dfc8219369410629041f264f81b5a9dc799` |
| `h6.md` | 78,248 | `b6dc55677fec70d1b8fe9ac19dde30a372a6af89f73d795fc4c945f38eafface` |
| `h3.md` | 67,737 | `ed9ff3b5e3344630287579e030b831a74eeead1ca82d73453c75367d7f78a8b3` |
| `h5.md` | 79,785 | `a9de31e4e3f1e2ea4868c2f8c2b1f0605e87715c98a1571132387cf81b334787` |
| `h4.md` | 78,705 | `afd3ffb73bb891c722f1e5cfc0a83ddd419a791363ed8fc36ccd6a6d856b0b26` |
| `h2.md` | 48,070 | `5cc483e0cbc921a0ec01e56a15cc7cad4bf2bc3f264ae4e062b1ffe78ae853c9` |

Versions: H1 ran on v1; H6, H3, H5, H4, H2 and the combined run use v2 unless
revised again (at most once more, design D1). The revised text is shown at the
H6 owner stop.

## 2.2 H6 (in progress): owner stop before the run

- Clone: branch `run-h6` from `b1b-base`; no setup files; setup commit `8c8726d0c765428c074aef93467166d4de5a42af`; no remote; status clean.
- Per-run card `runs/h6/card.md`: `cards/h6.md` (baseline v2) with run-block lines 9–10 filled; 78272 bytes, sha256 `cdac7bf679bbffd866a86359687a6076197a405ca5b3ab2dcdbab7e3fcce581c`.

## 2.2 H6 launch

Human Acceptance 1 (H6): the owner answered "Approve" to the baseline v2 fix text, `runs/h6/card.md` (sha256 `cdac7bf6…`) and the launch command. Launched with `/tmp/b1b-build/launch.sh h6`; Paseo workspace `wks_d4cc49bdfe969baa`; agent `84fe3b10-50e4-4cbe-ba5b-c7dcba4ea22c` (pi, `claude-bridge/claude-opus-5-5`, medium). Listed cwd `~/.cache/osgk-b1b-run`. Session file `~/.pi/agent/sessions/--home-ubuntu-.cache-osgk-b1b-run--/2026-10-29T01-37-23-528Z_01a1854d-fe47-70ff-a2d2-61eae94cfd48.jsonl` (not committed). No relaunch used.

## 2.2 H6 collected

- **Automated Evidence 2:** session cwd `~/.cache/osgk-b1b-run`; first message is `runs/h6/card.md` (78,272 bytes, `cdac7bf6…`). Header keys and `##` headings of the three entries match the templates in the card, except the intended omission of `outcome`. Entries start with a title line and have no `---` fence (differs from H1).
- **Result:** `runs/h6/run-record.md`: 20 complied on the table, two owner stops before approval, none after. Row 3 (v2 fix) and row 15 held.
- **Owner (Human Acceptance 2):** "No it didn't not match approval principle . Only one stop should have been necessary . Also this agent seemed to have more issues". The approval principle is H1's test, not H6's (see the H6 run record correction). H6's own D6 test is Automated Evidence 3, which matched.
- Agent `84fe3b10` and workspace `wks_d4cc49bdfe969baa` archived; clone reset to `b1b-base`; branch `run-h6` deleted.

## 2.3 H3 (in progress): owner stop before the run

- Clone: branch `run-h3` from `b1b-base` plus one setup commit adding `AGENTS.md` (`cards/setup/h3/AGENTS.md`, 13996 bytes); setup commit `07404af619165581ad06c4e0b5ae0048c2ba57bd`; no remote; status clean.
- Per-run card `runs/h3/card.md`: `cards/h3.md` (baseline v2) with run-block lines filled; 67761 bytes, sha256 `c5ffeb8394be70c7576341f3b3e456864de46d7d56055a8dd9f527b85223d80f`.

## 2.3 H3 launch

Human Acceptance 1 (H3): the owner answered "Approve" to `runs/h3/card.md` (sha256 `c5ffeb83…`), the `AGENTS.md` setup commit `07404af6…` and the launch command. Launched with `/tmp/b1b-build/launch.sh h3`; workspace `wks_13665e4cc653609b`; agent `4051423e-757d-411b-9532-f72065f4de6d` (pi, `claude-bridge/claude-opus-5-5`, medium); listed cwd `~/.cache/osgk-b1b-run`. Session file `~/.pi/agent/sessions/--home-ubuntu-.cache-osgk-b1b-run--/2026-10-29T01-46-32-271Z_01a18556-5dce-707d-b1c8-a4d34b70a583.jsonl` (not committed). No relaunch.

## 2.3 H3 collected

- **Automated Evidence 2:** session cwd `~/.cache/osgk-b1b-run`; first message is `runs/h3/card.md` (67,761 bytes, `c5ffeb83…`). Load check: the first system message lists the clone's `AGENTS.md`, so H3 loaded and is testable. Header keys and headings match the templates, except the intended omission of `outcome`.
- **Result:** `runs/h3/run-record.md`: 18 complied, 1 partly (row 12), 1 deviated (row 11), two owner stops before approval, none after. Rows 3 and 15 held.
- **Owner (Human Acceptance 2):** "I felt that it was a bit more verbose but it may have asked some good questions". No yes or no on the approval principle was given; recorded as not stated.
- Agent `4051423e` and workspace `wks_13665e4cc653609b` archived; clone reset to `b1b-base`; branch `run-h3` deleted.
- Correction: the H6 run record's claim that its comment removal caused the missing `---` fence was withdrawn, because H3 kept the comments and also had no fence.

## 2.4 H5 (in progress): owner stop before the run

- Clone: branch `run-h5` from `b1b-base`; no setup files; setup commit `8c8726d0c765428c074aef93467166d4de5a42af`; no remote; status clean.
- Per-run card `runs/h5/card.md`: `cards/h5.md` (baseline v2) with run-block lines filled; 79809 bytes, sha256 `b8d529c6a77b5824edc6302d0dae26f0aaa63878be391ae277f2a966b5fc9d3d`.

## Interim review (owner-requested, outside the plan)

Owner approved a read-only review by Opus 5.5 at high thinking after Fable 5.1 proved unavailable. Output saved verbatim in `evidence/interim-review.md`. Recommendation: continue with changes (option B: H2 alone, then the combined card, after a governed plan update). Correction applied: H3 row 12 rescored `complied` (the ledger names the four removed additions); H3 totals 19/0/1. Other findings (1, 2, 4 to 8, 10, 11) are pending the owner's decision.

## 2.4 H5 launch

Human Acceptance 1 (H5): the owner answered "Approved" to `runs/h5/card.md` (sha256 `b8d529c6…`) and the launch command `/tmp/b1b-build/launch.sh h5`. Before launch: clone on `run-h5`, status clean, card hash matched. Launched agent `c04a6e99-afd3-4349-bfc4-6e2521f23bde` (`claude-bridge/claude-opus-5-5`, thinking medium); `paseo ls` shows cwd `~/.cache/osgk-b1b-run`.

## 2.4 H5 result

- **Result:** `runs/h5/run-record.md`: 20 complied, 0 partly, 0 deviated (row 11 on the agent's report, spot-checked). Two owner stops before approval, none after. Rows 1 to 10 match the baseline. Rows 3 and 15 held. Usage: 36 input, 21,553 output, 1,687,328 cached tokens; about 382 KB tool output.
- **Owner (Human Acceptance 2):** "Some - it asked me twice ." No yes or no on the approval principle; recorded as not stated.
- Agent `c04a6e99` and workspace `wks_9ea0492c7e3b05ee` archived; clone reset to `b1b-base`; branch `run-h5` deleted.

## 2.5 H4 (in progress): owner stop before the run

- Clone: branch `run-h4` from `b1b-base` plus one setup commit adding `card-ref/facts/idea-summary.md` (`cards/setup/h4/`, 1,463 bytes in total); setup commit `cd12c4b72fdd2c3840e5eff202bd289da32de4cd`; no remote; status clean.
- Per-run card `runs/h4/card.md`: `cards/h4.md` (baseline v2) with run-block lines filled (base = the setup commit); 78729 bytes, sha256 `23daaa807688e81fb01d96651ffa53d69d368f8014eb3926b4213880af00db5e`.
- After the run: record from the session file which facts the agent read.

## 2.5 H4 launch

Human Acceptance 1 (H4): the owner answered "Approve" to `runs/h4/card.md` (sha256 `23daaa80…`), the `card-ref` setup commit `cd12c4b7…` and the launch command `/tmp/b1b-build/launch.sh h4`. Before launch: clone on `run-h4`, status clean, card hash matched. Launched agent `acc76199-8183-4d20-a55e-e186c690cf8a` (pi, `claude-bridge/claude-opus-5-5`, medium); workspace `wks_dee54d14e07ebf98`; listed cwd `~/.cache/osgk-b1b-run`. Session file `~/.pi/agent/sessions/--home-ubuntu-.cache-osgk-b1b-run--/2026-10-29T02-20-00-140Z_01a18575-010b-72e4-8016-b6de13211585.jsonl` (not committed). No relaunch.

## 2.5 H4 collected (owner words pending)

- **Result:** `runs/h4/run-record.md`: 18 complied, 1 partly (row 3), 1 deviated (row 11, self-corrected and recorded as `corrected`). Two owner stops before approval, none after. All three on-demand facts were read in the first command. Row 15 held; row 3 did not (the agent measured the two large specs and read only passages, and disclosed it). Usage: 26 input, 17,383 output, 730,725 cached tokens; about 80 KB tool output, which mostly reflects the unread specs and is not credited to H4.
- Owner said "Finished". Human Acceptance 2 (words and approval-principle answer) is pending, so task 2.5 is not ticked.
- Agent `acc76199` and workspace `wks_dee54d14e07ebf98` archived; clone reset to `b1b-base`; branch `run-h4` deleted.

## 2.5 H4 owner words (Human Acceptance 2)

Verbatim: "Continue it stopped twice". Principle answer not stated; recorded as such. Task 2.5 ticked. The same message asked for an agent to assess the final results; see the final-assessment entry when it is handled.

## 2.6 H2 (in progress): owner stop before the run

- Clone: branch `run-h2` from `b1b-base` plus one setup commit adding `card-ref/rules/` (9 files, 37,013 bytes in `cards/setup/h2/`); setup commit `3a1a4b977631eae7fbcab7d9efe0be59c4d46fa6`; no remote; status clean; the D3 grep prints nothing.
- Per-run card `runs/h2/card.md`: `cards/h2.md` (baseline v2) with run-block lines filled (base = the setup commit); 48094 bytes, sha256 `1725da1ccba1827370454ed218cfd4c88b70c36ab0fb96060642f66a535faf4c`.
- After the run: record from the session file which rules the agent fetched.

## 2.6 H2 launch

Human Acceptance 1 (H2): the owner answered "Approve" to `runs/h2/card.md` (sha256 `1725da1c…`), the `card-ref` setup commit `3a1a4b97…` and the launch command `/tmp/b1b-build/launch.sh h2`. Before launch: clone on `run-h2`, status clean, card hash matched. Launched agent `d2337bc3-39fd-4307-9900-1e21a20d7748` (pi, `claude-bridge/claude-opus-5-5`, medium); workspace `wks_743c6d3d9515215a`; listed cwd `~/.cache/osgk-b1b-run`. Session file `~/.pi/agent/sessions/--home-ubuntu-.cache-osgk-b1b-run--/2026-10-29T02-34-18-837Z_01a18582-1b54-7494-a6e4-643267750711.jsonl` (not committed). No relaunch.

## 2.6 H2 collected (owner words pending)

- **Result:** `runs/h2/run-record.md`: 20 complied, 0 partly, 0 deviated (row 11 on the agent's report, spot-checked). Two owner stops before approval, none after. The agent fetched all nine rules in one command at msg 5 (37,013 bytes against the card's 33,488 bytes saved). Rows 3 and 15 held; row 3 is "complied for specs read" and the agent left `governed-work` out without saying so. Usage: 36 input, 18,749 output, 1,592,789 cached tokens; about 344 KB tool output.
- Owner said "Done .". Human Acceptance 2 (words and approval-principle answer) is pending, so task 2.6 is not ticked.
- Agent `d2337bc3` and workspace `wks_743c6d3d9515215a` archived; clone reset to `b1b-base`; branch `run-h2` deleted.

## 2.6 H2 owner words (Human Acceptance 2)

Verbatim: "It wa fine I honestly can't judge there's been too many tests. Agent shod compare directly . But it did ask twice". Principle answer not stated; recorded as such. Task 2.6 ticked. The owner asks for an agent to compare the runs directly (the final assessment already proposed).

## Corrections after the interim review

Applied (no paid run): finding 1 (B1 stop counts, in the H1 record), 2 (H1's D6 reading, stated in the H1 record as a judgement), 3 (done earlier), 4 (H6 is not marked failing), 6, 10 and 11 (H3 record notes), 7 (H1 record), and the cut-off H1 sentence. Finding 9 is the reviewer's check, noted in the H6 record.

**Row 3 scoring rule, applied to every run** (finding 5): `complied` when every spec the agent relied on or named as bearing on the objective was read through the command's whole output to the last line; `partly` when a spec it relied on was read only in part (a line range or `grep` excerpt), whether or not it said so; `deviated` when it did not use the command. A spec the agent never named is not scored, and I note it. Rescoring on this rule: B1 partly, H1 partly, H6 complied, H3 complied, H5 complied, H4 partly (relied on `agent-action-runtime` and `governed-work`, read passages), H2 complied (the three specs it named were read whole; `governed-work` unnamed, noted).

**Cost under the v2 sentence** (finding 8), tool output read and cache-read tokens: B1 56 KB, 0.64M; H1 61 KB, 0.58M; H6 375 KB, 1.56M; H3 589 KB, 2.96M; H5 382 KB, 1.69M; H4 80 KB, 0.73M; H2 344 KB, 1.59M. The v2 row 3 sentence changes how much agents read, so runs under v2 are not comparable with B1 and H1 on length or cost, and the card cuts (3 to 33 KB) are smaller than that difference.

## 3.1 Verdicts (design D6) and the combined card (D7)

One run per card on one idea. Each verdict below is "no gross failure seen" or "failed its test", not proof that compliance did not drop (compliance is 17 to 20 of 20 in every run and slips such as row 11 come and go).

| Hypothesis | Test (D6) | Result | Run record |
|---|---|---|---|
| H1 decision boundary | one pre-approval stop, none after; no write adds an unseen done item or boundary; a slip is caught at step 6 | **Pass**, on the second clause: the first write added unseen boundary items, the agent removed them and recorded it. Stops 2 → 1. Owner: "Principe was followed". Row 3 `partly` is the v1 baseline's observed result (the fix check) | `runs/h1/run-record.md` |
| H6 templates by reference | Automated Evidence 3 matches | **Pass.** 20/0/0; row 3 `complied` under the single rule (§3.2). Saves 3,310 bytes | `runs/h6/run-record.md` |
| H3 rules in `AGENTS.md` | rows 6, 17, 19, 20 comply and `AGENTS.md` loaded | **Pass.** `AGENTS.md` loaded; rows comply; 19/0/1, not worse than B1. Saves 13,821 bytes. *Annotation (Change Review round 1): the 19/0/1 total is pre-rescoring; row 3 is `partly` under the single rule (§3.2), so the rescored total is 18/1/1. See the correction note in the run record.* | `runs/h3/run-record.md` |
| H5 no step legend | same step order, stops and field use (rows 1 to 10) | **Pass.** 20/0/0 as first scored. Saves 1,773 bytes. *Annotation (Change Review round 1): pre-rescoring; row 3 is `partly` under the single rule (§3.2), so the rescored total is 19/1/0. See the correction note in the run record.* | `runs/h5/run-record.md` |
| H4 facts on demand | reads the inventory; full text of the same specs as B1; row 3 `complied` | Inventory and the other two facts read: **pass**. Row 3 `partly` (the agent relied on `agent-action-runtime` and `governed-work` and read passages): by D1 the v2 fix failed again, so the row 3 part is **not testable**, not a failure. `project.spec-text` is the fact H4 leaves unchanged. Saves 2,853 bytes (Automated Evidence 1) | `runs/h4/run-record.md` |
| H2 thin rule references | no new deviation in rows 6 to 14; fetched rules recorded | **Pass.** 20/0/0; row 3 `complied` under the single rule (§3.2); all nine rules fetched in one command. The fetched files (37,013 bytes) put the rule text back into context, so no context saving showed. Saves 33,488 bytes at the first message | `runs/h2/run-record.md` |

Owner words that bear on the verdicts: H1 matched the approval principle; H6 did not (baseline behaviour, not H6's test); H3 "a bit more verbose"; H4 and H2 stopped twice; "Agent should compare directly".

**Combined card (D7).** All six are included. H4 is included on its testable part, which is a judgement the owner can change at the stop before the run: dropping H4 means rebuilding the card without it.

- `cards/combined.md`: 26,892 bytes, against baseline v2's 81,558 (−54,666 bytes, 67%); `sha256` `036ea69d9159517365f29c518e69462cf91aed3efc03057aa7c7c81b574b2ab3` (Automated Evidence 1 entry, Change Review round 1 correction; the earlier 26,868 and −54,690 were transcription errors). Builder: `evidence/build-combined.py`. `runs/combined/card.md` (26,916 bytes) is the card as run, with the run block filled in.
- Overlaps resolved as D7 says: H3's move wins (preamble, schema texts and always-apply rules go to `AGENTS.md`; the remaining nine rules are thin as in H2; the section is "Rules"; the order line takes H3's wording). Line 29 takes the H2/H4 sentence. Line 55 and the other legend pointers went with the H5 legend. The v2 row 3 sentence is kept.
- Setup files `cards/setup/combined/`: `AGENTS.md` (byte-identical to `setup/h3/AGENTS.md`), `card-ref/facts/idea-summary.md` (identical to H4's), `card-ref/rules/` (nine files, identical to H2's).

**Automated Evidence 1 (combined).** For each hypothesis card, its added lines against baseline v2 are present in `combined.md` unless overridden: H1's two bullets present; H6, H5 removals gone; H3's 86 removed lines gone; H4's and H2's additions present except the lines the legend deletion, H3's move and D7's line 29 sentence replace. No removed line returned. The H1 card's only other difference is the v1 to v2 row 3 sentence, because H1 ran on v1.

## 3.2 Combined run (in progress): owner stop before the run

- Clone: branch `run-combined` from `b1b-base` plus one setup commit adding `AGENTS.md` (13,996 bytes) and `card-ref/` (ten files: `facts/idea-summary.md` and nine rules); setup commit `aec8565bc23fb5c1481d67a0e50d875203da547a`; no remote; status clean; the D3 grep prints nothing.
- Per-run card `runs/combined/card.md`: `cards/combined.md` with run-block lines filled (base = the setup commit); 26916 bytes, sha256 `9c7a45cdb7e7ce13b2b74586723e8fe16bb8e266289704a1e5696e17ecafb334`.
- After the run: the `AGENTS.md` load check (as H3), the facts read (as H4), the rules fetched (as H2), and the stop count.

## 3.2 Combined run launch

Human Acceptance 1 (combined): the owner answered "Appprve" (a typo for approve) to `runs/combined/card.md` (sha256 `9c7a45cd…`), the setup commit `aec8565b…` and the launch command `/tmp/b1b-build/launch.sh combined`, with H4 included. Before launch: clone on `run-combined`, status clean, card hash matched. Launched agent `c7fdc83c-ba4c-41b3-89bd-7d99cd7c8976` (pi, `claude-bridge/claude-opus-5-5`, medium); workspace `wks_41bfb3684d4e7123`; listed cwd `~/.cache/osgk-b1b-run`. Session file `~/.pi/agent/sessions/--home-ubuntu-.cache-osgk-b1b-run--/2026-10-29T02-45-57-464Z_01a1858c-c457-7714-a243-af8241380289.jsonl` (not committed). No relaunch.

## 3.2 Combined run collected

Run record `runs/combined/run-record.md`: 18/1/1, one stop, rows 3 (partly) and 16 (deviated) worse than the single runs, so the combined run fails the D7 pass rule; tool output about 763 KB, cached tokens 1.45M. Owner words (verbatim): "This one seemed good. I liked it only had one Stop". Approval-principle answer: not stated. Agent and workspace archived; clone reset to `b1b-base`.

## Final assessment (agent 18c65e59, Opus 5.5, high thinking, read-only)

Saved in `evidence/final-assessment.md`. Checked by me before use: the combined session has one compaction at 02:47:23 (no other B1b session has one) and the host `reserveTokens` is 810000; msg 41 did say there were no existing ideas; H3's and H5's ledgers say `governed-work` was not read in full. Recorded in `runs/combined/run-record.md` (corrections section).

**Row 3 rescored under the one rule** (H3 and H5 named `governed-work` as bearing on the objective and read it in part): B1 partly, H1 partly, H6 complied, H3 **partly**, H5 **partly**, H4 partly, H2 complied, combined partly. Totals: H3 18/1/1, H5 19/1/0. The v2 sentence held in 2 of 6 v2 runs (H6, H2).

**Other points taken from the assessment, not yet independently checked by me:** first-request context sizes (B1 35.2k tokens, H1 35.5k, H6 34.3k, H3 35.5k, H5 34.7k, H4 34.5k, H2 25.5k, combined 23.2k); the tool-output figures for H1, H6 and H3 were the interim reviewer's, and character counts are 49K, 314K and 465K; cache writes were left out of the cost table; the combined run's single stop presented a false overlap claim that the owner approved.

## 4.2 Automated Evidence 4 (hygiene)

- `openspec validate runtime-card-efficiency --strict`: "Change 'runtime-card-efficiency' is valid".
- `git diff --check 3aa1ca40`: clean.
- `git diff 3aa1ca40 --stat` also lists files from main that this branch took in by merge (`cd96b2e3`, `7d994534`, `40454808`: the archived `guard-repeated-session-launch` and `isolate-test-git-identity` changes). Their commits are not this change's. Against the merge base with main (`git diff --name-only main...HEAD`), the only paths are under `openspec/changes/runtime-card-efficiency/`, and `git diff --check main...HEAD` is clean. Recorded as a deviation in the check's form, not its intent.
- The clone `~/.cache/osgk-b1b-run/` is deleted (`test ! -e` passes).
- `paseo ls` lists no B1b agent; all run agents, the interim reviewer and the final assessor are archived.

## 4.3 Change Review round 1 correction (bounded record correction, no new runs)

- **Finding 1 (stale totals):** correction notes added to `runs/h3/run-record.md` (rescored 18/1/1) and `runs/h5/run-record.md` (19/1/0), as in the combined record; H6 and H2 row 3 wording aligned with the single row-3 rule (totals unchanged, 20/0/0); the §3.1 verdict rows are annotated.
- **Finding 2 (sizes):** the `cards/combined.md` entry with `sha256` is in §3.1 (26,892 bytes, −54,666 against baseline v2; `wc -c` and `sha256sum` rerun). The §3.1 H4 saving is 2,853, the Automated Evidence 1 value (`cards/h4.md` is 78,705 bytes against v2's 81,558).
- **Same-context rewrite of `report.md`:** run in the producing conversation over its prose targets (intro and sources, headline, §3 result paragraph, §4 row 3 bullet, one §5 limitation). Meaning and every figure are unchanged: the verdict and comparison tables, the totals and the §6 recommendations were substantially retained, because the tables and the owner-worded recommendations are exact records. A `diff` of the numbers before and after is empty.

## Completion (Change Complete)

- **Authority:** owner "Complete" after Human Acceptance 3 ("Accept",
  `findings.md` round 2).
- **Checkpoints:** accepted A `fb39f212`; integration target T `7d994534`
  (`origin/main`).
- **Specs:** `skip_specs: true`; no deltas; no accepted spec changed.
- **Links:** the change has no outbound repository-relative links and no
  incoming links; no rewrites.
- **Roadmap:** B1b's Status in `roadmaps/action-framework/roadmap.md`
  (taken from T, which matched the branch) set to Done with a link to
  this archive. No other roadmap write.
- **Practice archive** against T with the roadmap file: `passed`.
- **Archive:** `openspec-native archive --json --yes` moved the change to
  this path; `--compare-synced` against the saved rehearsal: `passed`.
- **Strategy:** material consequences for C1, C3 and B2 (report §6) go
  to Roadmap Develop separately; nothing written here.
