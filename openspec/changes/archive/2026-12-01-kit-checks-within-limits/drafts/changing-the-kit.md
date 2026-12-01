Section replacement for `.openspec-kit/docs/changing-the-kit.md`, "## Testing the edited copy": replaces its first bullet only. Task 5.2 applies it. `<N>` is the full-run time measured by task 6.1, rounded up to the minute.

- `node .openspec-kit/bin/check-all.mjs --changed` runs only the check groups
  that cover the files you changed, in parallel; use it while you work. Add
  `--list` to see the selection first. A kit file with no entry in
  `bin/check-map.json` runs every checker, so add the entry with the file.
  `node .openspec-kit/bin/check-all.mjs` with no selection runs every checker
  (about <N> minutes); the pre-integration check runs it at completion. Every
  group has a budget in `bin/check-limits.json`
  ([`docs/testing.md`](../../../docs/testing.md#kit-check-limits-and-the-changed-files-run)).
