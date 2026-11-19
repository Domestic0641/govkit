# Design gaps found while building the v2 session

Change `v2-session-and-test-environment` (roadmap item C3a). Each entry is a
case the adopted design text does not settle. The tool takes the interim
behaviour below and does not invent an answer. The entries are in the form
of C2's (`openspec/changes/archive/2026-11-18-build-ledger-layer/design-gaps.md`).
A suggested destination is a suggestion only.

Short names: K is `openspec-kit2/`, F is `K/framework.md`, S is the
session interface's later item, HA is `K/docs/harness-adapters.md`.

## G1. Where the installation's adapter setting is kept

- **Passage:** F, command `session`, "A session's reference" ("a text that
  the adapter issues"), and F's statement that which adapter is used is "a
  setting of that installation"; design D7.
- **Case:** F does not say where the setting is kept, so no command can
  read it.
- **Interim behaviour:** the adapter is detected:
  `K/bin/lib/session-adapter.mjs`, `caller()`, takes Paseo when
  `PASEO_AGENT_ID` is set and Pi alone when only `PI_SESSION_ID` is set.
  `session read` and `find` always ask Paseo for a session's state (through
  `OSGK_PASEO_CLI` or `paseo` on `PATH`), so from a shell outside any
  session they still read Paseo's sessions.
- **Suggested destination:** S, with the install's settings (F, `kit-update`).

## G2. A session that has stored no state

- **Passage:** F, command `session`, "`read`" and "`find`" ("A session that
  has committed nothing yet is listed only when the adapter can list
  sessions by their stored label").
- **Case:** a session that was started without the kit's `start` and has
  never written a label has no `osgk.session` entry, so its label, profile
  and starting session cannot be read, and its Pi session file cannot be
  told apart from others in the same folder.
- **Interim behaviour:** `session read` reports the label as none and the
  record as `not found: the session has stored no state`, and takes the
  starting session from Paseo's parent where Paseo has one
  (`K/bin/session.mjs`, `readSession`). `find` lists such a session only
  when Paseo lists it by the label copy.
- **Suggested destination:** S, where `start` stores the state at the start.
