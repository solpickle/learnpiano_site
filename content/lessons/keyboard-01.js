export const keyboard01 = {
  id: "keyboard-01",
  chapterId: "keyboard",
  title: "The Repeating Pattern of Piano Keys",
  introduction: [
    "When you first look at a piano, its many black and white keys can seem complicated. But the keyboard is not a collection of unrelated keys: it is built from a simple repeating pattern.",
    "Once you recognise that pattern, you can begin finding your way around the instrument without memorising every key individually.",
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
      title: "Observe the keyboard",
      paragraphs: [
        "Look carefully at the black keys. They are not arranged at equal intervals across the white keys. Instead, you will see alternating groups: two black keys, then three black keys, then two, then three.",
        "These groups repeat across the keyboard. They act as visual landmarks, helping you find your place without counting every key from one end.",
      ],
      list: ["Two black keys", "Three black keys", "Two black keys", "Three black keys"],
      diagram: {
        variant: "groups",
        title: "Groups of two and three black keys",
        description: "A two-octave piano keyboard. The black keys are arranged in groups of two, outlined in blue, and groups of three, outlined in amber. The black keys remain dark.",
        caption: "The colored outlines label each group; the keys themselves remain dark.",
      },
    },
    {
      id: "map",
      title: "The keyboard as a repeating map",
      paragraphs: [
        "Instead of thinking of a piano as dozens of unrelated keys, think of it as a repeating musical map. One pattern gives you clues for finding the same arrangement farther along the keyboard.",
        "The groups of two and three black keys make the pattern easy to spot. You do not need to learn interval names or measure distances yet.",
      ],
      diagram: {
        variant: "patterns",
        title: "Two consecutive keyboard patterns",
        description: "Two consecutive C-to-C patterns shown on a piano keyboard, with each pattern outlined and labeled.",
        caption: "The pattern repeats from one C to the next.",
      },
    },
    {
      id: "find-c",
      title: "Find the note C",
      paragraphs: [
        "Here is a useful landmark: find any group of two black keys. The white key immediately to their left is called C.",
        "This rule works throughout the keyboard. The highlighted keys in the illustration are all called C. They sound at different pitches, even though they share the same note name.",
      ],
      diagram: {
        variant: "notes",
        title: "C keys across two octaves",
        description: "A two-octave keyboard from C to C with three white C keys highlighted in sage and labeled C. Each C sits at the start of a repeating seven-key pattern.",
        caption: "The keyboard shows the opening C, the C one octave higher, and the C two octaves higher. Middle C will be identified in the next lesson.",
      },
    },
    {
      id: "musical-insight",
      kind: "insight",
      title: "The same note name, different pitch",
      paragraphs: ["A lower C and a higher C share the same note name, but they do not sound at the same pitch. We will give names to these different ranges in a later lesson."],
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
    {
      id: "try-it",
      title: "Try on your piano",
      paragraphs: ["Sit comfortably at your piano or keyboard and explore without rushing. There is no required tempo, repetition count, or practice duration."],
      list: [
        "Find three different groups of two black keys, or as many as your instrument contains.",
        "Find a few groups of three black keys.",
        "Find the C immediately to the left of each group of two black keys.",
        "Play a lower C and then a higher C. Listen for their related character and different pitches.",
      ],
      kind: "practice",
    },
    {
      id: "self-check",
      title: "Quick self-check",
      paragraphs: ["These questions are optional. Choose an answer to see a short explanation, then continue whenever you are ready."],
      kind: "self-check",
    },
    {
      id: "remember",
      title: "Remember",
      list: [
        "The keyboard follows a repeating pattern.",
        "Black keys form groups of two and three.",
        "C is immediately to the left of a group of two black keys.",
      ],
      closing: "In the next lesson, we will discover the names of the other white keys, understand octaves, and learn how to identify Middle C.",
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
