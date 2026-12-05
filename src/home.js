import { chapters, exploreTopics, lessons } from "../content/curriculum.js";
import { readProgress, setCoursePosition, writeProgress } from "./progress.js";

const list = document.querySelector("#chapter-list");
const progress = readProgress();
const availableCount = lessons.filter((lesson) => lesson.status === "published").length;

list.innerHTML = chapters.map((chapter) => {
  const count = chapter.lessonIds.length;
  const chapterDone = chapter.lessonIds.length > 0 && chapter.lessonIds.every((id) => progress.lessonStates[id] === "comfortable");
  const state = chapter.status === "published" ? (chapterDone ? "Comfortable" : "Available") : "Planned";
  const firstPublished = lessons.find(({ chapterId, status }) => chapterId === chapter.id && status === "published");
  const row = `<span class="chapter-number">${String(chapter.number).padStart(2, "0")}</span><span class="chapter-label"><strong>${chapter.title}</strong><small>${count} lessons · ${state}</small></span>${firstPublished ? `<span class="chapter-state" aria-hidden="true">›</span>` : ""}`;
  return `<li>${firstPublished ? `<a class="chapter-row" href="./lessons/${firstPublished.id}/">${row}</a>` : `<div class="chapter-row is-planned">${row}</div>`}</li>`;
}).join("");

document.querySelector("#explore-preview").innerHTML = exploreTopics.filter(({ id }) => ["keyboard", "chords", "notation", "rhythm"].includes(id)).map((topic) => `<li><span aria-hidden="true">♪</span><div><strong>${topic.title}</strong><small>Coming later</small></div></li>`).join("");

if (progress.coursePosition && availableCount > 0) {
  const lesson = lessons.find(({ id, status }) => id === progress.coursePosition && status === "published");
  if (lesson) {
    const chapter = chapters.find(({ id }) => id === lesson.chapterId);
    document.querySelector("#continue-kicker").textContent = `Continue learning · ${chapter.title} · Lesson ${lesson.number}`;
    document.querySelector("#continue-title").textContent = lesson.title;
    document.querySelector("#continue-detail").textContent = lesson.objective;
    const chapterLessons = lessons.filter(({ chapterId, status }) => chapterId === chapter.id && status === "published");
    const explored = chapterLessons.filter(({ id }) => progress.lessonStates[id]).length;
    const indicator = document.querySelector("#continue-progress");
    indicator.textContent = `${explored} of ${chapterLessons.length} lessons explored`;
    indicator.hidden = false;
    const link = document.querySelector("#journey-card");
    link.href = `./lessons/${lesson.id}/`;
    link.setAttribute("aria-label", `Continue learning: ${lesson.title}`);
  }
}

const journeyCard = document.querySelector("#journey-card");
journeyCard.addEventListener("click", () => {
  const currentProgress = readProgress();
  const guidedLesson = lessons.find(({ id, status }) => id === currentProgress.coursePosition && status === "published")
    ?? lessons.find(({ status }) => status === "published");
  if (guidedLesson) writeProgress(setCoursePosition(currentProgress, guidedLesson.id));
});
