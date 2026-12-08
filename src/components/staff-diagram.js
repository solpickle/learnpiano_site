const SVG = "http://www.w3.org/2000/svg";
const STAFF_TOP = 36;
const STAFF_LINE_GAP = 16;
const STAFF_STEP = STAFF_LINE_GAP / 2;
const STAFF_BOTTOM = STAFF_TOP + 4 * STAFF_LINE_GAP;
const BEAT_WIDTH = 36;
const CLEF_ORIGIN_X = 4;
const CLEF_PATH_BOUNDS = Object.freeze({ left: 12, right: 51 });
const STAFF_NOTE_START_X = 112;
const TIME_SIGNATURE_X = 74;
const MIN_STAFF_WIDTH = 320;
const STEPS_FROM_E4 = Object.freeze({ C4: -2, D4: -1, E4: 0, F4: 1, G4: 2, A4: 3, B4: 4, C5: 5, D5: 6, E5: 7, F5: 8 });
const NOTE_VALUE_UNITS = Object.freeze({ eighth: 1, quarter: 2, "dotted-quarter": 3, half: 4, "dotted-half": 6, whole: 8 });
let staffDiagramInstance = 0;

export function buildStaffDiagramModel(config) {
  const notes = [];
  const measureEndUnits = config.measureEndUnits ?? (config.measureEnds ?? []).map((beats) => beats * 2);
  let elapsedUnits = 0;
  let measureIndex = 0;
  let accidentalState = new Map();
  for (const source of config.notes) {
    while (measureIndex < measureEndUnits.length && elapsedUnits >= measureEndUnits[measureIndex]) {
      measureIndex += 1;
      accidentalState = new Map();
    }
    const match = source.rest ? null : /^(?<letter>[A-G])(?<accidental>[#b♯♭]?)(?<octave>[45])$/.exec(source.note);
    if (!source.rest && (!match || !(source.note.replace(/[b#♭♯]/, "") in STEPS_FROM_E4))) throw new RangeError(`Unsupported staff pitch spelling: ${source.note}.`);
    const duration = source.value ?? "quarter";
    if (!(duration in NOTE_VALUE_UNITS)) throw new RangeError(`Unsupported staff-note value: ${duration}.`);
    const durationUnits = source.durationUnits ?? NOTE_VALUE_UNITS[duration];
    if (!Number.isInteger(durationUnits) || durationUnits < 1) throw new RangeError(`Staff duration must use positive integer eighth-note units: ${durationUnits}.`);
    const pitch = source.rest ? null : source.note.replace(/[b#♭♯]/, "");
    const step = pitch ? STEPS_FROM_E4[pitch] : 2;
    const accidental = source.rest ? "" : match.groups.accidental;
    const accidentalKey = source.rest ? null : `${match.groups.letter}${match.groups.octave}`;
    const normalizedAccidental = accidental === "#" ? "♯" : accidental === "b" ? "♭" : accidental;
    let displayAccidental = normalizedAccidental;
    if (!source.rest) {
      const previousAccidental = accidentalState.get(accidentalKey);
      if (normalizedAccidental) {
        if (previousAccidental === normalizedAccidental) displayAccidental = "";
        accidentalState.set(accidentalKey, normalizedAccidental);
      } else {
        displayAccidental = previousAccidental ? "♮" : "";
        accidentalState.set(accidentalKey, "");
      }
    }
    const xUnits = elapsedUnits + durationUnits / 2;
    const wholeMeasureRest = source.rest === "whole" && duration === "whole" && config.timeSignature && [2, 3].includes(config.timeSignature[0]) && durationUnits === config.timeSignature[0] * 2;
    if (source.rest && !["eighth", "quarter", "half", "whole"].includes(source.rest)) throw new RangeError(`Unsupported staff rest value: ${source.rest}.`);
    if (source.rest && source.rest !== duration && !wholeMeasureRest) throw new RangeError(`Staff rest symbol "${source.rest}" must match its duration value "${duration}".`);
    if (!wholeMeasureRest && durationUnits !== NOTE_VALUE_UNITS[duration]) throw new RangeError(`Staff duration value "${duration}" requires ${NOTE_VALUE_UNITS[duration]} eighth-note units; received ${durationUnits}.`);
    notes.push({ ...source, accidental, displayAccidental, duration, durationUnits, durationBeats: durationUnits / 2, startUnits: elapsedUnits, xUnits, x: STAFF_NOTE_START_X + xUnits * BEAT_WIDTH / 2, step, y: STAFF_BOTTOM - step * STAFF_STEP });
    elapsedUnits += durationUnits;
  }
  for (const [index, end] of measureEndUnits.entries()) {
    if (!Number.isInteger(end) || end < 1 || (index && end <= measureEndUnits[index - 1]) || end > elapsedUnits) throw new RangeError("Staff measure boundaries must be increasing eighth-note units within the phrase.");
  }
  if (config.timeSignature) {
    const [numerator, denominator] = config.timeSignature;
    if (![2, 3, 4].includes(numerator) || denominator !== 4) throw new RangeError("Staff diagrams support simple 2/4, 3/4, and 4/4 measures.");
    if (elapsedUnits % (numerator * 2) !== 0) throw new RangeError(`The written phrase must fill complete ${numerator}/4 measures.`);
    if (measureEndUnits.length && measureEndUnits.at(-1) !== elapsedUnits) throw new RangeError("The final bar line must match the total written duration.");
    let previousEnd = 0;
    for (const end of measureEndUnits) {
      if (end - previousEnd !== numerator * 2) throw new RangeError(`Each ${numerator}/4 staff measure must contain ${numerator} quarter-note beats.`);
      previousEnd = end;
    }
  }
  return {
    notes,
    totalBeatUnits: elapsedUnits,
    totalBeats: elapsedUnits / 2,
    measureEnds: measureEndUnits.map((units) => units / 2),
    measureEndUnits,
    showTimeSignature: config.timeSignature ?? false,
    showNoteNames: config.showNoteNames ?? false,
    showFingerNumbers: config.showFingerNumbers ?? false,
    showStaffSteps: config.showStaffSteps ?? false,
    clefBounds: { left: CLEF_ORIGIN_X + CLEF_PATH_BOUNDS.left, right: CLEF_ORIGIN_X + CLEF_PATH_BOUNDS.right },
    timeSignatureBounds: config.timeSignature ? { left: TIME_SIGNATURE_X - 8, right: TIME_SIGNATURE_X + 8 } : null,
    noteStartX: STAFF_NOTE_START_X,
    width: Math.max(MIN_STAFF_WIDTH, STAFF_NOTE_START_X + Math.max(elapsedUnits / 2, 1) * BEAT_WIDTH + (config.showStaffSteps ? 32 : 20)),
  };
}

export function createStaffDiagram(config, doc = globalThis.document) {
  const model = buildStaffDiagramModel(config);
  const startX = model.noteStartX;
  const width = model.width;
  const height = 184;
  const figure = doc.createElement("figure");
  figure.className = "staff-diagram";
  const svg = doc.createElementNS(SVG, "svg");
  const id = `staff-diagram-${++staffDiagramInstance}`;
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-labelledby", `${id}-title ${id}-description`);
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  svg.append(
    svgEl(doc, "title", { id: `${id}-title` }, config.title),
    svgEl(doc, "desc", { id: `${id}-description` }, config.description),
  );

  for (let line = 0; line < 5; line += 1) {
    const y = STAFF_TOP + line * STAFF_LINE_GAP;
    svg.append(svgEl(doc, "line", { class: "staff-line", x1: CLEF_ORIGIN_X + 6, x2: width - 10, y1: y, y2: y }));
  }
  const clefX = CLEF_ORIGIN_X;
  svg.append(svgEl(doc, "path", { class: "staff-treble-clef", d: "M 39 17 C 31 27 23 48 20 69 C 16 91 21 104 33 104 C 43 104 47 95 42 88 C 37 81 27 83 24 90 C 21 97 28 102 35 98 C 44 92 44 72 39 51 C 35 32 29 22 24 25 C 19 28 22 36 28 35 C 35 34 38 25 39 17 M 33 102 C 19 105 12 114 17 124 C 23 135 42 132 47 119 C 51 108 42 101 33 102", transform: `translate(${clefX} 0)` }));

  if (model.showTimeSignature) {
    const [beats, beatUnit] = model.showTimeSignature;
    svg.append(svgEl(doc, "text", { class: "staff-time-signature", x: TIME_SIGNATURE_X, y: STAFF_TOP + 25, "text-anchor": "middle" }, beats));
    svg.append(svgEl(doc, "text", { class: "staff-time-signature", x: TIME_SIGNATURE_X, y: STAFF_TOP + 52, "text-anchor": "middle" }, beatUnit));
  }

  for (const measureEnd of model.measureEnds) {
    const x = startX + measureEnd * BEAT_WIDTH;
    svg.append(svgEl(doc, "line", { class: "staff-bar-line", x1: x, x2: x, y1: STAFF_TOP, y2: STAFF_BOTTOM }));
  }

  if (model.showStaffSteps) {
    for (let position = 0; position < 9; position += 1) {
      const y = STAFF_BOTTOM - position * STAFF_STEP + 3.5;
      svg.append(svgEl(doc, "text", { class: "staff-line-label", x: width - 7, y, "text-anchor": "end" }, String(position + 1)));
    }
  }

  model.notes.forEach((note) => {
    const x = note.x;
    const y = note.y;
    if (note.rest) {
      svg.append(drawRest(doc, note.rest, x, y));
      return;
    }
    if (note.note.replace(/[b#♭♯]/, "") === "C4") svg.append(svgEl(doc, "line", { class: "staff-ledger-line", x1: x - 11, x2: x + 11, y1: y, y2: y }));
    if (note.displayAccidental) svg.append(svgEl(doc, "text", { class: "staff-accidental", x: x - 13, y: y + 4, "text-anchor": "middle" }, note.displayAccidental));
    svg.append(svgEl(doc, "ellipse", {
      class: `staff-notehead ${note.durationUnits < 4 ? "is-filled" : "is-open"}`,
      cx: x, cy: y, rx: 7, ry: 5, transform: `rotate(-18 ${x} ${y})`,
    }));
    if (note.durationUnits < 8) {
      svg.append(svgEl(doc, "line", { class: "staff-note-stem", x1: x + 6, x2: x + 6, y1: y, y2: y - 32 }));
      if (note.durationUnits === 1) svg.append(svgEl(doc, "path", { class: "staff-note-flag", d: `M ${x + 6} ${y - 32} Q ${x + 20} ${y - 26} ${x + 14} ${y - 17}` }));
    }
    if ([3, 6].includes(note.durationUnits)) svg.append(svgEl(doc, "circle", { class: "staff-note-dot", cx: x + 11, cy: y, r: 1.8 }));
    if (model.showNoteNames) svg.append(svgEl(doc, "text", { class: "staff-note-label", x, y: 145, "text-anchor": "middle" }, note.note.replace("#", "♯").replace("b", "♭")));
    if (model.showFingerNumbers && note.finger !== undefined) svg.append(svgEl(doc, "text", { class: "staff-finger-label", x, y: 164, "text-anchor": "middle" }, note.finger));
  });

  figure.append(svg);
  if (config.caption) figure.append(makeCaption(doc, config.caption));
  return figure;
}

export function createStaffSongScore(song, { octave = 4, hand = "right", fingerByNote, measureGroups = song.measures.map(({ number }) => ({ title: `Measure ${number}`, measureNumbers: [number] })), showNoteNames = true, showFingerNumbers = true } = {}, doc = globalThis.document) {
  const score = doc.createElement("div");
  score.className = `staff-song-score is-${hand}-hand`;
  for (const phrase of measureGroups) {
    const measures = song.measures.filter(({ number }) => phrase.measureNumbers.includes(number));
    const notes = measures.flatMap(({ events }) => events.map((event) => {
      const value = typeof event === "string" ? { note: event, beats: 1 } : event;
      const durationUnits = value.rest ? value.durationUnits : value.beats * 2;
      const writtenValue = value.rest ?? (durationUnits === 1 ? "eighth" : durationUnits === 2 ? "quarter" : durationUnits === 3 ? "dotted-quarter" : durationUnits === 4 ? "half" : durationUnits === 6 ? "dotted-half" : "whole");
      return { ...(value.rest ? { rest: value.rest } : { note: `${value.note}${octave}`, finger: value.fingers?.[hand] ?? fingerByNote[value.note] }), value: writtenValue, durationUnits };
    }));
    const measureEnds = [];
    let beatTotal = 0;
    for (const { events } of measures) {
      beatTotal += events.reduce((sum, event) => sum + (typeof event === "string" ? 2 : event.rest ? event.durationUnits : event.beats * 2), 0);
      measureEnds.push(beatTotal);
    }
    score.append(createStaffDiagram({
      title: `${song.title}: ${hand} hand, ${phrase.title}`,
      description: `Treble-clef notation for ${hand} hand ${phrase.title}. Note names and finger numbers are written below the staff. Open noteheads show longer notes; bar lines mark measures.`,
      caption: phrase.title,
      notes,
      measureEndUnits: measureEnds,
      timeSignature: song.timeSignature,
      showNoteNames,
      showFingerNumbers,
    }, doc));
  }
  return score;
}

function drawRest(doc, kind, x, y) {
  if (kind === "whole") return svgEl(doc, "rect", { class: "staff-rest", x: x - 5, y: STAFF_TOP + STAFF_LINE_GAP - 3, width: 10, height: 5 });
  if (kind === "half") return svgEl(doc, "rect", { class: "staff-rest", x: x - 5, y: STAFF_TOP + 2 * STAFF_LINE_GAP - 2, width: 10, height: 5 });
  if (kind === "eighth") return svgEl(doc, "path", { class: "staff-rest", d: `M ${x} ${STAFF_TOP + 13} l -3 8 5 5 -5 6 5 5 -5 6 5 6` });
  return svgEl(doc, "path", { class: "staff-rest", d: `M ${x + 2} ${STAFF_TOP + 13} l -5 7 5 5 -5 6 5 5 -5 6 5 5` });
}

function makeCaption(doc, text) {
  const caption = doc.createElement("figcaption");
  caption.textContent = text;
  return caption;
}

function svgEl(doc, name, attributes, text) {
  const element = doc.createElementNS(SVG, name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
  if (text !== undefined) element.textContent = String(text);
  return element;
}
