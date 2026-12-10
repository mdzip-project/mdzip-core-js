import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { AGENTS_GUIDE_PATH, AGENTS_GUIDE_UPDATED, agentsGuideMarkdown, MdzArchiveCore } from '../dist/index.js';

test('the default guide names no app and leaves no placeholders', () => {
  const guide = agentsGuideMarkdown();
  assert.match(guide, /^# AGENTS\.md\n/);
  assert.match(guide, /\*\*Note for humans:\*\* An MDZip app or tool added this file when this archive was created,\n> so AI tools/);
  assert.ok(guide.includes(`Guidance last updated: ${AGENTS_GUIDE_UPDATED}.`));
  assert.doesNotMatch(guide, /\{\{|\}\}/);
  assert.doesNotMatch(guide, /VS Code|Studio/);
  assert.match(guide, /meant to be set up \(see Manifest, below\)\.\n/);
  assert.equal(AGENTS_GUIDE_PATH, 'AGENTS.md');
});

test('an app names itself and adds its MCP setup hint', () => {
  const guide = agentsGuideMarkdown({
    addedBy: 'MDZip Studio added this file when you chose **Insert AGENTS.md**.',
    mcpSetupHint: 'In VS Code, run `MDZip: Enable Workspace MCP Server`.',
  });
  // A trailing period on addedBy is dropped, since the sentence goes on.
  assert.match(guide, /\*\*Note for humans:\*\* MDZip Studio added this file when you chose \*\*Insert AGENTS\.md\*\*,\n/);
  assert.match(guide, /\(see Manifest, below\)\. In VS Code, run `MDZip: Enable Workspace MCP Server`\.\n/);
  // $ in an option is text, not a replacement pattern.
  assert.match(agentsGuideMarkdown({ addedBy: 'A $& tool added it' }), /A \$& tool added it,/);
});

test('src/agentsGuideTemplate.ts matches templates/agents-guide.md', () => {
  const script = fileURLToPath(new URL('../scripts/gen-agents-guide.mjs', import.meta.url));
  const run = spawnSync(process.execPath, [script, '--check'], { encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
});

test('the guide never becomes the entry point', () => {
  assert.equal(MdzArchiveCore.resolveEntryPointStrict(['notes.md', AGENTS_GUIDE_PATH]), 'notes.md');
});
