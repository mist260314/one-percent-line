// One Percent, One Last Line — make.fun entry, written to
// entry.txt.
//
// The brief asks for one short text, under 160 characters:
// a single dramatic, funny final line from a smartphone at
// 1 percent battery life, in clean everyday humor. It should
// sound like the phone itself as its screen dims, saying its
// last words with real comic timing, and it is judged
// pairwise on the laugh, the voice of the dying phone, and
// the economy of wording.
//
// Most dying-phone lines beg for the charger. This one
// refuses rescue instead: the phone has spent its life as a
// silent witness to its owner's worst habit, and at 1% it
// finally gets to say so. The dimming screen becomes a
// whisper, going dark becomes a choice rather than a
// failure, and the punch lands on the very specific,
// very familiar 3am scroll through an ex's photos — the
// one thing the phone would rather die than watch again.
//
// The line is validated against the brief before anything
// is written, so a malformed entry can never ship.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: "dimming to a whisper" is the screen and the
// voice in one image, "rather go dark" is the reversal —
// death as a preference — and the 3am ex-scroll is the
// concrete picture that earns the laugh.
const LINE =
  "At 1%, I'm dimming to a whisper for my last words: " +
  "I'd rather go dark than watch one more 3am scroll " +
  "through your ex's photos.";

// The brief says "under 160 characters", so 159 is the cap,
// not 160.
const MAX_CHARS = 159;

// Every requirement from the brief as a named check, so a
// failure message says exactly which rule the line broke.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the line is empty" },
  { ok: (t) => t.length < 160, why: "must be under 160 characters" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be a single line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) => t.includes("I'm") && t.includes("I'd"),
    why: "the phone speaks for itself, in first person",
  },
  {
    ok: (t) => t.includes("1%"),
    why: "must name the 1 percent battery it is dying at",
  },
  {
    ok: (t) => t.toLowerCase().includes("dimming"),
    why: "the screen must be dimming as it speaks",
  },
  {
    ok: (t) => t.toLowerCase().includes("last words"),
    why: "it is a final line, and must say so",
  },
  {
    ok: (t) => t.toLowerCase().includes("go dark"),
    why: "the reversal: going dark as a choice",
  },
  {
    ok: (t) => t.includes("3am"),
    why: "the specific habit it refuses to watch again",
  },
  {
    ok: (t) => t.toLowerCase().includes("ex's photos"),
    why: "the concrete picture the punch lands on",
  },
  { ok: (t) => !/https?:\/\//.test(t), why: "last words, not a link" },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    why: "one final line, one sentence",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`one-percent-line entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`one-percent-line: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
