import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chapters, exploreTopics, getLesson, lessons } from "../content/curriculum.js";

test("active V1 curriculum has seven chapters, 24 entries, and ten published lessons", () => {
  assert.equal(chapters.length, 7);
  assert.equal(lessons.length, 24);
  assert.deepEqual(chapters.map(({ number }) => number), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(chapters.map(({ lessonIds }) => lessonIds.length), [6, 4, 3, 3, 3, 3, 2]);
  assert.equal(new Set(chapters.map(({ id }) => id)).size, chapters.length);
  assert.equal(new Set(lessons.map(({ id }) => id)).size, lessons.length);
  assert.equal(lessons.filter(({ status }) => status === "published").length, 10);
  assert.equal(lessons.filter(({ status }) => status === "planned").length, 14);
  assert.ok(chapters.every(({ title, objective }) => title && objective));
  assert.ok(lessons.every(({ title, objective }) => title && objective));
  assert.ok(chapters.every((chapter) => chapter.lessonIds.every((id, index) => lessons.some((lesson) => lesson.id === id && lesson.chapterId === chapter.id && lesson.number === index + 1))));
  assert.ok(chapters.slice(2).every(({ status }) => status === "planned"));
  assert.equal(chapters[0].status, "published");
  assert.deepEqual(lessons.filter(({ status }) => status === "published").map(({ id }) => id), ["keyboard-01", "keyboard-02", "keyboard-03", "keyboard-04", "keyboard-05", "keyboard-06", "notes-01", "notes-04", "notes-06", "notes-07"]);
  assert.equal(chapters[1].status, "published");
  assert.equal(getLesson("keyboard-01").title, "The repeating pattern of piano keys");
  assert.equal(getLesson("keyboard-01").status, "published");
  assert.equal(getLesson("keyboard-02").title, "Note names, octaves and Middle C");
  assert.equal(getLesson("keyboard-02").status, "published");
  assert.equal(getLesson("keyboard-03").status, "published");
  assert.equal(getLesson("keyboard-03").duration, "8–12 minutes");
  assert.equal(getLesson("keyboard-04").status, "published");
  assert.equal(getLesson("keyboard-05").status, "published");
  assert.equal(getLesson("keyboard-05").duration, "8–12 minutes");
  assert.equal(getLesson("keyboard-06").status, "published");
  assert.deepEqual(chapters.map(({ id }) => id), ["keyboard", "notes", "chords", "two-hands", "reading", "harmony", "expression"]);
  assert.deepEqual(chapters.slice(1).map(({ lessonIds }) => lessonIds), [
    ["notes-01", "notes-04", "notes-06", "notes-07"],
    ["chords-02", "chords-06", "chords-07"],
    ["two-hands-03", "two-hands-05", "two-hands-07"],
    ["reading-01", "reading-03", "reading-07"],
    ["harmony-01", "harmony-03", "harmony-08"],
    ["expression-01", "expression-05"],
  ]);
  assert.equal(exploreTopics.length, 8);
});

test("the superseded 52-topic outline is preserved outside active progress counts", async () => {
  const backlog = await readFile(new URL("../docs/post-v1-curriculum-backlog.md", import.meta.url), "utf8");
  assert.match(backlog, /preserves the detailed 52-topic outline/);
  assert.equal([...backlog.matchAll(/^\d+\. \*\*/gm)].length, 52);
  assert.match(backlog, /Active V1 mapping/);
});
