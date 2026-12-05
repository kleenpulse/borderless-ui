/*! borderless-ui 1.0.0 | (c) 2026 Vxrcel | MIT | https://github.com/kleenpulse/borderless-ui */
// Borderless UI's rules, checked on every component: no lines anywhere, no raw
// colours, and shadows only on what floats. The one outline allowed is the
// keyboard focus ring.
//
// Copy this file into the project and set the constants below. It runs with
// `bun test`. For Vitest or Jest, change only the import from 'bun:test'.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { describe, expect, it } from 'bun:test';

/** The project root. The folders and the stylesheet below are read from it. */
const ROOT = resolve(process.env.BORDERLESS_ROOT ?? process.cwd());
/** The folders that hold components and screens. */
const SCAN = (process.env.BORDERLESS_SCAN ?? 'app,components').split(',').map((folder) => folder.trim());
/** The stylesheet that holds the surface scopes (`.on-inverse` and the rest). */
const STYLESHEET = process.env.BORDERLESS_CSS ?? 'styles/borderless.css';

const EXTENSIONS = new Set(['.tsx', '.jsx']);
const SKIP_FOLDERS = new Set(['node_modules', '.next', '.git', 'dist', 'build', 'out', 'coverage']);
const SKIP_FILES = /\.(test|spec)\.[jt]sx$/;

function filesIn(folder: string): string[] {
  if (!existsSync(folder)) return [];
  const found: string[] = [];
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_FOLDERS.has(entry.name)) found.push(...filesIn(path));
    } else if (EXTENSIONS.has(extname(entry.name)) && !SKIP_FILES.test(entry.name)) {
      found.push(path);
    }
  }
  return found;
}

const sources: Record<string, string> = {};
for (const folder of SCAN) {
  for (const path of filesIn(join(ROOT, folder))) {
    sources[relative(ROOT, path).replaceAll('\\', '/')] = readFileSync(path, 'utf8');
  }
}

const stylesheetPath = join(ROOT, STYLESHEET);
const stylesheet = existsSync(stylesheetPath) ? readFileSync(stylesheetPath, 'utf8') : '';

/** Comments talk about borders and rings. Only the code is checked. */
function code(text: string): string {
  return text
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/(^|\s)\/\/.*$/gm, ' ');
}

/** `md:hover:bg-card` gives `{ variants: ['md', 'hover'], utility: 'bg-card' }`. Colons inside `[...]` don't split. */
function parse(token: string): { variants: string[]; utility: string } {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (const char of token) {
    if (char === '[') depth += 1;
    if (char === ']') depth -= 1;
    if (char === ':' && depth === 0) {
      parts.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  return { variants: parts, utility: current.replace(/^[!-]/, '') };
}

/** Every class-like token that breaks a rule, as `file: token`. */
function findings(rule: (variants: string[], utility: string) => boolean): string[] {
  const found: string[] = [];
  for (const [file, text] of Object.entries(sources)) {
    for (const token of code(text).split(/[\s"'`{}()<>,;]+/)) {
      if (!token) continue;
      const { variants, utility } = parse(token);
      if (rule(variants, utility)) found.push(`${file}: ${token}`);
    }
  }
  return found;
}

const LINE = /^(border|ring|divide|outline)(-[\w[\]/.%#-]+)?$/;
const FOCUS = /focus/;

/** A colour named by value, not by role: `bg-white`, `text-black/60`, `bg-[#111]`, `text-[rgb(0_0_0)]`. */
const RAW_COLOUR =
  /^(bg|text|fill|stroke|from|via|to|decoration|caret|accent|placeholder|shadow|outline)-((white|black)(\/[\w[\].%]+)?|\[(#[0-9a-fA-F]{3,8}|(rgba?|hsla?|oklch|oklab|lab|lch|color)\()[^\]]*\](\/[\w[\].%]+)?)$/;

/** Tailwind's own shadows. The system has one shadow, `shadow-float`, and it is for what floats. */
const SHADOW = /^(shadow|drop-shadow)(-(2xs|xs|sm|md|lg|xl|2xl|inner))?$/;

describe('Borderless UI rules', () => {
  it('reads the components', () => {
    expect(Object.keys(sources).length).toBeGreaterThan(0);
  });

  it('draws no line: no border, ring, divide or outline class', () => {
    const lines = findings((variants, utility) => {
      if (!LINE.test(utility)) return false;
      if (utility === 'outline-none' || utility === 'outline-hidden' || utility.startsWith('outline-offset-')) return false;
      // The focus ring is the one outline in the system.
      if (utility.startsWith('outline') && variants.some((variant) => FOCUS.test(variant))) return false;
      return true;
    });
    expect(lines).toEqual([]);
  });

  it('has no <hr>', () => {
    const rules = Object.entries(sources)
      .filter(([, text]) => /<hr[\s/>]/.test(code(text)))
      .map(([file]) => file);
    expect(rules).toEqual([]);
  });

  it('names colours by role, never by value', () => {
    expect(findings((_variants, utility) => RAW_COLOUR.test(utility))).toEqual([]);
  });

  it('puts no shadow on a card: the one shadow is shadow-float', () => {
    expect(findings((_variants, utility) => SHADOW.test(utility))).toEqual([]);
  });

  // A focus ring is drawn outside its element. A surface that set `--ring` on itself would draw
  // its own ring in the colour meant for its inside: black on the black card it sits on.
  it('sets the focus ring colour on a surface’s children, never on the surface', () => {
    expect(stylesheet).toContain('.on-inverse > *');
    const onSelf = [...stylesheet.matchAll(/([^{}]+)\{([^{}]*--ring:[^{}]*)\}/g)]
      .map((match) => (match[1] ?? '').replace(/\/\*[\s\S]*?\*\//g, '').trim())
      .filter((selectors) => selectors.includes('.on-'))
      .filter((selectors) => !selectors.split(',').every((selector) => selector.trim().endsWith('> *')));
    expect(onSelf).toEqual([]);
  });
});
