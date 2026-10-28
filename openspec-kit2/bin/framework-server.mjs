// Browser tool for framework.md (the owner's action framework, shape: schema/action-schema.md): a flowchart of actions
// and their routes, the selected action's card (procedure, records, routes), a rendered view (the action as its command
// would show it to the agent), a table, and the catalogues (rules, information, facts, commands, profiles). Read-only: it never saves;
// every non-GET request to /api returns 405, and framework.md is edited through governed changes.
// /drafts: the same views over every drafts/*.md (mapping files excluded) parsed as framework.md is, each item
// beside the framework.md item of the same id; plus the drafts' preambles and the templates (templates/**, with
// templates/examples/ beside them when it exists). The drafts are read from roadmaps/action-framework-conversion/workspace/drafts of the kit.
// Usage: node bin/framework-server.mjs [--host <host>] [--port 8765] [--kit <kit>]   (host defaults to 127.0.0.1)
import {createServer} from 'node:http';
import {readFileSync, writeFileSync, renameSync, existsSync, readdirSync} from 'node:fs';
import {join, dirname, normalize, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {ZOOM_CSS, ZOOM_JS} from './lib/zoom.mjs';
import {kitRoot} from './lib/kit.mjs';
import {parse, serialize, check, FIELDS, CATALOGUES, KINDS, STEP_TYPES, STEP_PARTS, REF_KINDS, CONTEXTS, MODES, TERMINAL, BLOCKED_TARGET, newStep} from './lib/framework.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : d; };
const host = arg('--host', '127.0.0.1'), port = Number(arg('--port', 8765));
const kit = kitRoot(root);
const file = join(root, 'framework.md');
// Entry templates (paths relative to the repository), read for display; paths outside the repository are ignored.
const readTemplates = doc => Object.fromEntries(doc.information.flatMap(i => (i.entries ?? []).map(e => e.template)).filter(Boolean)
  .map(t => [t, resolve(root, t)]).filter(([, f]) => f.startsWith(root + sep) && existsSync(f)).map(([t, f]) => [t, readFileSync(f, 'utf8')]));

const read = () => parse(readFileSync(file, 'utf8'));
// Drafts, read-only: every drafts/*.md but the mapping files, each item tagged with its file; drafts/rules.md first, as it holds the whole rules.
const draftsDir = join(kit, 'roadmaps', 'action-framework-conversion', 'workspace', 'drafts');   // the conversion workspace's drafts; an empty view if absent
const readDrafts = () => {
  const files = (existsSync(draftsDir) ? readdirSync(draftsDir) : []).filter(f => /^[a-z0-9-]+\.md$/.test(f) && !f.endsWith('.mapping.md')).sort((a, b) => (b === 'rules.md') - (a === 'rules.md') || a.localeCompare(b));
  const parts = files.map(f => ({file: 'drafts/' + f, doc: parse(readFileSync(join(draftsDir, f), 'utf8'))})), tag = src => x => ({...x, src});
  return {doc: {title: 'Drafts', preamble: '', actions: parts.flatMap(p => p.doc.actions.map(tag(p.file))), ...Object.fromEntries(CATALOGUES.map(c => [c.key, parts.flatMap(p => p.doc[c.key].map(tag(p.file)))]))},
    preambles: parts.map(p => ({file: p.file, text: p.doc.preamble})).filter(p => p.text)}; };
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
const write = doc => { const tmp = file + '.tmp'; writeFileSync(tmp, serialize(doc)); renameSync(tmp, file); };
const S = v => String(v ?? '');
const ID = /^[a-z0-9][a-z0-9.-]*$/;
const list = xs => (Array.isArray(xs) ? xs : S(xs).split(',')).map(x => S(x).trim()).filter(Boolean);
const entries = xs => (xs ?? []).map(x => ({id: S(x.id).trim(), entry: S(x.entry).trim()})).filter(x => x.id && x.entry);
const infos = xs => (xs ?? []).map(x => ({mode: MODES.includes(x.mode) ? x.mode : 'passes', id: S(x.id).trim(), detail: S(x.detail)})).filter(x => x.id);
const cleanStep = s => ({...newStep(STEP_TYPES.includes(s.type) ? s.type : 'judge', S(s.label).trim()), text: S(s.text), options: S(s.options),
  ref: Object.fromEntries(REF_KINDS.map(k => [k, list(s.ref?.[k])])), stop: S(s.stop), ask: S(s.ask), produces: entries(s.produces), mutates: S(s.mutates), blocked: S(s.blocked),
  invokes: S(s.invokes).trim(), passes: infos(s.passes), expects: infos(s.expects), then: S(s.then)});
const cleanAction = a => ({id: S(a.id).trim(), title: S(a.title).trim() || S(a.id).trim(),
  fields: Object.fromEntries(FIELDS.map(f => [f, S(a.fields?.[f])])),
  steps: (a.steps ?? []).map(cleanStep).filter(s => s.label || s.text.trim()),
  records: (a.records ?? []).map(r => ({id: S(r.id).trim(), entry: S(r.entry).trim(), steps: list(r.steps)})).filter(r => r.id && r.entry),
  routes: (a.routes ?? []).map(r => ({name: S(r.name), to: S(r.to).trim(), kind: KINDS.includes(r.kind) ? r.kind : 'next', decided: (r.decided ?? []).map(x => ({label: S(x.label).trim(), answer: S(x.answer).replace(/[`\n]/g, ' ').trim()})).filter(x => x.label), info: infos(r.info)})).filter(r => r.name.trim() || r.to)});
const cleanItem = cat => r => ({id: S(r.id).trim(), title: S(r.title).trim() || S(r.id).trim(), fields: Object.fromEntries(cat.fields.map(f => [f, S(r.fields?.[f])])),
  ...(cat.key === 'information' ? {entries: (r.entries ?? []).map(e => ({name: S(e.name).trim(), write: ['append', 'update', 'rewrite', 'tick'].includes(e.write) ? e.write : '', template: S(e.template).trim(), properties: list(e.properties)})).filter(e => e.name)} : {})});
// Renaming a catalogue item or an action: every reference follows it.
const rename = (doc, kind, from, to) => { for (const a of doc.actions) {
  if (kind === 'action') { for (const r of a.routes) if (r.to === from) r.to = to; for (const s of a.steps) if (s.invokes === from) s.invokes = to; }
  if (kind === 'profiles') a.fields.Profile = a.fields.Profile.split(/(\s|\||:)/).map(x => x === from ? to : x).join('');
  const rk = {rules: 'rules', facts: 'facts', commands: 'helpers'}[kind];
  if (rk) for (const s of a.steps) s.ref[rk] = s.ref[rk].map(x => x === from ? to : x);
  if (kind === 'information') { for (const r of a.records) if (r.id === from) r.id = to; for (const s of a.steps) for (const p of [...s.produces, ...s.passes, ...s.expects]) if (p.id === from) p.id = to; for (const r of a.routes) for (const x of r.info) if (x.id === from) x.id = to; } } };
const esc = s => S(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const body = req => new Promise((res, rej) => { let s = ''; req.on('data', c => { s += c; if (s.length > 2e6) rej(new Error('too large')); }); req.on('end', () => { try { res(s ? JSON.parse(s) : {}); } catch (e) { rej(e); } }); });
const json = (res, code, v) => { res.writeHead(code, {'content-type': 'application/json'}); res.end(JSON.stringify(v)); };

const BUILD = String(Date.now());
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    const m = url.pathname.match(/^\/api\/([a-z]+)(?:\/([^/]+))?$/), known = m && (m[1] === 'action' || CATALOGUES.some(c => c.key === m[1]));
    if (url.pathname === '/' || url.pathname === '/drafts') { res.writeHead(200, {'content-type': 'text/html; charset=utf-8'}); return res.end(PAGE.replace('__BUILD__', BUILD).replace('__MODE__', url.pathname === '/drafts' ? 'drafts' : 'framework')); }
    // Read-only: nothing is saved. Every non-GET request to /api returns 405.
    if (url.pathname.startsWith('/api/') && req.method !== 'GET') return json(res, 405, {error: 'read-only'});
    // The drafts, checked as check-mapping checks them (with framework.md's items behind them), and framework.md for comparison.
    if (url.pathname === '/api/drafts') { const {doc, preambles} = readDrafts(), fw = read(), mine = new Set(doc.actions.map(a => a.id));
      const merged = {...doc, actions: [...doc.actions, ...fw.actions.filter(a => !mine.has(a.id))]};
      for (const c of CATALOGUES) { merged[c.key] = []; for (const x of [...doc[c.key].filter(x => !/\(addendum\)\s*$/.test(x.title)), ...doc[c.key], ...fw[c.key]]) if (!merged[c.key].some(y => y.id === x.id)) merged[c.key].push(x); }
      const templates = {...readTemplates(fw), ...readTemplates(doc)};
      const missing = doc.information.flatMap(i => (i.entries ?? []).filter(e => e.template && !e.template.startsWith('openspec:') && !(e.template in templates)).map(e => `${i.id}: entry "${e.name}" template \`${e.template}\` not found`));
      return json(res, 200, {doc, fw, preambles, fwPreamble: fw.preamble, templates, templateSet: readTemplateSet(), problems: [...check(merged).filter(p => mine.has(p.split(':')[0]) || /^fact /.test(p)), ...missing],
        fields: FIELDS, catalogues: CATALOGUES, stepTypes: STEP_TYPES, stepParts: STEP_PARTS, refKinds: REF_KINDS, contexts: CONTEXTS, modes: MODES, kinds: KINDS, terminal: TERMINAL, blockedTarget: BLOCKED_TARGET}); }
    if (m && req.method !== 'GET' && req.headers['x-build'] !== BUILD) return json(res, 409, {error: 'this page is out of date: copy any unsaved text, then reload'});
    if (url.pathname === '/api/data') { const doc = read(), templates = readTemplates(doc);
      const missing = doc.information.flatMap(i => (i.entries ?? []).filter(e => e.template && !e.template.startsWith('openspec:') && !(e.template in templates)).map(e => `${i.id}: entry "${e.name}" template \`${e.template}\` not found`));
      return json(res, 200, {doc, fw: doc, preambles: [], fwPreamble: doc.preamble, templates, templateSet: readTemplateSet(), problems: [...check(doc), ...missing], fields: FIELDS, catalogues: CATALOGUES, stepTypes: STEP_TYPES, stepParts: STEP_PARTS, refKinds: REF_KINDS, contexts: CONTEXTS, modes: MODES, kinds: KINDS, terminal: TERMINAL, blockedTarget: BLOCKED_TARGET}); }
    if (url.pathname === '/kit') {
      const rel = url.searchParams.get('path') ?? '', p = normalize(join(kit, rel));
      if (!p.startsWith(kit + sep) || !/\.(md|ya?ml)$/.test(p) || !existsSync(p)) return json(res, 404, {error: `not a kit file: ${rel}`});
      res.writeHead(200, {'content-type': 'text/html; charset=utf-8'});
      return res.end(kitPage(rel, readFileSync(p, 'utf8'), url.searchParams.get('h') ?? ''));
    }
    if (known) {
      const kind = m[1], id = m[2] ? decodeURIComponent(m[2]) : null, doc = read(), cat = CATALOGUES.find(c => c.key === kind);
      const items = kind === 'action' ? doc.actions : doc[kind], clean = kind === 'action' ? cleanAction : cleanItem(cat);
      const i = id ? items.findIndex(x => x.id === id) : -1;
      if (req.method === 'POST' && !id) {
        const x = await body(req);
        if (!ID.test(x.id ?? '')) return json(res, 400, {error: 'id: lower-case letters, digits, dots and dashes'});
        if (items.some(y => y.id === x.id)) return json(res, 409, {error: `${x.id} exists`});
        items.push(clean(kind === 'action' ? {...x, fields: {Workflow: x.workflow ?? '', Context: 'same', Profile: doc.profiles[0]?.id ?? ''}} : {...x, fields: {Status: 'owner'}})); write(doc); return json(res, 200, {ok: true});
      }
      if (i < 0) return json(res, 404, {error: `no ${kind} ${id}`});
      if (req.method === 'PUT') {
        const x = clean(await body(req));
        if (!ID.test(x.id)) return json(res, 400, {error: 'id: lower-case letters, digits, dots and dashes'});
        if (x.id !== id) { if (items.some(y => y.id === x.id)) return json(res, 409, {error: `${x.id} exists`}); rename(doc, kind, id, x.id); }
        items[i] = x; write(doc); return json(res, 200, {ok: true});
      }
      if (req.method === 'DELETE') { items.splice(i, 1); write(doc); return json(res, 200, {ok: true}); }
    }
    json(res, 404, {error: 'not found'});
  } catch (e) { json(res, 500, {error: String(e.message ?? e)}); }
}).listen(port, host, () => console.log(`framework tool on http://${host}:${port}/`));

const kitPage = (rel, text, heading) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>${esc(rel)}</title>
<style>body{font:16px/1.55 system-ui;max-width:900px;margin:0 auto;padding:16px 24px}code{background:#f3f3f3;padding:0 3px}pre{background:#f6f6f6;padding:8px;overflow:auto}.hit{background:#fff3c4}.path{color:#666;font-size:14px;border-bottom:1px solid #ddd;padding-bottom:6px}</style>
<script src="https://cdn.jsdelivr.net/npm/marked@12/marked.min.js"></script></head>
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
.only-ro{display:none}body.readonly .only-ro{display:inline-block}body.readonly .only-rw{display:none}nav a{margin:0 8px;font-size:14px}
body.wide #vGraph{grid-template-columns:minmax(0,1fr) min(1500px,78vw)}.tag.src{background:#e8eaf6}
.cmpbar{margin:6px 0}.cmpbar button.on{background:#1565c0;color:#fff;border-color:#1565c0}.cmp .fwside{display:none}.cmp.show-fw .draftside{display:none}.cmp.show-fw .fwside,.cmp.show-both .fwside{display:block}
.cmp.show-both .cmpbody{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}.side{font-weight:600;color:#1565c0;border-bottom:2px solid #90caf9;margin:6px 0}.fwside .side{color:#555;border-color:#bbb}
.fld{margin:10px 0}.fname{font-weight:600;color:#333;font-size:14px}.fld p{margin:4px 0}.intent{background:#f1f8e9;border-left:3px solid #9ccc65;padding:2px 10px}.stext p{margin:4px 0}.pv{white-space:pre-wrap}
details.item.wide,details.item:has(.cmp.show-both){max-width:none}.tpair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}.tcol .tsrc{display:none;white-space:pre-wrap;font-size:12.5px;background:#f6f6f6;padding:8px}.tcol.src .tsrc{display:block}.tcol.src .trend{display:none}
.trend h1{font-size:19px;margin:12px 0 4px}.trend h2{font-size:16.5px;margin:12px 0 3px}.trend h3,.trend h4{font-size:15px;margin:10px 0 2px}.trend p{margin:3px 0 6px}
.tcol.run .trend{max-height:80vh;overflow:auto;border:1px solid #eee;padding:0 12px}.tnote{background:#fffde7;border-left:3px solid #fbc02d;padding:4px 10px;margin:6px 0;font-size:13.5px}
table.props{border-collapse:collapse;margin:8px 0;font:13.5px ui-monospace,monospace;background:#f3f6fa}table.props caption{text-align:left;font:600 12px system-ui;color:#1565c0}table.props td{border:1px solid #cfd8dc;padding:2px 8px}table.props td:first-child{font-weight:600}
@media (max-width:820px){nav>b{display:none}#problems{order:9;flex-basis:100%;font-size:12.5px}#vGraph{grid-template-columns:minmax(0,1fr)}#card{display:none;border-left:0;padding:10px 12px 80px}body.cardopen #g{display:none}body.cardopen #card{display:block}body.cardopen #zoombar{display:none}.mob{display:inline-block}.row{grid-template-columns:minmax(0,1fr);gap:2px}textarea,input,select{font-size:16px}button{min-height:36px;padding:6px 12px}body.notgraph #zoombar{display:none}}
</style>
<script src="https://cdn.jsdelivr.net/npm/marked@12/marked.min.js"></script>
<script type="module">
const BUILD = '__BUILD__', _fetch = window.fetch.bind(window);
const MODE = '__MODE__', RO = true, FW = MODE === 'framework';   // read-only in every mode; nothing is saved. FW: framework.md itself; else the drafts
document.body.classList.add('readonly'); document.title = FW ? 'Action framework (read-only)' : 'Drafts (read-only)';
if (FW) { navTitle.textContent = 'Action framework (read-only)'; navLink.textContent = 'Drafts and templates'; } else navLink.textContent = 'framework.md';
navLink.href = FW ? '/drafts' : '/'; if (FW) vFw.parentElement.style.display = 'none';
window.fetch = (u, o = {}) => (o.method && o.method !== 'GET') ? _fetch(u, {...o, headers: {...(o.headers ?? {}), 'x-build': BUILD}}) : _fetch(u, o);
import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
mermaid.initialize({startOnLoad:false,securityLevel:'loose',flowchart:{htmlLabels:true,useMaxWidth:false,nodeSpacing:45,rankSpacing:60},themeVariables:{fontSize:'17px'}});
let data, current = null, timer = null, dirty = null, rendered = false;
const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const lab = s => String(s).replace(/"/g,'#quot;');
const nid = id => 'n_' + id.replace(/[^a-zA-Z0-9]/g,'_');
const one = s => String(s ?? '').replace(/\s*\n\s*/g, ' ').trim();
const A = id => data.doc.actions.find(a => a.id === id);
const Cat = key => data.catalogues.find(c => c.key === key);
// A drafted rule may sit in two files while addenda exist: the whole item wins. Read-only, an id the drafts lack falls back to framework.md.
const item = (cat, id) => { const xs = data.doc[cat].filter(r => r.id === id), x = xs.find(r => !/\(addendum\)\s*$/.test(r.title)) ?? xs[0];
  return x ?? (RO && data.doc !== data.fw ? data.fw[cat].find(r => r.id === id) : undefined); };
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
const auto = t => { t.style.height = 'auto'; t.style.height = Math.max(40, t.scrollHeight + 2) + 'px'; };
const summary = (cat, x) => cat === 'rules' ? x.fields.Statement : x.fields.Definition;

async function load() { data = await (await fetch(FW ? '/api/data' : '/api/drafts')).json(); if (RO) { data.drafted = data.doc.actions; mergeFw(); } renderProblems(); }
// Read-only: optionally draw framework.md's actions that no draft holds (dashed), so the drafted routes have their targets.
const mergeFw = () => { data.doc.actions = view.withFw ? [...data.drafted, ...data.fw.actions.filter(a => !data.drafted.some(b => b.id === a.id)).map(a => ({...a, src: 'framework.md'}))] : data.drafted; };
function renderProblems() { const mine = p => current && p.startsWith(current + ':'); const other = data.problems.filter(p => !mine(p));
  document.getElementById('problems').textContent = other.length ? '⚠ ' + other.length + ' problem' + (other.length > 1 ? 's' : '') + ': ' + other.slice(0, 3).join(' · ') + (other.length > 3 ? ' …' : '') : ''; }

// ---------- graph
const view = JSON.parse(localStorage.getItem('fwview') || '{}');
window.setView = (k, v) => { view[k] = v; localStorage.setItem('fwview', JSON.stringify(view)); if (RO && k === 'withFw') mergeFw(); draw(); };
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
  for (const c of CA.filter(c => c.a.id === current)) L.push('  class ' + nid(c.id) + ' sel');
  for (const c of CA) L.push('  click ' + nid(c.id) + ' call pick("' + c.a.id + '")');
  const {svg, bindFunctions} = await mermaid.render('graph' + Date.now(), L.join('\n'));
  const el = document.getElementById('chart'); el.innerHTML = svg; bindFunctions?.(el);
}

// ---------- action card
const opt = (xs, sel, label = x => x) => xs.map(x => '<option value="' + esc(x) + '"' + (x === sel ? ' selected' : '') + '>' + esc(label(x)) + '</option>').join('');
const optIds = (cat, sel) => opt(data.doc[cat].map(r => r.id), sel) + (sel && !item(cat, sel) ? '<option selected>' + esc(sel) + ' (not in the catalogue)</option>' : '');
const openSteps = new Set(), openRoutes = new Set();
let cur = null;   // the action as edited
const allEntries = () => data.doc.information.flatMap(c => (c.entries ?? []).map(e => ({id: c.id, entry: e.name})));
const key = x => x.id + ' › ' + x.entry;
// A chip picker: chosen ids as removable chips, plus a search box whose menu lists the matching options (id · title).
const picker = (attr, k, chosen, options) => '<div class="chips" data-' + attr + '="' + k + '">' + chosen.map(x => '<span class="chip" data-v="' + esc(x) + '"><code>' + esc(x) + '</code><button type="button" data-unchip="1" title="remove">×</button></span>').join('') +
  '<span class="picker"><input data-pick="' + k + '" placeholder="search…" style="width:160px"><div class="menu">' + options.filter(o => !chosen.includes(o.id)).map(o => '<div data-choose="' + esc(o.id) + '"><code>' + esc(o.id) + '</code><span class="t">' + esc(o.title ?? '') + '</span></div>').join('') + '</div></span></div>';
const entryOptions = () => data.doc.information.flatMap(c => (c.entries ?? []).map(e => ({id: c.id + ' › ' + e.name, title: c.title})));
const refOptions = (k, a) => k === 'rules' ? data.doc.rules.filter(r => String(r.fields.Applies).trim() !== 'always').map(r => ({id: r.id, title: r.title})) : k === 'facts' ? data.doc.facts.map(r => ({id: r.id, title: r.title}))
  : k === 'helpers' ? data.doc.commands.filter(c => c.fields.Kind !== 'action').map(r => ({id: r.id, title: r.title})) : a.steps.map(s => ({id: s.label, title: one(s.text).slice(0, 60)})).filter(o => o.id);
// What a step may produce: the action's Records only. Route writes are written by the transition, not drafted by a step (schema §5).
const producible = (a, chosen) => { const xs = a.records.map(r => ({id: r.id, entry: r.entry})); for (const x of chosen) xs.push(x); return xs.filter((x, i) => xs.findIndex(y => key(y) === key(x)) === i); };
const producesChecks = (a, chosen) => { const xs = producible(a, chosen); return xs.length ? xs.map(x => '<label style="margin-right:12px;white-space:nowrap;font-size:14px"><input type="checkbox" data-sprod="' + esc(key(x)) + '"' + (chosen.some(y => key(y) === key(x)) ? ' checked' : '') + '> <code>' + esc(x.id) + '</code> › ' + esc(x.entry) + '</label>').join('') : '<span class="hint">Add the entry under Records first: a step drafts only the action\'s own deliverables.</span>'; };
const stepWarnings = s => data.problems.filter(p => p.startsWith(current + ': step \x60' + s.label + '\x60'));
const stepSummary = (s, i) => '<b>' + (i + 1) + '.</b> <span class="tag t-' + esc(s.type) + '">' + esc(s.type) + '</span> <code>' + esc(s.label || '?') + '</code> ' + esc(one(s.text).slice(0, 90)) +
  (deciding(s) ? ' <span class="tag">options</span>' : '') + (String(s.stop).trim() ? ' <span class="tag owner">✋ ' + esc(one(s.stop).slice(0, 40)) + '</span>' : '') +
  (s.ref.rules.length || s.ref.facts.length || s.ref.helpers.length ? '<div class="rsum">' + [...s.ref.rules, ...s.ref.facts, ...s.ref.helpers].map(x => '<code>' + esc(x) + '</code>').join(' ') + '</div>' : '') +
  (s.produces.length ? '<div class="rsum">→ ' + s.produces.map(x => esc(key(x))).join('; ') + '</div>' : '') + '<div class="swarn problems">' + stepWarnings(s).map(w => '⚠ ' + esc(w.split(': ').slice(1).join(': '))).join('<br>') + '</div>';
const stepRow = (s, i) => { const T = s.type, has = k => data.stepParts.find(p => p[0] === k)[2].includes(T);
  return '<details class="box step" data-step="' + i + '"' + (openSteps.has(current + ':' + i) ? ' open' : '') + '><summary>' + stepSummary(s, i) + '</summary>' +
  '<div class="row"><span>Type · label</span><div class="top"><select data-sk="type">' + opt(data.stepTypes, T) + '</select><input data-sk="label" placeholder="label (slug, unique here)" value="' + esc(s.label) + '"><span style="flex:1"></span><button data-up="' + i + '">↑</button><button data-down="' + i + '">↓</button><button data-delstep="' + i + '">Remove</button></div></div>' +
  '<div class="row"><span>Step</span><textarea data-sk="text" placeholder="what the agent does in this step">' + esc(s.text) + '</textarea></div>' +
  (has('options') ? '<div class="row"><span>Options</span><input data-sk="options" placeholder="a / b / c  (a judge step with Options is a deciding step: routes name it)" value="' + esc(s.options) + '" style="width:100%"></div>' : '') +
  '<div class="row"><span>Ref</span><div>' + data.refKinds.map(k => '<div class="top" style="margin-bottom:4px"><span class="hint" style="width:60px">' + k + '</span>' + picker('ref', k, s.ref[k], refOptions(k, cur)) + '</div>').join('') + '</div></div>' +
  '<div class="row"><span>Stop</span><input data-sk="stop" placeholder="empty: no stop · always · only if …" value="' + esc(s.stop) + '" style="width:100%"></div>' +
  '<div class="row"><span>Ask</span><input data-sk="ask" placeholder="what the owner is asked: approve <entry> · choose … · answer … (batch independent asks here)" value="' + esc(s.ask) + '" style="width:100%"></div>' +
  '<div class="row"><span>Produces</span><div>' + producesChecks(cur, s.produces) + '</div></div>' +
  (has('mutates') ? '<div class="row"><span>Mutates</span><input data-sk="mutates" placeholder="what in the working tree this step changes (never commits)" value="' + esc(s.mutates) + '" style="width:100%"></div>' : '') +
  (has('blocked') ? '<div class="row"><span>Blocked if</span><input data-sk="blocked" placeholder="the cause that blocks this step (goes to the blocked route)" value="' + esc(s.blocked) + '" style="width:100%"></div>' : '') +
  (has('of') ? '<div class="row"><span>Of</span><div>' + picker('rof', 'steps', s.of ?? [], refOptions('steps', cur).filter(o => cur.steps.findIndex(x => x.label === o.id) < i)) + '<span class="hint">the earlier steps whose output this review checks; the sentence above holds the criteria, as claims</span></div></div>' +
    '<div class="row"><span>Against</span><div>' + picker('rag', 'entries', (s.against ?? []).map(key), entryOptions()) + '<span class="hint">the catalogue entries they are checked against; the approval is the reviewed entry\'s own header</span></div></div>' : '') +
  (has('invokes') ? '<div class="row"><span>Invokes</span><select data-sk="invokes"><option value="">(worker action)</option>' + opt(data.doc.actions.filter(a => a.routes.some(r => r.kind === 'return')).map(a => a.id), s.invokes) + '</select></div>' +
    '<div class="row"><span>Passes</span><input data-sk="passes" placeholder="\x60item\x60: detail; \x60item\x60: detail" value="' + esc(s.passes.map(x => '\x60' + x.id + '\x60' + (x.detail ? ': ' + x.detail : '')).join('; ')) + '" style="width:100%"></div>' +
    '<div class="row"><span>Expects</span><input data-sk="expects" placeholder="the drafts the worker leaves" value="' + esc(s.expects.map(x => '\x60' + x.id + '\x60' + (x.detail ? ': ' + x.detail : '')).join('; ')) + '" style="width:100%"></div>' +
    '<div class="row"><span>Then</span><input data-sk="then" placeholder="what this action does with the result" value="' + esc(s.then) + '" style="width:100%"></div>' : '') +
  '</details>'; };
const recordRow = (r, i) => { const prod = cur.steps.filter(s => s.produces.some(p => p.id === r.id && p.entry === r.entry)).map(s => s.label);
  return '<div class="arrive" data-record="' + i + '"><div class="top"><select data-rk="id">' + optIds('information', r.id) + '</select> › <select data-rk="entry">' + opt((item('information', r.id)?.entries ?? []).map(e => e.name), r.entry) + (item('information', r.id)?.entries?.some(e => e.name === r.entry) ? '' : '<option selected>' + esc(r.entry) + '</option>') + '</select>' +
  '<span class="hint">produced by: ' + (prod.length ? prod.map(x => '<code>' + esc(x) + '</code>').join(' ') : '<b>no step</b>') + '</span><span style="flex:1"></span><button data-delrecord="' + i + '">Remove</button></div>' + templateHtml(r) + '</div>'; };
// The entry's template, shown with the record: it is the shape of what the action must deliver.
const templateHtml = r => { const e = item('information', r.id)?.entries?.find(e => e.name === r.entry); if (!e) return '';
  if (!e.template) return '<div class="hint">no template yet</div>';
  const t = data.templates?.[e.template]; return t ? '<details><summary class="hint">template ' + esc(e.template) + (e.write ? ' · ' + esc(e.write) : '') + (e.properties?.length ? ' · properties: ' + esc(e.properties.join(', ')) : '') + '</summary><pre style="white-space:pre-wrap;font-size:12.5px;background:#f7f7f7;padding:6px">' + esc(t) + '</pre></details>' : '<div class="hint">template ' + esc(e.template) + (e.template.startsWith('openspec:') ? ' (OpenSpec\'s own)' : ' <b>not found</b>') + '</div>'; };
const routeSummary = r => '<span class="tag kind-' + esc(r.kind) + '">' + esc(r.kind) + '</span> <b>' + esc(r.name || 'unnamed') + '</b> → ' + (r.kind === 'end' ? '⏹ ' : '') + esc(r.to || '?') +
  (r.decided.length ? '<div class="rsum">◇ ' + r.decided.map(x => '<code>' + esc(x.label) + '</code>' + (x.answer ? ' → <b>' + esc(x.answer) + '</b>' : ' <span class="hint">(done)</span>')).join(' · ') + '</div>' : '') +
  (r.info.length ? '<div class="rsum">' + r.info.map(x => esc(infoLabel(x)) + (x.detail ? ': ' + esc(one(x.detail).slice(0, 60)) : '')).join(' · ') + '</div>' : '');
const infoRows = (r, i) => r.info.map((x, j) => { const c = item('information', x.id), modes = r.kind === 'return' ? ['drafts', 'passes'] : ['writes', 'sets', 'passes'];
  return '<div class="rinfo" style="margin-bottom:6px"><div class="top"><select data-ik="mode">' + opt(modes, x.mode, m => ({writes: '✎ writes', sets: '⚑ sets property', passes: 'passes on', drafts: '◌ drafts'})[m]) + '</select><select data-ik="id">' + optIds('information', x.id) + '</select>' + catTag(c) + '<span style="flex:1"></span><button data-delinfo="' + i + ':' + j + '">Remove</button></div>' +
  '<textarea data-ik="detail" placeholder="' + (x.mode === 'sets' ? 'entry: property = value' : 'what exactly this route delivers') + '">' + esc(x.detail) + '</textarea></div>'; }).join('') + '<button data-addinfo="' + i + '">Add information</button>';
const routeRow = (r, i) => '<details class="box route" data-route="' + i + '"' + (openRoutes.has(current + ':' + i) ? ' open' : '') + '><summary>' + routeSummary(r) + '</summary>' +
  '<div class="row"><span>Name</span><input data-k="name" value="' + esc(r.name) + '"></div>' +
  '<div class="row"><span>Goes to</span><input data-k="to" list="targets" value="' + esc(r.to) + '"' + (r.kind === 'return' ? ' disabled' : '') + '></div>' +
  '<div class="row"><span>Kind</span><select data-k="kind">' + opt(data.kinds, r.kind) + '</select></div>' +
  '<div class="row"><span>Decided by</span><div style="flex:1">' + r.decided.map((x, j) => '<div class="top rdec" style="margin-bottom:4px"><select data-rdk="label">' + opt(cur.steps.map(s => s.label), x.label, l => l + (deciding(cur.steps.find(s => s.label === l)) ? '' : ' (no options: precondition)')) + (cur.steps.some(s => s.label === x.label) ? '' : '<option selected value="' + esc(x.label) + '">' + esc(x.label) + ' (no such step)</option>') + '</select><input data-rdk="answer" list="dl-opt-' + esc(x.label) + '" placeholder="answer (empty = once the step is done)" value="' + esc(x.answer) + '"><span style="flex:1"></span><button data-delrdec="' + i + ':' + j + '">Remove</button></div>').join('') + '<button data-addrdec="' + i + '">Add step</button></div></div>' +
  '<div class="row"><span>Information</span><div style="flex:1"><span class="hint">the action\'s Records are committed by every terminal route and are not listed here; ✎ writes = this route only; ⚑ sets = a property on a Record</span>' + infoRows(r, i) + '</div></div>' +
  '<div style="text-align:right"><button data-delroute="' + i + '">Remove route</button></div></details>';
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
window.pick = async id => {
  if (RO) return pickRO(id);
  if (dirty) await save();
  current = id; const a = A(id); if (!a) return; cur = a; history.replaceState(null, '', '#' + id);
  show('Graph'); renderProblems();
  const into = incoming(id), c = document.getElementById('card');
  document.body.classList.add('cardopen'); c.scrollTop = 0;
  c.innerHTML = '<div class="top"><button class="mob" id="back">\u2190 Flowchart</button><h2 style="flex:1">' + esc(a.title) + '</h2><button id="toggleRender">' + (rendered ? 'Edit' : 'Rendered') + '</button><button id="save">Save</button><span id="status">saved</span></div>' +
    (rendered ? renderAction(a) :
    '<div class="row"><span>Id</span><input id="aid" value="' + esc(a.id) + '"></div><div class="row"><span>Title</span><input id="atitle" value="' + esc(a.title) + '"></div>' +
    '<div class="row"><span>Workflow</span><input data-field="Workflow" list="workflows" value="' + esc(a.fields.Workflow) + '"></div>' +
    '<div class="row"><span>Context</span><input data-field="Context" list="contexts" placeholder="same | fresh | fork | by \x60record\x60 › entry.property → value: context | …" value="' + esc(a.fields.Context) + '" style="width:100%"></div>' +
    '<div class="row"><span>Isolation</span><select data-field="Isolation"><option value="">(none: self-check reviews only)</option><option value="by review.isolation"' + (a.fields.Isolation === 'by review.isolation' ? ' selected' : '') + '>by review.isolation (the review steps run in review.worker when the rule says)</option></select></div>' +
    '<div class="row"><span>Profile</span><input data-field="Profile" list="dl-profiles" placeholder="profile id, or by \x60record\x60 › entry.property → value: profile | …" value="' + esc(a.fields.Profile) + '" style="width:100%"></div>' +
    '<label class="f">Entry from <span class="hint">the routes into this action, and the information each delivers</span></label>' +
    (into.length ? into.map(({from, r}) => '<div class="arrive"><b><a href="#" onclick="pick(\'' + esc(from.id) + '\');return false">' + esc(from.id) + '</a></b> (' + esc(r.name) + (r.kind !== 'next' ? ', ' + esc(r.kind) : '') + ')' + (r.info.length ? '<br><i>Delivers:</i> ' + r.info.map(x => esc(infoLabel(x)) + (x.detail ? ': ' + esc(one(x.detail)) : '')).join('; ') : '') + '</div>').join('') : '<p class="hint">Nothing routes here yet.</p>') +
    '<label class="f">Purpose</label><textarea data-field="Purpose">' + esc(a.fields.Purpose) + '</textarea>' +
    '<label class="f">Procedure <span class="hint">the core of the action · click a step to edit · observe reads; judge settles (with Options it decides and routes name it); act changes the working tree; delegate hands work to a worker · a Stop is where the owner is asked; batch independent asks into one stop</span></label><div id="steps">' + a.steps.map(stepRow).join('') + '</div><button id="addStep">Add step</button>' +
    '<label class="f">Records <span class="hint">the action\'s required output, drafted by its steps and committed by whichever terminal route is taken</span></label><div id="records">' + a.records.map(recordRow).join('') + '</div><button id="addRecord">Add record</button>' +
    '<div id="derived">' + derived(a) + '</div>' +
    '<label class="f">Routes <span class="hint">click a route to edit · next = normal path · re-route = the work belongs elsewhere · end = the workflow stops (Goes to names the outcome) · return = back to the caller, commits nothing · blocked = cannot complete (default route to ' + esc(data.blockedTarget) + ' unless listed)</span></label><div id="routes">' + a.routes.map(routeRow).join('') + '</div><button id="addRoute">Add route</button>' +
    '<p style="margin-top:28px"><button id="del">Delete this action</button></p>' +
    '<label class="f">Notes</label><textarea data-field="Notes">' + esc(a.fields.Notes) + '</textarea>');
  c.querySelector('#toggleRender').onclick = async () => { if (dirty) await save(); rendered = !rendered; pick(current); };
  c.querySelector('#back').onclick = async () => { if (dirty) await save(); document.body.classList.remove('cardopen'); };
  c.querySelector('#save').onclick = save;
  if (rendered) { await draw(); return; }
  c.querySelectorAll('textarea').forEach(auto);
  c.oninput = ev => { if (ev.target.dataset.pick !== undefined) { const q = ev.target.value.toLowerCase(); ev.target.nextElementSibling.querySelectorAll('[data-choose]').forEach(o => o.style.display = o.textContent.toLowerCase().includes(q) ? '' : 'none'); return; }
    if (ev.target.tagName === 'TEXTAREA') auto(ev.target); const a = collect();
    const d = ev.target.closest('details.route'); if (d) d.querySelector('summary').innerHTML = routeSummary(a.routes[+d.dataset.route]);
    const e = ev.target.closest('details.step'); if (e) e.querySelector('summary').innerHTML = stepSummary(a.steps[+e.dataset.step], +e.dataset.step);
    changed('action'); };
  c.onchange = ev => { if (ev.target.tagName === 'SELECT' || ev.target.type === 'checkbox') { const a = collect(); if (ev.target.dataset.sk === 'type' || ev.target.dataset.rk || ev.target.dataset.ik === 'mode' || ev.target.dataset.rdk) rerender(a); changed('action'); } };
  if (!c.dataset.toggles) c.dataset.toggles = '1', c.addEventListener('toggle', ev => { const d = ev.target; const isR = d.matches?.('details.route'), isS = d.matches?.('details.step'); if (!isR && !isS) return;
    const set = isR ? openRoutes : openSteps, k = current + ':' + (isR ? d.dataset.route : d.dataset.step); d.open ? set.add(k) : set.delete(k); d.querySelectorAll('textarea').forEach(auto); }, true);
  c.querySelector('#addStep').onclick = () => { const a = collect(); openSteps.add(current + ':' + a.steps.length); a.steps.push({type: 'judge', label: '', text: '', options: '', ref: {rules: [], facts: [], helpers: [], steps: []}, stop: '', ask: '', produces: [], mutates: '', blocked: '', invokes: '', passes: [], expects: [], then: ''}); rerender(a); changed('action'); };
  c.querySelector('#addRecord').onclick = () => { const a = collect(); const e = allEntries()[0]; a.records.push({id: e?.id ?? '', entry: e?.entry ?? '', steps: []}); rerender(a); changed('action'); };
  c.querySelector('#addRoute').onclick = () => { const a = collect(); openRoutes.add(current + ':' + a.routes.length); a.routes.push({name: '', to: '', kind: 'next', decided: [], info: []}); rerender(a); changed('action'); };
  c.onclick = ev => { const d = ev.target.dataset; let a;
    const ch = ev.target.closest('[data-choose]'); if (ch) { const box = ch.closest('.chips'); box.insertAdjacentHTML('afterbegin', '<span class="chip" data-v="' + esc(ch.dataset.choose) + '"><code>' + esc(ch.dataset.choose) + '</code><button type="button" data-unchip="1" title="remove">×</button></span>'); ch.remove(); box.querySelector('[data-pick]').value = ''; const a = collect(); const e = ev.target.closest('details.step'); if (e) e.querySelector('summary').innerHTML = stepSummary(a.steps[+e.dataset.step], +e.dataset.step); document.getElementById('derived').innerHTML = derived(a); changed('action'); return; }
    if (d.unchip) { const chip = ev.target.closest('.chip'), box = chip.closest('.chips'); chip.remove(); const a = collect(); rerender(a); changed('action'); return; }
    const act = f => { a = collect(); f(a); rerender(a); changed('action'); };
    if (d.delstep !== undefined) act(a => { a.steps.splice(+d.delstep, 1); for (const k of [...openSteps]) if (k.startsWith(current + ':')) openSteps.delete(k); });
    if (d.up !== undefined && +d.up > 0) act(a => { const i = +d.up; [a.steps[i - 1], a.steps[i]] = [a.steps[i], a.steps[i - 1]]; });
    if (d.down !== undefined) act(a => { const i = +d.down; if (i < a.steps.length - 1) [a.steps[i + 1], a.steps[i]] = [a.steps[i], a.steps[i + 1]]; });
    if (d.delrecord !== undefined) act(a => a.records.splice(+d.delrecord, 1));
    if (d.addinfo !== undefined) act(a => a.routes[+d.addinfo].info.push({mode: a.routes[+d.addinfo].kind === 'return' ? 'drafts' : 'writes', id: data.doc.information[0]?.id ?? '', detail: ''}));
    if (d.delinfo !== undefined) act(a => { const [i, j] = d.delinfo.split(':').map(Number); a.routes[i].info.splice(j, 1); });
    if (d.addrdec !== undefined) act(a => a.routes[+d.addrdec].decided.push({label: a.steps[0]?.label ?? '', answer: ''}));
    if (d.delrdec !== undefined) act(a => { const [i, j] = d.delrdec.split(':').map(Number); a.routes[i].decided.splice(j, 1); });
    if (d.delroute !== undefined) act(a => { a.routes.splice(+d.delroute, 1); for (const k of [...openRoutes]) if (k.startsWith(current + ':')) openRoutes.delete(k); });
  };
  c.querySelector('#del').onclick = async () => { if (!confirm('Delete ' + id + '?')) return; await fetch('/api/action/' + encodeURIComponent(id), {method: 'DELETE'}); current = null; dirty = null; c.innerHTML = '<p>Deleted.</p>'; document.body.classList.remove('cardopen'); await load(); await draw(); };
  await draw();
};
function rerender(a) { cur = a;
  document.getElementById('steps').innerHTML = a.steps.map(stepRow).join('');
  document.getElementById('records').innerHTML = a.records.map(recordRow).join('');
  document.getElementById('derived').innerHTML = derived(a);
  document.getElementById('routes').innerHTML = a.routes.map(routeRow).join('');
  for (const s of a.steps.filter(deciding)) dl('dl-opt-' + s.label, s.options.split('/').map(x => x.trim()).filter(Boolean));
  document.querySelectorAll('#card textarea').forEach(auto);
}
const parseInfo = t => String(t).split(';').map(s => s.trim()).filter(Boolean).map(s => { const m = s.match(/^\x60([^\x60]+)\x60:?\s*(.*)$/); return m ? {id: m[1], detail: m[2]} : {id: s, detail: ''}; });
function collect() {
  const a = A(current); if (!a) return null; const c = document.getElementById('card');
  a.newId = c.querySelector('#aid').value.trim(); a.title = c.querySelector('#atitle').value;
  c.querySelectorAll('textarea[data-field],input[data-field],select[data-field]').forEach(t => a.fields[t.dataset.field] = t.value);
  a.steps = [...c.querySelectorAll('[data-step]')].map(d => { const g = k => d.querySelector('[data-sk="' + k + '"]')?.value ?? ''; const old = a.steps[+d.dataset.step] ?? {};
    return {type: g('type'), label: g('label').trim(), text: g('text'), options: g('options'), ref: Object.fromEntries(data.refKinds.map(k => [k, [...d.querySelector('[data-ref="' + k + '"]').querySelectorAll('.chip')].map(x => x.dataset.v)])),
      stop: g('stop'), ask: g('ask'), produces: [...d.querySelectorAll('[data-sprod]:checked')].map(x => { const [id, entry] = x.dataset.sprod.split(' › '); return {id, entry}; }),
      mutates: g('mutates'), blocked: g('blocked'), invokes: g('invokes'), passes: d.querySelector('[data-sk="passes"]') ? parseInfo(g('passes')) : (old.passes ?? []), expects: d.querySelector('[data-sk="expects"]') ? parseInfo(g('expects')) : (old.expects ?? []), then: g('then'),
      of: [...(d.querySelector('[data-rof="steps"]')?.querySelectorAll('.chip') ?? [])].map(x => x.dataset.v),
      against: [...(d.querySelector('[data-rag="entries"]')?.querySelectorAll('.chip') ?? [])].map(x => { const [id, entry] = x.dataset.v.split(' › '); return {id, entry}; })}; });
  a.records = [...c.querySelectorAll('[data-record]')].map(d => ({id: d.querySelector('[data-rk=id]').value, entry: d.querySelector('[data-rk=entry]').value, steps: []}));
  for (const r of a.records) r.steps = a.steps.filter(s => s.produces.some(p => p.id === r.id && p.entry === r.entry)).map(s => s.label);
  a.routes = [...c.querySelectorAll('[data-route]')].map(d => ({...Object.fromEntries([...d.querySelectorAll('[data-k]')].map(x => [x.dataset.k, x.value])),
    decided: [...d.querySelectorAll('.rdec')].map(x => ({label: x.querySelector('[data-rdk=label]').value, answer: x.querySelector('[data-rdk=answer]').value})),
    info: [...d.querySelectorAll('.rinfo')].map(x => ({mode: x.querySelector('[data-ik=mode]').value, id: x.querySelector('[data-ik=id]').value, detail: x.querySelector('[data-ik=detail]').value}))}));
  for (const r of a.routes) if (r.kind === 'return') r.to = 'caller';
  return a;
}
function changed(kind) { dirty = kind; const s = document.getElementById('status'); if (s) s.textContent = 'unsaved…'; clearTimeout(timer); timer = setTimeout(save, 1500); }
async function save() {
  clearTimeout(timer); const kind = dirty; if (!kind) return; dirty = null;
  let r, s = document.getElementById('status');
  if (kind === 'action') { const a = collect(); if (!a) return; const old = a.id;
    r = await fetch('/api/action/' + encodeURIComponent(old), {method: 'PUT', headers: {'content-type': 'application/json'}, body: JSON.stringify({...a, id: a.newId || old})});
    if (r.ok) current = a.newId || old;
  } else { const card = document.querySelector('.rulecard[data-cat="' + kind.cat + '"][data-id="' + kind.id + '"]'); const x = collectItem(card, kind.cat);
    r = await fetch('/api/' + kind.cat + '/' + encodeURIComponent(kind.id), {method: 'PUT', headers: {'content-type': 'application/json'}, body: JSON.stringify(x)});
    s = card.querySelector('.rstatus'); if (r.ok) { card.dataset.id = x.id; card.closest('details').dataset.key = kind.cat + ':' + x.id; } }
  if (!r.ok) { if (s) s.textContent = 'save failed: ' + (await r.json()).error; return; }
  if (s) s.textContent = 'saved ' + new Date().toLocaleTimeString();
  await load(); if (kind === 'action') { history.replaceState(null, '', '#' + current); document.querySelectorAll('#card details.step').forEach(e => { const st = A(current)?.steps[+e.dataset.step]; if (st) e.querySelector('.swarn').innerHTML = stepWarnings(st).map(w => '⚠ ' + esc(w.split(': ').slice(1).join(': '))).join('<br>'); }); await draw(); }
}

// ---------- table
function table() {
  const acts = data.doc.actions;
  const rows = [['Entry from', a => incoming(a.id).map(x => x.from.id).join('\n')], ['Workflow', a => a.fields.Workflow], ['Purpose', a => a.fields.Purpose], ['Context', a => a.fields.Context], ['Profile', a => a.fields.Profile],
    ['Procedure', a => a.steps.map((s, i) => (i + 1) + '. ' + s.type + ' ' + s.label + (deciding(s) ? ' [' + s.options + ']' : '')).join('\n')],
    ['Stops', a => stopsOf(a).map(s => s.label + ': ' + one(s.stop) + (s.ask ? ' — ' + one(s.ask) : '')).join('\n')],
    ['Records', a => a.records.map(r => r.id + ' › ' + r.entry).join('\n')], ['Rules', a => rulesOf(a).join('\n')], ['Facts', a => factsOf(a).join('\n')],
    ['Next action', a => a.routes.filter(r => r.kind === 'next').map(r => r.to).join('\n')], ['Re-route if', a => a.routes.filter(r => r.kind === 're-route').map(r => r.name + ' → ' + r.to).join('\n')], ['Ends', a => a.routes.filter(r => r.kind === 'end' || r.kind === 'return').map(r => r.kind + ': ' + r.to).join('\n')]];
  document.getElementById('vTable').innerHTML = '<p class="hint">Read-only. Click an action heading to ' + (RO ? 'read its card' : 'edit it') + '.</p><table class="grid"><tr><th style="left:0;z-index:2"></th>' + acts.map(a => '<th onclick="pick(\'' + a.id + '\')">' + esc(a.id) + '<br><span class="hint">' + esc(a.title) + '</span></th>').join('') + '</tr>' +
    rows.map(([name, get]) => '<tr><td class="h">' + name + '</td>' + acts.map(a => '<td>' + esc(get(a)) + '</td>').join('') + '</tr>').join('') + '</table>';
}

// ---------- catalogues
const kitLinks = t => [...String(t ?? '').matchAll(/\x60([^\x60]+\.(?:md|ya?ml)(?:#[^\x60]+)?)\x60/g)].map(m => { const [p, h] = m[1].split('#'); return '<a target="_blank" href="/kit?path=' + encodeURIComponent(p) + (h ? '&h=' + encodeURIComponent(h) : '') + '">' + esc(m[1]) + ' ↗</a>'; }).join('<br>');
const CAT_HELP = {rules: 'Judgment principles steps cite by id (Ref: rules). Applies: always = every action follows it, no step cites it; pasted = shown in full where cited; linked = referenced by id and location.',
  information: 'What actions write. ◆ artifact = protected meaning in the repository; ▤ record = history on its branch; ✉ payload = carried for one invocation. Entries are properties (one-line, machine-read: routing, contingent Context/Profile and facts read them) plus a body under the template\'s headings.',
  facts: 'What actions read. Observed by: a helper command, or an entry property (\x60record\x60 › entry.property) an earlier action committed. Use: always = the action command observes and pastes it; selective = the agent calls the helper from a step.',
  commands: 'Mechanics. action = invokes an action: commits the preceding route, runs helpers, renders; route = for end routes with no target action; helper = callable from steps or commands.',
  profiles: 'The agent profiles an action renders for, and the model each uses. Actions name one in Profile, or map a record property to several.'};
const ENUMS = {Applies: ['', 'always', 'pasted', 'linked'], Use: ['', 'always', 'selective'], Kind: ['', 'action', 'route', 'helper'], Category: ['', 'artifact', 'record', 'payload']};
const openItems = new Set();
function itemHtml(key, r) {
  const c = Cat(key), used = usedBy(key, r.id), brief = String(summary(key, r) ?? '').split(/(?<=[.;])\s/)[0];
  return '<details class="item"' + (openItems.has(key + ':' + r.id) ? ' open' : '') + ' data-key="' + esc(key + ':' + r.id) + '"><summary><b class="iid">' + esc(r.id) + '</b> <span class="ititle">' + esc(r.title) + '</span>' + (key === 'information' ? catTag(r) : '') + '<span class="tag ' + esc(r.fields.Status) + '">' + esc(r.fields.Status || '—') + '</span>' + (key === 'rules' && String(r.fields.Applies).trim() === 'always' ? '<span class="tag owner">applies always</span>' : '<span class="tag">used by ' + new Set(used.map(u => u.a.id)).size + '</span>') + '<div class="brief">' + esc(brief) + '</div></summary>' +
    '<div class="rulecard" data-cat="' + key + '" data-id="' + esc(r.id) + '"><div class="top"><input data-k="id" value="' + esc(r.id) + '" style="font-weight:600"><input data-k="title" value="' + esc(r.title) + '" style="flex:1">' +
    '<select data-k="Status">' + opt(['owner', 'draft'], r.fields.Status) + '</select><span class="rstatus hint"></span><button data-delr="' + esc(r.id) + '" data-cat="' + key + '">Delete</button></div>' +
    c.fields.filter(f => f !== 'Status').map(f => '<label class="f">' + f + (f === 'Kit source' ? ' <span class="hint">one per line as \x60path#heading\x60</span>' : f === 'Observed by' ? ' <span class="hint">a helper id, or \x60record\x60 › entry.property</span>' : '') + '</label>' +
      (ENUMS[f] ? '<select data-k="' + f + '">' + opt(ENUMS[f], r.fields[f]) + '</select>' : '<textarea data-k="' + f + '">' + esc(r.fields[f]) + '</textarea>') + (f === 'Kit source' ? '<div>' + kitLinks(r.fields[f]) + '</div>' : '') +
      (f === 'Write rules' && key === 'information' ? '<label class="f">Entries <span class="hint">append = new entry, never edited; update = rewrite Current and append History; rewrite = artifact part rewritten in place · Properties: the one-line fields routing and facts read</span></label>' + (r.entries ?? []).map((e, j) => { const w = writersOf(r.id, e.name);
        return '<div class="arrive ientry"><div class="top"><input data-ek="name" value="' + esc(e.name) + '" style="font-weight:600"><select data-ek="write">' + opt(['', 'append', 'update', 'rewrite', 'tick'], e.write) + '</select><span style="flex:1"></span><button data-delent="' + esc(r.id) + ':' + j + '">Remove</button></div><div class="row"><span>Template</span><input data-ek="template" placeholder="templates/<record>/<entry>.md" value="' + esc(e.template) + '"></div><div class="row"><span>Properties</span><input data-ek="properties" placeholder="comma-separated, e.g. result, coverage" value="' + esc((e.properties ?? []).join(', ')) + '"></div>' + (e.template && !e.template.startsWith('openspec:') && !data.templates?.[e.template] ? '<div class="hint"><b>template file not found</b></div>' : '') + (data.templates?.[e.template] ? '<details><summary class="hint">show template</summary><pre style="white-space:pre-wrap;font-size:12.5px">' + esc(data.templates[e.template]) + '</pre></details>' : '') + '<div class="hint">written by: ' + (w.length ? esc(w.map(x => x.action + ' / ' + x.route).join('; ')) : '<b>nothing writes it yet</b>') + '</div></div>'; }).join('') + '<button data-addent="' + esc(r.id) + '">Add entry</button>' : '')).join('') +
    '<label class="f">Used by</label>' + (used.length ? '<ul class="used">' + used.map(u => '<li><a href="#" onclick="pick(\'' + u.a.id + '\');return false">' + esc(u.a.id) + '</a> <span class="tag">' + esc(u.field) + '</span>' + (u.detail ? ': ' + esc(u.detail) : '') + '</li>').join('') + '</ul>' : '<p class="hint">No action uses it.</p>') + '</div></details>';
}
let shownKeys = [];
function catalogue(keys) {
  shownKeys = keys; const v = document.getElementById('vCat');
  v.innerHTML = '<p class="hint">Click an item to open it for editing. Status: owner = your wording; draft = the agent\'s wording, to replace.</p>' +
    keys.map(key => '<div class="top" style="margin-top:14px"><h2 style="flex:1">' + Cat(key).heading + '</h2><button data-add="' + key + '">Add ' + Cat(key).heading.toLowerCase().replace(/s$/, '') + '</button></div><p class="hint">' + CAT_HELP[key] + '</p>' + data.doc[key].map(r => itemHtml(key, r)).join('')).join('');
  v.querySelectorAll('details.item').forEach(d => d.ontoggle = () => { d.open ? openItems.add(d.dataset.key) : openItems.delete(d.dataset.key); d.querySelectorAll('textarea').forEach(auto); });
  v.querySelectorAll('textarea').forEach(auto);
  v.oninput = ev => { const card = ev.target.closest('.rulecard'); if (!card) return; if (ev.target.tagName === 'TEXTAREA') auto(ev.target); changed({cat: card.dataset.cat, id: card.dataset.id}); };
  v.onchange = ev => { const card = ev.target.closest('.rulecard'); if (card && ev.target.tagName === 'SELECT') changed({cat: card.dataset.cat, id: card.dataset.id}); };
  v.onclick = async ev => {
    const {delr, add, cat, addent, delent} = ev.target.dataset;
    if (addent || delent) { const card = ev.target.closest('.rulecard'), x = collectItem(card, 'information'); if (addent) x.entries.push({name: 'new entry', write: 'append', template: '', properties: []}); else x.entries.splice(+delent.split(':').pop(), 1);
      Object.assign(data.doc.information.find(i => i.id === card.dataset.id), x); openItems.add('information:' + card.dataset.id); catalogue(shownKeys); changed({cat: 'information', id: card.dataset.id}); return; }
    if (delr) { if (!confirm('Delete ' + delr + '?')) return; await fetch('/api/' + cat + '/' + encodeURIComponent(delr), {method: 'DELETE'}); await load(); catalogue(shownKeys); }
    if (add) { const id = prompt('Id (lower-case, e.g. planning.minimum-sufficiency)'); if (!id) return; const r = await fetch('/api/' + add, {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({id, title: prompt('Name', '') ?? ''})}); if (!r.ok) return alert((await r.json()).error); openItems.add(add + ':' + id); await load(); catalogue(shownKeys); }
  };
}
function collectItem(card, key) {
  const g = k => card.querySelector('[data-k="' + k + '"]').value;
  return {id: g('id'), title: g('title'), fields: Object.fromEntries(Cat(key).fields.map(f => [f, g(f)])),
    ...(key === 'information' ? {entries: [...card.querySelectorAll('.ientry')].map(e => ({name: e.querySelector('[data-ek=name]').value, write: e.querySelector('[data-ek=write]').value, template: e.querySelector('[data-ek=template]').value, properties: e.querySelector('[data-ek=properties]').value.split(',').map(x => x.trim()).filter(Boolean)}))} : {})};
}

// ---------- drafts, read-only (/drafts): the same card, catalogues and table, rendered without inputs, each item beside framework.md's
const md = s => marked.parse(String(s ?? ''));
const srcTag = x => x?.src ? '<span class="tag src">' + esc(x.src) + '</span>' : RO ? '<span class="tag src">framework.md</span>' : '';
const statusTag = x => '<span class="tag ' + esc(x?.fields?.Status) + '">' + esc(x?.fields?.Status || 'no status') + '</span>';
const fwItem = (cat, id) => cat === 'action' ? data.fw.actions.find(a => a.id === id) : data.fw[cat].find(r => r.id === id);
// Render with framework.md in place of the drafts (the comparison side): every lookup reads data.doc.
const withDoc = (doc, f) => { const d = data.doc; data.doc = doc; try { return f(); } finally { data.doc = d; } };
// Draft | framework.md | Side by side, when framework.md has an item with the same id.
const cmp = (mine, theirs) => theirs == null ? mine : '<div class="cmp show-draft"><div class="top cmpbar"><span class="hint">framework.md has this id:</span><button data-cmp="draft" class="on">Draft</button><button data-cmp="fw">framework.md</button><button data-cmp="both">Side by side</button></div>' +
  '<div class="cmpbody"><div class="draftside"><div class="side">Draft</div>' + mine + '</div><div class="fwside"><div class="side">framework.md</div>' + theirs + '</div></div></div>';
document.addEventListener('click', ev => { const b = ev.target.closest?.('[data-cmp]'); if (!b) return; const c = b.closest('.cmp'); c.className = 'cmp show-' + b.dataset.cmp;
  c.querySelectorAll(':scope > .cmpbar [data-cmp]').forEach(x => x.classList.toggle('on', x === b)); if (c.closest('#card')) document.body.classList.toggle('wide', b.dataset.cmp === 'both'); });
const TERSE = ['Status', 'Applies', 'Use', 'Kind', 'Category', 'Model', 'Observed by'];
const itemBody = (key, r) => Cat(key).fields.map(f => { const v = String(r.fields[f] ?? '').trim();
    if (!v && f !== 'Kit source' && !(f === 'Intent' && key === 'rules')) return '';
    return '<div class="fld"><div class="fname">' + f + '</div>' + (f === 'Intent' ? (v ? '<div class="intent">' + md(v) + '</div>' : '<p class="hint">No Intent yet.</p>') : f === 'Kit source' ? (v ? marked.parse(v, {breaks: true}) + '<div>' + kitLinks(v) + '</div>' : '<p class="hint">None given.</p>')
      : TERSE.includes(f) ? '<p><code>' + esc(v) + '</code></p>' : md(v)) + '</div>'; }).join('') +
  (key === 'information' ? '<div class="fld"><div class="fname">Entries</div><table class="grid ent"><tr><th>Entry</th><th>Write</th><th>Template</th><th>Properties</th></tr>' + (r.entries ?? []).map(e => '<tr><td><b>' + esc(e.name) + '</b></td><td>' + esc(e.write) + '</td><td>' +
    (e.template ? (e.template.startsWith('templates/') ? '<a href="#templates" onclick="showTemplate(\'' + esc(e.template) + '\');return false"><code>' + esc(e.template) + '</code></a>' : '<code>' + esc(e.template) + '</code>') : '') + '</td><td>' + esc((e.properties ?? []).join(', ')) + '</td></tr>').join('') + '</table></div>' : '');
const fullItem = (key, id) => { const r = item(key, id); return r ? '<details class="box"><summary><code>' + esc(id) + '</code> ' + esc(r.title) + statusTag(r) + srcTag(r) + '</summary>' + itemBody(key, r) + '</details>' : '<div class="problems">⚠ ' + esc(id) + ': not in the catalogue</div>'; };
const partVal = (k, s) => k === 'ref' ? data.refKinds.filter(x => s.ref[x].length).map(x => x + ' ' + s.ref[x].map(id => '<code title="' + esc(item({rules: 'rules', facts: 'facts', helpers: 'commands'}[x] ?? 'rules', id)?.title ?? '') + '">' + esc(id) + '</code>').join(' ')).join('; ')
  : k === 'produces' || k === 'against' ? (s[k] ?? []).map(x => '<code>' + esc(key(x)) + '</code>').join('; ') : k === 'of' ? (s.of ?? []).map(x => '<code>' + esc(x) + '</code>').join(' ')
  : k === 'passes' || k === 'expects' ? (s[k] ?? []).map(x => '<code>' + esc(x.id) + '</code>' + (x.detail ? ': ' + esc(x.detail) : '')).join('; ') : k === 'invokes' ? (s.invokes ? '<code>' + esc(s.invokes) + '</code>' : '') : marked.parseInline(String(s[k] ?? '').trim());
const stepRO = (s, i, mine) => '<div class="box step"><div><b>' + (i + 1) + '.</b> <span class="tag t-' + esc(s.type) + '">' + esc(s.type) + '</span> <code>' + esc(s.label) + '</code>' + (deciding(s) ? ' <span class="tag">options</span>' : '') + (String(s.stop).trim() ? ' <span class="tag owner">✋ stop</span>' : '') + '</div>' +
  '<div class="stext">' + md(s.text) + '</div>' + data.stepParts.map(([k, name]) => { const v = partVal(k, s); return v ? '<div class="row"><span>' + name + '</span><div class="pv">' + v + '</div></div>' : ''; }).join('') +
  (mine ? '<div class="problems">' + stepWarnings(s).map(w => '⚠ ' + esc(w.split(': ').slice(1).join(': '))).join('<br>') + '</div>' : '') + '</div>';
const routeRO = r => '<div class="box"><span class="tag kind-' + esc(r.kind) + '">' + esc(r.kind) + '</span> <b>' + esc(r.name) + '</b> → ' + esc(r.to) +
  (r.decided.length ? '<div class="row"><span>Decided by</span><div>' + r.decided.map(x => '<code>' + esc(x.label) + '</code>' + (x.answer ? ' → <b>' + esc(x.answer) + '</b>' : ' <span class="hint">(done)</span>')).join('<br>') + '</div></div>' : '') +
  (r.info.length ? '<div class="row"><span>Information</span><div>' + r.info.map(x => esc(infoLabel(x)) + (x.detail ? ': ' + esc(x.detail) : '')).join('<br>') + '</div></div>' : '') + '</div>';
const cardRO = (a, mine) => { const into = incoming(a.id), row = (k, v) => '<div class="row"><span>' + k + '</span><div>' + v + '</div></div>';
  return row('Workflow', esc(a.fields.Workflow)) + row('Context', '<code>' + esc(a.fields.Context) + '</code>') + row('Profile', '<code>' + esc(a.fields.Profile) + '</code>') + (String(a.fields.Isolation ?? '').trim() ? row('Isolation', '<code>' + esc(a.fields.Isolation) + '</code>') : '') +
    '<label class="f">Entry from</label>' + (into.length ? into.map(({from, r}) => '<div class="arrive"><b><a href="#" onclick="pick(\'' + esc(from.id) + '\');return false">' + esc(from.id) + '</a></b> (' + esc(r.name) + (r.kind !== 'next' ? ', ' + esc(r.kind) : '') + ')' + (r.info.length ? '<br><i>Delivers:</i> ' + r.info.map(x => esc(infoLabel(x)) + (x.detail ? ': ' + esc(one(x.detail)) : '')).join('; ') : '') + '</div>').join('') : '<p class="hint">No ' + (mine ? 'drafted ' : '') + 'route leads here.</p>') +
    '<label class="f">Purpose</label>' + md(a.fields.Purpose) +
    '<label class="f">Procedure</label>' + a.steps.map((s, i) => stepRO(s, i, mine)).join('') +
    '<label class="f">Records</label>' + (a.records.length ? a.records.map(r => '<div class="arrive"><code>' + esc(key(r)) + '</code>' + (r.steps.length ? ' <span class="hint">produced by ' + r.steps.map(x => '<code>' + esc(x) + '</code>').join(' ') + '</span>' : '') + templateHtml(r) + '</div>').join('') : '<p class="hint">None.</p>') +
    '<label class="f">Routes</label>' + a.routes.map(routeRO).join('') + '<p class="hint">Every action also has the default blocked and findings routes to ' + esc(data.blockedTarget) + ' (preamble).</p>' +
    derived(a) +
    '<label class="f">Rules, in full</label>' + (rulesOf(a).map(id => fullItem('rules', id)).join('') || '<p class="hint">None.</p>') +
    '<label class="f">Facts, in full</label>' + (factsOf(a).map(id => fullItem('facts', id)).join('') || '<p class="hint">None.</p>') +
    '<label class="f">Commands, in full</label>' + (helpersOf(a).map(id => fullItem('commands', id)).join('') || '<p class="hint">None.</p>') +
    '<label class="f">Notes</label>' + (String(a.fields.Notes ?? '').trim() ? md(a.fields.Notes) : '<p class="hint">None.</p>'); };
async function pickRO(id) {
  current = id; const a = A(id); if (!a) return; cur = a; history.replaceState(null, '', '#' + id);
  show('Graph'); renderProblems(); document.body.classList.add('cardopen'); document.body.classList.remove('wide');
  const c = document.getElementById('card'), onlyFw = FW || a.src === 'framework.md', f = onlyFw ? null : fwItem('action', id);
  c.scrollTop = 0; c.onclick = c.oninput = c.onchange = null;
  c.innerHTML = '<div class="top"><button class="mob" id="back">\u2190 Flowchart</button><h2 style="flex:1">' + esc(a.title) + '</h2><button id="toggleRender">' + (rendered ? 'Card' : 'Rendered') + '</button></div>' +
    '<p class="hint"><code>' + esc(a.id) + '</code> ' + srcTag(a) + (FW ? '' : onlyFw ? ' <span class="tag">not drafted</span>' : f ? ' <span class="tag">also in framework.md</span>' : ' <span class="tag draft">new: not in framework.md</span>') + ' · read-only' + (FW ? '' : '; actions carry no Status or Kit source field: their provenance is the workflow\'s mapping file') + '</p>' +
    (onlyFw ? withDoc(data.fw, () => rendered ? renderAction(a) : cardRO(a, false)) : cmp(rendered ? renderAction(a) : cardRO(a, true), f ? withDoc(data.fw, () => rendered ? renderAction(f) : cardRO(f, false)) : null));
  c.querySelector('#toggleRender').onclick = () => { rendered = !rendered; pickRO(current); };
  c.querySelector('#back').onclick = () => document.body.classList.remove('cardopen');
  await draw();
}
const itemRO = (key, r) => { const f = FW ? null : fwItem(key, r.id), used = usedBy(key, r.id), k = key + ':' + r.src + ':' + r.id, brief = String((key === 'rules' ? r.fields.Intent || r.fields.Statement : r.fields.Definition) ?? '').replace(/\*\*/g, '').split(/(?<=[.;])\s/)[0];
  return '<details class="item"' + (openItems.has(k) ? ' open' : '') + ' data-key="' + esc(k) + '"><summary><b class="iid">' + esc(r.id) + '</b> <span class="ititle">' + esc(r.title) + '</span>' + (key === 'information' ? catTag(r) : '') + statusTag(r) + srcTag(r) +
    (FW ? '' : f ? '<span class="tag">also in framework.md</span>' : '<span class="tag draft">new</span>') + '<div class="brief">' + marked.parseInline(brief) + '</div></summary><div class="rulecard">' + cmp(itemBody(key, r), f ? withDoc(data.fw, () => itemBody(key, f)) : null) +
    '<div class="fld"><div class="fname">Used by (' + (FW ? 'actions' : 'drafted actions') + ')</div>' + (used.length ? '<ul class="used">' + used.map(u => '<li><a href="#" onclick="pick(\'' + u.a.id + '\');return false">' + esc(u.a.id) + '</a> <span class="tag">' + esc(u.field) + '</span>' + (u.detail ? ': ' + esc(u.detail) : '') + '</li>').join('') + '</ul>' : '<p class="hint">No ' + (FW ? '' : 'drafted ') + 'action cites it.</p>') + '</div></div></details>'; };
const roView = () => { const v = document.getElementById('vCat'); v.onclick = v.oninput = v.onchange = null; return v; };
function catalogueRO(keys) {
  shownKeys = keys; const v = roView();
  v.innerHTML = FW ? '<p class="hint">Read-only. Status: owner = the owner\'s wording; draft = the agent\'s.</p>' + keys.map(key => '<h2 style="margin-top:14px">' + Cat(key).heading + '</h2><p class="hint">' + CAT_HELP[key] + '</p><p class="hint">' + data.doc[key].length + ' items.</p>' + data.doc[key].map(r => itemRO(key, r)).join('')).join('') : '<p class="hint">Read-only: the drafts as they would read once authored into framework.md, one item per drafts file that holds it (the file is tagged). Status: owner = the owner\'s wording; draft = the agent\'s. Where framework.md has an item with the same id, choose Draft, framework.md or Side by side.</p>' +
    keys.map(key => { const xs = data.doc[key], same = xs.filter(r => fwItem(key, r.id)).length;
      return '<h2 style="margin-top:14px">' + Cat(key).heading + '</h2><p class="hint">' + CAT_HELP[key] + '</p><p class="hint">' + xs.length + ' drafted: ' + same + ' with a framework.md item of the same id, ' + (xs.length - same) + ' new.</p>' + xs.map(r => itemRO(key, r)).join(''); }).join('');
  v.querySelectorAll('details.item').forEach(d => d.ontoggle = () => { d.open ? openItems.add(d.dataset.key) : openItems.delete(d.dataset.key); });
}
function preambleRO() {
  roView().innerHTML = (FW ? '<p class="hint">Read-only. What framework.md states once for every action.</p>' : '<p class="hint">Read-only. What each drafts file states once for every action, as written; framework.md\'s preamble below for comparison.</p>') +
    (FW ? '' : data.preambles.map(p => '<h2>' + esc(p.file) + '</h2><div class="rendered">' + md(p.text) + '</div>').join('') || (FW ? '' : '<p class="hint">No drafts file has a preamble.</p>')) +
    '<details class="item"><summary><b>framework.md preamble</b></summary><div class="rulecard rendered">' + md(data.fwPreamble) + '</div></details>';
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
const usesOf = path => [data.doc, data.fw].flatMap(d => d.information.flatMap(i => (i.entries ?? []).filter(e => e.template === path).map(e => ({w: i.src ?? 'framework.md', i, e}))));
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
const TABS = ['Graph', 'Table', 'Rules', 'Information', 'Facts', 'Commands', 'Profiles', ...(RO ? ['Preamble', 'Templates'] : [])];
async function show(name) {
  if (dirty && name !== 'Graph') await save();
  const v = {Graph: 'vGraph', Table: 'vTable'}[name] ?? 'vCat';
  if (name !== 'Graph') document.body.classList.remove('cardopen');
  document.body.classList.toggle('notgraph', name !== 'Graph');
  for (const x of ['vGraph','vTable','vCat']) document.getElementById(x).classList.toggle('on', x === v);
  for (const t of TABS) document.getElementById('t' + t).classList.toggle('on', t === name);
  if (name === 'Table') table(); else if (name === 'Preamble') preambleRO(); else if (name === 'Templates') templatesRO(); else if (name !== 'Graph') (RO ? catalogueRO : catalogue)([name.toLowerCase()]);
  if (name !== 'Graph') history.replaceState(null, '', '#' + name.toLowerCase());
}
window.show = show;
document.getElementById('tGraph').onclick = async () => { await show('Graph'); document.body.classList.remove('cardopen'); };
for (const t of TABS.slice(1)) document.getElementById('t' + t).onclick = () => show(t);
document.getElementById('addA').onclick = async () => {
  const id = prompt('New action id (e.g. review.plan)'); if (!id) return;
  const r = await fetch('/api/action', {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({id, title: prompt('Title', '') ?? '', workflow: prompt('Workflow', current ? A(current)?.fields.Workflow : '') ?? ''})});
  if (!r.ok) return alert((await r.json()).error);
  await load(); pick(id);
};
window.addEventListener('keydown', ev => { if ((ev.ctrlKey || ev.metaKey) && ev.key === 's') { ev.preventDefault(); save(); } });
window.addEventListener('beforeunload', ev => { if (dirty) { ev.preventDefault(); ev.returnValue = ''; } });
const dl = (id, xs) => { let d = document.getElementById(id); if (!d) { d = document.createElement('datalist'); d.id = id; document.body.appendChild(d); } d.innerHTML = xs.map(x => '<option value="' + esc(x) + '">').join(''); };
await load(); await draw();
document.getElementById('vFw').checked = !!view.withFw; document.getElementById('vInfo').checked = !!view.showInfo; document.getElementById('vRer').checked = !!view.rerouteArrows; document.getElementById('vGrp').checked = !!view.groupWf;
dl('targets', [...data.doc.actions.map(a => a.id), 'parked', 'archived', data.blockedTarget]); dl('workflows', [...new Set(data.doc.actions.map(a => a.fields.Workflow).filter(Boolean))]); dl('contexts', data.contexts);
dl('dl-profiles', data.doc.profiles.map(r => r.id));
const h = decodeURIComponent(location.hash.slice(1));
const tabs = Object.fromEntries(TABS.slice(1).map(t => [t.toLowerCase(), t]));
if (tabs[h]) show(tabs[h]); else if (h) pick(h);
</script></head>
<body><nav><b class="only-rw" style="margin-right:12px">Action framework</b><b class="only-ro" id="navTitle" style="margin-right:12px">Drafts (read-only)</b><button class="tab on" id="tGraph">Flowchart</button><button class="tab" id="tTable">Table</button><button class="tab" id="tRules">Rules</button><button class="tab" id="tInformation">Information</button><button class="tab" id="tFacts">Facts</button><button class="tab" id="tCommands">Commands</button><button class="tab" id="tProfiles">Profiles</button><button class="tab only-ro" id="tPreamble">Preamble</button><button class="tab only-ro" id="tTemplates">Templates</button>
<span style="flex:1"></span><span id="problems" class="problems"></span><a class="only-ro" id="navLink" href="/drafts">Drafts and templates</a><button class="only-rw" id="addA">Add action</button></nav>
<main><div class="view on" id="vGraph"><div id="g"><p class="hint">Boxes = actions (title · id · profile · context · → what they produce · ✋ owner stops · ⏸ ⏹ ends · ↪ re-routes · ↩ returns); arrows = routes, each one commit · thick = next · dashed orange = re-route. <span class="only-rw">Click an action to edit it; "Rendered" shows it as its command would render it for the agent. Saves automatically. </span><span class="only-ro">Drafted actions only, read-only. Click an action to read its card; "Rendered" shows it as its command would render it for the agent. </span><label class="only-ro"><input type="checkbox" onchange="setView('withFw', this.checked)" id="vFw"> with framework.md's undrafted actions (dashed)</label> <label><input type="checkbox" onchange="setView('showInfo', this.checked)" id="vInfo"> show what each route writes</label> <label><input type="checkbox" onchange="setView('groupWf', this.checked)" id="vGrp"> group by workflow</label> <label><input type="checkbox" onchange="setView('rerouteArrows', this.checked)" id="vRer"> full re-route arrows</label></p><div id="chart"></div></div>
<div id="card"><p>Click an action in the flowchart to read it.</p></div></div>
<div class="view" id="vTable"></div><div class="view" id="vCat"></div></main>
<script>${ZOOM_JS}</script></body></html>`;
