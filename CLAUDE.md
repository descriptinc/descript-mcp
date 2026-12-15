# Working on this repo

This file is for agents changing this repository. `AGENTS.md` is different: it's guidance for agents that use Descript through the plugin.

## Editing skills

There are two skill sets. `skills/` is the general set (ChatGPT, Codex, Cursor, Antigravity), and `plugins/descript-claude/skills/` is the Claude Code set, which leaves out AI image, video, music, voice, avatar, and dubbing generation. Each skill is edited in one of three places:

- **Generated from `scripts/build-skills.mjs`:** `getting-started`, `edit-talking-head-video`, `translate-subtitles-audio`, `script-to-explainer-video`, `create-social-ad`, and `generate-an-animated-story` (general set only). Edit the script, not the `SKILL.md` files.
- **Hand-written in `skills/` and copied to the Claude set unchanged:** `publish-project`, `export-transcript`, `find-highlights`, `batch-edit-recordings`, `create-clips`, and `edit-podcast-recording`. Edit the copy in `skills/`.
- **Hand-written separately in each set:** `article-to-video`. Edit both `skills/article-to-video/SKILL.md` and `plugins/descript-claude/skills/article-to-video/SKILL.md`.

Then run `node scripts/build-skills.mjs` to write both sets, and `npm run check` before committing. `node scripts/build-skills.mjs --check` fails if a generated or copied file was edited by hand.
