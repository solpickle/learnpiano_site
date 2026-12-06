export const keyboard03 = {
  id: "keyboard-03",
  chapterId: "keyboard",
  title: "Finger numbering, posture and relaxed hands",
  introduction: ["The first lessons helped you find the keys and recognise their names. Now we’ll explore how your hands can reach them comfortably."],
  duration: "8–12 minutes",
  objectives: [
    "Use the standard finger numbers on both hands and distinguish them from note names.",
    "Find a comfortable posture and relaxed hand position at the keyboard.",
    "Practise simple one-hand, two-hand and familiar-melody patterns.",
  ],
  sections: [
    {
      id: "five-fingers", number: 1, title: "Meet your five fingers",
      paragraphs: ["Piano fingering uses numbers for the fingers: 1 is the thumb, 2 the index finger, 3 the middle finger, 4 the ring finger and 5 the little finger. Both hands use the same numbering, even though the thumbs sit on opposite sides when your hands face the keyboard."],
      component: "finger-numbering",
    },
    {
      id: "fingers-not-notes", number: 2, title: "Finger numbers are not note names",
      paragraphs: ["Finger numbers describe which finger to use; note names tell you which pitch to play. Finger 1 does not always play C, and finger 2 does not always play D. A note such as C4 can be played by different fingers as the hand moves through different musical phrases.", "These two examples show flexible starting positions for the right hand. They are illustrations, not a rule that every fingering suits every passage."],
      diagrams: [
        { variant: "notes", octaves: 1, startOctave: 4, highlightedWhiteIndices: [0, 1, 2], highlightTone: "blue", showOctaveNumbers: true, showArrows: false, keyAnnotations: [{ keyType: "white", index: 0, finger: 1, hand: "right", note: "C4" }, { keyType: "white", index: 1, finger: 2, hand: "right", note: "D4" }, { keyType: "white", index: 2, finger: 3, hand: "right", note: "E4" }], title: "Right hand example A: C4, D4 and E4 with fingers 1, 2 and 3", description: "The white keys C4, D4 and E4 are highlighted in powder blue. Right hand finger numbers 1, 2 and 3 appear on those respective keys.", caption: "Example A · RH: C4–D4–E4 · fingers 1–2–3." },
        { variant: "notes", octaves: 1, startOctave: 4, highlightedWhiteIndices: [0, 1, 2], highlightTone: "blue", showOctaveNumbers: true, showArrows: false, keyAnnotations: [{ keyType: "white", index: 0, finger: 2, hand: "right", note: "C4" }, { keyType: "white", index: 1, finger: 3, hand: "right", note: "D4" }, { keyType: "white", index: 2, finger: 4, hand: "right", note: "E4" }], title: "Right hand example B: C4, D4 and E4 with fingers 2, 3 and 4", description: "The white keys C4, D4 and E4 are highlighted in powder blue. Right hand finger numbers 2, 3 and 4 appear on those respective keys.", caption: "Example B · RH: C4–D4–E4 · fingers 2–3–4. Try either position comfortably." },
      ],
    },
    {
      id: "sitting-comfortably", number: 3, title: "Sit comfortably at the keyboard",
      paragraphs: ["Choose a stable chair or bench and sit near the central playing area. Set your distance so your arms can move freely. Let your shoulders relax and your elbows rest naturally near your sides. Adjust the seat or stand so your forearms are roughly level with the keys while you play.", "Sit upright in a comfortable way rather than forcing your back rigidly straight. Let both feet rest on the floor or on a stable support. Your body and equipment may call for small adjustments; there is no single angle or distance that suits everyone."],
      component: "posture",
      closing: "For a portable keyboard, a stable stand and suitable chair matter more than owning a dedicated piano bench.",
    },
    {
      id: "relaxed-hands", number: 4, title: "Relaxed hands and wrists",
      paragraphs: ["Let your fingers keep a natural, gently curved shape. Keep the wrist comfortably in line with the forearm without locking it or bending it excessively. Small, easy movements are fine. The thumb commonly meets a key with its side, unlike the other fingers, which often use the fingertip area.", "Try this image: let an arm hang comfortably by your side and notice the shape your hand naturally takes. Bring that relaxed shape toward the keyboard. Your hand will change shape as the music changes; it does not need to hold one exaggerated arch."],
    },
    {
      id: "rest-if-uncomfortable", kind: "safety", title: "Give your hands a break",
      paragraphs: ["Stop and rest if an exercise causes pain, numbness or persistent discomfort. Pain is not a sign of productive practice. Return only when your hands feel comfortable."],
    },
    {
      id: "two-black-keys", number: 5, title: "A first exercise: two black keys",
      paragraphs: ["Find a pair of black keys. Starting from the left key, try the two fingers shown for each hand; then reverse the order. Play each key separately and release any unnecessary tension between movements. Practise one hand at a time.", "If useful, the two keys are called C-sharp and D-sharp. You do not need to learn sharp names for this exercise; the black-key pair is the landmark."],
      diagrams: [
        { variant: "finger-placement", octaves: 1, keyAnnotations: [{ keyType: "black", index: 0, finger: 2, hand: "right" }, { keyType: "black", index: 1, finger: 3, hand: "right" }], title: "Right hand on a pair of black keys, fingers 2 then 3", description: "A one-octave keyboard. On the pair of black keys, the left key carries a right hand finger 2 marker and the right key carries finger 3.", caption: "Right hand · left to right: 2, 3. Then try 3, 2." },
        { variant: "finger-placement", octaves: 1, keyAnnotations: [{ keyType: "black", index: 0, finger: 3, hand: "left" }, { keyType: "black", index: 1, finger: 2, hand: "left" }], title: "Left hand on a pair of black keys, fingers 3 then 2", description: "A one-octave keyboard. On the pair of black keys, the left key carries a left hand finger 3 marker and the right key carries finger 2.", caption: "Left hand · left to right: 3, 2. Then try 2, 3." },
      ],
    },
    {
      id: "three-black-keys", number: 6, title: "A first exercise: three black keys",
      paragraphs: ["Find a group of three black keys and play each one separately. The right hand moves left to right with fingers 2, 3 and 4. The left hand uses 4, 3 and 2. Try the reverse direction too.", "Keep the movement comfortable, especially as fingers 3 (the middle finger) and 4 (the ring finger) move. Let them move easily without forcing them to act independently. Practise each hand on its own before trying both."],
      diagrams: [
        { variant: "finger-placement", octaves: 1, keyAnnotations: [{ keyType: "black", index: 2, finger: 2, hand: "right" }, { keyType: "black", index: 3, finger: 3, hand: "right" }, { keyType: "black", index: 4, finger: 4, hand: "right" }], title: "Right hand on three black keys, fingers 2, 3 and 4", description: "A one-octave keyboard. On the group of three black keys, fingers 2, 3 and 4 are shown from left to right for the right hand.", caption: "Right hand · left to right: 2, 3, 4. Then try 4, 3, 2." },
        { variant: "finger-placement", octaves: 1, keyAnnotations: [{ keyType: "black", index: 2, finger: 4, hand: "left" }, { keyType: "black", index: 3, finger: 3, hand: "left" }, { keyType: "black", index: 4, finger: 2, hand: "left" }], title: "Left hand on three black keys, fingers 4, 3 and 2", description: "A one-octave keyboard. On the group of three black keys, fingers 4, 3 and 2 are shown from left to right for the left hand.", caption: "Left hand · left to right: 4, 3, 2. Then try 2, 3, 4." },
      ],
    },
    {
      id: "white-key-positions", number: 7, title: "Temporary five-finger positions",
      paragraphs: ["Try these comfortable starting positions. They connect five nearby notes to one simple finger pattern for each hand; they are not permanent note-to-finger assignments. Pianists move their hands as the music requires. This is preparation only: we are not learning scale fingering or thumb-under technique here."],
      diagrams: [
        { variant: "notes", octaves: 1, startOctave: 4, highlightedWhiteIndices: [0, 1, 2, 3, 4], highlightTone: "blue", showOctaveNumbers: true, showArrows: false, keyAnnotations: [1, 2, 3, 4, 5].map((finger, index) => ({ keyType: "white", index, finger, hand: "right" })), title: "Right hand five-finger position: C4 through G4", description: "C4, D4, E4, F4 and G4 are highlighted in powder blue. Right hand fingers 1, 2, 3, 4 and 5 are shown on those keys in order.", caption: "Right hand · C4–D4–E4–F4–G4 · fingers 1–2–3–4–5." },
        { variant: "notes", octaves: 1, startOctave: 3, highlightedWhiteIndices: [0, 1, 2, 3, 4], highlightTone: "green", showOctaveNumbers: true, showArrows: false, keyAnnotations: [5, 4, 3, 2, 1].map((finger, index) => ({ keyType: "white", index, finger, hand: "left" })), title: "Left hand five-finger position: C3 through G3", description: "C3, D3, E3, F3 and G3 are highlighted in pale sage. Left hand fingers 5, 4, 3, 2 and 1 are shown on those keys in order.", caption: "Left hand · C3–D3–E3–F3–G3 · fingers 5–4–3–2–1." },
      ],
    },
    {
      id: "two-hand-movements", number: 8, title: "Try three notes with both hands",
      paragraphs: ["Set each hand in its temporary five-finger position. Play each vertical pair together, one comfortable beat per note. There is no fixed tempo and no metronome requirement. If coordinating both hands feels difficult, return to the hands separately; this is only an introduction."],
      component: "musical-exercise",
      exercise: { type: "two-hand", description: "In each beat column, play the right-hand note and left-hand note together. The same note names sound in different octaves and use different fingers.", variations: [
        { label: "A · Move up together", beats: [{ rh: { note: "C4", finger: 1 }, lh: { note: "C3", finger: 5 } }, { rh: { note: "D4", finger: 2 }, lh: { note: "D3", finger: 4 } }, { rh: { note: "E4", finger: 3 }, lh: { note: "E3", finger: 3 } }] },
        { label: "B · Move down together", beats: [{ rh: { note: "E4", finger: 3 }, lh: { note: "E3", finger: 3 } }, { rh: { note: "D4", finger: 2 }, lh: { note: "D3", finger: 4 } }, { rh: { note: "C4", finger: 1 }, lh: { note: "C3", finger: 5 } }] },
      ] },
    },
    {
      id: "mary-melody", number: 9, title: "A familiar phrase: Mary Had a Little Lamb",
      paragraphs: ["This traditional melody gives your fingers a short phrase to play. Start with the right hand in the C4–G4 position. Practise one measure at a time, then join them. When a note appears again on the next beat, press it again; the final E is held through beat 4 without another press.", "After a few comfortable attempts, try the phrase without looking at the finger numbers. If you like, play the same phrase one octave lower with the left hand. This is an optional variation, not a two-hand arrangement."],
      component: "musical-exercise",
      exercise: { type: "melody", description: "Each measure has four beats. A dash in beat 4 of measure 2 means continue holding E; it is neither a rest nor a new key press.", versions: [
        { label: "Right hand · original position", measures: [
          { number: 1, beats: [{ note: "E4", finger: "3", duration: "1 beat", action: "new" }, { note: "D4", finger: "2", duration: "1 beat", action: "new" }, { note: "C4", finger: "1", duration: "1 beat", action: "new" }, { note: "D4", finger: "2", duration: "1 beat", action: "new" }] },
          { number: 2, beats: [{ note: "E4", finger: "3", duration: "1 beat", action: "new" }, { note: "E4", finger: "3", duration: "1 beat", action: "repeat" }, { note: "E4", finger: "3", duration: "2 beats · hold", action: "hold" }, { note: "—", finger: "—", duration: "continue", action: "sustain" }] },
        ] },
        { label: "Optional left-hand variation · one octave lower", measures: [
          { number: 1, beats: [{ note: "E3", finger: "3", duration: "1 beat", action: "new" }, { note: "D3", finger: "4", duration: "1 beat", action: "new" }, { note: "C3", finger: "5", duration: "1 beat", action: "new" }, { note: "D3", finger: "4", duration: "1 beat", action: "new" }] },
          { number: 2, beats: [{ note: "E3", finger: "3", duration: "1 beat", action: "new" }, { note: "E3", finger: "3", duration: "1 beat", action: "repeat" }, { note: "E3", finger: "3", duration: "2 beats · hold", action: "hold" }, { note: "—", finger: "—", duration: "continue", action: "sustain" }] },
        ] },
      ] },
    },
    {
      id: "practice-homework", number: 10, title: "A flexible practice plan",
      paragraphs: ["Use this plan if it suits your day. The times are suggestions, not targets; shorten, pause or stop whenever you need."],
      component: "practice-homework",
      plan: { duration: "10–15 minutes", objective: "Explore relaxed, deliberate finger movement and one short melody.", groups: [
        { title: "Warm up", items: [{ duration: "1–2 min", text: "Adjust your chair and keyboard height, relax your shoulders and review the finger numbers." }] },
        { title: "Technique", items: [{ duration: "2 min", text: "Try the two-black-key exercise with each hand." }, { duration: "2 min", text: "Try the three-black-key exercise with each hand." }, { duration: "2 min", text: "Explore the five-finger white-key positions with a few separate notes." }] },
        { title: "Play a phrase", items: [{ duration: "3–5 min", text: "Practise Mary Had a Little Lamb with the right hand; optionally try it with the left hand." }] },
        { title: "Optional challenge", items: [{ text: "Play the three-note two-hand exercise. Return to separate-hand practice whenever you want." }] },
        { title: "Reflect", items: [{ text: "Can you identify your fingers without hesitation? Which hand feels more comfortable? Can you play a short phrase without extra tension? Which exercise would you revisit?" }] },
      ] },
    },
    {
      id: "remember", number: 12, title: "Remember this", kind: "recap",
      paragraphs: ["Both hands number from thumb 1 to little finger 5. Finger numbers and note names describe different things. Comfortable posture and relaxed movement matter more than speed. Practise each hand alone before combining them, and use familiar melodies as a reason to play."],
      closing: "Next: Your first five-finger pattern, with more complete musical exercises and familiar melodies.",
    },
  ],
  selfCheckTitle: "11. Quick self-check (optional)",
  selfChecks: [
    { id: "thumb-number", prompt: "Which finger is number 1?", options: [{ id: "thumb", label: "Thumb" }, { id: "index", label: "Index finger" }, { id: "little", label: "Little finger" }], correctOptionId: "thumb", explanation: "Correct. The thumb is finger 1 on either hand.", tryAgain: "Both hands start at the thumb: it is finger 1." },
    { id: "left-index-number", prompt: "What number is the left-hand index finger?", options: [{ id: "two", label: "2" }, { id: "four", label: "4" }, { id: "five", label: "5" }], correctOptionId: "two", explanation: "Yes. The index finger is number 2 on both hands.", tryAgain: "The same numbering applies to both hands: index finger 2." },
    { id: "finger-vs-note", prompt: "What does a finger number tell you?", options: [{ id: "movement", label: "Which finger to use" }, { id: "pitch", label: "The note name" }, { id: "duration", label: "How long to hold the note" }], correctOptionId: "movement", explanation: "Right. Finger numbers are movement instructions; they do not name pitches.", tryAgain: "A note name tells you the pitch. A finger number tells you which finger to use." },
    { id: "relaxed-posture", prompt: "Which is a comfortable practice choice?", options: [{ id: "relax", label: "Relax shoulders and keep the wrist comfortably aligned" }, { id: "lock", label: "Lock the wrist in one fixed position" }, { id: "force", label: "Force a large hand arch" }], correctOptionId: "relax", explanation: "Correct. Aim for easy, natural movement rather than rigid or forced positions.", tryAgain: "Let the shoulders and wrist stay comfortable; do not force a fixed shape." },
    { id: "black-key-fingers", prompt: "For the two-black-key exercise, which RH fingers move left to right?", options: [{ id: "two-three", label: "2 then 3" }, { id: "three-two", label: "3 then 2" }, { id: "one-five", label: "1 then 5" }], correctOptionId: "two-three", explanation: "Yes. The right hand uses 2 then 3; the left hand reverses that order, 3 then 2.", tryAgain: "The right hand uses fingers 2 and 3 from left to right; the left hand uses 3 and 2." },
  ],
  previousLessonId: "keyboard-02",
  nextLessonId: "keyboard-04",
};
