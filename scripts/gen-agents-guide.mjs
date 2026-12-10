// Writes src/agentsGuideTemplate.ts from templates/agents-guide.md, so the guide
// is edited as Markdown but ships as a string that works in Node and the browser.
//
//   node scripts/gen-agents-guide.mjs          update src/agentsGuideTemplate.ts
//   node scripts/gen-agents-guide.mjs --check  exit 1 if it is out of date
//
// npm run build runs it first.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'templates', 'agents-guide.md');
const target = path.join(root, 'src', 'agentsGuideTemplate.ts');

const markdown = fs.readFileSync(source, 'utf8').replace(/\r\n/g, '\n');
const generated =
  '// Generated from templates/agents-guide.md by scripts/gen-agents-guide.mjs. Edit that file, not this one.\n' +
  `export const AGENTS_GUIDE_TEMPLATE = ${JSON.stringify(markdown)};\n`;

const current = fs.existsSync(target) ? fs.readFileSync(target, 'utf8').replace(/\r\n/g, '\n') : '';
if (process.argv.includes('--check')) {
  if (current !== generated) {
    console.error('src/agentsGuideTemplate.ts is out of date: run node scripts/gen-agents-guide.mjs');
    process.exit(1);
  }
} else if (current !== generated) {
  fs.writeFileSync(target, generated);
  console.log('src/agentsGuideTemplate.ts updated from templates/agents-guide.md');
}
