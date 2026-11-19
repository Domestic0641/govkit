// How a card reaches the session (design D10; S §8b): in parts, as plain output of the command. At a start the command writes
// the card as `card-<n>.md` in the session's request folder, replacing the earlier one, and prints part 1; `--part <n>` prints
// part n of the same card file. A part is at most 40,000 bytes and 1,500 lines, cut at a line end, before a heading where one
// is near, and never inside a rule. Names no harness.
import {readFileSync, readdirSync, writeFileSync, renameSync, unlinkSync, mkdirSync, chmodSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {requestDir} from './session-adapter.mjs';
import {fileURLToPath} from 'node:url';
import {load} from './framework.mjs';
import {HARNESS_SENTENCE, rulesMessage} from './render.mjs';
// (mode `steps`, W3 design D5: a card file that holds the outline and every step output, found further down)

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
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

// ---- W3 design D6: mode `harness` ---------------------------------------------------------------------------------------------
// The rules a card cites travel as a request file `rules-<n>.json` ({ids, text}) that the kit's session extension turns into one `osgk.rules`
// message. A card in this mode when it holds D6's sentence; the ids it lists under "Rules this card cites" are the ones loaded.
export const RULES_REQUEST = /^rules-(\d+)\.json$/;
export const isHarnessCard = text => text.includes(HARNESS_SENTENCE);
// The ids a harness card lists under its sentence, in order.
export function citedIds(text) {
  const at = text.indexOf(HARNESS_SENTENCE); if (at < 0) return [];
  const out = []; for (const l of text.slice(at + HARNESS_SENTENCE.length).split('\n').slice(1)) { const m = l.match(/^- \*\*.*\*\* \(`([^`]+)`\): /); if (m) out.push(m[1]); else if (l.trim() !== '' ) break; }
  return out;
}
// Leaves the request for card `cardName` (replacing earlier ones); no request when the card cites no rule the session lacks.
export function writeRulesRequest(reference, cardName, doc, ids, env = process.env) {
  const dir = requestDir(reference, env);
  for (const f of readdirSync(dir)) if (RULES_REQUEST.test(f)) { try { unlinkSync(join(dir, f)); } catch {} }
  if (!ids.length) return null;
  const name = `rules-${cardName.match(CARD_NAME)[1]}.json`, tmp = join(dir, `.${name}.tmp`);
  writeFileSync(tmp, JSON.stringify({ids, text: rulesMessage(doc, ids)}), {mode: 0o600}); renameSync(tmp, join(dir, name));
  return name;
}
// The route check's part for a harness card: a request still present, or a cited rule whose full text the record does not hold, refuses.
function rulesCheck({action, dir, text, entries, doc}) {
  const ids = citedIds(text); if (!ids.length) return null;
  const fallback = list => `Print them with: ./osgk rule ${list.join(' ')}\nThen run the route again. A rule printed that way counts as held.`;
  let left = []; try { left = readdirSync(dir).filter(f => RULES_REQUEST.test(f)); } catch {}
  if (left.length) return `card-not-read (retry-safe): this card's rules have not reached the session: the request ${left[0]} is still waiting for the extension (it sends it after the next tool call). Rules: ${ids.join(', ')}.\n${fallback(ids)}`;
  const texts = entries.flatMap(e => e?.type === 'message' && e.message?.role === 'toolResult' ? [textOf(e.message.content)] : e?.type === 'custom_message' && e.customType === 'osgk.rules' ? [textOf(e.content)] : []);
  const missing = ids.filter(id => { const r = doc.rules.find(x => x.id === id); const w = `## Rule \`${id}\` · ${r.title}\n\n${r.fields.Statement}`; return !texts.some(t => t.includes(w)); });
  if (!missing.length) return null;
  return `card-not-read (retry-safe): this card's rules are not whole in the session: ${missing.join(', ')}.\n${fallback(missing)}`;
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
  const text = readFileSync(join(dir, name), 'utf8');
  if (isStepsCard(text)) throw new Error(`this session's card for ${action} is delivered in steps; fetch a step with ./osgk ${action} --step <n>`);
  return renderPart(splitBodies(text), n, action);
}

// A route waits for the whole card (design D10; D8, step 1a). The session's current card is the card file last made for it,
// cut into its parts as --part cuts them. A part is whole when one tool result of the session's record holds it from its first
// line to its last; a compaction does not undo that. Returns {ok: true} or {ok: false, message}. `entries` is the record's
// entries in file order, or null when no record could be read (`place` says where it looked).
const textOf = c => Array.isArray(c) ? c.map(b => b?.type === 'text' ? b.text : '').join('') : String(c ?? '');
// How many of an output's lines one tool result of the record holds: k when the output is whole (its lines first to last, in one
// run), fewer when it was cut, -1 when no result holds its first or its last line. `results` are the tool results as line lists.
function seenLines(results, lines) {
  const k = lines.length;
  let best = -1;
  for (const r of results) {
    const s = r.indexOf(lines[0]), e = r.lastIndexOf(lines[k - 1]);
    if (s < 0 && e < 0) continue;
    // the lines that match from the output's first line on, and back from its last line
    // whole: one run of the output's k lines, first to last
    let whole = false;
    for (let at = s; at >= 0 && !whole; at = r.indexOf(lines[0], at + 1)) whole = lines.every((l, i) => r[at + i] === l);
    if (whole) return k;
    let head = 0; if (s >= 0) while (head < k - 1 && (e < 0 || s + head < e) && r[s + head] === lines[head]) head++;
    const floor = s >= 0 && s <= e ? s + head : 0;
    let tail = 0; if (e >= 0) while (tail < k - 1 - head && e - tail >= floor && r[e - tail] === lines[k - 1 - tail]) tail++;
    best = Math.max(best, head + tail);
  }
  return best;
}
const toolResults = entries => entries.filter(e => e?.type === 'message' && e.message?.role === 'toolResult').map(e => textOf(e.message.content).split('\n'));

export function cardCheck({reference, action, slug, entries, place, env = process.env}) {
  if (!entries) return {ok: false, message: `no-session-record (stop): this route needs the session's record to see that its card reached the session whole, and no readable record was found (${place ?? 'no session file was named'}). Running the parts again cannot help. Nothing was committed.`};
  const dir = requestDir(reference, env), name = newestCard(dir);
  if (!name) return {ok: false, message: `card-not-read (retry-safe): this route needs the whole card in the session, and the session has no card for ${action}. Run: ./osgk ${action} ${slug}\nThat starts the action again and makes the card. Run it and each part plainly (no pipe, no head or tail, no redirect to a file), then run the route again. Nothing was committed.`};
  const cardText = readFileSync(join(dir, name), 'utf8');
  if (isStepsCard(cardText)) return stepsCheck({action, slug, text: cardText, entries});
  const harness = isHarnessCard(cardText) ? rulesCheck({action, dir, text: cardText, entries, doc: load(KIT)}) : null;
  const bodies = splitBodies(cardText), m = bodies.length;
  const results = toolResults(entries), missing = [];
  for (let n = 1; n <= m; n++) {
    const lines = renderPart(bodies, n, action).split('\n').slice(0, -1);
    const best = seenLines(results, lines), k = lines.length;
    if (best !== k) missing.push(`part ${n}: ${best < 0 ? 'not in the session' : `${best} of ${k} lines`}. Run: ./osgk ${action} --part ${n}`);
  }
  if (!missing.length) return harness ? {ok: false, message: harness} : {ok: true};
  return {ok: false, message: [...(harness ? [harness, ''] : []), `card-not-read (retry-safe): this route needs the whole card in the session, and ${missing.length} of its ${m} parts are missing or cut.`, ...missing, 'Run each command plainly (no pipe, no head or tail, no redirect to a file). When their output has come back, run the route again by itself, not together with them: a part run at the same time as the route is not counted. Nothing was committed.'].join('\n')};
}

// ---- W3 design D5: mode `steps` ------------------------------------------------------------------------------------------------
// The card file of a steps start is the outline and every step output, each after a marker line. `--step n` prints step n from
// it, so the route check and the step-order check read the text the agent was given. Each unit (the outline, a step) is at most
// MAX_BYTES as printed; a step over the limit is cut like a card (splitBodies) and fetched with `--step <n> --part <k>`.
const UNIT = /^<!-- osgk-unit (outline|step (\d+)) -->$/;
export const isStepsCard = text => UNIT.test(text.slice(0, text.indexOf('\n')));
export const stepsText = (outline, steps) => [`<!-- osgk-unit outline -->\n${outline}`, ...steps.map((t, i) => `<!-- osgk-unit step ${i + 1} -->\n${t}`)].join('');
// The units of a steps card file: {outline: text, steps: [text, …]}.
export function unitsOf(text) {
  const out = {outline: '', steps: []};
  let cur = null;
  for (const l of text.split('\n')) {
    const m = l.match(UNIT);
    if (m) { cur = m[2] ? out.steps[Number(m[2]) - 1] = [] : (out.outline = []); continue; }
    cur?.push(l);
  }
  const join = ls => ls ? ls.join('\n').replace(/\n+$/, '') + '\n' : '';
  return {outline: join(out.outline), steps: out.steps.map(join)};
}
const PLAIN = 'Run card commands plainly (no pipe, no head or tail, no redirect to a file).';
// A unit as printed: part n of its bodies. The outline has one body; a step has one unless it is over the limit.
export function renderUnitPart(unit, bodies, n, action) {
  const m = bodies.length, body = bodies[n - 1];
  if (body === undefined) throw new Error(`no part ${n}: ${unit.name} has ${m} part${m === 1 ? '' : 's'}`);
  const text = body.endsWith('\n') ? body : body + '\n', k = lineCount(text) + 2;
  if (unit.step === 0) return `outline of ${action}, ${k} lines: its steps are fetched one at a time, as its last line says. ${PLAIN}\n${text}end of outline, ${k} lines; if you saw fewer, start the action again plainly: ./osgk ${action} <idea slug>\n`;
  const cmd = j => `./osgk ${action} --step ${unit.step}${m > 1 ? ` --part ${j}` : ''}`, of = m > 1 ? ` part ${n} of ${m}` : '';
  const head = n < m
    ? `step ${unit.step} of ${unit.of}${of}, ${k} lines: this step continues in ${m - n} more part(s). Run each "next part" command at once, before you reply or do anything else, until the last part. ${PLAIN}\n`
    : `step ${unit.step} of ${unit.of}${of}, ${k} lines. ${PLAIN} Read it again with --step, not by starting the action again.\n`;
  const again = `end of step ${unit.step}${of}, ${k} lines; if you saw fewer, run ${cmd(n)} again plainly.`;
  return head + text + (n < m ? `${again} The step is not complete. Run the next part now: ${cmd(n + 1)}\n` : `${again}\n`);
}
// The units of a card file with their bodies: [{name, step (0 the outline), of, bodies}]. Throws when the outline is over the limit.
export function unitList(text) {
  const u = unitsOf(text), N = u.steps.length;
  const list = [{name: 'the outline', step: 0, of: N, bodies: splitBodies(u.outline)}, ...u.steps.map((t, i) => ({name: `step ${i + 1}`, step: i + 1, of: N, bodies: splitBodies(t)}))];
  if (list[0].bodies.length > 1) throw new Error(`the outline of ${N} steps is over ${MAX_BYTES} bytes`);
  return list;
}
// Delivers a steps card. `make(line)` renders the whole card file with the run block's delivery line; `steps` is their number.
// Returns {name, output, bytes, parts (the number of steps), text}; the output is the outline.
export function deliverSteps({reference, action, make, steps, env = process.env}) {
  const text = make(`delivery: outline and ${steps} steps`), list = unitList(text);
  if (list.length - 1 !== steps) throw new Error(`the card holds ${list.length - 1} steps, not ${steps}`);
  const name = writeCard(reference, text, env);
  return {name, output: renderUnitPart(list[0], list[0].bodies, 1, action), bytes: bytes(text), parts: steps, text};
}
// Step n (part k) of the session's newest card file. Step n for n > 1 waits for step n-1 whole in the session (step-not-read).
export function stepOf({reference, action, n, k = 1, entries, place, env = process.env}) {
  const dir = requestDir(reference, env), name = newestCard(dir);
  if (!name) throw new Error('no card has been made for this session; start the action first');
  const text = readFileSync(join(dir, name), 'utf8');
  if (!isStepsCard(text)) throw new Error(`this session's card for ${action} is delivered in parts; fetch a part with ./osgk ${action} --part <n>`);
  const list = unitList(text), u = list[n];
  if (!u || n < 1) throw new Error(`no step ${n}: the card has ${list.length - 1} steps`);
  if (n > 1) {
    if (!entries) return {refused: `no-session-record (stop): step ${n} needs the session's record to see that step ${n - 1} reached the session whole, and no readable record was found (${place ?? 'no session file was named'}). Fetching steps again cannot help.`};
    const bad = unitMissing(list[n - 1], toolResults(entries), action);
    if (bad.length) return {refused: [`step-not-read (retry-safe): step ${n} waits for step ${n - 1} to be whole in the session, and ${bad.length === 1 ? 'a part of it is' : `${bad.length} of its parts are`} missing or cut.`, ...bad, `Run each command plainly (no pipe, no head or tail, no redirect to a file). When its output has come back, run ./osgk ${action} --step ${n} by itself, not together with it: a step run at the same time is not counted. Nothing was written.`].join('\n')};
  }
  return {output: renderUnitPart(u, u.bodies, k, action)};
}
// The parts of a unit that are printed in the record but not whole (or, with `all`, not whole whether printed or not), as the lines that say how to fetch them.
function unitMissing(u, results, action, all = true, slug = '<idea slug>') {
  const out = [];
  for (let j = 1; j <= u.bodies.length; j++) {
    const lines = renderUnitPart(u, u.bodies, j, action).split('\n').slice(0, -1), best = seenLines(results, lines), k = lines.length;
    if (best === k || (!all && best < 0)) continue;
    const cmd = u.step === 0 ? `Run: ./osgk ${action} ${slug}  (it starts the action again and makes the card)` : `Run: ./osgk ${action} --step ${u.step}${u.bodies.length > 1 ? ` --part ${j}` : ''}`;
    out.push(`${u.name}${u.bodies.length > 1 ? ` part ${j}` : ''}: ${best < 0 ? 'not in the session' : `${best} of ${k} lines`}. ${cmd}`);
  }
  return out;
}
// A route waits for the outline and every step output the command printed in this session (D5): a step not yet fetched does not block it.
function stepsCheck({action, slug, text, entries}) {
  const list = unitList(text), results = toolResults(entries), missing = [];
  missing.push(...unitMissing(list[0], results, action, true, slug));
  for (const u of list.slice(1)) missing.push(...unitMissing(u, results, action, false));
  if (!missing.length) return {ok: true};
  return {ok: false, message: [`card-not-read (retry-safe): this route needs the outline and every step you fetched whole in the session, and ${missing.length} part${missing.length === 1 ? ' is' : 's are'} missing or cut.`, ...missing, 'Run each command plainly (no pipe, no head or tail, no redirect to a file). When their output has come back, run the route again by itself, not together with them: an output run at the same time as the route is not counted. Nothing was committed.'].join('\n')};
}
