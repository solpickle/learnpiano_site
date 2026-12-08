import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { keyboard02 } from "../content/lessons/keyboard-02.js";
import { keyboard03 } from "../content/lessons/keyboard-03.js";
import { keyboard04 } from "../content/lessons/keyboard-04.js";
import { keyboard05 } from "../content/lessons/keyboard-05.js";
import { lessonContentById } from "../content/lessons/index.js";
import { buildKeyboardDiagramModel } from "../src/components/keyboard-diagram.js";
import { createNaturalNotePicker } from "../src/components/note-recognition.js";

test("all five app destinations are linked from the homepage and share navigation", async () => {
  const paths = ["../index.html", "../learn/index.html", "../practice/index.html", "../explore/index.html", "../my-learning/index.html"];
  const nav = [
    { page: "index.html", links: ["./index.html", "./learn/index.html", "./practice/index.html", "./explore/index.html", "./my-learning/index.html"] },
    { page: "learn/index.html", links: ["../index.html", "./index.html", "../practice/index.html", "../explore/index.html", "../my-learning/index.html"] },
    { page: "practice/index.html", links: ["../index.html", "../learn/index.html", "./index.html", "../explore/index.html", "../my-learning/index.html"] },
    { page: "explore/index.html", links: ["../index.html", "../learn/index.html", "../practice/index.html", "./index.html", "../my-learning/index.html"] },
    { page: "my-learning/index.html", links: ["../index.html", "../learn/index.html", "../practice/index.html", "../explore/index.html", "./index.html"] },
  ];
  const html = await Promise.all(nav.map(({ page }) => readFile(new URL(`../${page}`, import.meta.url), "utf8")));
  for (const path of paths) assert.ok(html[0].includes(`href="${path.replace("../", "./")}"`), `homepage links ${path}`);
  for (const [index, page] of html.entries()) {
    assert.match(page, /aria-label="Main navigation"/);
    assert.match(page, /class="main-nav"/);
    for (const [linkIndex, label] of ["Home", "Learn", "Practice", "Explore", "My Learning"].entries()) {
      assert.ok(page.includes(`href="${nav[index].links[linkIndex]}"`), `${nav[index].page} links to ${label}`);
      assert.ok(page.includes(`<span>${label}</span>`), `${nav[index].page} labels ${label} navigation`);
    }
    assert.match(page, /aria-current="page"/);
  }
  assert.match(html[1], /id="curriculum"/);
  assert.match(html[3], /id="explore-topics"/);
  assert.match(html[4], /id="learning-empty"/);
  assert.match(html[2], /id="practice-categories"/);
  const lesson = await readFile(new URL("../lessons/keyboard-01/index.html", import.meta.url), "utf8");
  assert.match(lesson, /data-lesson-id="keyboard-01"/);
  assert.match(lesson, /\.\.\/\.\.\/src\/lesson-page\.js/);
  const homeController = await readFile(new URL("../src/home.js", import.meta.url), "utf8");
  const learnController = await readFile(new URL("../src/learn.js", import.meta.url), "utf8");
  const lessonController = await readFile(new URL("../src/lesson-page.js", import.meta.url), "utf8");
  assert.match(html[0], /href="\.\/lessons\/keyboard-01\/"/);
  assert.match(homeController, /\.\/lessons\/\$\{firstPublished\.id\}\//);
  assert.match(homeController, /is-planned/);
  assert.match(learnController, /lesson\.status === "published" \? `<a href="\.\.\/lessons/);
  assert.match(learnController, /`<span>\$\{lesson\.number\}\. \$\{lesson\.title\}<\/span>`/);
  assert.match(homeController, /journeyCard\.addEventListener\("click"/);
  assert.match(homeController, /setCoursePosition\(currentProgress, guidedLesson\.id\)/);
  assert.match(lessonController, /link\.addEventListener\("click", \(\) => writeProgress\(setCoursePosition/);
  assert.match(lessonController, /content\.previousLessonId/);
  assert.match(lessonController, /createNoteRecognitionPractice/);
  assert.match(lessonController, /getSelfCheckQuestions\(content\)/);
  assert.doesNotMatch(lessonController, /keyboard01\.selfChecks/);
});

test("static relative page and asset paths resolve under a repository subpath", async () => {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const pages = ["index.html", "learn/index.html", "explore/index.html", "my-learning/index.html", "practice/index.html", "practice/entry/index.html", ...["keyboard-01", "keyboard-02", "keyboard-03", "keyboard-04", "keyboard-05", "keyboard-06", "notes-01", "notes-04", "notes-06", "notes-07"].map((id) => `lessons/${id}/index.html`)];
  for (const page of pages) {
    const source = await readFile(resolve(root, page), "utf8");
    const links = [...source.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
    for (const link of links) {
      if (link.startsWith("#") || /^[a-z]+:/i.test(link)) continue;
      const path = decodeURIComponent(link.split(/[?#]/, 1)[0]);
      if (!path) continue;
      await access(resolve(root, dirname(page), path));
    }
  }
});

test("Chapter 2 publishes four relative routes and links every lesson practice reference", async () => {
  const { practiceEntries } = await import("../content/practice.js");
  const ids = ["notes-01", "notes-04", "notes-06", "notes-07"];
  for (const id of ids) {
    assert.ok(lessonContentById[id], `${id} is registered`);
    const page = await readFile(new URL(`../lessons/${id}/index.html`, import.meta.url), "utf8");
    assert.match(page, new RegExp(`data-lesson-id="${id}"`));
    for (const ref of lessonContentById[id].sections.flatMap(({ practiceIds = [] }) => practiceIds)) {
      assert.ok(practiceEntries.some(({ id: practiceId }) => practiceId === ref), `${id} points to existing practice ${ref}`);
    }
  }
  const curriculum = await readFile(new URL("../content/curriculum.js", import.meta.url), "utf8");
  const learn = await readFile(new URL("../src/learn.js", import.meta.url), "utf8");
  const home = await readFile(new URL("../src/home.js", import.meta.url), "utf8");
  assert.match(curriculum, /"notes-01", "notes-04", "notes-06", "notes-07"/);
  assert.match(learn, /lesson\.status === "published" \? `<a href="\.\.\/lessons/);
  assert.match(home, /\.\/lessons\/\$\{firstPublished\.id\}\//);
});

test("Lesson 2 is registered, linked to Lesson 1, and points to the next curriculum lesson", async () => {
  assert.equal(lessonContentById["keyboard-02"], keyboard02);
  assert.equal(keyboard02.previousLessonId, "keyboard-01");
  assert.equal(keyboard02.nextLessonId, "keyboard-03");
  assert.equal(keyboard02.selfChecks.length, 5);
  assert.equal(keyboard02.sections.find(({ component }) => component)?.component, "note-recognition");
  const page = await readFile(new URL("../lessons/keyboard-02/index.html", import.meta.url), "utf8");
  assert.match(page, /data-lesson-id="keyboard-02"/);
  assert.equal(buildKeyboardDiagramModel("landmarks", 1).whiteKeys.length, 8);
  assert.deepEqual(buildKeyboardDiagramModel("octaves", 2, { startOctave: 3 }).whiteKeys.filter(({ note }) => note === "C").map(({ note, absoluteOctave }) => `${note}${absoluteOctave}`), ["C3", "C4", "C5"]);
  assert.deepEqual(buildKeyboardDiagramModel("octaves", 2, { startOctave: 3 }).highlightedWhiteIndices, [0, 7, 14]);
});

test("Lessons 3 through 5 link forward into the published Lesson 6", async () => {
  assert.equal(lessonContentById["keyboard-03"], keyboard03);
  assert.equal(keyboard03.previousLessonId, "keyboard-02");
  assert.equal(keyboard03.nextLessonId, "keyboard-04");
  assert.equal(lessonContentById["keyboard-04"], keyboard04);
  assert.equal(keyboard04.previousLessonId, "keyboard-03");
  assert.equal(keyboard04.nextLessonId, "keyboard-05");
  assert.equal(lessonContentById["keyboard-05"], keyboard05);
  assert.equal(keyboard05.previousLessonId, "keyboard-04");
  assert.equal(keyboard05.nextLessonId, "keyboard-06");
  const page = await readFile(new URL("../lessons/keyboard-03/index.html", import.meta.url), "utf8");
  assert.match(page, /data-lesson-id="keyboard-03"/);
  const lessonController = await readFile(new URL("../src/lesson-page.js", import.meta.url), "utf8");
  assert.match(lessonController, /content\.previousLessonId/);
  assert.match(lessonController, /link\.addEventListener\("click", \(\) => writeProgress\(setCoursePosition/);
  assert.match(lessonController, /content\.nextLessonId/);
  assert.match(page, /\.\.\/\.\.\/styles\/lesson\.css/);
  for (const id of ["keyboard-04", "keyboard-05"]) {
    const nextPage = await readFile(new URL(`../lessons/${id}/index.html`, import.meta.url), "utf8");
    assert.match(nextPage, new RegExp(`data-lesson-id="${id}"`));
  }
});

test("Lesson 6 is published and offers local Chapter 1 review links", async () => {
  const { keyboard06 } = await import("../content/lessons/keyboard-06.js");
  assert.equal(lessonContentById["keyboard-06"], keyboard06);
  assert.equal(keyboard06.previousLessonId, "keyboard-05");
  assert.equal(keyboard06.nextLessonId, "notes-01");
  assert.equal(keyboard06.selfChecks.length, 6);
  assert.equal(keyboard06.sections.find(({ kind }) => kind === "recap").links.length, 6);
  const page = await readFile(new URL("../lessons/keyboard-06/index.html", import.meta.url), "utf8");
  assert.match(page, /data-lesson-id="keyboard-06"/);
  assert.match(page, /\.\.\/\.\.\/src\/lesson-page\.js/);
  const previousPage = await readFile(new URL("../lessons/keyboard-05/index.html", import.meta.url), "utf8");
  assert.match(previousPage, /data-lesson-id="keyboard-05"/);
});

test("note practice picker covers every natural note and avoids repeated cycle boundaries", () => {
  const picker = createNaturalNotePicker(() => 0.25);
  const firstCycle = Array.from({ length: 7 }, () => picker.next());
  const secondCycle = Array.from({ length: 7 }, () => picker.next());
  assert.deepEqual([...firstCycle].sort(), ["A", "B", "C", "D", "E", "F", "G"]);
  assert.deepEqual([...secondCycle].sort(), ["A", "B", "C", "D", "E", "F", "G"]);
  assert.notEqual(firstCycle.at(-1), secondCycle[0]);
});
