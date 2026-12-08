const maryMeasures = [
  ["E", "D", "C", "D"],
  ["E", "E", { note: "E", beats: 2 }],
  ["D", "D", { note: "D", beats: 2 }],
  ["E", "G", { note: "G", beats: 2 }],
  ["E", "D", "C", "D"],
  ["E", "E", "E", "E"],
  ["D", "D", "E", "D"],
  [{ note: "C", beats: 4 }],
];

const hotCrossMeasures = [
  [{ note: "E", beats: 2 }, { note: "D", beats: 2 }],
  [{ note: "C", beats: 4 }],
  ["C", "C", "C", "C"],
  ["D", "D", "D", "D"],
  [{ note: "E", beats: 2 }, { note: "D", beats: 2 }],
  [{ note: "C", beats: 4 }],
];

const toMeasures = (measures) => measures.map((events, index) => ({
  number: index + 1,
  events: events.map((event) => typeof event === "string" ? { note: event, beats: 1 } : { ...event }),
}));

export const maryHadALittleLamb = Object.freeze({
  id: "mary-had-a-little-lamb",
  title: "Mary Had a Little Lamb",
  version: "Simple beginner arrangement in C major, 4/4",
  timeSignature: [4, 4],
  phrases: [
    { title: "Phrase 1 · Measures 1–2", measureNumbers: [1, 2] },
    { title: "Phrase 2 · Measures 3–4", measureNumbers: [3, 4] },
    { title: "Phrase 3 · Measures 5–6", measureNumbers: [5, 6] },
    { title: "Phrase 4 · Measures 7–8", measureNumbers: [7, 8] },
  ],
  measures: toMeasures(maryMeasures),
});

export const hotCrossBuns = Object.freeze({
  id: "hot-cross-buns",
  title: "Hot Cross Buns",
  version: "Simplified six-measure beginner arrangement in C major, 4/4",
  timeSignature: [4, 4],
  phrases: [
    { title: "Phrase 1 · Measures 1–2", measureNumbers: [1, 2] },
    { title: "Phrase 2 · Measures 3–4", measureNumbers: [3, 4] },
    { title: "Phrase 3 · Measures 5–6", measureNumbers: [5, 6] },
  ],
  measures: toMeasures(hotCrossMeasures),
});

const odeToJoyMeasures = [
  ["E", "E", "F", "G"],
  ["G", "F", "E", "D"],
  ["C", "C", "D", "E"],
  [{ note: "E", beats: 2 }, { note: "D", beats: 2 }],
  ["E", "E", "F", "G"],
  ["G", "F", "E", "D"],
  ["C", "C", "D", "E"],
  [{ note: "D", beats: 2 }, { note: "C", beats: 2 }],
];

export const odeToJoy = Object.freeze({
  id: "ode-to-joy",
  title: "Ode to Joy",
  version: "Simplified beginner melody in C major, 4/4",
  timeSignature: [4, 4],
  phrases: [
    { title: "Phrase 1 · Measures 1–4", measureNumbers: [1, 2, 3, 4] },
    { title: "Phrase 2 · Measures 5–8", measureNumbers: [5, 6, 7, 8] },
  ],
  measures: toMeasures(odeToJoyMeasures),
});

const twinkleMeasures = [
  [
    { note: "C", beats: 1, fingers: { right: 1, left: 5 } },
    { note: "C", beats: 1, fingers: { right: 1, left: 5 } },
    { note: "G", beats: 1, fingers: { right: 5, left: 1 } },
    { note: "G", beats: 1, fingers: { right: 5, left: 1 } },
  ],
  [
    { note: "A", beats: 1, fingers: { right: 5, left: 1 } },
    { note: "A", beats: 1, fingers: { right: 5, left: 1 } },
    { note: "G", beats: 2, fingers: { right: 4, left: 2 } },
  ],
];

export const twinkleTwinkle = Object.freeze({
  id: "twinkle-twinkle-little-star",
  title: "Twinkle, Twinkle, Little Star",
  version: "Opening two-measure C-major excerpt, 4/4",
  timeSignature: [4, 4],
  phrases: [{ title: "Opening phrase · Measures 1–2", measureNumbers: [1, 2] }],
  measures: toMeasures(twinkleMeasures),
});

export const songs = Object.freeze({
  [maryHadALittleLamb.id]: maryHadALittleLamb,
  [hotCrossBuns.id]: hotCrossBuns,
  [odeToJoy.id]: odeToJoy,
  [twinkleTwinkle.id]: twinkleTwinkle,
});

export const getSong = (id) => songs[id];
