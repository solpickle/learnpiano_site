import { buildScale } from "../../src/components/music-theory.js";

const minorScale = (tonic) => buildScale(tonic, "natural-minor");
const leftNotes = ["A3", "B3", "C4", "D4", "E4", "F4", "G4", "A4"];
const rightNotes = ["A4", "B4", "C5", "D5", "E5", "F5", "G5", "A5"];
const fingers = [5, 4, 3, 2, 1, 3, 2, 1];
const sequence = (pitchList, fingerList) => pitchList.map((note, index) => ({ note, finger: fingerList[index] }));

export const notes06 = {
  id: "notes-06",
  chapterId: "notes",
  title: "Minor scales",
  introduction: ["Minor scales use another clear interval pattern. Their sound comes from pitch relationships and musical context, not from one fixed emotion."],
  duration: "10–15 minutes",
  objectives: ["Build natural minor scales from their whole-tone and semitone formula.", "Compare parallel and relative major/minor keys."],
  sections: [
    { id: "natural-minor-formula", number: 1, title: "The natural minor pattern", paragraphs: ["Natural minor follows W–H–W–W–H–W–W. Starting on A and applying the formula gives A–B–C–D–E–F–G–A. The same pattern produces E natural minor and C natural minor, with their own necessary sharps and flats."], component: "theory-diagram", theoryDiagrams: ["A", "E", "C"].map((tonic) => ({ kind: "scale", title: `${tonic} natural minor`, description: `The ${tonic} natural minor scale derived from whole-tone and semitone steps, with each letter name used once.`, scale: minorScale(tonic) })) },
    { id: "parallel-scales", number: 2, title: "Parallel major and minor", paragraphs: ["Parallel keys share the same tonic but use different scale patterns. Compare C major with C natural minor: E becomes E♭, A becomes A♭, and B becomes B♭. The lowered third is especially important to the major/minor distinction; the sixth and seventh also change the complete pattern."], component: "theory-diagram", theoryDiagram: { kind: "scale-comparison", title: "Parallel C major and C natural minor", description: "C major and C natural minor begin and end on C. The minor row lowers scale degrees 3, 6, and 7 while retaining the same tonic.", major: buildScale("C", "major"), minor: minorScale("C") } },
    { id: "relative-keys", number: 3, title: "Relative major and minor", paragraphs: ["Relative major and natural minor use the same seven pitch classes, but start and settle on different tonics. A relative minor tonic is scale degree 6 of its major key. C major and A minor share white-key notes; G major and E minor share the pitch classes G, A, B, C, D, E, and F♯.", "Sharing notes does not mean a piece has the same tonal centre. Listen for which pitch feels like home."], component: "theory-diagram", theoryDiagram: { kind: "scale-comparison", title: "Relative G major and E natural minor", description: "G major and its relative E natural minor share the same pitch classes, but their different tonic notes change the interval order and tonal centre.", major: buildScale("G", "major"), minor: minorScale("E") } },
    { id: "musical-character", number: 4, title: "Hear a different centre", paragraphs: ["Try the same simple degree pattern in C major and C natural minor. It is an original short phrase, not a claim that one scale must sound happy or sad. Tempo, rhythm, harmony, phrasing, register, and context all shape musical character."], component: "transposition-diagram", transposition: { title: "One degree pattern, two C scales", fromTonic: "C", toTonic: "C", fromMode: "major", toMode: "natural-minor", degrees: [1, 2, 3, 5, 3, 2, 1], phraseTitle: "Scale degrees 1 · 2 · 3 · 5 · 3 · 2 · 1" } },
    { id: "a-minor-fingering", number: 5, title: "Play A natural minor", paragraphs: ["The A natural minor fingering below is a verified one-octave route. The right thumb begins on A4 and passes after C5; the left thumb begins on A3 and passes after C4. Let the hand move smoothly instead of pushing the thumb under a fixed palm.", "Play each hand separately. Then compare A natural minor with C major: the pitches overlap, but A now feels like the starting and resting note."], component: "musical-exercise", exercise: { type: "patterns", description: "A natural minor, one octave ascending and descending. The LH/RH fingers are shown for each pitch.", patterns: [
      { label: "Ascending · right hand / left hand", rightHand: sequence(rightNotes, [1, 2, 3, 1, 2, 3, 4, 5]), leftHand: sequence(leftNotes, fingers) },
      { label: "Descending · right hand / left hand", rightHand: sequence([...rightNotes].reverse(), [1, 2, 3, 1, 2, 3, 4, 5].reverse()), leftHand: sequence([...leftNotes].reverse(), [...fingers].reverse()) },
    ] }, practiceIds: ["scale-a-minor"] },
    { id: "create-minor-phrase", number: 6, title: "Try it on your piano", kind: "practice", paragraphs: ["Play A natural minor slowly, hands separately. Find the C that is its relative major, then return to A and listen for the different home note. Compare the C-major and C-minor degree phrase, then make a short phrase of your own in A minor."], practiceIds: ["scale-a-minor", "construct-scales"] },
    { id: "remember", title: "Remember this", kind: "recap", paragraphs: ["Natural minor follows W–H–W–W–H–W–W. Parallel keys share a tonic and change scale degrees; relative keys share pitch classes but have different tonics. Minor is not one fixed mood."] },
    { id: "optional-homework", kind: "details", summary: "Optional practice for another day", paragraphs: ["Play A natural minor and E natural minor, one hand at a time. Compare C major and C natural minor, then finish by finding the sixth note of G major and comparing it with E minor."] },
  ],
  selfCheckTitle: "7. Quick self-check (optional)",
  selfChecks: [
    { id: "notes-06-formula", prompt: "What is the second step of natural minor?", options: [{ id: "half", label: "A semitone" }, { id: "whole", label: "A whole tone" }, { id: "three", label: "Three semitones" }], correctOptionId: "half", explanation: "Correct. Natural minor begins W–H.", tryAgain: "Compare the first two steps: whole tone, then semitone." },
    { id: "notes-06-relative", prompt: "Which note is the relative minor tonic of C major?", options: [{ id: "a", label: "A" }, { id: "c", label: "C" }, { id: "g", label: "G" }], correctOptionId: "a", explanation: "Yes. A is scale degree 6 of C major and the tonic of its relative natural minor.", tryAgain: "Count scale degrees in C major; the sixth note is the relative minor tonic." },
  ],
  previousLessonId: "notes-04",
  nextLessonId: "notes-07",
};
