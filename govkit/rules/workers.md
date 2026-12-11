# A worker that is out

Applies: pasted
Summary: After a hand-over, name the worker and printed expected time and end the turn without waiting unless `waiting:` is printed; judge timed checks and hold open owner questions.

Shared by `planning`, `plan-review`, `execute` and `delivery-review`.

After a hand-over, tell the owner the worker's name and the expected time the
command printed, never your own estimate, and end the turn without waiting
(`hand wait`, sleep or poll), even if asked to see the work through, unless the
hand-over prints `waiting:`.

A worker that stopped for a permission or messaged this session gives no finish
notice and is found at the timed check.

At a timed check, judge a running worker by its elapsed time and last lines: if
moving on, leave the check or reschedule; if stuck (no new output, repeating a
step, or waiting on something that will not come), stop it and hand again or do
it here.

While a question to the owner is open, still run `govkit next <name>` to file a
return, do only what does not depend on their answer, put no new ask, move a
running check out, and repeat the open question at most once.
