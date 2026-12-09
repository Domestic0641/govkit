// A reporter for Node's test runner that records how long each test file took, so that govkit's delivery check can report files over the project's limit.
// Reader: whoever sets up a project's check, and the agents that work in it. Written for Node 20 and above, using only what Node's documents give.
//
// What it does: it sums the times of each file's top-level tests, counts the tests, and, only when the environment variable GOVKIT_TEST_TIMES names a file,
// writes {"files": {"<absolute path>": {"seconds": <n>, "tests": <n>}}} there. It prints nothing and is harmless without the variable. Times are in the run,
// beside the other files, not the file's time alone.
//
// To opt in, add it to the project's check command in govkit.yaml, after the reporter you already use (a run with two reporters needs a destination for each):
//   command: ["node", "--test", "--test-reporter=spec", "--test-reporter-destination=stdout", "--test-reporter=./govkit/examples/test-times.mjs", "--test-reporter-destination=stdout", "tests/*.test.mjs"]
// govkit sets GOVKIT_TEST_TIMES itself when it runs the check. The per-file lines and findings also need `check.file_limit` (seconds) and
// `check.level` at growing or above in govkit.yaml; without them the check reports its one line as before.
import {writeFileSync} from 'node:fs';

export default async function* timesReporter(source) {
  const files = {};
  for await (const event of source) {
    if (event.type !== 'test:pass' && event.type !== 'test:fail') continue;
    const d = event.data, file = d?.file;
    if (typeof file !== 'string' || !file) continue;
    const at = files[file] ??= {seconds: 0, tests: 0};
    if (d.nesting === 0) at.seconds += Number(d.details?.duration_ms) / 1000 || 0;
    if (d.details?.type !== 'suite' && !d.skip && !d.todo) at.tests += 1;
  }
  const out = process.env.GOVKIT_TEST_TIMES;
  if (out) {
    for (const v of Object.values(files)) v.seconds = Math.round(v.seconds * 10) / 10;
    writeFileSync(out, `${JSON.stringify({files})}\n`);
  }
}
