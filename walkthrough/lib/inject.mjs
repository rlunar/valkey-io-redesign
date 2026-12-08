// Script injected into every page of the tour (Playwright addInitScript): the
// rrweb recorder, the caption bar and a visible cursor. The recorder, caption
// and cursor survive page loads: events go to Node through __wtEmit, and the
// caption text and cursor position are kept in sessionStorage.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Folder of an installed package. Its "exports" map hides dist/, so read node_modules directly. */
export const packageDir = (name) => path.join(ROOT, 'node_modules', name);

/** Source of the rrweb browser bundle (sets window.rrweb). */
export const rrwebSource = () => fs.readFileSync(path.join(packageDir('rrweb'), 'dist', 'rrweb.umd.min.cjs'), 'utf8');

/** Browser-side code that follows the rrweb bundle. */
const PAGE = String.raw`
(() => {
  if (window.__wt) return;
  window.__wt = true;
  const store = (k, v) => { try { v === undefined ? sessionStorage.getItem(k) : sessionStorage.setItem(k, v); } catch {} return v; };
  const read = (k) => { try { return sessionStorage.getItem(k); } catch { return null; } };

  // ---- recorder -------------------------------------------------------------
  // Block the cursor overlay: the replay draws rrweb's own pointer instead.
  rrweb.record({
    emit: (e) => window.__wtEmit(e),
    blockClass: 'rr-block',
    maskAllInputs: false,
    inlineStylesheet: true,
    slimDOMOptions: { script: true, comment: true },
    sampling: { mousemove: 40, scroll: 120, input: 'last' },
  });

  // ---- caption + cursor -----------------------------------------------------
  const CSS = [
    '#wt-caption{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:2147483646;max-width:min(920px,92vw);padding:12px 20px;border-radius:12px;background:rgba(16,19,27,.92);color:#fff;font:600 19px/1.4 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35);pointer-events:none;text-align:center}',
    '#wt-caption small{display:block;margin-bottom:2px;font:700 12px/1.2 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#9fb0ff}',
    '#wt-caption[hidden]{display:none}',
    '#wt-cursor{position:fixed;left:0;top:0;width:22px;height:22px;margin:-3px 0 0 -3px;z-index:2147483647;pointer-events:none;transition:none}',
    '#wt-cursor svg{display:block;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))}',
    '#wt-ripple{position:fixed;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px solid #6983ff;z-index:2147483645;pointer-events:none;opacity:0}',
    '#wt-ripple.go{animation:wt-ripple .5s ease-out}',
    '@keyframes wt-ripple{from{opacity:.95;transform:scale(.35)}to{opacity:0;transform:scale(1.5)}}',
    '@media (max-width:600px){#wt-caption{font-size:15px;padding:9px 14px;bottom:12px}}',
  ].join('');
  const ensure = () => {
    const root = document.documentElement;
    if (!root || document.getElementById('wt-caption')) return;
    const style = document.createElement('style'); style.id = 'wt-style'; style.textContent = CSS; root.appendChild(style);
    const cap = document.createElement('div'); cap.id = 'wt-caption'; cap.setAttribute('role', 'status');
    root.appendChild(cap); renderCaption();
    const cur = document.createElement('div'); cur.id = 'wt-cursor'; cur.className = 'rr-block';
    cur.innerHTML = '<svg width="22" height="22" viewBox="0 0 22 22"><path d="M3 2l14 8.5-6 1.6 3.6 6.4-2.6 1.5-3.6-6.4-4.4 4.3z" fill="#fff" stroke="#10131b" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    root.appendChild(cur);
    const rip = document.createElement('div'); rip.id = 'wt-ripple'; rip.className = 'rr-block'; root.appendChild(rip);
    const pos = JSON.parse(read('__wt_pos') || '[-40,-40]'); moveCursor(pos[0], pos[1]);
  };
  const renderCaption = () => {
    const cap = document.getElementById('wt-caption'); if (!cap) return;
    const text = read('__wt_caption') || ''; const label = read('__wt_label') || '';
    cap.hidden = !text; cap.textContent = '';
    if (label) { const s = document.createElement('small'); s.textContent = label; cap.appendChild(s); }
    cap.appendChild(document.createTextNode(text));
  };
  let raf = 0, px = 0, py = 0;
  const moveCursor = (x, y) => {
    px = x; py = y; store('__wt_pos', JSON.stringify([x, y]));
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; const c = document.getElementById('wt-cursor'); if (c) c.style.transform = 'translate(' + px + 'px,' + py + 'px)'; });
  };
  window.__wtCaption = (text, label) => { store('__wt_caption', text || ''); store('__wt_label', label || ''); renderCaption(); };
  addEventListener('mousemove', (e) => moveCursor(e.clientX, e.clientY), true);
  addEventListener('mousedown', (e) => {
    const r = document.getElementById('wt-ripple'); if (!r) return;
    r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
    r.classList.remove('go'); void r.offsetWidth; r.classList.add('go');
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensure); else ensure();
  new MutationObserver(ensure).observe(document, { childList: true });
})();
`;

/** Everything to pass to page.addInitScript({ content }). */
export const initScript = () => `${rrwebSource()}\n;${PAGE}`;
