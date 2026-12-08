import test from "node:test";
import assert from "node:assert/strict";
import { buildScale, getEnharmonicPairs, getIntervalQuality, isEnharmonicPair, pitchClass, semitonesBetween, transposeSongToScale } from "../src/components/music-theory.js";
import { maryHadALittleLamb } from "../content/music.js";

test("major and natural-minor formulas produce correctly spelled scales", () => {
  for (const [tonic, pitches] of Object.entries({
    C: ["C", "D", "E", "F", "G", "A", "B", "C"],
    G: ["G", "A", "B", "C", "D", "E", "F♯", "G"],
    F: ["F", "G", "A", "B♭", "C", "D", "E", "F"],
    D: ["D", "E", "F♯", "G", "A", "B", "C♯", "D"],
  })) assert.deepEqual(buildScale(tonic, "major").map(({ pitch }) => pitch), pitches);
  assert.deepEqual(buildScale("A", "natural-minor").map(({ pitch }) => pitch), ["A", "B", "C", "D", "E", "F", "G", "A"]);
  assert.deepEqual(buildScale("E", "natural-minor").map(({ pitch }) => pitch), ["E", "F♯", "G", "A", "B", "C", "D", "E"]);
  assert.deepEqual(buildScale("C", "natural-minor").map(({ pitch }) => pitch), ["C", "D", "E♭", "F", "G", "A♭", "B♭", "C"]);
});

test("pitch distances, interval number examples, and enharmonic spellings are accurate", () => {
  assert.equal(semitonesBetween("C", "C♯"), 1);
  assert.equal(semitonesBetween("C", "D"), 2);
  assert.equal(semitonesBetween("E", "F"), 1);
  assert.equal(semitonesBetween("B", "C"), 1);
  assert.equal(semitonesBetween("C4", "C5"), 12);
  assert.equal(semitonesBetween("C", "E♭"), 3);
  assert.equal(semitonesBetween("C", "E"), 4);
  assert.equal(getIntervalQuality(3, 3), "Minor third");
  assert.equal(getIntervalQuality(3, 4), "Major third");
  assert.equal(getIntervalQuality(2, 1), "Minor second");
  assert.equal(semitonesBetween("C", "D♭"), 1);
  assert.equal(pitchClass("F♯"), pitchClass("G♭"));
  assert.ok(isEnharmonicPair("C♯", "D♭"));
  assert.equal(getEnharmonicPairs().length, 5);
});

test("scale-degree transposition preserves canonical melody durations and spellings", () => {
  const transposed = transposeSongToScale(maryHadALittleLamb, "C", "G");
  assert.deepEqual(transposed.measures.slice(0, 2).flatMap(({ events }) => events.map((event) => event.note)), ["B", "A", "G", "A", "B", "B", "B"]);
  assert.deepEqual(transposed.measures.map(({ events }) => events.map((event) => event.beats)), maryHadALittleLamb.measures.map(({ events }) => events.map((event) => event.beats)));
  assert.deepEqual(transposeSongToScale(maryHadALittleLamb, "C", "C", "major").measures, maryHadALittleLamb.measures);
  assert.notEqual(transposed, maryHadALittleLamb);
});
