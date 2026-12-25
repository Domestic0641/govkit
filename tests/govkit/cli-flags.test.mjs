import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {test} from 'node:test';
import assert from 'node:assert/strict';

const CLI = fileURLToPath(new URL('../../govkit/bin/govkit.mjs', import.meta.url));
const source = readFileSync(CLI, 'utf8');

// These declarations are the CLI's structural contract. Reject unfamiliar array
// expressions rather than silently overlooking an option in a new branch.
function declaration(text, name, end = ';') {
  const match = text.match(new RegExp(`\\bconst ${name} = ([\\s\\S]*?)${end}`));
  assert.ok(match, `missing ${name} declaration`);
  return match[1];
}

function arrays(expression) {
  const found = [];
  for (const match of expression.matchAll(/\[([^\[\]]*)\]/g)) {
    const body = match[1].trim();
    if (body === '0' || body === 'verb') continue; // computed lookup, not an option list
    assert.match(body, /^(?:\s*'[^']+'\s*(?:,|$))*$/, `unsupported option array: [${body}]`);
    found.push([...body.matchAll(/'([^']+)'/g)].map(item => item[1]));
  }
  return found;
}

function missingOptions(text) {
  const registry = declaration(text, 'VALUE');
  const parts = registry.split(/,\s*SWITCH\s*=\s*/);
  assert.equal(parts.length, 2, 'expected VALUE and SWITCH registries');
  const registered = new Set(parts.flatMap(part => arrays(part).flat()));
  const allowed = arrays(declaration(text, 'allowed')).flat();
  const follow = arrays(declaration(text, 'FOLLOW')).flat();
  assert.ok(allowed.length && follow.length && registered.size, 'option declarations must not be empty');
  return [...new Set([...allowed, ...follow].map(option => `--${option}`).filter(option => !registered.has(option)))].sort();
}

test('every allowed and follow-up option is in the CLI flag registry', () => {
  assert.deepEqual(missingOptions(source), []);
});

test('finding settle takes the owner\'s words', () => {
  assert.match(declaration(source, 'allowed'), /finding: pos\[0\] === 'settle' \? \['touches', 'why', 'owner'\]/);
  assert.match(source, /verb === 'finding'\) r = settleFinding\(ctx, \{.*owner: flags\.owner\}\);/);
});
