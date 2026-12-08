import { chapters, getLesson, lessons } from "../content/curriculum.js";
import { getSong } from "../content/music.js";
import { getPracticeEntry } from "../content/practice.js";
import { lessonContentById } from "../content/lessons/index.js";
import { createKeyboardDiagram } from "./components/keyboard-diagram.js";
import { createNoteRecognitionPractice } from "./components/note-recognition.js";
import { createFingerNumberingDiagram, createPostureDiagram } from "./components/technique-diagrams.js";
import { buildMelodyExerciseFromSong, createMusicalExercise } from "./components/musical-exercise.js";
import { createPracticeHomework } from "./components/practice-homework.js";
import { createStaffDiagram, createStaffSongScore } from "./components/staff-diagram.js";
import { createTheoryDiagram } from "./components/theory-diagrams.js";
import { createRhythmDiagram } from "./components/rhythm-diagram.js";
import { createTranspositionDiagram } from "./components/transposition-diagram.js";
import { evaluateSelfCheck, getSelfCheckQuestions } from "./lesson-utils.js";
import { readProgress, setCoursePosition, setLessonState, toggleBookmark, writeProgress } from "./progress.js";

const lessonId = document.documentElement.dataset.lessonId;
const lesson = getLesson(lessonId);
const lessonContent = lessonContentById[lessonId] ?? null;
const article = document.querySelector("#lesson-content");
if (!lesson || lesson.status !== "published" || !lessonContent) {
  article.replaceChildren(makeElement("p", "lesson-unavailable", "This lesson is not available yet."));
} else {
  renderLesson(lessonContent, lesson);
}

function renderLesson(content, curriculumLesson) {
  const chapter = chapters.find(({ id }) => id === curriculumLesson.chapterId);
  document.title = `${content.title} — LearnPiano`;

  const toolbar = makeElement("div", "lesson-toolbar");
  toolbar.append(makeLink(`../../learn/index.html#${chapter.id}`, `‹ Chapter ${chapter.number}`, "lesson-back"));
  const bookmarkButton = makeElement("button", "bookmark-button", "");
  bookmarkButton.type = "button";
  bookmarkButton.setAttribute("aria-pressed", "false");
  bookmarkButton.setAttribute("aria-label", "Bookmark this lesson");
  bookmarkButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-3.6L6 21z"></path></svg>';
  toolbar.append(bookmarkButton);

  const heading = makeElement("header", "lesson-heading");
  heading.append(makeElement("p", "lesson-meta", `LESSON ${curriculumLesson.number} OF ${chapter.lessonIds.length} · ${content.duration.replace(" minutes", "").toUpperCase()} MIN READ`));
  heading.append(makeElement("h1", "", content.title));
  heading.append(makeElement("p", "lesson-objective", `${content.introduction[0]} ${curriculumLesson.objective}`));
  article.replaceChildren(toolbar, heading);

  const recaps = content.sections.filter(({ kind }) => kind === "recap");
  for (const section of content.sections) if (section.kind !== "recap") article.append(renderSection(section));
  const selfChecks = getSelfCheckQuestions(content);
  if (selfChecks.length) article.append(renderSelfCheckDetails(selfChecks, content.selfCheckTitle));
  for (const recap of recaps) article.append(renderSection(recap));
  article.append(renderLearningReflection(curriculumLesson.id));
  article.append(renderLessonNavigation(content, curriculumLesson, chapter, curriculumLesson.number));

  let progress = readProgress();
  updateBookmarkButton(bookmarkButton, progress, curriculumLesson.id);
  bookmarkButton.addEventListener("click", () => {
    progress = writeProgress(toggleBookmark(readProgress(), curriculumLesson.id));
    updateBookmarkButton(bookmarkButton, progress, curriculumLesson.id);
  });
}

function renderSection(section) {
  if (section.kind === "insight") {
    const insight = makeElement("aside", "lesson-insight");
    insight.setAttribute("aria-labelledby", `${section.id}-title`);
    insight.append(makeElement("h2", "", section.title));
    insight.firstElementChild.id = `${section.id}-title`;
    appendParagraphs(insight, section.paragraphs);
    return insight;
  }
  if (section.kind === "details") {
    const details = makeElement("details", "lesson-optional");
    details.append(makeElement("summary", "", section.summary));
    const body = makeElement("div", "lesson-optional-content");
    appendParagraphs(body, section.paragraphs);
    if (section.component === "musical-exercise") body.append(createMusicalExercise(section.exercise));
    if (section.component === "rhythm-diagram") body.append(createRhythmDiagram(section.rhythmDiagram));
    details.append(body);
    return details;
  }

  const sectionClass = section.kind === "practice" ? "lesson-practice" : section.kind === "recap" ? "lesson-recap" : section.kind === "safety" ? "lesson-section lesson-section-safety" : "lesson-section";
  const sectionElement = makeElement(section.kind === "recap" ? "aside" : "section", sectionClass);
  sectionElement.id = section.id;
  const title = section.number ? `${String(section.number).padStart(2, "0")}. ${section.title}` : section.title;
  sectionElement.append(makeElement("h2", "", title));
  appendParagraphs(sectionElement, section.paragraphs);
  if (section.diagram) sectionElement.append(createKeyboardDiagram(section.diagram));
  for (const diagram of section.diagrams ?? []) sectionElement.append(createKeyboardDiagram(diagram));
  if (section.component === "finger-numbering") sectionElement.append(createFingerNumberingDiagram());
  if (section.component === "posture") sectionElement.append(createPostureDiagram());
  if (section.component === "musical-exercise") {
    const songExercise = section.songExercise;
    const exercise = songExercise
      ? buildMelodyExerciseFromSong(getSong(songExercise.songId), songExercise.options)
      : section.exercise;
    sectionElement.append(createMusicalExercise(exercise));
  }
  if (section.component === "staff-diagram") for (const diagram of section.staffDiagrams ?? []) sectionElement.append(createStaffDiagram(diagram));
  if (section.component === "staff-score") sectionElement.append(createStaffSongScore(getSong(section.songId), section.staffScore));
  const appendTheoryDiagram = (diagram) => sectionElement.append(diagram.kind === "rhythm-duration" ? createRhythmDiagram(diagram) : createTheoryDiagram(diagram));
  if (section.component === "theory-diagram" && section.theoryDiagram) appendTheoryDiagram(section.theoryDiagram);
  for (const diagram of section.theoryDiagrams ?? []) appendTheoryDiagram(diagram);
  if (section.component === "rhythm-diagram") sectionElement.append(createRhythmDiagram(section.rhythmDiagram));
  if (section.component === "transposition-diagram") sectionElement.append(createTranspositionDiagram(section.transposition, section.transposition.songId ? getSong(section.transposition.songId) : null));
  if (section.component === "practice-homework") sectionElement.append(createPracticeHomework(section.plan));
  if (section.component === "note-recognition") sectionElement.append(createNoteRecognitionPractice());
  if (section.list) appendList(sectionElement, section.list, section.kind === "practice");
  appendParagraphs(sectionElement, section.paragraphsAfterDiagram);
  if (section.practiceIds?.length) sectionElement.append(renderPracticeLinks(section.practiceIds));
  if (section.links?.length) {
    const linkList = makeElement("ul", "chapter-review-links");
    for (const link of section.links) {
      const item = makeElement("li");
      item.append(makeLink(`../../lessons/${link.id}/`, link.title, "chapter-review-link"));
      linkList.append(item);
    }
    const nav = makeElement("nav", "chapter-review-nav");
    nav.setAttribute("aria-label", "Revisit Chapter 1 lessons");
    nav.append(linkList);
    sectionElement.append(nav);
  }
  if (section.closing) sectionElement.append(makeElement("p", "lesson-closing", section.closing));
  return sectionElement;
}

function renderPracticeLinks(ids) {
  const nav = makeElement("nav", "lesson-practice-links");
  nav.setAttribute("aria-label", "Related Practice Studio exercises");
  const list = makeElement("ul", "chapter-review-links");
  for (const id of ids) {
    const entry = getPracticeEntry(id);
    if (!entry) continue;
    const item = makeElement("li");
    item.append(makeLink(`../../practice/entry/?id=${encodeURIComponent(entry.id)}`, entry.title, "chapter-review-link"));
    list.append(item);
  }
  nav.append(list);
  return nav;
}

function renderSelfCheckDetails(questions, title = "Quick self-check (optional)") {
  const details = makeElement("details", "self-check-details");
  details.append(makeElement("summary", "", title));
  const content = makeElement("div", "self-check-content");
  content.append(makeElement("p", "", "Choose an answer to see a short explanation. There is no score or time limit."));
  questions.forEach((question) => content.append(renderSelfCheck(question)));
  details.append(content);
  return details;
}

function renderSelfCheck(question) {
  const fieldset = makeElement("fieldset", "self-check-question");
  fieldset.append(makeElement("legend", "", question.prompt));
  const feedback = makeElement("p", "self-check-feedback", "");
  feedback.id = `feedback-${question.id}`;
  feedback.setAttribute("role", "status");
  feedback.setAttribute("aria-live", "polite");

  for (const option of question.options) {
    const label = makeElement("label", "self-check-option");
    const input = makeElement("input", "", "");
    input.type = "radio";
    input.name = question.id;
    input.value = option.id;
    input.addEventListener("change", () => {
      const result = evaluateSelfCheck(question, input.value);
      feedback.textContent = result.feedback;
      feedback.className = `self-check-feedback ${result.correct ? "is-correct" : "is-incorrect"}`;
    });
    label.append(input, docText(option.label));
    fieldset.append(label);
  }
  fieldset.append(feedback);
  return fieldset;
}

function renderLearningReflection(id) {
  const section = makeElement("section", "lesson-reflection");
  const fieldset = makeElement("fieldset", "learning-state-options");
  fieldset.append(makeElement("legend", "", "How comfortable are you with this concept?"));
  const currentState = readProgress().lessonStates[id] ?? "";
  const liveStatus = makeElement("p", "learning-state-status", currentState ? `Saved as ${currentState === "learning" ? "Learning and practising" : "Comfortable"}.` : "");
  liveStatus.hidden = !currentState;
  liveStatus.id = "learning-state-status";
  liveStatus.setAttribute("role", "status");
  liveStatus.setAttribute("aria-live", "polite");
  for (const [value, labelText] of [["learning", "Still learning and practising"], ["comfortable", "I feel comfortable"]]) {
    const label = makeElement("label", "learning-state-option");
    const input = makeElement("input", "", "");
    input.type = "radio";
    input.name = "lesson-learning-state";
    input.value = value;
    input.checked = currentState === value;
    input.addEventListener("change", () => {
      writeProgress(setLessonState(readProgress(), id, value));
      liveStatus.textContent = `Saved as ${labelText}.`;
      liveStatus.hidden = false;
      clearButton.hidden = false;
    });
    label.append(input, docText(labelText));
    fieldset.append(label);
  }
  const clearButton = makeElement("button", "clear-state-button", "Clear learning state");
  clearButton.type = "button";
  clearButton.hidden = !currentState;
  clearButton.addEventListener("click", () => {
    writeProgress(setLessonState(readProgress(), id, null));
    fieldset.querySelectorAll("input").forEach((input) => { input.checked = false; });
    liveStatus.textContent = "";
    liveStatus.hidden = true;
    clearButton.hidden = true;
  });
  section.append(fieldset, liveStatus, clearButton);
  return section;
}

function renderLessonNavigation(content, curriculumLesson, chapter, lessonNumber) {
  const nav = makeElement("nav", "lesson-navigation");
  nav.setAttribute("aria-label", "Lesson navigation");
  nav.append(makeElement("span", "lesson-position", `Lesson ${lessonNumber} of ${chapter.lessonIds.length}`));
  const next = content.nextLessonId ? getLesson(content.nextLessonId) : null;
  const previous = content.previousLessonId ? getLesson(content.previousLessonId) : null;
  if (previous?.status === "published") nav.append(makeLink(`../../lessons/${previous.id}/`, `← Previous: ${previous.title}`, "lesson-previous"));
  if (next?.status === "published") {
    const link = makeLink(`../../lessons/${next.id}/`, `Next: ${next.title} →`, "lesson-next");
    link.addEventListener("click", () => writeProgress(setCoursePosition(readProgress(), next.id)));
    nav.append(link);
  } else if (next) {
    nav.append(makeElement("p", "lesson-next-planned", `Next: ${next.title} · Planned`));
  } else {
    nav.append(makeElement("p", "lesson-next-planned", "You have reached the end of the published lessons in this chapter."));
  }
  return nav;
}

function updateBookmarkButton(button, progress, id) {
  const bookmarked = progress.bookmarkedLessonIds.includes(id);
  button.setAttribute("aria-pressed", String(bookmarked));
  button.setAttribute("aria-label", bookmarked ? "Remove bookmark from this lesson" : "Bookmark this lesson");
}

function appendParagraphs(parent, paragraphs = []) {
  for (const text of paragraphs) parent.append(makeElement("p", "", text));
}

function appendList(parent, items, ordered = false) {
  const list = makeElement(ordered ? "ol" : "ul", "lesson-list");
  for (const text of items) list.append(makeElement("li", "", text));
  parent.append(list);
}

function makeLink(href, text, className) {
  const link = makeElement("a", className, text);
  link.href = href;
  return link;
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function docText(text) {
  return document.createTextNode(text);
}
