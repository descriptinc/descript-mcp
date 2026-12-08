---
name: translate-and-dub
description: Translates a video into other languages, with a separate copy for each one. Delivers burned-in captions, an SRT subtitle file, or AI-dubbed audio with a voice picked for each speaker.
---

# Translate and dub a video

Translates a video into other languages as captions, subtitles, or dubbed audio, one composition per language.

## Before you start

Ask the user for anything here they haven't already told you, so Agent Underlord can finish the edit without checking back. Skip whatever doesn't apply.

- The video, if it isn't in a project yet.
- The target languages.
- Dubbed audio or captions only. Captions are the default.
- Captions burned into the video or delivered as an SRT file.

## Hand off to Underlord

Start by getting the user's media into Descript, by upload or by link. Descript can't see files in your own sandbox (like `/mnt/data/...`), so if you can't upload something, ask the user for a link.

Then call `prompt_project_agent` on the project. In your own words, ask Underlord to use its "Translate and dub" skill and pass along what the user told you. Let it know they've already answered, so it can start without asking again or waiting for plan approval. Leave the editing to Underlord rather than trying it with other tools.

If Underlord doesn't have that skill, share these steps with it:

- Transcribe the video and wait until the transcript is ready before translating.
- For each language: create its own composition, translate the speech and captions, add burned-in captions after translating if the user wants them, and give the composition a clear title naming the language.
- If the video already has captions, translate them; don't remove them.
- If the user wants dubbing: pick native-sounding voices for each speaker, prioritizing the target language and matching each speaker's gender and tone, and use neutral, professional voices for unassigned speakers. Report which voices were picked.
- If a language can't be dubbed, say so and keep that version captions-only.

## Follow-ups

- Call `wait_for_job` with `wait_seconds: 20`. Some clients time out long tool calls; if one does, call it again with the same job.
- Underlord may stop with a question or a check-in. Pass it on as written, then send the user's reply with `prompt_project_agent` on the same project and the `conversation_id`. Not every account keeps history, so restate the user's answers and what's done so far.

## Finish

Share the project link and pass on any follow-ups Underlord suggests. Then offer:

- Subtitle files: run export-transcript with `format: "srt"` on each language's composition.
- Publishing: run publish-project once per language composition.
