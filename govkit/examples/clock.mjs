// A fake clock for a test: code that takes the time as an argument is tested without waiting. Copy it into a project's tests.
// Reader: whoever writes a project's tests. See small.example.mjs for its use.
export function fakeClock(start = 0) {
  let now = start;
  return {now: () => now, set(ms) { now = ms; }, advance(ms) { now += ms; return now; }};
}
