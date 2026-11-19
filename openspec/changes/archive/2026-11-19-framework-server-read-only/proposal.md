# Proposal: framework-server-read-only

## Why

Roadmap `action-framework`, item **C9 "The front end stays read-only"**
(main at `f9c466b70`). The owner decided on 2026-11-18 that
`openspec-kit2/bin/framework-server.mjs` is read-only and does not ship to
projects. The server already refuses every non-GET `/api` request with 405,
but it still holds:

- the write handlers (POST, PUT and DELETE, the `x-build` 409 check) behind
  that refusal, which can no longer be reached;
- the page's editing UI (inputs, add, delete and save buttons) and the
  branches that ran only in the retired drafts mode (`/drafts`,
  `/api/drafts`, the comparison view);
- `marked` and `mermaid` loaded from `cdn.jsdelivr.net`, so the page makes
  outside requests;
- a flowchart that draws routes only, so the three workers
  (`research.execute`, `execute.worker`, `review.worker`) show no arrow
  (conversion `HANDOFF.md` item 44 (a)).

C9 must land before C7 makes `framework.md` normative, so that no edit
bypasses the change process.

## What changes

- Remove the server's write handlers and the page's editing UI and
  drafts-only branches. The server answers GET only; every other method on
  any path is refused with 405.
- Vendor `marked@12.0.2` and `mermaid@11.17.2` (single-file browser builds)
  with their licence files under `openspec-kit2/vendor/`, fetched with
  `npm pack` so npm checks each tarball's registry integrity. The server
  serves them from `/vendor/`; the page and the `/kit` page make no outside
  request.
- The flowchart draws an arrow from each step whose `Invokes` names a worker,
  and from `review.planning` and `review.delivery` to `review.worker` (the
  reviewer dispatch, from their `Isolation: by review.isolation` field).
- `check-server.mjs` gains checks: non-GET refused (PUT, POST, DELETE on
  `/api/...` and on `/`), no outside URL in any served page, the three
  workers have an incoming arrow in the flowchart source, and
  `.openspec-kit/distribution.txt` leaves `openspec-kit2/` out and
  `openspec-kit2/install-manifest.txt` leaves the server and `vendor/` out.
- `.gitattributes` marks `openspec-kit2/vendor/**` as `-text` so the
  vendored bytes stay identical to upstream.
- `openspec-kit2/README.md` describes the read-only server and the vendored
  libraries.

## Non-goals and boundaries

- Not touched: `openspec-kit2/framework.md`, the renderer
  (`bin/render.mjs`) and the action commands; W3 runs alongside.
- No gateway, Cloudflare or `~/Dev/vps-infra` change. Sign-in stays at the
  gateway.
- Restarting the served copy at `framework.donorinsight.org` is outside the
  change; the final report gives the command.
- No live agent checks: the change alters no agent instructions.
- `framework.md` line 24 ("Edit in the browser") becomes stale; it is
  recorded as a follow-up for the next change that edits `framework.md`.
- Local delivery only (no push or publication by this change).

## Specification impact

`skip_specs: true`. `openspec-kit2/` is non-normative and outside the release
payload; no accepted spec in `openspec/specs/` describes the framework
server, and every accepted behavior contract is preserved.

## Origin and packet scan

- Roadmap trace: `roadmaps/action-framework/roadmap.md`, item C9 (Status
  Proposed; dependencies C1 and W2 recorded there). Conversion
  `roadmaps/action-framework-conversion/workspace/HANDOFF.md` item 44 (a).
- Improvement packets: scanned `improvements/`; none concerns the framework
  server. None used; none changed.
- Duplication check: clear (source session, before launch).

## Confirmed meaning

Confirmed by the owner with "approve" in the source session (Pi session
`01a1f586-80ef-75f2-8fa2-60d0a8f2493d`): the scope above; vendoring at exact
versions with licences through an npm integrity-checked download; the four
`check-server` tests; skip_specs; local delivery; the model overlay
(planner Opus 5.5 low, plan reviewer Opus 5.5 medium, executor Sonnet 5.5
medium, change reviewer Opus 5.5 low); execution automatic after a stable
Plan Review.

Baselines: the smallest complete outcome is C9's own real-use proof; no
item C9 part is dropped. Retained complexity: a `/vendor/` route (needed to
serve the libraries without an outside request). Rejected: a bundler or
`package.json` dependency (no build step exists in `openspec-kit2/`), and
vendoring mermaid's ESM build (it splits into many chunk files; the UMD
`mermaid.min.js` is one file).
