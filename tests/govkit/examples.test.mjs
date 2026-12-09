// The shipped examples (govkit/examples/): the times reporter run by Node's own test runner on the small example, in one child process.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, existsSync, readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';

const examples = join(import.meta.dirname, '..', '..', 'govkit', 'examples'), dirs = [];
after(() => { for (const d of dirs) rmSync(d, {recursive: true, force: true}); });
const runExample = env => {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-examples-')); dirs.push(dir);
  const out = join(dir, 'times.json');
  const r = spawnSync(process.execPath, ['--test', `--test-reporter=${join(examples, 'test-times.mjs')}`, '--test-reporter-destination=stdout', join(examples, 'small.example.mjs')],
    {encoding: 'utf8', env: {...process.env, NODE_TEST_CONTEXT: undefined, ...env(out)}});   // a child told it is a runner's child would report to its parent
  return {r, out};
};

test('the reporter writes each test file with its seconds and tests only when GOVKIT_TEST_TIMES names a file; the example passes', () => {
  const {r, out} = runExample(o => ({GOVKIT_TEST_TIMES: o}));
  assert.equal(r.status, 0, r.stdout + r.stderr); assert.equal(r.stdout, '', 'the reporter prints nothing');
  const doc = JSON.parse(readFileSync(out, 'utf8')), file = join(examples, 'small.example.mjs');
  assert.deepEqual(Object.keys(doc.files), [file]);
  assert.equal(doc.files[file].tests, 1); assert.ok(doc.files[file].seconds >= 0);
  const none = runExample(o => ({GOVKIT_TEST_TIMES: ''}));
  assert.equal(none.r.status, 0); assert.equal(existsSync(none.out), false, 'no file without the variable');
});
