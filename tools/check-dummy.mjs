// Lists every block of dummy content still in index.html (marked with data-dummy).
// Run before publishing: exits with code 1 while any dummy remains.
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const lines = html.split('\n');
const hits = lines
  .map((text, i) => ({ line: i + 1, text: text.trim() }))
  .filter(({ text }) => /\bdata-dummy\b/.test(text));

if (!hits.length) {
  console.log('No dummy content left.');
  process.exit(0);
}
console.log(`${hits.length} dummy block(s) still in index.html:`);
for (const { line, text } of hits) console.log(`  index.html:${line}  ${text.slice(0, 90)}`);
console.log('Also replace the stock photos listed in assets/CREDITS.md.');
process.exit(1);
