const plan = [
  ["keyboard", "Meet the Keyboard", "Navigate the keyboard confidently and begin using both hands.", [
    ["keyboard-01", "The repeating pattern of piano keys", "Recognise groups of two and three black keys as landmarks across the keyboard."],
    ["keyboard-02", "Note names, octaves and Middle C", "Find named notes and understand how the same note name repeats in different octaves."],
    ["keyboard-03", "Finger numbering, posture and relaxed hands", "Use standard finger numbers and find a comfortable, unforced playing position."],
    ["keyboard-04", "Your first five-finger pattern", "Explore a small five-note position with relaxed, deliberate movement."],
    ["keyboard-05", "Your first notes on the musical staff", "Connect a few familiar piano notes to their places on a simple staff."],
    ["keyboard-06", "Your first two-hand exercise", "Coordinate an easy musical pattern between both hands."],
  ]],
  ["notes", "The Language of Notes", "Understand how pitch, scales and rhythm are organised.", [
    ["notes-01", "Distance between notes", "Recognise semitones, whole tones, sharps, flats and common intervals."],
    ["notes-04", "Major scales", "Understand the major-scale formula, fingering and transposition."],
    ["notes-06", "Minor scales", "Explore natural minor and its relationship to relative major."],
    ["notes-07", "Rhythm and musical time", "Read beats, tempo, measures, time signatures, rests and subdivisions."],
  ]],
  ["chords", "Discover Chords", "Construct chords independently instead of memorising chord charts.", [
    ["chords-02", "Building chords: major and minor triads", "Build and compare major and minor triads from their intervals."],
    ["chords-06", "Chord families and inversions", "Explore diminished and augmented triads, inversions and introductory seventh chords."],
    ["chords-07", "Playing chords musically", "Try block chords, broken chords and arpeggios."],
  ]],
  ["two-hands", "Two Hands, One Music", "Play melodies with meaningful left-hand accompaniment.", [
    ["two-hands-03", "Melody and accompaniment", "Pair a right-hand melody with simple left-hand bass or sustained support."],
    ["two-hands-05", "Accompaniment patterns", "Explore repeated, alternating and broken-chord accompaniment."],
    ["two-hands-07", "Independent hands", "Coordinate different rhythms and balance two musical parts."],
  ]],
  ["reading", "Reading Music", "Read simple Western sheet music.", [
    ["reading-01", "Reading both clefs", "Connect treble and bass staff positions, ledger lines and note names to keys."],
    ["reading-03", "The language of written music", "Understand the grand staff, key signatures, accidentals, ties and slurs."],
    ["reading-07", "Reading a complete piece", "Follow a simple two-hand score from beginning to end."],
  ]],
  ["harmony", "Understanding Harmony", "Understand how chords work together and support melodies.", [
    ["harmony-01", "Chords within a key", "Relate scale degrees, diatonic chords and Roman numerals."],
    ["harmony-03", "How chords create music", "Hear tonic, dominant and subdominant roles in progressions and cadences."],
    ["harmony-08", "Harmonising melodies", "Choose simple chords, use smooth voice leading and transpose a passage."],
  ]],
  ["expression", "Play with Expression", "Express and shape independent musical ideas.", [
    ["expression-01", "Making music expressive", "Shape dynamics, articulation, phrasing and sustain pedal use."],
    ["expression-05", "Create your own music", "Apply listening, improvisation, composition and arrangement."],
  ]],
];

const publishedLessonIds = new Set(["keyboard-01", "keyboard-02", "keyboard-03", "keyboard-04", "keyboard-05", "keyboard-06", "notes-01", "notes-04", "notes-06", "notes-07"]);

export const lessons = plan.flatMap(([chapterId, , , outline]) => outline.map(([id, title, objective], index) => ({
  id,
  chapterId,
  number: index + 1,
  title,
  objective,
  status: publishedLessonIds.has(id) ? "published" : "planned",
  duration: id === "keyboard-01" ? "5–7 minutes" : ["keyboard-03", "keyboard-04", "keyboard-05", "notes-01"].includes(id) ? "8–12 minutes" : ["keyboard-06", "notes-04", "notes-06", "notes-07"].includes(id) ? "10–15 minutes" : "5–15 minutes",
})));

export const chapters = plan.map(([id, title, objective, outline], index) => {
  const lessonIds = outline.map(([lessonId]) => lessonId);
  return { id, number: index + 1, title, objective, status: lessonIds.some((lessonId) => publishedLessonIds.has(lessonId)) ? "published" : "planned", lessonIds };
});

export const exploreTopics = [
  { id: "keyboard", title: "Keyboard", description: "Find notes and understand how the piano is laid out." },
  { id: "intervals", title: "Intervals", description: "Explore pitch distances and hear how different intervals feel." },
  { id: "scales", title: "Scales", description: "Explore the note patterns that give a scale its sound." },
  { id: "chords", title: "Chords", description: "See how notes combine into different chord sounds." },
  { id: "notation", title: "Music notation", description: "Connect written symbols with the sounds and keys they represent." },
  { id: "rhythm", title: "Rhythm", description: "Explore beats, measures, note values and rhythmic patterns." },
  { id: "two-hands", title: "Two-hand practice", description: "Find simple ways to coordinate two musical parts." },
  { id: "harmony", title: "Harmony", description: "Understand how chords support melodies and create direction." },
];

export const getLesson = (id) => lessons.find((lesson) => lesson.id === id);
export const getChapter = (id) => chapters.find((chapter) => chapter.id === id);
