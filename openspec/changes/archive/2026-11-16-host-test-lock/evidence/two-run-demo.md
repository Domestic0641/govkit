# Two overlapping `./osgk-test` runs (2026-11-16)

Run A started, run B started 0.5 s later, both from this worktree, with the fast tier.

Run B output:

```
test-rules: waiting for the host test lock held by /home/ubuntu/.paseo/worktrees/2zzjpg1o/host-test-lock (change/host-test-lock) since 2026-11-16T17:55:30.984Z
test-rules: waited 2 s for the host test lock
...
test-rules: lane: 2.1 s of 15 s budget, 30 s timeout
```

Run A lane: 2.1 s. Run B waited 2 s yet its lane total is 2.1 s, so the wait is excluded. Run B exited 0; run A (backgrounded) reported 0 failures.
Limit: the wait here is short because the fast tier is quick.
