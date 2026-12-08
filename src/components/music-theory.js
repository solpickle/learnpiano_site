const LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
const NATURAL_PITCH_CLASS = Object.freeze({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 });
const MAJOR_STEPS = [2, 2, 1, 2, 2, 2, 1];
const NATURAL_MINOR_STEPS = [2, 1, 2, 2, 1, 2, 2];
const ENHARMONIC_PAIRS = Object.freeze([["C♯", "D♭"], ["D♯", "E♭"], ["F♯", "G♭"], ["G♯", "A♭"], ["A♯", "B♭"]]);

export function pitchClass(noteName) {
  const match = /^([A-G])([#b♯♭]?)\d?$/.exec(noteName);
  if (!match) throw new RangeError(`Unsupported pitch spelling: ${noteName}.`);
  const accidental = match[2] === "#" || match[2] === "♯" ? 1 : match[2] === "b" || match[2] === "♭" ? -1 : 0;
  return (NATURAL_PITCH_CLASS[match[1]] + accidental + 12) % 12;
}

export function semitonesBetween(from, to) {
  const start = /^([A-G][#b♯♭]?)(\d)?$/.exec(from);
  const end = /^([A-G][#b♯♭]?)(\d)?$/.exec(to);
  if (!start || !end) throw new RangeError("Intervals require valid written note names.");
  const distance = pitchClass(end[1]) - pitchClass(start[1]);
  if (start[2] === undefined && end[2] === undefined) return (distance + 12) % 12;
  if (start[2] === undefined || end[2] === undefined) throw new RangeError("Include an octave for both notes or neither.");
  return (Number(end[2]) - Number(start[2])) * 12 + distance;
}

export function isEnharmonicPair(first, second) {
  return pitchClass(first) === pitchClass(second);
}

export function buildScale(tonic, mode = "major") {
  const rootMatch = /^([A-G])([#b♯♭]?)$/.exec(tonic);
  if (!rootMatch) throw new RangeError(`Unsupported scale tonic: ${tonic}.`);
  const intervals = mode === "major" ? MAJOR_STEPS : mode === "natural-minor" ? NATURAL_MINOR_STEPS : null;
  if (!intervals) throw new RangeError(`Unsupported scale mode: ${mode}.`);
  const tonicClass = pitchClass(tonic);
  const rootLetterIndex = LETTERS.indexOf(rootMatch[1]);
  let semitone = tonicClass;
  return Array.from({ length: 8 }, (_, degree) => {
    if (degree > 0) semitone = (semitone + intervals[degree - 1]) % 12;
    const letter = LETTERS[(rootLetterIndex + degree) % LETTERS.length];
    const natural = NATURAL_PITCH_CLASS[letter];
    const difference = (semitone - natural + 12) % 12;
    const accidental = difference === 0 ? "" : difference === 1 ? "♯" : difference === 11 ? "♭" : null;
    if (accidental === null) throw new RangeError(`The ${tonic} ${mode} spelling requires an unsupported double accidental.`);
    return { degree: degree + 1, letter, accidental, pitch: `${letter}${accidental}`, pitchClass: semitone };
  });
}

export function getIntervalQuality(number, semitones) {
  const qualities = {
    "1:0": "Perfect unison", "2:1": "Minor second", "2:2": "Major second",
    "3:3": "Minor third", "3:4": "Major third", "4:5": "Perfect fourth",
    "5:7": "Perfect fifth", "6:9": "Major sixth", "7:11": "Major seventh", "8:12": "Perfect octave",
  };
  return qualities[`${number}:${semitones}`] ?? `${number}th · ${semitones} semitones`;
}

export function transposeSongToScale(song, sourceTonic, targetTonic, mode = "major") {
  const sourceScale = buildScale(sourceTonic, mode);
  const targetScale = buildScale(targetTonic, mode);
  const sourceByPitch = new Map(sourceScale.slice(0, 7).map(({ pitchClass: value, degree }) => [value, degree]));
  return {
    ...song,
    id: `${song.id}-in-${targetTonic.toLowerCase()}`,
    title: `${song.title} in ${targetTonic} ${mode === "major" ? "major" : "natural minor"}`,
    measures: song.measures.map((measure) => ({
      ...measure,
      events: measure.events.map((event) => {
        const source = typeof event === "string" ? { note: event } : event;
        const degree = sourceByPitch.get(pitchClass(source.note));
        if (!degree || sourceScale[degree - 1].pitch !== source.note) throw new RangeError(`${source.note} is not spelled in ${sourceTonic} ${mode}.`);
        const targetNote = targetScale[degree - 1].pitch;
        return typeof event === "string" ? targetNote : { ...event, note: targetNote };
      }),
    })),
  };
}

export function getEnharmonicPairs() { return ENHARMONIC_PAIRS.map(([sharp, flat]) => ({ sharp, flat, physicalPitchClass: pitchClass(sharp) })); }
