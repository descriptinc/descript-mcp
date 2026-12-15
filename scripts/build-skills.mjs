#!/usr/bin/env node
// Writes the workflow skills for both plugins from one source:
//   skills/<name>/SKILL.md          general MCP (/v2/mcp): ChatGPT, Cursor, Codex, Antigravity
//   plugins/descript-claude/skills/<name>/SKILL.md   Claude Code (/v2/mcp/claude)
// The Claude endpoint has no image, video, music, avatar, voice, or dubbing
// generation (Anthropic Software Directory Policy), so Claude variants drop
// those steps and the skills built on them (script-to-explainer-video,
// article-to-video, generate-an-animated-story).
// publish-project, export-transcript, find-highlights, and batch-edit-recordings are
// hand-written in skills/ and copied into plugins/descript-claude/skills/ unchanged.
// Every skill body has the same three sections: Set-up, Workflow, Finish.
//
//   node scripts/build-skills.mjs          write both sets
//   node scripts/build-skills.mjs --check  fail if the files on disk differ

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const GENERAL_URL = "https://api.descript.com/v2/mcp";

const lookup = `Use \`search_drive\` if the user names it, or else this conversation's project or the latest one from \`list_projects\` (\`sort: "last_viewed_at"\`). Say which you used.`;

const bringIn = `Import anything new with \`import_media\`, or call \`open_descript\` if you can't read the file.`;

const media = `Find the recording. ${lookup} ${bringIn}`;

const newProject =
    "With nothing to import, give `prompt_project_agent` a `project_name` in the hand-off, and it starts a new project.";

const oneJob =
    "One request is quicker than a chain of single-step tools, because each of those is a separate job to start and wait for.";

const brand =
    "Any brand, logo, or layout pack the user wants to use. Otherwise, Underlord designs its scene layouts based on a design direction to fit the content.";

const avatar =
    "Whether they want an avatar presenter.";

const v = (general, claude = general) => ({ general, claude });
const pick = (x, target) => (x && typeof x === "object" && "general" in x ? x[target] : x);
const list = (items, target) =>
    items.map((i) => pick(i, target)).filter((i) => i !== null && i !== undefined);
const bullets = (items, indent = "") => items.map((i) => `${indent}- ${i}`).join("\n");

const readThese =
    "The request, the conversation, or the project usually tells you most of it. Pass that to Underlord and let it decide the rest. The user can change anything once they see the result.";
const judgment =
    "Say it should use its judgment for anything you didn't cover and finish in one run, without stopping between phases.";
const startedStep =
    "Tell the user in one line what you started and which choices you left to Underlord. They can change any of them once they see the result.";
const waitStep = "Wait with `wait_for_job`.";
const questionStep =
    "If Underlord stops to ask something, answer from what you know or tell it to use its judgment, and bring the user in only when it can't go on without them. Reply with `prompt_project_agent` on the same project and `conversation_id`, and repeat the earlier context, because the conversation may not carry over.";
const changeLine =
    "Send any change the user wants to Underlord with `prompt_project_agent` on the same project and `conversation_id`.";

const socialAd = (target) => `---
name: create-social-ad
description: ${
    target === "general"
        ? "Makes a 15 to 60 second ad or promo for Reels, TikTok, Shorts, or LinkedIn from the user's own footage, product shots, or testimonials. Writes the hook and on-screen text, then cuts the ad. Use when someone has footage and wants an ad, promo, or UGC-style video."
        : "Makes a 15 to 60 second ad or promo for Reels, TikTok, Shorts, or LinkedIn from the user's own footage, product shots, or testimonials. Writes the hook and on-screen text, then cuts the ad. Use when someone has footage and wants an ad, promo, or UGC-style video."
}
---

# Create a social ad

Makes a short ad from footage, photos, or a screen recording the user already has. You write the brief and the words on screen, and Agent Underlord, Descript's AI editor, cuts the ad in one job.

## Set-up

An ad needs a brief, and you're the one who can write it. You can read the conversation, attached files, a product page or brand guide the user shared, and what's said in the footage, while Underlord sees only the project. Ask the user only for the source media, when none was shared and you can't find any in Descript. Whatever else is missing, write the brief without it and let Underlord decide.

Worth understanding:

- What's being sold and who it's for, because the hook is written for that viewer. File and project names and the speech in the footage often say.
- Where the ad will run, because that sets the shape and the length. "Instagram" on its own usually means Reels.
- What the viewer should do next, because the ad ends on it. When the user gave no call to action, a plain one that fits is safer than an invented offer.
- Prices, offers, and claims. Use only the ones the user gave, word for word, since an invented price in an ad does more harm than a missing one.
- Lines or shots that have to be in it.
${target === "general" ? "- Whether they want an AI voiceover.\n" : ""}- ${brand}

Find the media. ${lookup} For "the product footage in my drive," search by the product's name. ${bringIn}

If the source has speech, read it with \`export_transcript\` (\`markdown\`, \`timecodes: { on_paragraphs: true }\`) so the plan can quote real lines.

## Workflow

1. Write the plan: a hook for the first two seconds, a few beats, and the closing call to action. For each beat, give the exact on-screen text and the source moment (with timestamps) or file it uses. Footage without speech has no transcript to read, so name the file for each beat and let Underlord choose the moments. If the user's message already is the plan, such as a shot list or scripted lines with timings, use it as written.
2. Hand off to Underlord in the same turn, with \`prompt_project_agent\` on the project. Give it the plan and what you know from the list above, and ask for the ad as a new composition, so the source stays as it was. ${judgment}
3. Tell the user in a line or two what you started: the hook, the call to action, and the choices you left to Underlord. They can change any of it once they see the ad.
4. ${waitStep} ${questionStep}

## Finish

Share the project link, with the hook and the call to action as they ended up. ${changeLine} Then offer:

- A version with a different hook, or in another shape, each as its own composition.
- A post caption and two or three headline options, written here in chat.
- A share link for each version with publish-project.
`;

const gettingStarted = (target) => `---
name: getting-started
description: Welcomes a new Descript user, checks the connection, offers three starter tasks, and gets them to a first result on their own recording. Use right after the plugin is installed, or when someone asks how to start with Descript or what it can do.
---

# Get started with Descript

Runs when someone sets up the Descript plugin or asks what it can do. A first session works when the user sees a real result on their own recording, so aim for that rather than a feature tour.

If the user has already asked for something specific, like "cut this into clips," go straight to the skill or tool that fits it.

## Set-up

Call \`get_drive_info\` before you write anything. If it fails because the user isn't signed in, tell them to turn on the Descript connector in their chat app's settings and sign in, then try again. Say Descript is connected only after the call works.

Then call \`list_projects\` with \`created_by: "me"\`, sorted by \`last_viewed_at\`, with a \`limit\` of 5. If it returns projects, the user already knows Descript, which changes the first three steps below. Call \`get_project\` on the most recent one to see what's in it: each media file's type and length, its compositions, and whether it's been published. If it has no media yet, treat the user as new.

## Workflow

1. Write one short message in the user's language. Start with one sentence on what Descript can do: ${target === "general" ? "edit and clean up recordings, cut clips for social, add captions, b-roll, and music, translate videos, and generate voiceovers, avatars, music, and visuals from a script or an idea" : "edit and clean up recordings, cut clips for social, add captions, b-roll, and music, and translate subtitles"}. Then, in two sentences, say how it works: they describe what they want, and Agent Underlord, the AI editor built into Descript, edits an imported copy of their recording. The result is a Descript project they can open any time and fine-tune in the full Descript editor. If the user already has projects, skip the two sentences on how it works.
2. Offer three starters as a numbered list, translated if needed. If the user already has a project with media, base the first starter on what's in it, and name the project. For example, a long audio recording suggests cleaning up the episode, a long video suggests cutting clips, a published video suggests clips to promote it, and several short files with no edit suggest putting them together. Make the second starter "Have Underlord review *Episode 42* and suggest what to do with it," and pick the third from the list below. Otherwise offer these three:
   1. Transcribe and clean up my recording: remove the filler words, long pauses, and retakes
   2. Cut my video into captioned clips for TikTok, Reels, or Shorts
   3. Edit my footage into a 30-second video with captions and music
3. Ask them to reply with a number. A starter on their own project needs nothing more. For the others, ask them to share a link to the recording (Google Drive, Dropbox, or a direct link) or the file, or describe what they want instead. ${target === "general" ? "Add that they can also start with no recording: describe a video, like an explainer from a script or an animated story, and Underlord generates the voiceover, avatar, music, and visuals." : "Add that they can also start with no recording: share a script or an article, and Underlord turns it into a video with the key points on screen as text, plus music and stock footage."}
4. Get the recording into Descript, using the first of these that works. If they want a video made from scratch, skip this step and give \`prompt_project_agent\` a \`project_name\` in step 5, which starts a new project.
   - If they picked a starter on their recent project, use that project.
   - If they say it's already in Descript, find it with \`list_projects\` sorted by \`last_viewed_at\`, and confirm the project with them.
   - A link, passed to \`import_media\`. Links are the most reliable way in.
   - A direct upload with \`import_media\`, if you can read the file yourself.
   - \`open_descript\`, which opens an upload panel in the chat app, when you have no link and can't read the file. Descript can't reach files that only exist on your side (like \`/mnt/data/...\`).
   - If no panel appears, ask the user to import the file in Descript and tell you the project's name.
5. Start on their answer with the skill or tool whose description fits it best, on the project you just imported or found. If none fits, give the request to Underlord with \`prompt_project_agent\`. For the review starter, ask Underlord with \`prompt_project_agent\` to look through the project and suggest three things to do with it, without changing anything, then pass its ideas to the user to pick from.
6. When the first result is ready, share the project link and say what changed. Then ask which part stands out as the most useful or interesting to change next, and suggest one or two small follow-ups that build on it, like a tighter opening, a different caption style, or a clip cut from it.
7. When they pick one, send it to Underlord as one short request with \`prompt_project_agent\` on the same project and \`conversation_id\`: what to change, where, and anything to leave alone. Keep it to a single change. A small one is enough to show them how editing by chat works.
8. When it's done, say in one line what changed, and keep the celebration to a few words. Then let them carry on from there.

## If something goes wrong

- The upload fails: ask the user to upload the file in the Descript app, or to share a link to it instead.
- A job is still running: call \`wait_for_job\` again rather than starting over.
- The result isn't what they wanted: send the change to Underlord with \`prompt_project_agent\` on the same project and \`conversation_id\`.
`;

const animatedStory = () => `---
name: generate-an-animated-story
description: Makes an animated video from a story idea, like a movie-style trailer or an illustrated kids' story, without any footage. Underlord generates the characters, scenes, and an optional voiceover, and checks the look with the user first. Use when someone wants an animated story, a cartoon, or an AI trailer.
---

# Generate an animated story

Turns a story idea into an animated video with several scenes. Agent Underlord, Descript's AI editor, generates every image and clip, plus any voiceover, avatar, or music.

## Set-up

Underlord generates every scene from what you tell it, so pass on everything the request says about the story. Ask the user only for the story itself, if they didn't give one. Underlord checks the style, the characters, and the first frames with the user before it makes any clips, so anything left open gets decided then.

- The story: who's in it, what happens, and how it ends. Pass a script or outline in full.
- The mood and the audience. A trailer and a bedtime story need different pictures and a different voice.
- Whether they want a narrator. Underlord checks in before it makes the voiceover, so the user can still say no.
- Whether they want music or sound effects. Underlord can generate both to fit the story, or use stock tracks.
- A style they have in mind, or files to build from, like storyboard images, photos, or a logo. Without one, Underlord suggests a style and shows a sample.
- How long it should be and where it will be shown.

If the user has files to build from, bring them in. ${lookup} ${bringIn} ${newProject}

## Workflow

1. Hand off to Agent Underlord with \`prompt_project_agent\` on the project, or with a \`project_name\` if there isn't one yet. Ask it to use its "Generate an animated story" skill if it has one, and write the rest of the prompt as a brief built from the list above: the story, the mood and audience, the narrator, the music and sound effects, the style, and the length and platform, each in the user's words where you have them. Say which ones the user left open, so Underlord proposes those instead of guessing silently. Ask it to check in on the style, the characters, and the first frame of each scene before it generates the clips, because changes cost less before the clips exist.
2. Tell the user in one line what you started and what you left to Underlord, and that Underlord will check in a few times before the video is done.
3. ${waitStep} Each check-in ends a job.
4. At each check-in, pass on what Underlord shows and asks, with the project link so the user can see the images in Descript. Send their reply with \`prompt_project_agent\` on the same project and \`conversation_id\`, and restate what they've approved so far, because the conversation may not carry over.
5. Repeat steps 3 and 4 until the clips, and any voiceover, avatar, or music, are done.

## Finish

Share the project link and any next steps Underlord suggests. Then offer to:

- Add captions, or change the music.
- Add a scene, restyle the animation, or regenerate a character.
- Share it with publish-project.
`;

const askRecording =
    "Ask the user only for the recording, when none was shared and you can't find one in Descript.";

const SKILLS = [
    {
        name: "edit-talking-head-video",
        lead: "The same raw take can become a brisk vlog or a patient lesson, so it's worth understanding what the user is making before you start.",
        done: "Share the project link and say what was cut and what was added.",
        title: "Edit talking-head video",
        appName: "Edit talking-head video",
        description: 'Turns a raw talking-head recording, like a vlog, tutorial, or course lesson, into a finished video. Removes retakes and filler words, tightens the pacing, and adds layouts, lower-thirds, and b-roll from the user or stock footage. Use when someone says "edit my vlog" or "clean up this video of me talking."',
        what: "Edits a recording of one person talking to the camera into a finished video.",
        ask: askRecording,
        understand: [
            "What the video is for, such as a vlog, a tutorial, or a course lesson, because that sets how tight the pacing should be.",
            "Which file is the main take, and which are b-roll, images, or music. If the user shared none of those, tell Underlord, and it fills any empty b-roll placeholders with stock footage.",
            "The speaker's name, because the lower-third shows it. The user may have given it, or the speaker may say it in the recording. Without a name, the lower-third is better left out.",
            "Anything they want kept or cut, because which take to keep can be a judgment call.",
            brand,
        ],
        oneJob: true,
        wants: "a finished video with retakes and filler words removed, tighter pacing, scene layouts, a lower-third when there's a name for the speaker, cleaner audio, and the user's b-roll or stock footage in any empty placeholders.",
        finish: [
            "Cut it into short clips with create-clips.",
            "Share it with publish-project, which can also export a timeline for another editor.",
        ],
    },
    {
        name: v("translate-subtitles-audio", "translate-video"),
        lead: "A translation request often leaves out who will watch and how, so a few things are worth understanding before you start.",
        done: "Share the project link and name each language's composition.",
        title: v("Translate and dub a video", "Translate a video"),
        appName: "Translate and dub",
        description: v(
            'Translates a video into other languages as captions, an SRT file, or AI-dubbed audio with a voice for each speaker. Each language gets its own version. Use when someone says "dub this in Spanish," "add French subtitles," or "make a Spanish version."',
            'Translates a video\'s captions into other languages, burned in or as an SRT file, and keeps the original audio. Use when someone says "add Spanish subtitles" or "make a Spanish version."',
        ),
        what: v(
            "Translates a video into other languages as captions, subtitles, or dubbed audio. Each language gets its own composition.",
            "Translates a video into other languages as captions or subtitles. Each language gets its own composition.",
        ),
        ask: "Ask the user only, in one question, for the target languages, when they named none, and the video, when none was shared and you can't find one in Descript.",
        understandLabel: "It helps to know:",
        importText: v(null, ""),
        understand: [
            "Which languages, and for which audience.",
            "Captions burned into the video or a subtitle file (SRT) loaded next to the video. export-transcript makes the file afterward.",
            "Whether the video already has captions, which the project shows. Those are translated in place.",
        ],
        wants: "a separate composition for each language, named after the language, with the script and captions translated and the original left as it was.",
        claudeHandoff: `Hand off to Agent Underlord, Descript's AI editor, with \`prompt_project_agent\` on the project. In your own words, ask for translated captions only, with the original audio kept, as a separate composition for each language, named after the language, so the original stays as it was. Pass what you know from the list above. ${judgment}`,
        finish: [
            'Make subtitle files: run export-transcript with `format: "srt"` on each language\'s composition.',
            "Publish: run publish-project once for each language's composition.",
            v("Dub it with a matching voice for each speaker, if this version was captions only.", null),
        ],
    },
    {
        name: "script-to-explainer-video",
        lead: v("A voiceover recording, a script, and a bare topic each make a different video, so first work out which one the user has.", "A voiceover recording and a script each make a different video, so first work out which one the user has."),
        done: v("Share the project link, and say where the narration came from and whether Underlord wrote any of the script.", "Share the project link, and say whether the narration is the user's recording or on-screen text."),
        title: "Turn a script into a video",
        appName: "Generate video with voiceover",
        importText: `If the user has media to include, like a recording, images, or a logo, bring it in first. ${lookup} ${bringIn} ${newProject}`,
        description: v(
            "Makes a narrated explainer, promo, or product demo from a script, a topic, or a voiceover recording, with no footage needed. Uses an AI voice or the user's narration, with layouts, b-roll, and an optional AI avatar. Use when someone wants a video from a script or idea, or a faceless or avatar video.",
            "Makes an explainer, promo, or product demo from a script or the user's own voiceover, with layouts, on-screen text, and stock b-roll, so no filming is needed. An AI voiceover can be added in the Descript app but not through this connector. Use when someone wants a video from a script without filming.",
        ),
        what: v(
            `Makes a narrated video from a voiceover recording, a script, or just a topic, with an avatar presenter if the user wants one.`,
            "Makes a video from the user's script or voiceover recording, with scene layouts, on-screen text, and stock b-roll. This Claude connector can't make an AI voiceover; the user can add one later in the Descript app.",
        ),
        ask: v(
            "Ask only for a script, a topic, or a voiceover recording, if they gave none.",
            "Ask only for a script or a voiceover recording, if they gave neither.",
        ),
        understand: [
            v(
                "What they're starting from, because each is handled differently. A voiceover recording is the narration. A script is read word for word by an AI voice, so paste it in full.",
                "What they're starting from. A voiceover recording is the narration. With a recording, the video gets captions so it works with the sound off. With only a script, its key lines go on screen as text overlays over music, or the user can record themselves reading it and share the file. An AI voiceover is available in the Descript app, not through this Claude connector.",
            ),
            "What kind of video it is and who it's for, such as an explainer, a promo, or a product demo, because that sets the tone and the visuals. The script usually shows it.",
            "Where it will be posted, because that sets the shape, and the length when there's no script to set it.",
            v(avatar, null),
            brand,
        ],
        wants: "a finished narrated video with scene layouts and b-roll that follow the script.",
        claudeHandoff: `Hand off to Agent Underlord, Descript's AI editor, with \`prompt_project_agent\` on the project, or with a \`project_name\` if there isn't one yet. In your own words, describe the result the user is after: a finished video with scene layouts, on-screen text, and stock b-roll that follow the script. Say the narration is the user's recording if they shared one, with captions on it. Otherwise, text overlays carry the script's key lines over a stock music bed, with no generated narration. Paste the script in full, and pass what you know from the list above. ${judgment}`,
        finish: [
            v("Translate and dub it into other languages.", "Add translated captions."),
            v(null, "Change the caption style or the text overlays."),
            "Cut it into short clips with create-clips.",
            "Share it with publish-project.",
        ],
    },
    { name: "generate-an-animated-story", only: "general", raw: animatedStory },
    { name: "create-social-ad", raw: socialAd },
    { name: "getting-started", raw: gettingStarted },
];

function render(s, target) {
    if (s.raw) return s.raw(target);
    const name = pick(s.name, target);
    const handoff =
        target === "claude" && s.claudeHandoff
            ? s.claudeHandoff
            : `Hand off to Agent Underlord, Descript's AI editor, with \`prompt_project_agent\` ${s.importText ? "on the project, or with a \`project_name\` if there isn't one yet" : "on the project"}.${s.oneJob ? ` ${oneJob}` : ""} In your own words, ask it to use its "${s.appName}" skill if it has one, and describe the result the user is after: ${pick(s.wants, target)} Pass what you know from the list above.${s.pass ? ` ${s.pass}` : ""} ${judgment}`;
    return `---
name: ${name}
description: ${pick(s.description, target)}
---

# ${pick(s.title, target)}

${pick(s.what, target)}

## Set-up

${pick(s.lead, target)} ${readThese} ${pick(s.ask, target)}

${s.understandLabel ?? "Worth understanding:"}

${bullets(list(s.understand, target))}
${pick(s.importText, target) === "" ? "" : `\n${pick(s.importText, target) ?? media}\n`}
## Workflow

1. ${handoff}
2. ${startedStep}
3. ${waitStep} ${questionStep}

## Finish

${pick(s.done, target)} ${changeLine} Then offer to:

${bullets(list(s.finish, target))}
`;
}

const openaiYaml = `interface:
  icon_small: "./assets/logo.svg"
  icon_large: "./assets/logo.svg"
  brand_color: "#651A39"
dependencies:
  tools:
    - type: "mcp"
      value: "descript"
      description: "Descript video and audio tools"
      transport: "streamable_http"
      url: "${GENERAL_URL}"
`;

const COPIED = ["publish-project", "export-transcript", "find-highlights", "batch-edit-recordings", "create-clips", "edit-podcast-recording"];

// Hand-written separately for each set, because the two versions differ. Read back
// here so the leak and formatting checks cover them.
const PER_SET = ["article-to-video"];

const CLAUDE_DIR = "plugins/descript-claude";

function outputs() {
    const files = new Map();
    for (const s of SKILLS) {
        for (const target of ["general", "claude"]) {
            if (s.only && s.only !== target) continue;
            const dir = target === "general" ? "skills" : `${CLAUDE_DIR}/skills`;
            const name = pick(s.name, target);
            files.set(`${dir}/${name}/SKILL.md`, render(s, target));
        }
    }
    for (const name of PER_SET) {
        for (const dir of ["skills", `${CLAUDE_DIR}/skills`]) {
            const rel = `${dir}/${name}/SKILL.md`;
            files.set(rel, fs.readFileSync(path.join(root, rel), "utf8"));
        }
    }
    for (const name of COPIED) {
        const rel = `skills/${name}/SKILL.md`;
        files.set(`${CLAUDE_DIR}/${rel}`, fs.readFileSync(path.join(root, rel), "utf8"));
    }
    const logo = fs.readFileSync(path.join(root, "assets/logo.svg"), "utf8");
    const general = [...SKILLS.filter((s) => s.only !== "claude").map((s) => pick(s.name, "general")), ...PER_SET, ...COPIED];
    for (const name of general) {
        files.set(`skills/${name}/agents/openai.yaml`, openaiYaml);
        files.set(`skills/${name}/assets/logo.svg`, logo);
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

const broken = [];
for (const [rel, content] of outputs()) {
    if (!rel.endsWith("SKILL.md")) continue;
    if (content.includes("[object Object]")) broken.push(`${rel}: a v() value wasn't unwrapped with pick()`);
    const d = content.match(/^description: (.*)$/m)?.[1] ?? "";
    if (/: |#/.test(d)) broken.push(`${rel}: description has ": " or "#", which breaks unquoted YAML`);
}
if (broken.length > 0) {
    console.error(`Skills have formatting errors:\n- ${broken.join("\n- ")}`);
    process.exit(1);
}

const BANNED =
    /\b(dub|dubbed|dubbing|avatar|ai voice|text-to-speech|animated stor(y|ies)|generate (an? )?(image|illustration|video|music|speech|voice))/i;
const leaks = [];
for (const [rel, content] of outputs()) {
    if (!rel.startsWith(`${CLAUDE_DIR}/`)) continue;
    // A Claude skill may say that a generative feature is available in the Descript app.
    const body = content.replace(/[^.\n]*Descript app[^.\n]*\./g, "");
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
