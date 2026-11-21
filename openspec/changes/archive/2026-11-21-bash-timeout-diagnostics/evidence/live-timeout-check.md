# Live timeout check (task 3.2)

Linux host, `pi 1.5.2` print/json mode in this worktree (kit extension loaded from `.pi/extensions/osgk.ts`), model `claude-bridge/claude-sonnet-5-5`, bridge `pi-claude-bridge@0.12.0`, `--tools bash`, no Windows host. Raw session JSON was kept outside the repository (`/tmp/btd-live/`); excerpts of the returned tool error:

1. `sleep 130`, no `timeout` argument sent by the model:
   `The Bash time limit was 120 seconds (applied by the provider or another extension). No confirmation attempt was discovered; the command reached its Bash time limit and was not interrupted by the owner. Do not rerun it: …` with diagnostic `"timeoutSeconds":120,"timeoutSource":"injected"`.
2. `sleep 10`, `timeout: 3`:
   `The Bash time limit was 3 seconds (set by the call). No confirmation attempt was discovered; …` with diagnostic `"timeoutSeconds":3,"timeoutSource":"call"`.
