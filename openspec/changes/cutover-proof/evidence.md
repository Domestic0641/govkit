# Evidence: cutover proof (item C7a)

Entries are recorded under their task numbers as execution goes. The summary for the owner is written last (task 9.2). `K` is `openspec-kit2/`.

## 1.1 The `2>&1` wording (Automated Evidence 8)

- **Change:** `K/bin/lib/output-check.mjs` `outputCutLine` now ends "Run it again plainly, with no pipe and no redirect to a file (a plain 2>&1 is fine): ./osgk …". `K/schema/action-schema.md` §8b's standing-line sentence gains "(a plain `2>&1` is fine)". `PLAIN_LINE` and `delivery.mjs` (the parts text) are unchanged.
- **Where the cases went:** the plan's D20 table names `check-interface`, but the output check's cases (`outputCases`, group 4) live in `check-actions`. They went beside the existing ones. A plain `2>&1` is not refused for a start, a `--part` call or a route; `2>&1 | head -3` is still refused for each, the refusal says "a plain 2>&1 is fine", and nothing changes. The existing refusal-line expectations in `check-actions` were updated to the new text.
- **Result:** `node K/bin/check-actions.mjs 4` ok, including the unchanged byte-for-byte parts test. `node K/bin/trace.mjs check`: 0 problems.
- **Trace:** `action-schema.md` is outside `trace.mjs`'s scope (its tables cover F's actions, rules, topics and facts), so no row changes; `trace.mjs check` is the proof.

## 1.2 Group 1 checkers

`node K/bin/check-all.mjs`: 9 checkers, no failures, 378 s on 4 cores (baseline at the base: 377 s, no failures). `node K/bin/trace.mjs check`: 0 problems. Committed as group 1.
