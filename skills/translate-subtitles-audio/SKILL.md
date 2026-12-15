---
name: translate-subtitles-audio
description: Translates a video into other languages as captions, an SRT file, or AI-dubbed audio with a voice for each speaker. Each language gets its own version. Use when someone says "dub this in Spanish," "add French subtitles," or "make a Spanish version."
---

# Translate and dub a video

Translates a video into other languages as captions, subtitles, or dubbed audio. Each language gets its own composition.

## Set-up

A translation request often leaves out who will watch and how, so a few things are worth understanding before you start. The request, the conversation, or the project usually tells you most of it. Pass that to Underlord and let it decide the rest. The user can change anything once they see the result. Ask the user only, in one question, for the target languages, when they named none, and the video, when none was shared and you can't find one in Descript.

Worth understanding:

- Which languages, and for which audience. A regional variant, such as Latin American Spanish or Canadian French, changes the wording, so pass the language exactly as the user said it.
- Captions or a dub, because a loose request like "a Spanish version" could mean either. Words like dub, voice, or audio point to a dub. If it's unclear and the job can't wait, captions are the smaller change, and a dub can follow.
- Captions burned into the video or a subtitle file (SRT), because a burned-in caption can't be turned off, and a file can be uploaded next to the video. export-transcript makes the file afterward.
- Whether the video already has captions, which the project shows. Those are translated in place.

Find the recording. Use `search_drive` if the user names it, or else this conversation's project or the latest one from `list_projects` (`sort: "last_viewed_at"`). Say which you used. Import anything new with `import_media`, or call `open_descript` if you can't read the file.

## Workflow

1. Hand off to Agent Underlord, Descript's AI editor, with `prompt_project_agent` on the project. In your own words, ask it to use its "Translate and dub" skill if it has one, and describe the result the user is after: a separate composition for each language, named after the language, with the script and captions translated and the original left as it was. Pass what you know from the list above. Say it should use its judgment for anything you didn't cover and finish in one run, without stopping between phases.
2. Tell the user in one line what you started and which choices you left to Underlord. They can change any of them once they see the result.
3. Wait with `wait_for_job`. If Underlord stops to ask something, answer from what you know or tell it to use its judgment, and bring the user in only when it can't go on without them. Reply with `prompt_project_agent` on the same project and `conversation_id`, and repeat the earlier context, because the conversation may not carry over.

## Finish

Share the project link and name each language's composition. Send any change the user wants to Underlord with `prompt_project_agent` on the same project and `conversation_id`. Then offer to:

- Make subtitle files: run export-transcript with `format: "srt"` on each language's composition.
- Publish: run publish-project once for each language's composition.
- Dub it with a matching voice for each speaker, if this version was captions only.
