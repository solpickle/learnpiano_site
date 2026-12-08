import { getEnharmonicPairs, getIntervalQuality } from "../../src/components/music-theory.js";

const intervalExamples = [
  { from: "C", to: "C", number: 1, semitones: 0 },
  { from: "C", to: "D♭", number: 2, semitones: 1 },
  { from: "C", to: "D", number: 2, semitones: 2 },
  { from: "C", to: "E♭", number: 3, semitones: 3 },
  { from: "C", to: "E", number: 3, semitones: 4 },
  { from: "C", to: "F", number: 4, semitones: 5 },
  { from: "C", to: "G", number: 5, semitones: 7 },
  { from: "C", to: "A", number: 6, semitones: 9 },
  { from: "C", to: "B", number: 7, semitones: 11 },
  { from: "C", to: "C′", number: 8, semitones: 12 },
].map(({ from, to, number, semitones }) => ({ from, to, name: getIntervalQuality(number, semitones), semitones }));

export const notes01 = {
  id: "notes-01",
  chapterId: "notes",
  title: "Distance between notes",
  introduction: ["The keys on a piano are close neighbours, but the distances between them have names and useful patterns."],
  duration: "8–12 minutes",
  objectives: ["Recognise semitones, whole tones, accidentals and common intervals.", "Connect written pitch relationships with nearby physical keys."],
  sections: [
    { id: "semitone-whole-tone", number: 1, title: "Semitones and whole tones", paragraphs: ["A semitone is the distance from one piano key to the next, whether the two keys are white, black, or one of each. C to C♯ is one semitone. A whole tone contains two semitones, so C to D spans the C♯ key in between.", "E to F and B to C are also semitones. These pairs are neighbouring white keys because there is no black key between them."], component: "theory-diagram", theoryDiagram: { kind: "keyboard-distance", title: "Semitone and whole-tone distances on the keyboard", description: "A correctly ordered C-to-C keyboard. C and C sharp are neighbouring key centers one semitone apart; C to D spans two semitones, one whole tone. The E-F and B-C white-key pairs are also adjacent." }, practiceIds: ["interval-half-steps"] },
    { id: "sharps-flats", number: 2, title: "Sharps, flats and natural signs", paragraphs: ["A sharp raises a written pitch by one semitone. A flat lowers it by one semitone. A natural sign cancels an applicable sharp or flat, including one supplied by the key signature or an earlier accidental in that measure.", "A sharp or flat describes a pitch change; it does not promise that the piano key is black. E♯ shares a key with F, B♯ with C, C♭ with B, and F♭ with E. Their written names depend on the musical spelling."], component: "theory-diagram", theoryDiagram: { kind: "enharmonic", title: "Enharmonic spellings on an equal-tempered keyboard", description: "Five pairs of different written note names that sound at the same pitch and use the same physical key on a standard equal-tempered piano.", items: getEnharmonicPairs() }, practiceIds: ["interval-half-steps"] },
    { id: "intervals", number: 3, title: "Intervals describe relationships", paragraphs: ["An interval is the distance between two pitches. Count letter names inclusively to find its number: C–D is a second (C, D), and C–E is a third (C, D, E). The interval number and its semitone distance are different pieces of information.", "C–E is a third spanning four semitones. C–E♭ is still a third, but it spans three. Notes heard one after another form a melodic interval; notes heard at the same time form a harmonic interval. Seconds through sevenths name the letter span; an octave returns to the same letter at a higher pitch."], component: "theory-diagram", theoryDiagram: { kind: "intervals", title: "Common intervals measured from C", description: "Examples distinguish interval names from chromatic distance in semitones. C to E and C to E flat are both thirds, but their semitone distances differ.", items: intervalExamples }, practiceIds: ["interval-half-steps"] },
    { id: "try-intervals", number: 4, title: "Explore the distance with your hand", paragraphs: ["On your piano, play C and the key immediately above it, then move back down. Try C to D by passing over the key between them. From C, compare the sound of E♭ and E, then try F, G and the C one octave higher.", "Here is a short original route: C–D moves by a step, D–F skips a letter, and F–E moves down by a step. After this route, find the C one octave above your starting C. Listen to how the sizes differ; no speed or score is needed."], component: "musical-exercise", exercise: { type: "patterns", description: "A small original route with steps and skips. Name the interval as you play each new key.", patterns: [{ label: "Right hand · C4 to G4", rightHand: [["C4", 1], ["D4", 2], ["F4", 4], ["E4", 3], ["G4", 5]].map(([note, finger]) => ({ note, finger })), leftHand: [["C3", 5], ["D3", 4], ["F3", 2], ["E3", 3], ["G3", 1]].map(([note, finger]) => ({ note, finger })) }] }, practiceIds: ["interval-half-steps"] },
    { id: "remember", title: "Remember this", kind: "recap", paragraphs: ["A semitone is one adjacent key; a whole tone is two semitones. Intervals name the relationship between pitches: count letters for the interval number, then use semitones to describe its size."] },
    { id: "practice", title: "Try on your piano", kind: "practice", paragraphs: ["Explore a few distances slowly with either hand. If a key name feels unfamiliar, return to the keyboard and find it by its neighbours."], practiceIds: ["interval-half-steps"] },
    { id: "optional-homework", kind: "details", summary: "Optional practice for another day", paragraphs: ["Choose one starting key. Find the key a semitone above and below, then the keys a whole tone away. Play C–E♭ and C–E, then make a short melody with one step and one skip."] },
  ],
  selfCheckTitle: "5. Quick self-check (optional)",
  selfChecks: [
    { id: "notes-01-semitone", prompt: "How far apart are adjacent piano keys?", options: [{ id: "one", label: "One semitone" }, { id: "two", label: "One whole tone" }, { id: "octave", label: "One octave" }], correctOptionId: "one", explanation: "Yes. Any pair of neighbouring piano keys is one semitone apart.", tryAgain: "A whole tone contains two semitones, so it covers one key in between." },
    { id: "notes-01-third", prompt: "C to E♭ is a third spanning how many semitones?", options: [{ id: "three", label: "Three semitones" }, { id: "four", label: "Four semitones" }, { id: "two", label: "Two semitones" }], correctOptionId: "three", explanation: "Correct. C–D–E counts three letter names, while C to E♭ spans three semitones.", tryAgain: "Count the letter names for the interval number, then count key-to-key moves for semitones." },
  ],
  previousLessonId: "keyboard-06",
  nextLessonId: "notes-04",
};
