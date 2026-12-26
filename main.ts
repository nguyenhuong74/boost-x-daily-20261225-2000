// Boost-x entry for the 2026-12-25 round: the four quote posts listed in
// POSTS.json are the entry. This program copies that list to the output
// directory and exits cleanly; the house reads the posts themselves.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log('boost-x posts list copied to output');
