import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chapters, lessons } from "../content/curriculum.js";
import { getPracticeEntry, practiceCategories, practiceEntries, getSongAccompaniment, getSongForPractice } from "../content/practice.js";
import { songs } from "../content/music.js";
import { buildStaffDiagramModel } from "../src/components/staff-diagram.js";
import { buildMelodyExerciseFromSong, buildMusicalExerciseModel, buildOctaveExerciseFromSong } from "../src/components/musical-exercise.js";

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

test("Songbook octave mode creates aligned RH and LH parts for all canonical songs", async () => {
  const entries = practiceEntries.filter(({ category }) => category === "songbook");
  const renderSource = await readFile(new URL("../src/practice.js", import.meta.url), "utf8");
  assert.match(renderSource, /buildOctaveExerciseFromSong\(song/);
  assert.match(renderSource, /if \(select\.value === "octaves"\)/);
  assert.match(renderSource, /buildMelodyExerciseFromSong\(song/);

  for (const entry of entries) {
    const song = getSongForPractice(entry);
    const exercise = buildOctaveExerciseFromSong(song);
    assert.equal(exercise.type, "independent-hands");
    assert.equal(exercise.variations.length, 1, `${song.id} is one simultaneous two-hand arrangement`);
    const [model] = buildMusicalExerciseModel(exercise);
    assert.equal(model.measures.length, song.measures.length);
    let previousRh = null;
    let previousLh = null;
    for (const [index, measure] of song.measures.entries()) {
      const aligned = model.measures[index];
      assert.equal(aligned.totalBeats, 4, `${song.id} measure ${measure.number} duration`);
      assert.equal(aligned.alignedPairs.length, 4, `${song.id} measure ${measure.number} beat columns`);
      const sourceEvents = measure.events.map((event) => typeof event === "string" ? { note: event, beats: 1 } : event);
      let beat = 0;
      for (const event of sourceEvents) {
        const rh = aligned.alignedPairs[beat].rh;
        const lh = aligned.alignedPairs[beat].lh;
        assert.equal(rh.note, `${event.note}4`);
        assert.equal(lh.note, `${event.note}3`);
        assert.equal(rh.finger, { C: 1, D: 2, E: 3, F: 4, G: 5 }[event.note]);
        assert.equal(lh.finger, { C: 5, D: 4, E: 3, F: 2, G: 1 }[event.note]);
        assert.equal(rh.onset, true);
        assert.equal(lh.onset, true);
        assert.equal(rh.action, previousRh === rh.note ? "repeat" : "new");
        assert.equal(lh.action, previousLh === lh.note ? "repeat" : "new");
        assert.equal(rh.durationBeats, event.beats);
        assert.equal(lh.durationBeats, event.beats);
        for (let heldBeat = 1; heldBeat < event.beats; heldBeat += 1) {
          assert.equal(aligned.alignedPairs[beat + heldBeat].rh.action, "sustain");
          assert.equal(aligned.alignedPairs[beat + heldBeat].lh.action, "sustain");
          assert.equal(aligned.alignedPairs[beat + heldBeat].rh.onset, false);
          assert.equal(aligned.alignedPairs[beat + heldBeat].lh.onset, false);
        }
        previousRh = rh.note;
        previousLh = lh.note;
        beat += event.beats;
      }
      for (let column = 0; column < 4; column += 1) {
        const { rh, lh } = aligned.alignedPairs[column];
        assert.equal(rh.action, lh.action, `${song.id} measure ${measure.number} beat ${column + 1} action aligns`);
        if (rh.action === "sustain") assert.equal(lh.continues, `${rh.continues.slice(0, -1)}3`);
      }
    }
  }
});

test("Songbook keeps single-hand melody views and available bass modes", () => {
  const songEntries = practiceEntries.filter(({ category }) => category === "songbook");
  const right = buildMelodyExerciseFromSong(getSongForPractice(songEntries[0]), { hands: ["right"], octaveByHand: { right: 4 }, fingerByNote: { right: { C: 1, D: 2, E: 3, F: 4, G: 5 } } });
  const left = buildMelodyExerciseFromSong(getSongForPractice(songEntries[0]), { hands: ["left"], octaveByHand: { left: 3 }, fingerByNote: { left: { C: 5, D: 4, E: 3, F: 2, G: 1 } } });
  assert.equal(right.versions.length, 1);
  assert.equal(right.versions[0].label, "Right hand");
  assert.equal(left.versions.length, 1);
  assert.equal(left.versions[0].label, "Left hand · one octave lower");
  for (const songId of ["mary-had-a-little-lamb", "hot-cross-buns"]) {
    const accompaniment = getSongAccompaniment(songId);
    assert.ok(accompaniment);
    assert.ok(buildMusicalExerciseModel(accompaniment).length, `${songId} bass accompaniment remains renderable`);
  }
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
