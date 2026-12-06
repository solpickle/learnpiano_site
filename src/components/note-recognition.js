import { createKeyboardDiagram } from "./keyboard-diagram.js";
const naturalNotes = Object.freeze(["C", "D", "E", "F", "G", "A", "B"]);
export function createNaturalNotePicker(random = Math.random) {
  let deck = [], current = null;
  return {
    next() {
      if (!deck.length) {
        deck = [...naturalNotes];
        for (let index = deck.length - 1; index > 0; index--) {
          const swapIndex = Math.floor(random() * (index + 1));
          [deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]];
        }
        if (deck[0] === current) [deck[0], deck[1]] = [deck[1], deck[0]];
      }
      current = deck.shift();
      return current;
    },
    get current() { return current; },
  };
}
export function createNoteRecognitionPractice(doc = globalThis.document, random = Math.random) {
  const picker = createNaturalNotePicker(random);
  let note = picker.next();
  const card = doc.createElement("section"); card.className = "note-recognition"; card.setAttribute("aria-labelledby", "note-recognition-title");
  const heading = doc.createElement("div"); heading.className = "note-recognition-heading";
  const title = doc.createElement("h3"); title.id = "note-recognition-title"; title.textContent = "Find the note";
  const optional = doc.createElement("span"); optional.textContent = "Optional practice"; optional.className = "note-recognition-optional";
  heading.append(title, optional);
  const prompt = doc.createElement("div"); prompt.className = "note-recognition-prompt";
  const instruction = doc.createElement("p"); instruction.textContent = "Find this note on your piano";
  const noteLabel = doc.createElement("p"); noteLabel.className = "note-recognition-note"; noteLabel.textContent = note; noteLabel.setAttribute("aria-live", "polite");
  const anyOctave = doc.createElement("p"); anyOctave.className = "note-recognition-hint"; anyOctave.textContent = "Any octave is fine.";
  prompt.append(instruction, noteLabel, anyOctave);
  const answer = doc.createElement("div"); answer.className = "note-recognition-answer"; answer.hidden = true;
  const controls = doc.createElement("div"); controls.className = "note-recognition-controls";
  const reveal = doc.createElement("button"); reveal.type = "button"; reveal.className = "button button-secondary"; reveal.textContent = "Reveal answer";
  const next = doc.createElement("button"); next.type = "button"; next.className = "button button-primary"; next.textContent = "Next note →";
  reveal.addEventListener("click", () => {
    if (answer.hidden) {
      answer.replaceChildren(createKeyboardDiagram({ variant: "notes", octaves: 1, highlightedWhiteIndices: [naturalNotes.indexOf(note)], title: `The note ${note} on a one-octave keyboard`, description: `${note} is highlighted on a one-octave keyboard. You can find this note in any octave.` }, doc));
      answer.hidden = false;
    } else answer.hidden = true;
    reveal.textContent = answer.hidden ? "Reveal answer" : "Hide answer";
  });
  next.addEventListener("click", () => { note = picker.next(); noteLabel.textContent = note; answer.hidden = true; answer.replaceChildren(); reveal.textContent = "Reveal answer"; });
  controls.append(reveal, next);
  const reassurance = doc.createElement("p"); reassurance.className = "note-recognition-reassurance"; reassurance.textContent = "No timer. No score. Practise until it feels natural.";
  card.append(heading, prompt, answer, controls, reassurance);
  return card;
}
