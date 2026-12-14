const ROWS = [
  [['1', '!'], ['2', '@'], ['3', '#'], ['4', '$'], ['5', '%'], ['6', '^'], ['7', '&'], ['8', '*'], ['9', '('], ['0', ')'], ['-', '_'], ['=', '+']],
  [...'qwertyuiop'].map((key) => [key, key.toUpperCase()]),
  [..."asdfghjkl;'"].map((key) => [key, key.toUpperCase()]),
  [...'zxcvbnm,./'].map((key) => [key, key.toUpperCase()]),
];

const FINGERS = [
  ['1qaz', 'left pinky'], ['2wsx', 'left ring'], ['3edc', 'left middle'],
  ['45rtfgvb', 'left index'], ['67yuhjnm', 'right index'], ['8ik,', 'right middle'],
  ['9ol.', 'right ring'], ["0p;/'-=", 'right pinky'],
];

export function keyFor(character) {
  if (character === ' ') return { base: ' ', finger: 'thumb', shifted: false };
  for (const row of ROWS) {
    for (const [base, shifted] of row) {
      if (character === base || character === shifted) {
        return {
          base,
          finger: FINGERS.find(([keys]) => keys.includes(base))?.[1] || 'right pinky',
          shifted: character !== base,
        };
      }
    }
  }
  return null;
}

export function renderKeyboard(container, target) {
  const active = keyFor(target);
  container.replaceChildren();
  for (const row of ROWS) {
    const line = document.createElement('div');
    line.className = 'keyboard-row';
    for (const [base, shifted] of row) {
      const key = document.createElement('span');
      const finger = keyFor(base).finger;
      key.className = `key ${finger.replace(' ', '-')}${active?.base === base ? ' active' : ''}`;
      key.textContent = base;
      key.setAttribute('aria-label', `${base}, ${finger}${shifted !== base ? `, shifted ${shifted}` : ''}`);
      line.append(key);
    }
    container.append(line);
  }
  const space = document.createElement('div');
  space.className = `key space${target === ' ' ? ' active' : ''}`;
  space.textContent = 'space · thumbs';
  container.append(space);
  return active;
}
