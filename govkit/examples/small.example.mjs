// A decision written as a plain function and tested in memory with a fake clock: no file, no repository and no real waiting, so the test runs in milliseconds.
// Why it is shaped so: the function takes the time and the data as arguments and returns an answer; the caller does the reading, the git work and the clock.
// Its name keeps it out of a project's `*.test.*` glob; run it with `node --test govkit/examples/small.example.mjs`.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fakeClock} from './clock.mjs';

// Whether a lease taken at `takenAt` has run out at `now`, given its length in seconds.
export const expired = ({takenAt, seconds}, now) => now - takenAt >= seconds * 1000;

test('a lease runs out exactly when its time is up, with no real waiting', () => {
  const clock = fakeClock(1000), lease = {takenAt: clock.now(), seconds: 30};
  assert.equal(expired(lease, clock.advance(29999)), false);
  assert.equal(expired(lease, clock.advance(1)), true);
});
