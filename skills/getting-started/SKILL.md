---
name: getting-started
description: Welcomes a new Descript user, checks the connection, offers three starter tasks, and gets them to a first result on their own recording. Use right after the plugin is installed, or when someone asks how to start with Descript or what it can do.
---

# Get started with Descript

Runs when someone sets up the Descript plugin or asks what it can do. A first session works when the user sees a real result on their own recording, so aim for that rather than a feature tour.

If the user has already asked for something specific, like "cut this into clips," go straight to the skill or tool that fits it.

## Set-up

Call `get_drive_info` before you write anything. If it fails because the user isn't signed in, tell them to turn on the Descript connector in their chat app's settings and sign in, then try again. Say Descript is connected only after the call works.

Then call `list_projects` with `created_by: "me"`, sorted by `last_viewed_at`, with a `limit` of 5. If it returns projects, the user already knows Descript, which changes the first three steps below. Call `get_project` on the most recent one to see what's in it: each media file's type and length, its compositions, and whether it's been published. If it has no media yet, treat the user as new.

## Workflow

1. Write one short message in the user's language. Start with one sentence on what Descript can do: edit and clean up recordings, cut clips for social, add captions, b-roll, and music, translate videos, and generate voiceovers, avatars, music, and visuals from a script or an idea. Then, in two sentences, say how it works: they describe what they want, and Agent Underlord, the AI editor built into Descript, edits an imported copy of their recording. The result is a Descript project they can open any time and fine-tune in the full Descript editor. If the user already has projects, skip the two sentences on how it works.
2. Offer three starters as a numbered list, translated if needed. If the user already has a project with media, base the first starter on what's in it, and name the project. For example, a long audio recording suggests cleaning up the episode, a long video suggests cutting clips, a published video suggests clips to promote it, and several short files with no edit suggest putting them together. Make the second starter "Have Underlord review *Episode 42* and suggest what to do with it," and pick the third from the list below. Otherwise offer these three:
   1. Transcribe and clean up my recording: remove the filler words, long pauses, and retakes
   2. Cut my video into captioned clips for TikTok, Reels, or Shorts
   3. Edit my footage into a 30-second video with captions and music
3. Ask them to reply with a number. A starter on their own project needs nothing more. For the others, ask them to share a link to the recording (Google Drive, Dropbox, or a direct link) or the file, or describe what they want instead. Add that they can also start with no recording: describe a video, like an explainer from a script or an animated story, and Underlord generates the voiceover, avatar, music, and visuals.
4. Get the recording into Descript, using the first of these that works. If they want a video made from scratch, skip this step and give `prompt_project_agent` a `project_name` in step 5, which starts a new project.
   - If they picked a starter on their recent project, use that project.
   - If they say it's already in Descript, find it with `list_projects` sorted by `last_viewed_at`, and confirm the project with them.
   - A link, passed to `import_media`. Links are the most reliable way in.
   - A direct upload with `import_media`, if you can read the file yourself.
   - `open_descript`, which opens an upload panel in the chat app, when you have no link and can't read the file. Descript can't reach files that only exist on your side (like `/mnt/data/...`).
   - If no panel appears, ask the user to import the file in Descript and tell you the project's name.
5. Start on their answer with the skill or tool whose description fits it best, on the project you just imported or found. If none fits, give the request to Underlord with `prompt_project_agent`. For the review starter, ask Underlord with `prompt_project_agent` to look through the project and suggest three things to do with it, without changing anything, then pass its ideas to the user to pick from.
6. When the first result is ready, share the project link and say what changed. Then ask which part stands out as the most useful or interesting to change next, and suggest one or two small follow-ups that build on it, like a tighter opening, a different caption style, or a clip cut from it.
7. When they pick one, send it to Underlord as one short request with `prompt_project_agent` on the same project and `conversation_id`: what to change, where, and anything to leave alone. Keep it to a single change. A small one is enough to show them how editing by chat works.
8. When it's done, say in one line what changed, and keep the celebration to a few words. Then let them carry on from there.

## If something goes wrong

- The upload fails: ask the user to upload the file in the Descript app, or to share a link to it instead.
- A job is still running: call `wait_for_job` again rather than starting over.
- The result isn't what they wanted: send the change to Underlord with `prompt_project_agent` on the same project and `conversation_id`.
