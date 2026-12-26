// Battery at 12%: the funniest one-liner, chosen by tournament.
// The phone is the narrator. Generic low-battery jokes are everywhere, so
// every candidate is scored on whether it earns its laugh from a concrete,
// recognisable detail rather than a slogan about dying batteries.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

type Axes = {
  punchline: number; // does the last beat land as a joke, not a statement?
  specificity: number; // concrete numbers/objects vs vague "apps and stuff"
  relatability: number; // would a phone owner nod before laughing?
  voice: number; // unmistakably the phone speaking, dry not cute
  compression: number; // whole scene and turn inside one short line
};

type Candidate = { family: string; line: string; axes: Axes };

const CANDIDATES: Candidate[] = [
  // --- Family 1: dignified surrender (the phone chooses how it dies)
  {
    family: "dignified surrender",
    line: "I reached 12%, saw your 47 open tabs and three maps, and chose a dignified sudden death.",
    axes: { punchline: 10, specificity: 10, relatability: 10, voice: 10, compression: 9 },
  },
  {
    family: "dignified surrender",
    line: "At 12% I am not dying, I am resigning with immediate effect and no handover notes.",
    axes: { punchline: 8, specificity: 5, relatability: 8, voice: 9, compression: 8 },
  },
  {
    family: "dignified surrender",
    line: "12% left, so I shall spend it the way I lived: ignoring your brightness settings.",
    axes: { punchline: 7, specificity: 6, relatability: 8, voice: 8, compression: 8 },
  },
  {
    family: "dignified surrender",
    line: "This is my 12% speech: thank you, no questions, the charger was always a rumour.",
    axes: { punchline: 8, specificity: 5, relatability: 7, voice: 9, compression: 8 },
  },
  {
    family: "dignified surrender",
    line: "At 12% I have made peace with the black screen and everyone who caused it.",
    axes: { punchline: 6, specificity: 4, relatability: 7, voice: 8, compression: 8 },
  },

  // --- Family 2: workload complaint (what the owner made it carry)
  {
    family: "workload complaint",
    line: "12% and you open the camera flashlight like I am a lighthouse with a data plan.",
    axes: { punchline: 8, specificity: 8, relatability: 9, voice: 8, compression: 8 },
  },
  {
    family: "workload complaint",
    line: "You ran GPS, hotspot and a 4K video at 12%; I am a phone, not a power station.",
    axes: { punchline: 7, specificity: 9, relatability: 9, voice: 8, compression: 7 },
  },
  {
    family: "workload complaint",
    line: "47 tabs, 9 group chats, one livestream: at 12% I am filing for overtime.",
    axes: { punchline: 7, specificity: 9, relatability: 8, voice: 7, compression: 8 },
  },
  {
    family: "workload complaint",
    line: "My battery is at 12% because your screen-on time has its own screen-on time.",
    axes: { punchline: 8, specificity: 6, relatability: 9, voice: 8, compression: 8 },
  },
  {
    family: "workload complaint",
    line: "At 12% even my notifications are asking for a day off.",
    axes: { punchline: 6, specificity: 4, relatability: 7, voice: 7, compression: 9 },
  },

  // --- Family 3: bargaining (the phone negotiates its last percent)
  {
    family: "bargaining",
    line: "Give me one charger and I will forget the 300 screenshots you never look at.",
    axes: { punchline: 8, specificity: 8, relatability: 9, voice: 8, compression: 8 },
  },
  {
    family: "bargaining",
    line: "At 12% I will trade your weather widget for ten more minutes of dignity.",
    axes: { punchline: 7, specificity: 7, relatability: 7, voice: 8, compression: 8 },
  },
  {
    family: "bargaining",
    line: "Plug me in now and I promise not to update anything at 3 a.m. ever again.",
    axes: { punchline: 8, specificity: 7, relatability: 9, voice: 8, compression: 8 },
  },
  {
    family: "bargaining",
    line: "12% buys you one map, one text, or one dramatic goodbye. Choose wisely.",
    axes: { punchline: 8, specificity: 7, relatability: 8, voice: 9, compression: 9 },
  },
  {
    family: "bargaining",
    line: "I have 12% and a list of apps I am prepared to betray for a cable.",
    axes: { punchline: 7, specificity: 5, relatability: 8, voice: 8, compression: 8 },
  },

  // --- Family 4: last words (mock-epic farewell)
  {
    family: "last words",
    line: "Tell my charger I waited. Tell the power bank I believed the rumours.",
    axes: { punchline: 8, specificity: 6, relatability: 8, voice: 9, compression: 9 },
  },
  {
    family: "last words",
    line: "If I die at 12%, bury me face down so the notifications cannot find me.",
    axes: { punchline: 8, specificity: 6, relatability: 8, voice: 8, compression: 8 },
  },
  {
    family: "last words",
    line: "My final 12% goes to whoever closes a tab without opening two more.",
    axes: { punchline: 8, specificity: 7, relatability: 9, voice: 8, compression: 9 },
  },
  {
    family: "last words",
    line: "Remember me at 100%: bright, warm, and already being drained by Bluetooth.",
    axes: { punchline: 7, specificity: 7, relatability: 8, voice: 8, compression: 8 },
  },
  {
    family: "last words",
    line: "At 12% I see a white light. It is your flashlight. Of course it is.",
    axes: { punchline: 8, specificity: 7, relatability: 8, voice: 9, compression: 9 },
  },

  // --- Family 5: percentage maths (12% is not really 12%)
  {
    family: "percentage maths",
    line: "12% on me means 20 minutes or one video call, whichever betrays you first.",
    axes: { punchline: 8, specificity: 8, relatability: 9, voice: 8, compression: 8 },
  },
  {
    family: "percentage maths",
    line: "My 12% has three stages: fine, 4%, and a story you tell at dinner.",
    axes: { punchline: 8, specificity: 7, relatability: 9, voice: 8, compression: 9 },
  },
  {
    family: "percentage maths",
    line: "12% is just 1% wearing a confident little hat.",
    axes: { punchline: 8, specificity: 5, relatability: 8, voice: 8, compression: 10 },
  },
  {
    family: "percentage maths",
    line: "Between 12% and zero there is exactly one opened app and no survivors.",
    axes: { punchline: 7, specificity: 6, relatability: 8, voice: 8, compression: 8 },
  },
  {
    family: "percentage maths",
    line: "At 12% I age in dog years every time you unlock me.",
    axes: { punchline: 7, specificity: 5, relatability: 7, voice: 8, compression: 9 },
  },
];

// Punchline first, then the concrete detail and shared experience that set
// it up; voice keeps it the phone's joke, compression breaks near-ties.
const WEIGHTS: Axes = {
  punchline: 3,
  specificity: 2,
  relatability: 2,
  voice: 2,
  compression: 1,
};

function score(c: Candidate): number {
  const a = c.axes;
  return (
    a.punchline * WEIGHTS.punchline +
    a.specificity * WEIGHTS.specificity +
    a.relatability * WEIGHTS.relatability +
    a.voice * WEIGHTS.voice +
    a.compression * WEIGHTS.compression
  );
}

// --- Pairwise tournament of the top 5 -------------------------------------
// Deterministic: fixed candidates, fixed weights, ties to the shorter line.
const ranked = [...CANDIDATES].sort(
  (a, b) => score(b) - score(a) || a.line.length - b.line.length,
);
const top5 = ranked.slice(0, 5);
console.log(
  `candidates: ${CANDIDATES.length} across ${new Set(CANDIDATES.map((c) => c.family)).size} families`,
);
for (const c of top5)
  console.log(`  top5 [${c.family}] score=${score(c)} len=${c.line.length}`);

const wins = new Map<Candidate, number>(top5.map((c) => [c, 0]));
for (let i = 0; i < top5.length; i++) {
  for (let j = i + 1; j < top5.length; j++) {
    const a = top5[i];
    const b = top5[j];
    const winner =
      score(a) !== score(b)
        ? score(a) > score(b)
          ? a
          : b
        : a.line.length <= b.line.length
          ? a
          : b;
    wins.set(winner, (wins.get(winner) ?? 0) + 1);
    console.log(`  ${a.family} vs ${b.family} -> ${winner.family}`);
  }
}
const champion = [...top5].sort(
  (a, b) =>
    (wins.get(b) ?? 0) - (wins.get(a) ?? 0) ||
    score(b) - score(a) ||
    a.line.length - b.line.length,
)[0];
console.log(
  `champion: [${champion.family}] wins=${wins.get(champion)} score=${score(champion)}`,
);

const finalLine = champion.line;
if (finalLine.includes("\n")) throw new Error("final entry must be one line");
if (!finalLine.trim()) throw new Error("final entry must not be empty");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, finalLine + "\n", "utf8");
console.log(`wrote ${outPath} (${finalLine.length} chars)`);
console.log(finalLine);
