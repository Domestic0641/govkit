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
  licence file into `openspec-kit2/vendor/` under the D3 names; write
  `openspec-kit2/vendor/README.md` (package, version, source path,
  integrity, refresh command). Record the commands and integrity values in
  `openspec/changes/framework-server-read-only/evidence.md`.

## 2. Server and page

- [ ] 2.1 Add `openspec-kit2/bin/lib/worker-edges.mjs` per D4.
- [ ] 2.2 In `framework-server.mjs`: refuse every non-GET request with 405
  before routing; remove the write handlers and their helpers (D1); add the
  `GET /vendor/<name>` fixed-list route (D3); return `workers` from
  `/api/data` (D4); update the header comment.
- [ ] 2.3 In the page: remove the editing UI and drafts-only branches (D2);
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
- [ ] 4.3 In `evidence.md`, give the owner the restart command for the
  served copy (from vps-infra's registration
  `openspec-governance-kit/framework`); do not run it.

## Evidence and Acceptance Plan

- Every non-GET refused; write handlers and editing page removed: D5 check
  1 and a grep for `POST|PUT|DELETE|x-build|contenteditable|<input` in the
  server file showing only the refusal and read-only controls.
- No outside request: D5 check 2.
- Three workers drawn: D5 check 3, plus 4.2's view check.
- Distribution excludes the server: D5 check 4.
- No agent-facing instructions change, so no live behaviour check (owner:
  no live agent checks).

## Documentation Plan

- `openspec-kit2/README.md`: server section and file table (task 3.2).
- `openspec-kit2/vendor/README.md`: new (task 1.2).
- No kit documentation, spec or roadmap change.
