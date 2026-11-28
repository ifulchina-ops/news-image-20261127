// news-image-20261127 R2 — "27 November 2026: The World in One Day".
// The entry image is the entry.png beside this file (a front-page composition,
// regenerated for round 2: masthead "27 NOVEMBER 2026", hero panel of three
// burning tankers in the Strait of Hormuz under a bright dusk sky, and three
// panels below — a Kuwait city skyline under a smoke column, a snow-bound US
// airport with grounded planes, and an Ebola treatment tent in Congo — with
// large balanced captions and a "FRIDAY, 27 NOV 2026 • GLOBAL EDITION"
// footer line). This program copies it to the output directory the grader
// provides, unchanged, after checking it fits the gate: a whole PNG or JPEG
// of at most 1 MiB. It runs with no network, standard library only, and
// writes the same bytes on every run.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { closeSync, copyFileSync, mkdirSync, openSync, readSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1048576;

const inputPath = new URL('./entry.png', import.meta.url);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const size = statSync(inputPath).size;
if (size > MAX_BYTES) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB gate`);
}

// The gate tells PNG from JPEG by the first bytes, so refuse anything else
// instead of copying a non-image through.
const fd = openSync(inputPath, 'r');
const head = Buffer.alloc(4);
readSync(fd, head, 0, 4, 0);
closeSync(fd);
const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
if (!isPng && !isJpeg) {
  throw new Error('entry.png must be a whole PNG or JPEG file');
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(inputPath, join(outputDir, 'entry.png'));
