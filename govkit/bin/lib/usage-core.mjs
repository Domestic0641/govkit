// Pure usage cost and formatting helpers. No I/O imports.
export const whole = n => { const x = Math.floor(Number(n)); return Number.isFinite(x) && x > 0 ? x : 0; };

// {usd, tokens: {input, output, cached}, unpriced: [models]}. A model is looked up by its last path segment.
export function costOf(usages, prices) {
  const tokens = {input: 0, output: 0, cached: 0}, unpriced = [];
  let usd = 0, priced = 0;
  for (const u of usages ?? []) {
    if (!u) continue;
    tokens.input += whole(u.input); tokens.output += whole(u.output); tokens.cached += whole(u.cached);
    const name = String(u.model ?? '').split('/').at(-1), p = prices?.models?.[name];
    if (!p || [p.input, p.output, p['cache-read']].some(x => typeof x !== 'number')) { if (!unpriced.includes(u.model)) unpriced.push(u.model); continue; }
    usd += (whole(u.input) * p.input + whole(u.output) * p.output + whole(u.cached) * p['cache-read']) / 1e6;
    priced++;
  }
  return {usd: priced ? usd : null, tokens, unpriced};
}

const n = x => x.toLocaleString('en-US');
const days = (from, to) => (Date.parse(to) - Date.parse(from)) / 86_400_000;
// One line: the cost so far, the models with no price, and whether the price table is old.
export function costLine(cost, prices, {today} = {}) {
  const t = cost?.tokens ?? {input: 0, output: 0, cached: 0};
  if (!cost || (t.input + t.output + t.cached === 0 && !cost.unpriced?.length)) return 'cost so far: not recorded';
  const usd = cost.usd === null ? 'unknown' : `about $${cost.usd.toFixed(2)}`;
  let line = `cost so far: ${usd} at list prices (${n(t.input)} tokens in, ${n(t.output)} out, ${n(t.cached)} cached; cache-write tokens are not reported by the launcher and are not counted)`;
  if (cost.unpriced?.length) line += ` · no price for ${cost.unpriced.join(', ')}`;
  const now = today ?? new Date().toISOString().slice(0, 10);
  if (prices?.date && days(prices.date, now) > 60) line += ` · the price table is dated ${prices.date}, older than 60 days`;
  return line;
}
