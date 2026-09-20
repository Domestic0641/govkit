## 1. Native Windows baseline (before any source change)

- [x] 1.1 Capture the frozen pre-fix baseline on a native Windows host from the change base commit: the updater's release acquisition/upgrade path, the same path with `gh` made unresolvable, and the documented Pi compatibility command. Record sanitized commands, outputs, results, host class, `tar` resolution and version, and Node and `gh` versions in the change's `evidence.md`.
- [x] 1.2 Verify the baseline against the frozen decision rule and record whether it is supported, contradicted, or inconclusive. Stop before any source change and return for reassessment if it contradicts the packet.

## 2. Updater launch-failure classification

- [x] 2.1 In `.openspec-kit/bin/osgk-updater.mjs`, inspect the command runner's spawn error and raise one unavailable-tool result carrying the underlying launch error code; keep caller-specific codes for genuine non-zero exits and keep tolerant callers unchanged.
- [x] 2.2 Add focused cases in `tests/osgk-updater.test.mjs` for the missing-command branch, the non-zero-exit branch, and an unchanged tolerant caller.

## 3. Extraction fallback

- [x] 3.1 Add the ordered extraction attempts — today's invocation, then GNU-compatible arguments with forward-slash paths after the first invocation launched but rejects the Windows operands — behind one helper with an injectable attempt runner.
- [x] 3.2 Keep `validateArchiveListing` on the successful listing, keep existing failure codes and diagnostic facts for genuine failures, and report a total launch failure as the unavailable tool.
- [x] 3.3 Add focused cases in `tests/osgk-updater.test.mjs` for first-attempt success with unchanged arguments, fallback success, total launch failure, and retained archive-safety checks.

## 4. Pi compatibility preflight

- [x] 4.1 Replace the entry check in `.openspec-kit/bin/pi-compatibility-preflight.mjs` with `fileURLToPath(import.meta.url)`.
- [x] 4.2 Add the bounded `pi` launch fallback after a direct-spawn `ENOENT`: resolve `pi` without emitting a preflight failure, invoke a resolved Windows command script through the kit's existing `ComSpec` boundary and a native executable or POSIX launcher directly, and preserve the existing unavailable result when nothing can launch.
- [x] 4.3 Extend `tests/pi-isolated-review.test.mjs` for the entry command, the fallback boundaries, the `ComSpec` invocation of a resolved command script at the spawn seam, and unchanged outcomes where `pi` already resolves; run the documented command as a real child process and record its output and exit code.

## 5. Documentation

- [x] 5.1 Revise the prerequisite and download-and-extract passages in `.openspec-kit/docs/install-or-upgrade.md` so they state the archive-extraction requirement and the GNU/MSYS and missing-`tar` cases accurately.
- [x] 5.2 Re-read the revised passages against the implemented behavior and run the documentation link and anchor group.

## 6. Validation and evidence preparation

- [x] 6.1 Run the affected integration test groups and the fast structural group; confirm existing test expectations are unchanged.
- [x] 6.2 Run strict OpenSpec validation and `git diff --check`.
- [x] 6.3 Prepare the concrete post-fix Windows comparison steps and the sanitized evidence inputs as part of the change's evidence record.
