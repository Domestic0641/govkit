# Findings

## Change Review round 1

- **Provenance / coverage:** automatic, from Change Execute; coverage `new`
  (first delivery of this change), so Stage 1 was isolated and read-only.
- **Baseline / result:** reviewed plan `b69660b8`; delivery `036bae8a`.
- **Stage 1:** `paseo-session: contained (pi-reviewer)`. Requested and
  observed `pi-reviewer`, `claude-bridge/claude-opus-5-5`, thinking `low`.
  The helper's repository post-check completed; it cannot detect pushes or
  writes outside the worktree. Output had the required markers and a
  Limitations section, so I treated it as usable.
- **Stage 1 conclusion:** the code matches design D1 word for word, the test
  asserts all three Automated Evidence 1 conditions, scope is minimal, and no
  documentation was required.
- **`skip_specs`:** `true` is still correct. The delivery restores the
  accepted `change-completion` behaviour and adds no spec delta.

### RF-1: Automated Evidence 2 did not fully pass

- **Source:** Stage 1. **Disposition:** confirmed; nonblocking limitation that
  needs an owner decision at Human Acceptance 1. Not a plan change.
- **Facts I checked:**
  - Full inventory: 305 pass, 2 skipped, 1 fail. The one failure is the load of
    `tests/agent-action-runtime.test.mjs`
    (`ERR_MODULE_NOT_FOUND: @earendil-works/pi-coding-agent`).
  - The same file fails identically on base `e09c164b` extracted without this
    change, and the file contains no reference to the rehearsal tool. The
    failure is a missing devDependency, not a regression from the fix.
- **Why it isn't closed:** task 3.1's check says "all pass". Installing
  packages is outside Execute's approved envelope, so the file has never run
  here. Review has no authority to waive the check or edit `tasks.md`.
- **Route:** present to the owner at Human Acceptance 1 with two options:
  accept the limitation (the other 39 rehearsal tests plus the rest of the
  inventory pass, and the file is independent of the change), or approve
  installing dependencies and rerun the file.

### RF-2: Evidence did not name the commits used

- **Source:** Stage 1. **Disposition:** confirmed; record-only gap, corrected
  in `evidence.md` § Review round 1 (this checkpoint).
- **Facts I checked:** the tool and test at `e09c164b` and `b69660b8` are
  byte-identical (`git diff` is empty), so the failing run "from `HEAD`"
  (`b69660b8` at that time) is a run against base. Between `940d8dc8` (where
  Automated Evidence 3 ran) and `036bae8a`, only `evidence.md` changed, so the
  rehearsal result applies to the reviewed head.

### RF-1 resolution

The owner approved installing the dependency ("install the depedneny fine i
dont care"). `npm install` added 128 packages (`node_modules` is gitignored;
the generated `package-lock.json` was removed because it is outside this
change). The full inventory then passed with no failures (see `evidence.md`).
RF-1 is closed; the limitation no longer applies.
