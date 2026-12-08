---
name: find-and-summarize
description: Searches Descript recordings for what was said, whether that's a topic, a quote, or the moment someone mentioned something. Answers questions about a recording, summarizes episodes and meetings, pulls quotes with timestamps, and drafts show notes or chapters. It only reads and never changes a project.
---

# Find and summarize

Answers questions about what's in the user's Descript projects: where something was said, what a recording covers, and the quotes, notes, or chapters drawn from it. This skill only reads. It never changes a project.

Not for changing a project (use edit-talking-head-video, edit-podcast-recording, or create-clips), or for handing over the full transcript as a file (use export-transcript).

## Instructions

- Find it with `search_drive`. Use `match: ["content"]` for something said in a recording. If several projects match, show the top few and ask which one, unless the question covers them all.
- Read it with `export_transcript` in `markdown`, with speaker labels and `timecodes: { on_paragraphs: true }`. For a question across many projects, read only the top results and say which ones you covered.
- If the recording isn't in Descript yet, `transcribe_audio_video` can bring it in. It creates a project and uses the user's transcription minutes, so say so first.
- Answer from the transcript. Give every quote its timecode and speaker. If the transcript doesn't hold the answer, say so instead of filling the gap.
- For what's on screen rather than what was said, use `match: ["visual"]` on Enterprise drives. Otherwise ask Agent Underlord with `prompt_project_agent`, starting with "Answer only. Don't change anything in this project."
- Don't import, publish, or edit unless the user asks for a change.

## Finish

Share each project's link. Then offer to cut what you found into clips (create-clips) or hand over the full transcript (export-transcript).
