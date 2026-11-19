# Evidence: framework-server-read-only

## 1.1 Vendored tarballs

Command (new empty temp dir): `npm pack marked@12.0.2 mermaid@11.17.2 --ignore-scripts`;
extracted with `tar -xzf` only.

| Package | Registry `dist.integrity` (`npm view`) | Tarball sha512 (computed) | Match |
| --- | --- | --- | --- |
| marked@12.0.2 | sha512-qXUm7e/YKFoqFPYPa3Ukg9xlI5cyAtGmyEIzMfW//m6kXwCy2Ps9DYf5ioijFKQ8qyuscrHoY04iJGctu2Kg0Q== | same | yes |
| mermaid@11.17.2 | sha512-V6K3C8EBdEsPFZXSKMJe6ppQOENxuHARr9GvHX4hh47lAbhMRD9qf4oEK7LoaRQxULMa80/qt5gHO73aCleBBg== | same | yes |

Extracted sha256: marked.min.js 15fabce5…a894; dist/mermaid.min.js 581ed7d7…0eb8;
LICENSE.md (marked) 8e3a3f82…ab9c; LICENSE (mermaid) ec9fb67d…de80.

Base checks before the change (clean): check-server, check-actions,
check-interface, check-records, check-session each `0 problems`;
`openspec validate framework-server-read-only --strict` valid.

## 1.2 Vendor files

Copied `marked.min.js`, `dist/mermaid.min.js`, `LICENSE.md` (as
`LICENSE-marked.md`) and `LICENSE` (as `LICENSE-mermaid`) into
`openspec-kit2/vendor/`; appended `openspec-kit2/vendor/** -text` to
`.gitattributes`; wrote `openspec-kit2/vendor/README.md` with package, version,
source path, tarball integrity, per-file sha256 and the refresh command. Tarball
integrity values are in 1.1. The sha256 comparison against the extracted files
is recorded under 4.3.

## 2.1 worker-edges module

Added `openspec-kit2/bin/server/worker-edges.mjs` (`workerEdges`, `workerEdgeLines`,
both pure; `workerEdgeLines` takes a drawn-node map and a node-name function).
Run on `framework.md`: four edges, `idea.research`→`research.execute`,
`change.execute`→`execute.worker` (both `invokes`), `review.planning` and
`review.delivery`→`review.worker` (`reviewer dispatch`). The parser names the
field `Isolation` (`a.fields.Isolation`, a string), so no parser difference
from D4. All three workers have a named caller; no stop needed.

## 2.2 Server

`framework-server.mjs`: the handler now refuses every method but GET and HEAD
with `405 {error:'read-only'}` before routing; removed the `x-build` 409 check,
`body()`, `write()`, `rename()`, `cleanAction`, `cleanItem`, `cleanStep`, the
`entries`/`infos`/`list`/`ID` helpers and the POST, PUT and DELETE branches;
added the fixed-list routes `/vendor/{marked.min.js,mermaid.min.js,LICENSE-marked.md,LICENSE-mermaid}`
and `/server/worker-edges.mjs` (any other name: 404) and the D3 CSP header on `/` and `/kit`;
`/api/data` returns `preamble` (was `fwPreamble`), `workers`, and drops `fw`, `preambles`,
`fields`, `stepTypes`, `modes`, `kinds`, `contexts`. Manual check on a free port: GET and
HEAD `/` 200; PUT, POST, DELETE, PATCH, OPTIONS on `/`, `/api/data`, `/nope` all 405;
`/vendor/x.js` 404; `/vendor/marked.min.js` 200 `application/javascript`; CSP header present;
`/api/data` has 4 workers edges.

## 2.3 Page

Removed from the page: `MODE`/`RO`/`FW`, the `x-build` fetch wrapper, `BUILD`, the editing card
(`stepRow`, `recordRow`, `routeRow`, `infoRows`, pickers, `collect`, `rerender`, `save`, `changed`, the
add/delete/save buttons, Ctrl-S and `beforeunload` handlers), the catalogue editor (`itemHtml`,
`catalogue`, `collectItem`, `ENUMS`), the drafts/comparison view (`fwItem`, `withDoc`, `cmp`, `mergeFw`,
`data.drafted`, "with framework.md's undrafted actions", `.only-rw`/`.only-ro`, `.cmp*` styles) and
`dl()` datalists. Kept and renamed: the `*RO` renderers (`pickRO` is now `window.pick`; `catalogueRO`,
`preambleRO`, `templatesRO`, `itemRO`, `cardRO`, `stepRO`, `routeRO`), section comment now "read-only
views". Differences from the base in the framework-mode read views: the item tag and card hint no
longer vary by mode (a constant `framework.md` source tag remains); `usesOf` lists each template use
once (it read `doc` and `fw`, the same object, twice); `stepRO` no longer prints per-step warnings
(they showed only for drafts). marked and mermaid load from `/vendor/` (classic scripts; the page
uses `window.mermaid`); `kitPage` loads `/vendor/marked.min.js`. `draw()` adds one dotted purple
arrow per worker edge through `workerEdgeLines`, labelled `invokes` or `reviewer dispatch`.

Headless Chromium (snap `chromium`, CDP script, server on a free port): the flowchart draws 13 nodes
and 12 links including `change.execute`→`execute.worker`, `review.planning`→`review.worker` and
`review.delivery`→`review.worker` (and `idea.research`→`research.execute`); card (`change.execute`, 6
steps) and its Rendered view open; Table, Rules (58 items), Information, Facts, Commands, Profiles,
Preamble, Templates and `/kit?path=AGENTS.md` render; `setView('showInfo')` redraws. Console: only a
`/favicon.ico` 404. Every request went to the server's own origin (`/`, `/vendor/marked.min.js`,
`/vendor/mermaid.min.js`, `/server/worker-edges.mjs`, `/api/data`, `/kit`); no CSP violation, so the
D3 CSP needs no `'unsafe-eval'`.

## 3.1 check-server checks

`openspec-kit2/bin/check-server.mjs` gained the four D5 checks and an updated header comment: (1) PUT,
POST and DELETE on `/api/data`, `/api/action/x` and `/` each 405, HEAD `/` 200, `framework.md` bytes
unchanged; (2) no `src`, `href`, `from` or `import` value starting `http:`, `https:` or `//` in `/` or
`/kit?path=AGENTS.md`, every `/vendor/` file named answers 200, both pages carry a self-only CSP;
(3) `/api/data`'s `workers` has an edge into each of `research.execute`, `execute.worker` and
`review.worker`, and `workerEdgeLines` over a chart of `framework.md`'s actions ends a line at each;
(4) no `distribution.txt` line names `openspec-kit2` or `framework-server`, and no `install-manifest.txt`
line covers `bin/framework-server.mjs`, `bin/server/worker-edges.mjs`, `vendor/marked.min.js` or
`vendor/mermaid.min.js` (a line covers a path when equal or a directory prefix of it). The
outside-URL pattern and the coverage test were exercised on positive and negative samples. Run:
`node openspec-kit2/bin/check-server.mjs` ends `0 problems`.

## 3.2 README

`openspec-kit2/README.md`: file table gains `bin/server/worker-edges.mjs` and `vendor/` and notes the
server is not in the release payload; the "Read it in the browser" section now says GET and HEAD only
(405 for any other method on any path), lists the worker arrows and the vendored libraries with the
no-outside-request CSP, and says the install manifest leaves the server, `bin/server/` and `vendor/` out.

## Same-context rewrite (execution-owned reconciliation)

Targets: the revised passages of `openspec-kit2/README.md` (file table rows for the server, worker module,
`vendor/` and `check-server.mjs`; the "Read it in the browser" intro and two new bullets) and the new
`openspec-kit2/vendor/README.md`. Reader: a maintainer deciding what the server does and how to refresh the
libraries. Each passage was rewritten once in this conversation and compared with its source: the candidate
for the `check-server.mjs` row was split into a shorter row, but the four checks it names are the
user-visible contract, so the source wording was kept; the bullets were shortened to lead with the point.
Meaning preserved: GET and HEAD only; 405 for any other method on any path; framework.md changed only
through governed changes; not in the release payload; no outside request, CSP backing it; versions and
refresh steps live in `vendor/README.md`. No ambiguity returned to the plan.

## 4.1 Checks

All run from the repository root, after the change; each exit code 0 (base: all clean, see 1.1).
- `node openspec-kit2/bin/check-server.mjs`: `0 problems`
- `node openspec-kit2/bin/check-framework.mjs`: rc 0 (all `ok`)
- `node openspec-kit2/bin/check-actions.mjs`: `0 problems`
- `node openspec-kit2/bin/check-interface.mjs`: `0 problems`
- `node openspec-kit2/bin/check-records.mjs`: `0 problems`
- `node openspec-kit2/bin/check-session.mjs`: `0 problems`
- `openspec validate framework-server-read-only --strict`: valid (skip_specs, zero deltas)

## 4.2 Read views and static greps

Read views: checked in a headless browser (Chromium, CDP script), not by code reading; results are under 2.3.
`grep -n "https\?://" openspec-kit2/bin/framework-server.mjs` shows two lines, neither a loaded URL: line 55
(`new URL(req.url, 'http://x')`, a base for parsing) and line 69 (the startup log message).
`grep -n -E "POST|PUT|DELETE|x-build|contenteditable|<input"` shows one line, the flowchart's three
view-toggle checkboxes (`showInfo`, `groupWf`, `rerouteArrows`), which are read-only controls; the refusal
code uses lowercase method tests, so no write handler, `x-build` or editable field remains.

## 4.3 Vendored bytes, whitespace, follow-up, restart command

**sha256, committed vs extracted tarball files** (committed side read from the Git index with
`git show :<path> | sha256sum`; `git ls-files --eol` shows `i/lf w/lf attr/-text` for each):

| File | sha256 (committed = tarball = `vendor/README.md`) |
| --- | --- |
| `vendor/marked.min.js` | 15fabce5b65898b32b03f5ed25e9f891a729ad4c0d6d877110a7744aa847a894 |
| `vendor/mermaid.min.js` | 581ed7d74bd9048d0e3a91363927d72ef22942d7722546b27f7cc29e35390eb8 |
| `vendor/LICENSE-marked.md` | 8e3a3f82f59a60958f56ca08f445647c32a4733dc7ca6c2c46f6eb898471ab9c |
| `vendor/LICENSE-mermaid` | ec9fb67dcb25eccc416ed56e1aab819222c805a2a4bfe4cb19e7556bf2ffde80 |

All four match.

**Whitespace check** (`git diff --cached --check $(git merge-base HEAD main)` on the staged delivery, base
`f9c466b70`): 30 findings, all "trailing whitespace" inside `openspec-kit2/vendor/mermaid.min.js` (for example
lines 467, 485, 637, 640, 649; inside bundled template strings). They are upstream bytes, recorded and not
edited, as design D3 requires. No finding in any other path.

**Follow-up for the next change that edits `framework.md` (W3 or C7):** `openspec-kit2/framework.md` line 24
says "Edit in the browser"; the server is now read-only. This change does not edit `framework.md`.

**Restart command for the served copy** (owner runs it; not run here). vps-infra registers the service as
`openspec-governance-kit/framework`, served by the user unit `osgk-framework.service` (working directory
`/home/ubuntu/Dev/openspec-governance-kit/openspec-kit2`, port 8765). After this change is integrated into
that checkout: `systemctl --user restart osgk-framework.service`. The copy still running (pid 4167626,
started 2026-10-28) predates the change and still loads libraries from the CDN.

## Limitations

- The page was checked in a headless browser only on Linux Chromium, with no human review of layout. The
  flowchart's purple worker arrows were confirmed by their edges and styles in the rendered SVG, not by eye.
- The CSP keeps `'unsafe-inline'` for scripts and styles because the page is one inline document.
- Base-versus-after differences in framework-mode read views are listed under 2.3.

## Completion attempt 1: pre-archive whitespace gate failed (stop, nothing archived)

Change Complete, `e1ed7f53c` (A), target T = `main` = `f9c466b70` (also the merge base; no drift). Origin item
C9 (`roadmaps/action-framework/roadmap.md` line 1186, `- **Status:** Proposed.`) was prepared as Done with
link `../../openspec/changes/archive/2026-11-19-framework-server-read-only/`. No large tests were added and
the project declares no size list: large-test disposal is a no-op.

Practice archive: `openspec-archive-rehearsal.mjs --change framework-server-read-only --target-ref f9c466b70
--run-integration-check --roadmap-file roadmaps/action-framework/roadmap.md --json` returned
`status: whitespace-failed`. Raw result: `git diff --check` on the prospective merge reports 30 findings,
all "trailing whitespace", all in `openspec-kit2/vendor/mermaid.min.js` (first at line 467); the same 30
findings recorded under 4.3. `synchronized-specs` status 0. These are upstream bytes the plan (D3) says
are kept unedited, but the file is not under `evidence/`, so it is not a preserved-evidence capture, and
the policy treats other findings as blocking. The integration check did not run.

Restoration: the prepared roadmap edit was restored to the entry bytes (`git checkout --`), `git status`
clean. Nothing was archived, linked, synchronized or integrated. The change stays active.

## Owner waiver: pre-archive whitespace gate

Owner reply "waive" (2026-11-19) to the stop above, which offered choice 1: waive the pre-archive whitespace
prerequisite for this change's completion, naming the 30 findings in `openspec-kit2/vendor/mermaid.min.js`
and the risk that a later whitespace check may flag the same upstream bytes. Recorded as
`pre-archive whitespace gate: waived` (not passed), for those 30 findings only. Review's finding is unchanged.
The practice archive stopped at the whitespace step, so its spec-combination, merge-conflict and
integration-check phases did not run. The change declares `skip_specs: true` with zero deltas, so no accepted
spec is touched, and `main` equals the merge base. The pre-integration check is run on the completion tip
instead (step 11) and recorded below. The saved failed rehearsal JSON (`/tmp/osgk-c/rehearsal.json`, with
`syncedSpecs`) is used for the post-archive comparison.

## Completion results

- Archive: `node .openspec-kit/bin/openspec-native.mjs archive framework-server-read-only --json --yes`
  succeeded once: archived as `openspec/changes/archive/2026-11-19-framework-server-read-only`,
  `specsUpdated: false` (`skip_specs: true`, zero deltas). No warnings. The active path no longer exists.
- Post-archive comparison (`--compare-synced /tmp/osgk-c/rehearsal.json`): `passed`; no spec bytes changed.
- Links: the archived change has no relative Markdown link or image destination; nothing rewritten.
- Roadmap: `roadmaps/action-framework/roadmap.md` item C9 Status changed from `Proposed.` to
  `Done; [framework-server-read-only](../../openspec/changes/archive/2026-11-19-framework-server-read-only/).`
  No other roadmap text changed. No other roadmap item became Done, so no material Roadmap Develop input beyond
  that edit.
- Large-test disposal: none added, none declared; no-op.
- Follow-up carried to the owner: `openspec-kit2/framework.md` line 24 still says "Edit in the browser"
  (for W3 or C7), and the served copy needs `systemctl --user restart osgk-framework.service`.
- Whitespace: pre-archive gate waived by the owner (see above); the raw findings remain.

## Pre-integration check

`./osgk integration-check run --ref 7e430b742` (T `f9c466b70` is an ancestor, so the integrated tree is the
completion tree `b729db866a928076dad0e4c9ed34d2b52647bf86`): `pass`, exit 0, 145.8 s,
declaration digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`
(`node scripts/pre-integration-check.mjs`). The practice archive's own integration-check phase did not run
(whitespace waiver above), so there is no reuse. This pass was on the tree before this evidence section was added.
