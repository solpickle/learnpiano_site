import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { keyboard01 } from "../content/lessons/keyboard-01.js";
import { keyboard02 } from "../content/lessons/keyboard-02.js";
import { keyboard03 } from "../content/lessons/keyboard-03.js";
import { keyboard04 } from "../content/lessons/keyboard-04.js";
import { keyboard05 } from "../content/lessons/keyboard-05.js";
import { keyboard06 } from "../content/lessons/keyboard-06.js";
import { notes01 } from "../content/lessons/notes-01.js";
import { notes04 } from "../content/lessons/notes-04.js";
import { notes06 } from "../content/lessons/notes-06.js";
import { notes07 } from "../content/lessons/notes-07.js";
import { getSong, maryHadALittleLamb, hotCrossBuns } from "../content/music.js";
import { lessonContentById } from "../content/lessons/index.js";
import { getLesson } from "../content/curriculum.js";
import { buildKeyboardDiagramModel, getKeyboardLayout } from "../src/components/keyboard-diagram.js";
import { buildMelodyExerciseFromSong, buildMusicalExerciseModel, getExerciseActionDescription } from "../src/components/musical-exercise.js";
import { buildStaffDiagramModel, createStaffDiagram, createStaffSongScore } from "../src/components/staff-diagram.js";
import { createRhythmDiagram } from "../src/components/rhythm-diagram.js";
import { createTheoryDiagram } from "../src/components/theory-diagrams.js";
import { buildScale } from "../src/components/music-theory.js";
import { evaluateSelfCheck, getSelfCheckQuestions } from "../src/lesson-utils.js";

test("first lesson content matches its published curriculum identity", () => {
  assert.equal(keyboard01.id, "keyboard-01");
  assert.equal(lessonContentById[keyboard01.id], keyboard01);
  assert.equal(getLesson(keyboard01.id).status, "published");
  assert.equal(getLesson(keyboard01.id).title, keyboard01.title);
  assert.equal(keyboard01.sections.some(({ kind }) => kind === "practice"), true);
  assert.equal(keyboard01.sections.filter(({ diagram }) => diagram).length, 2);
  assert.equal(keyboard01.sections.some(({ kind }) => kind === "recap"), true);
  assert.equal(keyboard01.sections.some(({ kind }) => kind === "practice"), true);
  assert.equal(keyboard01.sections.some(({ kind }) => kind === "details"), true);
  assert.equal(keyboard01.selfChecks.length, 2);
});

test("second lesson teaches the natural-note map, octaves, Middle C and physical practice", () => {
  assert.equal(keyboard02.id, "keyboard-02");
  assert.equal(lessonContentById[keyboard02.id], keyboard02);
  assert.equal(getLesson(keyboard02.id).status, "published");
  assert.equal(keyboard02.objectives.length, 3);
  assert.ok(keyboard02.sections.some(({ diagram }) => diagram?.variant === "landmarks"));
  assert.ok(keyboard02.sections.some(({ diagram }) => diagram?.variant === "octaves"));
  assert.ok(keyboard02.sections.some(({ component }) => component === "note-recognition"));
  assert.equal(keyboard02.sections.find(({ id }) => id === "try-it").list.length, 5);
  assert.equal(keyboard02.selfChecks.length, 5);
  assert.match(keyboard02.sections.find(({ id }) => id === "middle-c").paragraphs.join(" "), /40th key from the left/);
  assert.match(keyboard02.sections.find(({ id }) => id === "middle-c").paragraphs.join(" "), /Smaller keyboards/);
  assert.match(keyboard02.sections.find(({ id }) => id === "pitch-direction").paragraphs.join(" "), /volume control/);
  assert.doesNotMatch(keyboard02.selfChecks.find(({ id }) => id === "higher-direction").options.map(({ label }) => label).join(" "), /press harder/i);
});

test("third lesson teaches fingers, relaxed technique, practice and a familiar melody", () => {
  assert.equal(keyboard03.id, "keyboard-03");
  assert.equal(lessonContentById[keyboard03.id], keyboard03);
  assert.equal(getLesson(keyboard03.id).status, "published");
  assert.equal(keyboard03.selfChecks.length, 5);
  assert.equal(keyboard03.sections.find(({ component }) => component === "finger-numbering").id, "five-fingers");
  assert.ok(keyboard03.sections.some(({ component }) => component === "posture"));
  assert.ok(keyboard03.sections.some(({ component }) => component === "practice-homework"));
  const blackTwo = keyboard03.sections.find(({ id }) => id === "two-black-keys").diagrams;
  const blackThree = keyboard03.sections.find(({ id }) => id === "three-black-keys").diagrams;
  const threeKeyText = keyboard03.sections.find(({ id }) => id === "three-black-keys").paragraphs.join(" ");
  assert.match(threeKeyText, /fingers 3 \(the middle finger\) and 4 \(the ring finger\)/);
  assert.doesNotMatch(threeKeyText, /finger 3 \(the ring finger\)/);
  assert.deepEqual(blackTwo.map(({ keyAnnotations }) => keyAnnotations.map(({ finger }) => finger)), [[2, 3], [3, 2]]);
  assert.deepEqual(blackThree.map(({ keyAnnotations }) => keyAnnotations.map(({ finger }) => finger)), [[2, 3, 4], [4, 3, 2]]);
  const positions = keyboard03.sections.find(({ id }) => id === "white-key-positions").diagrams;
  assert.deepEqual(positions.map(({ keyAnnotations }) => keyAnnotations.map(({ finger }) => finger)), [[1, 2, 3, 4, 5], [5, 4, 3, 2, 1]]);
  const lesson3Melody = keyboard03.sections.find(({ id }) => id === "mary-melody").songExercise;
  const melody = buildMelodyExerciseFromSong(getSong(lesson3Melody.songId), lesson3Melody.options).versions[0].phrases[0].measures;
  assert.deepEqual(melody[0].beats.map(({ note, finger }) => [note, finger]), [["E4", 3], ["D4", 2], ["C4", 1], ["D4", 2]]);
  assert.deepEqual(melody[1].beats.map(({ note, duration, action }) => [note, duration, action]), [["E4", "1 beat", "new"], ["E4", "1 beat", "repeat"], ["E4", "2 beats · hold", "hold"], ["—", "continue", "sustain"]]);
  assert.deepEqual(melody[1].beats.map(getExerciseActionDescription), ["press", "press again", "press again; hold for 2 beats", "continue holding; no new press"]);
  assert.equal(melody[1].beats[2].duration, "2 beats · hold", "the final E remains held for two beats");
  assert.match(lesson3Melody.options.description, /neither a rest nor a new key press/);
  const twoHand = buildMusicalExerciseModel(keyboard03.sections.find(({ id }) => id === "two-hand-movements").exercise)[0];
  assert.deepEqual(twoHand.alignedPairs.map(({ rh, lh }) => [rh.note, lh.note]), [["C4", "C3"], ["D4", "D3"], ["E4", "E3"]]);
  assert.throws(() => buildMusicalExerciseModel({ type: "two-hand", variations: [{ beats: [{ rh: { note: "C4" } }] }] }), /aligned RH and LH/);
  const homework = keyboard03.sections.find(({ component }) => component === "practice-homework").plan;
  assert.equal(homework.duration, "10–15 minutes");
  assert.equal(homework.groups.some(({ title }) => title === "Optional challenge"), true);
  assert.equal(keyboard03.previousLessonId, "keyboard-02");
  assert.equal(keyboard03.nextLessonId, "keyboard-04");
});

test("Step 05 publishes five-finger patterns and two consistent beginner song arrangements", () => {
  assert.equal(lessonContentById[keyboard04.id], keyboard04);
  assert.equal(lessonContentById[keyboard05.id], keyboard05);
  assert.equal(getLesson("keyboard-04").status, "published");
  assert.equal(getLesson("keyboard-05").status, "published");
  assert.equal(keyboard04.previousLessonId, "keyboard-03");
  assert.equal(keyboard04.nextLessonId, "keyboard-05");
  assert.equal(keyboard05.previousLessonId, "keyboard-04");
  assert.equal(keyboard05.nextLessonId, "keyboard-06");
  const patternsSection = keyboard04.sections.find(({ id }) => id === "ascending-descending");
  const patternModel = buildMusicalExerciseModel(patternsSection.exercise);
  assert.deepEqual(patternModel[0].rightHand.map(({ note, finger }) => [note, finger]), [["C4",1],["D4",2],["E4",3],["F4",4],["G4",5]]);
  assert.deepEqual(patternModel[0].leftHand.map(({ note, finger }) => [note, finger]), [["C3",5],["D3",4],["E3",3],["F3",2],["G3",1]]);
  assert.deepEqual(maryHadALittleLamb.measures.map(({ events }) => events.reduce((total, event) => total + (typeof event === "string" ? 1 : event.beats), 0)), Array(8).fill(4));
  assert.deepEqual(hotCrossBuns.measures.map(({ events }) => events.reduce((total, event) => total + (typeof event === "string" ? 1 : event.beats), 0)), Array(6).fill(4));
  const mary = buildMelodyExerciseFromSong(maryHadALittleLamb, { hands: ["right"], octaveByHand: { right: 4 }, fingerByNote: { right: { C: 1, D: 2, E: 3, G: 5 } } }).versions[0];
  const finalE = mary.phrases.flatMap(({ measures }) => measures).find(({ number }) => number === 2).beats;
  assert.deepEqual(finalE.map(({ note, action, durationBeats }) => [note, action, durationBeats]), [["E4","new",1],["E4","repeat",1],["E4","hold",2],["—","sustain",undefined]]);
  assert.deepEqual(finalE.map(getExerciseActionDescription), ["press", "press again", "press again; hold for 2 beats", "continue holding; no new press"]);
  assert.match(keyboard04.sections.find(({ id }) => id === "mary-song").songExercise.songId, /mary-had-a-little-lamb/);
  assert.match(keyboard04.sections.find(({ id }) => id === "hot-cross-buns").songExercise.songId, /hot-cross-buns/);
  assert.ok(keyboard05.sections.some(({ component }) => component === "staff-score"));
});

test("Step 06 aligns independent hand parts and distinguishes presses, holds, and rests", () => {
  assert.equal(lessonContentById[keyboard06.id], keyboard06);
  assert.equal(getLesson(keyboard06.id).status, "published");
  assert.equal(keyboard06.previousLessonId, "keyboard-05");
  assert.equal(keyboard06.nextLessonId, "notes-01");
  assert.equal(keyboard06.selfChecks.length, 6);
  const exerciseAt = (id) => keyboard06.sections.find((section) => section.id === id).exercise;

  const sameMelody = buildMusicalExerciseModel(exerciseAt("same-melody"))[0].measures[0];
  assert.equal(sameMelody.totalBeats, 5);
  assert.equal(sameMelody.unitLabel, "Pattern");
  assert.match(keyboard06.sections.find(({ id }) => id === "same-melody").paragraphs.join(" "), /five-beat coordination pattern.*not a conventional 4\/4 measure/i);
  assert.deepEqual(sameMelody.alignedPairs.map(({ rh, lh }) => [rh.note, lh.note, rh.finger, lh.finger]), [
    ["C4", "C3", 1, 5], ["D4", "D3", 2, 4], ["E4", "E3", 3, 3], ["D4", "D3", 2, 4], ["C4", "C3", 1, 5],
  ]);

  const hold = buildMusicalExerciseModel(exerciseAt("one-hand-holds"))[0].measures[0];
  assert.deepEqual(hold.alignedPairs.map(({ rh, lh }) => [rh.action, rh.note, lh.action, lh.note]), [
    ["new", "C4", "new", "C3"], ["new", "D4", "sustain", "—"], ["new", "E4", "sustain", "—"], ["new", "D4", "sustain", "—"],
  ]);
  assert.equal(hold.alignedPairs[1].lh.continues, "C3");
  const repeatBass = buildMusicalExerciseModel(exerciseAt("changing-bass"))[1].measures[0];
  assert.deepEqual(repeatBass.alignedPairs.map(({ lh }) => [lh.action, lh.note]), [["new", "C3"], ["sustain", "—"], ["repeat", "C3"], ["sustain", "—"]]);

  const withRest = buildMusicalExerciseModel({ type: "independent-hands", variations: [{ label: "Rest", measures: [{ number: 1, rightHand: [{ note: "C4", beats: 1 }, { rest: true, beats: 3 }], leftHand: [{ note: "C3", beats: 4 }] }] }] })[0].measures[0];
  assert.deepEqual(withRest.alignedPairs.map(({ rh }) => rh.action), ["new", "rest", "rest", "rest"]);
  assert.throws(() => buildMusicalExerciseModel({ type: "independent-hands", variations: [{ measures: [{ number: 1, rightHand: [{ note: "C4" }], leftHand: [{ note: "C3", beats: 2 }] }] }] }), /expected 4/);

  const repeatedAndRested = buildMusicalExerciseModel({ type: "independent-hands", variations: [{ measures: [{ number: 1, rightHand: [{ note: "C4" }, { note: "C4" }, { rest: true }, { note: "C4" }], leftHand: [{ note: "C3", beats: 4 }] }] }] })[0].measures[0];
  assert.deepEqual(repeatedAndRested.alignedPairs.map(({ rh }) => rh.action), ["new", "repeat", "rest", "new"]);
});

test("Step 06 song accompaniments reuse unchanged shared melodies and follow four-beat measures", () => {
  const marySection = keyboard06.sections.find(({ id }) => id === "mary-two-hands");
  const maryVersions = buildMusicalExerciseModel(marySection.exercise);
  const sourceMary = maryHadALittleLamb.measures.map(({ events }) => events.map(({ note, beats }) => [note, beats]));
  assert.equal(maryVersions.length, 3);
  for (const version of maryVersions) {
    assert.equal(version.measures.length, 8);
    assert.deepEqual(version.measures.map(({ alignedPairs }) => alignedPairs.map(({ rh }) => rh).filter(({ onset }) => onset).map(({ note, durationBeats }) => [note[0], durationBeats])), sourceMary);
  }
  assert.deepEqual(maryVersions[1].measures.map(({ alignedPairs }) => alignedPairs[0].lh.note), ["C3", "C3", "G3", "C3", "C3", "C3", "G3", "C3"]);
  assert.equal(maryVersions[2].optional, true);

  const hotCrossVersions = buildMusicalExerciseModel(keyboard06.sections.find(({ id }) => id === "hot-cross-two-hands").exercise);
  assert.equal(hotCrossVersions[0].measures.length, 6);
  assert.deepEqual(hotCrossVersions[0].measures.map(({ totalBeats }) => totalBeats), Array(6).fill(4));
  assert.equal(keyboard06.sections.find(({ component }) => component === "practice-homework").plan.duration, "10–15 minutes");
  assert.equal(keyboard06.sections.find(({ kind }) => kind === "recap").links.length, 6);
});

test("static treble staff maps C4–G4 and durations to accurate noteheads", () => {
  const model = buildStaffDiagramModel({ notes: [{ note: "C4" }, { note: "D4" }, { note: "E4" }, { note: "F4" }, { note: "G4" }, { note: "G4", value: "half" }, { note: "C4", value: "whole" }] });
  assert.deepEqual(model.notes.map(({ note, y, duration }) => [note, y, duration]), [["C4",116,"quarter"],["D4",108,"quarter"],["E4",100,"quarter"],["F4",92,"quarter"],["G4",84,"quarter"],["G4",84,"half"],["C4",116,"whole"]]);
  assert.equal(model.totalBeats, 11);
  assert.equal(buildStaffDiagramModel({ notes: [{ note: "A4" }] }).notes[0].y, 76);
  assert.equal(buildStaffDiagramModel({ notes: [{ note: "F#4" }] }).notes[0].accidental, "#");
  assert.equal(buildStaffDiagramModel({ notes: [{ note: "Bb4" }] }).notes[0].accidental, "b");

  const timedMeasure = buildStaffDiagramModel({ timeSignature: [4, 4], notes: Array.from({ length: 4 }, () => ({ note: "G4" })), measureEnds: [4] });
  const clefToSignatureGap = timedMeasure.timeSignatureBounds.left - timedMeasure.clefBounds.right;
  const signatureToNoteGap = timedMeasure.notes[0].x - 7 - timedMeasure.timeSignatureBounds.right;
  assert.ok(clefToSignatureGap >= 8, `clef-to-signature gap is ${clefToSignatureGap} SVG units`);
  assert.ok(signatureToNoteGap >= 24, `signature-to-note gap is ${signatureToNoteGap} SVG units`);
  assert.equal(timedMeasure.notes[0].y, 84, "G4 remains on the second line from the bottom");
  assert.equal(timedMeasure.width, 320, "short examples retain a readable natural SVG size");
});

test("Chapter 2 lesson data follows its published IDs and teaching progression", () => {
  assert.deepEqual([notes01.id, notes04.id, notes06.id, notes07.id], ["notes-01", "notes-04", "notes-06", "notes-07"]);
  assert.deepEqual([notes01.nextLessonId, notes04.previousLessonId, notes04.nextLessonId, notes06.previousLessonId, notes06.nextLessonId, notes07.previousLessonId], ["notes-04", "notes-01", "notes-06", "notes-04", "notes-07", "notes-06"]);
  assert.ok([notes01, notes04, notes06, notes07].every(({ selfChecks, sections }) => selfChecks.length > 0 && sections.some(({ kind }) => kind === "recap") && sections.some(({ kind }) => kind === "practice" || kind === "practice-homework" || kind === "homework") && sections.some(({ summary }) => summary?.startsWith("Optional practice"))));
});

test("staff SVG instances have unique, valid accessible title and description references", () => {
  const documentStub = {
    createElement: (tagName) => svgStubElement(tagName),
    createElementNS: (_namespace, tagName) => svgStubElement(tagName),
  };
  const config = { title: "Five notes", description: "C4 through G4 on the staff.", notes: [{ note: "C4" }, { note: "G4" }], showNoteNames: true };
  const figures = [createStaffDiagram(config, documentStub), createStaffDiagram(config, documentStub)];
  const elements = figures.flatMap(collectStubElements);
  const ids = elements.map(({ attributes }) => attributes.id).filter(Boolean);
  assert.equal(new Set(ids).size, ids.length);
  for (const svg of elements.filter(({ tagName }) => tagName === "svg")) {
    assert.ok(svg.attributes["aria-labelledby"].split(/\s+/).every((reference) => ids.includes(reference)));
  }
});

test("whole and half rests occupy their conventional treble-staff positions", () => {
  const documentStub = {
    createElement: (tagName) => svgStubElement(tagName),
    createElementNS: (_namespace, tagName) => svgStubElement(tagName),
  };
  const whole = createStaffDiagram({ title: "Whole rest", description: "An empty measure.", notes: [{ rest: "whole", value: "whole" }] }, documentStub);
  const half = createStaffDiagram({ title: "Half rest", description: "Two beats of silence.", notes: [{ rest: "half", value: "half" }] }, documentStub);
  const wholeRest = collectStubElements(whole).find(({ attributes }) => attributes.class === "staff-rest");
  const halfRest = collectStubElements(half).find(({ attributes }) => attributes.class === "staff-rest");
  assert.equal(Number(wholeRest.attributes.y), 49, "whole rest hangs under the fourth staff line");
  assert.equal(Number(halfRest.attributes.y), 66, "half rest sits on the middle staff line");
});

test("new theory and rhythm SVGs have unique accessible title and description references", () => {
  const documentStub = {
    createElement: (tagName) => svgStubElement(tagName),
    createElementNS: (_namespace, tagName) => svgStubElement(tagName),
  };
  const scale = { kind: "scale", title: "C major", description: "A major scale diagram.", scale: [{ pitch: "C", pitchClass: 0, degree: 1 }, { pitch: "D", pitchClass: 2, degree: 2 }, { pitch: "E", pitchClass: 4, degree: 3 }, { pitch: "F", pitchClass: 5, degree: 4 }, { pitch: "G", pitchClass: 7, degree: 5 }, { pitch: "A", pitchClass: 9, degree: 6 }, { pitch: "B", pitchClass: 11, degree: 7 }, { pitch: "C", pitchClass: 0, degree: 8 }] };
  const diagrams = [createTheoryDiagram(scale, documentStub), createTheoryDiagram(scale, documentStub), createRhythmDiagram({ title: "Quarter beats", description: "Four onsets.", timeSignature: [4, 4], events: Array.from({ length: 4 }, () => ({ note: "Tap", units: 2 })) }, documentStub)];
  const elements = diagrams.flatMap(collectStubElements);
  const ids = elements.map(({ attributes }) => attributes.id).filter(Boolean);
  assert.equal(new Set(ids).size, ids.length);
  for (const svg of elements.filter(({ tagName }) => tagName === "svg")) assert.ok(svg.attributes["aria-labelledby"].split(/\s+/).every((reference) => ids.includes(reference)));
});

test("scale keyboards mark the actual tonic and the correct accidental keys", () => {
  const documentStub = {
    createElement: (tagName) => svgStubElement(tagName),
    createElementNS: (_namespace, tagName) => svgStubElement(tagName),
  };
  const examples = [
    ["C", "major", [0, 7], [], ["C", "D", "E", "F", "G", "A", "B", "C"]],
    ["G", "major", [4], [6], ["G", "A", "B", "C", "D", "E", "F♯", "G"]],
    ["F", "major", [3], [10], ["F", "G", "A", "B♭", "C", "D", "E", "F"]],
    ["D", "major", [1], [1, 6], ["D", "E", "F♯", "G", "A", "B", "C♯", "D"]],
    ["A", "natural-minor", [5], [], ["A", "B", "C", "D", "E", "F", "G", "A"]],
    ["E", "natural-minor", [2], [6], ["E", "F♯", "G", "A", "B", "C", "D", "E"]],
    ["C", "natural-minor", [0, 7], [3, 8, 10], ["C", "D", "E♭", "F", "G", "A♭", "B♭", "C"]],
  ];
  const blackPitchClasses = [1, 3, 6, 8, 10];
  for (const [tonic, mode, tonicIndices, expectedBlackClasses, spellings] of examples) {
    const diagram = createTheoryDiagram({ kind: "scale", title: `${tonic} ${mode}`, description: "Scale keyboard reference.", scale: buildScale(tonic, mode) }, documentStub);
    const elements = collectStubElements(diagram);
    const whiteTonicIndices = elements.filter(({ attributes }) => attributes.class?.split(/\s+/).includes("is-tonic") && attributes.class.includes("theory-key ")).map(({ attributes }) => Math.round((Number(attributes.x) - 34) / 37));
    const blackElements = elements.filter(({ attributes }) => attributes.class?.includes("theory-black-key"));
    const actualBlackPitchClasses = blackElements.flatMap(({ attributes }, index) => attributes.class.includes("is-in-scale") ? [blackPitchClasses[index]] : []);
    const scaleLabels = elements.filter(({ attributes }) => attributes.class?.includes("theory-note-label")).map(({ text }) => text);
    assert.deepEqual(whiteTonicIndices, tonicIndices, `${tonic} ${mode} tonic positions`);
    assert.deepEqual(actualBlackPitchClasses, expectedBlackClasses, `${tonic} ${mode} uses the correct black keys`);
    assert.deepEqual(scaleLabels, spellings, `${tonic} ${mode} retains written spellings`);
    assert.ok(elements.some(({ text }) => text === `C–C keyboard reference · tonic ${buildScale(tonic, mode)[0].pitch}`));
  }
});

test("staff notation rejects duration symbols and units that disagree", () => {
  const values = [["eighth", 1], ["quarter", 2], ["dotted-quarter", 3], ["half", 4], ["dotted-half", 6], ["whole", 8]];
  for (const [value, units] of values) assert.equal(buildStaffDiagramModel({ notes: [{ note: "C4", value, durationUnits: units }] }).notes[0].durationUnits, units);
  assert.throws(() => buildStaffDiagramModel({ notes: [{ note: "C4", value: "quarter", durationUnits: 4 }] }), /requires 2 eighth-note units/);
  assert.throws(() => buildStaffDiagramModel({ notes: [{ note: "C4", value: "eighth", durationUnits: 2 }] }), /requires 1 eighth-note units/);
  assert.throws(() => buildStaffDiagramModel({ notes: [{ rest: "quarter", value: "quarter", durationUnits: 4 }] }), /requires 2 eighth-note units/);
  assert.throws(() => buildStaffDiagramModel({ notes: [{ rest: "quarter", value: "half" }] }), /must match its duration value/);
  for (const [numerator, units] of [[2, 4], [3, 6]]) {
    assert.equal(buildStaffDiagramModel({ timeSignature: [numerator, 4], measureEnds: [numerator], notes: [{ rest: "whole", value: "whole", durationUnits: units }] }).totalBeatUnits, units);
  }
  assert.throws(() => buildStaffDiagramModel({ timeSignature: [3, 4], notes: [{ rest: "whole", value: "whole", durationUnits: 8 }] }), /fill complete 3\/4 measures/);
});

test("each standard note value renders its conventional notehead, stem, flag, and dot", () => {
  const documentStub = {
    createElement: (tagName) => svgStubElement(tagName),
    createElementNS: (_namespace, tagName) => svgStubElement(tagName),
  };
  const expected = [
    ["eighth", true, true, true, false],
    ["quarter", true, true, false, false],
    ["dotted-quarter", true, true, false, true],
    ["half", false, true, false, false],
    ["dotted-half", false, true, false, true],
    ["whole", false, false, false, false],
  ];
  for (const [value, filled, stem, flag, dot] of expected) {
    const figure = createStaffDiagram({ title: value, description: `${value} note`, notes: [{ note: "C4", value }] }, documentStub);
    const elements = collectStubElements(figure);
    const head = elements.find(({ attributes }) => attributes.class?.startsWith("staff-notehead"));
    assert.equal(head.attributes.class.includes("is-filled"), filled, `${value} head fill`);
    assert.equal(elements.some(({ attributes }) => attributes.class === "staff-note-stem"), stem, `${value} stem`);
    assert.equal(elements.some(({ attributes }) => attributes.class === "staff-note-flag"), flag, `${value} flag`);
    assert.equal(elements.some(({ attributes }) => attributes.class === "staff-note-dot"), dot, `${value} dot`);
  }
});

test("staff accidentals repeat consistently, natural returns are explicit, and bars reset them", () => {
  const documentStub = {
    createElement: (tagName) => svgStubElement(tagName),
    createElementNS: (_namespace, tagName) => svgStubElement(tagName),
  };
  const diagram = createStaffDiagram({
    title: "Accidentals across three measures",
    description: "F sharp and B flat with a natural return and barline reset.",
    timeSignature: [4, 4],
    measureEnds: [4, 8, 12],
    showNoteNames: true,
    notes: ["F♯4", "F♯4", "F4", "F4", "F♯4", "F♯4", "F4", "F4", "B♭4", "B4", "B♭4", "B♭4"].map((note) => ({ note, value: "quarter" })),
  }, documentStub);
  const elements = collectStubElements(diagram);
  const displayedAccidentals = elements.filter(({ attributes }) => attributes.class === "staff-accidental").map(({ text }) => text);
  assert.deepEqual(displayedAccidentals, ["♯", "♮", "♯", "♮", "♭", "♮", "♭"]);
  assert.deepEqual(elements.filter(({ attributes }) => attributes.class === "staff-note-label").map(({ text }) => text).filter((text) => /[♯♭]/.test(text)), ["F♯4", "F♯4", "F♯4", "F♯4", "B♭4", "B♭4", "B♭4"]);
});

test("Mary score groups one measure per staff and keeps finger labels compact", () => {
  const documentStub = {
    createElement: (tagName) => svgStubElement(tagName),
    createElementNS: (_namespace, tagName) => svgStubElement(tagName),
  };
  const score = createStaffSongScore(maryHadALittleLamb, { fingerByNote: { C: 1, D: 2, E: 3, G: 5 } }, documentStub);
  assert.equal(score.children.length, 8);
  assert.deepEqual(score.children.map((figure) => figure.children.find(({ tagName }) => tagName === "figcaption").text), Array.from({ length: 8 }, (_, index) => `Measure ${index + 1}`));
  const fingerLabels = score.children.flatMap(collectStubElements).filter(({ attributes }) => attributes.class === "staff-finger-label");
  assert.ok(fingerLabels.length > 0);
  assert.ok(fingerLabels.every(({ text }) => /^[1-5]$/.test(text)), "finger labels show compact aligned digits without overlapping text");
});

test("finger and posture SVG title and description references are unique and valid", async () => {
  const { createFingerNumberingDiagram, createPostureDiagram } = await import("../src/components/technique-diagrams.js");
  const documentStub = {
    createElement: (tagName) => svgStubElement(tagName),
    createElementNS: (_namespace, tagName) => svgStubElement(tagName),
  };
  const diagrams = [createFingerNumberingDiagram(documentStub), createFingerNumberingDiagram(documentStub), createPostureDiagram(documentStub), createPostureDiagram(documentStub)];
  const allElements = diagrams.flatMap((diagram) => collectStubElements(diagram));
  const ids = allElements.map(({ attributes }) => attributes.id).filter(Boolean);
  assert.equal(new Set(ids).size, ids.length);
  for (const svg of allElements.filter(({ tagName }) => tagName === "svg")) {
    const references = svg.attributes["aria-labelledby"].split(/\s+/);
    for (const reference of references) assert.ok(ids.includes(reference), `Missing SVG title/description reference: ${reference}`);
  }
});

test("keyboard diagram annotations retain separate black and white key indices", () => {
  const layout = getKeyboardLayout(1, 3);
  assert.deepEqual(layout.blackKeys.map(({ index, left, right }) => [index, left, right]), [[0,"C","D"],[1,"D","E"],[2,"F","G"],[3,"G","A"],[4,"A","B"]]);
  const model = buildKeyboardDiagramModel("finger-placement", 1, { startOctave: 3 });
  assert.deepEqual(model.whiteKeys.slice(0, 5).map(({ note, absoluteOctave }) => `${note}${absoluteOctave}`), ["C3","D3","E3","F3","G3"]);
});

test("keyboard diagram model places black keys in correct groups and highlights C", () => {
  const layout = getKeyboardLayout(2);
  assert.equal(layout.whiteKeys.length, 15);
  assert.equal(layout.blackKeys.length, 10);
  assert.deepEqual(layout.blackKeys.slice(0, 5).map(({ left, right }) => `${left}-${right}`), ["C-D", "D-E", "F-G", "G-A", "A-B"]);
  assert.equal(layout.blackKeys.some(({ left, right }) => `${left}-${right}` === "E-F" || `${left}-${right}` === "B-C"), false);
  assert.deepEqual(buildKeyboardDiagramModel("notes", 2).highlightedWhiteIndices, [0, 7, 14]);
  assert.equal(buildKeyboardDiagramModel("groups", 2).groups.length, 4);
  assert.equal(buildKeyboardDiagramModel("patterns", 2).patterns.length, 2);
  assert.throws(() => getKeyboardLayout(0), RangeError);
});

test("keyboard labels retain readable size at the agreed responsive widths", async () => {
  const css = await readFile(new URL("../styles/lesson.css", import.meta.url), "utf8");
  assert.match(css, /\.lesson-main \{ max-width: 600px/);
  assert.match(css, /\.lesson-main \{ width: min\(calc\(100% - 32px\), 600px\)/);
  assert.match(css, /\.keyboard-group-label, \.keyboard-pattern-label \{[^}]*font: 700 17px/);
  assert.match(css, /\.keyboard-octave-label \{[^}]*font: 18px/);
  assert.match(css, /\.keyboard-middle-c-label \{[^}]*font: 700 20px/);
  const viewBoxWidth = getKeyboardLayout(2).whiteKeys.length * 28;
  const widths = [360, 390, 430, 1280];
  for (const viewportWidth of widths) {
    const diagramWidth = viewportWidth < 600 ? viewportWidth - 67 : 579;
    const renderedFontSize = 17 * diagramWidth / viewBoxWidth;
    assert.ok(renderedFontSize >= 11.5, `${viewportWidth}px labels render at ${renderedFontSize.toFixed(1)}px`);
  }
  const desktopContentWidth = 600 - 20 - 2;
  assert.ok(17 * desktopContentWidth / viewBoxWidth >= 17, "1280px desktop labels render at 17px or larger");
});

test("self-check gives explanatory feedback without a score", () => {
  const question = keyboard01.selfChecks[0];
  assert.deepEqual(evaluateSelfCheck(question, question.correctOptionId), {
    correct: true,
    feedback: question.explanation,
  });
  assert.deepEqual(evaluateSelfCheck(question, "four"), {
    correct: false,
    feedback: question.tryAgain,
  });
});

test("self-check questions are read from the active lesson content", () => {
  const lessonTwoQuestions = [{ id: "lesson-two-check", prompt: "Lesson two question?", options: [] }];
  const anotherLesson = { id: "notes-01", selfChecks: lessonTwoQuestions };
  assert.equal(getSelfCheckQuestions(anotherLesson), lessonTwoQuestions);
  assert.deepEqual(getSelfCheckQuestions({ id: "chords-01" }), []);
});

function svgStubElement(tagName) {
  return {
    tagName,
    attributes: {},
    children: [],
    setAttribute(name, value) { this.attributes[name] = String(value); },
    append(...children) { this.children.push(...children); },
    set textContent(value) { this.text = String(value); },
  };
}

function collectStubElements(element) {
  return [element, ...element.children.flatMap(collectStubElements)];
}
