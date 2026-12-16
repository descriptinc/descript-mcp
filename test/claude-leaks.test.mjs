import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { findLeaks } from "../scripts/claude-leaks.mjs";

describe("findLeaks", () => {
  const leaks = [
    "Ask Underlord to dub it into Spanish.",
    "Use Overdub to fix the line.",
    "Add an avatar presenter.",
    "Clone their voice for the intro.",
    "Use voice cloning for the narration.",
    "Read the script with TTS.",
    "Turn it into speech with text to speech.",
    "Fix the lip sync on the dub.",
    "Make an animated story.",
    "Add AI images between the scenes.",
    "Underlord generates images for each scene.",
    "Add generated narration.",
    "Generate b-roll for the intro.",
    "Add AI-generated music.",
    "Use an AI voice for the narration.",
    "Underlord can dub it here or in the Descript app.",
  ];
  for (const text of leaks) {
    it(`flags: ${text}`, () => assert.notDeepEqual(findLeaks(text), []));
  }

  const allowed = [
    "An AI voiceover is available in the Descript app, not through this Claude connector.",
    "The user can add one later in the Descript app.",
    "Text overlays carry the script's key lines, with no generated narration.",
    "Add captions and stock b-roll.",
    "Remove filler words and long pauses.",
  ];
  for (const text of allowed) {
    it(`allows: ${text}`, () => assert.deepEqual(findLeaks(text), []));
  }
});
