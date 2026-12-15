// Descript's Claude endpoint doesn't generate images, video, music, voices, avatars,
// or dubbed audio, so the Claude skill set mustn't offer them.

const BANNED =
  /\b(dub\w*|overdub\w*|avatars?|ai voices?|voice ?clon\w*|clon(e|ed|ing) (a |the |their )?voice|tts|text[- ]to[- ](speech|video|image)|lip[- ]?sync\w*|animated stor(y|ies)|ai[- ]generated|ai[- ](images?|video|music|voices?|voiceovers?|narration|illustrations?)|generat\w*)/gi;

// A skill may point the user to a generative feature in the Descript app, and may
// say that a video has no generated narration.
const ALLOWED = [
  /[^.\n]*\b(is available|can be added|can add (it|one|them) later) in the Descript app[^.\n]*\./gi,
  /\bno generated narration\b/gi,
];

export function findLeaks(text) {
  const body = ALLOWED.reduce((t, re) => t.replace(re, ""), text);
  return [...body.matchAll(BANNED)].map((m) => m[0]);
}
