# Design: framework-server-read-only

## Context

`openspec-kit2/bin/framework-server.mjs` (637 lines) serves one page built
from `framework.md`. It refuses every non-GET `/api` request (line 69) but
keeps the old editing server and page behind that refusal. `check-server.mjs`
is its smoke test. `openspec-kit2/` is non-normative and outside
`.openspec-kit/distribution.txt`.

## Decisions

### D1. GET only, on every path

The request handler answers GET (and HEAD, which Node maps to the GET
handler's headers) and refuses every other method on every path with
`405 {error: 'read-only'}` before routing. Removed: the `x-build` 409 check,
the `body()` reader, the POST, PUT and DELETE branches, `write()`,
`rename()`, `cleanAction`, `cleanItem` and anything else used only by them.
The `/api/data` response keeps the fields the read-only page reads; fields
used only by editing (for example `fields`, `stepTypes`, `stepParts`,
`refKinds`, `modes`, `kinds`, `preambles`, `fw`) are dropped when the page
no longer reads them. `ID` stays only if a read path uses it.

### D2. One read-only page

The page keeps its read-only views: flowchart, card (read, and "Rendered"),
catalogues, table, templates, preamble, `/kit` file pages. Removed:

- `MODE`, `RO`, `FW` and every branch that is false when the mode is
  `framework` (the drafts mode, the Draft / framework.md / Side by side
  comparison, `mergeFw`, `data.drafted`, the "with framework.md's undrafted
  actions" option, the `.only-rw` / `.only-ro` text, `.cmp*` styles);
- the editing card (`cur`, `collect`, `rerender`, `stepRow` editors,
  `infoRows` selects, add / delete / save buttons, `changed`, `dirty`, the
  `window.fetch` wrapper that adds `x-build`, the "Add action" prompt);
- every `fetch` with a method other than GET.

Where an editor and a read-only renderer exist for the same thing, the
read-only renderer stays. The executor keeps behavior of the read views
unchanged except for the removed options and the new worker arrows.

### D3. Vendored libraries

- `marked@12.0.2` file `marked.min.js` (UMD, sets `window.marked`), and
  `mermaid@11.17.2` file `dist/mermaid.min.js` (UMD, sets `window.mermaid`).
  The ESM mermaid build splits into chunk files; the UMD file is one file,
  so the page's `import mermaid from '…esm…'` becomes a classic
  `<script src="/vendor/mermaid.min.js">` and the module uses
  `window.mermaid`.
- Fetched with `npm pack marked@12.0.2 mermaid@11.17.2` into a new empty
  temporary directory. `npm pack` checks each tarball against the registry's
  `dist.integrity`; the executor also records each tarball's sha512 beside
  the registry value (`npm view <pkg>@<v> dist.integrity`). Files are
  extracted without running any package script.
- Layout: `openspec-kit2/vendor/marked.min.js`, `vendor/mermaid.min.js`,
  `vendor/LICENSE-marked.md` and `vendor/LICENSE-mermaid` (each package's
  own licence file, unchanged), and `vendor/README.md` naming each package,
  version, source file path in the tarball, registry integrity and the
  refresh command.
- The server serves `GET /vendor/<name>` only for names in a fixed list,
  with `application/javascript` or `text/plain` content types; any other
  name is 404.
- The `/kit` page uses `/vendor/marked.min.js` too. After the change no
  served page contains `http://` or `https://` in a `src` or `href`, other
  than links that are page content (for example Markdown links rendered on
  click; none are fetched on load).

### D4. Worker arrows

A pure module `openspec-kit2/bin/lib/worker-edges.mjs` exports
`workerEdges(doc)` returning `[{from, to, via}]`:

- for each action and step with a non-empty `invokes` naming an action,
  `{from: action.id, to: step.invokes, via: 'invokes'}`;
- for each action whose `Isolation` field starts with `by review.isolation`,
  `{from: action.id, to: 'review.worker', via: 'reviewer dispatch'}`.

Duplicates are merged. `/api/data` returns it as `workers`. `draw()` adds
one dotted arrow per edge (`-.->` with label `invokes` or
`reviewer dispatch`, styled apart from re-routes), and the worker's
return is not drawn separately. The field name the parser gives the
Isolation value is read from the parsed document (`a.fields.Isolation`);
if the parser names it differently, the executor uses the parser's name
without changing the parser. If `framework.md` names no worker through
`Invokes` for one of the three, the executor stops and reports it (the
change does not edit `framework.md`).

### D5. Tests in `check-server.mjs`

Added to the existing smoke test, which already starts the server:

1. Refused writes: PUT, POST and DELETE on `/api/data`, `/api/action/x` and
   `/` each return 405, and `framework.md`'s bytes are unchanged afterwards.
2. No outside URL: the bodies of `/` and `/kit?path=AGENTS.md` contain no
   `src=` or `href=` or `import` whose value starts with `http:`, `https:`
   or `//`; each `/vendor/` file the page names returns 200.
3. Three workers: `/api/data`'s `workers` has an edge into each of
   `research.execute`, `execute.worker` and `review.worker`, and the page
   source contains the code that draws `workers` (a check that `draw`
   reads `data.workers`).
4. Distribution: no line of `.openspec-kit/distribution.txt` matches
   `openspec-kit2` or `framework-server`, and no pattern in it covers
   `openspec-kit2/bin/framework-server.mjs` or `openspec-kit2/vendor/`.

These are cheap checks of a stable machine interface (HTTP status, URLs,
JSON); no testing guide is needed.

## Risks

- Removing editing code may break a read view that shared a helper. The
  executor loads the page in a headless check when one is available, or
  otherwise reviews `draw`, the card, catalogues, table and templates code
  paths by reading, and records which was done.
- mermaid UMD size (~3 MB) enters the repository. Accepted: it is the price
  of no outside request.

## Out of scope

`framework.md`, `bin/render.mjs`, action commands, gateway and vps-infra,
restarting the served copy.
