## Added

- `agentsGuideMarkdown(options?)` returns the standard `AGENTS.md` that MDZip apps add to a new archive. It tells AI agents without native MDZip support to use an MDZip MCP server and to read the archive in memory rather than extracting it. `addedBy` names your app in the guide's note for humans, and `mcpSetupHint` adds your app's own MCP server setup steps. `AGENTS_GUIDE_PATH` (`'AGENTS.md'`) and `AGENTS_GUIDE_UPDATED` are exported too. See "Add the AGENTS.md guide" in the README.
- MDZip Studio, the VS Code extension and the MCP server can use it instead of keeping their own copies of the guide.
