// Where a command's output goes (C3b design D10, "A card is not printed into a pipe"; D2 and D8, step 0). An action command
// prints instructions that must reach the session whole, so before it does anything it looks at its standard output:
// - it goes on for a terminal, a socket, or a pipe read only by the process that started it or by one of its ancestors
//   (how a harness's shell tool and the kit's checkers capture a command);
// - it refuses a pipe read by any other process (`| head`, `| sed`, `| tee`), a regular file and the null device;
// - where /proc lists no process that reads the pipe it writes one newline to the pipe: if that fails with EPIPE the reader
//   has already exited (`| head -0`) and it refuses; if it succeeds a reader exists that /proc does not show (a runtime that
//   holds a container's output) and it goes on, its output starting with one empty line;
// - where /proc lists nothing at all it goes on with no probe, as before.
// The reader is found through /proc. Names no harness.
import {fstatSync, readdirSync, readFileSync, readlinkSync, writeSync} from 'node:fs';
import {join} from 'node:path';

const read = f => { try { return readFileSync(f, 'utf8'); } catch { return null; } };
const link = f => { try { return readlinkSync(f); } catch { return null; } };
const ppidOf = (proc, pid) => { const s = read(join(proc, String(pid), 'stat')); if (!s) return null; const f = s.slice(s.lastIndexOf(')') + 2).split(' '); return Number(f[1]); };
const commOf = (proc, pid) => (read(join(proc, String(pid), 'comm')) ?? '').trim() || `process ${pid}`;

// The pids other than `self` that hold the pipe `id` ("pipe:[n]") open for reading.
function readersOf(proc, id, self) {
  const out = new Set();
  let pids = []; try { pids = readdirSync(proc).filter(d => /^\d+$/.test(d)); } catch { return out; }
  for (const pid of pids) {
    if (Number(pid) === self) continue;
    let fds = []; try { fds = readdirSync(join(proc, pid, 'fd')); } catch { continue; }
    for (const fd of fds) {
      if (link(join(proc, pid, 'fd', fd)) !== id) continue;
      const flags = (read(join(proc, pid, 'fdinfo', fd)) ?? '').match(/^flags:\s*([0-7]+)/m);
      if (flags && (parseInt(flags[1], 8) & 3) !== 1) out.add(Number(pid));   // O_RDONLY or O_RDWR: it can read
    }
  }
  return out;
}
// Whether /proc lists processes, so that finding no reader means there is none to find.
function listsProcesses(proc) {
  try { return readdirSync(proc).some(d => /^\d+$/.test(d)); } catch { return false; }
}
function ancestorsOf(proc, pid) {
  const out = new Set();
  for (let p = ppidOf(proc, pid); p && p > 0 && !out.has(p); p = ppidOf(proc, p)) out.add(p);
  return out;
}

// Returns {ok: true, kind} or {ok: false, kind, where}, where `where` names what the output was going to.
export function outputTarget({fd = 1, proc = '/proc', pid = process.pid} = {}) {
  let st; try { st = fstatSync(fd); } catch { return {ok: true, kind: 'unknown'}; }
  if (st.isSocket()) return {ok: true, kind: 'socket'};
  if (st.isFile()) return {ok: false, kind: 'file', where: 'a file'};
  if (st.isCharacterDevice()) {
    const to = link(join(proc, String(pid), 'fd', String(fd)));
    if (to === '/dev/null' || (st.rdev === 259 /* makedev(1, 3) */)) return {ok: false, kind: 'null', where: 'the null device'};
    return {ok: true, kind: 'terminal'};
  }
  if (!st.isFIFO()) return {ok: true, kind: 'unknown'};
  const id = link(join(proc, String(pid), 'fd', String(fd)));
  if (!id || !/^pipe:\[\d+\]$/.test(id)) return {ok: true, kind: 'pipe, reader not found'};
  const readers = readersOf(proc, id, pid);
  if (!readers.size) {
    if (!listsProcesses(proc)) return {ok: true, kind: 'pipe, reader not found'};
    try { writeSync(fd, '\n'); } catch (e) { if (e.code === 'EPIPE') return {ok: false, kind: 'pipe', where: 'a reader that has already exited'}; }
    return {ok: true, kind: 'pipe, reader not found'};
  }
  const up = ancestorsOf(proc, pid), other = [...readers].find(r => !up.has(r));
  if (other === undefined) return {ok: true, kind: 'pipe read by the caller'};
  return {ok: false, kind: 'pipe', where: `"${commOf(proc, other)}"`};
}

const quote = a => /^[A-Za-z0-9._\/=:@%+,-]+$/.test(a) ? a : `"${a.replace(/(["\\$`])/g, '\\$1')}"`;
export function outputCutLine(where, argv) {
  return `output-cut (retry-safe): this command prints instructions that must reach you whole, and its output was going to ${where}. Nothing was started, written or committed. Run it again plainly, with no pipe and no redirect to a file (a plain 2>&1 is fine): ./osgk ${argv.map(quote).join(' ')}`;
}
// Whether fds 1 and 2 are one place (the refusal is then written once).
export function samePlace(a = 1, b = 2) {
  try { const x = fstatSync(a), y = fstatSync(b); return x.dev === y.dev && x.ino === y.ino && x.rdev === y.rdev; } catch { return false; }
}
