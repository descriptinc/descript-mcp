---
name: export-timeline
description: Sends a Descript edit to Premiere Pro, DaVinci Resolve, Final Cut Pro, Audition, or Pro Tools as an XML, EDL, AAF, or Audition session file. Media files aren't included.
---

# Export a timeline

Not for a rendered video file (use publish-project).

## Instructions

- Find the project with `search_drive`. If it has more than one composition, ask which one.
- Pick the `export_timeline` format for their editor: `premiere`, `davinci_resolve`, `fcp`, `sesx` (Audition), `aaf` (Pro Tools and others), or `edl`. Ask if they didn't name one.
- Wait with `wait_for_job` using `wait_seconds: 20` (call again if the client times out). Give the user the `download_url`, and say it expires soon and that media files aren't included, only the timeline.
