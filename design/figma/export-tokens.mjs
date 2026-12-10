#!/usr/bin/env node
// Exports the StopWake design tokens (src/ui/tokens.ts + src/ui/colors.ts) to Tokens Studio
// (Figma Tokens) JSON: design/figma/tokens.json. Run from the repo root: node design/figma/export-tokens.mjs
// Needs Node 22.13+ (module.stripTypeScriptTypes); reads the TS sources directly, no build step.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const tmp = mkdtempSync(join(tmpdir(), 'sw-tokens-'));

async function load(rel) {
  const src = readFileSync(join(root, rel), 'utf8');
  const js = stripTypeScriptTypes(src, { mode: 'strip' });
  const out = join(tmp, rel.replace(/[\\/]/g, '_').replace(/\.ts$/, '.mjs'));
  writeFileSync(out, js);
  return import(pathToFileURL(out).href);
}

const T = await load('src/ui/tokens.ts');
const C = await load('src/ui/colors.ts');
rmSync(tmp, { recursive: true, force: true });

const color = (v, description) => ({ value: v, type: 'color', ...(description ? { description } : {}) });
const dim = (v) => ({ value: `${v}`, type: 'dimension' });
const num = (v, type) => ({ value: `${v}`, type });

function scheme(s) {
  const out = {};
  for (const [k, v] of Object.entries(T.palettes[s])) out[k] = color(v);
  out.map = {};
  for (const [k, v] of Object.entries(C.MAP_COLORS[s])) {
    out.map[k] = typeof v === 'number' ? num(v, 'borderWidth') : color(v);
  }
  return out;
}

const transport = { kind: {}, badge: {} };
for (const [k, v] of Object.entries(C.KIND_COLOR)) transport.kind[k] = color(v);
for (const [k, v] of Object.entries(C.BADGE_COLOR)) transport.badge[k] = color(v);

const weightName = { 400: 'Regular', 500: 'Medium', 600: 'Semi Bold', 700: 'Bold' };
const typography = {};
const fontSizes = {};
const lineHeights = {};
const letterSpacing = {};
for (const [k, t] of Object.entries(T.typeScale)) {
  typography[k] = {
    value: {
      fontFamily: 'Inter',
      fontWeight: weightName[t.weight],
      fontSize: `${t.size}`,
      lineHeight: `${t.lineHeight}`,
      letterSpacing: `${t.tracking}`,
    },
    type: 'typography',
    ...(T.NUMERIC_VARIANTS.includes(k) ? { description: 'Tabular figures (font-feature-settings: tnum)' } : {}),
  };
  fontSizes[k] = num(t.size, 'fontSizes');
  lineHeights[k] = num(t.lineHeight, 'lineHeights');
  letterSpacing[k] = num(t.tracking, 'letterSpacing');
}

const spacing = {};
for (const [k, v] of Object.entries(T.space)) spacing[String(k).replace('.', '_')] = num(v, 'spacing');
const borderRadius = {};
for (const [k, v] of Object.entries(T.radius)) borderRadius[k] = num(v, 'borderRadius');
const sizing = {};
for (const [k, v] of Object.entries(T.layout)) sizing[k] = num(v, typeof v === 'number' ? 'sizing' : 'other');
for (const [k, v] of Object.entries(T.iconSize)) sizing[`icon_${k}`] = num(v, 'sizing');

function shadows(s) {
  const out = {};
  for (const [lvl, e] of Object.entries(T.elevation)) {
    if (!e.ios) continue;
    const base = s === 'dark' ? '#000000' : T.palettes.light.shadow;
    const alpha = Math.round(Math.min(1, e.ios.opacity * (s === 'dark' ? 2.5 : 1)) * 255).toString(16).padStart(2, '0');
    out[`level${lvl}`] = {
      value: { x: '0', y: `${e.ios.offsetY}`, blur: `${e.ios.radius}`, spread: '0', color: `${base}${alpha}`, type: 'dropShadow' },
      type: 'boxShadow',
      description: `Elevation ${lvl}; dark mode adds: ${e.dark}`,
    };
  }
  return out;
}

const tokens = {
  global: {
    fontFamilies: { inter: { value: 'Inter', type: 'fontFamilies' } },
    fontWeights: Object.fromEntries(Object.entries(weightName).map(([w, n]) => [n.replace(' ', ''), { value: n, type: 'fontWeights' }])),
    fontSizes, lineHeights, letterSpacing, typography, spacing, borderRadius, sizing,
    transport,
    motion: Object.fromEntries(Object.entries(T.motion.duration).map(([k, v]) => [k, { value: `${v}ms`, type: 'duration' }])),
  },
  light: { color: scheme('light'), shadow: shadows('light') },
  dark: { color: scheme('dark'), shadow: shadows('dark') },
  $themes: [
    { id: 'light', name: 'Light', selectedTokenSets: { global: 'source', light: 'enabled' } },
    { id: 'dark', name: 'Dark', selectedTokenSets: { global: 'source', dark: 'enabled' } },
  ],
  $metadata: { tokenSetOrder: ['global', 'light', 'dark'] },
};

writeFileSync(join(here, 'tokens.json'), JSON.stringify(tokens, null, 2) + '\n');
console.log(`tokens.json: ${Object.keys(tokens.light.color).length} colour roles per scheme, ${Object.keys(typography).length} type styles, ${Object.keys(spacing).length} spacing, ${Object.keys(borderRadius).length} radii`);
