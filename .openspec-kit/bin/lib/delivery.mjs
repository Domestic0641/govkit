// How a card reaches the session (design D10; S §8b): in parts, as plain output of the command. At a start the command writes
// the card as `card-<n>.md` in the session's request folder, replacing the earlier one, and prints part 1; `--part <n>` prints
// part n of the same card file. A part is at most 40,000 bytes and 1,500 lines, cut at a line end, before a heading where one
// is near, and never inside a rule. Names no harness.
import {readFileSync, readdirSync, writeFileSync, renameSync, unlinkSync, mkdirSync, chmodSync} from 'node:fs';
import {join} from 'node:path';
import {requestDir} from './session-adapter.mjs';

export const CARD_NAME = /^card-(\d+)\.md$/;
export const MAX_BYTES = 40000, MAX_LINES = 1500;
const bytes = s => Buffer.byteLength(s, 'utf8');

// The card files of a folder, oldest first, and the newest one's name (null when none).
export function cardFiles(dir) {
  let names = []; try { names = readdirSync(dir).filter(f => CARD_NAME.test(f)); } catch { return []; }
  return names.sort((a, b) => Number(a.match(CARD_NAME)[1]) - Number(b.match(CARD_NAME)[1]));
}
export const newestCard = dir => cardFiles(dir).at(-1) ?? null;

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
  const room = {b: maxBytes - 1200, l: maxLines - 4}, bodies = [];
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
  const text = body.endsWith('\n') ? body : body + '\n', k = lineCount(text) + 2;
  const plain = 'Run card commands plainly (no pipe, no head or tail, no redirect to a file). Read a part again with --part, not by starting the action again.';
  const head = n < m
    ? `part ${n} of ${m}, ${k} lines: this output continues in ${m - n} more part(s). The card is one output: run each "next part" command at once, before you reply or do anything else, until a part ends "card complete". It needs no one's permission. ${plain}\n`
    : `part ${n} of ${m}, ${k} lines: this is the last part of the card. ${plain}\n`;
  const again = `end of part ${n}, ${k} lines; if you saw fewer, run ./osgk ${action} --part ${n} again plainly.`;
  const foot = n < m ? `${again} The card is not complete. Run the next part now: ./osgk ${action} --part ${n + 1}\n` : `${again} card complete\n`;
  return head + text + foot;
}

// Delivers a card. `make(line)` renders the card with the run block's delivery line. Returns {name, output, bytes, parts, text}.
export function deliver({reference, action, make, env = process.env}) {
  let m = 1, text = make('delivery: 1 parts'), bodies = splitBodies(text);
  for (let i = 0; i < 4 && bodies.length !== m; i++) { m = bodies.length; text = make(`delivery: ${m} parts`); bodies = splitBodies(text); }
  const name = writeCard(reference, text, env);
  return {name, output: renderPart(bodies, 1, action), bytes: bytes(text), parts: bodies.length, text};
}
// Part n of the session's newest card file.
export function partOf(reference, n, action, env = process.env) {
  const dir = requestDir(reference, env), name = newestCard(dir);
  if (!name) throw new Error('no card has been made for this session; start the action first');
  return renderPart(splitBodies(readFileSync(join(dir, name), 'utf8')), n, action);
}

// A route waits for the whole card (design D10; D8, step 1a). The session's current card is the card file last made for it,
// cut into its parts as --part cuts them. A part is whole when one tool result of the session's record holds it from its first
// line to its last; a compaction does not undo that. Returns {ok: true} or {ok: false, message}. `entries` is the record's
// entries in file order, or null when no record could be read (`place` says where it looked).
const textOf = c => Array.isArray(c) ? c.map(b => b?.type === 'text' ? b.text : '').join('') : String(c ?? '');
export function cardCheck({reference, action, slug, entries, place, env = process.env}) {
  if (!entries) return {ok: false, message: `no-session-record (stop): this route needs the session's record to see that its card reached the session whole, and no readable record was found (${place ?? 'no session file was named'}). Running the parts again cannot help. Nothing was committed.`};
  const dir = requestDir(reference, env), name = newestCard(dir);
  if (!name) return {ok: false, message: `card-not-read (retry-safe): this route needs the whole card in the session, and the session has no card for ${action}. Run: ./osgk ${action} ${slug}\nThat starts the action again and makes the card. Run it and each part plainly (no pipe, no head or tail, no redirect to a file), then run the route again. Nothing was committed.`};
  const bodies = splitBodies(readFileSync(join(dir, name), 'utf8')), m = bodies.length;
  const results = entries.filter(e => e?.type === 'message' && e.message?.role === 'toolResult').map(e => textOf(e.message.content).split('\n'));
  const missing = [];
  for (let n = 1; n <= m; n++) {
    const lines = renderPart(bodies, n, action).split('\n').slice(0, -1), k = lines.length;
    let best = -1;
    for (const r of results) {
      const s = r.indexOf(lines[0]), e = r.lastIndexOf(lines[k - 1]);
      if (s < 0 && e < 0) continue;
      // the lines that match from the part's first line on, and back from its last line
      // whole: one run of the part's k lines, first to last
      let whole = false;
      for (let at = s; at >= 0 && !whole; at = r.indexOf(lines[0], at + 1)) whole = lines.every((l, i) => r[at + i] === l);
      if (whole) { best = k; break; }
      let head = 0; if (s >= 0) while (head < k - 1 && (e < 0 || s + head < e) && r[s + head] === lines[head]) head++;
      const floor = s >= 0 && s <= e ? s + head : 0;
      let tail = 0; if (e >= 0) while (tail < k - 1 - head && e - tail >= floor && r[e - tail] === lines[k - 1 - tail]) tail++;
      best = Math.max(best, head + tail);
    }
    if (best !== k) missing.push(`./osgk ${action} ${slug} --part ${n}   (part ${n}: ${best < 0 ? 'not in the session' : `${best} of ${k} lines`})`);   // R2b D2.3: the exact command
  }
  if (!missing.length) return {ok: true};
  return {ok: false, message: [`card-not-read (retry-safe): this route needs the whole card in the session, and ${missing.length} of its ${m} parts are missing or cut.`, ...missing, 'Run each command plainly (no pipe, no head or tail, no redirect to a file). When their output has come back, run the route again by itself, not together with them: a part run at the same time as the route is not counted. Nothing was committed.'].join('\n')};
}
