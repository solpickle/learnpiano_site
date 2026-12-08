import test from "node:test";
import assert from "node:assert/strict";
import { buildRhythmDiagramModel } from "../src/components/rhythm-diagram.js";

test("rhythm grid validates exact 2/4, 3/4 and 4/4 durations", () => {
  for (const [numerator, events] of [[2, [{ note: "C4", units: 4 }]], [3, [{ note: "C4", units: 6 }]], [4, [{ note: "C4", units: 8 }]]]) {
    assert.equal(buildRhythmDiagramModel({ timeSignature: [numerator, 4], events }).totalUnits, numerator * 2);
  }
  assert.throws(() => buildRhythmDiagramModel({ timeSignature: [3, 4], events: [{ note: "C4", units: 8 }] }), /expected 6/);
});

test("onsets, repeated presses, continuation holds, and rests remain distinct", () => {
  const model = buildRhythmDiagramModel({ timeSignature: [4, 4], events: [
    { note: "C4", units: 2 },
    { note: "C4", units: 1 },
    { rest: "eighth", units: 1 },
    { note: "D4", units: 4 },
  ] });
  assert.deepEqual(model.beats.map(({ action }) => action), ["new", "sustain", "repeat", "rest", "new", "sustain", "sustain", "sustain"]);
  assert.equal(model.beats[3].kind, "rest");
  assert.equal(model.beats[1].kind, "hold");
  assert.equal(model.beats[2].onset, true);
});

test("dotted durations use whole eighth-note units", () => {
  const model = buildRhythmDiagramModel({ timeSignature: [2, 4], events: [{ note: "C4", units: 3 }, { note: "D4", units: 1 }] });
  assert.deepEqual(model.beats.map(({ kind }) => kind), ["note", "hold", "hold", "note"]);
});
