import { lessons } from "../content/curriculum.js";
import { readProgress } from "./progress.js";

const progress = readProgress();
const started = lessons.filter((lesson) => lesson.status === "published" && progress.lessonStates[lesson.id]);
const bookmarked = lessons.filter((lesson) => lesson.status === "published" && progress.bookmarkedLessonIds.includes(lesson.id));
const renderRows = (items, stateLabel = () => "") => items.map((lesson) => `<li><span><strong><a href="../lessons/${lesson.id}/">${lesson.title}</a></strong><small>${lesson.objective}</small></span><span>${stateLabel(lesson)}</span></li>`).join("");

document.querySelector("#learning-list").innerHTML = renderRows(started, ({ id }) => progress.lessonStates[id] === "comfortable" ? "Comfortable" : "Learning");
document.querySelector("#bookmark-list").innerHTML = renderRows(bookmarked);
if (started.length) document.querySelector("#learning-empty").hidden = true;
if (bookmarked.length) document.querySelector("#bookmark-empty").hidden = true;
