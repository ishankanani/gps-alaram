#!/usr/bin/env node
// Renders every prototype screen (design/prototype/index.html#/<id>?frame=0) to
//   design/figma/screens/png/<id>.png        (390x844 @2x, light)
//   design/figma/screens/png/dark/<id>.png   (dark)
//   design/figma/screens/<id>.svg            (light, editable: real <text>, rects, icon paths)
//   design/figma/screens/dark/<id>.svg
// The SVG is built by walking the rendered DOM (no foreignObject): boxes become <rect>/<path>,
// text runs become <text> per line, inline SVG icons and maps are copied with CSS variables resolved.
// Usage: node design/figma/render-screens.mjs   (needs Playwright + Chromium; PLAYWRIGHT_PATH overrides the module path)
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); } catch { pw = require(process.env.PLAYWRIGHT_PATH || '/opt/node22/lib/node_modules/playwright'); }
const page0 = pathToFileURL(join(here, '..', 'prototype', 'index.html')).href;

function domToSvg() {
  const W = 390, H = 844;
  const rootStyle = getComputedStyle(document.documentElement);
  const resolveVars = (s) => s.replace(/var\((--[\w-]+)\)/g, (_, v) => rootStyle.getPropertyValue(v).trim() || 'none');
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const visible = (c) => c && c !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(c);
  const out = [];
  const defs = [];
  let clipN = 0;
  const phone = document.getElementById('phone');
  const pr = phone.getBoundingClientRect();
  const clipFor = new Map();

  function clipId(el) {
    // nearest ancestor that clips (overflow != visible)
    let a = el.parentElement;
    while (a && a !== phone) {
      const cs = getComputedStyle(a);
      if (cs.overflowY !== 'visible' || cs.overflowX !== 'visible') {
        if (!clipFor.has(a)) {
          const r = a.getBoundingClientRect();
          const id = 'c' + (++clipN);
          defs.push(`<clipPath id="${id}"><rect x="${r.left - pr.left}" y="${r.top - pr.top}" width="${r.width}" height="${r.height}"/></clipPath>`);
          clipFor.set(a, id);
        }
        return clipFor.get(a);
      }
      a = a.parentElement;
    }
    return null;
  }
  function wrap(el, s) { const c = clipId(el); return c ? `<g clip-path="url(#${c})">${s}</g>` : s; }
  function boxPath(x, y, w, h, tl, tr, br, bl) {
    return `M${x + tl},${y}H${x + w - tr}Q${x + w},${y} ${x + w},${y + tr}V${y + h - br}Q${x + w},${y + h} ${x + w - br},${y + h}H${x + bl}Q${x},${y + h} ${x},${y + h - bl}V${y + tl}Q${x},${y} ${x + tl},${y}Z`;
  }
  function walk(el, opacity) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const op = opacity * parseFloat(cs.opacity || '1');
    const r = el.getBoundingClientRect();
    const x = r.left - pr.left, y = r.top - pr.top;
    if (r.width > 0 && r.height > 0 && x < W && y < H && x + r.width > 0 && y + r.height > 0) {
      if (el instanceof SVGSVGElement) {
        const clone = el.cloneNode(true);
        clone.setAttribute('x', x); clone.setAttribute('y', y);
        clone.setAttribute('width', r.width); clone.setAttribute('height', r.height);
        clone.removeAttribute('class'); clone.removeAttribute('style');
        if (el.classList.contains('i')) {
          clone.setAttribute('fill', 'none'); clone.setAttribute('stroke', cs.color);
          clone.setAttribute('stroke-width', '2'); clone.setAttribute('stroke-linecap', 'round'); clone.setAttribute('stroke-linejoin', 'round');
        }
        clone.setAttribute('color', cs.color);
        let s = clone.outerHTML.replace(/currentColor/g, cs.color);
        s = resolveVars(s);
        out.push(wrap(el, op < 1 ? `<g opacity="${op}">${s}</g>` : s));
        return;
      }
      const bg = cs.backgroundColor;
      const bw = parseFloat(cs.borderTopWidth) || 0;
      const bc = cs.borderTopColor;
      const hasBorder = bw > 0 && cs.borderTopStyle !== 'none' && visible(bc) && parseFloat(cs.borderBottomWidth) > 0;
      const hasTopOnly = !hasBorder && bw > 0 && visible(bc);
      if (visible(bg) || hasBorder) {
        const rad = ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomRightRadius', 'borderBottomLeftRadius']
          .map((k) => Math.min(parseFloat(cs[k]) || 0, r.width / 2, r.height / 2));
        const uniform = rad.every((v) => v === rad[0]);
        const fill = visible(bg) ? bg : 'none';
        const stroke = hasBorder ? ` stroke="${bc}" stroke-width="${bw}"${cs.borderTopStyle === 'dashed' ? ' stroke-dasharray="4 3"' : ''}` : '';
        const ins = hasBorder ? bw / 2 : 0;
        const shape = uniform
          ? `<rect x="${x + ins}" y="${y + ins}" width="${r.width - 2 * ins}" height="${r.height - 2 * ins}" rx="${Math.max(0, rad[0] - ins)}" fill="${fill}"${stroke}/>`
          : `<path d="${boxPath(x, y, r.width, r.height, ...rad)}" fill="${fill}"${stroke}/>`;
        let shadow = '';
        if (cs.boxShadow && cs.boxShadow !== 'none' && fill !== 'none') {
          shadow = ` data-shadow="${esc(cs.boxShadow)}"`;
        }
        out.push(wrap(el, `<g data-name="${esc(el.className && el.className.baseVal === undefined ? String(el.className).split(' ')[0] || el.tagName.toLowerCase() : el.tagName.toLowerCase())}"${shadow}${op < 1 ? ` opacity="${op}"` : ''}>${shape}</g>`));
      } else if (hasTopOnly) {
        out.push(wrap(el, `<rect x="${x}" y="${y}" width="${r.width}" height="${bw}" fill="${bc}"/>`));
      }
      // pseudo divider (.row + .row::before)
      const before = getComputedStyle(el, '::before');
      if (before.content && before.content !== 'none' && before.display !== 'none' && visible(before.backgroundColor) && before.position === 'absolute') {
        const left = parseFloat(before.left) || 0, right = parseFloat(before.right) || 0;
        out.push(wrap(el, `<rect x="${x + left}" y="${y}" width="${r.width - left - right}" height="1" fill="${before.backgroundColor}"/>`));
      }
      if (el.tagName === 'INPUT') {
        const v = el.value || el.placeholder;
        if (v) {
          const fs = parseFloat(cs.fontSize);
          const col = el.value ? cs.color : getComputedStyle(el, '::placeholder').color;
          out.push(wrap(el, `<text x="${x + (parseFloat(cs.paddingLeft) || 0)}" y="${y + r.height / 2 + fs * 0.35}" font-family="Inter" font-size="${fs}" font-weight="${cs.fontWeight}" fill="${col}">${esc(v)}</text>`));
        }
      }
    }
    for (const n of el.childNodes) {
      if (n.nodeType === 1) walk(n, op);
      else if (n.nodeType === 3 && n.textContent.trim()) text(n, el, cs, op);
    }
  }
  function text(node, el, cs, op) {
    const fs = parseFloat(cs.fontSize);
    const words = [];
    const re = /\S+/g; let m;
    const t = node.textContent;
    while ((m = re.exec(t))) {
      const rg = document.createRange(); rg.setStart(node, m.index); rg.setEnd(node, m.index + m[0].length);
      const rr = rg.getClientRects()[0];
      if (rr && rr.width) words.push({ w: m[0], r: rr });
    }
    const lines = [];
    for (const w of words) {
      const L = lines.find((l) => Math.abs(l.top - w.r.top) < 2);
      if (L) L.words.push(w); else lines.push({ top: w.r.top, h: w.r.height, words: [w] });
    }
    const ls = cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing);
    for (const L of lines) {
      const x0 = L.words[0].r.left - pr.left;
      const base = L.top - pr.top + L.h * 0.5 + fs * 0.36;
      if (base < -20 || base > H + 20) continue;
      const str = L.words.map((w) => w.w).join(' ');
      out.push(wrap(el, `<text x="${x0.toFixed(1)}" y="${base.toFixed(1)}" font-family="Inter" font-size="${fs}" font-weight="${cs.fontWeight}"${ls ? ` letter-spacing="${ls}"` : ''} fill="${cs.color}"${op < 1 ? ` opacity="${op}"` : ''} xml:space="preserve">${esc(str)}</text>`));
    }
  }
  const pcs = getComputedStyle(phone.firstElementChild);
  out.unshift(`<rect width="${W}" height="${H}" fill="${pcs.backgroundColor}"/>`);
  walk(phone.firstElementChild, 1);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${defs.join('')}<style>text{font-family:Inter,sans-serif}</style></defs><g id="${phone.firstElementChild.dataset.screen}">${out.join('\n')}</g></svg>`;
}

const outDir = join(here, 'screens');
const b = await pw.chromium.launch();
let ids = [];
for (const theme of ['light', 'dark']) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.goto(page0 + '#/map?frame=0');
  ids = await p.evaluate(() => window.__SW.screens);
  const pngDir = theme === 'light' ? join(outDir, 'png') : join(outDir, 'png', 'dark');
  const svgDir = theme === 'light' ? outDir : join(outDir, 'dark');
  mkdirSync(pngDir, { recursive: true }); mkdirSync(svgDir, { recursive: true });
  for (const id of ids) {
    await p.goto(`${page0}#/${id}?frame=0&theme=${theme}`);
    await p.reload();
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(150);
    await p.screenshot({ path: join(pngDir, `${id}.png`) });
    writeFileSync(join(svgDir, `${id}.svg`), await p.evaluate(domToSvg));
  }
  await ctx.close();
}
await b.close();
console.log(`rendered ${ids.length} screens x 2 themes (PNG @2x + SVG)`);
