# Descript for Claude

Descript is a video and podcast editor you direct from Claude. Describe what you want, and Underlord, Descript's AI editor, does the editing in your Descript project: clean up a podcast episode, cut an interview down to its best moments, turn a webinar into short social clips, or add captions and translate them.

This plugin connects Claude to Descript and adds skills that walk Claude through common jobs. It works in Claude chat, Cowork, and Claude Code.

## What you can do

| Skill                       | What it does                                                                                        |
| --------------------------- | --------------------------------------------------------------------------------------------------- |
| `getting-started`           | Checks the connection, suggests a first task, and gets you to a first result on your own recording. |
| `edit-podcast-recording`    | Edits a raw podcast or interview into a finished episode.                                           |
| `edit-talking-head-video`   | Edits a vlog, tutorial, or lesson into a finished video.                                            |
| `create-clips`              | Cuts captioned social clips from a long recording, or audiograms for audio-only shows.              |
| `find-highlights`           | Lists the best moments with timestamps, without cutting anything.                                   |
| `create-social-ad`          | Makes a short ad from your footage, with a hook and on-screen text.                                 |
| `script-to-explainer-video` | Makes an explainer from a script or your own voiceover, with on-screen text and stock b-roll.       |
| `article-to-video`          | Turns a blog post or article into a short video with its key points on screen.                      |
| `translate-subtitles-audio` | Translates captions into other languages, burned in or as an SRT file.                              |
| `batch-edit-recordings`     | Runs the same edit across many recordings.                                                          |
| `export-transcript`         | Transcribes a recording, or exports its transcript as text or subtitles.                            |
| `publish-project`           | Publishes a share link and a video file, or exports a timeline for another editor.                  |

You can also just ask for an edit in your own words. Claude sends it to Underlord.

## Getting started

1. Add the plugin and sign in with your Descript account when asked. You don't need an API key.
2. Pick the Descript drive Claude can use.
3. Ask Claude to get started with Descript, or share a recording and say what you want.

Edits happen in your Descript project, so you can open it in Descript any time to review or finish by hand.

## About this plugin

This is the Claude variant of the Descript plugin. It connects to Descript's Claude endpoint, `https://api.descript.com/v2/mcp/claude`, which doesn't generate AI images, video, music, voices, avatars, or dubbed audio, so its skills leave those features out. You can add them in the Descript app.

In Claude Code, it installs through `.claude-plugin/marketplace.json` at the root of [this repository](https://github.com/descriptinc/descript-mcp). Other assistants, such as ChatGPT, Cursor, Codex, and Antigravity, use the general plugin at the repository root, which includes the generation features.

## Help

- [Connect Descript to Claude](https://help.descript.com/api-and-mcp/mcp-claude)
- [Descript MCP docs](https://help.descript.com/developers/mcp/overview)
- [Privacy policy](https://www.descript.com/privacy) and [terms of service](https://www.descript.com/terms)

## For maintainers

Most of `skills/` here is generated or copied by `scripts/build-skills.mjs`, so editing it directly gets overwritten. See [Editing skills](../../CLAUDE.md#editing-skills) for where each skill is edited.
