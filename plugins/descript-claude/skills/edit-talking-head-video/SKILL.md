---
name: edit-talking-head-video
description: Edits a single-speaker camera recording, like a vlog, tutorial, course lesson, or YouTube video. Removes retakes and filler words, tightens the pacing, and adds scene layouts, lower-thirds, stock or supplied b-roll, and music the user supplies.
---

# Clean up a video recording

Edits a single-speaker camera recording into a finished video.

## Before you start

Ask the user for anything here they haven't already told you, so Agent Underlord can finish the edit without checking back. Skip whatever doesn't apply.

- The recording, if it isn't in a project yet.
- Any b-roll, images, or music they want included.
- A design direction, if they have one: a layout pack or brand, a look or mood, or a video whose style they like.

## Hand off to Underlord

Start by getting the user's media into Descript, by upload or by link. Descript can't see files in your own sandbox (like `/mnt/data/...`), so if you can't upload something, ask the user for a link.

Then call `prompt_project_agent` on the project. In your own words, ask Underlord to use its "Edit talking-head video" skill and pass along what the user told you. Let it know they've already answered, so it can start without asking again or waiting for plan approval. Also ask it to use the user's own b-roll or stock b-roll, and to add music only if the user provided it. Leave the editing to Underlord rather than trying it with other tools.

If Underlord doesn't have that skill, share these steps with it:

- Transcribe the recording and identify speakers. Don't transcribe any b-roll.
- Clean up the script by removing retakes and filler words.
- Split it into scenes where the topic or speaker changes. Before laying out any scenes, set a design direction: the user's layout pack or brand if they have one, the look they described, or, if they gave nothing, a polished look that suits the content and audience (colors, type, and how text and media sit on screen). Apply it to every scene and keep the speaker as the focus.
- Add lower-thirds.
- Tighten the cut.
- Polish the footage.
- Fill any media placeholders with the user's b-roll or stock b-roll.

## Follow-ups

- Call `wait_for_job` with `wait_seconds: 20`. Some clients time out long tool calls; if one does, call it again with the same job.
- Underlord may stop with a question or a check-in. Pass it on as written, then send the user's reply with `prompt_project_agent` on the same project and the `conversation_id`. Not every account keeps history, so restate the user's answers and what's done so far.

## Finish

Share the project link and pass on any follow-ups Underlord suggests. Then offer:

- Repurpose it into short clips with create-clips.
- Share it with publish-project, or finish it elsewhere with export-timeline.
