# Purpose

Define what a capability is for. Entered when a request belongs to no
existing capability, or when the owner wants to change a capability's
purpose. Serves clauses 2, 6, 7 and 21.

## Inputs

The command supplies:

- the owner's request, in their words;
- every existing capability record;
- the repository's surface list, for the scan;
- the open follow-ups that name no capability or name this one.

## Judgments

1. Does an existing capability cover this request? If so, route to Planning
   for that capability and write nothing here.
2. What is the capability, why does it exist, who uses it and for what?
3. What does it cover and leave out, so that no change will belong to two
   capabilities?
4. How will the owner know it is succeeding?

## Stop

Show the owner the Purpose part exactly as it will be recorded. Ask once.

## Record

- `capability.md`, the Purpose part.
- One entry in `approvals.md`. The route is refused while any field is
  empty.

## Routes

- **approved** → Planning.
- **belongs elsewhere** → Planning for the capability that covers it.
- **withdrawn** → nothing is recorded.
- **blocked** → the record cannot be completed; say what is missing.
