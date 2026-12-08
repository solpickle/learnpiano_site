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
  if (exercise.type === "independent-hands") return buildIndependentHandsModel(exercise);
  if (exercise.type === "melody") {
    return exercise.versions.map((version) => ({
      ...version,
      measures: version.measures?.map(modelMeasure),
      phrases: version.phrases?.map((phrase) => ({ ...phrase, measures: phrase.measures.map(modelMeasure) })),
    }));
  }
  if (exercise.type === "patterns") {
    for (const pattern of exercise.patterns) {
      if (!pattern.rightHand?.length || !pattern.leftHand?.length || pattern.rightHand.length !== pattern.leftHand.length) {
        throw new TypeError("Pattern exercises require equal, non-empty RH and LH note sequences.");
      }
    }
    return exercise.patterns;
  }
  throw new RangeError(`Unknown musical exercise type: ${exercise.type}`);
}

function buildIndependentHandsModel(exercise) {
  const beatsPerMeasure = exercise.beatsPerMeasure ?? 4;
  if (!Number.isInteger(beatsPerMeasure) || beatsPerMeasure < 1) throw new RangeError("The exercise must use a positive whole number of beats per measure.");
  if (!exercise.variations?.length) throw new TypeError("Independent-hand exercises require at least one variation.");
  return exercise.variations.map((variation) => {
    if (!variation.measures?.length) throw new TypeError("Each independent-hand variation requires measures.");
    const previousNotes = { right: null, left: null };
    const measures = variation.measures.map((measure) => {
      const measureBeats = measure.beatsPerMeasure ?? beatsPerMeasure;
      if (!Number.isInteger(measureBeats) || measureBeats < 1) throw new RangeError(`Measure ${measure.number} must use a positive whole number of beats.`);
      const rightHand = expandHandMeasure(measure.rightHand, "right", previousNotes, measureBeats, measure.number);
      const leftHand = expandHandMeasure(measure.leftHand, "left", previousNotes, measureBeats, measure.number);
      return {
        number: measure.number,
        unitLabel: measure.beatsPerMeasure ? "Pattern" : "Measure",
        totalBeats: measureBeats,
        alignedPairs: Array.from({ length: measureBeats }, (_, index) => ({ beat: index + 1, rh: rightHand[index], lh: leftHand[index] })),
      };
    });
    const phrases = variation.phrases?.map((phrase) => ({
      ...phrase,
      measures: measures.filter(({ number }) => phrase.measureNumbers.includes(number)),
    })) ?? [{ title: variation.label, measures }];
    return { ...variation, phrases, measures };
  });
}

function expandHandMeasure(events, hand, previousNotes, beatsPerMeasure, measureNumber) {
  if (!Array.isArray(events) || !events.length) throw new TypeError(`Measure ${measureNumber} requires ${hand}-hand events.`);
  const cells = [];
  let durationTotal = 0;
  for (const event of events) {
    const beats = event.beats ?? 1;
    if (!Number.isInteger(beats) || beats < 1) throw new RangeError(`Measure ${measureNumber} events must have a positive whole-number duration.`);
    durationTotal += beats;
    if (event.rest) {
      for (let beat = 0; beat < beats; beat += 1) cells.push({ note: "Rest", action: "rest", onset: false, beats: 1 });
      previousNotes[hand] = null;
      continue;
    }
    if (typeof event.note !== "string" || !event.note) throw new TypeError(`Measure ${measureNumber} ${hand}-hand events require a pitch or an explicit rest.`);
    const repeated = previousNotes[hand] === event.note;
    cells.push({ ...event, action: repeated ? "repeat" : "new", onset: true, repeated, durationBeats: beats });
    previousNotes[hand] = event.note;
    for (let beat = 1; beat < beats; beat += 1) {
      cells.push({ note: "—", action: "sustain", onset: false, continues: event.note });
    }
  }
  if (durationTotal !== beatsPerMeasure) {
    throw new RangeError(`Measure ${measureNumber} ${hand} hand lasts ${durationTotal} beats; expected ${beatsPerMeasure}.`);
  }
  return cells;
}

function modelMeasure(measure) {
  return { ...measure, beats: measure.beats.map((event, index) => ({ beat: index + 1, ...event })) };
}

export function buildMelodyExerciseFromSong(song, { hands = ["right"], octaveByHand, fingerByNote, measureNumbers, description = `${song.title} · ${song.version}` } = {}) {
  const phrases = measureNumbers
    ? [{ title: `Opening phrase · Measures ${measureNumbers[0]}–${measureNumbers.at(-1)}`, measureNumbers }]
    : song.phrases;
  return {
    type: "melody",
    description,
    versions: hands.map((hand) => {
      const octave = octaveByHand[hand];
      let previousNote;
      const measures = song.measures.map((measure) => {
        const beats = [];
        for (const sourceEvent of measure.events) {
          const event = typeof sourceEvent === "string" ? { note: sourceEvent, beats: 1 } : sourceEvent;
          const repeated = previousNote === event.note;
          beats.push({
            note: `${event.note}${octave}`,
            finger: event.fingers?.[hand] ?? fingerByNote[hand][event.note],
            action: event.beats > 1 ? "hold" : repeated ? "repeat" : "new",
            repeated,
            durationBeats: event.beats,
            duration: event.beats === 1 ? "1 beat" : `${event.beats} beats · hold`,
          });
          previousNote = event.note;
          for (let beat = 1; beat < event.beats; beat += 1) beats.push({ note: "—", finger: "—", action: "sustain", duration: "continue" });
        }
        return { number: measure.number, beats };
      });
      return {
        label: hand === "right" ? "Right hand" : "Left hand · one octave lower",
        phrases: phrases.map((phrase) => ({
          title: phrase.title,
          measures: measures.filter(({ number }) => phrase.measureNumbers.includes(number)),
        })),
      };
    }),
  };
}

export function buildOctaveExerciseFromSong(song, {
  rightOctave = 4,
  leftOctave = 3,
  fingerByHand = {
    right: { C: 1, D: 2, E: 3, F: 4, G: 5 },
    left: { C: 5, D: 4, E: 3, F: 2, G: 1 },
  },
  description = `${song.title} · both hands one octave apart`,
} = {}) {
  return {
    type: "independent-hands",
    description,
    beatsPerMeasure: song.timeSignature[0],
    variations: [{
      label: "Both hands · one octave apart",
      phrases: song.phrases,
      measures: song.measures.map((measure) => ({
        number: measure.number,
        rightHand: measure.events.map((sourceEvent) => {
          const event = typeof sourceEvent === "string" ? { note: sourceEvent, beats: 1 } : sourceEvent;
          return { note: `${event.note}${rightOctave}`, finger: event.fingers?.right ?? fingerByHand.right[event.note], beats: event.beats };
        }),
        leftHand: measure.events.map((sourceEvent) => {
          const event = typeof sourceEvent === "string" ? { note: sourceEvent, beats: 1 } : sourceEvent;
          return { note: `${event.note}${leftOctave}`, finger: event.fingers?.left ?? fingerByHand.left[event.note], beats: event.beats };
        }),
      })),
    }],
  };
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
    if (exercise.type === "independent-hands" && version.optional) {
      const details = doc.createElement("details");
      details.className = "independent-hands-optional";
      details.append(createCell(doc, "summary", version.label));
      renderIndependentHands(version, details, doc);
      group.append(details);
    } else {
      if (exercise.type !== "patterns") {
        const heading = doc.createElement("h3");
        heading.textContent = version.label;
        group.append(heading);
      }
      if (exercise.type === "two-hand") renderTwoHand(version, group, doc);
      else if (exercise.type === "independent-hands") renderIndependentHands(version, group, doc);
      else if (exercise.type === "patterns") renderPatterns(version, group, doc);
      else renderMelody(version, group, doc);
    }
    figure.append(group);
  }
  return figure;
}

function renderIndependentHands(variation, parent, doc) {
  const previewCount = variation.previewMeasures ?? null;
  const measuresToShow = previewCount ? variation.measures.slice(0, previewCount) : variation.measures;
  const measuresToReveal = previewCount ? variation.measures.slice(previewCount) : [];
  const renderPhrases = (measures, target = parent) => {
    for (const phrase of variation.phrases) {
      const selected = phrase.measures.filter(({ number }) => measures.some((measure) => measure.number === number));
      if (!selected.length) continue;
      const block = doc.createElement("section");
      block.className = "exercise-phrase independent-hands-phrase";
      if (variation.phrases.length > 1) block.append(createCell(doc, "h4", phrase.title));
      for (const measure of selected) {
        const measureBlock = doc.createElement("section");
        measureBlock.className = "exercise-measure independent-hands-measure";
        measureBlock.append(createCell(doc, "h5", `${measure.unitLabel} ${measure.number}`));
        const table = doc.createElement("table");
        table.className = "exercise-table independent-hands-table";
        table.setAttribute("aria-label", `${measure.unitLabel} ${measure.number}, ${measure.totalBeats} beats, right and left hand`);
        const head = doc.createElement("thead");
        const headingRow = doc.createElement("tr");
        headingRow.append(createCell(doc, "th", "Hand", "col"));
        measure.alignedPairs.forEach(({ beat }) => headingRow.append(createCell(doc, "th", `Beat ${beat}`, "col")));
        head.append(headingRow);
        table.append(head);
        const body = doc.createElement("tbody");
        for (const [hand, key, handClass] of [["Right hand", "rh", "is-right-hand"], ["Left hand", "lh", "is-left-hand"]]) {
          const row = doc.createElement("tr");
          row.append(createCell(doc, "th", hand, "row"));
          measure.alignedPairs.forEach((pair) => row.append(createIndependentHandCell(pair[key], handClass, doc)));
          body.append(row);
        }
        table.append(body);
        measureBlock.append(table);
        block.append(measureBlock);
      }
      target.append(block);
    }
  };
  renderPhrases(measuresToShow);
  if (measuresToReveal.length) {
    const details = doc.createElement("details");
    details.className = "independent-hands-full-score";
    details.append(createCell(doc, "summary", `Show remaining measures ${measuresToReveal[0].number}–${measuresToReveal.at(-1).number}`));
    const revealed = doc.createElement("div");
    revealed.className = "independent-hands-revealed";
    renderPhrases(measuresToReveal, revealed);
    details.append(revealed);
    parent.append(details);
  }
}

function createIndependentHandCell(event, handClass, doc) {
  const cell = doc.createElement("td");
  const continuation = event.action === "sustain";
  const rest = event.action === "rest";
  cell.className = `independent-hand-cell ${handClass} ${continuation ? "is-continuation" : rest ? "is-rest" : `is-onset${event.action === "repeat" ? " is-repeat" : ""}`}`;
  if (continuation) {
    cell.setAttribute("aria-label", `Beat continuation, hold ${event.continues}; no new press`);
    cell.append(createCell(doc, "span", "—", ""), createCell(doc, "span", "Hold", ""));
    return cell;
  }
  if (rest) {
    cell.setAttribute("aria-label", "Rest, no key press");
    cell.append(createCell(doc, "span", "Rest", ""));
    return cell;
  }
  cell.setAttribute("aria-label", `${event.note}, finger ${event.finger}${event.action === "repeat" ? ", press again" : ""}`);
  cell.append(createCell(doc, "span", event.note, ""));
  if (event.finger !== undefined) cell.append(createCell(doc, "span", `Finger ${event.finger}`, ""));
  if (event.action === "repeat") cell.append(createCell(doc, "span", "Press again", ""));
  return cell;
}

function renderPatterns(pattern, parent, doc) {
  const block = doc.createElement("section");
  block.className = "exercise-pattern";
  block.append(createCell(doc, "h4", pattern.label));
  for (const [hand, key, handClass] of [["Right hand", "rightHand", "is-right-hand"], ["Left hand", "leftHand", "is-left-hand"]]) {
    const row = doc.createElement("div");
    row.className = `pattern-hand ${handClass}`;
    const label = doc.createElement("span");
    label.className = "pattern-hand-label";
    label.textContent = hand;
    const list = doc.createElement("ol");
    list.className = "pattern-notes";
    for (const { note, finger } of pattern[key]) {
      const item = doc.createElement("li");
      item.setAttribute("aria-label", `${note}, finger ${finger}`);
      const noteName = doc.createElement("span");
      noteName.className = "phrase-note";
      noteName.textContent = note;
      const number = doc.createElement("span");
      number.className = "phrase-finger";
      number.textContent = String(finger);
      item.append(noteName, number);
      list.append(item);
    }
    row.append(label, list);
    block.append(row);
  }
  parent.append(block);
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
  if (version.phrases?.length) {
    for (const phrase of version.phrases) renderMelodyPhrase(phrase, parent, doc);
    return;
  }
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

function renderMelodyPhrase(phrase, parent, doc) {
  const block = doc.createElement("div");
  block.className = "exercise-phrase";
  block.append(createCell(doc, "h4", phrase.title));
  const table = doc.createElement("table");
  table.className = "exercise-table melody-phrase-table";
  const head = doc.createElement("thead");
  const header = doc.createElement("tr");
  header.append(createCell(doc, "th", "Measure", "col"));
  for (let beat = 1; beat <= 4; beat += 1) header.append(createCell(doc, "th", `Beat ${beat}`, "col"));
  head.append(header);
  table.append(head);
  const body = doc.createElement("tbody");
  for (const measure of phrase.measures) {
    const row = doc.createElement("tr");
    row.append(createCell(doc, "th", String(measure.number).padStart(2, "0"), "row"));
    for (const event of measure.beats) row.append(createPhraseCell(event, doc));
    body.append(row);
  }
  table.append(body);
  block.append(table);
  parent.append(block);
}

function createPhraseCell(event, doc) {
  const cell = doc.createElement("td");
  cell.className = event.action === "sustain" ? "melody-continuation" : event.action === "repeat" || event.repeated ? "melody-repeat" : "melody-onset";
  const note = doc.createElement("span");
  note.className = "phrase-note";
  note.textContent = event.note;
  cell.append(note);
  if (event.action === "sustain") {
    cell.setAttribute("aria-label", `Continuation, ${getExerciseActionDescription(event)}`);
    const hint = doc.createElement("span");
    hint.className = "exercise-action-hint";
    hint.textContent = "Continue holding";
    cell.append(hint);
  } else {
    if (event.finger !== undefined && event.finger !== null) {
      const finger = doc.createElement("span");
      finger.className = "phrase-finger";
      finger.textContent = `Finger ${event.finger}`;
      cell.append(finger);
    }
    if (event.action === "repeat" || event.repeated) {
      const hint = doc.createElement("span");
      hint.className = "exercise-action-hint";
      hint.textContent = "Press again";
      cell.append(hint);
    }
  }
  return cell;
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
    hold: `${event.repeated ? "press again; " : ""}hold for ${duration.split("·")[0].trim()}`,
    sustain: "continue holding; no new press",
  }[action] ?? action;
}
