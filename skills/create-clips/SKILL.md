---
name: create-clips
description: Repurposes a long podcast, interview, webinar, or livestream into a batch of short clips for TikTok, Instagram Reels, and YouTube Shorts. Finds the most interesting moments, adds captions, and auto-reframes each one to vertical 9:16, square, or widescreen. Audio-only podcasts get audiograms instead. Use when someone wants to clip an episode, make shorts from a video, or pull highlights for Reels.
---

# Create social clips

Cuts a long recording into short social clips or audiograms, one composition per clip.

## Before you start

Ask the user for anything here they haven't already told you, so Agent Underlord can finish the edit without checking back. Skip whatever doesn't apply.

- The source recording, if it isn't in a project yet.
- For an audio-only source, whether they want audiograms.
- Where the clips will be posted, which sets the aspect ratio.
- How many clips, how long, and any moments that must be in them.
- Whether to use their brand colors and logo.

## Hand off to Underlord

Start by getting the user's media into Descript, by upload or by link. Descript can't see files in your own sandbox (like `/mnt/data/...`), so if you can't upload something, ask the user for a link.

Then call `prompt_project_agent` on the project. In your own words, ask Underlord to use its "Create clips" skill and pass along what the user told you. Let it know they've already answered, so it can start without asking again or waiting for plan approval. Leave the editing to Underlord rather than trying it with other tools.

If Underlord doesn't have that skill, share these steps with it:

- Find the most interesting moments.
- Follow the target platform's conventions.
- Create each clip as its own composition in the chosen aspect ratio.
- For each clip: add captions, tighten the cut and remove retakes and false starts, and apply the brand if asked.
- For audiograms: style audio-first with a waveform and captions, no camera, and use stock images or the show's artwork for 2 to 3 key moments per clip.

## Follow-ups

- Call `wait_for_job` with `wait_seconds: 20`. Some clients time out long tool calls; if one does, call it again with the same job.
- Underlord may stop with a question or a check-in. Pass it on as written, then send the user's reply with `prompt_project_agent` on the same project and the `conversation_id`. Not every account keeps history, so restate the user's answers and what's done so far.

## Finish

Share the project link and pass on any follow-ups Underlord suggests. Then offer:

- Publishing: each clip is its own composition, so run publish-project once per clip with that clip's `composition_id`.
- More clips, or versions for other platforms and aspect ratios.
