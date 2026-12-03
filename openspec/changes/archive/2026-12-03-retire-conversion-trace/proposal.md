## Why

When the kit was rebuilt (the conversion, roadmap items M1 to M3), it kept a map from every sentence back to the old kit: placement tables, frozen reference copies of the old text, a tool and a check on every run. The conversion is finished and git history keeps all of it, but every change that rewrites a kit sentence still has to update the map: in change `fewer-mechanical-steps` that cost one blocker, two tasks, part of a third and one review finding (follow-up `2026-12-02-retire-cutover-trace-tables`). This is item 18 ("Retire the conversion trace system") of idea `action-framework`'s sequence, delivered before the items that edit cards, so none of them pays the upkeep (the intent's done item 2), with every owner stop, review and record kept (done item 5).

## What Changes

- Remove `.openspec-kit/trace/`, `.openspec-kit/reference/` and `bin/trace.mjs`.
- Remove every test and check of them: the `trace` checker of `check-all` and its time limit; the placement-tables, known-answer and reference-copy checks of `check-framework`; the two `trace.mjs owner` assertions of `check-execute`; their entries in `check-map.json`; and the `trace/` and `reference/` names in the install-list check's maintenance pattern and its test.
- Remove the 13 "Original and placement" paragraphs from `framework.md`, and reword the 60 Kit source notes that point into `reference/` to name the commit where the copies last existed.
- Add one short history note to the kit README naming that commit, with a `git show` example; update the README's file table and its note on old paths, and the documents that mention the trace (`card-weight.md`, `action-schema.md`, `placement-model.md`, `docs/README.md`, `docs/documentation-map.md`).
- Kept: `bin/lib/trace-table.mjs` and its tests, which check the trace table of an idea's closing disposition, a live feature unrelated to the conversion.

The check run is not materially faster: the trace check takes under a second of about 1,460 seconds. The gain is the upkeep removed from every kit edit.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `distribution-boundary`: the requirement "Maintenance content stays outside the payload" and its scenario stop naming the trace and reference copies, which no longer exist. A manifest line naming a removed path is still refused, as a path that does not exist.
- `governance-framework`: the scenario "Old source pointer" names the kit README's note on the cutover instead of the deleted trace page; behaviour unchanged.

## Impact

- `.openspec-kit/trace/`, `.openspec-kit/reference/`, `.openspec-kit/bin/trace.mjs` (removed).
- `.openspec-kit/bin/check-all.mjs`, `check-framework.mjs`, `check-execute.mjs`, `check-map.json`, `check-limits.json`.
- `.openspec-kit/framework.md`, `.openspec-kit/README.md`, `.openspec-kit/docs/card-weight.md`, `.openspec-kit/docs/placement-model.md`, `.openspec-kit/schema/action-schema.md`, `docs/README.md`, `docs/documentation-map.md`, `tests/osgk-release-bundle.test.mjs`.
- `openspec/specs/distribution-boundary/spec.md` and `openspec/specs/governance-framework/spec.md`, through deltas.
- Nothing installed in projects changes; no session reads any removed text.
