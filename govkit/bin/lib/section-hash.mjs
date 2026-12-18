import {createHash} from 'node:crypto';

const canonical = text => String(text ?? '').replace(/\r\n?/g, '\n').replace(/\n*$/, '\n');
const digest = (name, text) => {
  const body = canonical(text);
  return 'sha256:' + createHash('sha256').update(`v1\0${name}\0${Buffer.byteLength(body, 'utf8')}\0${body}`).digest('hex');
};

// Scan fences before headings so code examples cannot change the section boundaries.
export function parseChangeSections(text) {
  const lines = canonical(text).split('\n');
  lines.pop();
  const sections = {intent: [], intentScope: [], ratings: [], plan: {meaning: [], exceptions: [], tasks: []}, delivery: []};
  let top = null, part = null, fence = null;
  const seen = new Set(), subsections = new Set(), preamble = [];
  for (const line of lines) {
    if (fence) {
      const close = /^ {0,3}(`+|~+)[ \t]*$/.exec(line);
      if (close && close[1][0] === fence.char && close[1].length >= fence.length) fence = null;
    } else {
      const open = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
      if (open && (open[1][0] !== '`' || !open[2].includes('`'))) fence = {char: open[1][0], length: open[1].length};
      else {
        const h = /^ {0,3}(#{1,6})(?:[ \t]+(.*)|[ \t]*)$/.exec(line);
        if (h) {
          const title = (h[2] ?? '').replace(/[ \t]+#+[ \t]*$/, '').trim();
          if (h[1].length === 1) {
            const name = new Map([['Intent', 'intent'], ['Plan', 'plan'], ['Delivery', 'delivery']]).get(title);
            if (!name) throw new Error(`unknown top-level heading: ${title}`);
            if (seen.has(name)) throw new Error(`duplicate section: ${title}`);
            seen.add(name); top = name; part = name === 'plan' ? 'meaning' : name === 'intent' ? 'scope' : null;
          } else if (top === 'intent' && h[1].length === 2) {
            if (/^Ratings & models$/i.test(title)) {
              if (subsections.has('intent.ratings')) throw new Error(`duplicate intent section: ${title}`);
              subsections.add('intent.ratings'); part = 'ratings';
            } else part = 'scope';
          } else if (top === 'plan' && h[1].length === 2) {
            const special = new Map([['Execution exceptions', 'exceptions'], ['Tasks', 'tasks']]).get(title);
            if (special) {
              if (subsections.has(special)) throw new Error(`duplicate plan section: ${title}`);
              subsections.add(special); part = special;
            } else part = 'meaning';
          }
        }
      }
    }
    if (!top) preamble.push(line);
    else if (top === 'plan') sections.plan[part].push(line);
    else if (top === 'intent') {
      sections.intent.push(line);
      if (part === 'ratings') sections.ratings.push(line);
      else sections.intentScope.push(line);
    } else sections[top].push(line);
  }
  if (fence) throw new Error('unclosed fence');
  if (!seen.has('intent')) throw new Error('missing Intent section');
  sections.intent.unshift(...preamble);
  sections.intentScope.unshift(...preamble);
  return {intent: sections.intent.join('\n'), intentScope: sections.intentScope.join('\n'), ratings: sections.ratings.join('\n'), plan: Object.fromEntries(Object.entries(sections.plan).map(([k, v]) => [k, v.join('\n')])), delivery: sections.delivery.join('\n')};
}
// The three implementation metadata sections are not part of protected plan meaning.
export function protectedPlanMeaning(text) {
  const out = [], metadata = new Set(['parts affected', 'kit text proof', 'research relied on']);
  let skip = false, fence = null;
  for (const line of String(text ?? '').replace(/\r\n?/g, '\n').split('\n')) {
    if (fence) {
      const close = /^ {0,3}(`+|~+)[ \t]*$/.exec(line);
      if (close && close[1][0] === fence[0] && close[1].length >= fence.length) fence = null;
    } else {
      const open = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
      if (open && (open[1][0] !== '`' || !open[2].includes('`'))) fence = open[1];
      else {
        const h = /^ {0,3}##(?:[ \t]+(.*)|[ \t]*)$/.exec(line);
        if (h) skip = metadata.has((h[1] ?? '').replace(/[ \t]+#+[ \t]*$/, '').trim().toLowerCase());
      }
    }
    if (!skip) out.push(line);
  }
  return out.join('\n');
}
export function hashLegacyPlanMeaning(text) {
  const s = typeof text === 'string' ? parseChangeSections(text) : text;
  return digest('plan.meaning', s.plan.meaning);
}
export const hashExecutionExceptions = text => digest('plan.exceptions', text);
export function hashLegacyIntent(text) {
  const s = typeof text === 'string' ? parseChangeSections(text) : text;
  return digest('intent', s.intent);
}
export function hashSections(text) {
  const s = typeof text === 'string' ? parseChangeSections(text) : text;
  return {intent: digest('intent', s.intentScope ?? s.intent), ratings: digest('ratings', s.ratings ?? ''), plan: {meaning: digest('plan.meaning', protectedPlanMeaning(s.plan.meaning)), exceptions: hashExecutionExceptions(s.plan.exceptions), tasks: digest('plan.tasks', s.plan.tasks)}, delivery: digest('delivery', s.delivery)};
}
export function diffSectionHashes(a, b) {
  return ['intent', 'ratings', 'plan.meaning', 'plan.exceptions', 'plan.tasks', 'delivery'].filter(key => {
    const get = obj => key.split('.').reduce((v, k) => v?.[k], obj);
    return get(a) !== get(b);
  });
}
