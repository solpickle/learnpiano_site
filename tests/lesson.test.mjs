import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { keyboard01 } from "../content/lessons/keyboard-01.js";
import { keyboard02 } from "../content/lessons/keyboard-02.js";
import { lessonContentById } from "../content/lessons/index.js";
import { getLesson } from "../content/curriculum.js";
import { buildKeyboardDiagramModel, getKeyboardLayout } from "../src/components/keyboard-diagram.js";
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
