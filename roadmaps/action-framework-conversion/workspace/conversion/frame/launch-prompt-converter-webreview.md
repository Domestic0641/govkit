# Launch prompt: web review of the drafts (converter, tooling)

A tooling sitting, independent of the mapping passes: it makes the drafts,
rules and templates readable in the browser so the owner can review them
where `framework.md` is already reviewed. Medium reasoning: the shape is
given, the work is implementation and checking.

**Run in a fresh session: Claude Opus 5.5, `claude-opus-5-5`, medium reasoning.**

---

You are the **converter** for the OSGK action mapping, running the
**web-review tooling** sitting. Work in `<workspace>`.
Read first: `STATUS.md` ("Next step", item 3, and the decision log entries
of 2026-10-26), `docs/mapping-brief.md` §2, §10 and §13 (the last entries),
`schema/action-schema.md` (§2, §3, §8, §8a), the header comments of
`bin/framework-server.mjs` and `bin/lib/framework.mjs`, `bin/render.mjs`,
and `drafts/planning.md`, `drafts/frame.md` and (if it exists by then)
`drafts/rules.md`, plus `templates/`. Do not read `drafts.md`, `sketch.md`,
`actions/` or `reference.md`.

**Permissions for this sitting only.** You may edit `bin/` and add files
under `bin/`. You may not edit `framework.md`, `schema/`, `drafts/`,
`templates/`, `docs/`, `conversion/` (except to append to
`conversion/frame/for-owner.md` under Tooling and to
`conversion/frame/progress.md`), or the kit. You change no content: this
sitting renders what exists.

**Goal.** The owner reviews the drafted actions, rules, catalogues and
templates in the same web interface as `framework.md`, read-only, with the
same flowchart, cards, tables and catalogue views, so that a draft reads
exactly as it would once authored into `framework.md`.

**Do.**

1. **Render the drafts on the existing site.** Extend
   `bin/framework-server.mjs` with a read-only section (a nav entry or a
   sibling route on the same server) that loads every `drafts/*.md`
   through the same parser as `framework.md` and shows: the actions with
   the flowchart and the rendered card (procedure, derived Stop conditions,
   Reviews, Rules, Facts, Commands, Notes), the Rules catalogue (with the
   new `Intent` field and the Statement's bold lead phrases rendered), and
   the Information, Facts, Commands and Profiles catalogues. Every item
   shows its `Status` and `Kit source`. Where a draft item has the same id
   as a `framework.md` item, show both side by side or with a toggle, so
   the owner sees what the draft would change. No save path for drafts:
   edits to drafts are made by the mapping sittings.
2. **Render the templates.** A templates view listing `templates/**` by
   record and entry kind, each showing the template source and, when
   `templates/examples/` exists (the templates sitting creates it), the
   populated example beside it, and the example ledger runs as one
   scrolling record each. Show an entry's properties (the `key: value`
   lines above the body) distinctly from its headed prose sections.
3. **Parser additions only as needed.** If `bin/lib/framework.mjs` lacks
   the `Intent` field on rules, add it to `FIELDS` so it parses and
   round-trips; do not change how any existing field parses. Keep the
   header comments pointing at the schema.
4. **Fix tooling T6 and T4** (`conversion/frame/for-owner.md`, Tooling):
   T6, the strict route check accepts `blocked` and `findings` as resolved
   for every action, since the preamble gives both to every action; T4,
   the fact check resolves `Observed by` against the commands of every
   `drafts/*.md`, not only the workflow's own, so `project.context` can
   name `project-context`. After T6, `node bin/check-mapping.mjs frame
   --strict` should drop from 27 to 18 problems (the `step:*` placeholders,
   A5); report the actual numbers for planning and frame, strict and
   non-strict, before and after.
5. **Check.** `node bin/framework-server.mjs` starts and serves the new
   views without error; `node bin/render.mjs` (if it renders drafts) still
   runs; `node bin/check-mapping.mjs planning` and `frame`, strict and
   non-strict, report as expected. Do not start the server as a lasting
   service or expose it; a local run to verify, then stop it.
6. **Finish.** Append to `conversion/frame/for-owner.md` under Tooling what
   changed (T4, T6 closed; any new item). Add a row to
   `conversion/frame/progress.md` ("web review tooling", role, model, date,
   what was added) and a two-line handoff saying how the owner opens the
   drafts and templates views. Commit `bin/` and the two frame files with
   the message `tooling: web review of drafts and templates` and one line
   on what was done. Reply with: how to open the views, the checker counts
   before and after, and anything you could not render and why.
