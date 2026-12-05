import test from "node:test";
import assert from "node:assert/strict";
import { readProgress, setCoursePosition, setLessonState, toggleBookmark, writeProgress } from "../src/progress.js";

function memoryStorage(initial = null) {
  let value = initial;
  return { getItem: () => value, setItem: (_key, next) => { value = next; }, value: () => value };
}

test("versioned progress stores learning states, guided position and bookmarks", () => {
  const storage = memoryStorage();
  let progress = readProgress(storage);
  progress = setLessonState(progress, "keyboard-01", "learning");
  progress = setLessonState(progress, "keyboard-02", "comfortable");
  progress = setCoursePosition(progress, "keyboard-01");
  progress = toggleBookmark(progress, "keyboard-02");
  writeProgress(progress, storage);
  assert.deepEqual(readProgress(storage), progress);
  assert.deepEqual(toggleBookmark(progress, "keyboard-02").bookmarkedLessonIds, []);
  assert.deepEqual(setLessonState(progress, "keyboard-01", "not-explored").lessonStates, { "keyboard-02": "comfortable" });
});

test("progress tolerates malformed data, unsupported versions and unavailable storage", () => {
  const empty = { version: 1, lessonStates: {}, coursePosition: null, bookmarkedLessonIds: [] };
  assert.deepEqual(readProgress(memoryStorage("nope")), empty);
  assert.deepEqual(readProgress(memoryStorage(JSON.stringify({ version: 99 }))), empty);
  assert.deepEqual(readProgress({ getItem() { throw new Error("blocked"); } }), empty);
  assert.deepEqual(writeProgress({ lessonStates: { good: "learning", bad: "mastered" }, bookmarkedLessonIds: ["x", 1, "x"] }, { setItem() { throw new Error("blocked"); } }), { version: 1, lessonStates: { good: "learning" }, coursePosition: null, bookmarkedLessonIds: ["x"] });
});
