// Renders sketch.md (the owner's first-pass writing space) read-only: out/sketch.html.
// The editor (bin/sketch-server.mjs) is the usual way in; this page is for sharing a snapshot.
// Usage: node bin/sketch.mjs
import {writeFileSync, mkdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load, incoming, isOwner, allActions, TEXT_PARTS, ROUTE_FIELDS, FIELD_LABEL} from './lib/sketch.mjs';
import {ZOOM_CSS, ZOOM_JS} from './lib/zoom.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const doc = load(root);
const actions = allActions(doc);
const COLOUR = {blank: '#f5f5f5', draft: '#fff3c4', reviewed: '#e3f2fd', agreed: '#e8f5e9'};

// --- graph
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lab = s => String(s).replace(/"/g, '#quot;');
const nid = id => 'n_' + id.replace(/[^a-zA-Z0-9]/g, '_');
const ids = new Set(actions.map(a => a.id));
const L = ['flowchart TD', '  classDef ext fill:#fff,stroke:#999,stroke-dasharray:4 3,color:#555', '  classDef owner fill:#fde7f3,stroke:#ad1457',
  ...Object.entries(COLOUR).map(([k, c]) => `  classDef ${k} fill:${c},stroke:#888`)];
doc.groups.forEach((g, i) => {
  const own = g.actions.every(isOwner);
  if (!own) L.push(`  subgraph g${i}["${lab(g.name)}"]`, '    direction TB');
  for (const a of g.actions) L.push(isOwner(a) ? `    ${nid(a.id)}(["${lab(a.title)}"]):::owner` : `    ${nid(a.id)}["${lab(a.title)}<br/><small>${lab(a.id)} · ${a.status}</small>"]:::${a.status}`);
  if (!own) L.push('  end');
});
const ext = new Set();
for (const a of actions) for (const r of a.dispositions) {
  if (!r.to) continue;
  if (!ids.has(r.to) && !ext.has(r.to)) { ext.add(r.to); L.push(`  ${nid(r.to)}(["${lab(r.to)}"]):::ext`); }
  const dotted = isOwner(a) || /\b(fresh|fork|isolated)\b/i.test(actions.find(x => x.id === r.to)?.parts.Context ?? '');
  L.push(`  ${nid(a.id)} ${dotted ? '-.->' : '-->'}${r.name ? `|"${lab(r.name)}"|` : ''} ${nid(r.to)}`);
}
for (const a of actions) L.push(`  click ${nid(a.id)} call showCard("${a.id}")`);

// --- side panel
const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/`([^`]+)`/g, '<code>$1</code>');
const md = t => {
  const out = []; let depth = 0;
  for (const raw of t.split('\n')) {
    const li = raw.match(/^(\s*)(?:-|\*|\d+\.)\s+(.*)/);
    if (li) {
      const d = li[1].length >= 2 ? 2 : 1;
      while (depth < d) { out.push('<ul>'); depth++; } while (depth > d) { out.push('</ul>'); depth--; }
      out.push(`<li>${inline(li[2])}</li>`); continue;
    }
    while (depth) { out.push('</ul>'); depth--; }
    if (raw.trim()) out.push(`<p>${inline(raw)}</p>`);
  }
  while (depth) { out.push('</ul>'); depth--; }
  return out.join('');
};
const fields = r => ROUTE_FIELDS.filter(k => r[k]).map(k => `<br><i>${FIELD_LABEL[k]}:</i> ${inline(r[k])}`).join('');
const cards = Object.fromEntries(actions.map(a => [a.id,
  `<h2>${esc(a.title)}</h2><p class="meta">${esc(a.id)}${isOwner(a) ? '' : ` · ${a.status}`}</p>` +
  (isOwner(a) ? '' : `<h3>Arrives with</h3>` + (incoming(doc, a.id).map(r => `<p><b>${esc(r.fromTitle)}</b> (${esc(r.name)})${fields(r)}</p>`).join('') || '<p class="empty">—</p>') +
    TEXT_PARTS.map(s => `<h3>${s}</h3>${a.parts[s] ? md(a.parts[s]) : '<p class="empty">—</p>'}`).join('')) +
  `<h3>Dispositions</h3>` + (a.dispositions.map(r => `<p><b>${esc(r.name)}</b> → ${esc(r.to)}${fields(r)}</p>`).join('') || '<p class="empty">—</p>')]));

const title = doc.title ?? 'Sketch';
const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title>
<style>body{font-family:system-ui;margin:0;display:grid;grid-template-columns:minmax(0,1fr) 620px;height:100vh}#g{overflow:auto;padding:12px 20px}#c{overflow:auto;padding:12px 20px;border-left:1px solid #ddd;font-size:16px;line-height:1.5}
h3{margin:18px 0 4px;font-size:16px;color:#333;border-bottom:1px solid #eee}.meta{color:#777;margin-top:-8px;font-size:13px}.empty{color:#aaa}code{background:#f3f3f3;padding:0 3px}.legend{font-size:13.5px;color:#444}.legend span{display:inline-block;padding:1px 6px;margin-right:6px;border:1px solid #bbb}${ZOOM_CSS}</style>
<script type="module">import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';mermaid.initialize({startOnLoad:true,securityLevel:'loose',flowchart:{htmlLabels:true,useMaxWidth:false,nodeSpacing:40,rankSpacing:55},themeVariables:{fontSize:'17px'}});
const cards=${JSON.stringify(cards).replace(/</g, '\\u003c')};window.showCard=id=>{document.getElementById('c').innerHTML=cards[id]??'';document.getElementById('c').scrollTop=0;};</script></head>
<body><div id="g"><h2>${esc(title)}</h2>
<p class="legend">${Object.entries(COLOUR).map(([k, c]) => `<span style="background:${c}">${k}</span>`).join('')}<span style="background:#fde7f3">you</span> Read-only snapshot; edit in the editor. Click an action to read it.</p>
<pre class="mermaid">${esc(L.join('\n'))}</pre></div>
<div id="c"><p>Click an action.</p></div><script>${ZOOM_JS}</script></body></html>`;
mkdirSync(join(root, 'out'), {recursive: true});
writeFileSync(join(root, 'out', 'sketch.html'), html);
const by = s => actions.filter(a => !isOwner(a) && a.status === s).length;
console.log(`${actions.length - 1} actions in ${doc.groups.length - 1} workflows; ${by('draft')} draft, ${by('reviewed')} reviewed, ${by('agreed')} agreed, ${by('blank')} blank → out/sketch.html`);
