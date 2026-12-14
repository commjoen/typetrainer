export const KEY_PAIRS = [
  'jf', 'dk', 'sl', 'a;', 'gh', "'q",
  'we', 'rt', 'yu', 'io', 'pz', 'xc', 'vb', 'nm', ',.',
  '/1', '23', '45', '67', '89', '0-', '=!', '@#', '$%', '^&', '*(',
];

const WORDS = [
  'a', 'all', 'as', 'ask', 'dad', 'fall', 'has', 'had', 'half', 'glass',
  'add', 'sad', 'shall', 'flag', 'flash', 'gal', 'glad', 'hall', 'lass',
  'fast', 'the', 'that', 'this', 'is', 'it', 'we', 'were', 'are', 'you',
  'your', 'for', 'from', 'have', 'good', 'look', 'will', 'with', 'type',
  'home', 'row', 'learn', 'keep', 'hand', 'hands', 'find', 'place', 'time',
  'practice', 'makes', 'better', 'words', 'quick', 'brown', 'fox', 'jump',
  'over', 'lazy', 'dog', 'keyboard', 'every', 'day', 'work', 'well',
];

export function makeLesson(index) {
  if (!Number.isInteger(index) || index < 0 || index >= KEY_PAIRS.length) {
    throw new RangeError('Invalid lesson');
  }
  const keys = KEY_PAIRS.slice(0, index + 1).join('');
  const words = WORDS.filter((word) => [...word].every((letter) => keys.includes(letter)));
  const pair = KEY_PAIRS[index];
  const drills = [pair, [...pair].reverse().join('')];
  const material = words.length ? [...drills, ...words] : drills;
  let text = '';
  let cursor = 0;
  while (text.length < 120) {
    const word = material[cursor % material.length];
    text += (text ? ' ' : '') + word;
    cursor += 1;
  }
  return { number: index + 1, newKeys: pair, keys, text, timeLimit: 180 };
}

export function evaluateAttempt(correct, errors, elapsed, timeLimit) {
  const attempts = correct + errors;
  const errorRate = attempts ? errors / attempts : 0;
  return { errorRate, passed: correct > 0 && errorRate < 0.05 && elapsed <= timeLimit };
}
