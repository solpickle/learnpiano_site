import test from "node:test";
import assert from "node:assert/strict";
import { chapters, exploreTopics, getLesson, lessons } from "../content/curriculum.js";

test("curriculum has seven ordered chapters, three published lessons, and 49 planned outlines", () => {
  assert.equal(chapters.length, 7);
  assert.equal(lessons.length, 52);
  assert.deepEqual(chapters.map(({ number }) => number), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(chapters.map(({ lessonIds }) => lessonIds.length), [6, 8, 8, 8, 7, 8, 7]);
  assert.equal(new Set(chapters.map(({ id }) => id)).size, chapters.length);
  assert.equal(new Set(lessons.map(({ id }) => id)).size, lessons.length);
  assert.ok(chapters.every(({ title, objective }) => title && objective));
  assert.equal(chapters.find(({ id }) => id === "keyboard").status, "published");
  assert.ok(chapters.filter(({ id }) => id !== "keyboard").every(({ status }) => status === "planned"));
  assert.equal(lessons.filter(({ status }) => status === "published").length, 3);
  assert.equal(lessons.filter(({ status }) => status === "planned").length, 49);
  assert.equal(getLesson("keyboard-01").title, "The repeating pattern of piano keys");
  assert.equal(getLesson("keyboard-01").status, "published");
  assert.equal(getLesson("keyboard-02").title, "Note names, octaves and Middle C");
  assert.equal(getLesson("keyboard-02").status, "published");
  assert.equal(getLesson("keyboard-03").status, "published");
  assert.equal(getLesson("keyboard-03").duration, "8–12 minutes");
  assert.equal(getLesson("keyboard-04").status, "planned");
  assert.ok(lessons.every((lesson) => lesson.title && lesson.objective));
  assert.ok(chapters.every((chapter) => chapter.lessonIds.every((id, index) => lessons.some((lesson) => lesson.id === id && lesson.chapterId === chapter.id && lesson.number === index + 1))));
  assert.equal(lessons.filter(({ chapterId }) => chapterId === "keyboard").length, 6);
  assert.equal(getLesson("keyboard-05").title, "Your first notes on the musical staff");
  assert.equal(exploreTopics.length, 8);
});
