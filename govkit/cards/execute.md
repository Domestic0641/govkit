## execute · Build and verify the slices

**Goal:** Deliver the plan's slices, pass fast tests and structural checks after each slice, and hand off a clean diff to delivery review.

**Which path to use:**
- **In-context (work directly here):** 1–3 cohesive slices or `complex` work where warm context avoids hand-off loss. Verify fast tests and structural checks and commit a green checkpoint after each slice.
- **Delegated:** `govkit advance <name>` hands over the one worker task left, or starts the loop by itself when two or more are left.
- You may switch remaining slices from in-context to delegation at or below `strong-executor` without asking, as long as approved meaning is unchanged.

**While building:**
- Safe adjacent edits carry on and are shown to delivery review; stop only on protected surfaces, unsafe paths, or unapproved always-ask actions.
- When a task comes back partly done or blocked, settle its findings. If its approach was sound, run `govkit hand <name> --unit tasks --tasks <n> --direction "<what to do next>"`: the same worker continues, or a fresh one if it cannot be reopened. If the approach was wrong, add `--fresh` and say what to do instead. With nothing to add, run `govkit advance <name>`.
- On delivery findings, fix only what the finding names.
- Run affected proofs once (never rerun a failure hoping it passes), then run `govkit advance <name>`.

**Rules:** `govkit rule workers`, `findings`, `follow-ups`.
