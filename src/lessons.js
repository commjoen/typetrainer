export const KEY_PAIRS = [
  'jf', 'dk', 'sl', 'a;', 'gh', "'q",
  'we', 'rt', 'yu', 'io', 'pz', 'xc', 'vb', 'nm', ',.',
  '/1', '23', '45', '67', '89', '0-', '=!', '@#', '$%', '^&', '*(',
];

const WORDS = [
  'a', 'the', 'all', 'as', 'ask', 'dad', 'fall', 'has', 'had', 'half', 'glass',
  'add', 'sad', 'shall', 'flag', 'flash', 'gal', 'glad', 'hall', 'lass',
  'fast', 'that', 'this', 'is', 'it', 'we', 'were', 'are', 'you',
  'your', 'for', 'from', 'have', 'good', 'look', 'will', 'with', 'type',
  'home', 'row', 'learn', 'keep', 'hand', 'hands', 'find', 'place', 'time',
  'practice', 'makes', 'better', 'words', 'quick', 'brown', 'fox', 'jump',
  'over', 'lazy', 'dog', 'keyboard', 'every', 'day', 'work', 'well',
  'air', 'after', 'again', 'also', 'always', 'animal', 'around', 'away',
  'back', 'ball', 'because', 'before', 'big', 'blue', 'book', 'bring',
  'call', 'came', 'can', 'cat', 'come', 'could', 'did', 'down', 'each',
  'early', 'end', 'family', 'far', 'feel', 'first', 'friend', 'give',
  'great', 'green', 'happy', 'help', 'here', 'house', 'just', 'kind',
  'know', 'large', 'last', 'leave', 'left', 'life', 'light', 'little',
  'long', 'make', 'many', 'more', 'morning', 'much', 'name', 'near',
  'never', 'new', 'night', 'not', 'now', 'one', 'open', 'other', 'out',
  'people', 'read', 'right', 'said', 'see', 'small', 'some', 'start',
  'still', 'take', 'than', 'their', 'there', 'think', 'through', 'today',
  'together', 'under', 'very', 'want', 'water', 'way', 'where', 'world',
];

export const DUTCH_WORDS = [
  'al', 'als', 'as', 'af', 'sla', 'slag', 'glas', 'gas', 'dag', 'dak',
  'jas', 'ja', 'ga', 'had', 'hal', 'lad', 'las', 'laag', 'kaas', 'kaal',
  'de', 'het', 'een', 'en', 'ik', 'jij', 'wij', 'zij', 'je', 'we',
  'van', 'voor', 'met', 'op', 'in', 'aan', 'naar', 'bij', 'uit', 'over',
  'huis', 'hand', 'vinger', 'toets', 'leren', 'typen', 'woorden', 'tijd',
  'goed', 'snel', 'rustig', 'oefen', 'werk', 'water', 'boek', 'fiets',
  'boom', 'zon', 'maan', 'licht', 'school', 'vriend', 'wereld', 'vandaag',
];

export function makeLesson(index, language = 'en') {
  if (!Number.isInteger(index) || index < 0 || index >= KEY_PAIRS.length) {
    throw new RangeError('Invalid lesson');
  }
  const keys = KEY_PAIRS.slice(0, index + 1).join('');
  const words = (language === 'nl' ? DUTCH_WORDS : WORDS)
    .filter((word) => [...word].every((letter) => keys.includes(letter)));
  const pair = KEY_PAIRS[index];
  const drills = [pair, [...pair].reverse().join('')];
  const offset = index >= 10 && words.length ? (index * 7) % words.length : 0;
  const material = [...drills, ...KEY_PAIRS.slice(0, index), ...words.slice(offset), ...words.slice(0, offset)];
  let text = '';
  let cursor = 0;
  const length = 120 + index * 4;
  while (text.length < length) {
    const word = material[cursor % material.length];
    text += (text ? ' ' : '') + word;
    cursor += 1;
  }
  return { number: index + 1, newKeys: pair, keys, text: text.slice(0, length), timeLimit: 180 };
}

export function evaluateAttempt(correct, errors, elapsed, timeLimit) {
  const attempts = correct + errors;
  const errorRate = attempts ? errors / attempts : 0;
  return { errorRate, passed: correct > 0 && errorRate < 0.05 && elapsed <= timeLimit };
}
