export function buildMusicalExerciseModel(exercise) {
  if (exercise.type === "two-hand") {
    return exercise.variations.map((variation) => {
      const beats = variation.beats;
      if (!beats.length || beats.some(({ rh, lh }) => !rh || !lh)) {
        throw new TypeError("Two-hand exercise beats require aligned RH and LH notes.");
      }
      return {
        ...variation,
        alignedPairs: beats.map(({ rh, lh }, index) => ({ beat: index + 1, rh, lh })),
      };
    });
  }
  if (exercise.type === "melody") {
    return exercise.versions.map((version) => ({
      ...version,
      measures: version.measures.map((measure) => ({
        ...measure,
        beats: measure.beats.map((event, index) => ({ beat: index + 1, ...event })),
      })),
    }));
  }
  throw new RangeError(`Unknown musical exercise type: ${exercise.type}`);
}

export function createMusicalExercise(exercise, doc = globalThis.document) {
  const figure = doc.createElement("figure");
  figure.className = `musical-exercise is-${exercise.type}`;
  const caption = doc.createElement("figcaption");
  caption.textContent = exercise.description;
  figure.append(caption);

  for (const version of buildMusicalExerciseModel(exercise)) {
    const group = doc.createElement("section");
    group.className = "musical-exercise-version";
    const heading = doc.createElement("h3");
    heading.textContent = version.label;
    group.append(heading);
    if (exercise.type === "two-hand") renderTwoHand(version, group, doc);
    else renderMelody(version, group, doc);
    figure.append(group);
  }
  return figure;
}

function renderTwoHand(version, parent, doc) {
  const table = doc.createElement("table");
  table.className = "exercise-table two-hand-table";
  const head = doc.createElement("thead");
  const header = doc.createElement("tr");
  header.append(createCell(doc, "th", "Beat", "col"));
  version.alignedPairs.forEach(({ beat }) => header.append(createCell(doc, "th", String(beat), "col")));
  head.append(header);
  table.append(head);

  const body = doc.createElement("tbody");
  for (const [hand, key, handClass] of [
    ["Right hand", "rh", "is-right-hand"],
    ["Left hand", "lh", "is-left-hand"],
  ]) {
    const row = doc.createElement("tr");
    row.append(createCell(doc, "th", hand, "row"));
    version.alignedPairs.forEach((pair) => {
      const td = doc.createElement("td");
      td.className = handClass;
      appendNote(td, pair[key], doc);
      row.append(td);
    });
    body.append(row);
  }
  table.append(body);
  parent.append(table);
}

function renderMelody(version, parent, doc) {
  for (const measure of version.measures) {
    const block = doc.createElement("div");
    block.className = "exercise-measure";
    const title = doc.createElement("h4");
    title.textContent = `Measure ${measure.number}`;
    block.append(title);

    const table = doc.createElement("table");
    table.className = "exercise-table melody-table";
    const body = doc.createElement("tbody");
    for (const [label, key] of [["Beat", "beat"], ["Note", "note"], ["Finger", "finger"], ["Duration", "duration"]]) {
      const row = doc.createElement("tr");
      row.append(createCell(doc, "th", label, "row"));
      measure.beats.forEach((event) => row.append(createMelodyCell(event, key, doc)));
      body.append(row);
    }
    table.append(body);
    block.append(table);
    parent.append(block);
  }
}

function createMelodyCell(event, key, doc) {
  const td = doc.createElement("td");
  const value = event[key];
  td.textContent = value === undefined || value === null ? "—" : String(value);
  if (event.action) td.className = `exercise-${event.action}`;
  if (key === "note" && event.action) {
    const isContinuation = event.action === "sustain";
    td.setAttribute("aria-label", `${isContinuation ? "Continuation" : event.note}, ${getExerciseActionDescription(event)}`);
    if (["repeat", "hold", "sustain"].includes(event.action)) {
      const hint = doc.createElement("span");
      hint.className = "exercise-action-hint";
      hint.textContent = getExerciseActionDescription(event);
      td.append(hint);
    }
  }
  return td;
}

function appendNote(parent, note, doc) {
  const name = doc.createElement("span");
  name.className = "exercise-note";
  name.textContent = note.note;
  const finger = doc.createElement("span");
  finger.className = "exercise-finger";
  finger.textContent = `Finger ${note.finger}`;
  parent.append(name, finger);
}

function createCell(doc, tag, text, scope) {
  const element = doc.createElement(tag);
  element.textContent = text;
  if (scope) element.setAttribute("scope", scope);
  return element;
}

export function getExerciseActionDescription(event) {
  const { action, duration = "the indicated duration" } = event;
  return {
    new: "press",
    repeat: "press again",
    hold: `hold for ${duration.split("·")[0].trim()}`,
    sustain: "continue holding; no new press",
  }[action] ?? action;
}
