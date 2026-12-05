import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

test("all four app destinations are linked from the homepage and share navigation", async () => {
  const paths = ["../index.html", "../learn/index.html", "../explore/index.html", "../my-learning/index.html"];
  const nav = [
    { page: "index.html", links: ["./index.html", "./learn/index.html", "./explore/index.html", "./my-learning/index.html"] },
    { page: "learn/index.html", links: ["../index.html", "./index.html", "../explore/index.html", "../my-learning/index.html"] },
    { page: "explore/index.html", links: ["../index.html", "../learn/index.html", "./index.html", "../my-learning/index.html"] },
    { page: "my-learning/index.html", links: ["../index.html", "../learn/index.html", "../explore/index.html", "./index.html"] },
  ];
  const html = await Promise.all(nav.map(({ page }) => readFile(new URL(`../${page}`, import.meta.url), "utf8")));
  for (const path of paths) assert.ok(html[0].includes(`href="${path.replace("../", "./")}"`), `homepage links ${path}`);
  for (const [index, page] of html.entries()) {
    assert.match(page, /aria-label="Main navigation"/);
    assert.match(page, /class="main-nav"/);
    for (const [linkIndex, label] of ["Home", "Learn", "Explore", "My Learning"].entries()) {
      assert.ok(page.includes(`href="${nav[index].links[linkIndex]}"`), `${nav[index].page} links to ${label}`);
      assert.ok(page.includes(`<span>${label}</span>`), `${nav[index].page} labels ${label} navigation`);
    }
    assert.match(page, /aria-current="page"/);
  }
  assert.match(html[1], /id="curriculum"/);
  assert.match(html[2], /id="explore-topics"/);
  assert.match(html[3], /id="learning-empty"/);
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
  assert.doesNotMatch(lessonController, /setCoursePosition/);
  assert.match(lessonController, /getSelfCheckQuestions\(content\)/);
  assert.doesNotMatch(lessonController, /keyboard01\.selfChecks/);
});

test("static relative page and asset paths resolve under a repository subpath", async () => {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const pages = ["index.html", "learn/index.html", "explore/index.html", "my-learning/index.html", "lessons/keyboard-01/index.html"];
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
