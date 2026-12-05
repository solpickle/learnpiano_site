import { chapters, lessons } from "../content/curriculum.js";
import { readProgress } from "./progress.js";

const root = document.querySelector("#curriculum");
const progress = readProgress();
root.innerHTML = chapters.map((chapter) => {
  const chapterLessons = lessons.filter(({ chapterId }) => chapterId === chapter.id);
  return `<details class="chapter-detail" id="${chapter.id}"><summary><span class="chapter-number">${String(chapter.number).padStart(2, "0")}</span><span class="chapter-heading"><strong>${chapter.title}</strong><small>${chapterLessons.length} lessons · ${chapter.objective}</small></span><span class="availability">${chapter.status === "published" ? "Available" : "Planned"}</span></summary><ol class="lesson-outline">${chapterLessons.map((lesson) => {
    const state = progress.lessonStates[lesson.id];
    const label = state === "comfortable" ? "Comfortable" : state === "learning" ? "Learning and practising" : lesson.status === "published" ? "Not explored yet" : "Planned";
    const title = lesson.status === "published" ? `<a href="../lessons/${lesson.id}/">${lesson.number}. ${lesson.title}</a>` : `<span>${lesson.number}. ${lesson.title}</span>`;
    return `<li><div><strong>${title}</strong><p>${lesson.objective}</p></div><span class="lesson-state">${lesson.status === "published" ? label : "Planned"}</span></li>`;
  }).join("")}</ol></details>`;
}).join("");

const hash = decodeURIComponent(location.hash.slice(1));
const target = chapters.find(({ id }) => id === hash);
if (target) {
  const section = document.getElementById(target.id);
  section.open = true;
  section.scrollIntoView({ block: "start" });
}
