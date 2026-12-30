// Warm felt-piano & velvet harp UI sound engine tuned to F major
// so every touch blends softly with the background winter waltz.

let audioCtx: AudioContext | null = null;
let masterBus: GainNode | null = null;
let reverbNode: ConvolverNode | null = null;
let reverbSend: GainNode | null = null;

function createVelvetImpulse(ctx: AudioContext, durationSec = 2.0, decay = 2.8): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      // One-pole low-pass on the noise makes the reverb tail warm and wooden
      const white = (Math.random() * 2 - 1) * env;
      last = last * 0.72 + white * 0.28;
      data[i] = last * 0.85;
    }
  }
  return buffer;
}

function getBus(): { ctx: AudioContext; dry: AudioNode; wet: AudioNode } | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
    masterBus = audioCtx.createGain();
    masterBus.gain.setValueAtTime(0.85, audioCtx.currentTime);
    masterBus.connect(audioCtx.destination);

    reverbNode = audioCtx.createConvolver();
    reverbNode.buffer = createVelvetImpulse(audioCtx, 2.0, 2.8);

    reverbSend = audioCtx.createGain();
    reverbSend.gain.setValueAtTime(0.55, audioCtx.currentTime);
    reverbNode.connect(reverbSend);
    reverbSend.connect(masterBus);
  }

  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }

  return {
    ctx: audioCtx,
    dry: masterBus!,
    wet: reverbNode!,
  };
}

/**
 * Plays a single warm, cushion-attacked felt-piano / wooden-harp tone
 * with a gentle low-pass filter sweep so it never sounds sharp or startling.
 */
function playWarmTone(
  freq: number,
  startTime: number,
  duration: number,
  volume = 0.032,
  attack = 0.042,
) {
  const bus = getBus();
  if (!bus) return;
  const { ctx, dry, wet } = bus;

  // Soft pure sine body
  const body = ctx.createOscillator();
  body.type = 'sine';
  body.frequency.setValueAtTime(freq, startTime);

  // Subtle warm octave-below cushion for fullness (very quiet)
  const sub = ctx.createOscillator();
  sub.type = 'sine';
  sub.frequency.setValueAtTime(freq * 0.5, startTime);

  const subGain = ctx.createGain();
  subGain.gain.setValueAtTime(0.16, startTime);

  // Gentle warm low-pass filter sweeping downward as the note fades
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  const startCutoff = Math.min(1350, freq * 2.4);
  filter.frequency.setValueAtTime(startCutoff, startTime);
  filter.frequency.exponentialRampToValueAtTime(
    Math.max(360, freq * 0.9),
    startTime + duration,
  );
  filter.Q.setValueAtTime(0.45, startTime);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, startTime);
  // Smooth cosine-like fade-in eliminates clicks and startle factor
  env.gain.linearRampToValueAtTime(volume, startTime + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  body.connect(filter);
  sub.connect(subGain);
  subGain.connect(filter);
  filter.connect(env);
  env.connect(dry);
  env.connect(wet);

  body.start(startTime);
  sub.start(startTime);
  body.stop(startTime + duration + 0.08);
  sub.stop(startTime + duration + 0.08);
}

/** Soft ascending Fmaj9 harp sweep when opening the envelope or celebrating */
export function playOpenChime(enabled: boolean) {
  if (!enabled) return;
  const bus = getBus();
  if (!bus) return;
  const now = bus.ctx.currentTime;
  // F4, A4, C5, E5 — matches F major background waltz harmoniously
  const notes = [349.23, 440.0, 523.25, 659.25];
  notes.forEach((freq, idx) => {
    playWarmTone(freq, now + idx * 0.115, 2.0, 0.026, 0.052);
  });
}

/** Gentle warm felt-piano note for flipping wish cards and subtle UI taps */
export function playCardChime(enabled: boolean, index: number) {
  if (!enabled) return;
  const bus = getBus();
  if (!bus) return;
  // Cozy F major pentatonic in warm middle register (F4 -> F5)
  const scale = [349.23, 392.0, 440.0, 523.25, 587.33, 698.46];
  const freq = scale[Math.abs(index) % scale.length];
  playWarmTone(freq, bus.ctx.currentTime, 1.55, 0.028, 0.038);
}

/** Tender rising interval when launching a wish lantern into the night sky */
export function playLanternChime(enabled: boolean) {
  if (!enabled) return;
  const bus = getBus();
  if (!bus) return;
  const now = bus.ctx.currentTime;
  // Soft C5 -> F5 warm embrace
  playWarmTone(523.25, now, 1.8, 0.024, 0.055);
  playWarmTone(698.46, now + 0.18, 2.2, 0.022, 0.065);
}

/** Whisper-soft distant sparkle tone for firework bursts */
export function playFireworkPop(enabled: boolean) {
  if (!enabled) return;
  const bus = getBus();
  if (!bus) return;
  const notes = [440.0, 523.25, 587.33, 659.25];
  const picked = notes[Math.floor(Math.random() * notes.length)];
  playWarmTone(picked, bus.ctx.currentTime, 1.25, 0.016, 0.06);
}
