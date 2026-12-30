import test from 'node:test';
import assert from 'node:assert/strict';
import {
  beatToSeconds,
  getLoopDurationSeconds,
  noteToFrequency,
  WINTER_WALTZ_SCORE,
} from './musicScore';

test('noteToFrequency matches concert pitch standards', () => {
  assert.ok(Math.abs(noteToFrequency('A4') - 440) < 0.001);
  assert.ok(Math.abs(noteToFrequency('C4') - 261.6256) < 0.01);
  assert.ok(Math.abs(noteToFrequency('Bb3') - 233.0819) < 0.01);
  assert.ok(Math.abs(noteToFrequency('F5') - 698.4565) < 0.01);
});

test('noteToFrequency rejects malformed notes', () => {
  assert.throws(() => noteToFrequency('H4'));
  assert.throws(() => noteToFrequency('invalid'));
});

test('all notes in WINTER_WALTZ_SCORE resolve to audible musical frequencies', () => {
  for (const bar of WINTER_WALTZ_SCORE) {
    assert.ok(bar.pad.length >= 3);
    assert.equal(bar.harp.length, 6);
    for (const n of [...bar.pad, ...bar.harp, ...bar.melody.map((m) => m.note)]) {
      const freq = noteToFrequency(n);
      assert.ok(freq > 80 && freq < 1600, `Unexpected frequency ${freq} for ${n}`);
    }
  }
});

test('loop duration matches 3/4 bar timing math', () => {
  assert.ok(Math.abs(beatToSeconds(3, 60) - 3) < 0.001);
  const duration = getLoopDurationSeconds(WINTER_WALTZ_SCORE, 78);
  assert.ok(duration > 35 && duration < 40);
});
