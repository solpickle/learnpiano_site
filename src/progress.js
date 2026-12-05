export const PROGRESS_STORAGE_KEY = "learnpiano.progress.v1";
export const LESSON_STATES = ["learning", "comfortable"];

function browserStorage() {
  try { return globalThis.localStorage; } catch { return undefined; }
}

function emptyProgress() {
  return { version: 1, lessonStates: {}, coursePosition: null, bookmarkedLessonIds: [] };
}

function normalizeProgress(value) {
  if (!value || typeof value !== "object") return emptyProgress();
  const lessonStates = {};
  if (value.lessonStates && typeof value.lessonStates === "object" && !Array.isArray(value.lessonStates)) {
    for (const [id, state] of Object.entries(value.lessonStates)) {
      if (typeof id === "string" && (state === "learning" || state === "comfortable")) lessonStates[id] = state;
    }
  }
  return {
    version: 1,
    lessonStates,
    coursePosition: typeof value.coursePosition === "string" ? value.coursePosition : null,
    bookmarkedLessonIds: Array.isArray(value.bookmarkedLessonIds) ? [...new Set(value.bookmarkedLessonIds.filter((id) => typeof id === "string"))] : [],
  };
}

export function readProgress(storage = browserStorage()) {
  try {
    const saved = storage?.getItem(PROGRESS_STORAGE_KEY);
    if (!saved) return emptyProgress();
    const parsed = JSON.parse(saved);
    if (parsed.version !== 1) return emptyProgress();
    return normalizeProgress(parsed);
  } catch {
    return emptyProgress();
  }
}

export function writeProgress(progress, storage = browserStorage()) {
  const clean = normalizeProgress(progress);
  try { storage?.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(clean)); } catch { /* Keep the current page usable when storage is blocked. */ }
  return clean;
}

export function setLessonState(progress, lessonId, state) {
  const clean = normalizeProgress(progress);
  const lessonStates = { ...clean.lessonStates };
  if (state === null || state === "not-explored") delete lessonStates[lessonId];
  else if (LESSON_STATES.includes(state)) lessonStates[lessonId] = state;
  return { ...clean, lessonStates };
}

export function setCoursePosition(progress, lessonId) {
  return { ...normalizeProgress(progress), coursePosition: typeof lessonId === "string" ? lessonId : null };
}

export function toggleBookmark(progress, lessonId) {
  const clean = normalizeProgress(progress);
  const bookmarkedLessonIds = clean.bookmarkedLessonIds.includes(lessonId)
    ? clean.bookmarkedLessonIds.filter((id) => id !== lessonId)
    : [...clean.bookmarkedLessonIds, lessonId];
  return { ...clean, bookmarkedLessonIds };
}
