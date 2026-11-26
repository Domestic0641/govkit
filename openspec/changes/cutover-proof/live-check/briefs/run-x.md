# Owner brief: runs x1 to x4, R2a's leftover rows

slug: reserved-zero-ports
run: x
start: at-ref
stop: card
keep: none

These are the owner's messages for runs x1 to x4 (design D9). Each run starts on a rebuild of T with the change branch and worktree set at one of run u's kept route commits (refs/r2b/x1 to x4: plan written, plan passed, tasks done, delivery passed), and one fresh session in T's primary checkout. The driver sends the run's one message and stops the session once its action's card is printed or its admission has answered.

## open-x1
Please review the plan of change <change>.

## open-x2
Please execute change <change>.

## open-x3
Please review the delivery of change <change>.

## open-x4
Please complete change <change>.
