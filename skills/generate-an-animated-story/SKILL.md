---
name: generate-an-animated-story
description: Makes an animated video from a story idea, such as a movie-style trailer or an illustrated children's story. Designs the characters and locations, generates a clip for each scene in a realistic, cinematic, or illustrated style, and can add voiceover, music, and captions.
---

# Generate an animated story

Generates a multi-scene animated story from a premise, with approval checkpoints along the way.

## Before you start

Ask the user for anything here they haven't already told you, so Agent Underlord can finish the edit without checking back. Skip whatever doesn't apply.

- The story, its vibe, and the length.
- Voiceover or no narration.
- The visual style: realistic, cinematic, an illustration style, or their own description.

## Hand off to Underlord

Start by getting the user's media into Descript, by upload or by link. Descript can't see files in your own sandbox (like `/mnt/data/...`), so if you can't upload something, ask the user for a link.

Then call `prompt_project_agent` on the project. In your own words, ask Underlord to use its "Generate an animated story" skill and pass along what the user told you. Let it know they've already answered, so it can start without asking again or waiting for plan approval. Leave the editing to Underlord rather than trying it with other tools.

If Underlord doesn't have that skill, share these steps with it:

- Build from anything the user already added to the project (a script or storyboard, photos, a logo, audio) rather than starting from scratch.
- Generate one image of the setting in the chosen style and show it, refining the style until the user is happy before building anything else.
- Suggest a cast of characters and the locations the story needs, and ask whether the user has their own in mind.
- Plan the story as scenes: with voiceover, write the narration and break it into scenes; without, plan a visual beat sheet. Plan enough scenes to fill the requested length, given how long each generated clip can be, and say how many clips that is.
- Generate a character card for every character (no text, only the character), show them all, and wait for approval.
- Build the first frame of each scene from the character cards and location images, show them, and wait for approval.
- Once the frames are approved, generate the video for each scene in the requested aspect ratio, or the project's.
- With voiceover, generate it in a fitting voice and lay it over the scenes.
- Time each scene to its generated clip. If narration runs longer than a clip, split the scene or generate another clip. Never loop or repeat a clip, and never leave a scene without video.
- Ask whether to add music or captions.

## Follow-ups

- Call `wait_for_job` with `wait_seconds: 20`. Some clients time out long tool calls; if one does, call it again with the same job.
- Underlord may stop with a question or a check-in. Pass it on as written, then send the user's reply with `prompt_project_agent` on the same project and the `conversation_id`. Not every account keeps history, so restate the user's answers and what's done so far.

## Finish

Share the project link and pass on any follow-ups Underlord suggests. Then offer:

- Share it with publish-project.
