const noteNames = ["C", "D", "E", "F", "G", "A", "B"];
const blackKeyPairs = [
  { left: "C", right: "D", whiteIndexInOctave: 0 }, { left: "D", right: "E", whiteIndexInOctave: 1 },
  { left: "F", right: "G", whiteIndexInOctave: 3 }, { left: "G", right: "A", whiteIndexInOctave: 4 }, { left: "A", right: "B", whiteIndexInOctave: 5 },
];
export function getKeyboardLayout(octaves = 2, startOctave = 4) {
  if (!Number.isInteger(octaves) || octaves < 1 || octaves > 4) throw new RangeError("Keyboard diagrams support one to four octaves.");
  return {
    octaves, startOctave,
    whiteKeys: Array.from({ length: octaves * 7 + 1 }, (_, index) => ({ index, note: noteNames[index % 7], octave: Math.floor(index / 7), absoluteOctave: startOctave + Math.floor(index / 7) })),
    blackKeys: Array.from({ length: octaves }, (_, octave) => blackKeyPairs.map((pair) => ({ ...pair, octave, whiteIndexAfter: octave * 7 + pair.whiteIndexInOctave + 1 }))).flat().map((key, index) => ({ ...key, index })),
  };
}
export function buildKeyboardDiagramModel(variant, octaves = 2, options = {}) {
  if (!["groups", "patterns", "notes", "landmarks", "direction", "octaves", "finger-placement"].includes(variant)) throw new RangeError(`Unknown keyboard diagram variant: ${variant}`);
  const layout = getKeyboardLayout(octaves, options.startOctave ?? 4);
  const groups = Array.from({ length: octaves }, (_, octave) => [
    { octave, type: "two", label: "Group of two black keys", startWhiteIndex: octave * 7, endWhiteIndex: octave * 7 + 3 },
    { octave, type: "three", label: "Group of three black keys", startWhiteIndex: octave * 7 + 3, endWhiteIndex: octave * 7 + 7 },
  ]).flat();
  const highlights = options.highlightedWhiteIndices ?? (variant === "notes" ? Array.from({ length: octaves + 1 }, (_, index) => index * 7) : variant === "octaves" ? Array.from({ length: octaves + 1 }, (_, index) => index * 7) : []);
  return { ...layout, variant, highlightedWhiteIndices: highlights,
    groups: ["groups", "landmarks"].includes(variant) ? groups : [],
    patterns: variant === "patterns" ? Array.from({ length: octaves }, (_, octave) => ({ octave, label: `Pattern ${octave + 1}`, startWhiteIndex: octave * 7, endWhiteIndex: octave * 7 + 7 })) : [],
  };
}
export function createKeyboardDiagram(config, doc = globalThis.document) {
  const { variant, title, description, caption, octaves = 2 } = config;
  const model = buildKeyboardDiagramModel(variant, octaves, config);
  const keyWidth = 28, blackWidth = 18, width = model.whiteKeys.length * keyWidth;
  const height = ["notes", "direction"].includes(variant) ? 218 : variant === "octaves" ? 204 : 190;
  const figure = doc.createElement("figure"); figure.className = "keyboard-diagram";
  const svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg");
  const diagramId = `keyboard-${variant}-${++diagramSequence}`;
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`); svg.setAttribute("role", "img");
  svg.setAttribute("aria-labelledby", `${diagramId}-title ${diagramId}-description`); svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  svg.append(svgElement(doc, "title", { id: `${diagramId}-title` }, title), svgElement(doc, "desc", { id: `${diagramId}-description` }, description));
  model.whiteKeys.forEach((key) => {
    const specificHighlight = config.keyHighlights?.find(({ index }) => index === key.index);
    const highlighted = Boolean(specificHighlight) || model.highlightedWhiteIndices.includes(key.index);
    let fillClass = highlighted ? "is-highlighted" : "";
    if (highlighted && config.highlightTone === "blue") fillClass = "is-blue";
    if (highlighted && config.highlightTone === "green") fillClass = "is-green";
    if (specificHighlight?.tone === "blue") fillClass = "is-blue";
    if (specificHighlight?.tone === "green") fillClass = "is-green";
    if (variant === "landmarks") fillClass = key.index % 7 < 3 ? "is-blue" : "is-green";
    if (variant === "octaves" && key.note === "C") fillClass = key.index === 7 ? "is-highlighted" : "is-blue";
    svg.append(svgElement(doc, "rect", { class: `keyboard-white-key ${fillClass}`, x: key.index * keyWidth, y: variant === "octaves" ? 38 : 38, width: keyWidth, height: 122, rx: 1 }));
  });
  model.blackKeys.forEach((key) => svg.append(svgElement(doc, "rect", { class: "keyboard-black-key", x: key.whiteIndexAfter * keyWidth - blackWidth / 2, y: 38, width: blackWidth, height: 92, rx: 2 })));
  if (["groups", "landmarks"].includes(variant)) model.groups.forEach((group) => {
    const first = model.blackKeys.find((key) => key.octave === group.octave && key.whiteIndexInOctave === (group.type === "two" ? 0 : 3));
    const last = model.blackKeys.find((key) => key.octave === group.octave && key.whiteIndexInOctave === (group.type === "two" ? 1 : 5));
    const x1 = first.whiteIndexAfter * keyWidth - blackWidth / 2 - 5, x2 = last.whiteIndexAfter * keyWidth + blackWidth / 2 + 5;
    svg.append(svgElement(doc, "rect", { class: `keyboard-group-outline keyboard-group-${group.type}`, x: x1, y: 30, width: x2 - x1, height: 104, rx: 5 }));
    svg.append(svgElement(doc, "text", { class: `keyboard-group-label keyboard-group-${group.type}`, x: (x1 + x2) / 2, y: 20, "text-anchor": "middle" }, group.type === "two" ? "2" : "3"));
  });
  if (variant === "patterns") model.patterns.forEach((pattern) => {
    const x = pattern.startWhiteIndex * keyWidth + 2, patternWidth = (pattern.endWhiteIndex - pattern.startWhiteIndex) * keyWidth - 4;
    svg.append(svgElement(doc, "rect", { class: "keyboard-pattern-outline", x, y: 29, width: patternWidth, height: 137, rx: 5 }));
    svg.append(svgElement(doc, "text", { class: "keyboard-pattern-label", x: x + patternWidth / 2, y: 20, "text-anchor": "middle" }, pattern.label));
  });
  if (["notes", "landmarks", "octaves"].includes(variant) || (variant === "finger-placement" && config.showNaturalLabels)) {
    model.whiteKeys.forEach((key) => {
      const show = variant === "landmarks" || (variant === "octaves" && key.note === "C") || (variant === "notes" && model.highlightedWhiteIndices.includes(key.index)) || (variant === "finger-placement" && config.showNaturalLabels && model.highlightedWhiteIndices.includes(key.index));
      if (!show) return;
      const label = variant === "octaves" || config.showOctaveNumbers ? `${key.note}${key.absoluteOctave}` : key.note;
      svg.append(svgElement(doc, "text", { class: "keyboard-note-label", x: key.index * keyWidth + keyWidth / 2, y: 151, "text-anchor": "middle" }, label));
    });
  }
  if (variant === "notes" && config.showArrows !== false) model.highlightedWhiteIndices.forEach((index) => {
    const x = index * keyWidth + keyWidth / 2;
    svg.append(svgElement(doc, "path", { class: "keyboard-note-arrow", d: `M ${x} 200 V 172 M ${x} 172 l -5 7 M ${x} 172 l 5 7` }));
  });
  if (variant === "octaves") {
    for (let octave = 0; octave < octaves; octave++) {
      const x1 = octave * 7 * keyWidth + 10, x2 = (octave + 1) * 7 * keyWidth - 10;
      svg.append(svgElement(doc, "path", { class: "keyboard-octave-bracket", d: `M ${x1} 27 V 19 H ${x2} V 27` }));
      svg.append(svgElement(doc, "text", { class: "keyboard-octave-label", x: (x1 + x2) / 2, y: 15, "text-anchor": "middle" }, "One octave"));
    }
    svg.append(svgElement(doc, "text", { class: "keyboard-middle-c-label", x: 7 * keyWidth + keyWidth / 2, y: 181, "text-anchor": "middle" }, "Middle C"));
  }
  if (variant === "direction") {
    svg.append(svgElement(doc, "path", { class: "keyboard-note-arrow", d: `M 8 192 H ${width - 8} M ${width - 8} 192 l -8 -5 M ${width - 8} 192 l -8 5` }));
    svg.append(svgElement(doc, "text", { class: "keyboard-direction-label", x: 2, y: 211 }, "Lower pitch"));
    svg.append(svgElement(doc, "text", { class: "keyboard-direction-label", x: width - 2, y: 211, "text-anchor": "end" }, "Higher pitch"));
  }
  for (const annotation of config.keyAnnotations ?? []) {
    const isBlack = annotation.keyType === "black";
    const key = isBlack ? model.blackKeys[annotation.index] : model.whiteKeys[annotation.index];
    if (!key || !Number.isInteger(annotation.finger)) continue;
    const cx = isBlack ? key.whiteIndexAfter * keyWidth : key.index * keyWidth + keyWidth / 2;
    const cy = isBlack ? 91 : 125;
    const group = doc.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("class", `keyboard-finger-annotation ${annotation.hand === "left" ? "is-left-hand" : "is-right-hand"}`);
    group.setAttribute("aria-label", `${annotation.hand === "left" ? "Left" : "Right"} hand finger ${annotation.finger}${annotation.note ? ` on ${annotation.note}` : ""}`);
    group.append(svgElement(doc, "circle", { class: "keyboard-finger-marker", cx, cy, r: 7.5 }));
    group.append(svgElement(doc, "text", { class: "keyboard-finger-number", x: cx, y: cy + 3.5, "text-anchor": "middle" }, annotation.finger));
    svg.append(group);
  }
  figure.append(svg);
  if (caption) { const figcaption = doc.createElement("figcaption"); figcaption.textContent = caption; figure.append(figcaption); }
  return figure;
}
function svgElement(doc, name, attributes, text) {
  const element = doc.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
  if (text !== undefined) element.textContent = text;
  return element;
}
let diagramSequence = 0;
