import { buildScale, transposeSongToScale } from "./music-theory.js";

export function buildTranspositionRows(config, song) {
  if (config.degrees) {
    const source = buildScale(config.fromTonic, config.fromMode ?? config.mode ?? "major");
    const target = buildScale(config.toTonic, config.toMode ?? config.mode ?? "major");
    return [{ title: config.phraseTitle ?? "Scale-degree phrase", source: config.degrees.map((degree) => source[degree - 1].pitch), target: config.degrees.map((degree) => target[degree - 1].pitch), degrees: config.degrees }];
  }
  const transposed = transposeSongToScale(song, config.fromTonic, config.toTonic, config.mode ?? "major");
  const selected = config.measureNumbers ?? song.measures.map(({ number }) => number);
  return song.measures.filter(({ number }) => selected.includes(number)).map((measure) => {
    const targetMeasure = transposed.measures.find(({ number }) => number === measure.number);
    return {
      title: `Measure ${measure.number}`,
      source: measure.events.map((event) => typeof event === "string" ? event : event.note),
      target: targetMeasure.events.map((event) => typeof event === "string" ? event : event.note),
      durations: measure.events.map((event) => typeof event === "string" ? 1 : event.beats),
    };
  });
}

export function createTranspositionDiagram(config, song, doc = globalThis.document) {
  const rows = buildTranspositionRows(config, song);
  const figure = doc.createElement("figure");
  figure.className = "transposition-diagram";
  const caption = doc.createElement("figcaption");
  caption.textContent = config.title;
  figure.append(caption);
  for (const row of rows) {
    const group = doc.createElement("section");
    group.className = "transposition-measure";
    const heading = doc.createElement("h3");
    heading.textContent = row.title;
    const table = doc.createElement("table");
    table.className = "transposition-table";
    const head = doc.createElement("thead");
    const headingRow = doc.createElement("tr");
    const fromMode = config.fromMode ?? config.mode ?? "major";
    const toMode = config.toMode ?? config.mode ?? "major";
    for (const label of ["Version", `${config.fromTonic} ${fromMode === "natural-minor" ? "natural minor" : "major"}`, `${config.toTonic} ${toMode === "natural-minor" ? "natural minor" : "major"}`]) {
      const cell = doc.createElement("th"); cell.textContent = label; headingRow.append(cell);
    }
    head.append(headingRow); table.append(head);
    const body = doc.createElement("tbody");
    const noteRow = doc.createElement("tr");
    const labelCell = doc.createElement("th"); labelCell.scope = "row"; labelCell.textContent = "Notes"; noteRow.append(labelCell);
    for (const [pitches, tone] of [[row.source, "is-source"], [row.target, "is-target"]]) {
      const cell = doc.createElement("td"); cell.className = tone;
      cell.textContent = pitches.map((pitch, index) => `${pitch}${row.durations?.[index] > 1 ? ` · ${row.durations[index]} beats` : ""}`).join("  ·  ");
      noteRow.append(cell);
    }
    body.append(noteRow);
    if (row.degrees) {
      const degreeRow = doc.createElement("tr");
      const degreeLabel = doc.createElement("th"); degreeLabel.scope = "row"; degreeLabel.textContent = "Scale degrees"; degreeRow.append(degreeLabel);
      for (let copy = 0; copy < 2; copy += 1) {
        const cell = doc.createElement("td"); cell.textContent = row.degrees.join(" · "); degreeRow.append(cell);
      }
      body.append(degreeRow);
    }
    table.append(body); group.append(heading, table); figure.append(group);
  }
  return figure;
}

