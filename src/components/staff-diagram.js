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
const STEPS_FROM_E4 = Object.freeze({ C4: -2, D4: -1, E4: 0, F4: 1, G4: 2 });
const NOTE_VALUE_BEATS = Object.freeze({ quarter: 1, half: 2, whole: 4 });
let staffDiagramInstance = 0;

export function buildStaffDiagramModel(config) {
  const notes = [];
  let elapsedBeats = 0;
  for (const source of config.notes) {
    if (!(source.note in STEPS_FROM_E4)) throw new RangeError(`Staff diagrams support C4 through G4; received ${source.note}.`);
    const duration = source.value ?? "quarter";
    if (!(duration in NOTE_VALUE_BEATS)) throw new RangeError(`Unsupported staff-note value: ${duration}.`);
    const durationBeats = source.durationBeats ?? NOTE_VALUE_BEATS[duration];
    const step = STEPS_FROM_E4[source.note];
    const xBeat = elapsedBeats + durationBeats / 2;
    notes.push({ ...source, duration, durationBeats, startBeat: elapsedBeats, xBeat, x: STAFF_NOTE_START_X + xBeat * BEAT_WIDTH, step, y: STAFF_BOTTOM - step * STAFF_STEP });
    elapsedBeats += durationBeats;
  }
  return {
    notes,
    totalBeats: elapsedBeats,
    measureEnds: config.measureEnds ?? [],
    showTimeSignature: config.timeSignature ?? false,
    showNoteNames: config.showNoteNames ?? false,
    showFingerNumbers: config.showFingerNumbers ?? false,
    showStaffSteps: config.showStaffSteps ?? false,
    clefBounds: { left: CLEF_ORIGIN_X + CLEF_PATH_BOUNDS.left, right: CLEF_ORIGIN_X + CLEF_PATH_BOUNDS.right },
    timeSignatureBounds: config.timeSignature ? { left: TIME_SIGNATURE_X - 8, right: TIME_SIGNATURE_X + 8 } : null,
    noteStartX: STAFF_NOTE_START_X,
    width: Math.max(MIN_STAFF_WIDTH, STAFF_NOTE_START_X + Math.max(elapsedBeats, 1) * BEAT_WIDTH + (config.showStaffSteps ? 32 : 20)),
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
    if (note.note === "C4") svg.append(svgEl(doc, "line", { class: "staff-ledger-line", x1: x - 11, x2: x + 11, y1: y, y2: y }));
    svg.append(svgEl(doc, "ellipse", {
      class: `staff-notehead ${note.duration === "quarter" ? "is-filled" : "is-open"}`,
      cx: x, cy: y, rx: 7, ry: 5, transform: `rotate(-18 ${x} ${y})`,
    }));
    if (note.duration !== "whole") {
      svg.append(svgEl(doc, "line", { class: "staff-note-stem", x1: x + 6, x2: x + 6, y1: y, y2: y - 32 }));
    }
    if (model.showNoteNames) svg.append(svgEl(doc, "text", { class: "staff-note-label", x, y: 145, "text-anchor": "middle" }, note.note));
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
      return { note: `${value.note}${octave}`, value: value.beats === 1 ? "quarter" : value.beats === 2 ? "half" : "whole", finger: fingerByNote[value.note] };
    }));
    const measureEnds = [];
    let beatTotal = 0;
    for (const { events } of measures) {
      beatTotal += events.reduce((sum, event) => sum + (typeof event === "string" ? 1 : event.beats), 0);
      measureEnds.push(beatTotal);
    }
    score.append(createStaffDiagram({
      title: `${song.title}: ${hand} hand, ${phrase.title}`,
      description: `Treble-clef notation for ${hand} hand ${phrase.title}. Note names and finger numbers are written below the staff. Open noteheads show longer notes; bar lines mark measures.`,
      caption: phrase.title,
      notes,
      measureEnds,
      timeSignature: song.timeSignature,
      showNoteNames,
      showFingerNumbers,
    }, doc));
  }
  return score;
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
