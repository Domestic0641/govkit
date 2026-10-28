// Validates the design catalog and renders out/graph.mmd and out/index.html.
// Cards: actions/<id>.md — a small front-matter header (graph data) plus readable sections.
// Usage: node bin/render.mjs [--kit <kit>]
import {readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parseReadableYaml} from './lib/yaml.mjs';
import {ZOOM_CSS, ZOOM_JS} from './lib/zoom.mjs';
import {kitRoot} from './lib/kit.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const kit = kitRoot(root);
const SECTIONS = ['Purpose', 'Invoked when', 'Input', 'On invocation', 'Facts', 'Rules', 'Procedure', 'Dispositions', 'Spec', 'Open questions'];
// First-pass cards (`pass: 1`, schema/card-template.md): norms, inputs, context and dispositions before facts and procedure.
const PASS1 = ['Purpose', 'Inputs', 'Context and session', 'Norms', 'Writes and effects', 'Outcomes and dispositions', 'Open questions'];
const sectionsOf = a => String(a.pass) === '1' ? PASS1 : SECTIONS;
const dispositionsOf = a => a.sections[String(a.pass) === '1' ? 'Outcomes and dispositions' : 'Dispositions'] ?? '';

const loadCard = file => {
  const text = readFileSync(file, 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing front matter`);
  const head = parseReadableYaml(m[1].replace(/\s+#.*$/gm, ''));
  const sections = {};
  let cur = null;
  for (const line of m[2].split('\n')) {
    const h = line.match(/^## (.+)$/);
    if (h) { cur = h[1].trim(); sections[cur] = []; continue; }
    if (cur) sections[cur].push(line);
  }
  for (const k of Object.keys(sections)) sections[k] = sections[k].join('\n').trim();
  return {...head, sections};
};
const actions = readdirSync(join(root, 'actions')).filter(f => f.endsWith('.md')).sort().map(f => loadCard(join(root, 'actions', f)));
const externals = parseReadableYaml(readFileSync(join(root, 'edges.yaml'), 'utf8').replace(/^#.*$/gm, '')).externals ?? [];
const rules = readdirSync(join(root, 'rules')).filter(f => f.endsWith('.md')).map(f => f.replace(/\.md$/, ''));
// rules proposed by a conversion run (headings `## rule.<name>` in conversion/*/rule-candidates.md) are valid card references
const candidateRules = existsSync(join(root, 'conversion')) ? readdirSync(join(root, 'conversion'))
  .map(w => join(root, 'conversion', w, 'rule-candidates.md')).filter(f => existsSync(f))
  .flatMap(f => [...readFileSync(f, 'utf8').matchAll(/^## (rule\.[a-z0-9-]+)\s*$/gm)].map(m => m[1])) : [];
const ids = new Set(actions.map(a => a.id));
const extIds = new Set(externals.map(e => e.id));

// --- validate
const problems = [];
for (const a of actions) {
  for (const s of sectionsOf(a)) if (!(s in a.sections)) problems.push(`${a.id}: missing section "${s}"`);
  for (const r of a.routes ?? []) {
    if (!ids.has(r.to) && !extIds.has(r.to)) problems.push(`${a.id}: route ${r.id} → unknown ${r.to}`);
    if (!dispositionsOf(a).includes(`**${r.id}**`)) problems.push(`${a.id}: route ${r.id} not described under its dispositions`);
  }
  for (const r of new Set((a.sections.Rules ?? '').match(/rule\.[a-z-]+/g) ?? [])) if (!rules.includes(r) && !candidateRules.includes(r)) problems.push(`${a.id}: unknown rule ${r}`);
  for (const loc of ((a.sections["Sources in today's kit"] ?? '').match(/`([^`]+)`/g) ?? []).map(x => x.slice(1, -1))) {
    const [path, anchor] = loc.split('#');
    const file = join(kit, path);
    if (!existsSync(file)) { problems.push(`${a.id}: source path missing ${path}`); continue; }
    if (anchor && !readFileSync(file, 'utf8').split('\n').some(l => /^#{1,6}\s/.test(l) && l.replace(/^#+\s*/, '').trim() === anchor.trim()))
      problems.push(`${a.id}: source heading not found "${anchor}" in ${path}`);
  }
}
for (const r of rules) if (!existsSync(join(root, 'specs', r + '.md'))) problems.push(`rule ${r}: spec missing`);
if (problems.length) { console.error('VALIDATION PROBLEMS:\n' + problems.map(p => ' - ' + p).join('\n')); process.exitCode = 1; }

// --- charts: one per family, phases in lifecycle order, owner stops shown beside the action
const nid = id => 'n_' + id.replace(/[^a-zA-Z0-9]/g, '_');
const arrow = c => c === 'fresh' || c === 'fork' || c === 'return' ? '-.->' : '-->';
const byId = Object.fromEntries(actions.map(a => [a.id, a]));
const charts = [
  {id: 'change', title: 'Change lifecycle', propose: 'change-initiate.propose-meaning', phases: [
    ['Start', ['intake.discover']],
    ['1 · Change Initiate', ['change-initiate.frame-objective', 'research.plan', 'research.run', 'change-initiate.propose-meaning', 'change-initiate.author']],
    ['2 · Plan Review', ['plan-review.preflight', 'plan-review.review', 'change-update.revise']],
    ['3 · Execute', ['change-execute.run', 'worker.execute-unit']],
    ['4 · Change Review', ['change-review.preflight', 'change-review.review']],
    ['5 · Complete', ['change-complete.integrate', 'done']]]},
  {id: 'roadmap', title: 'Roadmap Develop', propose: 'roadmap.propose', phases: [
    ['Start', ['intake.discover']],
    ['1 · Frame and research', ['roadmap.frame', 'research.plan', 'research.run']],
    ['2 · Propose and write', ['roadmap.propose', 'roadmap.author']],
    ['3 · Review', ['roadmap.preflight', 'roadmap.review', 'done']]]},
  {id: 'improvement', title: 'Improvement Capture', propose: 'improvement.propose', phases: [
    ['Start', ['intake.discover']],
    ['1 · Frame and research', ['improvement.frame', 'research.plan', 'research.run']],
    ['2 · Propose and capture', ['improvement.propose', 'improvement.capture', 'done']]]}];
for (const a of actions) if (!charts.some(c => c.phases.some(([, l]) => l.includes(a.id)))) problems.push(`${a.id}: not placed in any chart`);
const stubTitle = {'roadmap-develop': '→ Roadmap Develop chart', 'roadmap.frame': '→ Roadmap Develop chart', 'improvement.frame': '→ Improvement chart', 'change-initiate.frame-objective': '→ Change chart'};
const chartMmd = {};
for (const ch of charts) {
  const inChart = new Set(ch.phases.flatMap(([, l]) => l));
  const L = ['flowchart TD',
    '  classDef accepted fill:#e8f5e9,stroke:#2e7d32', '  classDef s3b fill:#fff8e1,stroke:#f9a825', '  classDef new fill:#e3f2fd,stroke:#1565c0',
    '  classDef ext fill:#f5f5f5,stroke:#999,stroke-dasharray:4 3,color:#555', '  classDef owner fill:#fde68a,stroke:#b45309', '  classDef done fill:#d1fae5,stroke:#047857'];
  for (const [ph, list] of ch.phases) {
    L.push(`  subgraph ${nid(ch.id + ph)}["${ph}"]`, '    direction TB');
    for (const id of list) {
      if (id === 'done') { L.push(`    ${nid(id)}(["Done"]):::done`); continue; }
      const a = byId[id];
      L.push(`    ${nid(id)}["${a.title}<br/><small>${id}</small>"]:::${a.status === '3b' ? 's3b' : a.status}`);
    }
    L.push('  end');
  }
  const stubs = new Set();
  for (const id of inChart) for (const r of byId[id]?.routes ?? []) {
    if (id === 'research.run' && r.to !== ch.propose) continue;
    if (id === 'intake.discover' && !inChart.has(r.to)) continue;
    let to = r.to;
    if (!inChart.has(to)) { to = 'x_' + r.to; if (!stubs.has(to)) { stubs.add(to); L.push(`  ${nid(to)}["${stubTitle[r.to] ?? '→ ' + r.to}"]:::ext`); } }
    L.push(`  ${nid(id)} ${arrow(r.context)}|"${r.id}"| ${nid(to)}`);
  }
  for (const id of inChart) {
    const own = byId[id]?.owner ?? [];
    if (!own.length) continue;
    L.push(`  ${nid('own_' + id)}{{"Owner: ${own.join('<br/>')}"}}:::owner`, `  ${nid(id)} === ${nid('own_' + id)}`);
  }
  for (const id of inChart) if (byId[id]) L.push(`  click ${nid(id)} call showCard("${id}")`);
  chartMmd[ch.id] = L.join('\n') + '\n';
}
const mmd = '%% generated by bin/render.mjs — do not edit\n' + Object.entries(chartMmd).map(([k, v]) => `%% chart: ${k}\n${v}`).join('\n');

// --- minimal markdown → HTML for card sections
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const inline = s => esc(s).replace(/`([^`]+)`/g, (_, c) => /^rule\.[a-z-]+$/.test(c) ? `<a href="#" onclick="showCard('${c}');return false"><code>${c}</code></a>` : `<code>${c}</code>`)
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/_([^_]+)_/g, '<i>$1</i>');
const md = text => {
  const out = []; const stack = [];
  const close = (to = -1) => { while (stack.length && stack.at(-1).indent > to) out.push(`</${stack.pop().tag}>`); };
  let para = [];
  const flush = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
  for (const raw of (text ?? '').split('\n')) {
    const h = raw.match(/^(#{3,4}) (.+)/);
    const li = raw.match(/^(\s*)(-|\d+\.) (.*)/);
    if (h) { flush(); close(); out.push(`<h${h[1].length + 1}>${inline(h[2])}</h${h[1].length + 1}>`); }
    else if (li) {
      flush(); const indent = li[1].length; const tag = li[2] === '-' ? 'ul' : 'ol';
      close(indent);
      if (!stack.length || stack.at(-1).indent < indent) { stack.push({indent, tag}); out.push(`<${tag}>`); }
      out.push(`<li>${inline(li[3])}</li>`);
    } else if (!raw.trim()) { flush(); }
    else if (stack.length && /^\s+/.test(raw)) { out[out.length - 1] = out.at(-1).replace(/<\/li>$/, ' ' + inline(raw.trim()) + '</li>'); }
    else { close(); para.push(raw.trim()); }
  }
  flush(); close(); return out.join('\n');
};
const cardHtml = a => `<h2>${esc(a.title)}</h2><p class="meta">${esc(a.id)} · ${esc(a.status)}${String(a.pass) === '1' ? ' · first pass' : ''}</p>` +
  sectionsOf(a).map(s => s === 'Spec' || s === 'Norms'
    ? `<details open><summary><h3>${s}</h3></summary>${md(a.sections[s])}</details>`
    : `<h3>${s}</h3>${md(a.sections[s])}`).join('') +
  (a.sections["Sources in today's kit"] ? `<details><summary><h3>Sources in today's kit</h3></summary>${md(a.sections["Sources in today's kit"])}</details>` : '');
const cards = Object.fromEntries(actions.map(a => [a.id, cardHtml(a)]));
for (const r of rules) cards[r] = `<h2>${esc(r)}</h2><p class="meta">rule</p>${md(readFileSync(join(root, 'rules', r + '.md'), 'utf8').replace(/^# .*\n/, ''))}` +
  `<details><summary><h3>Spec</h3></summary>${md(readFileSync(join(root, 'specs', r + '.md'), 'utf8').replace(/^# .*\n/, ''))}</details>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><title>OSGK action design</title>
<style>body{font-family:system-ui;margin:0;display:grid;grid-template-columns:minmax(0,1fr) 560px;height:100vh}#g{overflow:auto;padding:12px 20px}#c{overflow:auto;padding:12px 20px;border-left:1px solid #ddd;font-size:16px;line-height:1.5}
h3{margin:18px 0 4px;font-size:15px;color:#333;border-bottom:1px solid #eee}h4,h5{margin:10px 0 2px;font-size:13px}summary h3{display:inline}.meta{color:#777;margin-top:-8px;font-size:12px}code{background:#f3f3f3;padding:0 3px}
nav a{margin-right:12px}.legend{font-size:13px;color:#444}.legend span{display:inline-block;padding:1px 6px;margin-right:6px;border:1px solid #bbb}${ZOOM_CSS}</style>
<script type="module">import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';mermaid.initialize({startOnLoad:true,securityLevel:'loose',flowchart:{htmlLabels:true,useMaxWidth:false,nodeSpacing:40,rankSpacing:55},themeVariables:{fontSize:'17px'}});
const cards=${JSON.stringify(cards)};window.showCard=id=>{document.getElementById('c').innerHTML=cards[id]??'';document.getElementById('c').scrollTop=0;};</script></head>
<body><div id="g"><nav>${charts.map(c => `<a href="#${c.id}">${c.title}</a>`).join('')}</nav>
<p class="legend"><span style="background:#e8f5e9">accepted</span><span style="background:#fff8e1">depends on 3b</span><span style="background:#e3f2fd">new</span><span style="background:#fde68a">owner stop inside the action</span> solid = same session · dotted = new session or hand-back · dashed grey box = continues in another chart. Click an action to read its card.</p>
${problems.length ? '<pre style="color:#b00">' + esc(problems.join('\n')) + '</pre>' : ''}
${charts.map(c => `<h2 id="${c.id}">${c.title}</h2><pre class="mermaid">${esc(chartMmd[c.id])}</pre>`).join('\n')}
<h3>Rules</h3><p>${rules.map(r => `<a href="#" onclick="showCard('${r}');return false">${esc(r)}</a>`).join(' · ')}</p></div>
<div id="c"><p>Click an action in a chart.</p></div><script>${ZOOM_JS}</script></body></html>`;
mkdirSync(join(root, 'out'), {recursive: true});
writeFileSync(join(root, 'out', 'graph.mmd'), mmd);
writeFileSync(join(root, 'out', 'index.html'), html);
console.log(`${actions.length} actions, ${rules.length} rules, ${problems.length} problems → out/graph.mmd, out/index.html`);
