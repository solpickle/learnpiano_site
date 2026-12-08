import { hotCrossBuns, maryHadALittleLamb } from "../music.js";

const rightFingers = Object.freeze({ C: 1, D: 2, E: 3, F: 4, G: 5 });
const leftFingers = Object.freeze({ C: 5, D: 4, E: 3, F: 2, G: 1 });
const rightPattern = (notes) => notes.map((note) => ({ note: `${note}4`, finger: rightFingers[note] }));
const leftPattern = (notes) => notes.map((note) => ({ note: `${note}3`, finger: leftFingers[note] }));
const events = (notes, hand) => (hand === "right" ? rightPattern(notes) : leftPattern(notes)).map(({ note, finger }) => ({ note, finger, beats: 1 }));
const noteEvent = (note, octave, hand, beats = 1) => ({ note: `${note}${octave}`, finger: (hand === "right" ? rightFingers : leftFingers)[note], beats });
const measure = (rightHand, leftHand, number = 1, beatsPerMeasure) => ({ number, rightHand, leftHand, ...(beatsPerMeasure ? { beatsPerMeasure } : {}) });
const exercise = (description, variations) => ({ type: "independent-hands", beatsPerMeasure: 4, description, variations });
const pattern = (label, right, left) => ({ label, rightHand: rightPattern(right), leftHand: leftPattern(left) });

function songEvents(songMeasure, octave, hand) {
  return songMeasure.events.map(({ note, beats }) => noteEvent(note, octave, hand, beats));
}

function songVariation(song, label, leftPlans, options = {}) {
  return {
    label,
    optional: options.optional ?? false,
    previewMeasures: options.previewMeasures,
    phrases: song.phrases,
    measures: song.measures.map((songMeasure, index) => measure(
      songEvents(songMeasure, 4, "right"),
      leftPlans[index].map(({ note, beats }) => noteEvent(note, 3, "left", beats)),
      songMeasure.number,
    )),
  };
}

const marySameMelodyPlan = maryHadALittleLamb.measures.map(({ events: songMeasureEvents }) => songMeasureEvents.map(({ note, beats }) => ({ note, beats })));
const marySustainedBassPlan = ["C", "C", "G", "C", "C", "C", "G", "C"].map((note) => [{ note, beats: 4 }]);
const maryAlternatingBassPlan = [
  [{ note: "C", beats: 2 }, { note: "G", beats: 2 }],
  [{ note: "C", beats: 2 }, { note: "G", beats: 2 }],
  [{ note: "G", beats: 4 }],
  [{ note: "C", beats: 2 }, { note: "G", beats: 2 }],
  [{ note: "C", beats: 2 }, { note: "G", beats: 2 }],
  [{ note: "C", beats: 2 }, { note: "G", beats: 2 }],
  [{ note: "G", beats: 4 }],
  [{ note: "C", beats: 4 }],
];
const hotCrossBassPlan = [
  [{ note: "C", beats: 2 }, { note: "G", beats: 2 }],
  [{ note: "C", beats: 4 }],
  [{ note: "C", beats: 4 }],
  [{ note: "G", beats: 4 }],
  [{ note: "C", beats: 2 }, { note: "G", beats: 2 }],
  [{ note: "C", beats: 4 }],
];

export const keyboard06 = {
  id: "keyboard-06",
  chapterId: "keyboard",
  title: "Your first two-hand exercise",
  introduction: ["Each hand can have a different musical job. Start with a small pattern, then notice how one hand can keep a note sounding while the other moves."],
  duration: "10–15 minutes",
  objectives: [
    "Coordinate a short pattern in both hands and recognise their one-octave relationship.",
    "Distinguish new note onsets from held notes in an aligned beat grid.",
    "Try a simple melody with an original, uncomplicated bass accompaniment.",
  ],
  sections: [
    {
      id: "two-hand-roles", number: 1, title: "Why playing with two hands feels different",
      paragraphs: ["Each hand can share a melody, move in the same or opposite pitch direction, or take a different responsibility. One hand might play several notes while the other holds a single note; the notes do not always need to begin or end together.", "Coordination develops gradually. It is normal to practise each part alone before combining a short passage. There is no need to master hand independence in one lesson."],
      list: ["Both hands play notes together.", "One hand moves while the other holds.", "One hand plays a melody while the other gives it simple support."],
    },
    {
      id: "two-hand-positions", number: 2, title: "Establish comfortable starting positions",
      paragraphs: ["Place the right thumb on C4 and the left little finger on C3. Each hand spans five neighbouring white keys. Keep your wrists easy and your fingers near the keys; adjust your seat and hand position if reaching feels strained."],
      diagram: {
        variant: "finger-placement", octaves: 2, startOctave: 3, showNaturalLabels: true, showOctaveNumbers: true,
        highlightedWhiteIndices: [0, 1, 2, 3, 4, 7, 8, 9, 10, 11],
        keyHighlights: [0, 1, 2, 3, 4].map((index) => ({ index, tone: "green" })).concat([7, 8, 9, 10, 11].map((index) => ({ index, tone: "blue" }))),
        keyAnnotations: [0, 1, 2, 3, 4].map((index) => ({ index, finger: [5, 4, 3, 2, 1][index], hand: "left", note: ["C3", "D3", "E3", "F3", "G3"][index] })).concat([7, 8, 9, 10, 11].map((index, offset) => ({ index, finger: offset + 1, hand: "right", note: ["C4", "D4", "E4", "F4", "G4"][offset] }))),
        title: "Left- and right-hand five-finger positions one octave apart",
        description: "The pale-sage keys show left hand C3 through G3 with fingers 5 through 1. The powder-blue keys show right hand C4 through G4 with fingers 1 through 5. Both hands have text labels and numbered finger markers.",
        caption: "LH little finger on C3 · RH thumb on C4. The two positions share note names one octave apart.",
      },
      list: ["Right hand: C4–G4, fingers 1–5.", "Left hand: C3–G3, fingers 5–1."],
    },
    {
      id: "same-melody", number: 3, title: "Both hands playing the same melody",
      paragraphs: ["Start with three distinct note names. Both hands play C–D–E–D–C at the same time, one octave apart. This is a five-beat coordination pattern, with one note on each beat; it is not a conventional 4/4 measure. C4 and C3 are the same note name in different octaves; they are not identical absolute pitches.", "Practise right hand alone, then left hand alone. When each part feels clear, try them together at a comfortable pace. Repeat without trying to increase speed. The beat grid marks where each hand presses a new key."],
      component: "musical-exercise",
      exercise: exercise("Five beats · one beat per note. This short coordination pattern is not a 4/4 measure. The hands begin each note together, using the same melodic shape one octave apart.", [{
        label: "Same melody · one octave apart",
        measures: [measure(events(["C", "D", "E", "D", "C"], "right"), events(["C", "D", "E", "D", "C"], "left"), 1, 5)],
      }]),
    },
    {
      id: "parallel-contrary", number: 4, title: "Parallel and contrary motion",
      paragraphs: ["In parallel motion, both hands travel in the same pitch direction. Their finger-number directions can differ: in this ascending example the right hand uses 1–5 while the left uses 5–1.", "In contrary motion, one hand moves upward while the other moves downward. In the selected outward pattern both hands happen to use fingers 1–5. Other contrary-motion passages do not always use matching finger sequences."],
      component: "musical-exercise",
      exercise: { type: "patterns", description: "Each note receives one comfortable beat. Begin separately, then try a short phrase with both hands.", patterns: [
        pattern("Parallel · ascending", ["C", "D", "E", "F", "G"], ["C", "D", "E", "F", "G"]),
        pattern("Parallel · returning", ["G", "F", "E", "D", "C"], ["G", "F", "E", "D", "C"]),
        pattern("Contrary · outward", ["C", "D", "E", "F", "G"], ["G", "F", "E", "D", "C"]),
        pattern("Contrary · return · optional", ["G", "F", "E", "D", "C"], ["C", "D", "E", "F", "G"]),
      ] },
    },
    {
      id: "one-hand-holds", number: 5, title: "One hand moves while the other holds",
      paragraphs: ["Both hands press their first note together. Then the right hand plays new notes while the left continues holding C3. The left hand does not press C3 again on beats 2, 3 or 4; release it after beat 4. A dash marked Hold means the key continues sounding, not that the hand rests. No sustain pedal is needed.", "Then reverse the responsibilities: let the right hand hold C4 while the left plays a short line."],
      component: "musical-exercise",
      exercise: exercise("Each column is one beat. A dash and Hold mark the same sustained note continuing without another key press.", [
        { label: "Right hand moves · left hand holds", measures: [measure(events(["C", "D", "E", "D"], "right"), [noteEvent("C", 3, "left", 4)])] },
        { label: "Right hand holds · left hand moves", measures: [measure([noteEvent("C", 4, "right", 4)], events(["C", "D", "E", "D"], "left"))] },
      ]),
    },
    {
      id: "changing-bass", number: 6, title: "Changing the bass note",
      paragraphs: ["A low note beneath a melody can be called a bass note. One bass note by itself is not necessarily a complete chord; chord construction comes later in Chapter 3. A familiar keyboard such as the Casio CTK-2400 works well for these exercises. On a non-touch-sensitive keyboard, do not press harder to make one hand louder; for now focus on notes and coordination. Balancing the hands expressively can come later on a suitable instrument."],
      component: "musical-exercise",
      exercise: exercise("In A, change the bass on beat 3. In B, play C3 again on beat 3: it is a new onset, not a held note.", [
        { label: "A · Change the bass on beat 3", measures: [measure(events(["E", "D", "C", "D"], "right"), [noteEvent("C", 3, "left", 2), noteEvent("G", 3, "left", 2)])] },
        { label: "B · Repeat the bass note on beat 3", measures: [measure(events(["C", "D", "E", "G"], "right"), [noteEvent("C", 3, "left", 2), noteEvent("C", 3, "left", 2)])] },
      ]),
      list: ["Hold C3 for four beats: press once, then continue holding.", "Play C3 for two beats and press it again for beats 3–4: this is a repeated onset."],
    },
    {
      id: "different-rhythms", number: 7, title: "Different rhythmic responsibilities",
      paragraphs: ["Keep the right-hand melody E4–D4–C4–D4 unchanged while the left hand tries different patterns. Choose one at a time; there is no expectation to learn all of them in one sitting."],
      component: "musical-exercise",
      exercise: exercise("All examples fill one four-beat measure. Holds are continuations; repeated notes require a fresh press.", [
        { label: "A · Sustained bass", measures: [measure(events(["E", "D", "C", "D"], "right"), [noteEvent("C", 3, "left", 4)])] },
        { label: "B · Two bass notes", measures: [measure(events(["E", "D", "C", "D"], "right"), [noteEvent("C", 3, "left", 2), noteEvent("G", 3, "left", 2)])] },
        { label: "C · Repeated bass", measures: [measure(events(["E", "D", "C", "D"], "right"), events(["C", "C", "C", "C"], "left"))] },
        { label: "D · Alternating bass · optional", optional: true, measures: [measure(events(["E", "D", "C", "D"], "right"), events(["C", "G", "C", "G"], "left"))] },
        { label: "Optional · Right hand holds while left plays quarter notes", optional: true, measures: [measure([noteEvent("C", 4, "right", 2), noteEvent("E", 4, "right", 2)], events(["C", "D", "E", "F"], "left"))] },
      ]),
      list: ["The right-hand part stays the same in A–D; only the accompaniment changes.", "If the alternating pattern feels difficult, return to the sustained bass."],
    },
    {
      id: "mary-two-hands", number: 8, title: "Musical application: Mary Had a Little Lamb",
      paragraphs: ["These versions reuse the same eight-measure beginner melody from Lesson 5. We have not changed its notes or rhythm. The added bass parts are original simplified accompaniments, not a definitive harmonisation.", "Begin with measures 1 and 2. The full song is optional and can be learned across several practice sessions."],
      component: "musical-exercise",
      exercise: exercise("The shared melody is shown in aligned RH and LH rows. Beat columns show simultaneous onsets and continuations.", [
        songVariation(maryHadALittleLamb, "Version 1 · Same melody with both hands, one octave apart", marySameMelodyPlan, { previewMeasures: 2 }),
        songVariation(maryHadALittleLamb, "Version 2 · Melody with sustained bass", marySustainedBassPlan, { previewMeasures: 2 }),
        songVariation(maryHadALittleLamb, "Version 3 · Alternating bass · optional", maryAlternatingBassPlan, { optional: true, previewMeasures: 2 }),
      ]),
      list: ["Start with both hands in their five-finger positions.", "Play the first two measures slowly, one hand alone first if helpful.", "For sustained bass, begin each measure with the low note and hold it for four beats."],
    },
    {
      id: "hot-cross-two-hands", number: 9, title: "Musical application: Hot Cross Buns",
      paragraphs: ["This optional second assignment uses the same six-measure simplified melody from Lesson 4. The left-hand bass part is new and follows the measure lengths of the existing melody. Trying another piece helps you transfer the coordination idea instead of relying on one memorised song."],
      component: "musical-exercise",
      exercise: exercise("Optional original bass accompaniment. The shared RH melody and its rhythm remain unchanged.", [
        songVariation(hotCrossBuns, "Hot Cross Buns · optional two-hand version", hotCrossBassPlan, { optional: true, previewMeasures: 2 }),
      ]),
    },
    {
      id: "practice-method", number: 10, title: "How to practise two-hand music",
      paragraphs: ["Use a steady, comfortable pulse. You do not need a metronome or a particular speed. Slowing down temporarily is better than forcing your hands to maintain an uncomfortable pace. Pause for a short break if you notice tension."],
      list: [
        "Learn the right-hand melody alone.",
        "Learn the left-hand part alone.",
        "Notice the beats where both hands begin a new note together.",
        "Notice when one hand keeps holding while the other moves.",
        "Combine just one measure at a comfortable pace.",
        "Repeat a difficult transition, then connect two measures.",
        "Gradually add another measure when it feels manageable.",
      ],
    },
    {
      id: "practice-homework", number: 11, title: "Practice & Homework",
      paragraphs: ["Choose a subset for today. This optional 10–15-minute session is a suggestion; you can pause or stop at any time."],
      component: "practice-homework",
      plan: { duration: "10–15 minutes", objective: "Coordinate a short two-hand pattern and explore a simple melody with bass support.", groups: [
        { title: "Warm up", items: [{ text: "Review the C3–G3 and C4–G4 positions." }, { text: "Play ascending and descending five-finger patterns separately." }] },
        { title: "Coordination", items: [{ text: "Try the short same-melody exercise with both hands." }, { text: "Choose parallel or contrary motion." }] },
        { title: "Independence", items: [{ text: "Hold C3 while the right hand moves." }, { text: "Change the bass note on beat 3." }] },
        { title: "Musical application", items: [{ text: "Practise the first two measures of Mary Had a Little Lamb with sustained bass." }, { text: "Return to more measures in later sessions if you wish." }] },
        { title: "Optional challenge", items: [{ text: "Try alternating bass, reverse the hold exercise, or play Hot Cross Buns with accompaniment." }] },
        { title: "Reflect", items: [{ text: "Can one hand hold while the other moves? Which notes begin together? Can you distinguish a repeated note from a sustained one? Which transition needs more practice? Does your movement feel comfortable?" }] },
      ] },
    },
    {
      id: "chapter-one-review", number: 13, title: "Chapter 1: Meet the Keyboard", kind: "recap",
      paragraphs: ["Chapter 1 now has six published lessons. The content is available to revisit; this is not a mastery claim or a compulsory exam. Use these questions as a personal readiness check, and move to Chapter 2 whenever you feel ready."],
      list: ["Can I find Middle C and nearby natural notes?", "Can I set up both five-finger positions comfortably?", "Can I play a simple melody with either hand?", "Can I recognise C4–G4 on the treble staff?", "Can I distinguish one-, two- and four-beat notes?", "Can I combine a short melody with a sustained bass note?"],
      links: [
        { id: "keyboard-01", title: "1. The repeating pattern of piano keys" },
        { id: "keyboard-02", title: "2. Note names, octaves and Middle C" },
        { id: "keyboard-03", title: "3. Finger numbering, posture and relaxed hands" },
        { id: "keyboard-04", title: "4. Your first five-finger pattern" },
        { id: "keyboard-05", title: "5. Your first notes on the musical staff" },
        { id: "keyboard-06", title: "6. Your first two-hand exercise" },
      ],
      closing: "Next: Chapter 2 — The Language of Notes. We will explore semitones, whole tones, intervals, scales and rhythm more systematically. The first lesson is planned for later.",
    },
  ],
  selfCheckTitle: "12. Optional self-check",
  selfChecks: [
    { id: "keyboard-06-right-hand", prompt: "Which finger plays E4 in the right-hand position?", options: [{ id: "three", label: "3" }, { id: "one", label: "1" }, { id: "five", label: "5" }], correctOptionId: "three", explanation: "Correct. In C4–G4 the right hand uses fingers 1 through 5; E4 is finger 3.", tryAgain: "Count up from C4: finger 1 on C4, 2 on D4, then 3 on E4." },
    { id: "keyboard-06-left-hand", prompt: "Which finger plays C3 in the left-hand position?", options: [{ id: "five", label: "5" }, { id: "one", label: "1" }, { id: "three", label: "3" }], correctOptionId: "five", explanation: "Yes. The left little finger starts on C3 with finger 5.", tryAgain: "The left hand uses fingers 5, 4, 3, 2, 1 from C3 to G3." },
    { id: "keyboard-06-motion", prompt: "In the parallel example, which direction do both hands move?", options: [{ id: "same", label: "The same pitch direction" }, { id: "opposite", label: "Opposite pitch directions" }, { id: "still", label: "Only one hand moves" }], correctOptionId: "same", explanation: "Correct. Parallel motion means both hands move in the same pitch direction.", tryAgain: "Parallel motion is about pitch direction, not matching finger numbers." },
    { id: "keyboard-06-hold", prompt: "When the left hand shows a dash marked Hold, what should it do?", options: [{ id: "continue", label: "Keep holding the note without pressing again" }, { id: "repeat", label: "Press the same note again" }, { id: "rest", label: "Release and rest" }], correctOptionId: "continue", explanation: "Correct. Continue holding the existing note; the dash is not a rest or a new onset.", tryAgain: "A hold continues the current sound without another key press." },
    { id: "keyboard-06-repeat", prompt: "If C3 appears again as a note onset on beat 3, what should the left hand do?", options: [{ id: "press-again", label: "Release, then press C3 again" }, { id: "hold", label: "Keep holding the first C3" }, { id: "skip", label: "Skip that beat" }], correctOptionId: "press-again", explanation: "Yes. A repeated note has a fresh onset, even when it is the same pitch.", tryAgain: "Look for a note onset rather than a continuation dash: the repeated C3 needs a new press." },
    { id: "keyboard-06-bass", prompt: "What does a single bass note beneath a melody tell us?", options: [{ id: "support", label: "It is a supporting note, not necessarily a complete chord" }, { id: "triad", label: "It is always a complete three-note chord" }, { id: "melody", label: "It replaces the melody" }], correctOptionId: "support", explanation: "Correct. A single bass note can support a melody without being a complete chord.", tryAgain: "One bass pitch is one note; chord construction combines multiple pitches and is taught later." },
  ],
  previousLessonId: "keyboard-05",
  nextLessonId: "notes-01",
};
