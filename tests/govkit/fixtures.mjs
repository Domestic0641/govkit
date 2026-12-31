// What the everyday and the feature tests both use: the kit's place, a safe environment, a call context, and a sample change.
import {join} from 'node:path';

export const kitRoot = join(import.meta.dirname, '..', '..', 'govkit');
// No test starts a session, and none reads the owner's own host file of model choices: the host folder is a fixture in tests/govkit/host-config.
export const TEST_HOST_CONFIG = join(import.meta.dirname, 'host-config');
// A test never acts as the Paseo session that happens to run it.
// Nor does it read the model of the session that runs it (PI_PROVIDER, PI_MODEL, PI_REASONING_LEVEL).
const {PI_PROVIDER: _p, PI_MODEL: _m, PI_REASONING_LEVEL: _r, ...PI_FREE} = process.env;
// Nor any PASEO_, ANTIGRAVITY_ or GOVKIT_ key: a test that needs one sets it.
const RAW_ENV = Object.fromEntries(Object.entries(PI_FREE).filter(([k]) => !/^(PASEO_|ANTIGRAVITY_|GOVKIT_)/.test(k)));
const BASE_ENV = {...RAW_ENV, XDG_CONFIG_HOME: TEST_HOST_CONFIG};
export const NOLAUNCH = {...BASE_ENV, GOVKIT_LAUNCHER: 'none', XDG_CONFIG_HOME: TEST_HOST_CONFIG};
export const CLOSED_ROUTES = () => ({
  ok: true,
  routes: [
    {route: 'private-files', label: 'Private files', status: 'closed', open: [], untested: [], notTried: []},
    {route: 'machine-control', label: 'Machine control', status: 'closed', open: [], untested: [], notTried: []},
    {route: 'publishing-credentials', label: 'Publishing credentials', status: 'closed', open: [], untested: [], notTried: []},
    {route: 'outside-sessions', label: 'Outside sessions', status: 'closed', open: [], untested: [], notTried: []},
  ],
  notTried: [],
});
export const ctx = (repo, env = {GOVKIT_SESSION: 's1'}) => ({
  repo,
  cwd: repo,
  env: 'XDG_CONFIG_HOME' in env || 'HOME' in env ? env : {...env, XDG_CONFIG_HOME: TEST_HOST_CONFIG},
  kitRoot,
  tryRoutes: CLOSED_ROUTES,
});
// The Capability deltas of a change that adds one requirement to `cap`, or changes R1 of notes when `change`, or changes none when `noChange`.
export function deltas({cap = 'notes', add = 'Notes can be searched', change = false, noChange = false} = {}) {
  return `## Capability deltas

### Capability: ${cap}

${noChange ? 'No requirement changes: it serves the capability and changes none of its requirements.' : change ? `#### Changed requirements

##### Requirement: Notes survive a restart (R1)
Notes are kept in a database.

###### Scenario: A note is kept after the terminal closes
- WHEN a note is added and the terminal is closed
- THEN \`list\` shows it` : `#### Added requirements

##### Requirement: ${add}
Searching finds notes by a word.

###### Scenario: A word finds a note
- WHEN a note holds "milk" and \`find milk\` runs
- THEN the note is printed`}
`;
}
// The # Intent of a queued change (records R1): Status wanted, depending on `deps`, with the deltas `o` gives.
export const INTENT = ({deps = [], status = 'wanted', ...o} = {}) => `# Intent
Status: ${status}

## Purpose
- notes: it works.

## Ratings & models
Risk: low: a fixture
Openness: low: a fixture
Reach: low: a fixture

## Strategy check
Kind: fix
Depth: light
Evidence: a fixture, nothing to weigh
Smallest: the fixture itself; nothing beyond it
Upkeep: nothing lasting added

## What changes
- It works.

## Depends on
${deps.length ? deps.map(d => `- \`${d}\`: it builds on it`).join('\n') : '- none'}

${deltas(o)}
## Actions that need a yes
- none: a fixture
`;
// The change p1 that adds "Notes can be searched" to notes: its Intent and its Plan, which passes checkPlan.
// Rated low, middle, low: beyond the simple path, so its owner is asked first and its plan reviewed.
export const PLAN = (intent = 'A sample intent.') => `# Intent
Status: active

## Purpose
- ${intent}

## Ratings & models
Risk: low: a fixture plan, reviewed in the test's own context
Openness: middle: the owner is asked first
Reach: low: one file

## Strategy check
Kind: fix
Depth: light
Evidence: a fixture plan, nothing else to weigh
Smallest: the fixture itself; nothing beyond it
Upkeep: nothing lasting added

## Design
A search over the notes file with grep; an index was weighed and is too big.

${deltas()}
# Plan

## Executive summary

- A sample.

## Parts affected

- \`README.md\`: the find command is described · used by: readers
- \`new: search.txt\`: the search file · used by: the proof
- Evidence read: none bears on this work

## Simpler alternatives considered

- Reading the file by hand: slower, and no better.

## Decisions

### Search
- **Choice:** plain grep.
- **Why:** it is enough.
- **Rejected:** an index, as too big.

## Risks and assumptions

- Assumes: the notes file stays small (checked: read the sample)
- Risk: a long file is slow to search → the search stops at the first match

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| p1 | Notes can be searched | A word finds a note | a test finds milk | proof |

## Not included

- sync.

## Actions that need a yes

- none: a fixture

## Research relied on

- none needed, because nothing is unknown.

## Tasks

### Tests

- V1 [suite everyday] Search · a missing file · cheapest at unit level · cheaper: no lower layer catches it · task 1

### Documentation

- none, because no user-facing text changes.

### 1. Add search

Realizes: Notes can be searched
Write: \`README.md\` \`new: search.txt\`
Read: \`capabilities/notes.md\`
Verify: command
- 1.1 \`README.md\`: the find command is described
- 1.2 new: \`search.txt\`: the search file is made
Proof: \`test -f search.txt\` shows the file
Where: here
`;
