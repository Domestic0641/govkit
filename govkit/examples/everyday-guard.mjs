// A guard for Node's everyday tests: a test file that starts a process, uses the network or sleeps fails, even when the code swallows the error.
// Reader: whoever sets up a project's check. Load it in the everyday command: node --import ./govkit/examples/everyday-guard.mjs --test "tests/**/*.test.mjs"
// Set GOVKIT_GUARD_BASELINE=<path> to list existing files (one per line) that may still do forbidden things; a listed file that passes without doing one fails. A missing list means no exceptions.
// It acts only in a test file's own process (not the runner's), and leaves files under a `feature` or `live` folder alone, so both kinds can share a run.
// A test that needs time passes a fake clock (clock.mjs) or uses node:test's mock timers. Worker threads and synchronous waits inside native code are not seen.
import childProcess from 'node:child_process';
import dgram from 'node:dgram';
import {existsSync, readFileSync} from 'node:fs';
import net from 'node:net';
import timers from 'node:timers/promises';
import {syncBuiltinESMExports} from 'node:module';
import {relative} from 'node:path';

const file = process.argv[1] ? relative(process.cwd(), process.argv[1]).replace(/\\/g, '/') : '';
if (process.env.NODE_TEST_CONTEXT && !/(^|\/)(feature|live)\//.test(file)) guard();

function guard() {
  const baselineFile = process.env.GOVKIT_GUARD_BASELINE;
  const baseline = baselineFile && existsSync(baselineFile)
    ? new Set(readFileSync(baselineFile, 'utf8').split('\n').map(l => l.trim().replace(/\\/g, '/')).filter(l => l && !l.startsWith('#')))
    : new Set();
  const listed = baseline.has(file);
  const seen = new Set();
  const refuse = what => {
    const message = `an everyday test may not ${what}. Keep it in memory (pass a fake in), move it to tests/feature/, or remove it.`;
    seen.add(message);
    if (!listed) throw new Error(message);
  };
  const block = (owner, name, what, when = () => true) => {
    const real = owner[name];
    owner[name] = function (...args) {
      if (when(args)) refuse(what);
      return real.apply(this, args);
    };
  };
  for (const name of ['spawn', 'spawnSync', 'exec', 'execSync', 'execFile', 'execFileSync', 'fork']) block(childProcess, name, `start a process (${name})`);
  block(net.Socket.prototype, 'connect', 'use the network (connect)');
  for (const name of ['connect', 'send']) block(dgram.Socket.prototype, name, `use the network (udp ${name})`);
  const realFetch = globalThis.fetch;
  globalThis.fetch = async function (...args) { refuse('use the network (fetch)'); return realFetch.apply(this, args); };
  const waits = i => args => Number(args[i]) > 1;   // a delay of 0 or 1 ms only yields
  for (const name of ['setTimeout', 'setInterval']) block(globalThis, name, `sleep (${name})`, waits(1));
  for (const name of ['setTimeout', 'setInterval']) block(timers, name, `sleep (timers/promises ${name})`, waits(0));
  block(Atomics, 'wait', 'sleep (Atomics.wait)');
  syncBuiltinESMExports();
  process.on('exit', () => {
    if (listed) {
      if (!seen.size && (process.exitCode ?? 0) === 0) {
        process.stderr.write(`${file}: listed in ${baselineFile} but did nothing forbidden; remove it from the baseline.\n`);
        process.exitCode = 1;
      }
      return;
    }
    if (!seen.size) return;
    process.stderr.write(`${file}: ${[...seen].join('\n')}\n`);
    process.exitCode = 1;
  });
}
