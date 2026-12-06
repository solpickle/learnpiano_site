import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { keyboard01 } from "../content/lessons/keyboard-01.js";
import { keyboard02 } from "../content/lessons/keyboard-02.js";
import { keyboard03 } from "../content/lessons/keyboard-03.js";
import { lessonContentById } from "../content/lessons/index.js";
import { getLesson } from "../content/curriculum.js";
import { buildKeyboardDiagramModel, getKeyboardLayout } from "../src/components/keyboard-diagram.js";
import { buildMusicalExerciseModel, getExerciseActionDescription } from "../src/components/musical-exercise.js";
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
  const melody = keyboard03.sections.find(({ id }) => id === "mary-melody").exercise.versions[0].measures;
  assert.deepEqual(melody[0].beats.map(({ note, finger }) => [note, finger]), [["E4", "3"], ["D4", "2"], ["C4", "1"], ["D4", "2"]]);
  assert.deepEqual(melody[1].beats.map(({ note, duration, action }) => [note, duration, action]), [["E4", "1 beat", "new"], ["E4", "1 beat", "repeat"], ["E4", "2 beats · hold", "hold"], ["—", "continue", "sustain"]]);
  assert.deepEqual(melody[1].beats.map(getExerciseActionDescription), ["press", "press again", "hold for 2 beats", "continue holding; no new press"]);
  assert.equal(melody[1].beats[2].duration, "2 beats · hold", "the final E remains held for two beats");
  assert.match(keyboard03.sections.find(({ id }) => id === "mary-melody").exercise.description, /neither a rest nor a new key press/);
  const twoHand = buildMusicalExerciseModel(keyboard03.sections.find(({ id }) => id === "two-hand-movements").exercise)[0];
  assert.deepEqual(twoHand.alignedPairs.map(({ rh, lh }) => [rh.note, lh.note]), [["C4", "C3"], ["D4", "D3"], ["E4", "E3"]]);
  assert.throws(() => buildMusicalExerciseModel({ type: "two-hand", variations: [{ beats: [{ rh: { note: "C4" } }] }] }), /aligned RH and LH/);
  const homework = keyboard03.sections.find(({ component }) => component === "practice-homework").plan;
  assert.equal(homework.duration, "10–15 minutes");
  assert.equal(homework.groups.some(({ title }) => title === "Optional challenge"), true);
  assert.equal(keyboard03.previousLessonId, "keyboard-02");
  assert.equal(keyboard03.nextLessonId, "keyboard-04");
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
