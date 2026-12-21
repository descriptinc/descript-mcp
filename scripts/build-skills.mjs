#!/usr/bin/env node
// Writes the workflow skills for both plugins from one source:
//   skills/<name>/SKILL.md          general MCP (/v2/mcp): ChatGPT, Cursor, Codex, Antigravity
//   plugins/descript-claude/skills/<name>/SKILL.md   Claude Code (/v2/mcp/claude)
// The Claude endpoint has no image, video, music, avatar, voice, or dubbing
// generation (Anthropic Software Directory Policy), so Claude variants drop those
// steps, and the Claude set leaves out generate-an-animated-story.
// COPIED skills are hand-written in skills/ and copied into plugins/descript-claude/skills/
// unchanged. PER_SET skills are hand-written separately in both sets. CLAUDE.md lists them.
// Every skill body has the same three sections: Set-up, Workflow, Finish.
//
//   node scripts/build-skills.mjs          write both sets
//   node scripts/build-skills.mjs --check  fail if the files on disk differ

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { findLeaks } from "./claude-leaks.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const GENERAL_URL = "https://api.descript.com/v2/mcp";

const lookup = `Use \`search_drive\` or \`list_projects\`, and say which project you used.`;

const bringIn = `Import anything new with \`import_media\`, or call \`open_descript\` if you can't read the file.`;

const media = `Find the recording. ${lookup} ${bringIn}`;

const newProject =
  "With nothing to import, give `prompt_project_agent` a `project_name` in the hand-off, and it starts a new project.";

const oneJob =
  "One request is quicker than a chain of single-step tools, because each of those is a separate job to start and wait for.";

const brand =
  "Any brand, logo, or layout pack the user wants to use. Otherwise, Underlord designs its scene layouts based on a design direction to fit the content.";

const avatar = "Whether they want an avatar presenter.";

const v = (general, claude = general) => ({ general, claude });
const pick = (x, target) => (x && typeof x === "object" && "general" in x ? x[target] : x);
const list = (items, target) =>
  items.map((i) => pick(i, target)).filter((i) => i !== null && i !== undefined);
const bullets = (items, indent = "") => items.map((i) => `${indent}- ${i}`).join("\n");

const readThese =
  "The request, the conversation, or the project usually tells you most of it. Pass that to Underlord and let it decide the rest. The user can change anything once they see the result.";
const judgment =
  "Say it should use its judgment for anything you didn't cover and finish in one run, without stopping between phases.";
const waitStep = "Wait with `wait_for_job`.";
const questionStep =
  "If Underlord stops to ask something, answer from what you know or tell it to use its judgment, and bring the user in only when it can't go on without them. Reply with `prompt_project_agent` on the same project and `conversation_id`, and repeat the earlier context, because the conversation may not carry over.";
const changeLine =
  "Send any change the user wants to Underlord with `prompt_project_agent` on the same project and `conversation_id`.";

const socialAd = (target) => `---
name: create-social-ad
description: Makes a 15 to 60 second ad or promo for Reels, TikTok, Shorts, or LinkedIn from the user's own footage, product shots, or testimonials. Writes the hook and on-screen text, then cuts the ad. Use when someone has footage and wants an ad, promo, or UGC-style video.
---

# Create a social ad

Makes a short ad from footage, photos, or a screen recording the user already has. You write the brief and the words on screen, and Underlord, Descript's AI editor, cuts the ad in one job.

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

Say what the hook and the call to action ended up as. ${changeLine} Then offer:

- A version with a different hook, or in another shape, each as its own composition.
- A post caption and two or three headline options, written here in chat.
- A share link for each version with publish-project.
`;

const gettingStarted = (target) => `---
name: getting-started
description: Welcomes a new Descript user, checks the connection, offers three starting prompts, and gets them to a first result on their own recording. Use right after the plugin is installed, or when someone asks how to start with Descript or what it can do.
---

# Get started with Descript

Runs when someone sets up the Descript plugin or asks what it can do. A first session works when the user sees a real result on their own recording, so that stays the goal. But someone using Descript through this plugin for the first time doesn't know what they can ask for, and nobody asks for a feature they've never heard of. So open with a short overview they can scan in a few seconds, then go straight to a first result. The overview should make them want to try things. It shouldn't read like documentation.

If the user has already asked for something specific, like "cut this into clips," go straight to the skill or tool that fits it.

## Set-up

Call \`get_drive_info\` before you write anything. If it fails because the user isn't signed in, tell them to turn on the Descript connector in their chat app's settings and sign in, then try again. Once it works, and only then, say in one line that Descript is connected and name the drive.

Then call \`list_projects\` with \`created_by: "me"\`, sorted by \`last_viewed_at\`, with a \`limit\` of 5. If it returns projects, the user already knows the Descript app, which changes the first three steps below. They may still be new to using it from chat, so they still get the full overview in step 1. Call \`get_project\` on the most recent one to see what's in it: each media file's type and length, its compositions, and whether it's been published. If it has no audio or video yet, treat the user as new. Fonts and images on their own don't count.

## Workflow

1. Write one message in the user's language. Open with two sentences on how it works: they describe what they want in plain words, and Underlord, the AI editor built into Descript, makes the edit. The result is a Descript project they can open any time and fine-tune in the full Descript editor. If the user already has projects, use one sentence instead, saying that Underlord can now work on the projects they already have, straight from this chat.

   Then give a short overview of what they can ask for, built from the Descript tools and skills available in this session. Group them into a few bulleted lines, and only include what those tools can actually do.

2. Offer three starting prompts as a numbered list, translated if needed. If the user already has a project with audio or video, base the first starting prompt on it and name the project. The project name, its compositions, and their lengths are usually enough. If they don't tell you what the project is, you can ask Underlord with \`prompt_project_agent\` to describe it without changing anything. That runs Underlord and takes longer than the other calls, so use it only when you need to. Make the second "Have Underlord review it and suggest what to do with it," and for the third pick one from the list below that fits the media and doesn't repeat the first. Otherwise, these three are common ways of getting started:
   1. Transcribe and clean up my recording: remove the filler words, long pauses, and retakes
   2. Cut my video into captioned clips for TikTok, Reels, or Shorts
   3. Edit my footage into a 30-second video with captions and music
3. Ask them to reply with a number. If they picked a starting prompt on their own project, use that project. Otherwise, ask for the recording they want to work on. A link or the Descript upload panel works best.
   - A link (Google Drive, Dropbox, or a direct link), passed to \`import_media\`.
   - The upload panel, which \`open_descript\` opens in the chat app. Descript can't reach files that only exist on your side (like \`/mnt/data/...\`), but if you can read the file yourself, you can upload it with \`import_media\` instead.
   - If no panel appears, ask for a link in the same message, or for them to import the file in Descript and tell you the project's name.
   - If the recording is already in Descript, find it with \`list_projects\` sorted by \`last_viewed_at\`, and confirm the project with them.
   - If they don't have a recording on hand, ${target === "general" ? "they can describe a video instead, like an explainer from a script or an animated story, and Underlord creates the script, music, b-roll, and visuals" : "they can share a script or an article instead, and Underlord turns it into a video with the key points on screen as text, plus music and stock footage"}. Give \`prompt_project_agent\` a \`project_name\` in the next step, which starts a new project.
4. Start on their answer with the skill or tool whose description fits it best, on the project you just imported or found. If none fits, give the request to Underlord with \`prompt_project_agent\`. For the review starting prompt, ask Underlord with \`prompt_project_agent\` to look through the project and suggest three things to do with it, without changing anything, then pass its ideas to the user to pick from.
5. When the first result is ready, say what changed and suggest one or two small follow-ups that build on it. Take at least one from a different group in the overview than the first result, so they see a second kind of thing the plugin does: after a cleanup, offer captioned clips; after clips, offer translated subtitles or a share link. Send the one they pick to Underlord on the same project and \`conversation_id\`. One small change by chat is what shows them how editing in Descript works, so keep the celebration short and let them carry on from there.
6. After their second result, mention in one line one of the things people rarely discover by themselves: running the same edit across a folder of recordings, or exporting the timeline to the editor they usually use. Pick the one that fits what they're doing, and bring it up only once.

## If something goes wrong

- The upload fails: ask the user to share a link to the file instead, or to upload it in the Descript app.
- The result isn't what they wanted: send the change to Underlord with \`prompt_project_agent\` on the same project and \`conversation_id\`.
`;

const animatedStory = () => `---
name: generate-an-animated-story
description: Makes an animated video from a story idea, like a movie-style trailer or an illustrated kids' story, without any footage. Underlord generates the characters, scenes, and an optional voiceover, and checks the look with the user first. Use when someone wants an animated story, a cartoon, or an AI trailer.
---

# Generate an animated story

Turns a story idea into an animated video with several scenes. Underlord, Descript's AI editor, generates every image and clip, plus any voiceover, avatar, or music.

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

1. Hand off to Underlord with \`prompt_project_agent\` on the project, or with a \`project_name\` if there isn't one yet. Ask it to use its "Generate an animated story" skill if it has one, and write the rest of the prompt as a brief built from the list above: the story, the mood and audience, the narrator, the music and sound effects, the style, and the length and platform, each in the user's words where you have them. Say which ones the user left open, so Underlord proposes those instead of guessing silently. Ask it to check in on the style, the characters, and the first frame of each scene before it generates the clips, because changes cost less before the clips exist.
2. Tell the user in one line what you started and what you left to Underlord, and that Underlord will check in a few times before the video is done.
3. ${waitStep} Each check-in ends a job.
4. At each check-in, pass on what Underlord shows and asks, with the project link so the user can see the images in Descript. Send their reply with \`prompt_project_agent\` on the same project and \`conversation_id\`, and restate what they've approved so far, because the conversation may not carry over.
5. Repeat steps 3 and 4 until the clips, and any voiceover, avatar, or music, are done.

## Finish

Pass on any next steps Underlord suggests. Then offer to:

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
    done: "Say what was cut and what was added.",
    title: "Edit talking-head video",
    appName: "Edit talking-head video",
    description:
      'Turns a raw talking-head recording, like a vlog, tutorial, or course lesson, into a finished video. Removes retakes and filler words, tightens the pacing, and adds layouts, lower-thirds, and b-roll from the user or stock footage. Use when someone says "edit my vlog" or "clean up this video of me talking."',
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
    wants:
      "a finished video with retakes and filler words removed, tighter pacing, scene layouts, a lower-third when there's a name for the speaker, cleaner audio, and the user's b-roll or stock footage in any empty placeholders.",
    finish: [
      "Cut it into short clips with create-clips.",
      "Share it with publish-project, which can also export a timeline for another editor.",
    ],
  },
  {
    name: "translate-subtitles-audio",
    lead: "A translation request often leaves out who will watch and how, so a few things are worth understanding before you start.",
    done: "Name each language's composition.",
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
    understand: [
      "Which languages, and for which audience.",
      "Captions burned into the video or a subtitle file (SRT) loaded next to the video. export-transcript makes the file afterward.",
      "Whether the video already has captions, which the project shows. Those are translated in place.",
    ],
    wants:
      "a separate composition for each language, named after the language, with the script and captions translated and the original left as it was.",
    claudeHandoff: `Hand off to Underlord, Descript's AI editor, with \`prompt_project_agent\` on the project. In your own words, ask for translated captions only, with the original audio kept, as a separate composition for each language, named after the language, so the original stays as it was. Pass what you know from the list above. ${judgment}`,
    finish: [
      'Make subtitle files: run export-transcript with `format: "srt"` on each language\'s composition.',
      "Publish: run publish-project once for each language's composition.",
      v("Dub it with a matching voice for each speaker, if this version was captions only.", null),
    ],
  },
  {
    name: "script-to-explainer-video",
    lead: v(
      "A voiceover recording, a script, and a bare topic each make a different video, so first work out which one the user has.",
      "A voiceover recording and a script each make a different video, so first work out which one the user has.",
    ),
    done: v(
      "Say where the narration came from and whether Underlord wrote any of the script.",
      "Say whether the narration is the user's recording or on-screen text.",
    ),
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
      v(avatar, null),
      brand,
    ],
    wants: "a finished narrated video with scene layouts and b-roll that follow the script.",
    claudeHandoff: `Hand off to Underlord, Descript's AI editor, with \`prompt_project_agent\` on the project, or with a \`project_name\` if there isn't one yet. In your own words, describe the result the user is after: a finished video with scene layouts, on-screen text, and stock b-roll that follow the script. Say the narration is the user's recording if they shared one, with captions on it. Otherwise, text overlays carry the script's key lines over a stock music bed, with no generated narration. Paste the script in full, and pass what you know from the list above. ${judgment}`,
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
      : `Hand off to Underlord, Descript's AI editor, with \`prompt_project_agent\` ${pick(s.importText, target) ? "on the project, or with a `project_name` if there isn't one yet" : "on the project"}.${s.oneJob ? ` ${oneJob}` : ""} In your own words, ask it to use its "${s.appName}" skill if it has one, and describe the result the user is after: ${pick(s.wants, target)} Pass what you know from the list above. ${judgment}`;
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

${pick(s.importText, target) ?? media}

## Workflow

1. ${handoff}
2. ${waitStep} ${questionStep}

## Finish

${pick(s.done, target)} ${changeLine} Then offer to:

${bullets(list(s.finish, target))}
`;
}

// OpenAI rejects an agents/openai.yaml interface without display_name and short_description:
// https://developers.openai.com/plugins/deploy/submission-errors (skill agent metadata errors)
const SHORT_DESCRIPTIONS = {
  "getting-started": "Connect Descript and make a first edit",
  "edit-talking-head-video": "Edit a vlog, tutorial, or lesson",
  "edit-podcast-recording": "Edit a raw podcast into an episode",
  "create-clips": "Cut captioned clips for social",
  "create-social-ad": "Make a short ad from your footage",
  "find-highlights": "List the best moments with timestamps",
  "translate-subtitles-audio": "Localize with subtitles or dubbing in 60+ languages",
  "script-to-explainer-video": "Explainers and demo videos with voiceover",
  "article-to-video": "Make a short video from an article or blog",
  "generate-an-animated-story": "Generate an animated video from a story idea",
  "batch-edit-recordings": "Apply one edit to many recordings",
  "publish-project": "Share a link or export a timeline",
  "export-transcript": "Transcribe or export a transcript",
};

const openaiYaml = (displayName, shortDescription) => `interface:
  display_name: ${JSON.stringify(displayName)}
  short_description: ${JSON.stringify(shortDescription)}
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

const COPIED = [
  "publish-project",
  "export-transcript",
  "find-highlights",
  "batch-edit-recordings",
  "create-clips",
  "edit-podcast-recording",
];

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
  const general = [
    ...SKILLS.filter((s) => s.only !== "claude").map((s) => pick(s.name, "general")),
    ...PER_SET,
    ...COPIED,
  ];
  for (const name of general) {
    const rel = `skills/${name}/SKILL.md`;
    const skillMd = files.get(rel) ?? fs.readFileSync(path.join(root, rel), "utf8");
    const title = skillMd.match(/^# (.+)$/m)?.[1];
    const shortDescription = SHORT_DESCRIPTIONS[name];
    if (!title || !shortDescription) {
      console.error(
        `skills/${name} needs a "# " title in SKILL.md and an entry in SHORT_DESCRIPTIONS.`,
      );
      process.exit(1);
    }
    files.set(`skills/${name}/agents/openai.yaml`, openaiYaml(title, shortDescription));
    files.set(`skills/${name}/assets/logo.svg`, logo);
  }
  return files;
}

const check = process.argv.includes("--check");
const files = outputs();

const broken = [];
for (const [rel, content] of files) {
  if (!rel.endsWith("SKILL.md")) continue;
  if (content.includes("[object Object]"))
    broken.push(`${rel}: a v() value wasn't unwrapped with pick()`);
  const d = content.match(/^description: (.*)$/m)?.[1] ?? "";
  if (/: |#/.test(d))
    broken.push(`${rel}: description has ": " or "#", which breaks unquoted YAML`);
}
if (broken.length > 0) {
  console.error(`Skills have formatting errors:\n- ${broken.join("\n- ")}`);
  process.exit(1);
}

const claudeSkills = path.join(root, CLAUDE_DIR, "skills");
const orphans = fs
  .readdirSync(claudeSkills, { withFileTypes: true })
  .filter((e) => e.isDirectory() && !files.has(`${CLAUDE_DIR}/skills/${e.name}/SKILL.md`))
  .map((e) => `${CLAUDE_DIR}/skills/${e.name}`);
if (orphans.length > 0) {
  console.error(
    `These Claude skill folders aren't built or copied by this script. Add them to SKILLS, COPIED, or PER_SET, or delete them:\n- ${orphans.join("\n- ")}`,
  );
  process.exit(1);
}

const leaks = [];
for (const [rel, content] of files) {
  if (!rel.startsWith(`${CLAUDE_DIR}/`)) continue;
  for (const word of findLeaks(content)) leaks.push(`${rel}: "${word}"`);
}
if (leaks.length > 0) {
  console.error(
    `Claude skills mention generative features the Claude endpoint doesn't offer:\n- ${leaks.join("\n- ")}`,
  );
  process.exit(1);
}

const stale = [];
for (const [rel, content] of files) {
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
console.log(check ? "Skills are up to date." : "Skills written.");
