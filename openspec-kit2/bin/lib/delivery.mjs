// How a card reaches the session (design D10; S §8b). Direct: when the session's request folder has a `ready` file written by
// an extension that delivers cards (version 2 or later of the session store), the command writes the card there as
// `card-<n>.md` and prints two lines; the extension puts the file's text in place of the shell result. Parts: otherwise, or
// with --parts, the command prints part 1, and `--part <n>` prints part n of the same card file. A part is at most 40,000 bytes
// and 1,500 lines, cut at a line end, before a heading where one is near, and never inside a rule. Names no harness.
import {readFileSync, readdirSync, writeFileSync, renameSync, unlinkSync, mkdirSync, chmodSync} from 'node:fs';
import {join} from 'node:path';
import {requestDir} from './session-adapter.mjs';

export const CARD_NAME = /^card-(\d+)\.md$/;
export const CARD_LINE = /^osgk-card: (card-\d+\.md)$/;
export const MAX_BYTES = 40000, MAX_LINES = 1500;
const bytes = s => Buffer.byteLength(s, 'utf8');

// The card files of a folder, oldest first, and the newest one's name (null when none).
export function cardFiles(dir) {
  let names = []; try { names = readdirSync(dir).filter(f => CARD_NAME.test(f)); } catch { return []; }
  return names.sort((a, b) => Number(a.match(CARD_NAME)[1]) - Number(b.match(CARD_NAME)[1]));
}
export const newestCard = dir => cardFiles(dir).at(-1) ?? null;

// Does the session's extension deliver cards? Its `ready` file names its version.
export function readyVersion(reference, env = process.env) {
  try { const m = readFileSync(join(requestDir(reference, env), 'ready'), 'utf8').trim().match(/^osgk-session-store\/(\d+)$/); return m ? Number(m[1]) : null; } catch { return null; }
}
export const deliversCards = (reference, env = process.env) => (readyVersion(reference, env) ?? 0) >= 2;

// Writes the card as the session's newest card file, replacing the earlier ones. Returns its name.
export function writeCard(reference, text, env = process.env) {
  const dir = requestDir(reference, env);
  mkdirSync(dir, {recursive: true, mode: 0o700}); try { chmodSync(dir, 0o700); } catch {}
  const old = cardFiles(dir), n = old.length ? Number(old.at(-1).match(CARD_NAME)[1]) + 1 : 1, name = `card-${n}.md`;
  const tmp = join(dir, `.${name}.tmp`);
  writeFileSync(tmp, text, {mode: 0o600}); renameSync(tmp, join(dir, name));
  for (const f of old) { try { unlinkSync(join(dir, f)); } catch {} }
  return name;
}
export const directLines = (name, action) => `osgk-card: ${name}\ncard not delivered: if you can read this line, run: ./osgk ${action} --part 1\n`;

// The units a part never splits: a rule (its heading to the next heading of level 1 or 2) or one line. Each ends with its "\n".
function units(text) {
  const lines = text.split('\n'), last = lines.pop();   // a text that ends with "\n" leaves "" last
  if (last !== '') lines.push(last);
  const end = i => (i < lines.length - 1 || last === '' ? '\n' : '');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (/^## Rule `[^`]+` · /.test(lines[i])) {
      let j = i + 1; while (j < lines.length && !/^#{1,2} /.test(lines[j])) j++;
      out.push({text: lines.slice(i, j).map((l, k) => l + end(i + k)).join(''), heading: true});
      i = j - 1;
    } else out.push({text: lines[i] + end(i), heading: /^#{1,6} /.test(lines[i])});
  }
  return out;
}
const lineCount = s => s.split('\n').length - (s.endsWith('\n') ? 1 : 0);
// The bodies of the parts: rejoined, they are the card byte for byte. Room is left for the header and the footer.
export function splitBodies(text, {maxBytes = MAX_BYTES, maxLines = MAX_LINES} = {}) {
  const room = {b: maxBytes - 200, l: maxLines - 4}, bodies = [];
  let cur = [], b = 0, l = 0;
  for (const u of units(text)) {
    const ub = bytes(u.text), ul = lineCount(u.text);
    if (ub > room.b || ul > room.l) throw new Error(`a rule or line of ${ub} bytes and ${ul} lines does not fit in one part`);
    if (cur.length && (b + ub > room.b || l + ul > room.l)) {
      // Cut before a heading when one is in the last quarter of the part.
      let at = cur.length, tail = 0;
      for (let k = cur.length - 1; k > 0; k--) { tail += bytes(cur[k].text); if (tail > room.b / 4) break; if (cur[k].heading) { at = k; break; } }
      bodies.push(cur.slice(0, at).map(x => x.text).join(''));
      cur = cur.slice(at); b = cur.reduce((s, x) => s + bytes(x.text), 0); l = cur.reduce((s, x) => s + lineCount(x.text), 0);
    }
    cur.push(u); b += ub; l += ul;
  }
  if (cur.length) bodies.push(cur.map(x => x.text).join(''));
  return bodies;
}
export function renderPart(bodies, n, action) {
  const m = bodies.length, body = bodies[n - 1];
  if (body === undefined) throw new Error(`no part ${n}: the card has ${m} part${m === 1 ? '' : 's'}`);
  const foot = n < m ? `next part: ./osgk ${action} --part ${n + 1}` : 'card complete';
  return `part ${n} of ${m}\n${body}${body.endsWith('\n') ? '' : '\n'}${foot}\n`;
}

// Delivers a card. `make(line)` renders the card with the run block's delivery line. Returns {mode, name, output, bytes, parts, text}.
export function deliver({reference, action, make, parts = false, env = process.env}) {
  if (!parts && deliversCards(reference, env)) {
    let text = make('delivery: direct, whole card, 0 bytes');
    for (let i = 0; i < 3; i++) { const t = make(`delivery: direct, whole card, ${bytes(text)} bytes`); if (t === text) break; text = t; }
    const name = writeCard(reference, text, env);
    return {mode: 'direct', name, output: directLines(name, action), bytes: bytes(text), parts: 1, text};
  }
  let m = 1, text = make('delivery: parts, 1 parts'), bodies = splitBodies(text);
  for (let i = 0; i < 4 && bodies.length !== m; i++) { m = bodies.length; text = make(`delivery: parts, ${m} parts`); bodies = splitBodies(text); }
  const name = writeCard(reference, text, env);
  return {mode: 'parts', name, output: renderPart(bodies, 1, action), bytes: bytes(text), parts: bodies.length, text};
}
// Part n of the session's newest card file.
export function partOf(reference, n, action, env = process.env) {
  const dir = requestDir(reference, env), name = newestCard(dir);
  if (!name) throw new Error('no card has been made for this session; start the action first');
  return renderPart(splitBodies(readFileSync(join(dir, name), 'utf8')), n, action);
}
