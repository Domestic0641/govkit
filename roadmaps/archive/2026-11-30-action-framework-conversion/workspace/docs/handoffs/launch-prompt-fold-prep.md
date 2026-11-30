# Launch prompt: fold preparation (step 1 of moving osgk-design into the kit)

Model: Claude Opus 5.5, medium. Fresh session. Working directory
`<workspace>`.

---

You are preparing the `osgk-design` workspace to be imported into the OSGK
kit repository as `openspec-kit2/`. This is step 1 of 5. Step 2 (a roadmap
in the kit), step 3 (the governed "bootstrap openspec-kit2" change, which
does the import) and the later steps are NOT yours. Do not touch
`<kit>` except to read it where named.
The kit repository is public on GitHub, so everything you leave in the
working tree here must be safe to publish.

Read only: `HANDOFF.md`, `docs/kit-roadmap-draft.md`, `README.md`, the
"Next step" section of `STATUS.md`, and the files each task names. In the
kit, read only `.openspec-kit/distribution.txt` and the first 60 lines of
`roadmaps/cli-agent-actions/roadmap.md`.

## Owner decisions (2026-10-27), recorded by this sitting

1. **Method:** group A (conversion) keeps the full mapping method: three
   sittings per workflow in the brief §9 compressed shape, a mapping row for
   every kit statement, an independent audit. A step is simplified only
   where an audit shows it added nothing. Model choice is set per sitting
   type: Fable 5.1 or Opus 5.5 at high effort for distiller and drafting
   work, Opus 5.5 at high effort for audits, and Opus 5.5 at medium effort
   for converter, propagation and hygiene work.
2. **Location:** the workspace is imported into the kit as `openspec-kit2/`.
   It is non-normative and outside the release payload, which is fixed by
   `.openspec-kit/distribution.txt`.
3. **Relationship:** the new roadmap supersedes `roadmaps/cli-agent-actions/`.
   Carry over its completed foundation (item 1, confirm-governed-frame) and
   its evaluation capability (native session reader, behaviour evidence) as
   inputs, not as open items.
4. **Fold order:**
   1. this preparation;
   2. the roadmap, developed in the kit through `osgk-roadmap-develop`;
   3. the bootstrap change as the roadmap's first item: the import, the
      README, the `AGENTS.md` and `docs/README.md` pointers, and a check that
      the release payload is unchanged;
   4. the A2 hygiene and the other items, in the kit;
   5. this repo archived read-only.

   The bootstrap change decides whether the import keeps history, rewritten
   first, or is squashed. Leave history alone here.
5. **`inbox/`** comes along, sanitized like everything else.

## Tasks

1. **Roadmap draft:** edit `docs/kit-roadmap-draft.md`.
   - Replace the open method decision in group A with decision 1.
   - Add a "Location" paragraph (decision 2).
   - Add a "Supersedes" paragraph (decision 3). It names what carries over
     from `cli-agent-actions` and says that roadmap's Item 2 (Change Initiate
     preparation on the old layer) is not pursued.
   - Move A5 first and rename it "Bootstrap `openspec-kit2/`", with the
     scope and verification listed in decision 4. Update the order and
     dependencies list to match.
   - Mirror these edits in `HANDOFF.md` wherever it states the method as
     open or names the location differently.
2. **Sanitize:** make the working tree publishable.
   - Replace the tailnet address `<host>` and the public host
     `<public-url>` everywhere. In usage text use
     `<host>` / `<public-url>`. In `bin/` use a default of `127.0.0.1` with
     `--host` still accepted.
   - Grep for other private detail: tailnet names, `*.ts.net`, emails,
     tokens, keys, private repo URLs, and Windows host names or paths.
     "Password reset" in `docs/roadmap-as-idea.md` is an example, not a
     secret.
   - Read the three `inbox/` files, the `out/` files and `docs/handoffs/`
     for the same, and fix what you find.
   - If something can't be made safe by editing, list it for the owner. Do
     not delete it.
3. **Paths:**
   - **`bin/`:** every hard-coded `<workspace>` or
     `../openspec-governance-kit` becomes relative. The workspace root
     resolves from the script's own location. The kit root comes from
     `--kit`, then `OSGK_KIT`, then a default that works both here (`../openspec-governance-kit`)
     and inside the kit as `openspec-kit2/` (the parent directory). Document
     this in `README.md`.
   - **Historical text** (launch prompts, audits, handoffs, conversion
     briefs): replace the prefix `<workspace>` with
     `<workspace>` and `<kit>` with
     `<kit>`. Do this mechanically, in one pass, and change nothing else in
     those files.
   - Afterwards, `grep -rI <home>` (excluding `.git`) must return
     nothing.
4. **README:** add a short top section to `README.md` saying this workspace
   becomes `openspec-kit2/`, which is non-normative and not shipped, and
   pointing to `HANDOFF.md` and the roadmap draft.
5. **STATUS.md:**
   - Add one decision-log entry dated today, recording decisions 1–5.
   - Point "Next step" to step 2: the owner runs `osgk-roadmap-develop` in
     the kit, with `docs/kit-roadmap-draft.md` and `HANDOFF.md` as input.

## Rules

- Change no design meaning in `framework.md`, `drafts/`, `schema/`, ledgers
  or mapping files. Sanitizing and path edits only.
- Do not edit or rewrite git history, do not push, and do not start
  servers or agents.

## Checks

Run each check before and after your edits:

- `node bin/check-mapping.mjs <w>` and `--strict` for planning, frame and
  change. Expected unchanged: planning 0/0 with 26 warnings, frame 0/1,
  change 0/23.
- The `framework.md` check. Expected: 0 problems.

Also run:

- `node bin/framework-server.mjs --port 8799` briefly on `127.0.0.1`. Fetch
  `/api/drafts` once, then stop it.
- Run the step 2 grep, the step 3 `<home>` grep, and the step 2 grep
  again from a copy of the tree placed at `/tmp/foldtest/openspec-kit2/`,
  with `--kit` unset. This proves the relative paths work.

## Finish

- Commit with the message "fold preparation: roadmap draft, sanitizing and
  relative paths (distiller)".
- Tag the commit `osgk-design-final`.
- Reply with:
  - the edit counts per file group;
  - every sanitize hit and what you did with it;
  - anything left for the owner;
  - the check results.
