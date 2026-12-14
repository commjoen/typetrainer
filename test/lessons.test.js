import { test } from 'node:test';
import assert from 'node:assert/strict';
import { KEY_PAIRS, makeLesson, evaluateAttempt } from '../src/lessons.js';
import { keyFor } from '../src/keyboard.js';

test('lessons introduce two unique keys at a time in the requested order', () => {
  assert.equal(KEY_PAIRS.length, 26);
  assert.equal(makeLesson(0).keys, 'jf');
  assert.equal(makeLesson(1).keys, 'jfdk');
  assert.equal(new Set(KEY_PAIRS.join('')).size, 52);
  for (let index = 0; index < KEY_PAIRS.length; index += 1) {
    const lesson = makeLesson(index);
    assert.equal(lesson.newKeys.length, 2);
    assert.ok(lesson.text.length >= 100);
    assert.ok([...lesson.text].every((character) => character === ' ' || lesson.keys.includes(character)));
    assert.ok([...lesson.newKeys].every((character) => lesson.text.includes(character)));
    assert.ok([...lesson.text].every((character) => keyFor(character)));
  }
  assert.throws(() => makeLesson(26), RangeError);
});

test('lessons use words as soon as the learned keys allow them', () => {
  assert.match(makeLesson(3).text, /\ba\b/);
  assert.match(makeLesson(9).text, /\bthe\b/);
});

test('each lesson adds four characters to the exercise length', () => {
  for (const language of ['en', 'nl']) {
    for (let index = 0; index < KEY_PAIRS.length; index += 1) {
      assert.equal(makeLesson(index, language).text.length, 120 + index * 4);
    }
  }
});

test('every lesson practises all previously introduced keys', () => {
  for (const language of ['en', 'nl']) {
    for (let index = 0; index < KEY_PAIRS.length; index += 1) {
      const lesson = makeLesson(index, language);
      for (const key of lesson.keys) {
        assert.ok(lesson.text.includes(key), `${language} lesson ${index + 1} is missing ${key}`);
      }
      assert.ok([...lesson.text].every((key) => key === ' ' || lesson.keys.includes(key)));
    }
  }
});

test('Dutch lessons use Dutch words when their keys become available', () => {
  assert.match(makeLesson(4, 'nl').text, /\bglas\b/);
  assert.notEqual(makeLesson(4, 'nl').text, makeLesson(4, 'en').text);
});

test('passing requires strictly fewer than five percent errors and finishing in time', () => {
  assert.equal(evaluateAttempt(95, 5, 180, 180).passed, false);
  assert.equal(evaluateAttempt(96, 4, 180, 180).passed, true);
  assert.equal(evaluateAttempt(100, 0, 180.01, 180).passed, false);
  assert.equal(evaluateAttempt(0, 0, 0, 180).passed, false);
});

test('keyboard maps shifted symbols to the correct key and finger', () => {
  assert.deepEqual(keyFor('!'), { base: '1', finger: 'left pinky', shifted: true });
  assert.deepEqual(keyFor(' '), { base: ' ', finger: 'thumb', shifted: false });
  assert.equal(keyFor('j').finger, 'right index');
});
