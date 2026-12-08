---
name: generate-video-with-voiceover
description: Builds a narrated video from a script, a topic, or a voiceover recording, with no footage needed. Suits explainers, promos, product videos, short documentaries, and intros. Narrates with an AI voice or the recording and adds scene layouts, b-roll, brand colors and logo, and an optional AI avatar presenter.
---

# Generate a video with an avatar or voiceover

Builds a narrated video from a voiceover recording, a script, or a topic, with an optional avatar presenter.

## Before you start

Ask the user for anything here they haven't already told you, so Agent Underlord can finish the edit without checking back. Skip whatever doesn't apply.

- The kind of video (explainer, promo, product profile, intro), which sets its structure and length.
- The narration source: their recording, their script, or just a topic.
- Whether an avatar should present it.
- A design direction, if they have one: a layout pack or brand, a look or mood, or a video whose style they like.
- Whether to use their brand colors and logo.

## Hand off to Underlord

Start by getting the user's media into Descript, by upload or by link. Descript can't see files in your own sandbox (like `/mnt/data/...`), so if you can't upload something, ask the user for a link.

Then call `prompt_project_agent` on the project. In your own words, ask Underlord to use its "Generate video with voiceover" skill and pass along what the user told you. Let it know they've already answered, so it can start without asking again or waiting for plan approval. Leave the editing to Underlord rather than trying it with other tools.

If Underlord doesn't have that skill, share these steps with it:

- If the user uploaded a recording with speech, transcribe it and use it as the narration. Don't transcribe any b-roll.
- If the user pasted a script, use it word for word; don't rewrite it.
- If the user gave only a topic, write a script for the chosen kind of video at the target length.
- If using AI narration, assign a voice and generate the speech.
- Add an avatar if the user asked for one.
- Split it into scenes that follow the script. Before laying out any scenes, set a design direction: the user's layout pack or brand if they have one, the look they described, or, if they gave nothing, a polished look that suits the content and audience (colors, type, and how text and media sit on screen). Apply it to every scene.
- Fill any media placeholders with b-roll.
- Apply the brand if the user asked.

## Follow-ups

- Call `wait_for_job` with `wait_seconds: 20`. Some clients time out long tool calls; if one does, call it again with the same job.
- Underlord may stop with a question or a check-in. Pass it on as written, then send the user's reply with `prompt_project_agent` on the same project and the `conversation_id`. Not every account keeps history, so restate the user's answers and what's done so far.

## Finish

Share the project link and pass on any follow-ups Underlord suggests. Then offer:

- Translate it with translate-and-dub.
- Cut social clips with create-clips.
- Share it with publish-project.
