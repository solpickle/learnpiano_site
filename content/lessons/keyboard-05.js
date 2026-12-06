const fiveNotes = [
  { note: "C4", value: "quarter", finger: 1 },
  { note: "D4", value: "quarter", finger: 2 },
  { note: "E4", value: "quarter", finger: 3 },
  { note: "F4", value: "quarter", finger: 4 },
  { note: "G4", value: "quarter", finger: 5 },
];

export const keyboard05 = {
  id: "keyboard-05",
  chapterId: "keyboard",
  title: "Your first notes on the musical staff",
  introduction: ["You already know the nearby piano keys C4 through G4. Now see how these familiar pitches are written on a treble staff."],
  duration: "8–12 minutes",
  objectives: [
    "Recognise the five staff lines and four spaces in a treble-clef example.",
    "Connect C4 through G4 on the staff with their familiar piano keys.",
    "Read a short phrase and distinguish quarter, half and whole-note durations.",
  ],
  sections: [
    {
      id: "why-notation", number: 1, title: "Why write music down?",
      paragraphs: ["Letter names tell us which note to play. Written notation can also show how high or low a note is, how long it lasts, how notes group into a musical phrase, and other expressive details we will meet later.", "A staff is a visual way to record music. We will connect it to keys you already know rather than memorising a large set of symbols all at once."],
    },
    {
      id: "five-line-staff", number: 2, title: "Five lines and four spaces",
      paragraphs: ["A staff has five horizontal lines with four spaces between them. Count the lines and spaces from the bottom upward. Notes can sit on a line or in a space; higher positions represent higher pitches when the same clef is used."],
      component: "staff-diagram",
      staffDiagrams: [{ title: "The five lines of a musical staff", description: "Five horizontal lines and four spaces. Reading upward from the bottom, the lines and spaces are numbered 1 through 9.", caption: "From the bottom line upward: lines 1, 3, 5, 7 and 9; spaces 2, 4, 6 and 8.", notes: [], showStaffSteps: true }],
    },
    {
      id: "treble-clef", number: 3, title: "The treble clef gives a pitch reference",
      paragraphs: ["A clef tells you how staff positions correspond to pitches. The treble clef marks the second line from the bottom as G4.", "The treble clef is used for higher-register music and often appears above the right-hand part in beginner piano music. It is not exclusively for the right hand. We will meet the bass clef and grand staff later."],
      component: "staff-diagram",
      staffDiagrams: [{ title: "Treble clef and its G4 reference line", description: "A treble clef on a five-line staff. The note G4 is on the second line from the bottom, the reference line curled around by the clef.", caption: "G4 is on line 2, counting upward from the bottom.", notes: [{ note: "G4", value: "quarter" }], showNoteNames: true }],
    },
    {
      id: "middle-c-ledger", number: 4, title: "Middle C and a ledger line",
      paragraphs: ["Middle C is C4 in scientific pitch notation. It sits just below the five-line treble staff, so a short ledger line is drawn through its notehead.", "A ledger line briefly extends the staff for a note that lies beyond its five main lines. The keyboard key, its name C4 and the written C4 are the same pitch."],
      diagram: { variant: "notes", octaves: 1, startOctave: 4, highlightedWhiteIndices: [0], highlightTone: "blue", showOctaveNumbers: true, showArrows: false, keyAnnotations: [{ keyType: "white", index: 0, finger: 1, hand: "right", note: "C4" }], title: "Middle C on the keyboard", description: "The C4 white key is highlighted and labelled. A finger 1 marker shows the current right-hand starting position.", caption: "Keyboard: C4, Middle C." },
      component: "staff-diagram",
      staffDiagrams: [{ title: "Middle C below the treble staff", description: "C4 sits below the bottom E4 line. A short ledger line passes through the C4 notehead.", caption: "C4 is Middle C. Its ledger line is one staff-space below the bottom staff line.", notes: [{ note: "C4", value: "quarter" }], showNoteNames: true }],
    },
    {
      id: "five-written-notes", number: 5, title: "Five familiar written notes",
      paragraphs: ["Read from the bottom upward: C4 is on a ledger line below the staff, D4 is in the space below it, E4 is on the bottom line, F4 is in the first space, and G4 is on the second line from the bottom.", "The note labels and finger numbers connect the written pitches to the right-hand five-finger position. A separate keyboard view keeps each key easy to identify."],
      component: "staff-diagram",
      staffDiagrams: [{ title: "C4 through G4 on the treble staff", description: "Five quarter-note heads show C4 on a ledger line below the staff, D4 below the bottom line, E4 on the bottom line, F4 in the first space and G4 on the second line from the bottom. Note names and right-hand fingers appear below.", caption: "Staff positions, note names and right-hand fingers 1–5.", notes: fiveNotes, showNoteNames: true, showFingerNumbers: true }],
      diagrams: [{ variant: "notes", octaves: 1, startOctave: 4, highlightedWhiteIndices: [0, 1, 2, 3, 4], highlightTone: "blue", showOctaveNumbers: true, showArrows: false, keyAnnotations: fiveNotes.map(({ finger }, index) => ({ keyType: "white", index, finger, hand: "right" })), title: "Keyboard keys corresponding to five treble notes", description: "The C4 through G4 keys are highlighted. Fingers 1 through 5 are shown in order.", caption: "Keyboard: C4, D4, E4, F4, G4 · right-hand fingers 1–5." }],
    },
    {
      id: "note-duration", number: 6, title: "A first look at note duration",
      paragraphs: ["A note's vertical staff position tells us its pitch. Its shape helps show how long to hold it. In our beginner 4/4 examples, a quarter note receives one beat: a half note lasts two beats and a whole note lasts four.", "These beat values depend on the chosen beat unit. A bar line separates measures; our current measures contain four quarter-note beats. We will leave dotted notes, ties, eighth notes and other time signatures for later."],
      component: "staff-diagram",
      staffDiagrams: [{ title: "Quarter, half and whole notes", description: "Three note symbols on the treble staff: a filled C4 notehead with an upward stem for a one-beat quarter note; an open D4 notehead with a stem for a two-beat half note; and an open E4 notehead without a stem for a four-beat whole note.", caption: "Quarter · 1 beat. Half · 2 beats. Whole · 4 beats in these examples.", notes: [{ note: "C4", value: "quarter" }, { note: "D4", value: "half" }, { note: "E4", value: "whole" }], showNoteNames: true }],
    },
    {
      id: "first-staff-phrase", number: 7, title: "Read your first short phrase",
      paragraphs: ["Read each measure from left to right. First identify the written note, then check the letter-name and finger help below it. Try the phrase with your right hand from C4; take one comfortable beat for each quarter note."],
      component: "staff-diagram",
      staffDiagrams: [
        { title: "Original practice phrase, measure 1", description: "In 4/4, four quarter notes: C4, D4, E4 and F4. Their right-hand fingers are 1, 2, 3 and 4.", caption: "Measure 1 · C4 D4 E4 F4 · four quarter-note beats.", notes: fiveNotes.slice(0, 4), measureEnds: [4], timeSignature: [4, 4], showNoteNames: true, showFingerNumbers: true },
        { title: "Original practice phrase, measure 2", description: "In 4/4, G4 is a two-beat half note followed by E4 as a two-beat half note. Right-hand fingers are 5 and 3.", caption: "Measure 2 · G4 half note, E4 half note.", notes: [{ note: "G4", value: "half", finger: 5 }, { note: "E4", value: "half", finger: 3 }], measureEnds: [4], timeSignature: [4, 4], showNoteNames: true, showFingerNumbers: true },
        { title: "Original practice phrase, measure 3", description: "C4 is a whole note held for four beats in this 4/4 measure. Its right-hand finger is 1.", caption: "Measure 3 · C4 whole note · four beats.", notes: [{ note: "C4", value: "whole", finger: 1 }], measureEnds: [4], timeSignature: [4, 4], showNoteNames: true, showFingerNumbers: true },
      ],
      diagram: { variant: "notes", octaves: 1, startOctave: 4, highlightedWhiteIndices: [0, 1, 2, 3, 4], highlightTone: "blue", showOctaveNumbers: true, showArrows: false, keyAnnotations: fiveNotes.map(({ finger }, index) => ({ keyType: "white", index, finger, hand: "right" })), title: "Right-hand starting position for the written phrase", description: "The C4 through G4 keys are highlighted with right-hand fingers 1 through 5.", caption: "Starting hand position · C4 to G4." },
    },
    {
      id: "mary-staff", number: 8, title: "Read a familiar melody",
      paragraphs: ["This is the same simple eight-measure C-major arrangement used in the previous lesson. The letter labels and finger numbers below the staff are optional help; the noteheads and bar lines show pitch and measure boundaries.", "Learn one short phrase at a time. The open final C is a whole note held through all four beats of measure 8. Traditional versions can use different rhythms; this is our beginner arrangement."],
      component: "staff-score",
      songId: "mary-had-a-little-lamb",
      staffScore: { octave: 4, hand: "right", fingerByNote: { C: 1, D: 2, E: 3, G: 5 } },
    },
    {
      id: "recognise-staff-notes", number: 9, title: "Read before looking at the label",
      paragraphs: ["Before using the note-name help, pause on one written note and decide which familiar key it represents. Then check its label and find that key on the piano. The optional self-check below revisits the five pitches without scoring or a timer."],
    },
    {
      id: "practice-homework", number: 10, title: "Practice & Homework",
      paragraphs: ["Choose a few activities that fit your day. You do not need to complete every item in one session."],
      component: "practice-homework",
      plan: { duration: "5–15 minutes", objective: "Connect a few written pitches and rhythms to familiar keys and melodies.", groups: [
        { title: "Warm up", items: [{ text: "Find Middle C and play C4 through G4." }] },
        { title: "Recognise", items: [{ text: "Read the five written notes and locate each on the keyboard." }] },
        { title: "Feel the rhythm", items: [{ text: "Play a quarter note, half note and whole note with a comfortable pulse." }] },
        { title: "Play a phrase", items: [{ text: "Read the original three-measure exercise, then try a phrase of Mary Had a Little Lamb." }] },
        { title: "Optional challenge", items: [{ text: "Cover or ignore the letter labels and try reading the notes directly." }] },
        { title: "Reflect", items: [{ text: "Can you connect a written note to its piano key? Can you tell pitch from duration? Which staff positions need another look?" }] },
      ] },
    },
    {
      id: "remember", number: 12, title: "Remember this", kind: "recap",
      paragraphs: ["The treble clef marks G4 on the second line from the bottom. Middle C, C4, sits on a ledger line below the staff. C4 through G4 connect familiar keys to five nearby written pitches. In these 4/4 examples, quarter, half and whole notes last one, two and four beats."],
      closing: "Next: Your first two-hand exercise.",
    },
  ],
  selfCheckTitle: "11. Quick self-check (optional)",
  selfChecks: [
    { id: "staff-lines", prompt: "How many lines and spaces are on a standard staff?", options: [{ id: "five-four", label: "Five lines and four spaces" }, { id: "four-five", label: "Four lines and five spaces" }, { id: "seven", label: "Seven lines" }], correctOptionId: "five-four", explanation: "Correct. The five lines create four spaces between them.", tryAgain: "Count the horizontal lines, then the gaps between them." },
    { id: "treble-g", prompt: "Which pitch does the treble clef identify on its second line from the bottom?", options: [{ id: "g4", label: "G4" }, { id: "e4", label: "E4" }, { id: "c4", label: "C4" }], correctOptionId: "g4", explanation: "Yes. The treble clef curls around the G4 line.", tryAgain: "The treble clef's reference line is G4, the second line from the bottom." },
    { id: "middle-c-ledger", prompt: "Where is C4 written in treble clef?", options: [{ id: "ledger", label: "On a short ledger line below the staff" }, { id: "bottom", label: "On the bottom staff line" }, { id: "top", label: "On the top staff line" }], correctOptionId: "ledger", explanation: "Correct. Middle C sits below the treble staff on a ledger line.", tryAgain: "The bottom line is E4; Middle C is lower, on its own short ledger line." },
    { id: "staff-e-f", prompt: "Where are E4 and F4 written?", options: [{ id: "e-f", label: "E4 on the bottom line; F4 in the first space" }, { id: "f-e", label: "E4 in the first space; F4 on the bottom line" }, { id: "both", label: "Both on lines" }], correctOptionId: "e-f", explanation: "Right. E4 is the bottom line and F4 is the space just above it.", tryAgain: "Moving upward from the bottom line E4, the next pitch F4 is in the first space." },
    { id: "note-values", prompt: "In the current beginner examples, how many beats do quarter, half and whole notes receive?", options: [{ id: "one-two-four", label: "1, 2 and 4" }, { id: "one-three-four", label: "1, 3 and 4" }, { id: "two-four-eight", label: "2, 4 and 8" }], correctOptionId: "one-two-four", explanation: "Correct. Our examples give the quarter note one beat, the half two and the whole four.", tryAgain: "Use the quarter note as one beat in these 4/4 examples." },
  ],
  previousLessonId: "keyboard-04",
  nextLessonId: "keyboard-06",
};
