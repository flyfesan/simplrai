# Cite Evidence and Source Links

Every non-trivial factual or technical claim must be supported by direct evidence and a clickable source link.

1. **Verify before claiming**: Read the relevant file, run the command, or fetch the documentation before stating a behavior, config value, symbol name, or result.
2. **Attach a source link to every claim**:
   - **Workspace files**: Use clickable `file://` markdown links with line numbers when applicable, e.g. `[docker-compose.yml](file:///workspaces/simplrai/docker-compose.yml#L3)`.
   - **External docs / web sources**: Use full `https://` markdown links to the exact page you read.
   - **Command or tool output**: State the exact command run and quote or summarize only the observed output.
3. **Quote or show the evidence**: Include the specific line, value, or snippet that supports the claim rather than paraphrasing from memory.
4. **Mark gaps explicitly**: If you could not verify a claim with a file, command, or URL, do not state it as fact—label it as unverified/inferred or omit it.

# Code Style

- Always use `type` instead of `interface` for TypeScript type definitions to stay consistent with the codebase.
