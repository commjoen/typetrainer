import './style.css';
import { KEY_PAIRS, makeLesson, evaluateAttempt } from './lessons.js';
import { renderKeyboard } from './keyboard.js';

export const DUTCH_TRANSLATIONS = {
  headerNote: 'Een beetje oefenen, veel vooruitgang.',
  introEyebrow: 'LEER BLIND TYPEN',
  introTitle: 'Vind je ritme.',
  introDescription: 'Bouw zelfvertrouwen op, toets voor toets. Houd je ogen op het scherm en je vingers op de basisrij.',
  keyboardLayout: 'Toetsenbordindeling',
  lessonsTitle: 'Jouw lessen',
  lessonsDescription: 'Beheers elke les om de volgende te ontgrendelen.',
  restart: 'Opnieuw beginnen',
  timeLeft: 'TIJD OVER',
  accuracy: 'NAUWKEURIGHEID',
  progress: 'VOORTGANG',
  instruction: 'Typ het gemarkeerde teken. De timer start zodra je begint.',
  textToType: 'Te typen tekst',
  typeHere: 'Typ hier',
  inputPlaceholder: 'Klik hier en begin met typen',
  initialFeedback: 'Rond de les binnen 3 minuten af met minder dan 5% fouten om verder te gaan.',
  nextLesson: 'Volgende les →',
  keyboardTitle: 'Vind je toetsen',
  keyboardHint: 'Houd je vingers op ASDF JKL;',
  keyboardLabel: 'Toetsenbord en vingergids',
  pinky: 'Pink',
  ring: 'Ringvinger',
  middle: 'Middelvinger',
  index: 'Wijsvinger',
  thumb: 'Duim',
  footer: 'Oefen op je eigen tempo. Je voortgang blijft op dit apparaat bewaard.',
  lessonLabel: 'Les {number}: {keys}{locked}',
  locked: ', vergrendeld',
  and: 'en',
  nextKey: 'Volgende: {key} · {finger}{shift}',
  space: 'spatie',
  shift: ' + Shift',
  greatWork: 'Goed gedaan!',
  lessonPassed: 'Les behaald! Je volgende les is ontgrendeld.',
  allLessonsCompleted: 'Gefeliciteerd! Je hebt alle 26 lessen voltooid.',
  lessonFailed: 'Nog niet helemaal: je moet minder dan 5% fouten maken en op tijd klaar zijn. Probeer het opnieuw!',
  timeUp: 'De tijd is om. Begin opnieuw en probeer het nog eens!',
  lessonNumber: 'LES {number} VAN {total}',
  lessonTitle: 'Maak kennis met {keys}',
  lessonDescription: 'Nieuwe toetsen: {keys}. Oefen deze samen met de toetsen die je al kent.',
  fingers: {
    'left pinky': 'linkerpink',
    'left ring': 'linkerringvinger',
    'left middle': 'linkermiddelvinger',
    'left index': 'linkerwijsvinger',
    'right index': 'rechterwijsvinger',
    'right middle': 'rechtermiddelvinger',
    'right ring': 'rechterringvinger',
    'right pinky': 'rechterpink',
    thumb: 'duim',
  },
};

const app = document.querySelector('#app');
app.innerHTML = `
  <header><div class="wrap"><a class="brand" href="./">type<span>trainer</span></a><span class="header-note">A little practice, a lot of progress.</span></div></header>
  <main class="wrap">
    <section class="intro">
      <div><p class="eyebrow">LEARN TO TOUCH TYPE</p><h1>Find your flow.</h1><p>Build confidence one key at a time. Keep your eyes on the screen and your fingers on the home row.</p></div>
      <div class="layout"><label for="language">Language / Taal</label><select id="language"><option value="en">English</option><option value="nl">Nederlands</option></select><label for="layout">Keyboard layout</label><select id="layout"><option value="us">US QWERTY</option><option value="nl">NL QWERTY (US International)</option></select></div>
    </section>
    <div class="workspace">
      <aside class="card lessons"><div class="section-title"><h2>Your lessons</h2><span id="progress"></span></div><p>Master each lesson to unlock the next.</p><div id="lesson-list"></div></aside>
      <section class="card practice" aria-labelledby="lesson-title">
        <div class="practice-heading"><div><p class="eyebrow" id="lesson-number"></p><h2 id="lesson-title"></h2><p id="lesson-description"></p></div><button id="restart" class="secondary">Restart</button></div>
        <div class="stats"><div><span>TIME LEFT</span><strong id="time"></strong></div><div><span>ACCURACY</span><strong id="accuracy">100%</strong></div><div><span>PROGRESS</span><strong id="completion">0%</strong></div></div>
        <p class="instruction">Type the highlighted character. The timer starts when you begin.</p>
        <div id="prompt" class="prompt" aria-label="Text to type"></div>
        <label class="input-label" for="typing-input">Type here</label>
        <input id="typing-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Click here and start typing" aria-describedby="feedback">
        <p id="feedback" role="status" aria-live="polite">Finish within 3 minutes with fewer than 5% errors to continue.</p>
        <button id="next" class="primary" hidden>Next lesson →</button>
        <div class="keyboard-heading"><div><h3>Find your keys</h3><p id="finger"></p></div><span class="keyboard-hint">Keep your fingers on ASDF JKL;</span></div>
        <div id="keyboard" class="keyboard" aria-label="Keyboard and finger guide"></div>
        <div class="legend"><span><i class="left-pinky"></i>Pinky</span><span><i class="left-ring"></i>Ring</span><span><i class="left-middle"></i>Middle</span><span><i class="left-index"></i>Index</span><span><i class="thumb"></i>Thumb</span></div>
      </section>
    </div>
  </main><footer>Practice at your own pace. Your progress stays on this device.</footer>`;

const $ = (selector) => document.querySelector(selector);
const staticTranslations = {
  '.header-note': 'headerNote', '.intro .eyebrow': 'introEyebrow', '.intro h1': 'introTitle',
  '.intro div > p:not(.eyebrow)': 'introDescription', 'label[for="layout"]': 'keyboardLayout',
  '.lessons h2': 'lessonsTitle', '.lessons > p': 'lessonsDescription', '#restart': 'restart',
  '.stats div:nth-child(1) span': 'timeLeft', '.stats div:nth-child(2) span': 'accuracy',
  '.stats div:nth-child(3) span': 'progress', '.instruction': 'instruction',
  '.input-label': 'typeHere', '#next': 'nextLesson', '.keyboard-heading h3': 'keyboardTitle',
  '.keyboard-hint': 'keyboardHint', 'footer': 'footer',
};
const englishStatic = Object.fromEntries(Object.keys(staticTranslations).map((selector) => [selector, $(selector).textContent]));
const legendEnglish = [...document.querySelectorAll('.legend span')].map((element) => element.lastChild.textContent);
let language = 'en';
try { if (localStorage.getItem('typetrainer-language') === 'nl') language = 'nl'; } catch { /* Storage is optional. */ }
$('#language').value = language;
const tr = (key, english) => language === 'nl' ? DUTCH_TRANSLATIONS[key] : english;
const format = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key]);

function renderLanguage() {
  document.documentElement.lang = language;
  for (const [selector, key] of Object.entries(staticTranslations)) {
    $(selector).textContent = tr(key, englishStatic[selector]);
  }
  $('#prompt').setAttribute('aria-label', tr('textToType', 'Text to type'));
  $('#keyboard').setAttribute('aria-label', tr('keyboardLabel', 'Keyboard and finger guide'));
  $('#typing-input').placeholder = tr('inputPlaceholder', 'Click here and start typing');
  document.querySelectorAll('.legend span').forEach((element, index) => {
    element.lastChild.textContent = tr(['pinky', 'ring', 'middle', 'index', 'thumb'][index], legendEnglish[index]);
  });
}

const storageKey = 'typetrainer-unlocked';
let unlocked = 1;
try {
  const saved = Number(localStorage.getItem(storageKey));
  if (Number.isInteger(saved)) unlocked = Math.max(1, Math.min(KEY_PAIRS.length, saved));
} catch {
  // Practice still works when browser storage is unavailable.
}
let lessonIndex = 0;
let lesson;
let position;
let errors;
let started;
let timer;
let finished;

function renderList() {
  $('#progress').textContent = `${unlocked} / ${KEY_PAIRS.length}`;
  const list = $('#lesson-list');
  list.replaceChildren();
  KEY_PAIRS.forEach((pair, index) => {
    const button = document.createElement('button');
    button.className = `lesson-button${index === lessonIndex ? ' selected' : ''}`;
    button.disabled = index >= unlocked;
    button.textContent = `${String(index + 1).padStart(2, '0')}  ·  ${[...pair].join('  ')}`;
    const keys = [...pair].join(` ${tr('and', 'and')} `);
    button.setAttribute('aria-label', format(tr('lessonLabel', 'Lesson {number}: {keys}{locked}'), {
      number: index + 1, keys, locked: button.disabled ? tr('locked', ', locked') : '',
    }));
    if (index === lessonIndex) button.setAttribute('aria-current', 'step');
    button.addEventListener('click', () => loadLesson(index));
    list.append(button);
  });
}

function updatePrompt() {
  const prompt = $('#prompt');
  prompt.replaceChildren();
  const done = document.createElement('span');
  done.className = 'typed';
  done.textContent = lesson.text.slice(0, position);
  const current = document.createElement('span');
  current.className = 'current';
  current.textContent = lesson.text[position] || '';
  const remaining = document.createTextNode(lesson.text.slice(position + 1));
  prompt.append(done, current, remaining);
  const target = lesson.text[position];
  const key = renderKeyboard($('#keyboard'), target);
  $('#finger').textContent = key ? format(tr('nextKey', 'Next: {key} · {finger}{shift}'), {
    key: target === ' ' ? tr('space', 'space') : target,
    finger: language === 'nl' ? DUTCH_TRANSLATIONS.fingers[key.finger] : key.finger,
    shift: key.shifted ? tr('shift', ' + Shift') : '',
  }) : tr('greatWork', 'Great work!');
}

function elapsedSeconds() {
  return started === null ? 0 : (performance.now() - started) / 1000;
}

function updateStats() {
  const remaining = Math.max(0, Math.ceil(lesson.timeLimit - elapsedSeconds()));
  $('#time').textContent = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;
  const { errorRate } = evaluateAttempt(position, errors, 0, lesson.timeLimit);
  $('#accuracy').textContent = `${((1 - errorRate) * 100).toFixed(1)}%`;
  $('#completion').textContent = `${Math.floor(position / lesson.text.length * 100)}%`;
}

function finish(completed) {
  clearInterval(timer);
  finished = true;
  const result = evaluateAttempt(position, errors, elapsedSeconds(), lesson.timeLimit);
  const passed = completed && result.passed;
  if (passed) {
    unlocked = Math.max(unlocked, Math.min(KEY_PAIRS.length, lessonIndex + 2));
    try { localStorage.setItem(storageKey, String(unlocked)); } catch { /* Storage is optional. */ }
    $('#feedback').textContent = tr('lessonPassed', 'Lesson passed! Your next lesson is unlocked.');
    $('#next').hidden = lessonIndex === KEY_PAIRS.length - 1;
    if ($('#next').hidden) $('#feedback').textContent = tr('allLessonsCompleted', 'Congratulations! You completed all 26 lessons.');
    renderList();
  } else {
    $('#feedback').textContent = completed
      ? tr('lessonFailed', 'Not quite: you need fewer than 5% errors and must finish in time. Try again!')
      : tr('timeUp', 'Time is up. Restart and try again!');
  }
  updateStats();
}

function loadLesson(index) {
  clearInterval(timer);
  lessonIndex = index;
  lesson = makeLesson(index, language);
  position = 0;
  errors = 0;
  started = null;
  finished = false;
  $('#lesson-number').textContent = format(tr('lessonNumber', 'LESSON {number} OF {total}'), { number: lesson.number, total: KEY_PAIRS.length });
  $('#lesson-title').textContent = format(tr('lessonTitle', 'Meet {keys}'), { keys: [...lesson.newKeys].join(` ${tr('and', 'and')} `) });
  $('#lesson-description').textContent = format(tr('lessonDescription', 'New keys: {keys}. Practice these alongside the keys you already know.'), { keys: [...lesson.newKeys].join('  ·  ') });
  $('#typing-input').value = '';
  $('#feedback').textContent = tr('initialFeedback', 'Finish within 3 minutes with fewer than 5% errors to continue.');
  $('#next').hidden = true;
  renderList();
  updatePrompt();
  updateStats();
}

$('#typing-input').addEventListener('keydown', (event) => {
  const deadKey = event.key === 'Dead' && !event.shiftKey && event.code === 'Quote'
    ? "'"
    : event.key === 'Dead' && event.shiftKey && event.code === 'Digit6' ? '^' : event.key;
  if (event.ctrlKey || event.metaKey || event.altKey || deadKey.length !== 1) return;
  event.preventDefault();
  if (finished) return;
  if (started === null) {
    started = performance.now();
    timer = setInterval(() => {
      updateStats();
      if (elapsedSeconds() > lesson.timeLimit) finish(false);
    }, 100);
  }
  if (elapsedSeconds() > lesson.timeLimit) {
    finish(false);
    return;
  }
  if (deadKey === lesson.text[position]) position += 1;
  else errors += 1;
  updatePrompt();
  updateStats();
  if (position === lesson.text.length) finish(true);
});
$('#typing-input').addEventListener('paste', (event) => event.preventDefault());
$('#typing-input').addEventListener('input', (event) => { event.target.value = ''; });
$('#restart').addEventListener('click', () => { loadLesson(lessonIndex); $('#typing-input').focus(); });
$('#next').addEventListener('click', () => { loadLesson(lessonIndex + 1); $('#typing-input').focus(); });
$('#language').addEventListener('change', (event) => {
  language = event.target.value;
  try { localStorage.setItem('typetrainer-language', language); } catch { /* Storage is optional. */ }
  renderLanguage();
  loadLesson(lessonIndex);
});
renderLanguage();
loadLesson(0);
