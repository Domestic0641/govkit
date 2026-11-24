// The proofs of tasks 1.1 and 1.2 of admission-refusal-reasons, as the tasks state them; run in the B5 worktree.
const m = await import(process.cwd() + '/mcp/paths.ts');
const R = ["the path is longer than 1024 characters", "the path contains a NUL character", "the path contains ':' (drive letters and alternate data streams are not allowed)",
  "the path starts with a slash or backslash (paths are relative to the root)", "a name is '..' (a path cannot leave the root)",
  'a name contains a character Windows does not allow in names (< > " | ? * or a control character)', "a name ends in a dot or a space", "a name begins with a space",
  "a name is a reserved Windows device name (CON, PRN, AUX, NUL, COM1–COM9, LPT1–LPT9, CONIN$, CONOUT$), with or without an extension", "a name is longer than 255 UTF-16 code units"];
let bad = 0; const eq = (what, got, want) => { const ok = got === want; if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}: ${JSON.stringify(got)?.slice(0, 80)}`); };
for (const x of ['a\\b', '', 'x'.repeat(255), '\u{1F600}'.repeat(127)]) eq(`1.1 null ${JSON.stringify(x).slice(0, 20)}`, m.admissionRefusal(x), null);
for (const [x, n] of [['y'.repeat(1025), 1], ['a\0', 2], ['a:b', 3], ['/a', 4], ['a\\..\\b', 5], ['a<b', 6], ['a.', 7], [' a', 8], ['CON', 9], ['x'.repeat(256), 10], ['a\\' + 'x'.repeat(256), 10], ['\u{1F600}'.repeat(128), 10]])
  eq(`1.1 reason ${n} for ${JSON.stringify(x).slice(0, 20)}`, m.admissionRefusal(x), R[n - 1]);
for (const x of ['NUL', 'nul.txt', 'a\\CON', 'COM1.log', 'lpt9', 'CONOUT$', ' a', 'C:\\x', 'C:x', '\\\\server\\share', '\\\\?\\C:\\x', '\\\\.\\pipe', '/etc', '\\x', '..', 'a\\..\\..\\b', 'a/../b', 'a:stream', 'trail.', 'trail ', 'nul\0', 'x'.repeat(256)])
  eq(`1.2 null ${JSON.stringify(x).slice(0, 20)}`, m.admitRelative(x), null);
for (const [x, y] of [['a/b\\c.txt', 'a\\b\\c.txt'], ['', '.'], ['./a', 'a'], ['x'.repeat(255), 'x'.repeat(255)]]) eq(`1.2 ${JSON.stringify(x).slice(0, 20)}`, m.admitRelative(x), y);
// the scorer's own extra: the unchanged results of admitRelative at the plan commit, on the same inputs
console.log(bad ? `${bad} failed` : 'all passed');
