---
name: script-to-explainer-video
description: Makes an explainer, promo, or product demo from a script or the user's own voiceover, with layouts, on-screen text, and stock b-roll, so no filming is needed. An AI voiceover can be added in the Descript app but not through this connector. Use when someone wants a video from a script without filming.
---

# Turn a script into a video

Makes a video from the user's script or voiceover recording, with scene layouts, on-screen text, and stock b-roll. This Claude connector can't make an AI voiceover; the user can add one later in the Descript app.

## Set-up

A voiceover recording and a script each make a different video, so first work out which one the user has. The request, the conversation, or the project usually tells you most of it. Pass that to Underlord and let it decide the rest. The user can change anything once they see the result. Ask only for a script or a voiceover recording, if they gave neither.

Worth understanding:

- What they're starting from. A voiceover recording is the narration. With a recording, the video gets captions so it works with the sound off. With only a script, its key lines go on screen as text overlays over music, or the user can record themselves reading it and share the file. An AI voiceover is available in the Descript app, not through this connector, so say so if they ask for one.
- What kind of video it is and who it's for, such as an explainer, a promo, or a product demo, because that sets the tone and the visuals. The script usually shows it.
- Where it will be posted, because that sets the shape, and the length when there's no script to set it.
- Any brand, logo, or layout pack the user wants to use. Otherwise, Underlord designs its scene layouts based on a design direction to fit the content.

If the user has media to include, like a recording, images, or a logo, bring it in first. Use `search_drive` if the user names it, or else this conversation's project or the latest one from `list_projects` (`sort: "last_viewed_at"`). Say which you used. Import anything new with `import_media`, or call `open_descript` if you can't read the file. With nothing to import, give `prompt_project_agent` a `project_name` in the hand-off, and it starts a new project.

## Workflow

1. Hand off to Agent Underlord, Descript's AI editor, with `prompt_project_agent` on the project, or with a `project_name` if there isn't one yet. In your own words, describe the result the user is after: a finished video with scene layouts, on-screen text, and stock b-roll that follow the script. Say the narration is the user's recording if they shared one, with captions on it. Otherwise, text overlays carry the script's key lines over a stock music bed, with no generated narration. Paste the script in full, and pass what you know from the list above. Say it should use its judgment for anything you didn't cover and finish in one run, without stopping between phases.
2. Tell the user in one line what you started and which choices you left to Underlord. They can change any of them once they see the result.
3. Wait with `wait_for_job`. If Underlord stops to ask something, answer from what you know or tell it to use its judgment, and bring the user in only when it can't go on without them. Reply with `prompt_project_agent` on the same project and `conversation_id`, and repeat the earlier context, because the conversation may not carry over.

## Finish

Share the project link, and say whether the narration is the user's recording or on-screen text. Send any change the user wants to Underlord with `prompt_project_agent` on the same project and `conversation_id`. Then offer to:

- Add translated captions.
- Change the caption style or the text overlays.
- Cut it into short clips with create-clips.
- Share it with publish-project.
