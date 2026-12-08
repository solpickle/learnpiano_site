const plan = [
  ["keyboard", "Meet the Keyboard", "Navigate the keyboard confidently and begin using both hands.", [
    ["The repeating pattern of piano keys", "Recognise groups of two and three black keys as landmarks across the keyboard."],
    ["Note names, octaves and Middle C", "Find named notes and understand how the same note name repeats in different octaves."],
    ["Finger numbering, posture and relaxed hands", "Use standard finger numbers and find a comfortable, unforced playing position."],
    ["Your first five-finger pattern", "Explore a small five-note position with relaxed, deliberate movement."],
    ["Your first notes on the musical staff", "Connect a few familiar piano notes to their places on a simple staff."],
    ["Your first two-hand exercise", "Coordinate an easy musical pattern between both hands."],
  ]],
  ["notes", "The Language of Notes", "Understand how notes, scales and rhythm are organised.", [
    ["Semitones and whole tones", "Hear and locate the two basic distances used to describe nearby pitches."],
    ["Sharps, flats and enharmonic notes", "Read altered note names and recognise when two names refer to the same piano key."],
    ["Understanding musical intervals", "Describe the distance between notes and hear how intervals differ."],
    ["The formula of the major scale", "Understand the whole-tone and semitone pattern behind a major scale."],
    ["Playing scales with correct fingering", "Use a comfortable fingering pattern to play a scale across the keyboard."],
    ["The natural minor scale", "Hear and understand the characteristic interval pattern of the natural minor scale."],
    ["Beats, measures and note durations", "Relate written note values to steady beats and groups of beats."],
    ["Time signatures, rests and rhythmic patterns", "Read a time signature and organise sounds and silences into measures."],
  ]],
  ["chords", "Discover Chords", "Construct chords independently instead of memorising chord charts.", [
    ["Melody versus harmony", "Distinguish a line of notes from notes sounding together beneath it."],
    ["Building a major triad", "Construct a three-note major chord by combining intervals above a root."],
    ["Building a minor triad", "Compare a minor triad with a major triad and notice the changed interval."],
    ["Constructing chords from any root note", "Apply a chord-building pattern from different starting notes."],
    ["Diminished and augmented triads", "Hear and build two triad qualities with distinctive interval structures."],
    ["Chord inversions", "Rearrange the same chord notes to create different voicings."],
    ["Block chords and arpeggios", "Play chord notes together or spread them across time."],
    ["Introduction to seventh chords", "Extend a triad with a seventh and listen to the added color."],
  ]],
  ["two-hands", "Two Hands, One Music", "Play simple melodies with meaningful left-hand accompaniment.", [
    ["Both hands moving together", "Coordinate a simple shared rhythm between left and right hands."],
    ["Parallel and contrary motion", "Notice how two hands can move in the same or opposite directions."],
    ["Melody with a sustained bass note", "Support a short melody with a steady low note."],
    ["Melody with sustained chords", "Hold a simple chord while the other hand plays a melody."],
    ["Left-hand chord patterns", "Use a repeated chord pattern to support a musical phrase."],
    ["Broken-chord accompaniment", "Spread chord tones into a flowing accompaniment pattern."],
    ["Different rhythms in each hand", "Practise keeping two simple rhythmic parts distinct and steady."],
    ["Balancing melody and accompaniment", "Shape a melody so it can be heard clearly above its accompaniment."],
  ]],
  ["reading", "Reading Music", "Read simple Western sheet music.", [
    ["Reading the treble clef", "Connect treble-clef staff positions with note names and piano keys."],
    ["Reading the bass clef", "Connect bass-clef staff positions with note names and piano keys."],
    ["Understanding the grand staff", "See how treble and bass staves work together for piano music."],
    ["Ledger lines and octave recognition", "Read notes beyond the five staff lines and identify their register."],
    ["Key signatures and accidentals", "Recognise the symbols that affect note choices across a passage."],
    ["Ties, slurs and articulation symbols", "Distinguish note duration markings from phrasing and articulation cues."],
    ["Reading a simple two-hand score", "Follow an accessible passage written across the grand staff."],
  ]],
  ["harmony", "Understanding Harmony", "Understand how chords work together and how to harmonise melodies.", [
    ["Scale degrees and Roman numerals", "Name notes by their role in a scale and label chords by scale position."],
    ["The family of chords in a major key", "Build the basic triads that arise from a major scale."],
    ["Tonic, dominant and subdominant", "Hear three common harmonic roles and how they relate."],
    ["Tension, resolution and cadences", "Recognise musical moments of arrival and expectation."],
    ["Common chord progressions", "Explore familiar patterns of chord movement and their sound."],
    ["Voice leading and smooth chord changes", "Move between chords while keeping shared tones and small movements in mind."],
    ["The circle of fifths and transposition", "Use fifth relationships to explore keys and move a pattern to a new key."],
    ["Choosing chords for a melody", "Try simple harmonic choices that support a short melody."],
  ]],
  ["expression", "Play with Expression", "Begin expressing independent musical ideas.", [
    ["Dynamics and expressive touch", "Shape volume and touch to make a musical phrase more expressive."],
    ["Legato, staccato and phrasing", "Use connected and detached touch to shape musical lines."],
    ["Using the sustain pedal", "Explore how the sustain pedal connects notes and how to release it clearly."],
    ["Developing listening and ear training", "Pay closer attention to pitch, intervals, rhythm and musical shape."],
    ["Exploring improvisation", "Make small musical choices using notes and patterns you already know."],
    ["Creating your own arrangements", "Adapt a simple musical idea with your own accompaniment or texture."],
    ["Bringing everything together", "Combine listening, notation, technique and musical understanding in a personal piece."],
  ]],
];

const publishedLessonIds = new Set(["keyboard-01", "keyboard-02", "keyboard-03", "keyboard-04", "keyboard-05", "keyboard-06"]);

export const lessons = plan.flatMap(([chapterId, , , outline]) => outline.map(([title, objective], index) => {
  const id = `${chapterId}-${String(index + 1).padStart(2, "0")}`;
  const status = publishedLessonIds.has(id) ? "published" : "planned";
  return {
    id,
    chapterId,
    number: index + 1,
    title,
    objective,
    status,
    duration: id === "keyboard-01" ? "5–7 minutes" : ["keyboard-03", "keyboard-04", "keyboard-05"].includes(id) ? "8–12 minutes" : id === "keyboard-06" ? "10–15 minutes" : "5–15 minutes",
  };
}));

export const chapters = plan.map(([id, title, objective, outline], index) => {
  const lessonIds = outline.map((_, lessonIndex) => `${id}-${String(lessonIndex + 1).padStart(2, "0")}`);
  return {
    id,
    number: index + 1,
    title,
    objective,
    status: lessonIds.some((lessonId) => publishedLessonIds.has(lessonId)) ? "published" : "planned",
    lessonIds,
  };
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
