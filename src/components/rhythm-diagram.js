const SVG = "http://www.w3.org/2000/svg";
let diagramNumber = 0;

export function buildRhythmDiagramModel({ timeSignature = [4, 4], events }) {
  const [numerator, denominator] = timeSignature;
  if (![2, 3, 4].includes(numerator) || denominator !== 4) throw new RangeError("Rhythm diagrams support simple 2/4, 3/4, and 4/4 measures.");
  const totalUnits = numerator * 2;
  const beats = [];
  let elapsed = 0;
  let previousNote = null;
  for (const event of events) {
    const units = event.units;
    if (!Number.isInteger(units) || units < 1) throw new RangeError("Rhythm durations must use positive whole eighth-note units.");
    const isRest = Boolean(event.rest);
    const repeated = !isRest && previousNote === event.note;
    for (let index = 0; index < units; index += 1) {
      beats.push(index === 0 && !isRest
        ? { kind: "note", note: event.note, onset: true, action: repeated ? "repeat" : "new", durationUnits: units }
        : isRest
          ? { kind: "rest", rest: event.rest, onset: false, action: "rest" }
          : { kind: "hold", note: event.note, onset: false, action: "sustain" });
    }
    if (isRest) previousNote = null;
    else previousNote = event.note;
    elapsed += units;
  }
  if (elapsed !== totalUnits) throw new RangeError(`This ${numerator}/4 measure has ${elapsed} eighth-note units; expected ${totalUnits}.`);
  const beatLabels = Array.from({ length: numerator }, (_, index) => [`${index + 1}`, "&"]).flat();
  return { timeSignature: [...timeSignature], totalUnits, beats, beatLabels };
}

export function createRhythmDiagram(config, doc = globalThis.document) {
  const model = buildRhythmDiagramModel(config);
  const width = Math.max(320, model.totalUnits * 40 + 20);
  const height = 116;
  const figure = doc.createElement("figure");
  figure.className = "rhythm-diagram";
  const svg = doc.createElementNS(SVG, "svg");
  const id = `rhythm-diagram-${++diagramNumber}`;
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-labelledby", `${id}-title ${id}-description`);
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  svg.append(el(doc, "title", { id: `${id}-title` }, config.title), el(doc, "desc", { id: `${id}-description` }, config.description));
  const cellWidth = (width - 30) / model.totalUnits;
  const start = 15;
  model.beatLabels.forEach((label, index) => svg.append(el(doc, "text", { class: "rhythm-count", x: start + (index + .5) * cellWidth, y: 18, "text-anchor": "middle" }, label)));
  svg.append(el(doc, "text", { class: "rhythm-time-signature", x: 2, y: 58 }, `${model.timeSignature[0]}/4`));
  model.beats.forEach((beat, index) => {
    const classes = { note: beat.action === "repeat" ? "is-repeat" : "is-onset", hold: "is-hold", rest: "is-rest" };
    const x = start + index * cellWidth;
    const box = el(doc, "rect", { class: `rhythm-cell ${classes[beat.kind]}`, x, y: 30, width: cellWidth - 2, height: 59, rx: 5 });
    svg.append(box);
    const label = beat.kind === "note" ? beat.note : beat.kind === "hold" ? "—" : "Rest";
    const detail = beat.kind === "note" ? beat.action === "repeat" ? "Repeat" : beat.durationUnits > 1 ? "Hold" : "Onset" : beat.kind === "hold" ? "Hold" : "Silence";
    svg.append(el(doc, "text", { class: "rhythm-note-label", x: x + cellWidth / 2, y: 54, "text-anchor": "middle" }, label));
    svg.append(el(doc, "text", { class: "rhythm-action-label", x: x + cellWidth / 2, y: 74, "text-anchor": "middle" }, detail));
  });
  const caption = doc.createElement("figcaption");
  caption.textContent = config.caption ?? `Count ${model.beatLabels.join(" ")}. A hold continues a note; a rest is silent.`;
  figure.append(svg, caption);
  return figure;
}

function el(doc, name, attributes, value) {
  const node = doc.createElementNS(SVG, name);
  for (const [key, item] of Object.entries(attributes)) node.setAttribute(key, String(item));
  if (value !== undefined) node.textContent = String(value);
  return node;
}
