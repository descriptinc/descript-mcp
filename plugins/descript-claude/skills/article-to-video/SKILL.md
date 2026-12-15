---
name: article-to-video
description: Turns a blog post, article, or newsletter into a short video with its key points as on-screen text over stock b-roll and music, made for sound-off feeds like LinkedIn and Instagram.
---

# Turn an article into a video

Turns a written piece into a short video carried by on-screen text, or by the user's own narration. The Claude connector can't make an AI voiceover; the user can add one later in the Descript app.

## Set-up

Use this skill when the user wants to turn an article into a short video. Use the article and any context already in the chat or project to identify what the video needs to keep. It's worth understanding:

- The article itself. Read it, along with anything the user shared about their brand or audience, because the video keeps its main points and the author's voice.
- Where it will be posted, because that sets the shape and how much of the article fits the format.
- Which points matter most to them.
- Whether they want to narrate it themselves. Without narration, the key points go on screen as text overlays. With narration, the video also gets captions, because these feeds often play with the sound off. An AI voiceover is available in the Descript app, not through this Claude connector.
- Any brand, logo, or layout pack the user wants to use. Otherwise, Underlord designs its scene layouts based on a design direction to fit the content.

If the user has images, a logo, or b-roll to include, import them with `import_media`. With nothing to import, give `prompt_project_agent` a `project_name` in the hand-off, and it starts a new project.

## Workflow

1. Write the on-screen lines yourself first: a hook, the key points, and a closing line, in the author's voice. Then hand off to Agent Underlord, Descript's AI editor, with `prompt_project_agent` on the project, or with a `project_name` if there isn't one yet. In your own words, ask for a short video that puts those lines on screen in designed scene layouts over stock b-roll or the article's images, with a stock music bed under it, or that follows the user's narration if they recorded one, with captions on it and the key points as text overlays. Say there should be no generated narration. Paste your lines, the article's full text, and its link, and pass what you know from the list above. Say it should use its judgment for anything you didn't cover and finish in one run, without stopping between phases.
2. Tell the user in one line what you started and which choices you left to Underlord. They can change any of them once they see the result.
3. Wait with `wait_for_job`. If Underlord stops to ask something, answer from what you know or tell it to use its judgment, and bring the user in only when it can't go on without them. Reply with `prompt_project_agent` on the same project and `conversation_id`, and repeat the earlier context, because the conversation may not carry over.

## Finish

Send any change the user wants to Underlord with `prompt_project_agent` on the same project and `conversation_id`. Then offer to:

- Change the caption style or the text overlays.
- Add translated captions with translate-video.
- Share it with publish-project.
