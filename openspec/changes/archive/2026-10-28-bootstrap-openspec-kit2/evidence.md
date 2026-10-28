# Evidence: bootstrap-openspec-kit2

Recorded during Change Execute. Source is `~/Dev/osgk-design`; tag
`osgk-design-final` = `88b464a0520b16901f52efa2255f4e7efd29e1e9`.

## 1.1 Source verified

- `git status --porcelain` empty; `HEAD` = tag `88b464a`; 259 commits; 220 tracked files.
- `gitleaks` and `git-filter-repo` are not installed, so the design D3 fallbacks apply: `git grep` over all revisions, and `git filter-branch`.

## 1.2 Scans (temporary clone `/tmp/osgk-scan`)

- **Large blobs (>1 MB):** only five revisions of `conversion/frame/ledger.md` (1.05–1.06 MB each). Nothing else over 1 MB in any revision. Not a concern.
- **Secret scan:**
  - Patterns over all 259 revisions: AWS keys, GitHub tokens, `sk-` keys, Slack tokens, private-key headers, and `key/secret/token/password = <16+ chars>` assignments. No hit.
  - No `.env`, `.pem`, `.key`, `id_rsa` or credentials files in any revision.
  - Loose `secret|token|password` search: hits are variable names in `bin/lib/auth.mjs`, which generates a TOTP secret at runtime, plus prose. The only 32-character base32 match is the alphabet constant `B32`. No literal secret.
- **Result:** no real secret found, so the push was not stopped.

## 1.3 History rewrite and push (Automated Evidence 6)

- First `filter-branch` attempt failed on a `sed` delimiter clash (`-` inside `openspec-kit2`). No ref changed. Retried once with `#` as the delimiter and it succeeded.
- Command: `git filter-branch -f --index-filter 'git ls-files -s | sed "s#\t#&openspec-kit2/#" | GIT_INDEX_FILE=$GIT_INDEX_FILE.new git update-index --index-info && mv "$GIT_INDEX_FILE.new" "$GIT_INDEX_FILE"' master`
- Fetched into the kit repository as `archive/osgk-design` (`2631601b`) and the original tag `osgk-design-final` (`88b464a`) from the untouched source.
- **Checks:**
  - `git rev-list --count archive/osgk-design` = 259.
  - Tree of `archive/osgk-design:openspec-kit2` = `b06dfd245309e007f9f0a5bb0c36fe1ec4e06268` = tree of `osgk-design-final`.
  - `git ls-remote origin` shows `refs/heads/archive/osgk-design` = `2631601b…` and `refs/tags/osgk-design-final` = `88b464a…`.
- Limitation: the scan is pattern-based, not `gitleaks`.

## 2.1 Copy by the D1 rule

- All 220 tracked files at the tag were classified by the D1 lists. **No file fell outside the named lists** and none was ambiguous.
- Counts: canonical 50, working 84, history 83, generated 3 (`out/graph.mmd`, `out/index.html`, `out/sketch.html`, not copied). 217 files copied, bytes taken from `git show osgk-design-final:<path>`.
- `README.md` at the tag is the old sketch-stage README and went to `imported/README.md`. The new `openspec-kit2/README.md` and `workspace/README.md` are written in 3.1 and 3.2. They have no source row.

## 2.2 Manifest and check

- `imported/migration-manifest.tsv`: 220 rows, one per tracked path. Statuses: identical 211, modified 6, generated-not-copied 3.
- `imported/check-migration.mjs` (Node, no dependencies, change-local) enforces the D4 rules. It also fails a `modified` row that is byte-equal to its source.
- Before 2.3 the check reported exactly the six declared-modified rows as byte-equal, and no other problem. The final run is recorded under Automated Evidence 1.

## 2.3 Script changes (design D2)

- **`openspec-kit2/bin/framework-server.mjs`:**
  - every non-GET request to `/api/…` returns `405 {"error":"read-only"}`;
  - the page runs read-only in every mode (`RO = true`, body class `readonly`);
  - drafts are read from `<kit>/roadmaps/action-framework-conversion/workspace/drafts`;
  - the save and edit handlers remain in the file but cannot be reached.
- **One adaptation to D2.1:**
  - In the page, `RO` also chose the data source (`/api/drafts`). With `RO` always true, `/` would have shown the drafts view.
  - I added a `FW` flag (`MODE === 'framework'`). `/` now loads `/api/data` through the read-only renderer, so it shows framework.md. `/api/data` additionally returns `fw`, `preambles`, `fwPreamble` and `templateSet`, in the shape the read-only page reads.
  - Framework-mode wording drops the draft-versus-framework comparison tags. This stays inside D2 item 1 (read-only, no edit controls).
- **`bin/check-server.mjs`:** adds the `PUT /api/data` → 405 check.
- **`bin/lib/kit.mjs`:** after the existing fallbacks, walks ancestor folders for the first one holding `.openspec-kit`.
- **Workspace scripts** (`check-mapping`, `check-ledger`, `skeleton`): import the lib modules from `../../../../openspec-kit2/bin/lib/`. `check-mapping` reads `framework.md` from `<kit>/openspec-kit2/`.
- **Unchanged:** the superseded scripts under `imported/`.

## 2.4 Automated Evidence 1, 2 and 3

- **Automated Evidence 1: migration complete.**
  - `node openspec/changes/bootstrap-openspec-kit2/imported/check-migration.mjs` gives 220 of 220 rows and 0 problems.
  - Per class: canonical 50, working 84, history 83, generated 3.
  - Per status: identical 211, modified 6, generated-not-copied 3.
- **Automated Evidence 2: front end.**
  - `node openspec-kit2/bin/check-server.mjs` reports 0 problems, including `PUT /api/data: 405 (read-only)`.
  - Counts equal the tag's own run: `/api/data` 13 actions and 0 problems; `/api/drafts` 6 actions and 1 problem reported. That draft problem is already present at the tag.
  - Headless Chromium (`--dump-dom`) loaded `/`, `/drafts`, `/#rules`, `/#planning.author`, `/#templates` and `/#preamble`:
    - the flowchart SVG drew;
    - the body had class `readonly`;
    - no input, textarea or select appeared in the cards;
    - no console error appeared.
  - `/api/drafts` lists the six workspace drafts.
- **Automated Evidence 3: mapping scripts** (same `--kit`, output diffed against a clone at the tag; N1 normalization applies):
  - `check-mapping` for `change`, `change-initiate`, `frame` and `planning` is byte-identical, including exit codes (0, 1, 0, 0).
  - `propagation` and `research` have no ledger. Their one-line "missing …/ledger.md" differs only in the path prefix (N1).
  - **`check-ledger` limitation.**
    - It reads converted cards from `actions/<card>.md`. The owner-directed sorting (D1) puts `actions/**` in superseded history, so the repository workspace has no `actions/`. A native run now throws ENOENT.
    - At the tag the tool is card-era: it reports many "not in the vocabulary" problems, and only the `change-initiate` pilot cards resolve.
    - To prove the script changes preserve behaviour, I temporarily linked `imported/actions` as `workspace/actions`, ran three invocations, and removed the link:
      - `change-initiate change-initiate.frame-objective`: identical to the tag (exit 1, 25 lines);
      - `change-initiate change-initiate.author`: identical to the tag (117 lines);
      - `change change-initiate.author`: identical to the tag (441 lines).
    - This proves the same obligation with the input supplied, not a native run. Change Review and the owner should know about this limitation (Human Acceptance 1 lists it).
- `skeleton.mjs` writes files, so only its syntax and usage line were run.

## 3.1–3.4 Documentation and references

- **3.1 / 3.2:** `openspec-kit2/README.md` and `roadmaps/action-framework-conversion/workspace/README.md` written per D6. Facts were checked against the tree: the layout tables list existing paths, and the relative links resolve. Handoff item 37 is cited from `workspace/HANDOFF.md` line 100.
- **3.3:**
  - One `AGENTS.md` bullet, in the project-owned "Orient before acting" list. The managed block is unchanged (`git diff` shows no change between the BEGIN and END markers).
  - One `docs/README.md` row, and two `docs/documentation-map.md` rows.
  - Each entry says the folder is non-normative.
- **3.4:**
  - Three path references rewritten through the manifest: `conversion-process.md` line 10, `action-framework-conversion/roadmap.md` line 53 (two paths), and `action-framework/roadmap.md` line 20.
  - The other `openspec-kit2/` mentions are not file paths that moved. They are the folder name in prose, or A5's own text, which D6 leaves to Change Complete's roadmap reconciliation.
  - Left unchanged by scope: prose mentions of the repository name `osgk-design`, for example in `owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md` line 108 ("the separate `osgk-design`"). They name a project, not a path, and the roadmap edit authority covers path references only. **Reconciliation candidate:** after Change Complete deletes `~/Dev/osgk-design`, that prose is out of date.
- **Same-context rewrite (execution-owned reconciliation):**
  - **`openspec-kit2/README.md`: materially simplified.** I compared the first draft with the reader's path. It already led with "not normative, governs nothing, not shipped". The comparison changed three things:
    - "successor to the kit's workflow files" became "planned replacement", which does not claim a decision that is not yet made;
    - the `runtime.md` row now says what the file contains (checked against its first lines);
    - the paragraph was re-wrapped.
  - **`workspace/README.md`: substantially retained.** The `check-ledger` caveat already sits at the end of the run section, where a reader needs it, and names the remedy. A shorter form would drop that remedy.
  - **`AGENTS.md`, `docs/README.md`, `documentation-map.md` entries: substantially retained.** Each is one sentence or row that must carry the non-normative and not-shipped condition and the exact path. Shorter wording would drop one of those.
  - No meaning is unresolved.

## 4.1 Automated Evidence 4 and 5, diff review

- **Automated Evidence 4: payload unchanged.**
  - `git diff e6a6fea9 -- .openspec-kit/distribution.txt` is empty (0 bytes). The diff against `e6a6fea9` is also empty for `.openspec-kit/`, `.agents/`, `openspec/specs/` and `improvements/`.
  - `./osgk-test`: 118 tests, 118 pass, 0 fail.
- **Automated Evidence 5: hygiene.**
  - `openspec validate bootstrap-openspec-kit2 --strict` passes ("valid", `skip_specs` set, zero deltas).
  - `git diff --check e6a6fea9` was run over the staged tree. Every finding is in a file whose manifest row is `identical` (moved bytes that carry the source's own whitespace). The first run flagged `migration-manifest.tsv` (empty trailing note column); I changed empty notes to `-` and the check script reads `-` as empty. All modified or new files are clean, including the three edited front-end scripts.
  - Every roadmap path reference to `openspec-kit2/…` or `workspace/…` resolves to an existing file or folder (script scan of `roadmaps/**`, 0 unresolved).
- **Agent-behaviour surfaces (diff review).**
  - The `AGENTS.md` managed block (BEGIN to END markers) is byte-identical to `e6a6fea9`.
  - The `AGENTS.md` bullet, the `docs/README.md` row and the two `documentation-map.md` rows each say the folder is non-normative or governs nothing.
  - No other behaviour change.

## 4.2 Human Acceptance 1

- Temporary read-only instance ran from the change worktree at `http://100.81.11.57:18766/` (`/` and `/drafts` both 200, `PUT /api/data` 405). The owner's first look went to `app.donorinsight.org`, which is the old editable service on port 8765 (`WorkingDirectory=/home/ubuntu/Dev/osgk-design`) until the post-completion switch. The owner was pointed at the temporary address.
- **Owner approval:** "Approve ha" (Human Acceptance 1 approved), covering the views, the manifest (220 rows: canonical 50, working 84, history 83, generated 3; no file classified outside the named lists) and the reported `check-ledger` limitation.
- The instance was stopped afterwards; `/tmp` clones were removed.

## 4.3 Named next action after Change Complete (design D5, not a tracked task)

One host operation under the owner's pre-authorization:

1. `systemctl --user stop osgk-framework`.
2. Set `WorkingDirectory=/home/ubuntu/Dev/openspec-governance-kit/openspec-kit2` in `~/.config/systemd/user/osgk-framework.service`.
3. `daemon-reload` and `start`; confirm it is active on `100.81.11.57:8765`.
4. In `~/Dev/vps-infra`: `./vps unexpose osgk-design/framework`, then `./vps expose --id openspec-governance-kit/framework --name "Action framework" --address framework --port 8765` (with `VPS_BY` set), then `./vps check`.
5. Confirm `~/Dev/osgk-design` is clean and still at `88b464a`, then `rm -rf ~/Dev/osgk-design`. If either check fails, stop and ask the owner.

## 5.1 Change Review round 1 corrections RF1 and RF2

- **Edit:** `roadmaps/action-framework-conversion/workspace/README.md` only (a `modified` manifest row; no moved bytes touched).
  - **RF1:** the `STATUS.md`, `HANDOFF.md` row now calls them the former workspace's status log and numbered handoff decisions (history and context) and names `../roadmap.md` as the plan of record.
  - **RF2:** one paragraph says working-directory and path instructions inside moved files (handoffs, launch prompts, `docs/mapping-brief.md`) refer to the former `~/Dev/osgk-design` repository, and now mean this folder, or `openspec-kit2/` for canonical files, through `imported/migration-manifest.tsv`.
- **Proof:**
  - `node openspec/changes/bootstrap-openspec-kit2/imported/check-migration.mjs`: 220 of 220 rows, 0 problems.
  - `git diff --check` over the README: clean.
  - `openspec validate bootstrap-openspec-kit2 --strict`: valid.
- **Rewrite reconciliation:** the two added statements were written in the README's existing plain style; no meaning is unresolved.

## Open items for Change Review and Change Complete

- `check-ledger.mjs` cannot run natively in the workspace (cards are history); proven with cards supplied (see 2.4).
- Roadmap prose naming `osgk-design` as a project (for example `owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md` line 108) is out of date after the host deletion; a Change Complete roadmap-reconciliation candidate.

## Change Complete attempt 1: judged stop before archive

- **Qualification:** A = `886f7627`; T = `main` = `origin/main` = `e6a6fea9` (no drift). Policy `balanced`, so the publishing route. `openspec validate --strict` passes; `./osgk-test` 118 of 118. No incoming links or Markdown links to the active change path. Origin item A5 has one Status line (roadmap line 149). The Done edit was prepared, then restored to the preparation-entry bytes (clean at HEAD, verified by `git status`).
- **Practice archive:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change bootstrap-openspec-kit2 --target-ref e6a6fea95199649af096d21a036ea19d3e73bcad --roadmap-file roadmaps/action-framework-conversion/roadmap.md --json`
  returned `whitespace-failed`. The merge with T and the synchronized-specs check (status 0) passed. The `prospective-integration` check (`git diff --check`, status 2) reported three blocking findings:
  - `openspec/changes/archive/2026-10-28-bootstrap-openspec-kit2/imported/bin/sketch-server.mjs:192` trailing whitespace;
  - `openspec/changes/archive/2026-10-28-bootstrap-openspec-kit2/imported/inbox/OSGK_Action_Architecture_Workshop_Handoff_v2.md:3-5` trailing whitespace (Markdown hard breaks, two trailing spaces);
  - `roadmaps/action-framework-conversion/workspace/conversion/frame/template-proposals.md:44` new blank line at EOF.
- **Cause:** all three files are manifest rows with status `identical`: moved bytes that carry the source's own whitespace (already noted in section 4.1). They are not under `evidence/`, so the policy's preserved-evidence route (`--preserved-evidence` accepts only paths beneath `openspec/changes/<name>/evidence/`) cannot apply. The helper gave no hint label. Hard breaks and unlabelled findings are not eligible for completion's own correction. Trimming would break the manifest's byte-identity proof and the migration claim.
- **Protected meaning:** not affected. The files are non-normative history and working files, outside the release payload.
- **Effects:** nothing archived, no spec change, no integration. The change stays active at A plus this evidence entry.
- **Choices for the owner (recommend 1):**
  1. **Exact waiver** of the bounded-whitespace prerequisite for exactly these three paths and lines, accepting the known limitation that raw `git diff --check` is not clean for byte-identical moved files. Completion then archives and integrates, recording `waived`, not `passed`.
  2. **Route to Change Execute** to make the moved bytes whitespace-clean (updating the manifest to `modified` rows and the check script), then Change Review, then Complete. This loses the byte-identity proof for those files.
  3. **Route to Change Execute** to place the files in an evidence-role location. This changes the migration layout the owner approved.

## Change Complete attempt 2: waiver, archive and integration

- **Owner waiver (exact):** after the judged stop above, the owner chose choice 1: "Waive the whitespace check for these three pa[ths]" (the reply was truncated after "pa"; it names the three paths in the stop report). **Waived, not passed:** the bounded-whitespace prerequisite for exactly these three paths and lines. Known limitation: raw `git diff --check` is not clean for them.
  - `imported/bin/sketch-server.mjs:192` trailing whitespace;
  - `imported/inbox/OSGK_Action_Architecture_Workshop_Handoff_v2.md:3-5` trailing whitespace;
  - `roadmaps/action-framework-conversion/workspace/conversion/frame/template-proposals.md:44` blank line at EOF.
  The files are manifest rows `identical`. The waiver covers no other finding.
- **Practice archive (rerun, T = `e6a6fea9`, with the A5 Done edit):** `whitespace-failed`, with the same three paths and no others. The merge with T and synchronized-specs check passed. JSON saved outside the repository.
- **Real archive:** `openspec-native.mjs archive bootstrap-openspec-kit2 --json --yes` exited 0, `archivedAs` `2026-10-28-bootstrap-openspec-kit2`, `specsUpdated: false` (`skip_specs`). No warnings. The active change is gone; it exists only at the archive path.
- **`--compare-synced` against the saved JSON:** `passed`, no divergence. No accepted spec changed.
- **Links:** the change holds no Markdown links; no incoming links to the active path; no rewrites.
- **Roadmap effect:** A5 Status in `roadmaps/action-framework-conversion/roadmap.md` set to `Done; [bootstrap-openspec-kit2](../../openspec/changes/archive/2026-10-28-bootstrap-openspec-kit2/)`. Reconciliation carried forward as Roadmap Develop input, not written in this completion:
  - A5's Outcome and Boundaries text (service switch, `osgk-design` removal instead of archiving, sorted import);
  - roadmap prose naming `osgk-design` as a project (for example `owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md` line 108).
- **Paseo workspace:** retained.
