# Descript plugin for Claude Code

This is the Claude Code variant of the Descript plugin. Claude Code installs it through `.claude-plugin/marketplace.json` at the repo root. It connects to `https://api.descript.com/v2/mcp/claude`, which has no AI image, video, music, voice, avatar, or dubbing generation, so its skills leave those features out. Other agents (ChatGPT, Cursor, Codex, Antigravity) use the general plugin at the repo root.

Most of `skills/` here is generated or copied, so editing it directly gets overwritten. See [Editing skills](../../CLAUDE.md#editing-skills) for where each skill is edited.
