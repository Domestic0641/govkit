# Host environment

## Windows hosts through MCP

This Linux host can reach three Windows machines through MCP servers:

- `rdp`: Windows Server 2016 (RDP host).
- `work-laptop`: Windows 11 work laptop. It may be asleep or offline.
- `home-laptop`: Windows home laptop. It may be asleep or offline.

These servers do not start with a session. When a task needs one, call
`windows_host_connect` with the host name (for example `windows_host_connect("rdp")`)
in the session that needs it, then reach its tools through codemode as server
`mcp__<host>`. Connecting is not approval; the first tool call on the host still
asks the owner. Never add these hosts to any `mcp.json`, and never create,
commit or merge `.pi/mcp.json` yourself.

### Linux first

Do as much of the development work as possible here on the Linux VPS host:
editing, building, testing and debugging. Use a Windows host only for the
steps that genuinely need it, and keep those steps as few and as small as
possible.

Plan the Windows steps up front. Include in your plan exactly which actions
must run on which remote host and why, and ask the user to approve them as
part of approving the plan. Don't add remote actions later without asking.

For projects that use the OpenSpec Governance Kit (OSGK), Windows host actions
belong in the governed plan, so the user approves them with the change's
protected meaning. Don't run a Windows host action that the approved plan
doesn't include. Where you list the actions depends on the kit version:

- Kit v2, the action framework (the project has `.openspec-kit/framework.md`):
  list each Windows step in the design's effect envelope, with its host, kind,
  targets, limits and stop conditions, and give it a task with its
  verification. A step outside the approved envelope changes the meaning, so
  it goes back to the user for approval before it runs.
- Kit v1 (the project has `.openspec-kit/distribution.txt` or `osgk-*`
  skills): list the steps in the change's planned tasks and verification, and
  put new ones through the project's governed update path first.

### Permission

A project hosted here may ask the user for permission to carry out
RDP-specific or work-laptop-specific actions, but only as part of its already
approved scope of work. The approval normally comes with the plan, as above.
If it doesn't, then before the first Windows action:

- name the host, what you will run or copy, and why the approved work needs it;
- wait for the user's explicit approval;
- if the server is not available in this checkout, ask the user to enable it
  rather than working around it.

Where the Pi approval extension is installed, the owner grants Windows tool
access once per change branch through its prompt; this does not widen the
approval boundaries above.

Approval covers the stated actions only. Ask again for new kinds of action,
the other host, or anything that changes state outside the staging folders.

### Running dagster-etl tables on a Windows host

Refresh or test a dagster-etl table only through `uv run etl-windows` from a
dagster-etl checkout. Never use `windows_run`, the staging folders or
handwritten PowerShell for an ETL run. The repository's
`.agents/rules/windows-hosts.md` ("Use `etl-windows`") owns the commands and
the approval rules.

### Suitable uses

- Running tests, builds or scripts that need Windows, or that need a specific
  host's environment, such as its installed software, network access or data
  sources.
- Reproducing or diagnosing a Windows-only or host-specific failure.
- Checking cross-platform behaviour, such as paths, line endings, PowerShell
  or `.cmd` entry points.
- Collecting outputs, logs or captured data that the approved work needs.

Not suitable without owner approval: installing or upgrading software.

Not suitable: changing system or user settings, long-running or scheduled
services, editing files outside the staging folders, or anything the approved
scope doesn't need.

### How to work

- Code and history stay on Linux. Stage files through
  `~/.cache/paseo-windows/<server>/in` and `/out`; never copy between hosts
  directly.
- If `windows_run` returns `pending`, poll `windows_result`. Never re-run a
  `pending` or `uncertain` command. Finish with `windows_cleanup`.
- On `CONNECTION_UNAVAILABLE` or `SERVER_ALREADY_RUNNING`, the host is busy or
  unreachable and no command ran. Wait about a minute and try again, up to two
  more times. This applies only to these two errors; the rule above about
  `pending` and `uncertain` commands still holds. If it still fails, stop and
  escalate through the current workflow's escalation path, or tell the user
  when there is no such path.
- On `HOST_BUSY`, first check whether this session has a `pending` or
  `uncertain` command. If it does, poll it with `windows_result` and never
  re-run it. Otherwise treat `HOST_BUSY` like the two errors above: wait
  about a minute, retry up to two more times, then escalate.

### Test offload to the home laptop

Test runs may be offloaded to the home laptop's WSL Ubuntu with `remote-test`
(repo `~/Dev/test-offload`, GitHub `Domestic0641/test-offload`) over Tailscale.
This is pre-approved and needs no plan entry or MCP call: `remote-test` wakes
Ubuntu through its tailnet flag and lets it idle off afterwards. Nothing else
on the home laptop is covered by this exception; everything else still follows
the rules above. Laptop results are development signal, not release evidence:
re-run a laptop-only failure locally before acting on it. Each project's own
rules say which runs to offload.

## Serving from this VPS

Anything served from this VPS outside the tailnet goes through
`~/Dev/vps-infra` (one sign-in gateway at `https://app.donorinsight.org/`).
Read its `AGENTS.md` before exposing a service or changing Cloudflare.

## Claude model provider

Always reach Claude models (Opus, Sonnet, Haiku, Fable) through the
`claude-bridge` provider, for example `claude-bridge/claude-fable-5-2`. Never
use the `anthropic/` Claude slugs (in a launch, a model-roles file, a plan or
a `pi --model` flag) unless the owner names the `anthropic` provider
explicitly for that use.

## Referring to numbered and coded items

When you talk to me about something that has a number or a letter code (a
finding, task, work item, evidence row, decision, risk, test, run), name it
first and put the code in brackets afterwards: "the link inventory (M65)",
"the 60 s bound on check-execute (D11)", "reuse needs a merge commit (risk 2)".
Never a bare code, and never the code first.

Add the file once when it helps me check you: "the integration-check reuse
guard (K140, code-behaviours.md)". Keep the wording short and use the same
wording for the same item; if an item is renamed, say so once.

This applies to what you say to me: replies, summaries, questions, proposals,
reports. Records you write keep their own file's format, and your own thinking
may use bare codes freely.

## Regular status updates

Keep me posted as you work. Before you start a new task or phase, and at each
meaningful step inside it, send one short line: what you are doing and what
comes next. Aim at about 100 characters, clear and plain, with no preamble.

- "Reading the archive guards now, then the link inventory."
- "Plan written; running the no-model checks next."
- "Two checks failed on the reuse path; fixing that before I go on."

Say it when you begin something, when it changes, and when it finishes or
blocks. Do not narrate routine tool calls, and do not repeat what a previous
line already said. Use the same short wording for the same item, as the
reference convention above asks.
