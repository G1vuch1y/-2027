import {
  BEATS_PER_BAR,
  beatToSeconds,
  noteToFrequency,
  WALTZ_BPM,
  WINTER_WALTZ_SCORE,
  type ScoreBar,
} from './musicScore';

/**
 * Self-contained Web Audio API holiday music-box, soft harp & warm string pad
 * engine with algorithmic stereo hall reverb. Zero external MP3 dependencies.
 */
class HolidayMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryBus: GainNode | null = null;
  private reverbBus: ConvolverNode | null = null;
  private reverbGain: GainNode | null = null;
  private schedulerTimer: number | null = null;
  private nextBarIndex = 0;
  private nextBarTime = 0;
  private playing = false;
  private targetVolume = 0.42;

  private ensureGraph(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;

      this.ctx = new Ctx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.dryBus = this.ctx.createGain();
      this.dryBus.gain.setValueAtTime(0.75, this.ctx.currentTime);
      this.dryBus.connect(this.masterGain);

      this.reverbBus = this.ctx.createConvolver();
      this.reverbBus.buffer = this.createHallImpulse(this.ctx, 2.8, 2.4);

      this.reverbGain = this.ctx.createGain();
      this.reverbGain.gain.setValueAtTime(0.45, this.ctx.currentTime);
      this.reverbBus.connect(this.reverbGain);
      this.reverbGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createHallImpulse(
    ctx: AudioContext,
    durationSec: number,
    decay: number,
  ): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * durationSec);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < length; i++) {
        const envelope = Math.pow(1 - i / length, decay);
        const white = (Math.random() * 2 - 1) * envelope;
        last = last * 0.74 + white * 0.26;
        data[i] = last * 0.85;
      }
    }
    return impulse;
  }

  private schedulePadChord(notes: string[], startTime: number, barDuration: number) {
    if (!this.ctx || !this.dryBus || !this.reverbBus) return;
    const ctx = this.ctx;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, startTime);
    filter.Q.setValueAtTime(0.5, startTime);

    const chordGain = ctx.createGain();
    const peak = 0.042 / Math.max(notes.length * 0.65, 1);
    chordGain.gain.setValueAtTime(0.0001, startTime);
    chordGain.gain.linearRampToValueAtTime(peak, startTime + Math.min(1.05, barDuration * 0.42));
    chordGain.gain.setValueAtTime(peak * 0.9, startTime + barDuration - 0.35);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, startTime + barDuration + 1.2);

    filter.connect(chordGain);
    chordGain.connect(this.dryBus);
    chordGain.connect(this.reverbBus);

    for (const note of notes) {
      const freq = noteToFrequency(note);
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      osc.detune.setValueAtTime((Math.random() - 0.5) * 6, startTime);
      osc.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + barDuration + 1.3);
    }
  }

  private scheduleHarpNote(note: string, startTime: number, velocity = 0.5) {
    if (!this.ctx || !this.dryBus || !this.reverbBus) return;
    const ctx = this.ctx;
    const freq = noteToFrequency(note);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const softUpper = ctx.createOscillator();
    softUpper.type = 'triangle';
    softUpper.frequency.setValueAtTime(freq * 2, startTime);

    const upperGain = ctx.createGain();
    upperGain.gain.setValueAtTime(0.12, startTime);

    const gain = ctx.createGain();
    const peak = 0.036 * velocity;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.55);

    osc.connect(gain);
    softUpper.connect(upperGain);
    upperGain.connect(gain);
    gain.connect(this.dryBus);
    gain.connect(this.reverbBus);

    osc.start(startTime);
    softUpper.start(startTime);
    osc.stop(startTime + 1.65);
    softUpper.stop(startTime + 1.65);
  }

  private scheduleCelestaNote(
    note: string,
    startTime: number,
    durationSec: number,
    velocity = 0.75,
  ) {
    if (!this.ctx || !this.dryBus || !this.reverbBus) return;
    const ctx = this.ctx;
    const freq = noteToFrequency(note);

    // Pure crystalline fundamental
    const fundamental = ctx.createOscillator();
    fundamental.type = 'sine';
    fundamental.frequency.setValueAtTime(freq, startTime);

    // Subtle music-box octave sparkle
    const overtone = ctx.createOscillator();
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.11, startTime);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, startTime + Math.min(0.45, durationSec * 0.65));

    const gain = ctx.createGain();
    const peak = 0.056 * velocity;
    const ring = Math.max(1.4, durationSec + 1.0);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.036);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + ring);

    fundamental.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.dryBus);
    gain.connect(this.reverbBus);

    fundamental.start(startTime);
    overtone.start(startTime);
    fundamental.stop(startTime + ring + 0.1);
    overtone.stop(startTime + ring + 0.1);
  }

  private scheduleBar(bar: ScoreBar, startTime: number) {
    const barDuration = beatToSeconds(BEATS_PER_BAR, WALTZ_BPM);
    this.schedulePadChord(bar.pad, startTime, barDuration);

    const eighthDur = beatToSeconds(0.5, WALTZ_BPM);
    bar.harp.forEach((note, idx) => {
      this.scheduleHarpNote(note, startTime + idx * eighthDur, idx === 0 ? 0.65 : 0.42);
    });

    for (const m of bar.melody) {
      const onset = startTime + beatToSeconds(m.beat, WALTZ_BPM);
      const dur = beatToSeconds(m.beats, WALTZ_BPM);
      this.scheduleCelestaNote(m.note, onset, dur, m.velocity);
    }
  }

  private pumpScheduler() {
    if (!this.playing || !this.ctx) return;
    const barDuration = beatToSeconds(BEATS_PER_BAR, WALTZ_BPM);
    const lookAhead = 2.6;

    while (this.nextBarTime < this.ctx.currentTime + lookAhead) {
      const bar = WINTER_WALTZ_SCORE[this.nextBarIndex % WINTER_WALTZ_SCORE.length];
      this.scheduleBar(bar, this.nextBarTime);
      this.nextBarTime += barDuration;
      this.nextBarIndex = (this.nextBarIndex + 1) % WINTER_WALTZ_SCORE.length;
    }
  }

  public start() {
    const ctx = this.ensureGraph();
    if (!ctx || !this.masterGain) return;

    if (this.playing) {
      this.fadeTo(this.targetVolume, 0.8);
      return;
    }

    this.playing = true;
    this.nextBarIndex = 0;
    this.nextBarTime = ctx.currentTime + 0.12;
    this.fadeTo(this.targetVolume, 1.4);

    this.pumpScheduler();
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
    }
    this.schedulerTimer = window.setInterval(() => this.pumpScheduler(), 650);
  }

  public stop() {
    if (!this.playing) return;
    this.playing = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.fadeTo(0.0001, 0.6);
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  private fadeTo(value: number, seconds: number) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const gain = this.masterGain.gain;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(Math.max(gain.value, 0.0001), now);
    gain.exponentialRampToValueAtTime(Math.max(value, 0.0001), now + seconds);
  }
}

export const backgroundMusic = new HolidayMusicEngine();
