import { getSong } from "./music.js";
import { lessonContentById } from "./lessons/index.js";

const right = (notes) => notes.map(([note, finger]) => ({ note: `${note}4`, finger }));
const left = (notes) => notes.map(([note, finger]) => ({ note: `${note}3`, finger }));
const pattern = (label, rh, lh) => ({ label, rightHand: right(rh), leftHand: left(lh) });
const fingerUp = [["C", 1], ["D", 2], ["E", 3], ["F", 4], ["G", 5]];
const fingerDown = [...fingerUp].reverse();
const leftFingerUp = [["C", 5], ["D", 4], ["E", 3], ["F", 2], ["G", 1]];
const leftFingerDown = [...leftFingerUp].reverse();
const exerciseRef = (lessonId, sectionId) => lessonContentById[lessonId].sections.find((section) => section.id === sectionId)?.exercise;

const entries = [
  { id: "five-finger-walk", title: "Five-note walk", category: "finger-gym", difficulty: "Beginner", duration: "3 minutes", objective: "Play a relaxed five-note ascent and descent with both hands.", lessonIds: ["keyboard-04"], exercise: { type: "patterns", description: "Keep each note comfortable and even. Start slowly; pause if your hand tightens.", patterns: [pattern("Ascending · C to G", fingerUp, leftFingerUp), pattern("Descending · G to C", fingerDown, leftFingerDown)] }, instructions: "Play one hand at a time. Let the other hand rest, then switch." },
  { id: "three-note-turns", title: "Three-note turns", category: "finger-gym", difficulty: "Beginner", duration: "2 minutes", objective: "Practise small changes of direction around the middle finger.", lessonIds: ["keyboard-04"], exercise: { type: "patterns", description: "Use a light touch and listen for even note spacing.", patterns: [pattern("C–D–E", fingerUp.slice(0, 3), [["C", 5], ["D", 4], ["E", 3]]), pattern("E–D–C", [["E", 3], ["D", 2], ["C", 1]], [["E", 3], ["D", 4], ["C", 5]])] }, instructions: "Repeat each direction a few times with each hand separately." },
  { id: "repeat-and-release", title: "Repeat one note", category: "finger-gym", difficulty: "Beginner", duration: "2 minutes", objective: "Notice the difference between pressing again and holding one note.", lessonIds: ["keyboard-06"], exercise: exerciseRef("keyboard-06", "changing-bass"), instructions: "Compare the repeated bass example with the sustained example. A repeated note begins with a new press." },
  { id: "skip-through-five", title: "Skip through C–G", category: "finger-gym", difficulty: "Beginner", duration: "3 minutes", objective: "Move across the five-note position by skipping a key.", lessonIds: ["keyboard-04"], exercise: { type: "patterns", description: "The note sequence skips within C–G. Use a comfortable finger for each named key.", patterns: [pattern("C–E–D–F–E–G", [["C", 1], ["E", 3], ["D", 2], ["F", 4], ["E", 3], ["G", 5]], [["C", 5], ["E", 3], ["D", 4], ["F", 2], ["E", 3], ["G", 1]])] }, instructions: "First play only the note names. Add the finger pattern once the route feels clear." },
  { id: "same-melody-octaves", title: "One melody, two octaves", category: "two-hand", difficulty: "Beginner", duration: "4 minutes", objective: "Play the same short melody with hands an octave apart.", lessonIds: ["keyboard-06"], exercise: exerciseRef("keyboard-06", "same-melody"), instructions: "Try right hand alone, then left, then together. The short pattern has five beats, not a 4/4 measure." },
  { id: "parallel-motion", title: "Parallel motion", category: "two-hand", difficulty: "Beginner", duration: "3 minutes", objective: "Move both hands in the same pitch direction.", lessonIds: ["keyboard-06"], exercise: { ...exerciseRef("keyboard-06", "parallel-contrary"), patterns: exerciseRef("keyboard-06", "parallel-contrary").patterns.slice(0, 2) }, instructions: "The hands move in the same direction, although their finger numbers differ by hand." },
  { id: "contrary-motion", title: "Contrary motion", category: "two-hand", difficulty: "Beginner", duration: "3 minutes", objective: "Move one hand up while the other moves down.", lessonIds: ["keyboard-06"], exercise: { ...exerciseRef("keyboard-06", "parallel-contrary"), patterns: exerciseRef("keyboard-06", "parallel-contrary").patterns.slice(2) }, instructions: "Start each hand separately if combining the directions feels unfamiliar." },
  { id: "hold-while-moving", title: "Hold while the other hand moves", category: "two-hand", difficulty: "Beginner", duration: "4 minutes", objective: "Keep one note sounding while the other hand plays a short line.", lessonIds: ["keyboard-06"], exercise: exerciseRef("keyboard-06", "one-hand-holds"), instructions: "A dash labelled Hold is a continuation, not a rest or a new key press." },
  ...[
    { id: "sightread-1", title: "Read five notes", notes: [["C4", "quarter"], ["D4", "quarter"], ["E4", "quarter"], ["F4", "quarter"]], ends: [4] },
    { id: "sightread-2", title: "Step up and back", notes: [["C4", "quarter"], ["D4", "quarter"], ["E4", "half"], ["D4", "quarter"], ["C4", "quarter"], ["D4", "half"]], ends: [4, 8] },
    { id: "sightread-3", title: "Two longer notes", notes: [["C4", "half"], ["E4", "half"], ["D4", "half"], ["G4", "half"]], ends: [4, 8] },
    { id: "sightread-4", title: "A three-measure phrase", notes: [["E4", "quarter"], ["D4", "quarter"], ["C4", "quarter"], ["D4", "quarter"], ["E4", "half"], ["G4", "half"], ["F4", "whole"]], ends: [4, 8, 12] },
    { id: "sightread-5", title: "Whole-note arrival", notes: [["C4", "quarter"], ["E4", "quarter"], ["G4", "half"], ["E4", "whole"]], ends: [4, 8] },
  ].map(({ id, title, notes, ends }) => ({ id, title, category: "sight-reading", difficulty: id.endsWith("1") ? "Starting out" : "Building confidence", duration: "3 minutes", objective: "Read a short treble-clef phrase and connect each pitch to a familiar key.", lessonIds: ["keyboard-05"], type: "sight-reading", staff: { notes: notes.map(([note, value]) => ({ note, value, finger: { C4: 1, D4: 2, E4: 3, F4: 4, G4: 5 }[note] })), measureEnds: ends, timeSignature: [4, 4] }, instructions: "Look at the staff first, then play the phrase at a comfortable pace. Note names and finger numbers are optional help." })),
  { id: "mary-lamb", title: "Mary Had a Little Lamb", category: "songbook", difficulty: "Beginner", duration: "5–10 minutes", objective: "Play the familiar eight-measure melody in short phrases.", lessonIds: ["keyboard-05", "keyboard-06"], type: "song", songId: "mary-had-a-little-lamb", instructions: "This is a simple beginner arrangement in C major. Choose a hand or try both hands an octave apart." },
  { id: "hot-cross-buns", title: "Hot Cross Buns", category: "songbook", difficulty: "Beginner", duration: "4–8 minutes", objective: "Practise repeated notes and two-beat note values in a short melody.", lessonIds: ["keyboard-04", "keyboard-06"], type: "song", songId: "hot-cross-buns", instructions: "This is a simplified C-major arrangement. Listen for the contrast between held notes and repeated notes." },
  { id: "ode-to-joy", title: "Ode to Joy", category: "songbook", difficulty: "Beginner", duration: "5–10 minutes", objective: "Transfer your five-note reading and playing to a well-known melody.", lessonIds: ["keyboard-04", "keyboard-05"], type: "song", songId: "ode-to-joy", instructions: "A simplified beginner melody in C major. Learn one phrase at a time; this is an adaptation, not a full original score." },
  { id: "sustained-bass", title: "Melody with sustained bass", category: "chords-accompaniment", difficulty: "Beginner", duration: "4 minutes", objective: "Hold a low C while the right hand plays a short melody.", lessonIds: ["keyboard-06"], exercise: { ...exerciseRef("keyboard-06", "different-rhythms"), variations: exerciseRef("keyboard-06", "different-rhythms").variations.slice(0, 1) }, instructions: "One low note supports the melody; it is not a complete chord." },
  { id: "changing-bass", title: "Melody with changing bass", category: "chords-accompaniment", difficulty: "Beginner", duration: "4 minutes", objective: "Change the bass note during a four-beat melody pattern.", lessonIds: ["keyboard-06"], exercise: exerciseRef("keyboard-06", "changing-bass"), instructions: "Try changing from C3 to G3 halfway through, then compare it with pressing C3 again as a repeated onset." },
  { id: "create-five-notes", title: "Make a five-note melody", category: "create-music", difficulty: "Open-ended", duration: "3 minutes", objective: "Arrange C, D, E, F and G into a short idea of your own.", lessonIds: ["keyboard-04", "keyboard-05"], type: "creative", prompt: "Choose any five notes from C–G. Give your phrase a clear ending by returning to C or G.", example: "For example: C–E–D–F–G. Many other note orders can work." },
  { id: "create-answering-phrase", title: "Ask and answer", category: "create-music", difficulty: "Open-ended", duration: "4 minutes", objective: "Create two short phrases with contrasting shapes.", lessonIds: ["keyboard-04"], type: "creative", prompt: "Play an opening phrase that rises, then answer it with a phrase that comes down or settles.", example: "One possibility is C–D–E, followed by G–F–C. There are many musical answers." },
  { id: "create-rhythm", title: "Change the rhythm", category: "create-music", difficulty: "Open-ended", duration: "4 minutes", objective: "Hear how note duration and repetition can change a simple melody.", lessonIds: ["keyboard-05", "keyboard-06"], type: "creative", prompt: "Take a short C–G melody. Try repeating one note, holding another, then add a sustained low C.", example: "You might play C, C, E, then hold G while a low C continues. Treat this as a starting point." },
  { id: "homework-quick", title: "10-minute quick practice", category: "homework", difficulty: "Flexible", duration: "10 minutes", objective: "Combine finger movement, coordination, reading and a short creative moment.", lessonIds: ["keyboard-04", "keyboard-05", "keyboard-06"], type: "homework", items: [{ id: "five-finger-walk", minutes: 2 }, { id: "hold-while-moving", minutes: 3 }, { id: "sightread-1", minutes: 3 }, { id: "create-five-notes", minutes: 2 }] },
  { id: "homework-balanced", title: "15-minute balanced practice", category: "homework", difficulty: "Flexible", duration: "15 minutes", objective: "Spend a little time on technique, two-hand coordination and repertoire.", lessonIds: ["keyboard-04", "keyboard-05", "keyboard-06"], type: "homework", items: [{ id: "three-note-turns", minutes: 3 }, { id: "parallel-motion", minutes: 4 }, { id: "sightread-2", minutes: 4 }, { id: "mary-lamb", minutes: 4 }] },
  { id: "homework-extended", title: "30-minute extended practice", category: "homework", difficulty: "Flexible", duration: "30 minutes", objective: "Build a varied session with breaks and an optional challenge.", lessonIds: ["keyboard-04", "keyboard-05", "keyboard-06"], type: "homework", items: [{ id: "five-finger-walk", minutes: 5 }, { id: "contrary-motion", minutes: 5 }, { id: "sightread-4", minutes: 6 }, { id: "mary-lamb", minutes: 10 }, { id: "create-rhythm", minutes: 4 }] },
];

export const practiceCategories = [
  ["finger-gym", "Finger Gym", "Relaxed patterns that help your fingers find familiar keys."],
  ["two-hand", "Two-Hand Practice", "Coordinate hands with shared direction and different roles."],
  ["sight-reading", "Sight-Reading", "Read short treble-clef phrases from the staff."],
  ["songbook", "Songbook", "Play simplified beginner melodies at your own pace."],
  ["chords-accompaniment", "Chords & Accompaniment", "Explore simple bass-note support; formal chords come in Chapter 3."],
  ["create-music", "Create Music", "Experiment with small musical ideas. Many answers can work."],
  ["homework", "Homework", "Optional sessions assembled from the practice library."],
].map(([id, title, description]) => ({ id, title, description }));

export const practiceEntries = entries.map((entry) => ({
  ...entry,
  instructions: entry.instructions ?? (entry.type === "creative" ? "Try the prompt on your physical piano. Repeat, change or abandon the idea as you like." : "Use this optional session as a menu. Adjust the times, take breaks or stop when you have had enough."),
  route: `./entry/?id=${encodeURIComponent(entry.id)}`,
}));
export const getPracticeEntry = (id) => practiceEntries.find((entry) => entry.id === id);
export const getPracticeCategory = (id) => practiceCategories.find((category) => category.id === id);
export const getSongForPractice = (entry) => getSong(entry.songId);
export const getSongAccompaniment = (songId) => {
  const sectionId = songId === "mary-had-a-little-lamb" ? "mary-two-hands" : songId === "hot-cross-buns" ? "hot-cross-two-hands" : null;
  if (!sectionId) return undefined;
  const exercise = lessonContentById["keyboard-06"].sections.find((section) => section.id === sectionId)?.exercise;
  if (!exercise) return undefined;
  const variation = exercise.variations.find(({ label }) => /sustained bass/i.test(label))
    ?? exercise.variations.find(({ optional }) => !optional)
    ?? exercise.variations[0];
  return { ...exercise, variations: [{ ...variation, optional: false }] };
};
