export function createPracticeHomework(plan, doc = globalThis.document) {
  const section = doc.createElement("section");
  section.className = "practice-homework";
  section.setAttribute("aria-labelledby", "practice-homework-title");
  const heading = doc.createElement("h3");
  heading.id = "practice-homework-title";
  heading.textContent = "Practice & Homework";
  section.append(heading);

  const suggested = doc.createElement("p");
  suggested.className = "practice-suggested-duration";
  suggested.textContent = `Suggested practice: ${plan.duration} · optional and adjustable`;
  section.append(suggested);
  if (plan.objective) {
    const objective = doc.createElement("p");
    objective.className = "practice-objective";
    objective.textContent = plan.objective;
    section.append(objective);
  }

  for (const group of plan.groups) {
    const block = doc.createElement("div");
    block.className = "practice-group";
    const title = doc.createElement("h4");
    title.textContent = group.title;
    const list = doc.createElement("ul");
    for (const item of group.items) {
      const task = doc.createElement("li");
      if (item.duration) {
        const duration = doc.createElement("span");
        duration.className = "practice-task-duration";
        duration.textContent = `${item.duration} · `;
        task.append(duration);
      }
      task.append(doc.createTextNode(item.text));
      list.append(task);
    }
    block.append(title, list);
    section.append(block);
  }
  return section;
}
