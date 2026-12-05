const noteNames = ["C", "D", "E", "F", "G", "A", "B"];
const blackKeyPairs = [
  { left: "C", right: "D", whiteIndexInOctave: 0 },
  { left: "D", right: "E", whiteIndexInOctave: 1 },
  { left: "F", right: "G", whiteIndexInOctave: 3 },
  { left: "G", right: "A", whiteIndexInOctave: 4 },
  { left: "A", right: "B", whiteIndexInOctave: 5 },
];

export function getKeyboardLayout(octaves = 2) {
  if (!Number.isInteger(octaves) || octaves < 1 || octaves > 4) throw new RangeError("Keyboard diagrams support one to four octaves.");
  const whiteKeys = Array.from({ length: octaves * noteNames.length + 1 }, (_, index) => ({
    index,
    note: noteNames[index % noteNames.length],
    octave: Math.floor(index / noteNames.length),
  }));
  const blackKeys = Array.from({ length: octaves }, (_, octave) => blackKeyPairs.map((pair) => ({
    ...pair,
    octave,
    whiteIndexAfter: octave * noteNames.length + pair.whiteIndexInOctave + 1,
  }))).flat();
  return { octaves, whiteKeys, blackKeys };
}

export function buildKeyboardDiagramModel(variant, octaves = 2) {
  if (!["groups", "patterns", "notes"].includes(variant)) throw new RangeError(`Unknown keyboard diagram variant: ${variant}`);
  const layout = getKeyboardLayout(octaves);
  const groups = Array.from({ length: octaves }, (_, octave) => [
    { octave, type: "two", label: "Group of two black keys", startWhiteIndex: octave * 7, endWhiteIndex: octave * 7 + 3 },
    { octave, type: "three", label: "Group of three black keys", startWhiteIndex: octave * 7 + 3, endWhiteIndex: octave * 7 + 7 },
  ]).flat();
  return {
    ...layout,
    variant,
    highlightedWhiteIndices: variant === "notes" ? Array.from({ length: octaves + 1 }, (_, octave) => octave * 7) : [],
    groups: variant === "groups" ? groups : [],
    patterns: variant === "patterns" ? Array.from({ length: octaves }, (_, octave) => ({
      octave,
      label: `Pattern ${octave + 1}`,
      startWhiteIndex: octave * 7,
      endWhiteIndex: octave * 7 + 7,
    })) : [],
  };
}

export function createKeyboardDiagram(config, doc = globalThis.document) {
  const { variant, title, description, caption, octaves = 2 } = config;
  const model = buildKeyboardDiagramModel(variant, octaves);
  const keyWidth = 28;
  const blackWidth = 18;
  const width = model.whiteKeys.length * keyWidth;
  const height = variant === "notes" ? 218 : 190;
  const figure = doc.createElement("figure");
  figure.className = "keyboard-diagram";
  const svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg");
  const diagramId = `keyboard-${variant}-${++diagramSequence}`;
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-labelledby", `${diagramId}-title ${diagramId}-description`);
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  const titleElement = svgElement(doc, "title", { id: `${diagramId}-title` }, title);
  const descriptionElement = svgElement(doc, "desc", { id: `${diagramId}-description` }, description);
  svg.append(titleElement, descriptionElement);

  model.whiteKeys.forEach((key) => {
    const highlighted = model.highlightedWhiteIndices.includes(key.index);
    svg.append(svgElement(doc, "rect", {
      class: highlighted ? "keyboard-white-key is-highlighted" : "keyboard-white-key",
      x: key.index * keyWidth,
      y: 38,
      width: keyWidth,
      height: 122,
      rx: 1,
    }));
  });
  model.blackKeys.forEach((key) => svg.append(svgElement(doc, "rect", {
    class: "keyboard-black-key",
    x: key.whiteIndexAfter * keyWidth - blackWidth / 2,
    y: 38,
    width: blackWidth,
    height: 92,
    rx: 2,
  })));

  if (variant === "groups") {
    model.groups.forEach((group) => {
      const first = model.blackKeys.find((key) => key.octave === group.octave && key.whiteIndexInOctave === (group.type === "two" ? 0 : 3));
      const last = model.blackKeys.find((key) => key.octave === group.octave && key.whiteIndexInOctave === (group.type === "two" ? 1 : 5));
      const x1 = first.whiteIndexAfter * keyWidth - blackWidth / 2 - 5;
      const x2 = last.whiteIndexAfter * keyWidth + blackWidth / 2 + 5;
      svg.append(svgElement(doc, "rect", { class: `keyboard-group-outline keyboard-group-${group.type}`, x: x1, y: 30, width: x2 - x1, height: 104, rx: 5 }));
      svg.append(svgElement(doc, "text", { class: `keyboard-group-label keyboard-group-${group.type}`, x: (x1 + x2) / 2, y: 20, "text-anchor": "middle" }, group.type === "two" ? "2" : "3"));
    });
  }
  if (variant === "patterns") {
    model.patterns.forEach((pattern) => {
      const x = pattern.startWhiteIndex * keyWidth + 2;
      const patternWidth = (pattern.endWhiteIndex - pattern.startWhiteIndex) * keyWidth - 4;
      svg.append(svgElement(doc, "rect", { class: "keyboard-pattern-outline", x, y: 29, width: patternWidth, height: 137, rx: 5 }));
      svg.append(svgElement(doc, "text", { class: "keyboard-pattern-label", x: x + patternWidth / 2, y: 20, "text-anchor": "middle" }, pattern.label));
    });
  }
  if (variant === "notes") {
    model.highlightedWhiteIndices.forEach((index) => {
      const x = index * keyWidth + keyWidth / 2;
      svg.append(svgElement(doc, "text", { class: "keyboard-note-label", x, y: 145, "text-anchor": "middle" }, "C"));
      svg.append(svgElement(doc, "path", { class: "keyboard-note-arrow", d: `M ${x} 200 V 172 M ${x} 172 l -5 7 M ${x} 172 l 5 7` }));
    });
  }

  figure.append(svg);
  if (caption) {
    const figcaption = doc.createElement("figcaption");
    figcaption.textContent = caption;
    figure.append(figcaption);
  }
  return figure;
}

function svgElement(doc, name, attributes, text) {
  const element = doc.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
  if (text !== undefined) element.textContent = text;
  return element;
}

let diagramSequence = 0;
