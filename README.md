# Descript MCP

Edit video and audio from your AI agent. Descript turns your recording into a transcript, and you edit the video by editing the text. This plugin connects your agent to Descript so it can import media, edit with Underlord (Descript's AI co-editor), publish a share link, and export transcripts or timelines.

It works with ChatGPT, Claude, Cursor, Claude Code, Codex, Antigravity, and any other MCP client.

## What you can do

The plugin ships skills for the workflows people use most. Each one asks a few setup questions, gets your media into Descript, and has Underlord do the editing.

| Skill | What it does |
| --- | --- |
| `edit-talking-head-video` | Edits a single-speaker camera recording, like a vlog, tutorial, course lesson, or YouTube video. Removes retakes and filler words, tightens the pacing, and adds scene layouts, lower-thirds, b-roll, and music. |
| `generate-video-with-voiceover` | Builds a narrated video from a script, a topic, or a voiceover recording, with no footage needed. Suits explainers, promos, product videos, short documentaries, and intros. Narrates with an AI voice or the recording and adds scene layouts, b-roll, brand colors and logo, and an optional AI avatar presenter. |
| `edit-podcast-recording` | Edits a raw podcast or interview into a finished episode. Cuts retakes, filler words like "um," and the chatter before the show starts, switches to whoever is speaking, and adds lower-thirds plus any intro, outro, or music files provided. Works with audio-only shows and multicam or multitrack recordings. |
| `create-clips` | Repurposes a long podcast, interview, webinar, or livestream into a batch of short clips for TikTok, Instagram Reels, and YouTube Shorts. Finds the most interesting moments, adds captions, and auto-reframes each one to vertical 9:16, square, or widescreen. Audio-only podcasts get audiograms instead. Use when someone wants to clip an episode, make shorts from a video, or pull highlights for Reels. |
| `find-and-summarize` | Searches Descript recordings for what was said, whether that's a topic, a quote, or the moment someone mentioned something. Answers questions about a recording, summarizes episodes and meetings, pulls quotes with timestamps, and drafts show notes or chapters. It only reads and never changes a project. |
| `translate-and-dub` | Translates a video into other languages, with a separate copy for each one. Delivers burned-in captions, an SRT subtitle file, or AI-dubbed audio with a voice picked for each speaker. |
| `generate-an-animated-story` | Makes an animated video from a story idea, such as a movie-style trailer or an illustrated children's story. Designs the characters and locations, generates a clip for each scene in a realistic, cinematic, or illustrated style, and can add voiceover, music, and captions. |
| `publish-project` | Publishes a finished Descript project to a share link and a downloadable video or audio file. Publishing the same composition again updates the existing link. |
| `export-transcript` | Exports the transcript of a Descript video or podcast as TXT, Markdown, HTML, RTF, or an SRT subtitle file, with optional speaker names, markers, and timecodes. |
| `export-timeline` | Sends a Descript edit to Premiere Pro, DaVinci Resolve, Final Cut Pro, Audition, or Pro Tools as an XML, EDL, AAF, or Audition session file. Media files aren't included. |

Skills load in Cursor, Claude Code, Codex, Antigravity, and the ChatGPT app. A bare MCP connection gets the tools but not the skills.

Claude Code gets a narrower set, because Descript's Claude endpoint doesn't generate images, video, music, voices, avatars, or dubs. It leaves out `generate-video-with-voiceover` and `generate-an-animated-story`. `translate-and-dub` becomes `translate-video`, which does captions and subtitles only.

### Tools

Under the skills, the MCP server gives your agent these tools:

- **Find things:** `search_drive` searches projects, folders, media, layout packs, and transcripts in your Drive. `list_projects`, `get_project`, `list_folders`, and `get_drive_info` browse and inspect them.
- **Import media:** `import_media` imports from a URL or a direct file upload. `import_drive_media` imports from a connected Google Drive. `file_upload_ui` shows an upload widget in hosts that support MCP Apps.
- **Edit:** `prompt_project_agent` sends a natural-language request to Underlord, which can trim, add captions, remove filler words, and much more.
- **Publish and export:** `publish_project`, `export_transcript`, and `export_timeline`.
- **Track jobs:** imports, edits, and publishes run as background jobs. `wait_for_job`, `list_jobs`, and `cancel_job` manage them, and `report_upload_status` reports on direct uploads.

The full tool reference is in the [Descript MCP docs](https://www.descript.com/mcp).

### Workflow rule

The plugin also includes a `descript-workflows` rule with best practices for the tools. For example, it tells the agent to find a project before editing it, pass media URLs to `import_media` unchanged, and wait for every background job to finish. Cursor reads it from `rules/descript-workflows.mdc` and Antigravity from `AGENTS.md`. Claude Code has no rules, so the skills carry the same guidance there.

## Install

Every client connects to the same server:

```
https://api.descript.com/v2/mcp
```

Sign-in uses OAuth, so you don't need an API token. The first time the server connects, you sign in to Descript and pick the [Drive](https://help.descript.com/descript-tour/drive-view) your agent can use. To switch Drives later, log out of Descript on the web and reconnect. Once connected, ask your agent to run `get_drive_info` to confirm it worked.

Install either the full plugin or the bare server, not both. Two Descript connections in the same client cause conflicting sessions.

### ChatGPT and Claude

Descript has official listings in both apps, so there's no server URL to enter:

- **ChatGPT:** add the Descript app from the [ChatGPT app directory](https://chatgpt.com/apps/descript/asdk_app_69f0dc45f6048191876c14c1016fe778). See [Connect Descript to ChatGPT](https://help.descript.com/api-and-mcp/mcp-chatgpt).
- **Claude:** add Descript from the [Claude connector directory](https://claude.ai/directory/connectors/descript). See [Connect Descript to Claude](https://help.descript.com/api-and-mcp/mcp-claude).

### Cursor

Install this repo as a Cursor plugin, from the plugin marketplace or by pointing Cursor at the repository. Cursor sets up the `descript` MCP server, the workflow rule, and the skills.

To install only the MCP server, use the **Cursor** button under **Settings → Descript MCP** in the Descript app, or open this deep link:

```
cursor://anysphere.cursor-deeplink/mcp/install?name=Descript&config=eyJ1cmwiOiJodHRwczovL2FwaS5kZXNjcmlwdC5jb20vdjIvbWNwIn0=
```

### Claude Code

Add this repo as a marketplace, then install the plugin:

```
/plugin marketplace add descriptinc/descript-mcp
/plugin install descript@descript
```

Claude Code sets up the `descript` MCP server on Descript's Claude endpoint and finds the skills on its own. The plugin lives in [`plugins/descript-claude/`](plugins/descript-claude/).

To add only the server, without the skills:

```
claude mcp add --transport http descript https://api.descript.com/v2/mcp/claude
```

### Codex

This repo is a Codex plugin marketplace with one plugin, `descript`. Add the marketplace from GitHub, then install the plugin:

```
codex plugin marketplace add descriptinc/descript-mcp --ref main
codex plugin add descript@descript
```

To install from a local checkout, pass its absolute path instead:

```
codex plugin marketplace add /absolute/path/to/checkout
codex plugin add descript@descript
```

To update a GitHub install, refresh the marketplace:

```
codex plugin marketplace upgrade descript
```

For a local checkout, `git pull` alone doesn't update the copy Codex installed. Reinstall the plugin after you pull.

### Antigravity

[Antigravity](https://antigravity.google) needs no install for the skills and workflow guidance. Open this repo as your workspace and it reads `AGENTS.md` and the `SKILL.md` files.

Add the MCP server yourself in your user-level config. Antigravity currently ignores MCP servers defined in a project's files.

1. In the Agent panel, open the **...** menu, then **MCP Servers** → **Manage MCP Servers** → **View raw config**.
2. Add the server under `mcpServers`. Antigravity uses `serverUrl` for remote servers, not `url`:

   ```json
   {
     "mcpServers": {
       "descript": {
         "serverUrl": "https://api.descript.com/v2/mcp"
       }
     }
   }
   ```

3. Save and reconnect.

**View raw config** opens the right file for your build. On recent builds it's `~/.gemini/config/mcp_config.json`; older builds used `~/.gemini/antigravity/mcp_config.json`.

### Other MCP clients

Add a remote (HTTP) server pointed at `https://api.descript.com/v2/mcp` with OAuth. [Connect Descript to any AI assistant](https://help.descript.com/api-and-mcp/mcp-custom) walks through it. You get the tools, but the skills and workflow rule only load in the clients above.

### Official sources

The only official Descript sources are the server at `https://api.descript.com/v2/mcp` and the listings linked above: the ChatGPT app, the Claude connector, and the Cursor plugin. Other listings, connectors, and forks aren't affiliated with or endorsed by Descript.

## Requirements

- A [Descript](https://www.descript.com) account
- An AI agent or app that supports MCP

## Development

```
npm install
npm run check   # lint, format check, tests, and plugin validation
npm run fmt     # apply formatting
```

CI runs `npm run check` on every pull request. Within it, `npm run validate` checks the Cursor manifest, the portable and OpenAI manifest, each skill's dependencies, and that the server URL matches everywhere. `npm test` runs the validator's tests.

The workflow skills in `skills/` and `plugins/descript-claude/skills/` are generated from `scripts/build-skills.mjs`. Edit that file, then run `node scripts/build-skills.mjs`. CI fails if the generated files are out of date, or if a Claude skill mentions a generative feature the Claude endpoint doesn't offer.

Maintainers: [RELEASE.md](RELEASE.md) covers how direct installs ship and how to refresh the ChatGPT listing from this repo without breaking its package identity.

This repository is source-available under the included license. We aren't accepting external contributions or pull requests.

## License and legal

Licensed under the [Apache License 2.0](LICENSE).

Descript's names, logos, and brand features are trademarks. See [TRADEMARKS.md](TRADEMARKS.md) for how you can and can't use them.

Use of the hosted Descript MCP server and API is subject to Descript's [Terms of Service](https://www.descript.com/terms).
