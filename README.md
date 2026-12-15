# Descript MCP

Edit video and audio from your AI agent. Descript turns your recording into a transcript, and you edit the video by editing the text. This plugin connects your agent to Descript so it can import media, edit with Underlord (Descript's AI co-editor), publish a share link, and export transcripts or timelines.

It works with ChatGPT, Claude, Cursor, Claude Code, Codex, Antigravity, and any other MCP client.

## What you can do

The plugin ships skills for the workflows people use most. Each one has the same three parts: set-up (getting your media into Descript and understanding what you're after), workflow (the steps, which for most skills means Underlord does the editing), and finish (the result and what to do next).

| Skill | What it does |
| --- | --- |
| `edit-talking-head-video` | Turns a raw talking-head recording, like a vlog, tutorial, or course lesson, into a finished video. Removes retakes and filler words, tightens the pacing, and adds layouts, lower-thirds, and b-roll from the user or stock footage. Use when someone says "edit my vlog" or "clean up this video of me talking." |
| `edit-podcast-recording` | Turns a raw podcast or interview into a finished episode. Removes filler words, retakes, and pre-show chatter, and adds the user's intro, outro, or music. Video shows also get speaker cuts and lower-thirds. Use when someone says "edit my podcast" or has a raw conversation to clean up. |
| `create-clips` | Clips the best moments of a long podcast, interview, or livestream into captioned TikToks, Reels, and YouTube Shorts, or audiograms for audio-only podcasts. Use when someone says "clip this episode" or "make Shorts from this." |
| `create-social-ad` | Makes a 15 to 60 second ad or promo for Reels, TikTok, Shorts, or LinkedIn from the user's own footage, product shots, or testimonials. Writes the hook and on-screen text, then cuts the ad. Use when someone has footage and wants an ad, promo, or UGC-style video. |
| `find-highlights` | Finds the best standalone moments in a podcast, interview, webinar, or talk and lists each with timestamps and why it works, without cutting anything. Use when someone wants highlights, key moments, the best quotes, or ideas for a teaser. |
| `translate-subtitles-audio` | Translates a video into other languages as captions, an SRT file, or AI-dubbed audio with a voice for each speaker. Each language gets its own version. Use when someone says "dub this in Spanish," "add French subtitles," or "make a Spanish version." |
| `script-to-explainer-video` | Makes a narrated explainer, promo, or product demo from a script, a topic, or a voiceover recording, with no footage needed. Uses an AI voice or the user's narration, with layouts, b-roll, and an optional AI avatar. Use when someone wants a video from a script or idea, or a faceless or avatar video. |
| `article-to-video` | Turns a blog post, article, newsletter, or press release into a short narrated video. Writes a new script from the piece, voices it with AI, and adds scene layouts, b-roll, and captions. Use when someone wants a video from a blog post or article, or wants to share written content as a video on YouTube, LinkedIn, or social media. |
| `generate-an-animated-story` | Makes an animated video from a story idea, like a movie-style trailer or an illustrated kids' story, without any footage. Underlord generates the characters, scenes, and an optional voiceover, and checks the look with the user first. Use when someone wants an animated story, a cartoon, or an AI trailer. |
| `batch-edit-recordings` | Runs one edit across many recordings, like cleaning up every episode in a folder or making vertical versions of a series. Tests it on the first recording, then runs the rest and reports links. Use when someone has a folder, series, or backlog to process the same way. |
| `publish-project` | Publishes a finished Descript project as a share link and a downloadable file, or exports the timeline to Premiere Pro, DaVinci Resolve, Final Cut Pro, Pro Tools, or another editor. Use when someone wants to share, download, or export a finished video, or keep editing in another app. |
| `export-transcript` | Transcribes a meeting, lecture, interview, podcast, or video into plain text, Markdown, or an SRT subtitle file, with speaker names and timecodes if wanted. Works from a link, an upload, or a Descript project. Use when someone says "transcribe this" or wants a transcript or subtitles. |
| `getting-started` | Welcomes a new Descript user, checks the connection, offers three starter tasks, and gets them to a first result on their own recording. Use right after the plugin is installed, or when someone asks how to start with Descript or what it can do. |

Skills load in Cursor, Claude Code, Codex, Antigravity, and the ChatGPT app. A bare MCP connection gets the tools but not the skills.

Claude Code gets a narrower set, because Descript's Claude endpoint doesn't generate images, video, music, voices, avatars, or dubs. It leaves out `generate-an-animated-story`. `script-to-explainer-video` and `article-to-video` build the video from on-screen text, stock b-roll, and the user's own narration, and point to the Descript app for an AI voiceover. `translate-subtitles-audio` becomes `translate-video`, which does captions and subtitles only, and `create-social-ad` doesn't offer an AI voiceover.

### Tools

Under the skills, the MCP server gives your agent these tools:

- **Find things:** `search_drive` searches projects, folders, media, layout packs, and transcripts in your Drive. `list_projects`, `get_project`, `list_folders`, and `get_drive_info` browse and inspect them.
- **Import media:** `import_media` imports into a project from a URL or a direct file upload. `import_drive_media` imports into the Drive's media library instead of a project. `open_descript` opens an upload panel in hosts that support MCP Apps, for files the agent can't read. `transcribe_audio_video` makes a project from one recording and returns what `export_transcript` needs.
- **Edit:** `prompt_project_agent` sends a natural-language request to Underlord, which can trim, add captions, remove filler words, and much more. `query_project_agent` asks Underlord a question about a project without changing it. Around 30 single-task tools, such as `remove_filler_words`, `add_captions`, and `change_aspect_ratio`, each run one edit as its own job.
- **Publish and export:** `publish_project`, `export_transcript`, and `export_timeline`.
- **Track jobs:** imports, edits, and publishes run as background jobs. `wait_for_job`, `list_jobs`, and `cancel_job` manage them, and `report_upload_status` reports on direct uploads.

The full tool reference is in the [Descript MCP docs](https://www.descript.com/mcp).

### Workflow rule

The plugin also includes a `descript-workflows` rule with best practices for the tools. For example, it tells the agent to find a project before editing it, pass media URLs to `import_media` unchanged, and wait for every background job to finish. Cursor reads it from `rules/descript-workflows.mdc` and Antigravity from `AGENTS.md`. Claude Code has no rules, so the skills carry the import, composition, and waiting guidance there.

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

The workflow skills in `skills/` and `plugins/descript-claude/skills/` are generated from `scripts/build-skills.mjs`. Edit that file, then run `node scripts/build-skills.mjs`. `publish-project`, `export-transcript`, `find-highlights`, and `batch-edit-recordings` are written by hand in `skills/`, and the same command copies them to the Claude set. CI fails if the generated files are out of date, or if a Claude skill mentions a generative feature the Claude endpoint doesn't offer.

Maintainers: [RELEASE.md](RELEASE.md) covers how direct installs ship and how to refresh the ChatGPT listing from this repo without breaking its package identity.

This repository is source-available under the included license. We aren't accepting external contributions or pull requests.

## License and legal

Licensed under the [Apache License 2.0](LICENSE).

Descript's names, logos, and brand features are trademarks. See [TRADEMARKS.md](TRADEMARKS.md) for how you can and can't use them.

Use of the hosted Descript MCP server and API is subject to Descript's [Terms of Service](https://www.descript.com/terms).
