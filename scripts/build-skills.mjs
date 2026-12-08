#!/usr/bin/env node
// Writes the workflow skills for both plugins from one source:
//   skills/<name>/SKILL.md          general MCP (/v2/mcp): ChatGPT, Cursor, Codex, Antigravity
//   claude/skills/<name>/SKILL.md   Claude Code (/v2/mcp/claude)
// The Claude endpoint has no image, video, music, avatar, voice, or dubbing
// generation (Anthropic Software Directory Policy), so Claude variants drop
// those steps and the skills built on them.
// publish-project, export-transcript, and export-timeline are hand-written in
// skills/ and copied into plugins/descript-claude/skills/ unchanged.
//
//   node scripts/build-skills.mjs          write both sets
//   node scripts/build-skills.mjs --check  fail if the files on disk differ

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const GENERAL_URL = "https://api.descript.com/v2/mcp";

const media = `Start by getting the user's media into Descript, by upload or by link. Descript can't see files in your own sandbox (like \`/mnt/data/...\`), so if you can't upload something, ask the user for a link.`;

const v = (general, claude = general) => ({ general, claude });
const pick = (x, target) => (x && typeof x === "object" && "general" in x ? x[target] : x);
const list = (items, target) =>
    items.map((i) => pick(i, target)).filter((i) => i !== null && i !== undefined);

const SKILLS = [
    {
        name: "create-clips",
        title: "Create social clips",
        appName: "Create clips",
        description:
            "Repurposes a long podcast, interview, webinar, or livestream into a batch of short clips for TikTok, Instagram Reels, and YouTube Shorts. Finds the most interesting moments, adds captions, and auto-reframes each one to vertical 9:16, square, or widescreen. Audio-only podcasts get audiograms instead. Use when someone wants to clip an episode, make shorts from a video, or pull highlights for Reels.",
        what: "Cuts a long recording into short social clips or audiograms, one composition per clip.",
        ask: [
            "The source recording, if it isn't in a project yet.",
            "For an audio-only source, whether they want audiograms.",
            "Where the clips will be posted, which sets the aspect ratio.",
            "How many clips, how long, and any moments that must be in them.",
            "Whether to use their brand colors and logo.",
        ],
        workflow: [
            "Find the most interesting moments.",
            "Follow the target platform's conventions.",
            "Create each clip as its own composition in the chosen aspect ratio.",
            "For each clip: add captions, tighten the cut and remove retakes and false starts, and apply the brand if asked.",
            "For audiograms: style audio-first with a waveform and captions, no camera, and use stock images or the show's artwork for 2 to 3 key moments per clip.",
        ],
        finish: [
            "Publishing: each clip is its own composition, so run publish-project once per clip with that clip's `composition_id`.",
            "More clips, or versions for other platforms and aspect ratios.",
        ],
    },
    {
        name: "edit-talking-head-video",
        title: "Clean up a video recording",
        appName: "Edit talking-head video",
        description: v(
            "Edits a single-speaker camera recording, like a vlog, tutorial, course lesson, or YouTube video. Removes retakes and filler words, tightens the pacing, and adds scene layouts, lower-thirds, b-roll, and music.",
            "Edits a single-speaker camera recording, like a vlog, tutorial, course lesson, or YouTube video. Removes retakes and filler words, tightens the pacing, and adds scene layouts, lower-thirds, stock or supplied b-roll, and music the user supplies.",
        ),
        what: "Edits a single-speaker camera recording into a finished video.",
        ask: [
            "The recording, if it isn't in a project yet.",
            "Any b-roll, images, or music they want included.",
            "A design direction, if they have one: a layout pack or brand, a look or mood, or a video whose style they like.",
        ],
        workflow: [
            "Transcribe the recording and identify speakers. Don't transcribe any b-roll.",
            "Clean up the script by removing retakes and filler words.",
            "Split it into scenes where the topic or speaker changes. Before laying out any scenes, set a design direction: the user's layout pack or brand if they have one, the look they described, or, if they gave nothing, a polished look that suits the content and audience (colors, type, and how text and media sit on screen). Apply it to every scene and keep the speaker as the focus.",
            "Add lower-thirds.",
            "Tighten the cut.",
            "Polish the footage.",
            v(
                "Fill any media placeholders with b-roll.",
                "Fill any media placeholders with the user's b-roll or stock b-roll.",
            ),
        ],
        claudeNote:
            "Also ask it to use the user's own b-roll or stock b-roll, and to add music only if the user provided it.",
        finish: [
            "Repurpose it into short clips with create-clips.",
            "Share it with publish-project, or finish it elsewhere with export-timeline.",
        ],
    },
    {
        name: "edit-podcast-recording",
        title: "Rough cut of a podcast",
        appName: "Edit podcast recording",
        description:
            "Edits a raw podcast or interview into a finished episode. Cuts retakes, filler words like \"um,\" and the chatter before the show starts, switches to whoever is speaking, and adds lower-thirds plus any intro, outro, or music files provided. Works with audio-only shows and multicam or multitrack recordings.",
        what: "Edits a podcast or interview recording, audio or video, into a finished episode.",
        ask: [
            "The recordings, if they aren't in a project yet. With separate camera or mic files, whether to stitch them into one synced sequence.",
            "Any intro, outro, or music files to add.",
            "A design direction, if they have one: a layout pack or brand, a look or mood, or a video whose style they like.",
        ],
        workflow: [
            "Transcribe the recordings and identify speakers.",
            "Clean up the script by removing retakes and filler words, and trim any pre-show setup.",
            "Split it into scenes where the topic or speaker changes. Before laying out any scenes, set a design direction: the user's layout pack or brand if they have one, the look they described, or, if they gave nothing, a polished look that suits the content and audience (colors, type, and how text and media sit on screen). Apply it to every scene and keep the speaker as the focus.",
            "Add lower-thirds to introduce speakers.",
            "Polish the footage.",
            "Add the intro, outro, or music if the user provided them.",
        ],
        finish: [
            "Repurpose it into short clips or audiograms with create-clips.",
            "Share it with publish-project, export a transcript with export-transcript, or finish it elsewhere with export-timeline.",
        ],
    },
    {
        name: v("translate-and-dub", "translate-video"),
        title: v("Translate and dub a video", "Translate a video"),
        appName: "Translate and dub",
        description: v(
            "Translates a video into other languages, with a separate copy for each one. Delivers burned-in captions, an SRT subtitle file, or AI-dubbed audio with a voice picked for each speaker.",
            "Translates a video's speech and captions into other languages, with a separate copy for each one, as burned-in captions or an SRT subtitle file. Subtitles only, with no new voice track.",
        ),
        what: v(
            "Translates a video into other languages as captions, subtitles, or dubbed audio, one composition per language.",
            "Translates a video into other languages as captions or subtitles, one composition per language. If the user wants dubbed audio, point them to the Descript app.",
        ),
        ask: [
            "The video, if it isn't in a project yet.",
            "The target languages.",
            v(
                "Dubbed audio or captions only. Captions are the default.",
                null,
            ),
            "Captions burned into the video or delivered as an SRT file.",
        ],
        workflow: [
            "Transcribe the video and wait until the transcript is ready before translating.",
            "For each language: create its own composition, translate the speech and captions, add burned-in captions after translating if the user wants them, and give the composition a clear title naming the language.",
            "If the video already has captions, translate them; don't remove them.",
            v(
                "If the user wants dubbing: pick native-sounding voices for each speaker, prioritizing the target language and matching each speaker's gender and tone, and use neutral, professional voices for unassigned speakers. Report which voices were picked.",
                null,
            ),
            v("If a language can't be dubbed, say so and keep that version captions-only.", null),
        ],
        claudeNote:
            "Also tell it not to dub the audio, since the user wants captions or subtitles only.",
        finish: [
            'Subtitle files: run export-transcript with `format: "srt"` on each language\'s composition.',
            "Publishing: run publish-project once per language composition.",
        ],
    },
    {
        name: "generate-video-with-voiceover",
        only: "general",
        title: "Generate a video with an avatar or voiceover",
        appName: "Generate video with voiceover",
        description:
            "Builds a narrated video from a script, a topic, or a voiceover recording, with no footage needed. Suits explainers, promos, product videos, short documentaries, and intros. Narrates with an AI voice or the recording and adds scene layouts, b-roll, brand colors and logo, and an optional AI avatar presenter.",
        what: "Builds a narrated video from a voiceover recording, a script, or a topic, with an optional avatar presenter.",
        ask: [
            "The kind of video (explainer, promo, product profile, intro), which sets its structure and length.",
            "The narration source: their recording, their script, or just a topic.",
            "Whether an avatar should present it.",
            "A design direction, if they have one: a layout pack or brand, a look or mood, or a video whose style they like.",
            "Whether to use their brand colors and logo.",
        ],
        workflow: [
            "If the user uploaded a recording with speech, transcribe it and use it as the narration. Don't transcribe any b-roll.",
            "If the user pasted a script, use it word for word; don't rewrite it.",
            "If the user gave only a topic, write a script for the chosen kind of video at the target length.",
            "If using AI narration, assign a voice and generate the speech.",
            "Add an avatar if the user asked for one.",
            "Split it into scenes that follow the script. Before laying out any scenes, set a design direction: the user's layout pack or brand if they have one, the look they described, or, if they gave nothing, a polished look that suits the content and audience (colors, type, and how text and media sit on screen). Apply it to every scene.",
            "Fill any media placeholders with b-roll.",
            "Apply the brand if the user asked.",
        ],
        finish: [
            "Translate it with translate-and-dub.",
            "Cut social clips with create-clips.",
            "Share it with publish-project.",
        ],
    },
    {
        name: "generate-an-animated-story",
        only: "general",
        title: "Generate an animated story",
        appName: "Generate an animated story",
        description:
            "Makes an animated video from a story idea, such as a movie-style trailer or an illustrated children's story. Designs the characters and locations, generates a clip for each scene in a realistic, cinematic, or illustrated style, and can add voiceover, music, and captions.",
        what: "Generates a multi-scene animated story from a premise, with approval checkpoints along the way.",
        ask: [
            "The story, its vibe, and the length.",
            "Voiceover or no narration.",
            "The visual style: realistic, cinematic, an illustration style, or their own description.",
        ],
        workflow: [
            "Build from anything the user already added to the project (a script or storyboard, photos, a logo, audio) rather than starting from scratch.",
            "Generate one image of the setting in the chosen style and show it, refining the style until the user is happy before building anything else.",
            "Suggest a cast of characters and the locations the story needs, and ask whether the user has their own in mind.",
            "Plan the story as scenes: with voiceover, write the narration and break it into scenes; without, plan a visual beat sheet. Plan enough scenes to fill the requested length, given how long each generated clip can be, and say how many clips that is.",
            "Generate a character card for every character (no text, only the character), show them all, and wait for approval.",
            "Build the first frame of each scene from the character cards and location images, show them, and wait for approval.",
            "Once the frames are approved, generate the video for each scene in the requested aspect ratio, or the project's.",
            "With voiceover, generate it in a fitting voice and lay it over the scenes.",
            "Time each scene to its generated clip. If narration runs longer than a clip, split the scene or generate another clip. Never loop or repeat a clip, and never leave a scene without video.",
            "Ask whether to add music or captions.",
        ],
        finish: ["Share it with publish-project."],
    },
];

function render(s, target) {
    const name = pick(s.name, target);
    const tool = s.tool ?? "prompt_project_agent";
    const steps = list(s.workflow, target);
    const note = target === "claude" && s.claudeNote ? ` ${s.claudeNote}` : "";
    const finish = list(s.finish, target);
    return `---
name: ${name}
description: ${pick(s.description, target)}
---

# ${pick(s.title, target)}

${pick(s.what, target)}

## Before you start

Ask the user for anything here they haven't already told you, so Agent Underlord can finish the edit without checking back. Skip whatever doesn't apply.

${list(s.ask, target)
    .map((q) => `- ${q}`)
    .join("\n")}

## Hand off to Underlord

${media}

Then call \`${tool}\` on the project.${s.toolNote ? " " + s.toolNote : ""} In your own words, ask Underlord to use its "${s.appName}" skill and pass along what the user told you. Let it know they've already answered, so it can start without asking again or waiting for plan approval.${note} Leave the editing to Underlord rather than trying it with other tools.

If Underlord doesn't have that skill, share these steps with it:

${steps.map((w) => `- ${w}`).join("\n")}

## Follow-ups

- Call \`wait_for_job\` with \`wait_seconds: 20\`. Some clients time out long tool calls; if one does, call it again with the same job.
- Underlord may stop with a question or a check-in. Pass it on as written, then send the user's reply with \`${tool}\` on the same project and the \`conversation_id\`. Not every account keeps history, so restate the user's answers and what's done so far.

## Finish

Share the project link and pass on any follow-ups Underlord suggests. Then offer:

${finish.map((f) => `- ${f}`).join("\n")}
`;
}

const openaiYaml = `dependencies:
  tools:
    - type: "mcp"
      value: "descript"
      description: "Descript video and audio tools"
      transport: "streamable_http"
      url: "${GENERAL_URL}"
`;

const COPIED = ["publish-project", "export-transcript", "export-timeline", "find-and-summarize"];

const CLAUDE_DIR = "plugins/descript-claude";

function outputs() {
    const files = new Map();
    for (const s of SKILLS) {
        for (const target of ["general", "claude"]) {
            if (s.only && s.only !== target) continue;
            const dir = target === "general" ? "skills" : `${CLAUDE_DIR}/skills`;
            const name = pick(s.name, target);
            files.set(`${dir}/${name}/SKILL.md`, render(s, target));
            if (target === "general") files.set(`${dir}/${name}/agents/openai.yaml`, openaiYaml);
        }
    }
    for (const name of COPIED) {
        const rel = `skills/${name}/SKILL.md`;
        files.set(`${CLAUDE_DIR}/${rel}`, fs.readFileSync(path.join(root, rel), "utf8"));
    }
    return files;
}

const check = process.argv.includes("--check");
const stale = [];
for (const [rel, content] of outputs()) {
    const abs = path.join(root, rel);
    const current = fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : null;
    if (current === content) continue;
    if (check) stale.push(rel);
    else {
        fs.mkdirSync(path.dirname(abs), { recursive: true });
        fs.writeFileSync(abs, content);
    }
}
if (check && stale.length > 0) {
    console.error(
        `Skills are out of date. Run node scripts/build-skills.mjs. Stale:\n- ${stale.join("\n- ")}`,
    );
    process.exit(1);
}

const BANNED =
    /\b(dub|dubbed|dubbing|avatar|ai voice|text-to-speech|generate (an? )?(image|illustration|video|music|speech|voice))/i;
const leaks = [];
for (const [rel, content] of outputs()) {
    if (!rel.startsWith(`${CLAUDE_DIR}/`)) continue;
    const body = content
        .replace(/If the user wants dubbed audio[^.]*\./, "")
        .replace(/not to dub/, "")
        .replace(/no dubbing/, "")
        .replace(/"Translate and dub" skill/, "");
    const m = body.match(BANNED);
    if (m) leaks.push(`${rel}: "${m[0]}"`);
}
if (leaks.length > 0) {
    console.error(
        `Claude skills mention generative features the Claude endpoint doesn't offer:\n- ${leaks.join("\n- ")}`,
    );
    process.exit(1);
}
console.log(check ? "Skills are up to date." : "Skills written.");
