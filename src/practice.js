import { getPracticeEntry, practiceCategories, practiceEntries, getSongAccompaniment, getSongForPractice } from "../content/practice.js";
import { lessonContentById } from "../content/lessons/index.js";
import { buildMelodyExerciseFromSong, buildOctaveExerciseFromSong, createMusicalExercise } from "./components/musical-exercise.js";
import { createStaffDiagram } from "./components/staff-diagram.js";
import { createTheoryDiagram } from "./components/theory-diagrams.js";
import { createRhythmDiagram } from "./components/rhythm-diagram.js";
import { createTranspositionDiagram } from "./components/transposition-diagram.js";
import { createKeyboardDiagram } from "./components/keyboard-diagram.js";

const isEntryRoute = location.pathname.includes("/practice/entry/");
const catalog = document.querySelector("#practice-categories");
if (catalog) renderCatalog(catalog);

const entryRoot = document.querySelector("#practice-entry");
if (entryRoot) {
  const entry = getPracticeEntry(new URLSearchParams(location.search).get("id"));
  if (entry) renderEntry(entryRoot, entry);
  else entryRoot.replaceChildren(make("p", "", "That practice entry is not available. Choose one from the Practice Studio library."));
}

function renderCatalog(root) {
  const recommended = getPracticeEntry("homework-quick");
  const recommendation = document.querySelector("#recommended");
  const recommendedTitle = make("h2", "", "10-minute quick practice");
  recommendedTitle.id = "recommended-title";
  recommendation.append(make("p", "eyebrow", "A gentle place to begin"), recommendedTitle, make("p", "", "A short mix of finger movement, two-hand coordination, reading and a creative moment. Adjust or stop whenever you like."), link(recommended, "Open this session", "button button-primary"));
  for (const category of practiceCategories) {
    const section = make("section", "practice-category");
    section.id = category.id;
    section.append(make("header", "practice-category-heading", ""));
    section.querySelector("header").append(make("h2", "", category.title), make("p", "", category.description));
    const cards = make("ul", "practice-card-list");
    for (const entry of practiceEntries.filter(({ category: id }) => id === category.id)) {
      const item = make("li", "practice-card-item");
      const anchor = link(entry, "", "practice-card");
      const title = make("strong", "", entry.title);
      const detail = make("span", "practice-card-detail", `${entry.difficulty} · ${entry.duration}`);
      const objective = make("span", "practice-card-objective", entry.objective);
      anchor.append(title, detail, objective, make("span", "practice-card-arrow", "Open →"));
      item.append(anchor);
      cards.append(item);
    }
    section.append(cards);
    root.append(section);
  }
}

function renderEntry(root, entry) {
  const category = practiceCategories.find(({ id }) => id === entry.category);
  document.title = `${entry.title} — Practice Studio — LearnPiano`;
  root.replaceChildren(
    make("p", "eyebrow", `${category?.title ?? "Practice"} · ${entry.duration}`),
    make("h1", "", entry.title),
    make("p", "practice-objective", entry.objective),
  );
  if (entry.type === "sight-reading") renderSightReading(root, entry);
  else if (entry.type === "song") renderSong(root, entry);
  else if (entry.type === "rhythm") renderRhythms(root, entry);
  else if (entry.type === "theory") root.append(createTheoryDiagram(entry.theoryDiagram));
  else if (entry.type === "transposition") root.append(createTranspositionDiagram(entry.transposition, getSongForPractice(entry)));
  else if (entry.type === "creative") renderCreative(root, entry);
  else if (entry.type === "homework") renderHomework(root, entry);
  else renderExercise(root, entry);
  const instruction = make("section", "practice-instructions");
  instruction.append(make("h2", "", "How to practise"), make("p", "", entry.instructions));
  root.append(instruction);
  if (entry.lessonIds?.length) {
    const links = make("p", "practice-related", "Related lessons: ");
    entry.lessonIds.forEach((id, index) => {
      const lesson = lessonContentById[id];
      if (!lesson) return;
      if (index) links.append(document.createTextNode(" · "));
      const anchor = document.createElement("a");
      anchor.href = `../../lessons/${id}/`;
      anchor.textContent = lesson.title;
      links.append(anchor);
    });
    root.append(links);
  }
}

function renderExercise(root, entry) {
  if (entry.id === "same-melody-octaves") {
    const position = lessonContentById["keyboard-06"].sections.find(({ id }) => id === "two-hand-positions");
    root.append(createKeyboardDiagram(position.diagram));
  }
  if (entry.exercise) root.append(createMusicalExercise(entry.exercise));
}

function renderSightReading(root, entry) {
  const controls = make("fieldset", "practice-assistance");
  controls.append(make("legend", "", "Optional reading help"));
  const assist = { showNoteNames: false, showFingerNumbers: false };
  const diagram = make("div", "practice-staff-region");
  const measures = splitStaffMeasures(entry.staff);
  const update = () => {
    diagram.replaceChildren(...measures.map((notes, index) => {
      const section = make("section", "practice-staff-measure");
      const [beats, beatUnit] = entry.staff.timeSignature;
      section.append(make("h3", "", `Measure ${index + 1}`), createStaffDiagram({ title: `${entry.title}, measure ${index + 1}`, description: "A short treble-clef practice measure. Optional note-name and finger-number labels can be revealed separately.", caption: `${beats}/${beatUnit} · ${beats} quarter-note beats`, notes, measureEnds: [beats], timeSignature: entry.staff.timeSignature, ...assist }));
      return section;
    }));
  };
  for (const [key, text] of [["showNoteNames", "Reveal note names"], ["showFingerNumbers", "Reveal finger numbers"]]) {
    const label = make("label", "practice-assistance-option");
    const input = make("input");
    input.type = "checkbox";
    input.addEventListener("change", () => { assist[key] = input.checked; update(); });
    label.append(input, document.createTextNode(text));
    controls.append(label);
  }
  root.append(controls, diagram);
  update();
}

function splitStaffMeasures(staff) {
  const measures = [];
  let current = [];
  let unitsInMeasure = 0;
  const measureUnits = staff.timeSignature[0] * 2;
  const durationUnits = { eighth: 1, quarter: 2, "dotted-quarter": 3, half: 4, "dotted-half": 6, whole: 8 };
  for (const note of staff.notes) {
    const units = note.durationUnits ?? durationUnits[note.value];
    if (!Number.isInteger(units) || units < 1) throw new RangeError(`Unsupported sight-reading duration: ${note.value}.`);
    if (unitsInMeasure + units > measureUnits) throw new RangeError(`Each sight-reading measure must contain ${staff.timeSignature[0]} beats.`);
    current.push(note);
    unitsInMeasure += units;
    if (unitsInMeasure === measureUnits) {
      measures.push(current);
      current = [];
      unitsInMeasure = 0;
    }
  }
  if (current.length || !measures.length) throw new RangeError("Sight-reading measures must be complete groups matching their time signature.");
  return measures;
}

function renderRhythms(root, entry) {
  for (const [index, rhythm] of entry.rhythms.entries()) {
    const section = make("section", "practice-rhythm");
    section.append(make("h2", "", rhythm.label));
    section.append(createRhythmDiagram({ title: `${entry.title}: ${rhythm.label}`, description: `A ${rhythm.timeSignature[0]}/${rhythm.timeSignature[1]} measure shown on an eighth-note subdivision grid. New onsets, continuations, and rests have distinct labels.`, ...rhythm }));
    root.append(section);
  }
}

function renderSong(root, entry) {
  const song = getSongForPractice(entry);
  const selector = make("label", "practice-variation");
  selector.append(document.createTextNode("Choose a version "));
  const select = make("select");
  const modes = [
    ["right", "Right-hand melody"],
    ["left", "Left-hand melody"],
    ["octaves", "Both hands, one octave apart"],
  ];
  const accompanimentId = entry.songId === "mary-had-a-little-lamb" ? "mary-two-hands" : entry.songId === "hot-cross-buns" ? "hot-cross-two-hands" : null;
  if (accompanimentId) modes.push(["bass", "Melody with a simple bass accompaniment"]);
  for (const [value, labelText] of modes) {
    const option = make("option", "", labelText);
    option.value = value;
    select.append(option);
  }
  const target = make("div", "practice-song-score");
  const showMode = () => {
    target.replaceChildren();
    if (select.value === "bass") {
      const accompaniment = getSongAccompaniment(entry.songId);
      if (accompaniment) target.append(createMusicalExercise(accompaniment));
      return;
    }
    if (select.value === "octaves") {
      target.append(createMusicalExercise(buildOctaveExerciseFromSong(song, { description: `${song.title} · both hands one octave apart` })));
      return;
    }
    const hands = [select.value];
    const exercise = buildMelodyExerciseFromSong(song, {
      hands,
      octaveByHand: { right: 4, left: 3 },
      fingerByNote: { right: { C: 1, D: 2, E: 3, F: 4, G: 5 }, left: { C: 5, D: 4, E: 3, F: 2, G: 1 } },
      description: `${song.title} · ${song.version}`,
    });
    target.append(createMusicalExercise(exercise));
  };
  select.addEventListener("change", showMode);
  selector.append(select);
  root.append(make("p", "practice-song-version", song.version), selector, target);
  showMode();
}

function renderCreative(root, entry) {
  const prompt = make("section", "creative-prompt");
  prompt.append(make("h2", "", "Try this idea"), make("p", "", entry.prompt));
  const example = document.createElement("details");
  example.className = "creative-example";
  example.append(make("summary", "", "One possible example"), make("p", "", entry.example));
  prompt.append(example, make("p", "creative-note", "This is an invitation to explore; there can be many good answers."));
  root.append(prompt);
}

function renderHomework(root, entry) {
  const list = make("ol", "homework-session");
  for (const item of entry.items) {
    const linked = getPracticeEntry(item.id);
    const row = make("li", "homework-session-item");
    row.append(make("span", "homework-minutes", `${item.minutes} min`), link(linked, linked.title, "homework-exercise-link"));
    list.append(row);
  }
  root.append(list, make("p", "homework-note", "Suggested timings only. Take breaks or change the order whenever you need; no timer or completion tracking is used."));
}

function make(tag, className = "", text = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function link(entry, text, className) {
  const anchor = document.createElement("a");
  anchor.className = className;
  anchor.href = isEntryRoute ? `./?id=${encodeURIComponent(entry.id)}` : entry.route;
  if (text) anchor.textContent = text;
  return anchor;
}
