export const keyboard01 = {
  id: "keyboard-01",
  chapterId: "keyboard",
  title: "The repeating pattern of piano keys",
  introduction: [
    "A piano may look complicated at first. But hidden within its keys is a beautifully simple pattern.",
  ],
  duration: "5–7 minutes",
  objectives: [
    "Recognise the repeating groups of two and three black keys.",
    "Use a group of two black keys to find C.",
    "Notice that C repeats at different pitches across the keyboard.",
  ],
  sections: [
    {
      id: "observe",
      number: 1,
      title: "Look closely at the keyboard",
      paragraphs: [
        "Notice how the black keys alternate between groups of two and three. This pattern repeats across the entire piano.",
      ],
      diagram: {
        variant: "groups",
        title: "Groups of two and three black keys",
        description: "A two-octave piano keyboard. The black keys are arranged in groups of two, outlined in blue, and groups of three, outlined in amber. The black keys remain dark.",
        caption: "Notice how the black keys alternate between groups of two and three. This pattern repeats across the entire piano.",
      },
    },
    {
      id: "find-c",
      number: 2,
      title: "Finding your first note — C",
      paragraphs: [
        "C is the white key immediately to the left of a group of two black keys. Find a pair, then look just to its left.",
      ],
      diagram: {
        variant: "notes",
        title: "C keys across two octaves",
        description: "A two-octave keyboard from C to C with three white C keys highlighted in sage and labeled C. Each C sits at the start of a repeating seven-key pattern.",
        caption: "The C keys repeat at different pitches. Middle C will be identified in the next lesson.",
      },
    },
    {
      id: "remember",
      title: "Remember this",
      kind: "recap",
      paragraphs: ["You don’t need to memorise every key individually. Recognise the pattern, and the keyboard becomes much easier to navigate."],
    },
    {
      id: "try-it",
      title: "Try on your piano",
      paragraphs: ["Find a group of two black keys. Play the white key immediately to its left. Now find another C, higher or lower on your piano."],
      closing: "No tempo. No time limit. Just explore.",
      kind: "practice",
    },
    {
      id: "indian-music-connection",
      kind: "details",
      summary: "A connection to Indian music (optional)",
      paragraphs: [
        "If you have played harmonium, the physical arrangement of black and white keys may already feel familiar. Western music uses fixed note names such as C, D, and E. Indian music uses swaras such as Sa, Re, and Ga, whose positions depend on the chosen tonic.",
        "If you choose C as your Sa, the C key becomes your musical reference point. Sa does not always mean C; Sa can be established on another pitch. We can explore this relationship gradually in future lessons.",
      ],
    },
  ],
  selfChecks: [
    {
      id: "black-key-groups",
      prompt: "How are the black keys arranged?",
      options: [
        { id: "two-three", label: "Groups of two and three" },
        { id: "four", label: "Groups of four" },
        { id: "equal", label: "All equally spaced" },
      ],
      correctOptionId: "two-three",
      explanation: "That’s right. The black keys alternate between groups of two and groups of three.",
      tryAgain: "Look at the keyboard illustration again. The black keys make repeating groups of two and three.",
    },
    {
      id: "find-note-c",
      prompt: "Where is the note C?",
      options: [
        { id: "left-of-two", label: "Immediately to the left of a group of two black keys" },
        { id: "right-of-two", label: "Immediately to the right of a group of two black keys" },
        { id: "left-of-three", label: "Immediately to the left of a group of three black keys" },
      ],
      correctOptionId: "left-of-two",
      explanation: "Correct. The white key immediately to the left of either black-key pair is C.",
      tryAgain: "Find a pair of black keys, then look one white key to their left.",
    },
  ],
  previousLessonId: null,
  nextLessonId: "keyboard-02",
};
