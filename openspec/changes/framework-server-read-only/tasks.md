# Tasks: framework-server-read-only

Design: `design.md`. Do not edit `openspec-kit2/framework.md`,
`openspec-kit2/bin/render.mjs`, the action commands, `roadmaps/` or anything
outside this repository.

## 1. Vendor the libraries

- [ ] 1.1 In a new empty temporary directory, run
  `npm pack marked@12.0.2 mermaid@11.17.2 --ignore-scripts`; compare each
  tarball's sha512 with `npm view <pkg>@<v> dist.integrity`; stop on any
  mismatch. Extract with `tar` only. (design D3)
- [ ] 1.2 Copy `marked.min.js`, `dist/mermaid.min.js` and each package's
  licence file into `openspec-kit2/vendor/` under the D3 names; add
  `openspec-kit2/vendor/** -text` to `.gitattributes`; write
  `openspec-kit2/vendor/README.md` (package, version, source path,
  tarball integrity, sha256 of each committed file, refresh command). Record the commands and integrity values in
  `openspec/changes/framework-server-read-only/evidence.md`.

## 2. Server and page

- [ ] 2.1 Add `openspec-kit2/bin/server/worker-edges.mjs` per D4
  (`workerEdges` and `workerEdgeLines`, both pure).
- [ ] 2.2 In `framework-server.mjs`: refuse every non-GET request with 405
  before routing; remove the write handlers and their helpers (D1); add the
  fixed-list `GET /vendor/<name>` and `GET /server/worker-edges.mjs`
  routes and the CSP header (D3, D4); return `workers` from
  `/api/data` (D4); update the header comment.
- [ ] 2.3 In the page: remove the editing UI and drafts-only branches,
  keeping the `*RO` renderers (D2);
  load marked and mermaid from `/vendor/` in the page and in `kitPage`
  (D3); draw the worker arrows in `draw()` (D4).

## 3. Tests and documentation

- [ ] 3.1 Extend `openspec-kit2/bin/check-server.mjs` with the four D5
  checks; update its header comment.
- [ ] 3.2 Update `openspec-kit2/README.md` (server section and file table)
  for: read-only, GET only, vendored libraries in `vendor/`, worker arrows,
  not in the release payload.

## 4. Verify

- [ ] 4.1 Run `node openspec-kit2/bin/check-server.mjs` (expect
  `0 problems`), `node openspec-kit2/bin/check-framework.mjs` and the other
  `openspec-kit2/bin/check-*.mjs` scripts that ran clean at the base
  (compare with the base result); `openspec validate
  framework-server-read-only --strict`. Record outputs in `evidence.md`.
- [ ] 4.2 Check the page's read views (D2 risk): headless browser if
  available, otherwise a recorded code reading of each view; record which.
  Confirm `grep -n "https\?://" openspec-kit2/bin/framework-server.mjs`
  shows no loaded URL.
- [ ] 4.3 In `evidence.md`, record the sha256 comparison of the committed
  vendored files (D3), any whitespace-check findings in them, and the
  `framework.md` line 24 follow-up (design "Follow-up"). Give the owner the restart command for the
  served copy (from vps-infra's registration
  `openspec-governance-kit/framework`); do not run it.

## Evidence and Acceptance Plan

- Every method other than GET and HEAD refused; write handlers and editing page removed: D5 check
  1 and a grep for `POST|PUT|DELETE|x-build|contenteditable|<input` in the
  server file showing only the refusal and read-only controls.
- No outside request: D5 check 2 (static URLs and the CSP header the
  browser enforces).
- Three workers drawn: D5 check 3 (data and the pure edge-line function),
  plus 4.2's view check.
- The server does not ship: D5 check 4 (distribution and install manifest).
- Vendored bytes match upstream: 4.3's sha256 comparison.
- No agent-facing instructions change, so no live behaviour check (owner:
  no live agent checks).

## Documentation Plan

- `openspec-kit2/README.md`: server section and file table (task 3.2).
- `openspec-kit2/vendor/README.md`: new (task 1.2).
- `.gitattributes`: one line (task 1.2).
- No kit documentation, spec or roadmap change.
