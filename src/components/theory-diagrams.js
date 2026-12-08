const SVG = "http://www.w3.org/2000/svg";
let diagramSequence = 0;

export function createTheoryDiagram(config, doc = globalThis.document) {
  const dimensions = config.kind === "keyboard-distance" ? [360, 205]
      : config.kind === "scale-comparison" ? [360, 240]
        : config.kind === "scale" ? [360, 220]
      : config.kind === "intervals" || config.kind === "enharmonic" ? [360, Math.max(130, 36 + config.items.length * 35)]
        : [360, 175];
  const figure = doc.createElement("figure");
  figure.className = `theory-diagram is-${config.kind}`;
  const svg = doc.createElementNS(SVG, "svg");
  const id = `theory-diagram-${++diagramSequence}`;
  svg.setAttribute("viewBox", `0 0 ${dimensions[0]} ${dimensions[1]}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-labelledby", `${id}-title ${id}-description`);
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  svg.append(el(doc, "title", { id: `${id}-title` }, config.title), el(doc, "desc", { id: `${id}-description` }, config.description));
  if (config.kind === "keyboard-distance") drawKeyboardDistance(doc, svg);
  else if (config.kind === "scale") {
    drawScale(doc, svg, config.scale, 16, 52, config.intervals ?? true);
    drawScaleKeyboard(doc, svg, config.scale);
  }
  else if (config.kind === "scale-comparison") {
    drawScale(doc, svg, config.major, 20, 65, true, "Major");
    drawScale(doc, svg, config.minor, 20, 162, true, "Natural minor");
  } else if (config.kind === "intervals") drawIntervals(doc, svg, config.items);
  else if (config.kind === "enharmonic") drawEnharmonics(doc, svg, config.items);
  else throw new RangeError(`Unknown theory diagram: ${config.kind}.`);
  figure.append(svg);
  if (config.caption) { const caption = doc.createElement("figcaption"); caption.textContent = config.caption; figure.append(caption); }
  return figure;
}

function drawKeyboardDistance(doc, svg) {
  const x0 = 22, top = 42, whiteWidth = 39, whiteHeight = 110, blackWidth = 23, blackHeight = 76;
  const labels = ["C", "D", "E", "F", "G", "A", "B", "C"];
  const semitoneX = x0 + whiteWidth;
  labels.forEach((note, index) => svg.append(el(doc, "rect", {
    class: `theory-key ${index === 0 ? "is-tonic" : index === 1 ? "is-distance" : ""}`,
    x: x0 + index * whiteWidth, y: top, width: whiteWidth, height: whiteHeight, rx: 3,
  }), el(doc, "text", { class: "theory-key-label", x: x0 + index * whiteWidth + whiteWidth / 2, y: top + 96, "text-anchor": "middle" }, note)));
  const blackPairs = [0, 1, 3, 4, 5];
  blackPairs.forEach((after) => {
    const cx = x0 + (after + 1) * whiteWidth;
    const isCSharp = after === 0;
    svg.append(el(doc, "rect", { class: `theory-black-key ${isCSharp ? "is-semitone" : ""}`, x: cx - blackWidth / 2, y: top, width: blackWidth, height: blackHeight, rx: 3 }));
    if (isCSharp) svg.append(el(doc, "text", { class: "theory-black-label", x: cx, y: top + 48, "text-anchor": "middle" }, "C♯"));
  });
  const cCenter = x0 + whiteWidth / 2;
  const dCenter = x0 + whiteWidth * 1.5;
  svg.append(el(doc, "path", { class: "theory-distance-arc", d: `M ${cCenter} ${top - 5} Q ${(cCenter + semitoneX) / 2} 3 ${semitoneX} ${top - 5}` }));
  svg.append(el(doc, "text", { class: "theory-interval-label", x: (cCenter + semitoneX) / 2, y: 18, "text-anchor": "middle" }, "1 semitone"));
  svg.append(el(doc, "path", { class: "theory-whole-bracket", d: `M ${cCenter} ${top + whiteHeight + 11} v 8 h ${dCenter - cCenter} v -8` }));
  svg.append(el(doc, "text", { class: "theory-interval-label", x: x0 + whiteWidth, y: 182, "text-anchor": "middle" }, "1 whole tone"));
}

function drawScale(doc, svg, scale, x, y, intervals = true, label = "") {
  if (!scale?.length || scale.length !== 8) throw new TypeError("Scale diagrams require eight notes including the repeated tonic.");
  if (label) svg.append(el(doc, "text", { class: "theory-row-label", x, y: y - 26 }, label));
  const nodeWidth = 35, spacing = 43;
  for (let index = 0; index < scale.length; index += 1) {
    const center = x + index * spacing + nodeWidth / 2;
    if (index < scale.length - 1 && intervals) {
      const semitones = (scale[index + 1].pitchClass - scale[index].pitchClass + 12) % 12;
      const labelText = semitones === 1 ? "H" : "W";
      svg.append(el(doc, "text", { class: `theory-step ${labelText === "H" ? "is-half-step" : "is-whole-step"}`, x: center + spacing / 2, y: y - 8, "text-anchor": "middle" }, labelText));
    }
    svg.append(el(doc, "rect", { class: `theory-note-box ${index === 0 || index === scale.length - 1 ? "is-tonic" : ""}`, x: x + index * spacing, y, width: nodeWidth, height: 42, rx: 7 }));
    svg.append(el(doc, "text", { class: `theory-note-label ${index === 0 || index === scale.length - 1 ? "is-tonic" : ""}`, x: center, y: y + 25, "text-anchor": "middle" }, scale[index].pitch));
    svg.append(el(doc, "text", { class: "theory-degree-label", x: center, y: y + 60, "text-anchor": "middle" }, String(scale[index].degree)));
  }
  if (!label && intervals) svg.append(el(doc, "text", { class: "theory-row-label", x: 180, y: y + 78, "text-anchor": "middle" }, "Scale degrees"));
}

function drawScaleKeyboard(doc, svg, scale) {
  const x = 34, y = 148, keyWidth = 37, keyHeight = 38;
  const pitchClasses = new Set(scale.slice(0, 7).map(({ pitchClass }) => pitchClass));
  const tonicPitchClass = scale[0].pitchClass;
  const tonic = scale[0].pitch;
  svg.append(el(doc, "text", { class: "theory-keyboard-reference-label", x, y: 143 }, `C–C keyboard reference · tonic ${tonic}`));
  const whiteClasses = [0, 2, 4, 5, 7, 9, 11, 0];
  const whiteNames = ["C", "D", "E", "F", "G", "A", "B", "C"];
  whiteClasses.forEach((pitch, index) => svg.append(el(doc, "rect", {
    class: `theory-key ${pitchClasses.has(pitch) ? "is-in-scale" : ""} ${pitch === tonicPitchClass ? "is-tonic" : ""}`,
    x: x + index * keyWidth, y, width: keyWidth, height: keyHeight, rx: 2,
  }), el(doc, "text", { class: "theory-key-label", x: x + index * keyWidth + keyWidth / 2, y: y + 31, "text-anchor": "middle" }, whiteNames[index])));
  const blackKeys = [{ after: 0, pitch: 1 }, { after: 1, pitch: 3 }, { after: 3, pitch: 6 }, { after: 4, pitch: 8 }, { after: 5, pitch: 10 }];
  blackKeys.forEach(({ after, pitch }) => svg.append(el(doc, "rect", {
    class: `theory-black-key ${pitchClasses.has(pitch) ? "is-in-scale" : ""} ${pitch === tonicPitchClass ? "is-tonic" : ""}`,
    x: x + (after + 1) * keyWidth - 8, y, width: 16, height: 25, rx: 2,
  })));
}

function drawIntervals(doc, svg, items) {
  items.forEach((item, index) => {
    const y = 26 + index * 35;
    svg.append(el(doc, "text", { class: "theory-interval-notes", x: 8, y: y + 4 }, `${item.from}  →  ${item.to}`));
    svg.append(el(doc, "line", { class: "theory-interval-line", x1: 135, y1: y, x2: 202, y2: y }));
    svg.append(el(doc, "circle", { class: "theory-interval-point", cx: 135, cy: y, r: 4 }), el(doc, "circle", { class: "theory-interval-point", cx: 202, cy: y, r: 4 }));
    svg.append(el(doc, "text", { class: "theory-interval-name", x: 218, y: y + 4 }, `${item.name} · ${item.semitones} semitones`));
  });
}

function drawEnharmonics(doc, svg, items) {
  svg.append(el(doc, "text", { class: "theory-row-label", x: 90, y: 20, "text-anchor": "middle" }, "Sharp spelling"));
  svg.append(el(doc, "text", { class: "theory-row-label", x: 270, y: 20, "text-anchor": "middle" }, "Flat spelling"));
  items.forEach((item, index) => {
    const y = 42 + index * 31;
    svg.append(el(doc, "rect", { class: "theory-enharmonic-key", x: 30, y: y - 19, width: 120, height: 25, rx: 5 }), el(doc, "rect", { class: "theory-enharmonic-key", x: 210, y: y - 19, width: 120, height: 25, rx: 5 }));
    svg.append(el(doc, "text", { class: "theory-enharmonic-label", x: 90, y, "text-anchor": "middle" }, item.sharp), el(doc, "text", { class: "theory-enharmonic-label", x: 270, y, "text-anchor": "middle" }, item.flat));
    svg.append(el(doc, "text", { class: "theory-equals", x: 180, y, "text-anchor": "middle" }, "="));
  });
}

function el(doc, name, attributes, value) {
  const node = doc.createElementNS(SVG, name);
  for (const [key, item] of Object.entries(attributes)) node.setAttribute(key, String(item));
  if (value !== undefined) node.textContent = String(value);
  return node;
}
