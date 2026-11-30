// Browser tool for framework.md (the owner's action framework, shape: schema/action-schema.md): a flowchart of actions
// and their routes, the selected action's card (procedure, records, routes), a rendered view (the action as its command
// would show it to the agent), a table, and the catalogues (rules, information, facts, commands, profiles). Read-only: it answers GET
// (and HEAD) only, every other method on any path returns 405, and framework.md is edited through governed changes. Workers get an
// arrow in the flowchart (bin/server/worker-edges.mjs). marked and mermaid are served from vendor/, so no page makes an outside request.
// It is not part of the release payload.
// The Templates tab shows the entry templates (templates/**), with templates/examples/ beside them when it exists.
// Usage: node bin/framework-server.mjs [--host <host>] [--port 8765] [--kit <kit>]   (host defaults to 127.0.0.1)
import {createServer} from 'node:http';
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join, dirname, normalize, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {ZOOM_CSS, ZOOM_JS} from './lib/zoom.mjs';
import {kitRoot} from './lib/kit.mjs';
import {parse, check, CATALOGUES, STEP_PARTS, REF_KINDS, TERMINAL, BLOCKED_TARGET} from './lib/framework.mjs';
import {workerEdges} from './server/worker-edges.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : d; };
const host = arg('--host', '127.0.0.1'), port = Number(arg('--port', 8765));
const kit = kitRoot(root);
const file = join(root, 'framework.md');
// Entry templates (paths relative to the repository), read for display; paths outside the repository are ignored.
const readTemplates = doc => Object.fromEntries(doc.information.flatMap(i => (i.entries ?? []).map(e => e.template)).filter(Boolean)
  .map(t => [t, resolve(root, t)]).filter(([, f]) => f.startsWith(root + sep) && existsSync(f)).map(([t, f]) => [t, readFileSync(f, 'utf8')]));

const read = () => parse(readFileSync(file, 'utf8'));
// Templates by record (folder) and entry kind (file); an example is templates/examples/<record>/<entry>.md (or <entry>.example.md,
// <record>-<entry>.md); any other file under templates/examples/ is shown whole, as a run (the example ledger runs).
const walk = d => existsSync(d) ? readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(join(d, e.name)) : /\.md$/.test(e.name) ? [join(d, e.name)] : []) : [];
const readTemplateSet = () => {
  const tdir = join(root, 'templates'), xdir = join(tdir, 'examples'), all = walk(tdir).sort(), ex = all.filter(f => f.startsWith(xdir + sep)), used = new Set();
  const rel = f => f.slice(root.length + 1).split(sep).join('/'), load = f => ({path: rel(f), text: readFileSync(f, 'utf8')});
  const list = all.filter(f => !ex.includes(f)).map(f => { const parts = rel(f).split('/').slice(1), record = parts.length > 1 ? parts[0] : '(top level)', entry = parts.slice(parts.length > 1 ? 1 : 0).join('/').replace(/\.md$/, '');
    const x = [join(xdir, record, entry + '.md'), join(xdir, record, entry + '.example.md'), join(xdir, record + '-' + entry + '.md')].find(p => ex.includes(p)); if (x) used.add(x);
    return {record, entry, ...load(f), example: x ? load(x) : null}; });
  return {list, runs: ex.filter(f => !used.has(f)).map(load), examples: existsSync(xdir)}; };
const S = v => String(v ?? '');
const esc = s => S(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const json = (res, code, v) => { res.writeHead(code, {'content-type': 'application/json'}); res.end(JSON.stringify(v)); };

// Served files, by fixed list: a name not here is a 404. Vendored libraries (see vendor/README.md) and the pure worker-edge module.
const FILES = {'/vendor/marked.min.js': join(root, 'vendor', 'marked.min.js'), '/vendor/mermaid.min.js': join(root, 'vendor', 'mermaid.min.js'),
  '/vendor/LICENSE-marked.md': join(root, 'vendor', 'LICENSE-marked.md'), '/vendor/LICENSE-mermaid': join(root, 'vendor', 'LICENSE-mermaid'),
  '/server/worker-edges.mjs': join(root, 'bin', 'server', 'worker-edges.mjs')};
const TYPES = {'.js': 'application/javascript; charset=utf-8', '.mjs': 'application/javascript; charset=utf-8'};
// The browser enforces this: nothing the page or a vendored script loads or sends may leave this origin.
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'";
const html = (res, text) => { res.writeHead(200, {'content-type': 'text/html; charset=utf-8', 'content-security-policy': CSP}); res.end(text); };

createServer((req, res) => {
  try {
    // Read-only: GET and HEAD only; any other method on any path is refused before routing.
    if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, {error: 'read-only'});
    const url = new URL(req.url, 'http://x');
    if (url.pathname === '/') return html(res, PAGE);
    if (url.pathname in FILES) { const f = FILES[url.pathname], ext = f.slice(f.lastIndexOf('.'));
      res.writeHead(200, {'content-type': TYPES[ext] ?? 'text/plain; charset=utf-8'}); return res.end(readFileSync(f)); }
    if (url.pathname === '/api/data') { const doc = read(), templates = readTemplates(doc);
      const missing = doc.information.flatMap(i => (i.entries ?? []).filter(e => e.template && !e.template.startsWith('openspec:') && !(e.template in templates)).map(e => `${i.id}: entry "${e.name}" template \`${e.template}\` not found`));
      return json(res, 200, {doc, preamble: doc.preamble, templates, templateSet: readTemplateSet(), problems: [...check(doc), ...missing], catalogues: CATALOGUES, stepParts: STEP_PARTS, refKinds: REF_KINDS, terminal: TERMINAL, blockedTarget: BLOCKED_TARGET, workers: workerEdges(doc)}); }
    if (url.pathname === '/kit') {
      const rel = url.searchParams.get('path') ?? '', p = normalize(join(kit, rel));
      if (!p.startsWith(kit + sep) || !/\.(md|ya?ml)$/.test(p) || !existsSync(p)) return json(res, 404, {error: `not a kit file: ${rel}`});
      return html(res, kitPage(rel, readFileSync(p, 'utf8'), url.searchParams.get('h') ?? ''));
    }
    json(res, 404, {error: 'not found'});
  } catch (e) { json(res, 500, {error: String(e.message ?? e)}); }
}).listen(port, host, () => console.log(`framework tool on http://${host}:${port}/`));

const kitPage = (rel, text, heading) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>${esc(rel)}</title>
<style>body{font:16px/1.55 system-ui;max-width:900px;margin:0 auto;padding:16px 24px}code{background:#f3f3f3;padding:0 3px}pre{background:#f6f6f6;padding:8px;overflow:auto}.hit{background:#fff3c4}.path{color:#666;font-size:14px;border-bottom:1px solid #ddd;padding-bottom:6px}</style>
<script src="/vendor/marked.min.js"></script></head>
<body><div class="path">Kit (read-only): <b>${esc(rel)}</b>${heading ? ` · ${esc(heading)}` : ''}</div><div id="doc"></div>
<script>const text = ${JSON.stringify(text).replace(/</g, '\\u003c')}, h = ${JSON.stringify(heading)};
document.getElementById('doc').innerHTML = marked.parse(text.replace(/^---\\n[\\s\\S]*?\\n---\\n/, ''));
if (h) { const el = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].find(x => x.textContent.trim() === h); if (el) { el.classList.add('hit'); el.scrollIntoView(); } }</script></body></html>`;

const PAGE = String.raw`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Action framework</title>
<style>
body{font-family:system-ui;margin:0;font-size:16px;height:100vh;height:100dvh;display:flex;flex-direction:column}
nav{display:flex;gap:4px;align-items:center;padding:6px 12px;border-bottom:1px solid #ddd;background:#fafafa;flex-wrap:wrap}
nav button.tab{font-size:15px;padding:6px 14px}nav button.on{background:#1565c0;color:#fff;border-color:#1565c0}
main{flex:1;min-height:0}.view{display:none;height:100%}.view.on{display:grid}
#vGraph{grid-template-columns:minmax(0,1fr) 760px}#g{overflow:auto;padding:10px 16px}#card{overflow:auto;padding:12px 18px 60px;border-left:1px solid #ddd;background:#fcfcfc}
#vTable,#vCat{display:none;overflow:auto;padding:12px 16px}#vTable.on,#vCat.on{display:block}
h2{margin:4px 0}label.f{display:block;font-weight:600;margin:14px 0 4px;color:#333}
textarea{width:100%;box-sizing:border-box;font:15px/1.5 system-ui;padding:6px;border:1px solid #ccc;border-radius:4px;min-height:40px;resize:vertical}
input,select{font:15px system-ui;padding:4px;border:1px solid #ccc;border-radius:4px}
button{font:14px system-ui;padding:4px 10px;border:1px solid #bbb;border-radius:4px;background:#fff;cursor:pointer}button:hover{background:#eee}
.box{border:1px solid #ddd;border-radius:6px;padding:8px;margin:8px 0;background:#fff}
.row{display:grid;grid-template-columns:100px 1fr;gap:6px;align-items:start;margin:4px 0}.row>span{color:#555;padding-top:5px}
.hint{color:#666;font-size:13.5px;font-weight:400}.top{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
#status{font-size:13px;color:#777}.rulestmt{background:#f3f6fa;border-left:3px solid #90caf9;padding:4px 10px;margin:4px 0;font-size:14.5px}
.arrive{border-left:3px solid #bbb;padding:2px 10px;margin:6px 0;font-size:15px;background:#fff}
.problems{color:#b71c1c;font-size:14px}
table.grid{border-collapse:collapse;font-size:14px}table.grid th,table.grid td{border:1px solid #ccc;padding:6px 8px;vertical-align:top;white-space:pre-wrap;min-width:180px;max-width:360px}
table.grid th{background:#f0f4f8;position:sticky;top:0;cursor:pointer}table.grid td.h{background:#f7f7f7;font-weight:600;min-width:140px;position:sticky;left:0}
.rulecard{padding:4px 14px 10px;background:#fff}
details.item{border:1px solid #ddd;border-radius:6px;margin:6px 0;background:#fff;max-width:1100px}details.item[open]{border-color:#90caf9}
details.item>summary{cursor:pointer;padding:8px 12px;list-style-position:outside;margin-left:14px}details.item>summary:hover{background:#f5f9ff}
.iid{font-family:ui-monospace,monospace;font-size:14.5px}.ititle{margin-left:8px}.brief{color:#555;font-size:14px;margin-top:2px}
.used{font-size:14.5px;margin:4px 0 0 0}.used li{margin:3px 0}.cat-artifact{background:#e3f2fd!important}.cat-record{background:#ede7f6!important}.cat-payload{background:#fff3e0!important}
details.step>summary,details.route>summary{cursor:pointer;padding:2px 0;list-style-position:outside;margin-left:16px}details.step[open]>summary,details.route[open]>summary{margin-bottom:8px;border-bottom:1px solid #eee;padding-bottom:6px}.rsum{font-size:13.5px;margin-top:2px;color:#333}
.kind-next{background:#e3f2fd!important}.kind-re-route{background:#fff3e0!important;color:#e65100}.kind-end{background:#424242!important;color:#fff}.kind-blocked{background:#ffebee!important;color:#b71c1c}.kind-return{background:#e8f5e9!important}
.tag{display:inline-block;font-size:12px;padding:0 6px;border-radius:8px;background:#eee;margin-left:6px}.tag.draft{background:#fff3c4}.tag.owner{background:#fff8e1}.tag.t-observe{background:#e0f2f1}.tag.t-judge{background:#ede7f6}.tag.t-act{background:#fff3e0}.tag.t-delegate{background:#e3f2fd}.t-review{background:#fff8e1;color:#8d6e00}
.chips{display:flex;flex-wrap:wrap;gap:4px;align-items:center}.chip{display:inline-flex;align-items:center;gap:4px;background:#e3f2fd;border:1px solid #90caf9;border-radius:10px;padding:0 4px 0 8px;font-size:13.5px}.chip code{background:none;padding:0}.chip button{border:0;background:none;padding:0 4px;font-size:14px;line-height:1;color:#555}.picker{position:relative}.picker .menu{display:none;position:absolute;z-index:5;background:#fff;border:1px solid #bbb;border-radius:4px;max-height:220px;overflow:auto;min-width:320px;box-shadow:0 2px 8px rgba(0,0,0,.15)}.picker:focus-within .menu{display:block}.picker .menu div{padding:4px 8px;cursor:pointer;font-size:14px}.picker .menu div:hover{background:#f0f4f8}.picker .menu .t{color:#666;margin-left:6px}
.rendered{background:#fff;border:1px solid #ccc;padding:14px 18px;font-size:15px;line-height:1.5}.rendered h3{margin:14px 0 4px;font-size:15px;border-bottom:1px solid #eee}.rendered .rule{background:#f3f6fa;border-left:3px solid #90caf9;padding:3px 8px;margin:3px 0 3px 18px;font-size:14px}.rendered .stop{background:#fff8e1;border-left:3px solid #f9a825;padding:3px 8px;margin:3px 0 3px 18px;font-size:14px}
${ZOOM_CSS}
.mob{display:none}
nav a{margin:0 8px;font-size:14px}
.tag.src{background:#e8eaf6}
.fld{margin:10px 0}.fname{font-weight:600;color:#333;font-size:14px}.fld p{margin:4px 0}.intent{background:#f1f8e9;border-left:3px solid #9ccc65;padding:2px 10px}.stext p{margin:4px 0}.pv{white-space:pre-wrap}
details.item.wide{max-width:none}.tpair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}.tcol .tsrc{display:none;white-space:pre-wrap;font-size:12.5px;background:#f6f6f6;padding:8px}.tcol.src .tsrc{display:block}.tcol.src .trend{display:none}
.trend h1{font-size:19px;margin:12px 0 4px}.trend h2{font-size:16.5px;margin:12px 0 3px}.trend h3,.trend h4{font-size:15px;margin:10px 0 2px}.trend p{margin:3px 0 6px}
.tcol.run .trend{max-height:80vh;overflow:auto;border:1px solid #eee;padding:0 12px}.tnote{background:#fffde7;border-left:3px solid #fbc02d;padding:4px 10px;margin:6px 0;font-size:13.5px}
table.props{border-collapse:collapse;margin:8px 0;font:13.5px ui-monospace,monospace;background:#f3f6fa}table.props caption{text-align:left;font:600 12px system-ui;color:#1565c0}table.props td{border:1px solid #cfd8dc;padding:2px 8px}table.props td:first-child{font-weight:600}
@media (max-width:820px){nav>b{display:none}#problems{order:9;flex-basis:100%;font-size:12.5px}#vGraph{grid-template-columns:minmax(0,1fr)}#card{display:none;border-left:0;padding:10px 12px 80px}body.cardopen #g{display:none}body.cardopen #card{display:block}body.cardopen #zoombar{display:none}.mob{display:inline-block}.row{grid-template-columns:minmax(0,1fr);gap:2px}textarea,input,select{font-size:16px}button{min-height:36px;padding:6px 12px}body.notgraph #zoombar{display:none}}
</style>
<script src="/vendor/marked.min.js"></script>
<script src="/vendor/mermaid.min.js"></script>
<script type="module">
import {workerEdgeLines} from '/server/worker-edges.mjs';
const mermaid = window.mermaid;
mermaid.initialize({startOnLoad:false,securityLevel:'loose',flowchart:{htmlLabels:true,useMaxWidth:false,nodeSpacing:45,rankSpacing:60},themeVariables:{fontSize:'17px'}});
let data, current = null, rendered = false;
const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const lab = s => String(s).replace(/"/g,'#quot;');
const nid = id => 'n_' + id.replace(/[^a-zA-Z0-9]/g,'_');
const one = s => String(s ?? '').replace(/\s*\n\s*/g, ' ').trim();
const A = id => data.doc.actions.find(a => a.id === id);
const Cat = key => data.catalogues.find(c => c.key === key);
// A rule may sit in two files while addenda exist: the whole item wins.
const item = (cat, id) => { const xs = data.doc[cat].filter(r => r.id === id); return xs.find(r => !/\(addendum\)\s*$/.test(r.title)) ?? xs[0]; };
const incoming = id => data.doc.actions.flatMap(a => a.routes.filter(r => r.to === id).map(r => ({from: a, r})));
const deciding = s => s.type === 'judge' && String(s.options ?? '').trim();
const stopsOf = a => a.steps.filter(s => String(s.stop).trim());
const rulesOf = a => [...new Set(a.steps.flatMap(s => s.ref.rules))], factsOf = a => [...new Set(a.steps.flatMap(s => s.ref.facts))], helpersOf = a => [...new Set(a.steps.flatMap(s => s.ref.helpers))];
const writersOf = (infoId, entry) => data.doc.actions.flatMap(a => [...a.records.filter(r => r.id === infoId && r.entry === entry).map(() => ({action: a.id, route: 'record'})),
  ...a.routes.filter(r => r.info.some(x => x.id === infoId && (x.mode === 'writes' || x.mode === 'drafts') && String(x.detail ?? '').toLowerCase().includes(String(entry).toLowerCase() + ' entr'))).map(r => ({action: a.id, route: r.name}))]);
const usedBy = (cat, id) => data.doc.actions.flatMap(a => { const out = [];
  const rk = {rules: 'rules', facts: 'facts', commands: 'helpers'}[cat];
  if (rk) for (const s of a.steps) if (s.ref[rk].includes(id)) out.push({a, field: 'step ' + s.label, detail: one(s.text)});
  if (cat === 'profiles' && String(a.fields.Profile).includes(id)) out.push({a, field: 'Profile', detail: a.fields.Profile});
  if (cat === 'information') { for (const r of a.records) if (r.id === id) out.push({a, field: 'record', detail: r.entry}); for (const s of a.steps) for (const p of s.produces) if (p.id === id) out.push({a, field: 'step ' + s.label + ' produces', detail: p.entry}); for (const r of a.routes) for (const x of r.info) if (x.id === id) out.push({a, field: x.mode + ' on route "' + r.name + '" → ' + r.to, detail: x.detail}); }
  return out; });
const CAT_ICON = {artifact: '◆', record: '▤', payload: '✉'};
const catTag = x => x ? '<span class="tag cat-' + esc(x.fields.Category) + '">' + (CAT_ICON[x.fields.Category] ?? '') + ' ' + esc(x.fields.Category || 'no category') + '</span>' : '';
const infoLabel = x => ({writes: '✎ ', sets: '⚑ ', drafts: '◌ ', passes: ''})[x.mode] + (CAT_ICON[item('information', x.id)?.fields.Category] ?? '') + ' ' + x.id;
const produced = a => [...new Set([...a.records.map(r => r.id), ...a.routes.flatMap(r => r.info.filter(x => x.mode === 'writes' || x.mode === 'drafts').map(x => x.id))])];

async function load() { data = await (await fetch('/api/data')).json(); renderProblems(); }
function renderProblems() { const mine = p => current && p.startsWith(current + ':'); const other = data.problems.filter(p => !mine(p));
  document.getElementById('problems').textContent = other.length ? '⚠ ' + other.length + ' problem' + (other.length > 1 ? 's' : '') + ': ' + other.slice(0, 3).join(' · ') + (other.length > 3 ? ' …' : '') : ''; }

// ---------- graph
const view = JSON.parse(localStorage.getItem('fwview') || '{}');
window.setView = (k, v) => { view[k] = v; localStorage.setItem('fwview', JSON.stringify(view)); draw(); };
// A shared Stage 2 (several Stage 1s route into it and a deciding step's answers name them) is drawn once per Stage 1.
const split = new Set();
function chartActions() {
  split.clear(); const acts = data.doc.actions, out = [];
  for (const a of acts) {
    const srcs = acts.filter(s => s.id !== a.id && s.routes.some(r => r.to === a.id && r.kind === 'next'));
    const tail = id => id.split('.').pop();
    const hit = (d, s) => a.routes.some(r => r.decided.some(x => x.label === d.label && x.answer.split(/\s/)[0] === tail(s.id)));
    const dec = a.steps.filter(deciding).find(d => srcs.filter(s => hit(d, s)).length > 1);
    if (!dec) { out.push({a, id: a.id, routes: a.routes}); continue; }
    split.add(a.id);
    const stopLabels = new Set(stopsOf(a).map(s => s.label));
    for (const s of srcs.filter(s => hit(dec, s))) {
      const mine = a.routes.filter(r => r.decided.some(x => x.label === dec.label && x.answer.split(/\s/)[0] === tail(s.id)));
      const shared = new Set(mine.flatMap(r => r.decided.map(x => x.label)).filter(l => stopLabels.has(l)));
      const extra = a.routes.filter(r => r.kind !== 're-route' && !r.decided.some(x => x.label === dec.label) && r.decided.some(x => shared.has(x.label)));
      const back = a.routes.some(r => r.kind === 're-route') ? [{name: 'corrections', to: a.id, kind: 'collapse', decided: [], info: []}] : [];
      out.push({a, id: a.id + '@' + s.id, from: s.id, routes: [...mine, ...extra, ...back]});
    }
  }
  return out;
}
const foot = c => { const rs = c.routes, icon = [], tag = (col, t) => '<span style="color:' + col + '">' + t + '</span>';
  if (rs.some(r => r.kind === 'return')) icon.push(tag('#1565c0', '↩ returns'));
  for (const r of rs.filter(r => r.kind === 'end')) icon.push(tag('#616161', (r.to === 'parked' ? '⏸ ' : '⏹ ') + lab(r.to)));
  if (!view.rerouteArrows) { const rr = rs.filter(r => r.kind === 're-route' || r.kind === 'collapse');
    if (rr.length) icon.push(tag('#e65100', '↪ ' + (rr.some(r => r.kind === 'collapse') ? 'back as far as it reaches' : rr.map(r => lab(r.name)).join(' · ')))); }
  const bl = rs.filter(r => r.kind === 'blocked'); if (bl.length) icon.push(tag('#b71c1c', '⛔ ' + bl.map(r => lab(r.to)).join(', ')));
  const st = stopsOf(c.a); if (st.length) icon.push(tag('#b45309', '✋ ' + st.length + ' stop' + (st.length > 1 ? 's' : '')));
  return icon.length ? '<br/><small>' + icon.join('&nbsp;&nbsp;') + '</small>' : ''; };
async function draw() {
  const ids = new Set(data.doc.actions.map(a => a.id));
  const CA = chartActions(), copyOf = new Map(CA.filter(c => c.from).map(c => [c.from + '>' + c.a.id, c.id]));
  const L = ['flowchart TD','  classDef rev fill:#fff8e1,stroke:#f9a825','  classDef act fill:#e3f2fd,stroke:#1565c0','  classDef empty fill:#f5f5f5,stroke:#999','  classDef ext fill:#fff,stroke:#999,stroke-dasharray:4 3,color:#555','  classDef term fill:#424242,stroke:#212121,color:#fff','  classDef sel stroke:#d32f2f,stroke-width:4px','  classDef back fill:#fff3e0,stroke:#e65100,color:#e65100,font-size:12px'];
  const groups = view.groupWf ? [...new Set(data.doc.actions.map(a => a.fields.Workflow || 'Other'))] : [null];
  groups.forEach((g, i) => {
    if (g !== null) L.push('  subgraph g' + i + '["' + lab(g) + '"]', '    direction TB');
    for (const c of CA.filter(c => g === null || (c.a.fields.Workflow || 'Other') === g)) { const a = c.a;
      const writes = produced(a).map(id => (CAT_ICON[item('information', id)?.fields.Category] ?? '') + ' ' + id);
      L.push('    ' + nid(c.id) + '["<b>' + lab(a.title) + '</b><br/><small>' + lab(a.id) + ' · ' + lab(item('profiles', a.fields.Profile)?.title ?? a.fields.Profile ?? '') + ' · ' + lab(a.fields.Context) + '</small>' +
        (writes.length ? '<br/><small>→ ' + lab(writes.join(', ')) + '</small>' : '') + foot(c) + '"]:::' + (a.src === 'framework.md' ? 'ext' : !a.steps.length ? 'empty' : /review/i.test(a.fields.Workflow) ? 'rev' : 'act'));
    }
    if (g !== null) L.push('  end');
  });
  const ext = new Set(), stubs = new Set(), edges = new Map(); let n = 0; const dashed = [];
  for (const c of CA) for (const r of c.routes) { const a = {id: c.id};
    if (!r.to) continue;
    if (r.kind === 'end' || r.kind === 'blocked' || (r.kind === 'collapse' || r.kind === 're-route') && !view.rerouteArrows) continue;
    if (r.kind === 'collapse') { const t = 'back:' + c.id; L.push('  ' + nid(t) + '(["↩ back as far as it reaches"]):::back', '  click ' + nid(t) + ' call pick("' + c.a.id + '")'); edges.set(c.id + '>' + t, {from: c.id, to: t, kind: 're-route', routes: [r]}); continue; }
    let to = copyOf.get(c.a.id + '>' + r.to) ?? r.to;
    if (split.has(to)) { const t = 'into:' + c.id; L.push('  ' + nid(t) + '(["→ ' + lab(to) + ' for its subject"]):::back', '  click ' + nid(t) + ' call pick("' + to + '")'); edges.set(c.id + '>' + t, {from: c.id, to: t, kind: r.kind, routes: [r]}); continue; }
    if (r.kind === 'return') continue;
    if (!ids.has(r.to)) { if (!ext.has(r.to)) { ext.add(r.to); L.push('  ' + nid(r.to) + '(["' + lab(r.to) + '"]):::ext'); } }
    const k = a.id + '>' + to, e = edges.get(k) ?? {from: a.id, to, kind: r.kind, routes: []};
    if (r.kind !== 're-route') e.kind = r.kind; e.routes.push(r); edges.set(k, e);
  }
  const returners = new Set(data.doc.actions.filter(a => a.routes.some(r => r.kind === 'return')).map(a => a.id));
  for (const e of edges.values()) {
    const two = returners.has(e.to) && e.kind !== 're-route';
    const label = (two ? '↩ ' : '') + e.routes.map(r => lab(r.name) + (view.showInfo && r.info.length ? '<br/><small>' + lab(r.info.map(infoLabel).join(', ')) + '</small>' : '')).join(view.showInfo ? '<br/>' : ' · ');
    L.push('  ' + nid(e.from) + (two ? ' <==>' : e.kind === 're-route' ? ' -.->' : ' ==>') + (label.trim() ? '|"' + label + '"|' : '') + ' ' + nid(e.to));
    if (e.kind === 're-route') dashed.push(n); n++;
  }
  if (dashed.length) L.push('  linkStyle ' + dashed.join(',') + ' stroke:#e65100,color:#e65100');
  // A worker has no route into it: draw an arrow from each caller (its Invokes, or the reviewer dispatch of its Isolation) to the worker, apart from the re-routes.
  const drawn = new Map(); for (const c of CA) drawn.set(c.a.id, [...(drawn.get(c.a.id) ?? []), c.id]);
  const wl = workerEdgeLines(data.workers, drawn, nid); L.push(...wl);
  if (wl.length) L.push('  linkStyle ' + wl.map((_, i) => n + i).join(',') + ' stroke:#6a1b9a,color:#6a1b9a');
  for (const c of CA.filter(c => c.a.id === current)) L.push('  class ' + nid(c.id) + ' sel');
  for (const c of CA) L.push('  click ' + nid(c.id) + ' call pick("' + c.a.id + '")');
  const {svg, bindFunctions} = await mermaid.render('graph' + Date.now(), L.join('\n'));
  const el = document.getElementById('chart'); el.innerHTML = svg; bindFunctions?.(el);
}

// ---------- action card
const key = x => x.id + ' › ' + x.entry;
const stepWarnings = s => data.problems.filter(p => p.startsWith(current + ': step \x60' + s.label + '\x60'));
// The entry's template, shown with the record: it is the shape of what the action must deliver.
const templateHtml = r => { const e = item('information', r.id)?.entries?.find(e => e.name === r.entry); if (!e) return '';
  if (!e.template) return '<div class="hint">no template yet</div>';
  const t = data.templates?.[e.template]; return t ? '<details><summary class="hint">template ' + esc(e.template) + (e.write ? ' · ' + esc(e.write) : '') + (e.properties?.length ? ' · properties: ' + esc(e.properties.join(', ')) : '') + '</summary><pre style="white-space:pre-wrap;font-size:12.5px;background:#f7f7f7;padding:6px">' + esc(t) + '</pre></details>' : '<div class="hint">template ' + esc(e.template) + (e.template.startsWith('openspec:') ? ' (OpenSpec\'s own)' : ' <b>not found</b>') + '</div>'; };
const derived = a => { const st = stopsOf(a);
  return '<label class="f">Stop conditions <span class="hint">derived from the steps</span></label>' + (st.length ? st.map(s => '<div class="arrive"><code>' + esc(s.label) + '</code> · <b>' + esc(one(s.stop)) + '</b>' + (s.ask ? ': ' + esc(one(s.ask)) : ' <span class="problems">(no Ask)</span>') + '</div>').join('') : '<p class="hint">The owner is never stopped in this action.</p>') +
  '<label class="f">Reviews <span class="hint">derived from the review steps (schema §3a); every line goes to the action\'s review entry before it can route</span></label>' + ((a.steps ?? []).filter(s => s.type === 'review').map(s => '<div class="arrive"><code>' + esc(s.label) + '</code> · ' + (String(a.fields.Isolation ?? '').trim() === 'by review.isolation' ? '<b>isolated when rule review.isolation says so</b>' : 'in context') + ' · of ' + (s.of ?? []).map(x => '<code>' + esc(x) + '</code>').join(' ') + (s.against?.length ? ' · against ' + s.against.map(x => '<code>' + esc(key(x)) + '</code>').join(' ') : '') + ': ' + esc(one(s.text)) + '</div>').join('') || '<p class="hint">No review step.</p>') +
  '<label class="f">Rules <span class="hint">derived from the steps\' Ref</span></label><p>' + (rulesOf(a).map(id => '<code title="' + esc(item('rules', id)?.fields.Statement ?? 'not in the catalogue') + '">' + esc(id) + '</code>').join(' ') || '<span class="hint">None.</span>') + '</p>' +
  '<label class="f">Facts <span class="hint">derived; always-used facts are pasted by the command, selective ones linked</span></label><p>' + (factsOf(a).map(id => '<code title="' + esc(item('facts', id)?.fields.Definition ?? 'not in the catalogue') + '">' + esc(id) + '</code>' + (item('facts', id) ? ' <span class="tag">' + esc(item('facts', id).fields.Use || '?') + '</span>' : '')).join(' ') || '<span class="hint">None.</span>') + '</p>' +
  '<label class="f">Commands <span class="hint">derived: helpers the steps call</span></label><p>' + (helpersOf(a).map(id => '<code>' + esc(id) + '</code>').join(' ') || '<span class="hint">None.</span>') + '</p>' +
  '<label class="f">Commits <span class="hint">derived: what each route\'s commit carries (Records + the route\'s own writes and sets)</span></label>' + a.routes.map(r => '<div class="arrive"><b>' + esc(r.name) + '</b> → ' + esc(r.to) + ': ' + (r.kind === 'return' ? '<span class="hint">commits nothing; drafts ' + esc(r.info.filter(x => x.mode === 'drafts').map(x => x.id).join(', ') || '—') + '</span>' : esc([...(data.terminal.includes(r.kind) ? a.records.map(x => x.id + ' › ' + x.entry) : []), ...r.info.filter(x => x.mode === 'writes' || x.mode === 'sets').map(x => (x.mode === 'sets' ? '⚑ ' : '✎ ') + x.id + ': ' + one(x.detail))].join('; ') || 'nothing')) + '</div>').join(''); };
// The action as its command would render it for the agent (schema §1, lifecycle step 3).
const renderAction = a => { const R = id => item('rules', id), F = id => item('facts', id);
  return '<div class="rendered"><h2>' + esc(a.title) + '</h2><p class="hint">' + esc(a.id) + ' · profile ' + esc(a.fields.Profile) + ' · context ' + esc(a.fields.Context) + '</p>' + marked.parse(a.fields.Purpose) +
  (factsOf(a).length ? '<h3>Facts</h3>' + factsOf(a).map(id => '<p><b>' + esc(id) + '</b>' + (F(id)?.fields.Use === 'selective' ? ' <span class="hint">(observe with ' + esc(F(id).fields['Observed by']) + ' when needed)</span>' : ' <span class="hint">(observed)</span>') + '<br>' + esc(F(id)?.fields.Definition ?? 'not in the catalogue') + '</p>').join('') : '') +
  '<h3>Procedure</h3><ol>' + a.steps.map(s => '<li><b>' + esc(s.type) + '</b> · ' + marked.parseInline(s.text || '') + (deciding(s) ? '<br><i>Options:</i> ' + esc(s.options) : '') +
    s.ref.rules.map(id => '<div class="rule"><b>' + esc(id) + '</b>' + (R(id)?.fields.Applies === 'linked' ? ' <span class="hint">(see ' + esc(R(id).fields['Kit source'].split('\n')[0]) + ')</span>' : ': ' + esc(R(id)?.fields.Statement ?? 'not in the catalogue')) + '</div>').join('') +
    (s.ref.helpers.length ? '<div class="hint">helpers: ' + s.ref.helpers.map(h => '<code>' + esc(h) + '</code>').join(' ') + '</div>' : '') +
    (String(s.stop).trim() ? '<div class="stop">✋ <b>Stop ' + esc(one(s.stop)) + '</b>' + (s.ask ? ': ' + esc(one(s.ask)) : '') + '</div>' : '') +
    (s.produces.length ? '<div class="hint">drafts: ' + s.produces.map(x => esc(key(x))).join('; ') + '</div>' : '') + (s.mutates ? '<div class="hint">mutates: ' + esc(s.mutates) + '</div>' : '') +
    (s.type === 'delegate' ? '<div class="hint">delegates to <code>' + esc(s.invokes) + '</code>' + (s.then ? '; then ' + esc(s.then) : '') + '</div>' : '') + '</li>').join('') + '</ol>' +
  '<h3>Records</h3>' + (a.records.length ? '<ul>' + a.records.map(r => '<li>' + esc(r.id + ' › ' + r.entry) + templateHtml(r) + '</li>').join('') + '</ul>' : '<p class="hint">none</p>') +
  '<h3>Routes</h3><ul>' + a.routes.map(r => '<li><b>' + esc(r.name) + '</b> → ' + esc(r.to) + ' <span class="tag kind-' + esc(r.kind) + '">' + esc(r.kind) + '</span>' + (r.decided.length ? ': when ' + r.decided.map(x => '<code>' + esc(x.label) + '</code>' + (x.answer ? ' = ' + esc(x.answer) : ' is done')).join(' and ') : '') + '</li>').join('') +
  '<li class="hint">blocked → ' + esc(data.blockedTarget) + ' (default: a step cannot complete for a cause that is not one of its decisions)</li></ul></div>'; };
// ---------- table
function table() {
  const acts = data.doc.actions;
  const rows = [['Entry from', a => incoming(a.id).map(x => x.from.id).join('\n')], ['Workflow', a => a.fields.Workflow], ['Purpose', a => a.fields.Purpose], ['Context', a => a.fields.Context], ['Profile', a => a.fields.Profile],
    ['Procedure', a => a.steps.map((s, i) => (i + 1) + '. ' + s.type + ' ' + s.label + (deciding(s) ? ' [' + s.options + ']' : '')).join('\n')],
    ['Stops', a => stopsOf(a).map(s => s.label + ': ' + one(s.stop) + (s.ask ? ' — ' + one(s.ask) : '')).join('\n')],
    ['Records', a => a.records.map(r => r.id + ' › ' + r.entry).join('\n')], ['Rules', a => rulesOf(a).join('\n')], ['Facts', a => factsOf(a).join('\n')],
    ['Next action', a => a.routes.filter(r => r.kind === 'next').map(r => r.to).join('\n')], ['Re-route if', a => a.routes.filter(r => r.kind === 're-route').map(r => r.name + ' → ' + r.to).join('\n')], ['Ends', a => a.routes.filter(r => r.kind === 'end' || r.kind === 'return').map(r => r.kind + ': ' + r.to).join('\n')]];
  document.getElementById('vTable').innerHTML = '<p class="hint">Read-only. Click an action heading to read its card.</p><table class="grid"><tr><th style="left:0;z-index:2"></th>' + acts.map(a => '<th onclick="pick(\'' + a.id + '\')">' + esc(a.id) + '<br><span class="hint">' + esc(a.title) + '</span></th>').join('') + '</tr>' +
    rows.map(([name, get]) => '<tr><td class="h">' + name + '</td>' + acts.map(a => '<td>' + esc(get(a)) + '</td>').join('') + '</tr>').join('') + '</table>';
}

// ---------- catalogues
const kitLinks = t => [...String(t ?? '').matchAll(/\x60([^\x60]+\.(?:md|ya?ml)(?:#[^\x60]+)?)\x60/g)].map(m => { const [p, h] = m[1].split('#'); return '<a target="_blank" href="/kit?path=' + encodeURIComponent(p) + (h ? '&h=' + encodeURIComponent(h) : '') + '">' + esc(m[1]) + ' ↗</a>'; }).join('<br>');
const CAT_HELP = {rules: 'Judgment principles steps cite by id (Ref: rules). Applies: always = every action follows it, no step cites it; pasted = shown in full where cited; linked = referenced by id and location.',
  information: 'What actions write. ◆ artifact = protected meaning in the repository; ▤ record = history on its branch; ✉ payload = carried for one invocation. Entries are properties (one-line, machine-read: routing, contingent Context/Profile and facts read them) plus a body under the template\'s headings.',
  facts: 'What actions read. Observed by: a helper command, or an entry property (\x60record\x60 › entry.property) an earlier action committed. Use: always = the action command observes and pastes it; selective = the agent calls the helper from a step.',
  commands: 'Mechanics. action = invokes an action: commits the preceding route, runs helpers, renders; route = for end routes with no target action; helper = callable from steps or commands.',
  profiles: 'The agent profiles an action renders for, and the model each uses. Actions name one in Profile, or map a record property to several.'};
const openItems = new Set();
let shownKeys = [];

// ---------- read-only views: the card, catalogues and table
const md = s => marked.parse(String(s ?? ''));
const srcTag = () => '<span class="tag src">framework.md</span>';
const statusTag = x => '<span class="tag ' + esc(x?.fields?.Status) + '">' + esc(x?.fields?.Status || 'no status') + '</span>';
const TERSE = ['Status', 'Applies', 'Use', 'Kind', 'Category', 'Model', 'Observed by'];
const itemBody = (key, r) => Cat(key).fields.map(f => { const v = String(r.fields[f] ?? '').trim();
    if (!v && f !== 'Kit source' && !(f === 'Summary' && key === 'rules')) return '';
    return '<div class="fld"><div class="fname">' + f + '</div>' + (f === 'Summary' && key === 'rules' ? (v ? '<div class="intent">' + md(v) + '</div>' : '<p class="hint">No Summary yet.</p>') : f === 'Kit source' ? (v ? marked.parse(v, {breaks: true}) + '<div>' + kitLinks(v) + '</div>' : '<p class="hint">None given.</p>')
      : TERSE.includes(f) ? '<p><code>' + esc(v) + '</code></p>' : md(v)) + '</div>'; }).join('') +
  (key === 'information' ? '<div class="fld"><div class="fname">Entries</div><table class="grid ent"><tr><th>Entry</th><th>Write</th><th>Template</th><th>Properties</th></tr>' + (r.entries ?? []).map(e => '<tr><td><b>' + esc(e.name) + '</b></td><td>' + esc(e.write) + '</td><td>' +
    (e.template ? (e.template.startsWith('templates/') ? '<a href="#templates" onclick="showTemplate(\'' + esc(e.template) + '\');return false"><code>' + esc(e.template) + '</code></a>' : '<code>' + esc(e.template) + '</code>') : '') + '</td><td>' + esc((e.properties ?? []).join(', ')) + '</td></tr>').join('') + '</table></div>' : '');
const fullItem = (key, id) => { const r = item(key, id); return r ? '<details class="box"><summary><code>' + esc(id) + '</code> ' + esc(r.title) + statusTag(r) + srcTag() + '</summary>' + itemBody(key, r) + '</details>' : '<div class="problems">⚠ ' + esc(id) + ': not in the catalogue</div>'; };
const partVal = (k, s) => k === 'ref' ? data.refKinds.filter(x => s.ref[x].length).map(x => x + ' ' + s.ref[x].map(id => '<code title="' + esc(item({rules: 'rules', facts: 'facts', helpers: 'commands'}[x] ?? 'rules', id)?.title ?? '') + '">' + esc(id) + '</code>').join(' ')).join('; ')
  : k === 'produces' || k === 'against' ? (s[k] ?? []).map(x => '<code>' + esc(key(x)) + '</code>').join('; ') : k === 'of' ? (s.of ?? []).map(x => '<code>' + esc(x) + '</code>').join(' ')
  : k === 'passes' || k === 'expects' ? (s[k] ?? []).map(x => '<code>' + esc(x.id) + '</code>' + (x.detail ? ': ' + esc(x.detail) : '')).join('; ') : k === 'invokes' ? (s.invokes ? '<code>' + esc(s.invokes) + '</code>' : '') : marked.parseInline(String(s[k] ?? '').trim());
const stepRO = (s, i) => '<div class="box step"><div><b>' + (i + 1) + '.</b> <span class="tag t-' + esc(s.type) + '">' + esc(s.type) + '</span> <code>' + esc(s.label) + '</code>' + (deciding(s) ? ' <span class="tag">options</span>' : '') + (String(s.stop).trim() ? ' <span class="tag owner">✋ stop</span>' : '') + '</div>' +
  '<div class="stext">' + md(s.text) + '</div>' + data.stepParts.map(([k, name]) => { const v = partVal(k, s); return v ? '<div class="row"><span>' + name + '</span><div class="pv">' + v + '</div></div>' : ''; }).join('') + '</div>';
const routeRO = r => '<div class="box"><span class="tag kind-' + esc(r.kind) + '">' + esc(r.kind) + '</span> <b>' + esc(r.name) + '</b> → ' + esc(r.to) +
  (r.decided.length ? '<div class="row"><span>Decided by</span><div>' + r.decided.map(x => '<code>' + esc(x.label) + '</code>' + (x.answer ? ' → <b>' + esc(x.answer) + '</b>' : ' <span class="hint">(done)</span>')).join('<br>') + '</div></div>' : '') +
  (r.info.length ? '<div class="row"><span>Information</span><div>' + r.info.map(x => esc(infoLabel(x)) + (x.detail ? ': ' + esc(x.detail) : '')).join('<br>') + '</div></div>' : '') + '</div>';
const cardRO = a => { const into = incoming(a.id), row = (k, v) => '<div class="row"><span>' + k + '</span><div>' + v + '</div></div>';
  return row('Workflow', esc(a.fields.Workflow)) + row('Context', '<code>' + esc(a.fields.Context) + '</code>') + row('Profile', '<code>' + esc(a.fields.Profile) + '</code>') + (String(a.fields.Isolation ?? '').trim() ? row('Isolation', '<code>' + esc(a.fields.Isolation) + '</code>') : '') +
    '<label class="f">Entry from</label>' + (into.length ? into.map(({from, r}) => '<div class="arrive"><b><a href="#" onclick="pick(\'' + esc(from.id) + '\');return false">' + esc(from.id) + '</a></b> (' + esc(r.name) + (r.kind !== 'next' ? ', ' + esc(r.kind) : '') + ')' + (r.info.length ? '<br><i>Delivers:</i> ' + r.info.map(x => esc(infoLabel(x)) + (x.detail ? ': ' + esc(one(x.detail)) : '')).join('; ') : '') + '</div>').join('') : '<p class="hint">No route leads here.</p>') +
    '<label class="f">Purpose</label>' + md(a.fields.Purpose) +
    '<label class="f">Procedure</label>' + a.steps.map((s, i) => stepRO(s, i)).join('') +
    '<label class="f">Records</label>' + (a.records.length ? a.records.map(r => '<div class="arrive"><code>' + esc(key(r)) + '</code>' + (r.steps.length ? ' <span class="hint">produced by ' + r.steps.map(x => '<code>' + esc(x) + '</code>').join(' ') + '</span>' : '') + templateHtml(r) + '</div>').join('') : '<p class="hint">None.</p>') +
    '<label class="f">Routes</label>' + a.routes.map(routeRO).join('') + '<p class="hint">Every action also has the default blocked and findings routes to ' + esc(data.blockedTarget) + ' (preamble).</p>' +
    derived(a) +
    '<label class="f">Rules, in full</label>' + (rulesOf(a).map(id => fullItem('rules', id)).join('') || '<p class="hint">None.</p>') +
    '<label class="f">Facts, in full</label>' + (factsOf(a).map(id => fullItem('facts', id)).join('') || '<p class="hint">None.</p>') +
    '<label class="f">Commands, in full</label>' + (helpersOf(a).map(id => fullItem('commands', id)).join('') || '<p class="hint">None.</p>') +
    '<label class="f">Notes</label>' + (String(a.fields.Notes ?? '').trim() ? md(a.fields.Notes) : '<p class="hint">None.</p>'); };
window.pick = async id => {
  current = id; const a = A(id); if (!a) return; history.replaceState(null, '', '#' + id);
  show('Graph'); renderProblems(); document.body.classList.add('cardopen');
  const c = document.getElementById('card');
  c.scrollTop = 0; c.onclick = c.oninput = c.onchange = null;
  c.innerHTML = '<div class="top"><button class="mob" id="back">\u2190 Flowchart</button><h2 style="flex:1">' + esc(a.title) + '</h2><button id="toggleRender">' + (rendered ? 'Card' : 'Rendered') + '</button></div>' +
    '<p class="hint"><code>' + esc(a.id) + '</code> ' + srcTag() + ' · read-only</p>' + (rendered ? renderAction(a) : cardRO(a));
  c.querySelector('#toggleRender').onclick = () => { rendered = !rendered; pick(current); };
  c.querySelector('#back').onclick = () => document.body.classList.remove('cardopen');
  await draw();
}
const itemRO = (key, r) => { const used = usedBy(key, r.id), k = key + ':' + r.id, brief = String((key === 'rules' ? r.fields.Summary || r.fields.Statement : r.fields.Definition) ?? '').replace(/\*\*/g, '').split(/(?<=[.;])\s/)[0];
  return '<details class="item"' + (openItems.has(k) ? ' open' : '') + ' data-key="' + esc(k) + '"><summary><b class="iid">' + esc(r.id) + '</b> <span class="ititle">' + esc(r.title) + '</span>' + (key === 'information' ? catTag(r) : '') + statusTag(r) + srcTag() + '<div class="brief">' + marked.parseInline(brief) + '</div></summary><div class="rulecard">' + itemBody(key, r) +
    '<div class="fld"><div class="fname">Used by (actions)</div>' + (used.length ? '<ul class="used">' + used.map(u => '<li><a href="#" onclick="pick(\'' + u.a.id + '\');return false">' + esc(u.a.id) + '</a> <span class="tag">' + esc(u.field) + '</span>' + (u.detail ? ': ' + esc(u.detail) : '') + '</li>').join('') + '</ul>' : '<p class="hint">No action cites it.</p>') + '</div></div></details>'; };
const roView = () => { const v = document.getElementById('vCat'); v.onclick = v.oninput = v.onchange = null; return v; };
function catalogueRO(keys) {
  shownKeys = keys; const v = roView();
  v.innerHTML = '<p class="hint">Read-only. Status: owner = the owner\'s wording; draft = the agent\'s.</p>' + keys.map(key => '<h2 style="margin-top:14px">' + Cat(key).heading + '</h2><p class="hint">' + CAT_HELP[key] + '</p><p class="hint">' + data.doc[key].length + ' items.</p>' + data.doc[key].map(r => itemRO(key, r)).join('')).join('');
  v.querySelectorAll('details.item').forEach(d => d.ontoggle = () => { d.open ? openItems.add(d.dataset.key) : openItems.delete(d.dataset.key); });
}
function preambleRO() {
  roView().innerHTML = '<p class="hint">Read-only. What framework.md states once for every action.</p>' +
    '<details class="item"><summary><b>framework.md preamble</b></summary><div class="rulecard rendered">' + md(data.preamble) + '</div></details>';
}
// An entry read as a record: its leading comment as a note, each block of key: value lines (after a blank line or a heading) as
// properties, distinct from the headed prose sections (schema §8a).
const PROP = /^([a-z][a-z0-9_.-]*):(?:\s+(.*))?$/;
const entryHtml = t => { const notes = [], props = [], out = []; let fence = false;
  const lines = String(t ?? '').replace(/<!--([\s\S]*?)-->/g, (m, c) => { notes.push(c.trim()); return ''; }).split('\n');
  for (let i = 0; i < lines.length;) { const l = lines[i];
    if (/^\s*(\x60\x60\x60|~~~)/.test(l)) fence = !fence;
    if (!fence && PROP.test(l) && (i === 0 || !lines[i - 1].trim() || /^#/.test(lines[i - 1]))) { const kv = []; while (i < lines.length && PROP.test(lines[i])) kv.push(lines[i++].match(PROP)); props.push(kv); out.push('', '@@PROPS' + (props.length - 1) + '@@', ''); continue; }
    out.push(l); i++; }
  return notes.map(n => '<div class="tnote"><b>Note</b> <span class="hint">(comment in the file)</span> ' + esc(n) + '</div>').join('') +
    marked.parse(out.join('\n')).replace(/<p>@@PROPS(\d+)@@<\/p>/g, (m, n) => '<table class="props"><caption>Properties</caption>' + props[+n].map(x => '<tr><td>' + esc(x[1]) + '</td><td>' + esc(x[2] ?? '') + '</td></tr>').join('') + '</table>'); };
const usesOf = path => data.doc.information.flatMap(i => (i.entries ?? []).filter(e => e.template === path).map(e => ({w: 'framework.md', i, e})));
const tcol = (label, x, cls = '') => '<div class="tcol ' + cls + '"><div class="top"><b>' + label + '</b><code class="hint" style="flex:1">' + esc(x.path) + '</code><button data-tsrc="1">Source</button></div><div class="trend">' + entryHtml(x.text) + '</div><pre class="tsrc">' + esc(x.text) + '</pre></div>';
function templatesRO() {
  const T = data.templateSet, v = roView(), recs = [...new Set(T.list.map(t => t.record))];
  v.innerHTML = '<p class="hint">Read-only. Templates by record (folder) and entry kind (file); each shows its properties (key: value lines) apart from its headed prose, and the catalogue entries that name it. ' +
    (T.examples ? 'Populated examples from templates/examples/ sit beside their templates; the example runs follow at the end.' : '<b>templates/examples/ does not exist yet</b>: the templates sitting writes the populated examples and the ledger runs; they appear here when it does.') + '</p>' +
    recs.map(rec => '<h2 style="margin-top:14px">' + esc(rec) + '</h2>' + T.list.filter(t => t.record === rec).map(t => { const u = usesOf(t.path);
      return '<details class="item wide" data-tpath="' + esc(t.path) + '"><summary><b class="iid">' + esc(rec + ' › ' + t.entry) + '</b>' + (t.example ? '<span class="tag">example</span>' : '<span class="tag draft">no example yet</span>') +
        '<div class="brief">' + (u.length ? u.map(x => esc(x.w) + ': <code>' + esc(x.i.id) + '</code> › ' + esc(x.e.name) + (x.e.write ? ' · ' + esc(x.e.write) : '') + (x.e.properties?.length ? ' · declared properties: ' + esc(x.e.properties.join(', ')) : '')).join('<br>') : 'named by no Information entry') + '</div></summary>' +
        '<div class="rulecard tpair">' + tcol('Template', t) + (t.example ? tcol('Example', t.example) : '<div class="tcol hint">No populated example yet.</div>') + '</div></details>'; }).join('')).join('') +
    (T.runs.length ? '<h2 style="margin-top:14px">Example runs</h2><p class="hint">Each run is one record, read top to bottom, every entry kind in sequence.</p>' + T.runs.map(x => '<details class="item wide" open data-tpath="' + esc(x.path) + '"><summary><b class="iid">' + esc(x.path) + '</b></summary><div class="rulecard">' + tcol('Run', x, 'run') + '</div></details>').join('') : '');
  v.onclick = ev => { const b = ev.target.closest('[data-tsrc]'); if (!b) return; const col = b.closest('.tcol'); col.classList.toggle('src'); b.textContent = col.classList.contains('src') ? 'Rendered' : 'Source'; };
}
window.showTemplate = async p => { await show('Templates'); const d = [...document.querySelectorAll('details[data-tpath]')].find(x => x.dataset.tpath === p); if (d) { d.open = true; d.scrollIntoView(); } };

// ---------- tabs
const TABS = ['Graph', 'Table', 'Rules', 'Information', 'Facts', 'Commands', 'Profiles', 'Preamble', 'Templates'];
async function show(name) {
  const v = {Graph: 'vGraph', Table: 'vTable'}[name] ?? 'vCat';
  if (name !== 'Graph') document.body.classList.remove('cardopen');
  document.body.classList.toggle('notgraph', name !== 'Graph');
  for (const x of ['vGraph','vTable','vCat']) document.getElementById(x).classList.toggle('on', x === v);
  for (const t of TABS) document.getElementById('t' + t).classList.toggle('on', t === name);
  if (name === 'Table') table(); else if (name === 'Preamble') preambleRO(); else if (name === 'Templates') templatesRO(); else if (name !== 'Graph') catalogueRO([name.toLowerCase()]);
  if (name !== 'Graph') history.replaceState(null, '', '#' + name.toLowerCase());
}
window.show = show;
document.getElementById('tGraph').onclick = async () => { await show('Graph'); document.body.classList.remove('cardopen'); };
for (const t of TABS.slice(1)) document.getElementById('t' + t).onclick = () => show(t);
await load(); await draw();
document.getElementById('vInfo').checked = !!view.showInfo; document.getElementById('vRer').checked = !!view.rerouteArrows; document.getElementById('vGrp').checked = !!view.groupWf;
const h = decodeURIComponent(location.hash.slice(1));
const tabs = Object.fromEntries(TABS.slice(1).map(t => [t.toLowerCase(), t]));
if (tabs[h]) show(tabs[h]); else if (h) pick(h);
</script></head>
<body><nav><b style="margin-right:12px">Action framework (read-only)</b><button class="tab on" id="tGraph">Flowchart</button><button class="tab" id="tTable">Table</button><button class="tab" id="tRules">Rules</button><button class="tab" id="tInformation">Information</button><button class="tab" id="tFacts">Facts</button><button class="tab" id="tCommands">Commands</button><button class="tab" id="tProfiles">Profiles</button><button class="tab" id="tPreamble">Preamble</button><button class="tab" id="tTemplates">Templates</button>
<span style="flex:1"></span><span id="problems" class="problems"></span></nav>
<main><div class="view on" id="vGraph"><div id="g"><p class="hint">Boxes = actions (title · id · profile · context · → what they produce · ✋ owner stops · ⏸ ⏹ ends · ↪ re-routes · ↩ returns); arrows = routes, each one commit · thick = next · dashed orange = re-route · dashed purple = a worker (invokes, or reviewer dispatch). Click an action to read its card; "Rendered" shows it as its command would render it for the agent. <label><input type="checkbox" onchange="setView('showInfo', this.checked)" id="vInfo"> show what each route writes</label> <label><input type="checkbox" onchange="setView('groupWf', this.checked)" id="vGrp"> group by workflow</label> <label><input type="checkbox" onchange="setView('rerouteArrows', this.checked)" id="vRer"> full re-route arrows</label></p><div id="chart"></div></div>
<div id="card"><p>Click an action in the flowchart to read it.</p></div></div>
<div class="view" id="vTable"></div><div class="view" id="vCat"></div></main>
<script>${ZOOM_JS}</script></body></html>`;
