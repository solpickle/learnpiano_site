import test from "node:test";
import assert from "node:assert/strict";
import { readProgress, setCoursePosition, setLessonState, toggleBookmark, writeProgress } from "../src/progress.js";

function memoryStorage(initial = null) {
  let value = initial;
  return { getItem: () => value, setItem: (_key, next) => { value = next; }, value: () => value };
}

test("states and bookmarks persist without changing an existing guided position", () => {
  const storage = memoryStorage();
  let progress = readProgress(storage);
  progress = setCoursePosition(progress, "keyboard-02");
  progress = setLessonState(progress, "keyboard-01", "learning");
  progress = toggleBookmark(progress, "keyboard-02");
  writeProgress(progress, storage);
  assert.deepEqual(readProgress(storage), progress);
  assert.equal(progress.coursePosition, "keyboard-02");
  assert.equal(progress.lessonStates["keyboard-01"], "learning");
  assert.deepEqual(progress.bookmarkedLessonIds, ["keyboard-02"]);
  assert.deepEqual(toggleBookmark(progress, "keyboard-02").bookmarkedLessonIds, []);
  assert.deepEqual(setLessonState(progress, "keyboard-01", "not-explored").lessonStates, {});
  const comfortable = setLessonState(progress, "keyboard-01", "comfortable");
  assert.equal(comfortable.lessonStates["keyboard-01"], "comfortable");
  assert.equal(comfortable.coursePosition, "keyboard-02");
});

test("progress tolerates malformed data, unsupported versions and unavailable storage", () => {
  const empty = { version: 1, lessonStates: {}, coursePosition: null, bookmarkedLessonIds: [] };
  assert.deepEqual(readProgress(memoryStorage("nope")), empty);
  assert.deepEqual(readProgress(memoryStorage(JSON.stringify({ version: 99 }))), empty);
  assert.deepEqual(readProgress({ getItem() { throw new Error("blocked"); } }), empty);
  assert.deepEqual(writeProgress({ lessonStates: { good: "learning", bad: "mastered" }, bookmarkedLessonIds: ["x", 1, "x"] }, { setItem() { throw new Error("blocked"); } }), { version: 1, lessonStates: { good: "learning" }, coursePosition: null, bookmarkedLessonIds: ["x"] });
});
