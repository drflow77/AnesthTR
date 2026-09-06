#!/usr/bin/env node
/**
 * Genera tools/ecoestudio/editor.html embebiendo template.html en base64.
 * La plantilla es el simulador real (extraida de supraclavicular-final.html)
 * con placeholders __TITLE__, __IMG__, __STRUCTURES__, etc.
 *
 *   node tools/ecoestudio/build.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const tpl = readFileSync(join(here, 'template.html'), 'utf8');
const src = readFileSync(join(here, 'editor.src.html'), 'utf8');

const required = ['TITLE', 'H1', 'SUB', 'USGLBL', 'FREQ', 'IMG', 'ALT', 'LEGEND', 'STRUCTURES', 'WINLBL'];
const missing = required.filter((k) => !tpl.includes(`__${k}__`));
if (missing.length) throw new Error(`template.html sin placeholders: ${missing.join(', ')}`);
if (!src.includes('__TEMPLATE_B64__')) throw new Error('editor.src.html sin __TEMPLATE_B64__');

const b64 = Buffer.from(tpl, 'utf8').toString('base64');
const out = src.replace('__TEMPLATE_B64__', b64);
writeFileSync(join(here, 'editor.html'), out);

console.log(`editor.html generado — plantilla ${(tpl.length / 1024).toFixed(1)} KB, editor ${(out.length / 1024).toFixed(1)} KB`);
