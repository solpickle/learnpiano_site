import { chapters, getLesson, lessons } from "../content/curriculum.js";
import { keyboard01 } from "../content/lessons/keyboard-01.js";
import { createKeyboardDiagram } from "./components/keyboard-diagram.js";
import { evaluateSelfCheck } from "./lesson-utils.js";
import { readProgress, setCoursePosition, setLessonState, toggleBookmark, writeProgress } from "./progress.js";

const lessonId = document.documentElement.dataset.lessonId;
const lesson = getLesson(lessonId);
const lessonContent = lessonId === keyboard01.id ? keyboard01 : null;
const article = document.querySelector("#lesson-content");
const contentSelfChecks = keyboard01.selfChecks;

if (!lesson || lesson.status !== "published" || !lessonContent) {
  article.replaceChildren(makeElement("p", "lesson-unavailable", "This lesson is not available yet."));
} else {
  renderLesson(lessonContent, lesson);
}

function renderLesson(content, curriculumLesson) {
  const chapter = chapters.find(({ id }) => id === curriculumLesson.chapterId);
  document.title = `${content.title} — LearnPiano`;

  const heading = makeElement("header", "lesson-heading");
  heading.append(makeElement("p", "eyebrow", `Chapter ${chapter.number} · Lesson ${curriculumLesson.number} of ${chapter.lessonIds.length}`));
  heading.append(makeElement("h1", "", content.title));
  heading.append(makeElement("p", "lesson-objective", curriculumLesson.objective));
  const facts = makeElement("div", "lesson-facts");
  facts.append(makeElement("span", "", `Reading time ${content.duration}`));
  const bookmarkButton = makeElement("button", "bookmark-button", "Bookmark lesson");
  bookmarkButton.type = "button";
  bookmarkButton.setAttribute("aria-pressed", "false");
  facts.append(bookmarkButton);
  heading.append(facts);
  article.replaceChildren(heading);

  const introduction = makeElement("section", "lesson-introduction");
  introduction.append(makeElement("h2", "", "A pattern to look for"));
  appendParagraphs(introduction, content.introduction);
  article.append(introduction);

  const objectives = makeElement("section", "lesson-objectives");
  objectives.append(makeElement("h2", "", "In this lesson"));
  appendList(objectives, content.objectives);
  article.append(objectives);

  for (const section of content.sections) article.append(renderSection(section));
  article.append(renderLearningReflection(curriculumLesson.id));
  article.append(renderLessonNavigation(content, curriculumLesson));

  let progress = writeProgress(setCoursePosition(readProgress(), curriculumLesson.id));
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
    details.append(body);
    return details;
  }

  const sectionElement = makeElement("section", `lesson-section${section.kind === "practice" ? " lesson-practice" : ""}`);
  sectionElement.id = section.id;
  sectionElement.append(makeElement("h2", "", section.title));
  appendParagraphs(sectionElement, section.paragraphs);
  if (section.diagram) sectionElement.append(createKeyboardDiagram(section.diagram));
  if (section.list) appendList(sectionElement, section.list, section.kind === "practice");
  if (section.kind === "self-check") contentSelfChecks.forEach((question) => sectionElement.append(renderSelfCheck(question)));
  if (section.closing) sectionElement.append(makeElement("p", "lesson-closing", section.closing));
  return sectionElement;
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
  section.append(makeElement("h2", "", "Your learning"));
  section.append(makeElement("p", "", "Choose the description that feels right for you. You can change it whenever you like."));
  const fieldset = makeElement("fieldset", "learning-state-options");
  fieldset.append(makeElement("legend", "", "How does this lesson feel today?"));
  const currentState = readProgress().lessonStates[id] ?? "";
  const liveStatus = makeElement("p", "learning-state-status", currentState ? `Saved as ${currentState === "learning" ? "Learning and practising" : "Comfortable"}.` : "Not explored yet.");
  liveStatus.id = "learning-state-status";
  liveStatus.setAttribute("role", "status");
  liveStatus.setAttribute("aria-live", "polite");
  for (const [value, labelText] of [["learning", "Learning and practising"], ["comfortable", "Comfortable"]]) {
    const label = makeElement("label", "learning-state-option");
    const input = makeElement("input", "", "");
    input.type = "radio";
    input.name = "lesson-learning-state";
    input.value = value;
    input.checked = currentState === value;
    input.addEventListener("change", () => {
      writeProgress(setLessonState(readProgress(), id, value));
      liveStatus.textContent = `Saved as ${labelText}.`;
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
    liveStatus.textContent = "Not explored yet.";
    clearButton.hidden = true;
  });
  section.append(fieldset, liveStatus, clearButton);
  return section;
}

function renderLessonNavigation(content, curriculumLesson) {
  const nav = makeElement("nav", "lesson-navigation");
  nav.setAttribute("aria-label", "Lesson navigation");
  const previous = content.previousLessonId ? getLesson(content.previousLessonId) : null;
  if (previous?.status === "published") {
    nav.append(makeLink(`../../lessons/${previous.id}/`, `← ${previous.title}`, "lesson-previous"));
  } else {
    nav.append(makeLink("../../learn/index.html#keyboard", "← Back to the chapter", "lesson-previous"));
  }
  const next = content.nextLessonId ? getLesson(content.nextLessonId) : null;
  if (next?.status === "published") {
    nav.append(makeLink(`../../lessons/${next.id}/`, `Next: ${next.title} →`, "lesson-next"));
  } else if (next) {
    nav.append(makeElement("p", "lesson-next-planned", `Next: ${next.title} · Planned`));
  } else {
    nav.append(makeElement("p", "lesson-next-planned", "You have reached the end of the published lessons in this chapter."));
  }
  return nav;
}

function updateBookmarkButton(button, progress, id) {
  const bookmarked = progress.bookmarkedLessonIds.includes(id);
  button.textContent = bookmarked ? "Bookmarked" : "Bookmark lesson";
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
