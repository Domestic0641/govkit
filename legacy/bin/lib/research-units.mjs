// The research units of idea.research's plan and their report files (Sb D2). Node built-ins only; names no harness.
// A unit is a section `### Unit <name>` in the body of the newest drafted plan entry of `ideas/<slug>/research.md` in the
// primary checkout. Its text is the unit's packet; its tick items (`- [ ] …`) are its questions; a line `Where: here, <reason>` or
// `Where: fresh, <reason>` records the hand-on choice and its reason. A unit's report entries are drafted in `ideas/<slug>/research/<unit>.md`.
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {parseRecord, serializeRecord, get, numberOf, setHeader} from './records.mjs';

export const UNIT_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const OUTCOMES = ['answered', 'stopped at the budget', 'blocked', 'owner question'];
export const unitFile = (slug, unit) => `ideas/${slug}/research/${unit}.md`;
const read = p => existsSync(p) ? readFileSync(p, 'utf8') : null;

// The units of the newest plan entry: [{name, where, packet, questions}], in the plan's order. [] when there is no plan.
export function planUnits(primary, slug) {
  const text = read(join(primary, `ideas/${slug}/research.md`));
  if (!text) return [];
  let entries; try { entries = parseRecord(text).entries; } catch { return []; }
  const plan = entries.filter(e => get(e, 'kind') === 'plan').at(-1);
  if (!plan) return [];
  const lines = plan.rest, units = [];
  let u = null;
  const direction = executionDirectionOf(lines);
  for (const l of lines) {
    const m = l.match(/^### Unit (\S+)\s*$/);
    if (m) { u = {name: m[1], lines: []}; units.push(u); continue; }
    if (u && /^#{1,3} /.test(l)) { u = null; continue; }
    if (u) u.lines.push(l);
  }
  return units.map(x => {
    const packet = x.lines.join('\n').trim();
    const w = packet.match(/^Where: (here|fresh)(?:, *(\S.*?))?\s*$/m) ?? [];
    return {name: x.name, packet, where: w[1] ?? null, reason: w[2] ?? null, direction,
      questions: x.lines.filter(l => /^- \[[ x]\] \S/.test(l)).map(l => l.replace(/^- \[[ x]\] /, ''))};
  });
}

// C6 D9 return 4: the plan entry's "## Execution direction" section, which every unit's packet carries; null when the plan has none.
function executionDirectionOf(lines) {
  const i = lines.findIndex(l => /^## Execution direction\s*$/i.test(l));
  if (i < 0) return null;
  const out = [];
  for (let k = i + 1; k < lines.length && !/^## /.test(lines[k]); k++) out.push(lines[k]);
  return out.join('\n').trim() || 'none';
}

// The unit's packet, or a refusal text (packet-missing): no plan, no such unit, no question, no `Where:` line or no reason on it, or a section
// that ends without its "What to return" line (truncated).
export function packetOf(primary, slug, unit) {
  if (!UNIT_RE.test(unit ?? '')) return {ok: false, why: `"${unit ?? ''}" is not a unit name (lowercase words joined by hyphens)`};
  const units = planUnits(primary, slug);
  if (!units.length) return {ok: false, why: `ideas/${slug}/research.md in ${primary} has no drafted plan entry with a "### Unit <name>" section`};
  const u = units.find(x => x.name === unit);
  if (!u) return {ok: false, why: `the plan names no unit "${unit}" (its units: ${units.map(x => x.name).join(', ')})`};
  if (units.filter(x => x.name === unit).length > 1) return {ok: false, why: `the plan names unit "${unit}" twice, so its packet is inconsistent`};
  if (!u.questions.length) return {ok: false, why: `unit "${unit}" has no question (a "- [ ] …" line)`};
  if (!u.where) return {ok: false, why: `unit "${unit}" has no "Where: here, <reason>" or "Where: fresh, <reason>" line`};
  if (!u.reason) return {ok: false, why: `unit "${unit}"'s Where: line gives no reason ("Where: ${u.where}, <reason>")`};
  if (!/^What to return: \S/m.test(u.packet)) return {ok: false, why: `unit "${unit}" has no "What to return:" line, so its packet is truncated`};
  // C6 D9 return 4: the packet carries the plan's Execution direction, in full, or says there is none
  const direction = u.direction ?? 'none (the plan entry has no "## Execution direction" section)';
  return {ok: true, unit: {...u, packet: `${u.packet}\n\nExecution direction (the research plan's, for every unit):\n${direction}`}};
}

// The unit's drafted report entries and whether each question has one with its outcome. {ok, reports, why}
export function unitReports(primary, slug, unit, questions) {
  const text = read(join(primary, unitFile(slug, unit)));
  if (!text) return {ok: false, reports: [], why: `${unitFile(slug, unit)} has no report entry`};
  let entries; try { entries = parseRecord(text).entries; } catch (e) { return {ok: false, reports: [], why: `${unitFile(slug, unit)}: ${e.message}`}; }
  const reports = entries.filter(e => get(e, 'kind') === 'report');
  const bad = reports.filter(e => !OUTCOMES.includes(String(get(e, 'outcome') ?? '').trim()));
  if (bad.length) return {ok: false, reports, why: `${unitFile(slug, unit)} entry ${numberOf(bad[0])} has no outcome (${OUTCOMES.join(', ')})`};
  if (reports.length < questions.length) return {ok: false, reports, why: `${unitFile(slug, unit)} has ${reports.length} report entr${reports.length === 1 ? 'y' : 'ies'} for ${questions.length} question${questions.length === 1 ? '' : 's'}`};
  return {ok: true, reports};
}

// The fold (Sb D2): the unit files' entries appended to research.md, numbered after its last entry in the order of the plan's
// units. Returns {text, files: [unit file paths], added: n, choice: 'here ×a, fresh ×b, <reasons>'} or null when there is no
// unit file. The reasons are the units' `Where:` reasons, each once, in the plan's order, joined by "; " (S §7).
export function fold(primary, slug) {
  const units = planUnits(primary, slug), dir = join(primary, `ideas/${slug}/research`);
  const present = existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)) : [];
  if (!present.length) return null;
  const stray = present.filter(n => !units.some(u => u.name === n));
  if (stray.length) throw Object.assign(new Error(`unit-unknown (retry-safe): ${stray.map(n => unitFile(slug, n)).join(', ')} belongs to no unit of the plan. Nothing was committed.`), {refusal: true});
  const path = join(primary, `ideas/${slug}/research.md`), rec = parseRecord(readFileSync(path, 'utf8'));
  let n = Math.max(0, ...rec.entries.map(e => Number(numberOf(e)) || 0)), added = 0;
  const files = [], count = {here: 0, fresh: 0}, reasons = [];
  for (const u of units) {
    if (!present.includes(u.name)) continue;
    const f = unitFile(slug, u.name); files.push(f); count[u.where ?? 'here']++; if (u.reason && !reasons.includes(u.reason)) reasons.push(u.reason);
    for (const e of parseRecord(readFileSync(join(primary, f), 'utf8')).entries) {
      const k = e.header.find(h => h.key === 'entry'); k.value = String(++n); delete k.raw; added++;
      rec.pieces.push(e); rec.entries.push(e);
    }
  }
  const choice = [count.here ? `here ×${count.here}` : null, count.fresh ? `fresh ×${count.fresh}` : null].filter(Boolean).join(', ') + (reasons.length ? `, ${reasons.join('; ')}` : '');
  return {text: serializeRecord(rec), files, added, choice};
}
