---
name: edit-podcast-recording
description: Edits a raw podcast or interview into a finished episode. Cuts retakes, filler words like "um," and the chatter before the show starts, switches to whoever is speaking, and adds lower-thirds plus any intro, outro, or music files provided. Works with audio-only shows and multicam or multitrack recordings.
---

# Rough cut of a podcast

Edits a podcast or interview recording, audio or video, into a finished episode.

## Before you start

Ask the user for anything here they haven't already told you, so Agent Underlord can finish the edit without checking back. Skip whatever doesn't apply.

- The recordings, if they aren't in a project yet. With separate camera or mic files, whether to stitch them into one synced sequence.
- Any intro, outro, or music files to add.
- A design direction, if they have one: a layout pack or brand, a look or mood, or a video whose style they like.

## Hand off to Underlord

Start by getting the user's media into Descript, by upload or by link. Descript can't see files in your own sandbox (like `/mnt/data/...`), so if you can't upload something, ask the user for a link.

Then call `prompt_project_agent` on the project. In your own words, ask Underlord to use its "Edit podcast recording" skill and pass along what the user told you. Let it know they've already answered, so it can start without asking again or waiting for plan approval. Leave the editing to Underlord rather than trying it with other tools.

If Underlord doesn't have that skill, share these steps with it:

- Transcribe the recordings and identify speakers.
- Clean up the script by removing retakes and filler words, and trim any pre-show setup.
- Split it into scenes where the topic or speaker changes. Before laying out any scenes, set a design direction: the user's layout pack or brand if they have one, the look they described, or, if they gave nothing, a polished look that suits the content and audience (colors, type, and how text and media sit on screen). Apply it to every scene and keep the speaker as the focus.
- Add lower-thirds to introduce speakers.
- Polish the footage.
- Add the intro, outro, or music if the user provided them.

## Follow-ups

- Call `wait_for_job` with `wait_seconds: 20`. Some clients time out long tool calls; if one does, call it again with the same job.
- Underlord may stop with a question or a check-in. Pass it on as written, then send the user's reply with `prompt_project_agent` on the same project and the `conversation_id`. Not every account keeps history, so restate the user's answers and what's done so far.

## Finish

Share the project link and pass on any follow-ups Underlord suggests. Then offer:

- Repurpose it into short clips or audiograms with create-clips.
- Share it with publish-project, export a transcript with export-transcript, or finish it elsewhere with export-timeline.
