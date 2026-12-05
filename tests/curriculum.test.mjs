import test from "node:test";
import assert from "node:assert/strict";
import { chapters, exploreTopics, getLesson, lessons } from "../content/curriculum.js";

test("curriculum contains seven ordered chapters and 52 uniquely identified planned lessons", () => {
  assert.equal(chapters.length, 7);
  assert.equal(lessons.length, 52);
  assert.deepEqual(chapters.map(({ number }) => number), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(chapters.map(({ lessonIds }) => lessonIds.length), [6, 8, 8, 8, 7, 8, 7]);
  assert.equal(new Set(chapters.map(({ id }) => id)).size, chapters.length);
  assert.equal(new Set(lessons.map(({ id }) => id)).size, lessons.length);
  assert.ok(chapters.every(({ title, objective, status }) => title && objective && status === "planned"));
  assert.ok(lessons.every((lesson) => lesson.title && lesson.objective && lesson.status === "planned"));
  assert.ok(chapters.every((chapter) => chapter.lessonIds.every((id, index) => lessons.some((lesson) => lesson.id === id && lesson.chapterId === chapter.id && lesson.number === index + 1))));
  assert.equal(lessons.filter(({ chapterId }) => chapterId === "keyboard").length, 6);
  assert.equal(getLesson("keyboard-05").title, "Your first notes on the musical staff");
  assert.equal(exploreTopics.length, 8);
});
