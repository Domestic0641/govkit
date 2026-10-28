// Browser editor for sketch.md: graph on the left, the selected card on the right, with the earlier
// draft card under each part and the kit sources one click away. Saves to sketch.md.
// Also serves out/ (index.html, sketch.html) and kit files read-only (/kit?path=...#heading). No dependencies.
// Usage: node bin/sketch-server.mjs [--host <host>] [--port 8765] [--kit <kit>]   (host defaults to 127.0.0.1)
import {createServer} from 'node:http';
import {readFileSync, writeFileSync, renameSync, existsSync} from 'node:fs';
import {join, dirname, normalize, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {ZOOM_CSS, ZOOM_JS} from './lib/zoom.mjs';
import {kitRoot} from './lib/kit.mjs';
import {parse, serialize, references, TEXT_PARTS, STATUSES, ROUTE_FIELDS} from './lib/sketch.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : d; };
const host = arg('--host', '127.0.0.1'), port = Number(arg('--port', 8765));
const kit = kitRoot(root);
const file = join(root, 'sketch.md');

const read = () => parse(readFileSync(file, 'utf8'));
const write = doc => { const tmp = file + '.tmp'; writeFileSync(tmp, serialize(doc)); renameSync(tmp, file); };
const find = (doc, id) => { for (const g of doc.groups) { const i = g.actions.findIndex(a => a.id === id); if (i > -1) return {g, i}; } return null; };
const clean = a => ({
  id: String(a.id).trim(), title: String(a.title ?? '').trim() || String(a.id).trim(),
  status: STATUSES.includes(a.status) ? a.status : 'blank',
  parts: Object.fromEntries(TEXT_PARTS.map(p => [p, String(a.parts?.[p] ?? '')])),
  dispositions: (a.dispositions ?? []).map(r => ({name: String(r.name ?? ''), to: String(r.to ?? ''), ...Object.fromEntries(ROUTE_FIELDS.map(k => [k, String(r[k] ?? '')]))})).filter(r => r.name.trim() || r.to.trim()),
});
const ID = /^[a-z0-9][a-z0-9.-]*$/;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const body = req => new Promise((res, rej) => { let s = ''; req.on('data', c => { s += c; if (s.length > 2e6) rej(new Error('too large')); }); req.on('end', () => res(s ? JSON.parse(s) : {})); });
const json = (res, code, v) => { res.writeHead(code, {'content-type': 'application/json'}); res.end(JSON.stringify(v)); };

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    const m = url.pathname.match(/^\/api\/action\/([^/]+)$/);
    if (url.pathname === '/' || url.pathname === '/edit') { res.writeHead(200, {'content-type': 'text/html; charset=utf-8'}); return res.end(PAGE); }
    if (url.pathname === '/api/data' && req.method === 'GET') return json(res, 200, {doc: read(), refs: references(root, read())});
    if (url.pathname === '/kit' && req.method === 'GET') {
      const rel = url.searchParams.get('path') ?? '', p = normalize(join(kit, rel));
      if (!p.startsWith(kit + sep) || !/\.(md|ya?ml)$/.test(p) || !existsSync(p)) return json(res, 404, {error: `not a kit file: ${rel}`});
      res.writeHead(200, {'content-type': 'text/html; charset=utf-8'});
      return res.end(kitPage(rel, readFileSync(p, 'utf8'), url.searchParams.get('h') ?? ''));
    }
    if (m && req.method === 'PUT') {
      const id = decodeURIComponent(m[1]); const {action, group} = await body(req);
      const doc = read(); const at = find(doc, id);
      if (!at) return json(res, 404, {error: `no action ${id}`});
      const next = clean({...action, id});
      if (group && group !== at.g.name) {
        at.g.actions.splice(at.i, 1);
        let g = doc.groups.find(x => x.name === group); if (!g) { g = {name: group, actions: []}; doc.groups.push(g); }
        g.actions.push(next);
      } else at.g.actions[at.i] = next;
      write(doc); return json(res, 200, {ok: true});
    }
    if (url.pathname === '/api/action' && req.method === 'POST') {
      const {id, title, group} = await body(req);
      if (!ID.test(id ?? '')) return json(res, 400, {error: 'id: lower-case letters, digits, dots and dashes'});
      const doc = read(); if (find(doc, id)) return json(res, 409, {error: `${id} exists`});
      let g = doc.groups.find(x => x.name === group); if (!g) { g = {name: group || 'Other', actions: []}; doc.groups.push(g); }
      g.actions.push(clean({id, title, parts: {}, dispositions: []}));
      write(doc); return json(res, 200, {ok: true});
    }
    if (m && req.method === 'DELETE') {
      const doc = read(); const at = find(doc, decodeURIComponent(m[1]));
      if (!at) return json(res, 404, {error: 'not found'});
      at.g.actions.splice(at.i, 1); write(doc); return json(res, 200, {ok: true});
    }
    if (req.method === 'GET' && /^\/[a-z0-9.-]+\.(html|mmd)$/.test(url.pathname)) {
      const p = normalize(join(root, 'out', url.pathname));
      if (p.startsWith(join(root, 'out')) && existsSync(p)) { res.writeHead(200, {'content-type': url.pathname.endsWith('.html') ? 'text/html; charset=utf-8' : 'text/plain'}); return res.end(readFileSync(p)); }
    }
    json(res, 404, {error: 'not found'});
  } catch (e) { json(res, 500, {error: String(e.message ?? e)}); }
}).listen(port, host, () => console.log(`sketch editor on http://${host}:${port}/ (kit: ${kit})`));

// A kit file rendered read-only, scrolled to the requested heading, which is highlighted.
const kitPage = (rel, text, heading) => `<!doctype html><html><head><meta charset="utf-8"><title>${esc(rel)}</title>
<style>body{font:16px/1.55 system-ui;max-width:900px;margin:0 auto;padding:16px 24px}code{background:#f3f3f3;padding:0 3px}pre{background:#f6f6f6;padding:8px;overflow:auto}
.hit{background:#fff3c4;outline:4px solid #fff3c4}.path{color:#666;font-size:14px;border-bottom:1px solid #ddd;padding-bottom:6px}</style>
<script src="https://cdn.jsdelivr.net/npm/marked@12/marked.min.js"></script></head>
<body><div class="path">Kit (read-only): <b>${esc(rel)}</b>${heading ? ` · ${esc(heading)}` : ''}</div><div id="doc"></div>
<script>const text = ${JSON.stringify(text).replace(/</g, '\\u003c')}, h = ${JSON.stringify(heading)};
document.getElementById('doc').innerHTML = marked.parse(text.replace(/^---\\n[\\s\\S]*?\\n---\\n/, ''));
if (h) { const el = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].find(x => x.textContent.trim() === h); if (el) { el.classList.add('hit'); el.scrollIntoView(); } }</script></body></html>`;

const PAGE = String.raw`<!doctype html><html><head><meta charset="utf-8"><title>Sketch editor</title>
<style>
body{font-family:system-ui;margin:0;display:grid;grid-template-columns:minmax(0,1fr) 720px;height:100vh;font-size:16px}
#g{overflow:auto;padding:10px 16px}#e{overflow:auto;padding:12px 18px 60px;border-left:1px solid #ddd;background:#fcfcfc}
h2{margin:4px 0}.legend span{display:inline-block;padding:1px 6px;margin-right:6px;border:1px solid #bbb;font-size:13.5px}
label.part{display:block;font-weight:600;margin:18px 0 4px;color:#333}
textarea{width:100%;box-sizing:border-box;font:15px/1.5 system-ui;padding:6px;border:1px solid #ccc;border-radius:4px;min-height:54px;resize:vertical}
input,select{font:15px system-ui;padding:4px;border:1px solid #ccc;border-radius:4px}
details.ref{margin:4px 0 0;font-size:14.5px;color:#444}details.ref summary{cursor:pointer;color:#1565c0}
.kitref .body{max-height:520px!important;background:#fffaf0!important;border-left-color:#ffb74d!important}details.ref .body{background:#f3f6fa;border-left:3px solid #90caf9;padding:4px 10px;margin-top:4px;max-height:360px;overflow:auto}
.route{border:1px solid #ddd;border-radius:6px;padding:8px;margin:8px 0;background:#fff}
.route .row{display:grid;grid-template-columns:90px 1fr;gap:6px;align-items:start;margin:4px 0}.route .row span{color:#555;padding-top:5px}
.arrive{border-left:3px solid #bbb;padding:2px 10px;margin:6px 0;font-size:15px;background:#fff}.arrive b{color:#333}
.links a{display:block;margin:2px 0;font-size:14.5px}
button{font:14px system-ui;padding:4px 10px;border:1px solid #bbb;border-radius:4px;background:#fff;cursor:pointer}button:hover{background:#eee}
#status{font-size:13px;color:#777;margin-left:8px}.hint{color:#666;font-size:13.5px;font-weight:400}
.top{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
${ZOOM_CSS}</style>
<script src="https://cdn.jsdelivr.net/npm/marked@12/marked.min.js"></script>
<script type="module">
import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
mermaid.initialize({startOnLoad:false,securityLevel:'loose',flowchart:{htmlLabels:true,useMaxWidth:false,nodeSpacing:40,rankSpacing:55},themeVariables:{fontSize:'17px'}});
let data, current = null, timer = null, dirty = false;
const TEXT = ['Context','Model','Norms','Writes and effects','Open questions'];
const FIELDS = [['when','When','The criteria for taking this route'],['handsOn','Hands on','What the next action receives']];
const DRAFT_FIELDS = [...FIELDS, ['context','Context (next action)'], ['model','Model (next action)']];
const HELP = {
  'Context': 'Which session this action runs in (same, fresh, fork, isolated), and why.',
  'Model': 'Which model and reasoning it gets, and why.',
  'Norms': 'How the agent must behave: the few rules its instructions are built and tested against, each with a scenario or two.',
  'Writes and effects': 'Everything it writes or changes, and when (before or after which approval); what it must not change.',
  'Open questions': 'What is still undecided.',
};
const COLOUR = {blank:'#f5f5f5', draft:'#fff3c4', reviewed:'#e3f2fd', agreed:'#e8f5e9'};
const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const lab = s => String(s).replace(/"/g,'#quot;');
const nid = id => 'n_' + id.replace(/[^a-zA-Z0-9]/g,'_');
const actions = () => data.doc.groups.flatMap(g => g.actions);
const isOwner = a => a.id === 'owner';
const groupOf = id => data.doc.groups.find(g => g.actions.some(a => a.id === id))?.name;
const incoming = id => actions().flatMap(a => a.dispositions.filter(r => r.to === id).map(r => ({from: a, r})));
const md = s => marked.parse(String(s ?? ''));

async function load() { data = await (await fetch('/api/data')).json(); await draw(); }
async function draw() {
  const ids = new Set(actions().map(a => a.id));
  const L = ['flowchart TD','  classDef ext fill:#fff,stroke:#999,stroke-dasharray:4 3,color:#555','  classDef owner fill:#fde7f3,stroke:#ad1457','  classDef sel stroke:#d32f2f,stroke-width:4px'];
  for (const [k, c] of Object.entries(COLOUR)) L.push('  classDef ' + k + ' fill:' + c + ',stroke:#888');
  data.doc.groups.forEach((g, i) => {
    const own = g.actions.every(isOwner);
    if (!own) L.push('  subgraph g' + i + '["' + lab(g.name) + '"]', '    direction TB');
    for (const a of g.actions) L.push('    ' + nid(a.id) + (isOwner(a) ? '(["' + lab(a.title) + '"]):::owner' : '["' + lab(a.title) + '<br/><small>' + lab(a.id) + ' · ' + (a.status || 'blank') + '</small>"]:::' + (a.status || 'blank')));
    if (!own) L.push('  end');
  });
  const ext = new Set();
  for (const a of actions()) for (const r of a.dispositions) {
    if (!r.to.trim()) continue;
    if (!ids.has(r.to) && !ext.has(r.to)) { ext.add(r.to); L.push('  ' + nid(r.to) + '(["' + lab(r.to) + '"]):::ext'); }
    const ctx = actions().find(x => x.id === r.to)?.parts?.Context ?? '';
    const arrow = isOwner(a) || /\b(fresh|fork|isolated)\b/i.test(ctx) ? '-.->' : '-->';
    L.push('  ' + nid(a.id) + ' ' + arrow + (r.name.trim() ? '|"' + lab(r.name) + '"|' : '') + ' ' + nid(r.to));
  }
  if (current) L.push('  class ' + nid(current) + ' sel');
  for (const a of actions()) L.push('  click ' + nid(a.id) + ' call pick("' + a.id + '")');
  const {svg, bindFunctions} = await mermaid.render('graph' + Date.now(), L.join('\n'));
  const el = document.getElementById('chart'); el.innerHTML = svg; bindFunctions?.(el);
}
const R = id => data.refs[id] ?? {};
const box = (summary, html, open, cls) => html ? '<details class="ref' + (cls ? ' ' + cls : '') + '"' + (open ? ' open' : '') + '><summary>' + summary + '</summary><div class="body">' + html + '</div></details>' : '';
const ref = (id, part) => { const d = R(id).draft?.[part]; return box('Agent draft' + (R(id).from !== id ? ' (from ' + esc(R(id).from) + ')' : ''), d ? md(d) : '', false); };
const routeDraft = (id, name) => { const r = R(id).draft?.Dispositions?.[name]; return r ? box('Agent draft', DRAFT_FIELDS.filter(([k]) => r[k]).map(([k, l]) => '<p><i>' + l + ':</i> ' + esc(r[k]) + '</p>').join(''), false) : ''; };
const sourceLinks = text => {
  const xs = [...String(text ?? '').matchAll(/\u0060([^\u0060]+)\u0060/g)].map(m => m[1]).filter(x => /\.(md|ya?ml)(#|$)/.test(x));
  return '<div class="links">' + xs.map(x => { const [p, h] = x.split('#'); return '<a target="_blank" href="/kit?path=' + encodeURIComponent(p) + (h ? '&h=' + encodeURIComponent(h) : '') + '">' + esc(x) + ' ↗</a>'; }).join('') + '</div>';
};
const auto = ta => { ta.style.height = 'auto'; ta.style.height = Math.max(54, ta.scrollHeight + 2) + 'px'; };
function routeHtml(r, i) {
  return '<div class="route" data-i="' + i + '">' +
    '<div class="row"><span>Name</span><input data-f="name" value="' + esc(r.name) + '" placeholder="e.g. objective approved"></div>' +
    '<div class="row"><span>Goes to</span><input data-f="to" list="targets" value="' + esc(r.to) + '" placeholder="an action id, done, or anything else"></div>' +
    FIELDS.map(([k, l, ph]) => '<div class="row"><span>' + l + '</span><textarea data-f="' + k + '" placeholder="' + ph + '">' + esc(r[k]) + '</textarea></div>').join('') + routeDraft(current, r.name) +
    '<div style="text-align:right"><button data-del="' + i + '">Remove route</button></div></div>';
}
function arrivesHtml(id) {
  const xs = incoming(id);
  if (!xs.length) return '<p class="hint">No route leads here yet.</p>';
  return xs.map(({from, r}) => '<div class="arrive"><b>' + esc(from.title) + '</b> (' + esc(r.name) + ')' +
    FIELDS.filter(([k]) => r[k]?.trim()).map(([k, l]) => '<br><i>' + l + ':</i> ' + esc(r[k])).join('') + '</div>').join('');
}
window.pick = async id => {
  if (dirty) await save();
  current = id; const a = actions().find(x => x.id === id); if (!a) return; history.replaceState(null, '', '#' + id);
  const e = document.getElementById('e'); const own = isOwner(a);
  e.innerHTML = '<div class="top"><h2 style="flex:1">' + esc(a.title) + '</h2><button id="save">Save</button><span id="status">saved</span></div>' +
    '<div class="hint">' + esc(a.id) + ' · ' + esc(groupOf(id)) + '</div>' +
    '<label class="part">Title</label><input id="title" style="width:100%" value="' + esc(a.title) + '">' +
    (own ? '<p class="hint">You: each route below is a way you enter the graph directly.</p>' :
    '<label class="part">Status</label><select id="st">' + ['blank','reviewed','agreed'].map(s => '<option' + (s === (a.status || 'blank') ? ' selected' : '') + '>' + s + '</option>').join('') + '</select>' +
    '<label class="part">Workflow</label><input id="group" list="groups" value="' + esc(groupOf(id)) + '">' +
    box('<b>Kit reference and draft check</b> (reference.md' + (R(id).from !== id ? ', ' + esc(R(id).from) : '') + ')', R(id).kit ? md(R(id).kit) : '', false, 'kitref') +
    '<label class="part">Arrives with <span class="hint">From the routes into this action; edit them on the action they leave from.</span></label>' + arrivesHtml(id) +
    TEXT.map(p => '<label class="part">' + p + ' <span class="hint">' + HELP[p] + '</span></label><textarea data-part="' + p + '">' + esc(a.parts[p]) + '</textarea>' + ref(id, p)).join('') +
    box('Agent draft: sources', R(id).draft?.Sources ? sourceLinks(R(id).draft.Sources) : '', false)) +
    '<label class="part">Dispositions <span class="hint">The routes out: when each is taken and what it hands on.</span></label>' + 
    '<div id="routes">' + a.dispositions.map(routeHtml).join('') + '</div><button id="addRoute">Add route</button>' +
    (own ? '' : '<hr style="margin:24px 0 8px">' + box('Whole agent draft (drafts.md)', R(id).draft?.full ? md(R(id).draft.full) : '', false) + box('Earlier pilot card (actions/)', R(id).pilot ? md(R(id).pilot.replace(/^---[\s\S]*?---/, '')) : '', false) +
    '<p style="margin-top:24px"><button id="delete">Delete this action</button></p>');
  e.querySelectorAll('textarea').forEach(auto);
  e.oninput = ev => { if (ev.target.tagName === 'TEXTAREA') auto(ev.target); changed(); };
  e.onchange = ev => { if (ev.target.id === 'st') changed(); };
  e.querySelector('#save').onclick = () => save();
  e.querySelector('#addRoute').onclick = () => { collect(); a.dispositions.push({name:'',to:'',when:'',handsOn:''}); rerenderRoutes(a); changed(); };
  e.querySelector('#routes').onclick = ev => { const i = ev.target.dataset?.del; if (i !== undefined) { collect(); a.dispositions.splice(Number(i), 1); rerenderRoutes(a); changed(); } };
  const del = e.querySelector('#delete');
  if (del) del.onclick = async () => { if (!confirm('Delete ' + id + ' from the sketch?')) return; await fetch('/api/action/' + encodeURIComponent(id), {method:'DELETE'}); current = null; dirty = false; e.innerHTML = '<p>Deleted.</p>'; await load(); };
  e.scrollTop = 0; await draw();
};
function rerenderRoutes(a) { const box = document.getElementById('routes'); box.innerHTML = a.dispositions.map(routeHtml).join(''); box.querySelectorAll('textarea').forEach(auto); }
function collect() {
  const a = actions().find(x => x.id === current); if (!a) return null;
  const e = document.getElementById('e');
  a.title = e.querySelector('#title').value;
  const st = e.querySelector('#st'); if (st) a.status = st.value;
  e.querySelectorAll('textarea[data-part]').forEach(t => a.parts[t.dataset.part] = t.value);
  a.dispositions = [...e.querySelectorAll('.route')].map(div => Object.fromEntries([...div.querySelectorAll('[data-f]')].map(x => [x.dataset.f, x.value])));
  return a;
}
function changed() { dirty = true; const s = document.getElementById('status'); if (s) s.textContent = 'unsaved…'; clearTimeout(timer); timer = setTimeout(save, 1500); }
async function save() {
  clearTimeout(timer); const a = collect(); if (!a) return;
  const g = document.getElementById('group'); const group = g ? g.value.trim() : groupOf(a.id);
  const r = await fetch('/api/action/' + encodeURIComponent(a.id), {method:'PUT', headers:{'content-type':'application/json'}, body: JSON.stringify({action: a, group})});
  const s = document.getElementById('status');
  if (!r.ok) { if (s) s.textContent = 'save failed: ' + (await r.json()).error; return; }
  dirty = false; if (s) s.textContent = 'saved ' + new Date().toLocaleTimeString();
  const keep = current; data = await (await fetch('/api/data')).json(); current = keep; await draw();
}
window.addEventListener('keydown', ev => { if ((ev.ctrlKey || ev.metaKey) && ev.key === 's') { ev.preventDefault(); save(); } });
window.addEventListener('beforeunload', ev => { if (dirty) { ev.preventDefault(); ev.returnValue = ''; } });
document.getElementById('add').onclick = async () => {
  const id = prompt('New action id (e.g. change-initiate.something)'); if (!id) return;
  const title = prompt('Title', '') ?? ''; const group = prompt('Workflow', current ? groupOf(current) : 'Other') ?? 'Other';
  const r = await fetch('/api/action', {method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({id, title, group})});
  if (!r.ok) return alert((await r.json()).error);
  await load(); pick(id);
};
await load();
const dl = (id, xs) => { const d = document.createElement('datalist'); d.id = id; d.innerHTML = xs.map(x => '<option value="' + esc(x) + '">').join(''); document.body.appendChild(d); };
dl('targets', [...actions().map(a => a.id), 'done', 'existing change']);
dl('groups', data.doc.groups.map(g => g.name));
if (location.hash.length > 1) pick(decodeURIComponent(location.hash.slice(1)));
</script></head>
<body><div id="g"><div class="top"><h2 style="flex:1">Sketch editor</h2><button id="add">Add action</button><a href="/index.html" target="_blank" style="font-size:13px">earlier card viewer</a></div>
<p class="legend"><span style="background:#f5f5f5">blank</span><span style="background:#e3f2fd">reviewed with you</span><span style="background:#e8f5e9">agreed</span><span style="background:#fde7f3">you</span> <span style="border:0;color:#555">solid arrow = same session · dotted = the next action's Context says fresh, fork or isolated. Click an action to edit it. Saves automatically.</span></p>
<div id="chart"></div></div>
<div id="e"><p>Click an action in the graph to edit it.</p><p class="hint">Each card has Context, Model, Norms, Writes and effects, Open questions, and routes out (When, Hands on). The fields start empty; we fill them in conversation. Under each field: the agent's draft for it (drafts.md). At the top: the kit reference and draft check (reference.md). What an action receives is shown under "Arrives with".</p></div>
<script>${ZOOM_JS}</script></body></html>`;
