---
name: publish-project
description: Publishes a finished Descript project to a share link and a downloadable video or audio file. Publishing the same composition again updates the existing link.
---

# Publish a project

Not for getting a link that already exists; read that from `get_project` instead.

## Instructions

- Find the project with `search_drive`. If it has more than one composition, ask which to publish. Clips and translations each live in their own composition, so publish each one the user wants.
- Ask before publishing. Publishing the same composition again replaces what's at its share link.
- Call `publish_project`, wait with `wait_for_job` using `wait_seconds: 20` (call again if the client times out), and give the user the `share_url` and `download_url` exactly as returned.
