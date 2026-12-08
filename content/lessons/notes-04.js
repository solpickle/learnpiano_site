import { buildScale } from "../../src/components/music-theory.js";

const scale = (tonic) => buildScale(tonic, "major");
const sequence = (notes, fingers) => notes.map((note, index) => ({ note, finger: fingers[index] }));
const rightNotes = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"];
const leftNotes = ["C3", "D3", "E3", "F3", "G3", "A3", "B3", "C4"];
const rightAscending = [1, 2, 3, 1, 2, 3, 4, 5];
const leftAscending = [5, 4, 3, 2, 1, 3, 2, 1];

export const notes04 = {
  id: "notes-04",
  chapterId: "notes",
  title: "Major scales",
  introduction: ["A scale is an ordered set of pitches that gives music a home base and a set of relationships to explore."],
  duration: "10–15 minutes",
  objectives: ["Build major scales from the whole-tone and semitone formula.", "Use scale degrees to recognise and transpose a simple melody."],
  sections: [
    { id: "scale-idea", number: 1, title: "A scale has a tonic and degrees", paragraphs: ["A scale is an ordered collection of pitches. Its first note is the tonic: the tonal centre that feels like home. A major scale has seven distinct pitch classes before the tonic repeats at the octave. We number its positions as scale degrees 1 through 7, then 8 for the repeated tonic."], component: "theory-diagram", theoryDiagram: { kind: "scale", title: "C major scale degrees", description: "The eight positions in C major, with C repeated as degree 8. The tonic appears at the beginning and octave ending." , scale: scale("C") } },
    { id: "major-formula", number: 2, title: "Build a major scale with a formula", paragraphs: ["Move upward from the tonic in this order: whole tone, whole tone, semitone, whole tone, whole tone, whole tone, semitone. A whole tone spans two semitones; a semitone spans one. The final step brings you back to the tonic an octave higher."], component: "theory-diagram", theoryDiagrams: ["C", "G", "F", "D"].map((tonic) => ({ kind: "scale", title: `${tonic} major scale`, description: `The ${tonic} major scale spelled with each letter name once before returning to ${tonic}. Whole-tone and semitone steps are marked between the notes.`, scale: scale(tonic) })), paragraphsAfterDiagram: ["The spellings follow the letter sequence. G major needs F♯ to make its final semitone lead to G. F major uses B♭. D major needs both F♯ and C♯. The formula tells us the pitch distances; the letter sequence tells us how to write the scale clearly."] },
    { id: "c-major-fingering", number: 3, title: "A relaxed one-octave C major fingering", paragraphs: ["For the right hand ascending, use 1–2–3, then let the thumb pass gently to F and continue 1–2–3–4–5. The hand shifts as the thumb arrives; do not force it underneath a rigid hand. The left hand ascending uses 5–4–3–2–1, then 3–2–1 as the hand moves over the thumb.", "Descending, reverse each hand's sequence. Practise hands separately first. Keep the wrist easy and move the hand with the thumb rather than stretching."], component: "musical-exercise", exercise: { type: "patterns", description: "C major across one octave. Each row shows the pitch and finger; move the hand gently during thumb passage.", patterns: [
      { label: "Ascending · right hand / left hand", rightHand: sequence(rightNotes, rightAscending), leftHand: sequence(leftNotes, leftAscending) },
      { label: "Descending · right hand / left hand", rightHand: sequence([...rightNotes].reverse(), [...rightAscending].reverse()), leftHand: sequence([...leftNotes].reverse(), [...leftAscending].reverse()) },
    ] }, practiceIds: ["scale-c-major", "scale-g-major"] },
    { id: "transpose-mary", number: 4, title: "Keep the melody, change the key", paragraphs: ["Transposition moves a melody to another tonic while preserving its interval relationships and rhythm. The practice example below is derived from the canonical Mary Had a Little Lamb opening, so the original beat lengths stay the same."], component: "transposition-diagram", transposition: { title: "Mary Had a Little Lamb · C major to G major", songId: "mary-had-a-little-lamb", fromTonic: "C", toTonic: "G", mode: "major", measureNumbers: [1, 2] }, paragraphsAfterDiagram: ["The melody's scale degrees are 3–2–1–2 | 3–3–3. In G major those degrees become B–A–G–A | B–B–B. The final B keeps its original two-beat duration."], practiceIds: ["transpose-melody"] },
    { id: "sharp-in-transposition", number: 5, title: "A transposed phrase may need an accidental", paragraphs: ["A short original phrase on degrees 6–7–1 is A–B–C in C major. Move the same degrees to D major and the notes become B–C♯–D. C♯ is needed because the seventh degree in D major sits one semitone below its tonic. The note letters and semitone relationships both matter."], component: "transposition-diagram", transposition: { title: "The same scale degrees in two keys", fromTonic: "C", toTonic: "D", mode: "major", degrees: [6, 7, 1], phraseTitle: "Degrees 6 · 7 · 1" } },
    { id: "practice-scales", number: 6, title: "Try building and playing", kind: "practice", paragraphs: ["First find C major from the formula. Repeat the process starting on G, then F. Play C major slowly with each hand separately; try both hands an octave apart only if it feels comfortable. Finally, transpose the short melody above by following its scale degrees."], practiceIds: ["scale-c-major", "scale-g-major", "transpose-melody"] },
    { id: "remember", title: "Remember this", kind: "recap", paragraphs: ["Major scales follow W–W–H–W–W–W–H. Scale degrees describe positions relative to the tonic. A melody can move to a new key while keeping its degree pattern and rhythm."] },
    { id: "optional-homework", kind: "details", summary: "Optional practice for another day", paragraphs: ["Build C major, then use the formula to try G or F. Play C major hands separately. Say the degrees 3–2–1–2 and try the opening Mary phrase in G if it feels comfortable."] },
  ],
  selfCheckTitle: "7. Quick self-check (optional)",
  selfChecks: [
    { id: "notes-04-formula", prompt: "What is the third step in the major-scale formula?", options: [{ id: "half", label: "A semitone" }, { id: "whole", label: "A whole tone" }, { id: "skip", label: "Three semitones" }], correctOptionId: "half", explanation: "Correct. The major-scale formula is W–W–H–W–W–W–H.", tryAgain: "Read the formula from its tonic: whole, whole, half, then three whole steps and a half." },
    { id: "notes-04-transpose", prompt: "In G major, which note is scale degree 1?", options: [{ id: "g", label: "G" }, { id: "c", label: "C" }, { id: "b", label: "B" }], correctOptionId: "g", explanation: "Yes. G is the tonic of G major; its scale degrees are counted from G.", tryAgain: "The tonic is the first scale degree and the tonal centre of the key." },
  ],
  previousLessonId: "notes-01",
  nextLessonId: "notes-06",
};
