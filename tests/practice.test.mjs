import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chapters, lessons } from "../content/curriculum.js";
import { getPracticeEntry, practiceCategories, practiceEntries, getSongAccompaniment, getSongForPractice } from "../content/practice.js";
import { songs } from "../content/music.js";
import { buildStaffDiagramModel } from "../src/components/staff-diagram.js";

test("Practice Studio has 24 unique entries across seven populated categories", () => {
  assert.equal(practiceEntries.length, 24);
  assert.equal(new Set(practiceEntries.map(({ id }) => id)).size, 24);
  assert.deepEqual(practiceCategories.map(({ id }) => practiceEntries.filter((entry) => entry.category === id).length), [4, 4, 5, 3, 2, 3, 3]);
  assert.ok(practiceEntries.every(({ title, difficulty, duration, objective, instructions, route }) => title && difficulty && duration && objective && instructions && route.startsWith("./entry/?id=")));
  assert.ok(practiceEntries.every(({ lessonIds }) => lessonIds.length && lessonIds.every((id) => lessons.some((lesson) => lesson.id === id))));
  assert.ok(practiceEntries.every(({ category }) => practiceCategories.some((item) => item.id === category)));
  assert.equal(getPracticeEntry("does-not-exist"), undefined);
});

test("five sight-reading entries use only allowed pitches, values, and complete 4/4 measures", () => {
  const entries = practiceEntries.filter(({ category }) => category === "sight-reading");
  assert.equal(entries.length, 5);
  const allowed = new Set(["C4", "D4", "E4", "F4", "G4"]);
  const beats = { quarter: 1, half: 2, whole: 4 };
  for (const entry of entries) {
    const model = buildStaffDiagramModel(entry.staff);
    assert.ok(entry.staff.notes.every(({ note, value }) => allowed.has(note) && Object.hasOwn(beats, value)));
    assert.ok(entry.staff.notes.every(({ finger }) => Number.isInteger(finger) && finger >= 1 && finger <= 5));
    const boundaries = [0, ...entry.staff.measureEnds];
    assert.equal(entry.staff.measureEnds.at(-1), model.totalBeats);
    for (let measure = 1; measure < boundaries.length; measure += 1) assert.equal(boundaries[measure] - boundaries[measure - 1], 4, `${entry.id} measure ${measure} is four beats`);
    assert.equal(entry.staff.timeSignature.join("/"), "4/4");
  }
});

test("songbook references canonical beginner songs and validates measure durations", () => {
  const songEntries = practiceEntries.filter(({ category }) => category === "songbook");
  assert.equal(songEntries.length, 3);
  assert.deepEqual(songEntries.map(({ songId }) => songId), ["mary-had-a-little-lamb", "hot-cross-buns", "ode-to-joy"]);
  for (const entry of songEntries) {
    const song = getSongForPractice(entry);
    assert.equal(song, songs[entry.songId]);
    for (const measure of song.measures) assert.equal(measure.events.reduce((total, event) => total + event.beats, 0), 4, `${song.id} measure ${measure.number}`);
  }
  assert.match(getSongForPractice(songEntries[2]).version, /C major, 4\/4/);
  assert.match(getSongAccompaniment("mary-had-a-little-lamb").variations[0].label, /sustained bass/i);
  assert.equal(getSongAccompaniment("mary-had-a-little-lamb").variations.length, 1);
  assert.equal(getSongAccompaniment("ode-to-joy"), undefined);
});

test("finger gym preserves practical five-note RH and LH finger sequences", () => {
  const walk = getPracticeEntry("five-finger-walk").exercise.patterns;
  assert.deepEqual(walk[0].rightHand.map(({ note, finger }) => [note, finger]), [["C4", 1], ["D4", 2], ["E4", 3], ["F4", 4], ["G4", 5]]);
  assert.deepEqual(walk[0].leftHand.map(({ note, finger }) => [note, finger]), [["C3", 5], ["D3", 4], ["E3", 3], ["F3", 2], ["G3", 1]]);
  assert.deepEqual(walk[1].rightHand.map(({ note, finger }) => [note, finger]), [["G4", 5], ["F4", 4], ["E4", 3], ["D4", 2], ["C4", 1]]);
  assert.deepEqual(walk[1].leftHand.map(({ note, finger }) => [note, finger]), [["G3", 1], ["F3", 2], ["E3", 3], ["D3", 4], ["C3", 5]]);
  assert.equal(getPracticeEntry("sustained-bass").exercise.variations.length, 1);
});

test("homework references available entries and sight-reading help remains optional", async () => {
  for (const entry of practiceEntries.filter(({ category }) => category === "homework")) {
    assert.equal(entry.items.reduce((total, item) => total + item.minutes, 0), Number.parseInt(entry.duration, 10));
    assert.ok(entry.items.every(({ id }) => getPracticeEntry(id)));
  }
  const source = await readFile(new URL("../src/practice.js", import.meta.url), "utf8");
  assert.match(source, /showNoteNames: false, showFingerNumbers: false/);
  assert.match(source, /\["showNoteNames", "Reveal note names"\]/);
  assert.match(source, /\["showFingerNumbers", "Reveal finger numbers"\]/);
  assert.doesNotMatch(source, /from ["'][^"']*progress\.js["']/);
  assert.equal(chapters.reduce((total, chapter) => total + chapter.lessonIds.length, 0), 24);
});
