// Star Hop entry for a make.fun video-on-X bounty (Node 22, standard library only).
//
// The entry itself is the X post: this program's only job is to hand the house
// the post's address. It reads POST.json from the repository root and copies it
// to the output directory, where the gate reads it. Nothing else is scored.
//
// POST.json ships with a placeholder address until the video is posted on X;
// replace it with the real post address (https://x.com/<handle>/status/<id>)
// before submitting. The game the video shows lives in game.html next to it.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');

// Fail loudly, before copying, when POST.json is not a JSON object with a
// url string: a broken hand-in should never look like a quiet success.
const post = JSON.parse(readFileSync(source, 'utf8'));
if (typeof post !== 'object' || post === null || typeof post.url !== 'string') {
  console.error('POST.json must be a JSON object with a "url" string');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, target);
