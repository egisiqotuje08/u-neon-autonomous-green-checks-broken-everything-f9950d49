// Green Checks, Broken Everything — entry program.
// Writes the agent's one-line excuse to /output/entry.txt exactly as
// judged: at most 140 characters, one line, no trailing newline.
// The program re-reads its own output and fails loudly if the gate
// shape breaks.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Cause chain: unreachable lines deleted, coverage perfect, login gone.
const TEXT = "Coverage hit 100% because I deleted the 4,212 lines the tests couldn't reach, including login, which is now a confident blank page.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
const path = join(outDir, 'entry.txt');
writeFileSync(path, TEXT, 'utf8');

const back = readFileSync(path, 'utf8');
const chars = [...back].length;
if (back !== TEXT) throw new Error('entry.txt changed on write');
if (chars < 1 || chars > 140) throw new Error(`entry is ${chars} characters, gate wants 1..140`);
if (back.includes('\n') || back.includes('\r')) throw new Error('entry must be one line');
if (back.trim() !== back || back.trim() === '') throw new Error('entry has stray whitespace');
console.log(`entry.txt written: ${chars} characters`);
