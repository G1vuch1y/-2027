import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGreetingUrl,
  createSkyWish,
  DEFAULT_GREETING,
  isLocalhostUrl,
  parseGreetingParams,
  parseStoredWishes,
  pluralizeRu,
} from './greetingParams';

test('parseGreetingParams falls back to warm Russian defaults', () => {
  const result = parseGreetingParams('');
  assert.equal(result.to, DEFAULT_GREETING.to);
  assert.equal(result.from, DEFAULT_GREETING.from);
  assert.equal(result.note, DEFAULT_GREETING.note);
  assert.equal(result.autostart, false);
});

test('parseGreetingParams reads personalized query params and autostart', () => {
  const result = parseGreetingParams('?to=%20%D0%9C%D0%B0%D0%BC%D0%B5%20%D0%98%D1%80%D0%B8%D0%BD%D0%B5%20&from=%D0%9E%D1%82%20%D1%81%D1%8B%D0%BD%D0%B0&note=%D0%9B%D1%8E%D0%B1%D0%BB%D1%8E&autostart=1');
  assert.equal(result.to, 'Маме Ирине');
  assert.equal(result.from, 'От сына');
  assert.equal(result.note, 'Люблю');
  assert.equal(result.autostart, true);
});

test('buildGreetingUrl encodes only customized fields cleanly', () => {
  const defaultUrl = buildGreetingUrl('https://holiday.example/card?old=1', {
    to: DEFAULT_GREETING.to,
    from: DEFAULT_GREETING.from,
    note: DEFAULT_GREETING.note,
  });
  assert.equal(defaultUrl, 'https://holiday.example/card');

  const customUrl = buildGreetingUrl('https://holiday.example/card', {
    to: 'Папе Андрею',
    from: 'От Георгия',
  });
  const parsed = parseGreetingParams(new URL(customUrl).search);
  assert.equal(parsed.to, 'Папе Андрею');
  assert.equal(parsed.from, 'От Георгия');
  assert.equal(parsed.note, DEFAULT_GREETING.note);
});

test('isLocalhostUrl detects local dev origins accurately', () => {
  assert.equal(isLocalhostUrl('http://localhost:3000/'), true);
  assert.equal(isLocalhostUrl('http://127.0.0.1:3000/card'), true);
  assert.equal(isLocalhostUrl('https://ais-pre-example.run.app/'), false);
});

test('pluralizeRu selects correct Russian grammatical forms', () => {
  assert.equal(pluralizeRu(1, 'фонарик', 'фонарика', 'фонариков'), 'фонарик');
  assert.equal(pluralizeRu(2, 'фонарик', 'фонарика', 'фонариков'), 'фонарика');
  assert.equal(pluralizeRu(5, 'фонарик', 'фонарика', 'фонариков'), 'фонариков');
  assert.equal(pluralizeRu(11, 'фонарик', 'фонарика', 'фонариков'), 'фонариков');
  assert.equal(pluralizeRu(21, 'фонарик', 'фонарика', 'фонариков'), 'фонарик');
  assert.equal(pluralizeRu(24, 'фонарик', 'фонарика', 'фонариков'), 'фонарика');
});

test('createSkyWish trims whitespace and rejects empty input', () => {
  assert.equal(createSkyWish('   '), null);
  const wish = createSkyWish('  Много   здоровья и тепла  ', 12345);
  assert.ok(wish);
  assert.equal(wish.text, 'Много здоровья и тепла');
  assert.equal(wish.createdAt, 12345);
});

test('parseStoredWishes safely filters corrupt and inappropriate storage entries', () => {
  assert.deepEqual(parseStoredWishes('not json'), []);
  const parsed = parseStoredWishes(
    JSON.stringify([
      { id: '1', text: 'Пусть сбудется мечта', createdAt: 100 },
      { id: '2', text: '   ', createdAt: 101 },
      { id: '3', text: 'Чтобы Захар сдох нахуй', createdAt: 102 },
      { bad: true },
    ]),
  );
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].text, 'Пусть сбудется мечта');
});

test('createSkyWish rejects inappropriate phrases', () => {
  assert.equal(createSkyWish('Чтобы Захар сдох нахуй'), null);
});
