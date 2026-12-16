<p align="center">
  <a href="https://www.descript.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/descript-logo-dark.svg">
      <img src="assets/descript-logo.svg" alt="Descript" width="220">
    </picture>
  </a>
</p>

<h1 align="center">Descript MCP</h1>

<p align="center"><b>Transcribe, edit, clean up, and clip videos and podcasts</b></p>

<p align="center">
  <a href="#connect-descript-to-claude-chatgpt-or-any-ai-assistant">Connect</a> ·
  <a href="#what-you-can-do-with-descript-mcp">Use cases</a> ·
  <a href="#skills">Skills</a> ·
  <a href="#descript-mcp-tools">Tools</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="https://help.descript.com/developers/mcp/overview">Developer docs</a>
</p>

Descript MCP is the official [Model Context Protocol](https://modelcontextprotocol.io) server for [Descript](https://www.descript.com), the video and podcast editor used by more than 6 million creators and teams. Connect it to Claude, ChatGPT, Cursor, Codex, or any other MCP client, and you direct the edit from your AI assistant.

Descript is a video and podcast editor you direct from Claude, ChatGPT, or any AI assistant. Start from a file, a link, or your Descript drive, and describe what you want: clean up a podcast episode, cut an interview down to its best moments, or turn a webinar into short social clips for TikTok, Instagram, or YouTube. Underlord, Descript’s AI editor, makes each edit in a Descript project you can open and finish by hand.

- **Server URL:** `https://api.descript.com/v2/mcp` (Claude clients use `https://api.descript.com/v2/mcp/claude`)
- **Sign-in:** OAuth with your Descript account. No API token.
- **Hosting:** Descript hosts the server. Nothing runs on your machine.
- **Docs:** [descript.com/mcp](https://www.descript.com/mcp) and the [developer docs](https://help.descript.com/developers/mcp/overview)

## Key features

- Edit video by transcript. Ask to cut a section by what was said, trim an intro, or remove a retake.
- Clean up audio. Remove filler words and long pauses, and reduce background noise with Studio Sound.
- Make social clips. Find the strongest moments in a long recording and cut vertical clips with captions and speaker cropping.
- Caption and translate. Add captions to any video and translate subtitles into more than 60 languages.
- Polish the cut. Add titles, lower thirds, animated text, and b-roll. Blur or replace the background, and fix eye contact so the speaker looks directly into the camera.
- Add background music and sound effects. Put music in the intro, lower it when speaking starts, or add stock sound effects.
- Search and summarize. Find recordings in your Descript drive, summarize what was said, and draft show notes from the transcript.
- Publish and export. Create a shareable video link, export SRT subtitles, or send an editable timeline to Premiere Pro, DaVinci Resolve, or Final Cut Pro.

## Try asking

- “Remove the ums and long pauses, then cut this to 3 minutes.”
- “Find the three best moments in this interview and make vertical clips with captions.”
- “Make a 30-second promo from my footage, with music and b-roll.”
- “Add Spanish subtitles and export the SRT file.”

## Connect Descript to Claude, ChatGPT, or any AI assistant

| Assistant         | How to connect                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Claude**        | Add Descript from the [Claude connector directory](https://claude.com/connectors/descript). [Guide](https://help.descript.com/api-and-mcp/mcp-claude)<br>The directory connector doesn't include Descript's generative tools (AI voice, image, and video). To use those in Claude, add Descript as a [custom connector](https://help.descript.com/api-and-mcp/mcp-custom) with the URL `https://api.descript.com/v2/mcp`. |
| **ChatGPT**       | Add Descript from the [ChatGPT app directory](https://chatgpt.com/apps/descript/asdk_app_69f0dc45f6048191876c14c1016fe778). [Guide](https://help.descript.com/api-and-mcp/mcp-chatgpt)                                                                                                                                                                                                                                    |
| **Claude Code**   | `/plugin marketplace add descriptinc/descript-mcp` then `/plugin install descript@descript`                                                                                                                                                                                                                                                                                                                               |
| **Codex**         | `codex plugin marketplace add descriptinc/descript-mcp --ref main` then `codex plugin add descript@descript`                                                                                                                                                                                                                                                                                                              |
| **Cursor**        | Add this plugin from the Cursor plugin marketplace, or point Cursor at this repository                                                                                                                                                                                                                                                                                                                                    |
| **Antigravity**   | Open this repo as a workspace, and add the server to your MCP config                                                                                                                                                                                                                                                                                                                                                      |
| **Anything else** | Add a remote MCP server with the URL `https://api.descript.com/v2/mcp`. [Guide](https://help.descript.com/api-and-mcp/mcp-custom)                                                                                                                                                                                                                                                                                         |

In Claude Code, Codex, and Cursor, Descript installs as a plugin: the MCP server plus guidance the agent loads on its own. That guidance is the [skills](#skills) for jobs like editing, clipping, and publishing, and a Cursor rule in [`rules/`](rules). [`AGENTS.md`](AGENTS.md) has the same guidance for agents that read it.

### Connect Descript to Claude Code

This repo is a Claude Code plugin marketplace. Installing it adds the MCP server on Descript's Claude endpoint and the Claude skill set, which lives in [`plugins/descript-claude/`](plugins/descript-claude):

```
/plugin marketplace add descriptinc/descript-mcp
/plugin install descript@descript
```

To add only the server, without the skills:

```
claude mcp add --transport http descript https://api.descript.com/v2/mcp/claude
```

### Connect Descript to Codex

This repo is a Codex plugin marketplace whose single plugin, `descript`, is the repo root. Installing it adds the MCP server and the skills:

```
codex plugin marketplace add descriptinc/descript-mcp --ref main
codex plugin add descript@descript
```

To update a GitHub-sourced install:

```
codex plugin marketplace upgrade descript
```

From a local checkout, pass its absolute path to `codex plugin marketplace add` instead. `git pull` in the checkout does not refresh the installed copy; reinstall the plugin after updating.

### Connect Descript to Cursor

This repo is a Cursor plugin. Installing it adds the MCP server, the `descript-workflows` rule, and the skills. Add it from the Cursor plugin marketplace, or point Cursor at this repository.

To add only the server, open **Settings → Descript MCP** in the Descript app and use the **Cursor** button, or use this deep link:

```
cursor://anysphere.cursor-deeplink/mcp/install?name=Descript&config=eyJ1cmwiOiJodHRwczovL2FwaS5kZXNjcmlwdC5jb20vdjIvbWNwIn0=
```

### Connect Descript to Antigravity

Google's [Antigravity](https://antigravity.google) reads `AGENTS.md` and the skills from this repo when you open it as a workspace. The MCP server is added in Antigravity's user-level config, because project-local `mcpServers` are discovered but ignored:

1. In the Agent panel, open the `...` menu → **MCP Servers** → **Manage MCP Servers** → **View raw config**.
2. Add the server under `mcpServers`. Antigravity uses the `serverUrl` key for remote servers, not `url`:

   ```json
   {
     "mcpServers": {
       "descript": {
         "serverUrl": "https://api.descript.com/v2/mcp"
       }
     }
   }
   ```

3. Save, then reconnect and sign in.

### Connect Descript to any other MCP client

Any client that supports remote MCP servers with OAuth works. Add a remote (HTTP) server with this URL:

```
https://api.descript.com/v2/mcp
```

If your client is configured with an `mcpServers` JSON file, use the same URL:

```json
{
  "mcpServers": {
    "descript": {
      "url": "https://api.descript.com/v2/mcp"
    }
  }
}
```

Full steps: [Connect Descript to any AI assistant](https://help.descript.com/api-and-mcp/mcp-custom).

## What you can do with Descript MCP

Common jobs, each with an example request and what Descript does.

| Use case                                   | Example request                                                                                                                                                                                                                                               |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Clean up a podcast or interview**        | "Take out the ums and the retakes, tighten the pauses, and fix the audio."<br>Removes filler words, false starts, retakes, and long pauses, and cleans up the audio with Studio Sound.                                                                        |
| **Turn a long video into short clips**     | "Pull the five best moments from this webinar and make each one a Reel."<br>Finds the strongest moments, cuts each into its own clip, reframes it to vertical, and adds captions.                                                                             |
| **Cut a recording down to its highlights** | "Find the best three minutes of this interview. Keep the part about pricing."<br>Reads the transcript to find the moments worth keeping, cuts the rest, and builds the shorter version as a new composition so the original stays intact.                     |
| **Transcribe audio or video**              | "Transcribe these two calls and label who's speaking."<br>Transcribes a file or a link with speaker labels, and returns the text in chat or as txt, markdown, html, rtf, or srt.                                                                              |
| **Add captions and subtitles**             | "Add captions, then add Portuguese subtitles. Keep the original audio."<br>Adds captions and translates subtitles into another language.                                                                                                                      |
| **Fix how a video looks**                  | "Replace my background, fix my eye line, and brighten the shot."<br>Replaces the background with Green Screen, corrects your gaze with Eye Contact, and adjusts color and lighting.                                                                           |
| **Make a video look on brand**             | "Put this in our brand layout, add a title card and lower thirds for each speaker, and cover the slow part with B-roll."<br>Applies your layouts, fonts, and colors from Brand Studio, and adds titles, lower thirds, text overlays, and stock B-roll.        |
| **Create a video from a script**           | "Turn this script into a 45-second vertical video with a voiceover, footage, and captions."<br>Generates a voiceover with an AI speaker, generates images or video where you have no footage, pulls in stock media, and assembles it with captions and music. |
| **Search everything you've recorded**      | "Which calls mentioned the refund policy?" or "Find the episode where we talked about burnout."<br>Searches your whole Descript drive by name or by what was said, and links straight to each result.                                                         |
| **Publish and hand off**                   | "Publish it and send me the link, then export a timeline for Premiere Pro."<br>Publishes a shareable link and a video file, or exports a timeline for Premiere Pro, DaVinci Resolve, or Final Cut Pro.                                                        |

## Skills

Skills tell your AI assistant how to do common jobs with Descript, and when to hand the edit to Underlord. They are for MCP clients only: they don't change the Descript app or Underlord's own skills.

| Skill                        | What it does                                                                                                                                                                                                                                                                                                                               |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `getting-started`            | Welcomes a new Descript user, checks the connection, offers three starting prompts, and gets them to a first result on their own recording. Use right after the plugin is installed, or when someone asks how to start with Descript or what it can do.                                                                                    |
| `edit-talking-head-video`    | Turns a raw talking-head recording, like a vlog, tutorial, or course lesson, into a finished video. Removes retakes and filler words, tightens the pacing, and adds layouts, lower-thirds, and b-roll from the user or stock footage. Use when someone says "edit my vlog" or "clean up this video of me talking."                         |
| `edit-podcast-recording`     | Turns a raw podcast or interview into a finished episode. Removes filler words, retakes, and pre-show chatter, and adds the user's intro, outro, or music. Video shows also get speaker cuts and lower-thirds. Use when someone says "edit my podcast" or has a raw conversation to clean up.                                              |
| `create-clips`               | Clips the best moments of a long podcast, interview, or livestream into captioned TikToks, Reels, and YouTube Shorts, or audiograms for audio-only podcasts. Use when someone says "clip this episode" or "make Shorts from this."                                                                                                         |
| `create-social-ad`           | Makes a 15 to 60 second ad or promo for Reels, TikTok, Shorts, or LinkedIn from the user's own footage, product shots, or testimonials. Writes the hook and on-screen text, then cuts the ad. Use when someone has footage and wants an ad, promo, or UGC-style video.                                                                     |
| `find-highlights`            | Finds the best standalone moments in a podcast, interview, webinar, or talk and lists each with timestamps and why it works, without cutting anything. Use when someone wants highlights, key moments, the best quotes, or ideas for a teaser.                                                                                             |
| `translate-subtitles-audio`  | Translates a video into other languages as captions, an SRT file, or AI-dubbed audio with a voice for each speaker. Each language gets its own version. Use when someone says "dub this in Spanish," "add French subtitles," or "make a Spanish version."                                                                                  |
| `script-to-explainer-video`  | Makes a narrated explainer, promo, or product demo from a script, a topic, or a voiceover recording, with no footage needed. Uses an AI voice or the user's narration, with layouts, b-roll, and an optional AI avatar. Use when someone wants a video from a script or idea, or a faceless or avatar video.                               |
| `article-to-video`           | Turns a blog post, article, newsletter, or press release into a short narrated video. Writes a new script from the piece, voices it with AI, and adds scene layouts, b-roll, and captions. Use when someone wants a video from a blog post or article, or wants to share written content as a video on YouTube, LinkedIn, or social media. |
| `generate-an-animated-story` | Makes an animated video from a story idea, like a movie-style trailer or an illustrated kids' story, without any footage. Underlord generates the characters, scenes, and an optional voiceover, and checks the look with the user first. Use when someone wants an animated story, a cartoon, or an AI trailer.                           |
| `batch-edit-recordings`      | Runs one edit across many recordings, like cleaning up every episode in a folder or making vertical versions of a series. Tests it on the first recording, then runs the rest and reports links. Use when someone has a folder, series, or backlog to process the same way.                                                                |
| `publish-project`            | Publishes a finished Descript project as a share link and a downloadable file, or exports the timeline to Premiere Pro, DaVinci Resolve, Final Cut Pro, Pro Tools, or another editor. Use when someone wants to share, download, or export a finished video, or keep editing in another app.                                               |
| `export-transcript`          | Transcribes a meeting, lecture, interview, podcast, or video into plain text, Markdown, or an SRT subtitle file, with speaker names and timecodes if wanted. Works from a link, an upload, or a Descript project. Use when someone says "transcribe this" or wants a transcript or subtitles.                                              |

The skills above are in [`skills/`](skills), and Codex, Cursor, Antigravity, and the ChatGPT app use them. Claude Code gets a narrower set in [`plugins/descript-claude/skills/`](plugins/descript-claude/skills), because Descript's Claude endpoint doesn't generate voices, avatars, images, video, music, or dubs. It leaves out `generate-an-animated-story`, builds explainers and article videos from on-screen text, stock b-roll, and the user's own narration, and its `translate-subtitles-audio` does captions and subtitles only.

## Descript MCP tools

Your assistant picks the right tool for each request. This is the set it picks from. Editing runs through Underlord, Descript's AI co-editor. Tools that start work return a `job_id`, and `wait_for_job` reports progress and the result.

| Job                    | Tools                                                                                                                                                           |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Edit and create**    | `prompt_project_agent` (any edit, in plain language), `create_social_clips`                                                                                     |
| **Transcribe**         | `transcribe_audio_video`, `export_transcript` (txt, markdown, html, rtf, srt)                                                                                   |
| **Bring media in**     | `import_media` (URL or upload), `import_drive_media` (into the drive's media library)                                                                           |
| **Publish and export** | `publish_project` (share link plus a video or audio file), `export_timeline` (Premiere Pro, DaVinci Resolve, Final Cut Pro, Pro Tools, Logic, Audition, Reaper) |
| **Find things**        | `search_drive`, `list_projects`, `get_project`, `list_folders`, `get_drive_info`                                                                                |
| **Track work**         | `wait_for_job`, `list_jobs`, `cancel_job`, `report_upload_status`                                                                                               |
| **Send feedback**      | `send_feedback`                                                                                                                                                 |

The full reference is in the [developer docs](https://help.descript.com/developers/mcp/overview). The list varies a little by client. Clients that render MCP Apps, such as ChatGPT, can also show a Descript panel for uploading files (`open_descript`). For the exact list in your client, ask the server: its `tools/list` response is the source of truth.

## FAQ

### When should I use Descript MCP?

Use Descript MCP when the task involves a recording of people talking: a podcast, interview, webinar, meeting, talk to camera, or screen recording. It also fits when the visuals don't exist yet. Descript can generate images and video, add stock B-roll, titles, and layouts, and build a video from a script.

Typical requests: transcribe a recording, remove filler words and silences, cut a video down, make social clips, add captions or subtitles, clean up audio, add B-roll or music, find a recording by what was said, publish a link, or export a timeline.

- **Descript edits by transcript.** Descript ties every word to its place in the audio and video, so "cut the part about pricing" is an exact edit.
- **One connection covers the whole job.** Import, transcribe, edit, caption, clip, publish, and export all run through the same server.
- **Nothing to install or host.** Descript runs the server and does the processing. You need no local setup and no API key.
- **Descript keeps the context of an edit.** Descript keeps the conversation for each project, so "make it shorter" works without repeating the brief.
- **There's a full editor behind every edit.** Every edit lands in a Descript project. Open it in the Descript editor to keep working by hand, with the script, timeline, and scene tools.
- **Descript can make what you don't have.** Descript can generate voiceover, images, and video, and has a premium, royalty-free stock library.
- **Descript hands off cleanly.** You get a shareable file or web link, a transcript or subtitle export, or a timeline for Premiere Pro, DaVinci Resolve, or Final Cut Pro.
- **Descript works in the assistant you already use.** The same server runs in Claude, ChatGPT, Claude Code, Codex, Cursor, and any other MCP client.

### Is this the official Descript MCP server?

Yes. Descript publishes and hosts it. The official sources are the endpoints `https://api.descript.com/v2/mcp` and `https://api.descript.com/v2/mcp/claude`, this repository, and the listings under [Connect Descript to Claude, ChatGPT, or any AI assistant](#connect-descript-to-claude-chatgpt-or-any-ai-assistant). Any other listing, connector, or fork is not affiliated with or endorsed by Descript.

### Do I need an API key to use Descript MCP?

No. Descript MCP uses OAuth: you sign in to Descript in a browser and choose a drive. Descript also has a separate [REST API](https://www.descript.com/api), and that one does use an API token. See the [developer docs](https://help.descript.com/developers/mcp/overview).

### What is the difference between Descript MCP and the Descript API?

Descript MCP is for AI assistants: connect it once, then ask for edits in a chat. The [Descript API](https://www.descript.com/api) is for code you write yourself, like scripts and backend integrations. Both work on the same projects in your drive, and both are covered in the [developer docs](https://help.descript.com/developers/mcp/overview).

### Do I need to install or run anything to use Descript MCP?

No. Descript MCP is a remote server that Descript hosts. This repository holds the plugin manifests, skills, and rule. There is no server code here.

### Which AI assistants work with Descript MCP?

Claude, ChatGPT, Claude Code, Codex, Cursor, Antigravity, and any other MCP client that supports remote servers with OAuth.

### What does Descript MCP cost?

Descript MCP is included with every Descript plan. Edits use your plan's AI credits, and you can buy more if you run out. See [Descript pricing](https://www.descript.com/pricing).

### Where do edits made through Descript MCP go?

Into projects in your Descript drive. Every edit comes back with a project link you can open in Descript.

### How do I switch drives or disconnect Descript?

To switch drives, log out of Descript on the web and reconnect. To disconnect, remove the connector or plugin in your assistant.

### How do I report a problem with Descript MCP?

Ask your assistant to send feedback to Descript; it uses the `send_feedback` tool. Or contact [Descript support](https://help.descript.com). For security issues, follow [SECURITY.md](SECURITY.md).

## For maintainers

```
npm install
npm run check   # lint, format check, tests, and plugin validation
npm run fmt     # apply formatting
```

There are two skill sets, `skills/` and `plugins/descript-claude/skills/`, and most of them are generated or copied by `scripts/build-skills.mjs`. [CLAUDE.md](CLAUDE.md#editing-skills) says where each skill is edited.

CI runs the same checks on every pull request. [RELEASE.md](RELEASE.md) covers how the ChatGPT listing is refreshed from this repo, how direct installs ship, and how the MCP Registry listing is published.

This repository is source-available under the included license. We aren't accepting outside code contributions or pull requests right now.

## License and legal

Licensed under the [Apache License 2.0](LICENSE). Descript's names, logos, and brand features are trademarks; see [TRADEMARKS.md](TRADEMARKS.md). Use of the hosted Descript MCP server and API is subject to Descript's [Terms of Service](https://www.descript.com/terms).
