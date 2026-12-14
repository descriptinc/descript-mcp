---
name: edit-project
description: Edit an existing Descript project with Underlord, Descript's AI co-editor, using natural language instructions.
---

# Edit Project

## When to use

- When modifying an existing Descript project
- When applying Underlord edits like trimming, captioning, or rearranging
- When the user wants to make changes to a video or audio project they've already created

## Instructions

1. If the user selected a project and composition in the Descript sidebar, that selection is in your context: use those IDs as given and skip the search. Otherwise, use `search_drive` to find the project when the user describes it by name or spoken content. Use `list_projects` (filter by name if provided) when you need a paginated project list rather than a search.
2. Use `get_project` with the project ID to inspect its current state — compositions, media files, and structure.
3. Confirm with the user which composition to edit if the project has multiple compositions.
4. Use `prompt_project_agent` to edit with Underlord, Descript's AI co-editor, passing the project ID, composition ID, and a clear natural language prompt describing the desired edits. Follow the user's instructions as given. If the result includes a `conversation_id`, save it and reuse it on follow-up edits anywhere in the same project to continue the same thread, including edits that target a different composition; pass the target `composition_id` alongside it to say which clip to edit. Don't start a second agent job for the same clip while one is still in flight.
5. Wait for the edit: call `wait_for_job` with the `job_id`, leaving `wait_seconds` unset, and show `progress.label` while it runs. A `still_running` wait status means it is still going: call `wait_for_job` again with the same `job_id` until `job_state` is `"stopped"` or `"cancelled"`, then check `result.status`. Don't re-issue the prompt.
6. Confirm the edit landed from the completed job result (and the composition state) — not `get_project.updated_at`. Use `get_project` to report the result back to the user.
