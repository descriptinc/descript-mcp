# Descript MCP workflows

Best practices for working with the Descript MCP tools.

- Use `search_drive` to find projects, folders, media, layout packs, and transcript matches across the connected Drive (by name or spoken/content text). Use `list_projects` to paginate or filter the project list (folder, dates, creator). Never guess or fabricate project IDs.
- Use `get_project` to inspect a project's compositions and media files before making edits.
- When creating a new project with media, include `add_compositions` so imported media appears on the timeline.
- When importing into an existing project, omit `add_compositions` unless explicitly asked, to avoid disrupting existing edits.
- `import_media`, `import_drive_media`, `transcribe_audio_video`, `create_social_clips`, `prompt_project_agent`, `publish_project`, and `export_timeline` return immediately with a `job_id`. Always follow up with `wait_for_job` — see "Waiting on async jobs" below.
- For direct file uploads, use `content_type` and `file_size` instead of `url`. PUT the file to the returned `upload_url` with header `Content-Type: application/octet-stream`.
- Pass media URLs as-is to `import_media` — do not rewrite Google Drive or Dropbox share links.
- When the user wants to import a file but you have no URL for it and can't read it yourself, call `open_descript` so they can upload it from the chat app. If no panel appears, ask them to import it in Descript.
- Use `prompt_project_agent` for any editing task: trimming, rearranging, removing filler words, adding captions, generating AI images/video, importing stock media, and more. Describe the desired edit in natural language.
- If a project has more than one composition, pass `composition_id` explicitly to `prompt_project_agent`, `export_transcript`, and `publish_project` — do not rely on the default.
- Use `get_project` after edits to verify the result and retrieve composition IDs for publishing.

## Waiting on async jobs

- Call `wait_for_job` with the returned `job_id` and leave `wait_seconds` unset. The default is the longest wait the server allows, and progress updates stream while it runs.
- These jobs routinely run for many minutes. A long wait is normal, not a stall.
- A result with `wait_status: "still_running"` means the wait window elapsed while the job was still going. It is not a failure. Call `wait_for_job` again with the same `job_id`, and keep calling until `job_state` is `"stopped"` or `"cancelled"`. Do not re-issue the original request.
- A stopped job has a `result` object. Check `result.status` for `"success"` or `"error"`; a cancelled, errored, or partial result is not a completed job.
- While the job runs, show `progress.label` to the user so they can see what Descript is doing.
- An import job with `progress.waiting_for_uploads: true` is waiting on a file being sent from the user's device. `progress.uploaded_artifacts` counts only finished transfers, so it stays at 0 for the whole of a single large upload. Keep waiting.
- Always show the returned `project_url`. A completed `export_timeline` job returns a time-limited `result.download_url`; show that too.
- Run one agent job per project at a time, because two jobs in the same project can undo each other.
- `wait_seconds: 0` returns the current status immediately. Use it for a status check, not to wait.
