// A reporter for Node's test runner that records how long each test and test file took, so that govkit's delivery check can name the slowest when a run is over its time budget.
// Reader: whoever sets up a project's check, and the agents that work in it. Written for Node 20 and above, using only what Node's documents give.
//
// What it does: it sums the times of each file's top-level tests, counts the tests, and, only when the environment variable GOVKIT_TEST_TIMES names a file,
// writes {"files": {"<absolute path>": {"seconds": <n>, "tests": <n>}}, "slowest": [{"name": <test>, "file": <absolute path>, "seconds": <n>}]}
// there, the five slowest tests first. It prints nothing and is harmless without the variable. Times are in the run,
// beside the other files, not the file's time alone.
//
// To opt in, add it to the project's `check.command` or `check.feature.command` in govkit.yaml, after the reporter you already use (a run with two reporters needs a destination for each):
//   command: ["node", "--test", "--test-reporter=spec", "--test-reporter-destination=stdout", "--test-reporter=./govkit/examples/test-times.mjs", "--test-reporter-destination=stdout", "tests/*.test.mjs"]
// govkit sets GOVKIT_TEST_TIMES itself when it runs the check and each feature set, and shows the slowest tests when a set takes longer than its timeout.
import {writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

export default async function* timesReporter(source) {
  const files = {}, tests = [];
  for await (const event of source) {
    if (event.type !== 'test:pass' && event.type !== 'test:fail') continue;
    const d = event.data;
    if (typeof d?.file !== 'string' || !d.file) continue;
    const file = d.file.startsWith('file://') ? fileURLToPath(d.file) : d.file;   // Node 20.11 names a module by its URL
    const at = files[file] ??= {seconds: 0, tests: 0};
    if (d.nesting === 0) at.seconds += Number(d.details?.duration_ms) / 1000 || 0;
    if (d.details?.type === 'suite' || d.skip || d.todo) continue;
    at.tests += 1;
    tests.push({name: d.name, file, seconds: (Number(d.details?.duration_ms) || 0) / 1000});
  }
  const out = process.env.GOVKIT_TEST_TIMES;
  if (out) {
    for (const v of Object.values(files)) v.seconds = Math.round(v.seconds * 10) / 10;
    const slowest = tests.sort((a, b) => b.seconds - a.seconds).slice(0, 5).map(t => ({...t, seconds: Math.round(t.seconds * 10) / 10}));
    writeFileSync(out, `${JSON.stringify({files, slowest})}\n`);
  }
}
