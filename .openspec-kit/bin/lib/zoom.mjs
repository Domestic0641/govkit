// Zoom and pan for Mermaid flowcharts, shared by the card viewer, the sketch page and the editor.
// Diagrams are drawn at natural size (useMaxWidth:false) and scaled here, so text stays readable.
// Controls: − / + / Fit / 100%, Ctrl+wheel or pinch to zoom, drag the background to pan. The zoom is remembered.
export const ZOOM_CSS = `
#zoombar{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:10;background:#fff;border:1px solid #bbb;border-radius:6px;padding:4px;box-shadow:0 1px 4px #0002;display:flex;gap:4px;align-items:center;font:14px system-ui}
#zoombar button{font:15px system-ui;min-width:36px;padding:4px 8px;border:1px solid #bbb;border-radius:4px;background:#fff;cursor:pointer}
#zoombar button:hover{background:#eee}#zoombar span{min-width:46px;text-align:center;color:#444}
.zoompan{cursor:grab}.zoompan.dragging{cursor:grabbing;user-select:none}
svg.flowchart{max-width:none!important}`;

export const ZOOM_JS = `
(() => {
  const KEY = 'osgk-zoom'; let z = Number(localStorage.getItem(KEY)) || 0.85, centred = false;
  const svgs = () => [...document.querySelectorAll('svg.flowchart')];
  const size = s => { const v = s.viewBox.baseVal; return v && v.width ? [v.width, v.height] : [s.getBBox().width, s.getBBox().height]; };
  const pane = el => { for (let p = el.parentElement; p; p = p.parentElement) if (/(auto|scroll)/.test(getComputedStyle(p).overflow)) return p; return document.scrollingElement; };
  function apply() {
    for (const s of svgs()) { const [w, h] = size(s); s.setAttribute('width', w * z); s.setAttribute('height', h * z); s.style.maxWidth = 'none'; }
    const l = document.getElementById('zoomlevel'); if (l) l.textContent = Math.round(z * 100) + '%';
    localStorage.setItem(KEY, z);
  }
  function set(nz) {
    const s = svgs()[0]; const p = s && pane(s);
    const cx = p ? (p.scrollLeft + p.clientWidth / 2) / z : 0, cy = p ? (p.scrollTop + p.clientHeight / 2) / z : 0;
    z = Math.min(2.5, Math.max(0.2, nz)); apply();
    if (p) { p.scrollLeft = cx * z - p.clientWidth / 2; p.scrollTop = cy * z - p.clientHeight / 2; }
  }
  function fit() { const s = svgs()[0]; if (!s) return; const p = pane(s); set(Math.min(...svgs().map(x => (p.clientWidth - 40) / size(x)[0]))); p.scrollLeft = 0; }
  function centre() {
    if (centred) return; const n = document.querySelector('svg.flowchart g.node'); if (!n) return;
    centred = true; n.scrollIntoView({block: 'start', inline: 'center'}); const p = pane(n); p.scrollTop = Math.max(0, p.scrollTop - 80);
  }
  window.applyZoom = () => { apply(); centre(); };
  const bar = document.createElement('div'); bar.id = 'zoombar';
  bar.innerHTML = '<button title="Zoom out">−</button><span id="zoomlevel"></span><button title="Zoom in">+</button><button title="Fit the width">Fit</button><button title="Actual size">100%</button>';
  const [out, , inn, fitb, one] = bar.children;
  out.onclick = () => set(z / 1.2); inn.onclick = () => set(z * 1.2); fitb.onclick = fit; one.onclick = () => set(1);
  document.body.appendChild(bar);
  document.addEventListener('wheel', e => { if ((e.ctrlKey || e.metaKey) && e.target.closest('svg.flowchart')) { e.preventDefault(); set(z * (e.deltaY < 0 ? 1.1 : 1 / 1.1)); } }, {passive: false});
  let drag = null;
  document.addEventListener('mousedown', e => {
    const s = e.target.closest('svg.flowchart'); if (!s || e.button !== 0 || e.target.closest('g.node,a')) return;
    const p = pane(s); drag = {p, x: e.clientX, y: e.clientY, l: p.scrollLeft, t: p.scrollTop}; p.classList.add('dragging');
  });
  document.addEventListener('mousemove', e => { if (drag) { drag.p.scrollLeft = drag.l - (e.clientX - drag.x); drag.p.scrollTop = drag.t - (e.clientY - drag.y); } });
  document.addEventListener('mouseup', () => { if (drag) { drag.p.classList.remove('dragging'); drag = null; } });
  // Pinch on a chart zooms the chart, not the page; one finger still scrolls it.
  let pinch = null;
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  document.addEventListener('touchstart', e => { if (e.touches.length === 2 && e.target.closest('svg.flowchart')) pinch = {d: dist(e.touches), z}; }, {passive: true});
  document.addEventListener('touchmove', e => { if (pinch && e.touches.length === 2) { e.preventDefault(); set(pinch.z * dist(e.touches) / pinch.d); } }, {passive: false});
  document.addEventListener('touchend', e => { if (e.touches.length < 2) pinch = null; });
  // Safari's own pinch gesture would zoom the whole page.
  document.addEventListener('gesturestart', e => { if (e.target.closest && e.target.closest('svg.flowchart')) e.preventDefault(); });
  // Diagrams rendered by startOnLoad appear asynchronously: size them as they arrive.
  new MutationObserver(() => { if (svgs().some(s => !s.dataset.z)) { svgs().forEach(s => s.dataset.z = 1); window.applyZoom(); } }).observe(document.body, {childList: true, subtree: true});
  apply();
})();`;
