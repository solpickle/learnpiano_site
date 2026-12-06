const fingers = {
  right: { octave: 4, map: { C: 1, D: 2, E: 3, F: 4, G: 5 } },
  left: { octave: 3, map: { C: 5, D: 4, E: 3, F: 2, G: 1 } },
};

function handSequence(notes, hand) {
  return notes.map((note) => ({ note: `${note}${fingers[hand].octave}`, finger: fingers[hand].map[note] }));
}

function pattern(label, notes) {
  return { label, rightHand: handSequence(notes, "right"), leftHand: handSequence(notes, "left") };
}

function patterns(items, description = "Each note gets one comfortable beat. Read the note name and its finger number; let the hand stay relaxed.") {
  return { type: "patterns", description, patterns: items.map(([label, notes]) => pattern(label, notes)) };
}

function twoHandRow(right, left) {
  return right.map((note, index) => ({
    rh: { note: `${note}4`, finger: fingers.right.map[note] },
    lh: { note: `${left[index]}3`, finger: fingers.left.map[left[index]] },
  }));
}

export const keyboard04 = {
  id: "keyboard-04",
  chapterId: "keyboard",
  title: "Your first five-finger pattern",
  introduction: ["You have explored finger numbers and comfortable hand positions. Now use these notes to play small patterns and complete melodies."],
  duration: "8–12 minutes",
  objectives: [
    "Play short five-finger patterns smoothly in both hands.",
    "Recognise repeated notes, changes of direction and skips.",
    "Apply these ideas to two familiar melodies and an optional first two-hand pattern.",
  ],
  sections: [
    {
      id: "musical-patterns", number: 1, title: "From individual notes to musical patterns",
      paragraphs: ["Music is made from organised relationships between notes. A five-finger position gives your hand a useful place to begin, but it does not limit the notes a pianist may play.", "C, D, E, F and G are five neighbouring notes from the C major scale. For now, we will use them as a small starting group without learning a complete scale formula or formal scale fingering."],
    },
    {
      id: "starting-positions", number: 2, title: "Set up each hand",
      paragraphs: ["The right hand begins on C4 with finger 1 and continues to G4 with finger 5. The left hand begins one octave lower on C3 with finger 5 and reaches G3 with finger 1.", "Both hands play the same note names in different octaves. Their finger numbers differ because the hands face opposite directions."],
      diagrams: [
        { variant: "notes", octaves: 1, startOctave: 4, highlightedWhiteIndices: [0, 1, 2, 3, 4], highlightTone: "blue", showOctaveNumbers: true, showArrows: false, keyAnnotations: [1, 2, 3, 4, 5].map((finger, index) => ({ keyType: "white", index, finger, hand: "right" })), title: "Right hand five-finger position C4 to G4", description: "The right hand uses C4, D4, E4, F4 and G4, with fingers 1, 2, 3, 4 and 5 in order.", caption: "Right hand · C4–G4 · fingers 1–5." },
        { variant: "notes", octaves: 1, startOctave: 3, highlightedWhiteIndices: [0, 1, 2, 3, 4], highlightTone: "green", showOctaveNumbers: true, showArrows: false, keyAnnotations: [5, 4, 3, 2, 1].map((finger, index) => ({ keyType: "white", index, finger, hand: "left" })), title: "Left hand five-finger position C3 to G3", description: "The left hand uses C3, D3, E3, F3 and G3, with fingers 5, 4, 3, 2 and 1 in order.", caption: "Left hand · C3–G3 · fingers 5–1." },
      ],
    },
    {
      id: "ascending-descending", number: 3, title: "Move up and down smoothly",
      paragraphs: ["Try these patterns one hand at a time, starting slowly. Give each note one comfortable beat. Aim for an easy, connected movement rather than speed; avoid lifting your fingers high, locking your wrists or pressing with excess force."],
      component: "musical-exercise",
      exercise: patterns([
        ["A · Ascending", ["C", "D", "E", "F", "G"]],
        ["B · Descending", ["G", "F", "E", "D", "C"]],
        ["C · Up, then back down · part 1", ["C", "D", "E", "F", "G"]],
        ["C · Up, then back down · part 2", ["F", "E", "D", "C"]],
      ]),
    },
    {
      id: "repeat-and-change-direction", number: 4, title: "Repeat notes and change direction",
      paragraphs: ["A repeated note needs a new, separate key press. Release the key before pressing that same key again. Patterns also change direction instead of moving upward or downward all the time.", "Finger numbers follow each hand's position on the keyboard; they do not simply count forward through a phrase. Let your fingers stay close to the keys and do not force them to move independently."],
      component: "musical-exercise",
      exercise: patterns([
        ["A · Turn around", ["C", "D", "E", "D", "C"]],
        ["B · Repeated notes · part 1", ["C", "C", "D", "D"]],
        ["B · Repeated notes · part 2", ["E", "E", "D", "C"]],
        ["C · Change direction · part 1", ["C", "E", "D", "F", "E"]],
        ["C · Change direction · part 2", ["G", "F", "E", "D", "C"]],
      ], "Play each note as a separate onset. When a note repeats, release and press the same key again."),
    },
    {
      id: "skip-notes", number: 5, title: "Skip over a note",
      paragraphs: ["Neighbouring white keys move to the next letter, such as C to D. A skip passes over one or more notes in between, such as C to E. You can hear and feel the hand travel farther.", "These examples stay within the five-note position. We are noticing the movement without introducing interval names or chord theory."],
      component: "musical-exercise",
      exercise: patterns([
        ["A · Skip and return", ["C", "E", "G", "E", "C"]],
        ["B · Skip around", ["D", "F", "D"]],
        ["C · Mixed movement", ["E", "G", "F", "D", "C"]],
      ]),
    },
    {
      id: "both-hands", number: 6, title: "Try a short pattern with both hands",
      paragraphs: ["These optional examples are a brief first look at two hands together. In parallel motion, both hands move in the same pitch direction. In contrary motion, one moves upward while the other moves downward.", "In the contrary pattern, the hands use fingers 1, 2, 3, 4 and 5 together at each beat. If coordinating both hands feels difficult, practise each line separately."],
      component: "musical-exercise",
      exercise: { type: "two-hand", description: "Play the two notes in each beat column together. Each hand uses fingers 1 through 5 in sequence.", variations: [
        { label: "A · Parallel motion", beats: twoHandRow(["C", "D", "E", "F", "G"], ["C", "D", "E", "F", "G"]) },
        { label: "B · Contrary motion", beats: twoHandRow(["C", "D", "E", "F", "G"], ["G", "F", "E", "D", "C"]) },
      ] },
    },
    {
      id: "mary-song", number: 7, title: "Mary Had a Little Lamb",
      paragraphs: ["Here is one simple beginner arrangement of the traditional melody in C major and 4/4. Traditional versions vary. The note rows include octave and finger labels; a dash means to keep holding the previous note, not to press again.", "Learn measures 1 and 2, then 3 and 4. Join the first four measures. Continue in short pairs through measures 5–8, then try the whole melody with one hand. Repeat the process with the other hand."],
      component: "musical-exercise",
      songExercise: { songId: "mary-had-a-little-lamb", options: { hands: ["right", "left"], octaveByHand: { right: 4, left: 3 }, fingerByNote: { right: { C: 1, D: 2, E: 3, G: 5 }, left: { C: 5, D: 4, E: 3, G: 1 } }, description: "A simple eight-measure beginner version in 4/4. Each column is one beat; repeated notes are separate presses and a dash continues the previous note." } },
    },
    {
      id: "hot-cross-buns", number: 8, title: "Hot Cross Buns",
      paragraphs: ["This simplified six-measure version uses only E, D and C. Longer notes give you time to prepare for the repeated notes that follow. The same note has a different finger number in each hand."],
      component: "musical-exercise",
      songExercise: { songId: "hot-cross-buns", options: { hands: ["right", "left"], octaveByHand: { right: 4, left: 3 }, fingerByNote: { right: { C: 1, D: 2, E: 3 }, left: { C: 5, D: 4, E: 3 } } }, description: "Simplified six-measure beginner arrangement in 4/4. Each column is one beat; a dash continues the preceding note without another key press." },
    },
    {
      id: "practice-melody", number: 9, title: "A reusable way to practise a melody",
      paragraphs: ["First find the starting position, then read just one short phrase. Practise it slowly with one hand while noticing the notes, fingers and rhythm. If a transition is difficult, repeat that small part instead of restarting the whole piece.", "When each phrase feels comfortable, combine it with its neighbour and gradually play the complete melody. A mistake is useful information about what to revisit. Pause and relax if you notice extra tension."],
      list: ["Identify the starting position.", "Read and practise a short phrase with one hand.", "Notice the fingering and rhythm.", "Repeat the difficult transition, then join neighbouring phrases.", "Play the complete piece comfortably."],
    },
    {
      id: "practice-homework", number: 10, title: "Practice & Homework",
      paragraphs: ["Choose what fits today. The suggested time is for a flexible practice session; you do not need to complete every activity in one sitting."],
      component: "practice-homework",
      plan: { duration: "10–15 minutes", objective: "Play small note patterns with relaxed movement, then apply them to familiar melodies.", groups: [
        { title: "Warm up", items: [{ text: "Review comfortable posture and finger numbers." }, { text: "Play an ascending and descending five-finger pattern with each hand." }] },
        { title: "Technique", items: [{ text: "Try repeated-note, changing-direction and skipping patterns." }] },
        { title: "Play a melody", items: [{ text: "Learn one section of Mary Had a Little Lamb, then gradually join the phrases." }, { text: "Try Hot Cross Buns." }] },
        { title: "Optional challenge", items: [{ text: "Try a left-hand melody or parallel/contrary motion. If comfortable, play the opening phrase with both hands an octave apart." }] },
        { title: "Reflect", items: [{ text: "Which movements feel comfortable? Which transition needs practice? Can you play a familiar phrase without relying entirely on finger numbers?" }] },
      ] },
    },
    {
      id: "remember", number: 12, title: "Remember this", kind: "recap",
      paragraphs: ["Five-finger positions are useful starting places, not limits. Play smoothly and comfortably, repeat a note with a separate key press, and practise short sections before joining them. Parallel and contrary motion describe how two hands move together. Both familiar melodies are available in either hand."] ,
      closing: "Next: Your first notes on the musical staff.",
    },
  ],
  selfCheckTitle: "11. Quick self-check (optional)",
  selfChecks: [
    { id: "four-hand-rh", prompt: "Which finger plays F4 in the right-hand five-finger position?", options: [{ id: "four", label: "4" }, { id: "two", label: "2" }, { id: "five", label: "5" }], correctOptionId: "four", explanation: "Correct. From C4 to G4, the right hand uses fingers 1 through 5; F4 is finger 4.", tryAgain: "Count from C4: finger 1 on C, 2 on D, 3 on E and 4 on F." },
    { id: "left-hand-c", prompt: "Which finger plays C3 in the left-hand position?", options: [{ id: "five", label: "5" }, { id: "one", label: "1" }, { id: "three", label: "3" }], correctOptionId: "five", explanation: "Yes. The left hand starts this position on C3 with finger 5.", tryAgain: "The left-hand pattern uses fingers 5, 4, 3, 2, 1 from C3 to G3." },
    { id: "repeat-note", prompt: "When the same note appears on the next beat, what do you do?", options: [{ id: "press-again", label: "Release and press the same key again" }, { id: "hold", label: "Keep holding it" }, { id: "skip", label: "Skip to the next white key" }], correctOptionId: "press-again", explanation: "Correct. A repeated note has a new onset, so release and press the key again.", tryAgain: "A repeated note is a separate key press; a held note continues without a new press." },
    { id: "motion", prompt: "In contrary motion, how do the hands move?", options: [{ id: "opposite", label: "In opposite pitch directions" }, { id: "same", label: "In the same pitch direction" }, { id: "still", label: "Only one hand moves" }], correctOptionId: "opposite", explanation: "Correct. One hand moves up while the other moves down.", tryAgain: "Parallel motion is the same direction; contrary motion is opposite directions." },
    { id: "practice-method", prompt: "What can help when a transition in a melody feels difficult?", options: [{ id: "small-part", label: "Repeat that short part, then join it to its neighbour" }, { id: "restart", label: "Restart the whole song each time" }, { id: "force", label: "Play it faster" }], correctOptionId: "small-part", explanation: "Yes. Work on a manageable passage, then gradually combine sections.", tryAgain: "Isolate the tricky transition and practise it comfortably before joining phrases." },
  ],
  previousLessonId: "keyboard-03",
  nextLessonId: "keyboard-05",
};
