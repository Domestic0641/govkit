// Prints which rules a session was given in full and still holds (design D10), from its own session record. Writes nothing.
// Usage: node bin/given.mjs [<session file> | --reference <reference>] [--json]   (no argument: the calling session)
// Exit codes: 0 printed; 1 the session's record cannot be found; 2 bad usage.
import {givenFromFile} from './lib/given.mjs';
import {caller, paseoSession, findSessionFile} from './lib/session-adapter.mjs';

const argv = process.argv.slice(2), json = argv.includes('--json'), ri = argv.indexOf('--reference');
const files = argv.filter((a, i) => !a.startsWith('--') && (ri < 0 || i !== ri + 1));
const USAGE = 'usage: node bin/given.mjs [<session file> | --reference <reference>] [--json]';
if (argv.includes('--help')) { console.log(USAGE); process.exit(0); }
if (files.length > 1 || (ri >= 0 && (files.length || !argv[ri + 1]))) { console.error(USAGE); process.exit(2); }
let file = files[0];
if (ri >= 0) {
  const ref = argv[ri + 1], s = paseoSession(ref);
  file = s.state === 'missing' ? null : findSessionFile(ref, s.place);
  if (!file) { console.error(`no-record (stop): the session record of ${ref} cannot be found (it is missing, or it has stored no state)`); process.exit(1); }
} else if (!file) {
  file = caller().file;
  if (!file) { console.error('no-session (stop): no session file can be read for the caller; pass a session file or --reference'); process.exit(1); }
}
const r = givenFromFile(file);
if (json) { console.log(JSON.stringify(r, null, 2)); process.exit(0); }
const held = Object.keys(r.rules).filter(id => r.rules[id] === 'held'), not = Object.keys(r.rules).filter(id => r.rules[id] !== 'held');
console.log([`record: ${r.file ?? 'none'}`, ...(r.note ? [r.note] : []),
  `compactions: ${r.compactions.length}${r.compactions.length ? ` (latest kept ${r.compactions.at(-1).firstKeptEntryId})` : ''}`,
  `held (${held.length}): ${held.join(', ') || '-'}`, `not held (${not.length}): ${not.join(', ') || '-'}`].join('\n'));
