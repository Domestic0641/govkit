// Structural contract: production modules under govkit/bin/ must resolve change/plan artifacts through change-artifact.mjs rather than hardcoding plan.md or calling planFile( directly.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import {basename, dirname, join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';

const binDir = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit', 'bin');
const ALLOWED = new Set(['change-artifact.mjs', 'paths.mjs', 'record-core.mjs', 'render.mjs', 'text-size.mjs']);

const walk = dir => {
  const out = [];
  for (const entry of readdirSync(dir, {withFileTypes: true})) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile() && entry.name.endsWith('.mjs')) out.push(full);
  }
  return out;
};

test('no production module outside the allowed boundary hardcodes plan.md or calls planFile( directly', () => {
  const violations = [];
  for (const file of walk(binDir)) {
    if (ALLOWED.has(basename(file))) continue;
    const rel = relative(binDir, file);
    const lines = readFileSync(file, 'utf8').split('\n');
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/\bplan\.md\b/.test(line) || /\bplanFile\s*\(/.test(line)) {
        violations.push(`${rel}:${i + 1}: ${line.trim()}`);
      }
    }
  }
  assert.deepEqual(violations, [], `Direct plan.md / planFile( references outside allowed boundary:\n${violations.join('\n')}`);
});
