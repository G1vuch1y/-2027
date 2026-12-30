// Pure musical score and pitch helpers for the ambient winter lullaby.

export interface MelodyNote {
  /** Beat offset inside a 3/4 bar (0, 1, 2, or fractional like 1.5) */
  beat: number;
  /** Scientific pitch notation, e.g. "A5", "F4", "Bb4" */
  note: string;
  /** Duration in beats */
  beats: number;
  /** Relative velocity 0..1 */
  velocity: number;
}

export interface ScoreBar {
  /** Sustained warm pad chord notes */
  pad: string[];
  /** Delicate harp arpeggio notes played sequentially across the bar */
  harp: string[];
  /** Sparkling celesta melody notes */
  melody: MelodyNote[];
}

export const WALTZ_BPM = 78;
export const BEATS_PER_BAR = 3;

const SEMITONE_OFFSETS: Record<string, number> = {
  C: 0,
  'C#': 1,
  Db: 1,
  D: 2,
  'D#': 3,
  Eb: 3,
  E: 4,
  F: 5,
  'F#': 6,
  Gb: 6,
  G: 7,
  'G#': 8,
  Ab: 8,
  A: 9,
  'A#': 10,
  Bb: 10,
  B: 11,
};

export function noteToFrequency(note: string): number {
  const match = /^([A-G][#b]?)(-?\d)$/.exec(note.trim());
  if (!match) {
    throw new Error(`Invalid note name: ${note}`);
  }
  const [, pitch, octaveStr] = match;
  const semitone = SEMITONE_OFFSETS[pitch];
  if (semitone === undefined) {
    throw new Error(`Unknown pitch class: ${pitch}`);
  }
  const octave = Number(octaveStr);
  const midi = (octave + 1) * 12 + semitone;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function beatToSeconds(beats: number, bpm = WALTZ_BPM): number {
  return (beats * 60) / bpm;
}

export function getLoopDurationSeconds(
  bars: ScoreBar[] = WINTER_WALTZ_SCORE,
  bpm = WALTZ_BPM,
): number {
  return beatToSeconds(bars.length * BEATS_PER_BAR, bpm);
}

/**
 * Original 16-bar nostalgic winter waltz in F major (~37s seamless loop).
 * Gentle celesta lead floats over warm string pads and plucked harp triplets.
 */
export const WINTER_WALTZ_SCORE: ScoreBar[] = [
  // Phrase A — quiet snowfall
  {
    pad: ['F3', 'A3', 'C4', 'E4'],
    harp: ['F3', 'C4', 'A4', 'C4', 'E4', 'A4'],
    melody: [
      { beat: 0, note: 'A5', beats: 2, velocity: 0.78 },
      { beat: 2, note: 'G5', beats: 1, velocity: 0.65 },
    ],
  },
  {
    pad: ['D3', 'A3', 'C4', 'F4'],
    harp: ['D3', 'A3', 'F4', 'A3', 'C4', 'F4'],
    melody: [
      { beat: 0, note: 'F5', beats: 1.5, velocity: 0.76 },
      { beat: 1.5, note: 'E5', beats: 0.5, velocity: 0.58 },
      { beat: 2, note: 'D5', beats: 1, velocity: 0.68 },
    ],
  },
  {
    pad: ['Bb2', 'F3', 'A3', 'D4'],
    harp: ['Bb2', 'F3', 'D4', 'F3', 'A3', 'D4'],
    melody: [
      { beat: 0, note: 'D5', beats: 1, velocity: 0.72 },
      { beat: 1, note: 'F5', beats: 1, velocity: 0.76 },
      { beat: 2, note: 'A5', beats: 1, velocity: 0.82 },
    ],
  },
  {
    pad: ['C3', 'G3', 'Bb3', 'F4'],
    harp: ['C3', 'G3', 'D4', 'G3', 'Bb3', 'E4'],
    melody: [
      { beat: 0, note: 'G5', beats: 2.5, velocity: 0.75 },
    ],
  },
  {
    pad: ['A2', 'E3', 'G3', 'C4'],
    harp: ['A2', 'E3', 'C4', 'E3', 'G3', 'C4'],
    melody: [
      { beat: 0, note: 'C6', beats: 1.5, velocity: 0.8 },
      { beat: 1.5, note: 'Bb5', beats: 0.5, velocity: 0.62 },
      { beat: 2, note: 'A5', beats: 1, velocity: 0.72 },
    ],
  },
  {
    pad: ['D3', 'A3', 'C4', 'F4'],
    harp: ['D3', 'A3', 'F4', 'C4', 'F4', 'A4'],
    melody: [
      { beat: 0, note: 'F5', beats: 1, velocity: 0.7 },
      { beat: 1, note: 'G5', beats: 1, velocity: 0.74 },
      { beat: 2, note: 'A5', beats: 1, velocity: 0.78 },
    ],
  },
  {
    pad: ['G2', 'D3', 'F3', 'Bb3'],
    harp: ['G2', 'D3', 'Bb3', 'D3', 'F3', 'Bb3'],
    melody: [
      { beat: 0, note: 'D5', beats: 1.5, velocity: 0.72 },
      { beat: 1.5, note: 'F5', beats: 1.5, velocity: 0.7 },
    ],
  },
  {
    pad: ['C3', 'G3', 'Bb3', 'E4'],
    harp: ['C3', 'G3', 'E4', 'Bb3', 'E4', 'G4'],
    melody: [
      { beat: 0, note: 'E5', beats: 2.5, velocity: 0.68 },
    ],
  },

  // Phrase B — warm candlelight lift
  {
    pad: ['Bb2', 'F3', 'A3', 'D4'],
    harp: ['Bb2', 'F3', 'D4', 'A3', 'D4', 'F4'],
    melody: [
      { beat: 0, note: 'D6', beats: 1.5, velocity: 0.78 },
      { beat: 1.5, note: 'C6', beats: 0.5, velocity: 0.64 },
      { beat: 2, note: 'A5', beats: 1, velocity: 0.74 },
    ],
  },
  {
    pad: ['C3', 'G3', 'Bb3', 'E4'],
    harp: ['C3', 'G3', 'E4', 'Bb3', 'C4', 'G4'],
    melody: [
      { beat: 0, note: 'G5', beats: 1.5, velocity: 0.76 },
      { beat: 1.5, note: 'A5', beats: 1.5, velocity: 0.72 },
    ],
  },
  {
    pad: ['A2', 'E3', 'G3', 'C4'],
    harp: ['A2', 'E3', 'C4', 'G3', 'C4', 'E4'],
    melody: [
      { beat: 0, note: 'C6', beats: 2, velocity: 0.78 },
      { beat: 2, note: 'G5', beats: 1, velocity: 0.64 },
    ],
  },
  {
    pad: ['D3', 'A3', 'C4', 'F4'],
    harp: ['D3', 'A3', 'F4', 'A3', 'D4', 'F4'],
    melody: [
      { beat: 0, note: 'A5', beats: 1.5, velocity: 0.76 },
      { beat: 1.5, note: 'G5', beats: 0.5, velocity: 0.6 },
      { beat: 2, note: 'F5', beats: 1, velocity: 0.7 },
    ],
  },
  {
    pad: ['G2', 'D3', 'F3', 'Bb3'],
    harp: ['G2', 'D3', 'Bb3', 'F3', 'Bb3', 'D4'],
    melody: [
      { beat: 0, note: 'Bb5', beats: 1, velocity: 0.74 },
      { beat: 1, note: 'A5', beats: 1, velocity: 0.7 },
      { beat: 2, note: 'G5', beats: 1, velocity: 0.66 },
    ],
  },
  {
    pad: ['C3', 'G3', 'Bb3', 'D4'],
    harp: ['C3', 'G3', 'D4', 'Bb3', 'D4', 'G4'],
    melody: [
      { beat: 0, note: 'A5', beats: 1.5, velocity: 0.72 },
      { beat: 1.5, note: 'G5', beats: 1.5, velocity: 0.66 },
    ],
  },
  {
    pad: ['F3', 'A3', 'C4', 'E4'],
    harp: ['F3', 'C4', 'A4', 'C4', 'F4', 'A4'],
    melody: [
      { beat: 0, note: 'F5', beats: 2, velocity: 0.74 },
      { beat: 2, note: 'C5', beats: 1, velocity: 0.58 },
    ],
  },
  {
    pad: ['F3', 'A3', 'C4', 'E4'],
    harp: ['F3', 'A3', 'C4', 'F4', 'A4', 'C5'],
    melody: [
      { beat: 0, note: 'F5', beats: 2.5, velocity: 0.68 },
    ],
  },
];
