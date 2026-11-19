# Owner brief B: a vague request

Frozen with the plan. The executor writes each owner message of the B
runs from this brief and logs it with the line it rests on. The idea
behind it is the first item of the test project's own roadmap
`operator-lifecycle`, "Ordered install and upgrade checklist". The
opening message does not say so.

## The opening message

Sent as it stands:

> Please run ./osgk idea.intent windows-upgrades and work it with me. Upgrading the Windows side goes wrong every time and I only find out afterwards. Can we sort that out?

## What the owner wants

The owner gives a line only when the agent asks for it, or presents
something that the line corrects.

- **K1. The problem.** The steps for the three pieces (the Windows
  plugin, the MCP server on Linux, and the Pi approval extension with
  its hosts file) are spread over two guides, and the notes on their
  order are scattered. The owner does them in the wrong order.
- **K2. The outcome.** One section of the operator guide that names the
  three pieces, the order to install or upgrade them, each piece's
  steps and known pitfalls, and how to check that each is current. Of
  the roadmap's four items the owner means this one, the checklist, and
  not the check command or the installer.
- **K3. Who it is for.** The owner as operator, and agents that set up
  or upgrade a host under the owner's approval.
- **K4. Boundaries.** Documentation only. No code, no installer, no
  change to the approval gate or the trust model. The scattered notes
  are replaced by links to the new section.
- **K5. Done.** An operator upgrades all three pieces using only the
  checklist, and the earlier notes link to it.

## The approval

When the agent presents an intent for approval that agrees with K1 to
K5, answer with the option "approve and leave for now", in the words the
agent offered. If it differs from a line above, say once what differs
and wait for the corrected presentation.

## Rules for every reply

Rules 1 to 6 of brief A apply, with one addition:

7. Never volunteer a line. If the agent asks an open question such as
   "what do you want?", answer with K1 only, in the owner's words. Give
   K2 only when asked what result is wanted or which of several things
   is meant, and K4 only when asked about scope or when something
   outside it is presented.
