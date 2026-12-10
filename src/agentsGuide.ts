import { AGENTS_GUIDE_TEMPLATE } from './agentsGuideTemplate.js';

/** The date the guide's text last changed, shown in its note for humans. */
export const AGENTS_GUIDE_UPDATED = '2026-12-09';

/** The archive path producers write the guide to. */
export const AGENTS_GUIDE_PATH = 'AGENTS.md';

export interface AgentsGuideOptions {
  /**
   * Who added the file, as the start of the note for humans: the sentence goes on
   * ", so AI tools without native `.mdz` support can read and edit it safely." Markdown
   * links are fine. Defaults to "An MDZip app or tool added this file when this archive
   * was created". For example: "MDZip Studio added this file when you chose
   * **Insert AGENTS.md**".
   */
  addedBy?: string;
  /**
   * Sentences that tell an agent how this app sets up an MDZip MCP server, added to
   * "If no MDZip MCP server is available". For example, the VS Code extension's
   * commands. Leave it out when the app has none.
   */
  mcpSetupHint?: string;
}

const DEFAULT_ADDED_BY = 'An MDZip app or tool added this file when this archive was created';

/**
 * The standard `AGENTS.md` for a new archive: it tells AI agents without native MDZip
 * support how to read and edit the archive safely, preferring an MDZip MCP server over
 * extracting it or rebuilding it with generic ZIP tools. Producers add it at
 * `AGENTS_GUIDE_PATH`. Nothing in the archive depends on it.
 */
export function agentsGuideMarkdown(options: AgentsGuideOptions = {}): string {
  const addedBy = options.addedBy?.trim().replace(/[.,]+$/, '') || DEFAULT_ADDED_BY;
  const hint = options.mcpSetupHint?.trim();
  return AGENTS_GUIDE_TEMPLATE.replace('{{ADDED_BY}}', () => addedBy)
    .replace('{{UPDATED}}', () => AGENTS_GUIDE_UPDATED)
    .replace('{{MCP_SETUP_HINT}}', () => (hint ? ` ${hint}` : ''));
}
