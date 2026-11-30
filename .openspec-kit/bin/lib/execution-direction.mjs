// The plan's Execution direction (C5 design D14): the one section of design.md that change.write writes after the meaning's
// approval. Every other part of the design stays frozen; `withoutDirection` is the text the frozen-design checks compare.
const HEAD = /^#{2,3} execution direction\s*$/i;
export function withoutDirection(text) {
  if (text === null || text === undefined) return text;
  const ls = String(text).split('\n'), i = ls.findIndex(l => HEAD.test(l));
  if (i < 0) return String(text).trimEnd();
  const lv = /^(#+)/.exec(ls[i])[1].length, j = ls.findIndex((l, k) => k > i && new RegExp(`^#{1,${lv}} `).test(l));
  return [...ls.slice(0, i), ...(j < 0 ? [] : ls.slice(j))].join('\n').replace(/\n{3,}/g, '\n\n').trimEnd();
}
// Equal but for the Execution direction section (and trailing space).
export const sameButDirection = (a, b) => a !== null && b !== null && withoutDirection(a) === withoutDirection(b);
// Whether the design has an Execution direction section (`##` or `###`, as the other readers take it) with text: the
// direction, or "none" (D14; Plan Review round 9; Change Review round 1, RF9).
export function hasDirectionSection(text) {
  const ls = String(text ?? '').split('\n'), i = ls.findIndex(l => HEAD.test(l));
  if (i < 0) return false;
  const lv = /^(#+)/.exec(ls[i])[1].length, j = ls.findIndex((l, k) => k > i && new RegExp(`^#{1,${lv}} `).test(l));
  return ls.slice(i + 1, j < 0 ? undefined : j).some(l => l.trim());
}
