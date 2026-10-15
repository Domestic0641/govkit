# Evidence

Base: `d995264f` (stable reviewed plan). Runtime: Node 22.23.3, Pi `@earendil-works/pi-coding-agent` 0.84.4 (installed into gitignored `node_modules/` from `package.json`), OpenSpec 1.14.1.

## 1.1 Record-qualified check

`.openspec-kit/pi/package/extensions/index.ts`: the retained-binding block keeps the one-outgoing-result branch unchanged. With zero outgoing copies it now accepts only when the local helper `compactedFromRecord` passes design conditions 1–3. The diff touches only that block and the helper; the preceding session, worktree, `entryId`, kernel and source checks are unchanged.

## Automated Evidence 1 — task 1.2

- **Test:** "native compaction of the current state result keeps one record-qualified reminder" (renamed from "native compaction omitting current state blocks rather than trusting the policy alone").
- **Claim:** after compaction, two successive `context` calls each return exactly one GOVERNED reminder and no `osgk.cgf` message, and the counts of `osgk.action`, `osgk.cgf-delivery` and `osgk.cgf-failed` do not change.
- **Command:** `node --test --test-name-pattern "compaction" tests/agent-action-runtime.test.mjs`. **Result:** pass (3/3).

## Automated Evidence 2 — task 1.3

- **Test:** "native compaction fails closed unless the single native record and every other check qualify". It has eight variants, (a)–(h) exactly as in tasks 1.3. Each asserts its setup cardinality, then the `osgk-context-projection-unavailable` notice and a last `osgk-context-binding-changed` failure entry. **Result:** pass.
- **Isolation check (not committed):** with the helper temporarily forced to return `true`, (a)–(e) were accepted and (f)–(h) were still rejected. So (a)–(e) are rejected only by the new predicate, and (f)–(h) by the preceding kernel, source and session checks. The original code was then restored.
- **Unchanged tests:** "continuation cannot silently lose its current validated state result", "current-state binding rejects modified, duplicated or errored outgoing results" and "new validated mode, including uncertain recording, must remain visible rather than old state" pass in the full run below.
- **Limitation (corrected under RF-1):** the eight planned variants were all expressible. The first delivery did not prove three scenario cases; see the RF-1 correction below.

## Automated Evidence 3 — task 1.4

- **Test:** "owner message after native compaction continues the record-qualified state".
- **Claim:** after compaction, the next owner message's `osgk.cgf` projection is for the GOVERNED state and not "Establish Working State". One further `context` call returns exactly one reminder and no failure. **Result:** pass.

## 1.5 Documentation

Rewrote both whole paragraphs, `.openspec-kit/docs/governance-confirmation.md` § "Current-result availability and uncertainty" (first paragraph) and the continuation rationale in `docs/testing.md`, and read each against the ADDED requirement. Neither says unconditionally that the result must remain available or visible. Each states the compaction exception through the single native record, and says that every other loss blocks. Neither paragraph contains links.

## 2.1 Integration

- `node --test tests/agent-action-runtime.test.mjs`: pass 100, fail 0.
- `node --test tests/pi-extension.test.mjs`: pass 11, fail 0.
- `node --test tests/documentation-target-review.test.mjs`: pass 2, fail 0.

## 2.2 Validation

- `openspec validate restore-governance-reminder-after-compaction --strict`: "Change 'restore-governance-reminder-after-compaction' is valid".
- `git diff --check`: clean.

## Observation during execution

Editing `index.ts` changed the loaded source identity in this live Pi session. The extension then failed closed with `osgk-context-projection-unavailable`, and a fresh `./osgk governance.confirm-frame establish` restored the frame. That is existing, intended behavior and unrelated to compaction.

## RF-1 correction (Change Review Stage 1 → Execute)

- **Added variants:** two variants in the Evidence 2 test. **Worktree changed:** `ctx.cwd` is a symlink alias of the fixture. **Delivery entry missing:** the branch read omits the `osgk.cgf-delivery` entries. Both are rejected with `osgk-context-binding-changed` by the preceding binding check.
- **New test:** "uncertain recording after native compaction shows no qualified reminder". With `appendFailure:'after'` for `osgk.action`, `historyRecorded` is not `true` and exactly one record exists. No reminder is shown after compaction.
- **Evidence 3:** now also asserts `## Selected action` `governance.continue-frame`.
- **Results:** focused `compaction` run, pass 4/4. Whole `agent-action-runtime`, pass 101, fail 0. The production code is unchanged, so the `pi-extension` and `documentation-target-review` results above still stand.
- **Remaining limitation:** a state retained with no record at all, after a refused append, is not tested under compaction. Condition 3 rejects it by construction, and variant (a) covers the no-record predicate.

Change Review is stable, and Human Acceptance 1 is recorded in `findings.md`.

## Real-compaction observation

- **Source:** Pi session `01a1400d-ccf0-73a0-95b3-78c575aade57` in the canonical change workspace at `ab4888c3`.
- **Observation:** the append-only session branch contains two Pi `compaction` entries, `5249d8cb` and `2820a35a`. After the first compaction, three later preparations selected `governance.continue-frame` for the original READ-ONLY determination, and the session contains no `osgk.cgf-failed` entry. The agent also reported that the Governance reminder remained available without reconfirmation.
- **Result:** supported within the observed session conditions. Real Pi compaction preserved qualified continuation instead of forcing Establish. This supplements, but does not replace, Automated Evidence 1–3.
- **Limitation:** the delivery records say `providerAcceptance: not-observed`; they do not independently measure provider receipt of each projected reminder.

## Completion

- **Accepted checkpoint A:** `3691d440137907448923a150e2986ec913a235b2`; Human Acceptance 1 is accepted in `findings.md`. Automated Evidence 1–3 passed; the supplementary live observation retains its provider-receipt limitation.
- **Dependency and target T:** `offer-paseo-session-handoffs` landed in published `main` at `9b27ce27f4abe449d034458e3d3e57cdeb65200a`. Its required tip is contained in T.
- **Guards:** exact OpenSpec 1.14.1 preflight, strict change validation, clean canonical placement and direct-eligible GitHub policy passed. The prospective merge is conflict-free and has no roadmap differences. No incoming path links or executable dependencies require replacement; the change's relative document links remain within the archived change.
- **Practice archive:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change restore-governance-reminder-after-compaction --target-ref 9b27ce27f4abe449d034458e3d3e57cdeb65200a --json` returned `passed`, with no affected warning paths.
- **Checkpoint route:** preserve relied-upon A; create one `complete:` descendant C for archive/spec/evidence effects, then a no-fast-forward integration M with parents T and C. Balanced policy permits publication of integrated main. No prior checkpoint is amended.
- **Strategy and retention:** standalone change; no material strategy reconciliation or roadmap write is needed. Paseo workspace `wks_c83a27312c7e7f6f` and its branch/worktree remain retained.

- **Archive result:** `openspec archive restore-governance-reminder-after-compaction --json --yes` succeeded without warnings. Archive: `openspec/changes/archive/2026-10-15-restore-governance-reminder-after-compaction/`; active change removed; one requirement added to `openspec/specs/agent-action-runtime/spec.md`, with no modifications, removals or renames.
- **Post-archive validation:** `openspec validate --specs --strict` passed 23/23; `git diff --check` passed. Existing implementation proof remains unchanged. Integration/publication results are carried by the verified Git merge and remote refs, without a post-merge evidence successor.
