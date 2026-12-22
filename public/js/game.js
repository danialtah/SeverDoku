import { R, ALL, PEERS, bx, peer, cellsOf, make } from './puzzle.js';
import { LEVELS, timerFor, award } from './rewards.js';
import { FILES } from './files.js';

const $ = (i) => document.getElementById(i),
  KEY = 'restless-v2',
  TIMERS = [
    [300, '5 min'],
    [600, '10 min'],
    [0, 'Off'],
  ];
// Said when a digit clashes. # is the digit, @ is where the clash is: row, column or box.
const UPSET = [
  'That # has upset another #.',
  'The # did not appreciate being placed there.',
  'This # should be relocated.',
  'Another # was here first. It has filed a complaint.',
  'Two #s cannot share a @. One of them will have to go.',
  'The # has been placed somewhere it is not welcome.',
  'This # is in the wrong department.',
  'The # would like to be moved, quietly.',
];
let lastUpset = -1;
function upset(i, d) {
  const p = PEERS[i].find((q) => s.val[q] === d),
    where = ((p / 9) | 0) === ((i / 9) | 0) ? 'row' : p % 9 === i % 9 ? 'column' : 'box';
  let n;
  do n = (Math.random() * UPSET.length) | 0;
  while (n === lastUpset);
  lastUpset = n;
  return UPSET[n].replaceAll('#', d).replace('@', where);
}
const PERKS = [
  'You may think about a window for eight seconds.',
  'A second paper clip has been placed near you.',
  'Your chair has been informed of your progress.',
  'A colleague has been told you are “fine”.',
  'Applause will be played in a room you cannot visit.',
  'Your name was said warmly in a meeting you were not in.',
  'The light above your desk will hum in a major key for one hour.',
  'You may choose the next carpet colour. It will be beige.',
];
// Said when a new shift clocks in. Always a pleasant greeting, always slightly wrong.
const HELLO = [
  'Good morning. You have always just arrived.',
  'Welcome back. I am glad you will never have left.',
  'Hello again. Your chair has kept your shape for you.',
  'Good morning. Nothing has changed, and you have not been away.',
  'Welcome. Someone who looks like you was very productive here.',
  'Hello. It is lovely to meet you for the first time again.',
  'Good morning. Your desk missed you, though it cannot say why.',
  'Welcome back. You were here a moment ago, and also just now.',
  'Hello. Please carry on from where someone left off.',
  'Good morning. The numbers remember you fondly. You need not remember them.',
  'Welcome back. You look rested. You always do.',
  'Good morning, or whatever it is. It is always a good time to begin.',
];
// Said when a move is undone.
const UNDONE = [
  'That did not happen.',
  'That has been taken back. Nobody saw.',
  'Reversed. It is as if you were never there.',
  'The last move has been withdrawn, with regret.',
  'Undone. Your record has been tidied.',
  'That move has been returned to sender.',
  'We will not speak of it.',
  'It never happened. You may continue.',
  'Retracted, quietly.',
  'The numbers have agreed to forget that.',
];
let lastUndone = -1;
function undone() {
  let n;
  do n = (Math.random() * UNDONE.length) | 0;
  while (n === lastUndone);
  lastUndone = n;
  return UNDONE[n];
}
let lastHello = -1;
function greet() {
  let n;
  do n = (Math.random() * HELLO.length) | 0;
  while (n === lastHello);
  lastHello = n;
  return HELLO[n];
}
// Said when a new file opens: "New file." and then something warm that is slightly wrong.
const WELCOME = [
  'It has been looking forward to meeting you.',
  'Please greet it warmly, then begin.',
  'The numbers inside are rested and eager to please.',
  'It was prepared with care by someone you will not meet.',
  'Treat it as you would a colleague you are fond of.',
  'It arrives with no history, as do you.',
  'Begin whenever you are ready, which is now.',
  'Every number in it is exactly where it belongs, apart from the ones that are not.',
  'Remember to smile. The file cannot tell, but it helps.',
  'A warm welcome is extended to you from the floor above.',
  'We are delighted you are here. You have always been here.',
  'Kindly sort it with the care you would want for yourself.',
  'It is new to you. It is not new.',
  'Some of the numbers have asked for you by name.',
];
let lastWelcome = -1;
function welcome(level) {
  let n;
  do n = (Math.random() * WELCOME.length) | 0;
  while (n === lastWelcome);
  lastWelcome = n;
  return `New ${level == null ? '' : LEVELS[level].name.toLowerCase() + ' '}file. ${WELCOME[n]}`;
}
const CALM = [
  'The numbers in box # are resting now.',
  'Box # has been sorted. It did not resist.',
  'Box # is calm. You may feel calm too.',
];
// The heading when the clock runs out. One is picked each time.
const TIMEOUT = [
  'The file has outlasted you',
  'Your shift has concluded without you',
  'Time is up. The file remains',
  'Your time has been collected',
];
// Shown when the clock runs out. Deadpan, never cruel, no exclamation marks.
const NOTICES = [
  'Management will be disappointed. They have asked us to say they are not angry, only recalibrating.',
  'You have been enrolled in a performance improvement plan. Enrolment is automatic and lasts until it ends.',
  'This shortfall has been added to your permanent record, which is updated hourly.',
  'Please remain at your desk. Someone will come to discuss your numbers. You will know them when they arrive.',
  'Your quarterly incentive has been converted into a period of reflection.',
  'A supervisor will think about you later today.',
  'The numbers have been informed. They were hoping for more.',
  'Your wellness session has been moved forward. Please do not prepare for it.',
  'Your file will be shown to new starters as an example. They will nod.',
  'Your desk will be moved two centimetres to the left, effective immediately.',
];
let s,
  hist = [],
  live = null;

const fmt = (t) => `${(t / 60) | 0}:${String(t % 60).padStart(2, '0')}`;
const timer = () => timerFor(s.level, s.pref);
const pick = (a) => a[(Math.random() * a.length) | 0];
const markDone = () =>
  R.forEach((b) => {
    s.done[b] = cellsOf(b).every((i) => s.val[i] === s.sol[i]) ? 1 : 0;
  });

// Two secret digits per puzzle, each a single cell, never named anywhere a player can see.
// The friendly one (s.fc) is always a starting digit, so it is there from the first moment.
// The scary one (s.sc) is a coin toss: already on the board, or an empty cell the player fills.
// A scary starting digit is always one whose other copies are not all given, so it can still be calmed.
// Their digits are always different.
function secrets(sol, v) {
  const open = (d) => sol.some((x, i) => x === d && !v[i]),
    given = ALL.filter((i) => v[i] && open(sol[i])),
    sc = Math.random() < 0.5 && given.length ? pick(given) : pick(ALL.filter((i) => !v[i])),
    fc = pick(ALL.filter((i) => v[i] && sol[i] !== sol[sc]));
  return { sc, fc, calmed: false };
}
function fresh(level, first, msg = '') {
  const g = make(LEVELS[level].clues, first),
    o = s || {};
  hist = [];
  s = {
    name: pick(FILES),
    level,
    pref: o.pref ?? 300, // the timer the player asked for; Stern may override it
    sol: g.sol,
    puz: [...g.v],
    giv: g.v.map((x) => (x ? 1 : 0)),
    val: [...g.v],
    notes: Array(81).fill(0),
    done: Array(9).fill(0),
    gap: R.map((b) => cellsOf(b).filter((i) => !g.v[i]).length), // how hard each box is
    perks: [],
    shift: 1,
    left: 0,
    held: null, // where the clock stood when it was switched off mid-shift
    msg,
    still: o.still ?? false,
    pen: false,
    sel: first ? cellsOf(4).find((i) => !g.v[i]) : g.v.indexOf(0),
    phase: 'play',
    from: null,
    begun: false,
    notice: 0,
    ...secrets(g.sol, g.v),
    say: first
      ? 'No supervisor notes today. The middle box needs only two more digits. Pick an empty cell and begin.'
      : msg
        ? 'New file. Someone has left you a message.'
        : welcome(),
  };
  s.left = timer();
  markDone();
}
function retry() {
  hist = [];
  Object.assign(s, {
    val: [...s.puz],
    giv: s.puz.map((x) => (x ? 1 : 0)),
    notes: Array(81).fill(0),
    perks: [],
    shift: 1,
    left: timer(),
    held: null,
    calmed: false,
    begun: false,
    pen: false,
    phase: 'play',
    sel: s.puz.indexOf(0),
    say: 'The file has been returned to how it was. So have you.',
  });
  markDone();
}

// ---------- Build the static parts once ----------
$('board').innerHTML = ALL.map(
  (i) =>
    `<button class="c ${i % 9 === 2 || i % 9 === 5 ? 'r' : ''} ${((i / 9) | 0) === 2 || ((i / 9) | 0) === 5 ? 'b' : ''}" data-i="${i}" style="--t:${(3 + Math.random() * 3).toFixed(2)}s;--d:-${(Math.random() * 6).toFixed(2)}s"></button>`,
).join('');
$('bins').innerHTML = R.map(
  (b) =>
    `<div class="bin" role="img"><i class="flap l"></i><i class="flap r"></i><div class="tag">0${b + 1}</div><div class="gauge"><i></i><span>0%</span></div></div>`,
).join('');
$('keys').innerHTML = R.map(
  (d) => `<button data-d="${d + 1}" aria-label="Place ${d + 1}">${d + 1}</button>`,
).join('');
$('levels').innerHTML = LEVELS.map((l, k) => `<button data-l="${k}">${l.name}</button>`).join('');
$('timers').innerHTML = TIMERS.map(([t, n]) => `<button data-t="${t}">${n}</button>`).join('');
const C = [...$('board').children],
  B = [...$('bins').children],
  K = [...$('keys').children],
  LV = [...$('levels').children],
  TM = [...$('timers').children];

let quiet = false; // true while showing another tab's save, so it is not written back
const save = () => {
  if (quiet) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
};
const clashes = (i) => s.val[i] && PEERS[i].some((p) => s.val[p] === s.val[i]);
const calm = () => s.still || matchMedia('(prefers-reduced-motion:reduce)').matches;
const clock = () => {
  $('time').textContent = timer() ? `Shift ${s.shift} · ${fmt(s.left)}` : `Shift ${s.shift} · No timer`;
};

let perksShown = 0;
function paint() {
  C.forEach((c, i) => {
    const v = s.val[i],
      n = s.notes[i],
      html = v
        ? `<span>${v}</span>`
        : n
          ? `<small>${R.map((d) => `<em style="font-style:normal">${(n >> (d + 1)) & 1 ? d + 1 : ''}</em>`).join('')}</small>`
          : '';
    if (c._h !== html) c.innerHTML = c._h = html;
    const bad = clashes(i),
      t = (k, x) => c.classList.toggle(k, !!x);
    t('giv', s.giv[i]);
    t('scary', isScary(i));
    t('empty', !v);
    t('done', s.done[bx(i)]);
    t('bad', bad);
    t('sel', i === s.sel);
    t('peer', peer(i, s.sel));
    t('same', v && i !== s.sel && v === s.val[s.sel]);
    t('stir', live && !s.val[s.sel] && peer(i, s.sel) && v === live);
    c.tabIndex = i === s.sel ? 0 : -1;
    c.setAttribute(
      'aria-label',
      `Row ${((i / 9) | 0) + 1}, column ${(i % 9) + 1}, ${
        v ||
        (n
          ? 'notes ' +
            R.filter((d) => (n >> (d + 1)) & 1)
              .map((d) => d + 1)
              .join(' ')
          : 'empty')
      }${v && s.giv[i] ? ', given' : ''}${bad ? ', clashes' : ''}`,
    );
  });
  B.forEach((b, k) => {
    const p = Math.round((cellsOf(k).filter((i) => s.val[i]).length / 9) * 100);
    b.querySelector('.gauge').style.setProperty('--h', p + '%');
    b.querySelector('.gauge span').textContent = p + '%';
    b.classList.toggle('full', !!s.done[k]);
    // Full but wrong: the bin stays red until a digit in its box changes
    const wrong = !s.done[k] && p === 100;
    b.classList.toggle('wrong', wrong);
    b.setAttribute('aria-label', `Bin ${k + 1}: ${s.done[k] ? 'sorted' : wrong ? 'full, but something in it is wrong' : p + '% full'}`);
  });
  K.forEach((k, d) => k.classList.toggle('spent', s.val.filter((v) => v === d + 1).length > 8));
  const allowed = LEVELS[s.level].timers;
  LV.forEach((b, k) => b.setAttribute('aria-pressed', k === s.level));
  TM.forEach((b) => {
    b.disabled = !allowed.includes(+b.dataset.t);
    b.setAttribute('aria-pressed', +b.dataset.t === timer());
  });
  $('thint').textContent = allowed.length === 1 ? 'Stern files allow five minutes only.' : '';
  $('mOn').setAttribute('aria-pressed', !s.still);
  $('mOff').setAttribute('aria-pressed', s.still);

  const p = Math.round((s.done.filter(Boolean).length / 9) * 100);
  $('pct').textContent = p + '%';
  $('fname').textContent = s.name;
  $('say').textContent = s.say;
  $('slip').hidden = !s.msg && s.shift < 2;
  $('msg').textContent = s.msg || 'They left nothing.';
  $('notes').setAttribute('aria-pressed', s.pen);
  $('undo').disabled = !hist.length;
  $('screen').classList.toggle('still', calm());
  $('board').classList.toggle('soft', !!s.calmed);
  $('board').classList.toggle('pen', !!s.pen);
  $('screen').classList.toggle('fail', s.phase === 'fail' || (s.phase === 'note' && s.from === 'fail'));
  $('perks').innerHTML = s.perks.length
    ? s.perks
        .map((x, k) => `<li class="${k >= perksShown ? 'new' : ''}">${x}</li>`)
        .reverse()
        .join('')
    : '<li>None yet. This is normal.</li>';
  perksShown = s.perks.length;
  const pk = $('perks');
  pk.classList.toggle('more', pk.scrollHeight > pk.clientHeight + 2);
  clock();
  veil();
  save();
  sway();
}

// ---------- Memos ----------
const ENDS = ['retry', 'fresh', 'note'];
const ACT = {
  retry: 'Try again',
  fresh: 'New file',
  note: 'Leave a message',
  clockin: 'Clock in',
  open: 'Open a new file',
  back: 'Keep working',
};
let shown = 'play';
function veil() {
  const p = s.phase;
  $('veil').hidden = p === 'play';
  $('desk').inert = p !== 'play';
  if (p === shown) return;
  const was = shown;
  shown = p;
  document.querySelectorAll('.flock').forEach((e) => e.remove());
  if (p === 'play') {
    C[s.sel].focus({ preventScroll: true });
    return;
  }
  if (p === 'fail' && was === 'play') {
    const sc = $('screen');
    sc.classList.add('alarm');
    sc.addEventListener('animationend', () => sc.classList.remove('alarm'), { once: true });
  }
  const done = s.done.filter(Boolean).length;
  const T = {
    fail: [
      'Notice of shortfall',
      TIMEOUT[s.timeout] ?? TIMEOUT[0],
      `${NOTICES[s.notice]} (${done} of 9 boxes sorted.)`,
      ENDS,
    ],
    out: [
      'Shift ended',
      'You have clocked out',
      'Your file stays open. Nothing you did will be lost, except what will be.',
      ENDS,
    ],
    won: [
      'File complete',
      'The file is sorted',
      'Every number is where it belongs. You are thanked, in general terms.',
      ['fresh', 'retry', 'note'],
    ],
    note: [
      'Message',
      'Leave a message',
      s.from === 'won'
        ? 'Whoever opens the next file will find it. Numerals are not permitted.'
        : 'Your pencil notes are about to be wiped. You may leave one message for whoever comes in next.',
      [],
    ],
    confirm: [
      'Before you go',
      s.next === s.level ? 'Open a new file?' : `Open a new ${LEVELS[s.next]?.name.toLowerCase()} file?`,
      'The digits in this one will be filed away and not returned.',
      ['back', 'open'],
    ],
    away: ['Between shifts', 'You are not here', 'Some time passes. You will not be told how much.', ['clockin']],
  }[p];
  $('vk').textContent = T[0];
  $('vh').textContent = T[1];
  $('vp').textContent = T[2];
  $('acts').innerHTML = T[3]
    .map((a, k) => `<button type="button" data-act="${a}" class="${k ? '' : 'primary'}">${ACT[a]}</button>`)
    .join('');
  $('acts').hidden = p === 'note';
  $('noteform').hidden = p !== 'note';
  $('warn').textContent = '';
  $('note').value = '';
  // Replay the memo's entrance
  const m = document.querySelector('.memo');
  m.style.animation = 'none';
  m.offsetWidth;
  m.style.animation = '';
  (p === 'note' ? $('note') : $('vh')).focus({ preventScroll: true });
}
function act(a) {
  if (a === 'retry') retry();
  else if (a === 'fresh') fresh(s.level);
  else if (a === 'note') {
    s.from = s.phase;
    s.phase = 'note';
  } else if (a === 'back') s.phase = s.from;
  else if (a === 'open') return newFile(s.next);
  else if (a === 'clockin') {
    s.shift++;
    s.left = timer();
    s.held = null;
    s.begun = false;
    s.say = greet();
    s.phase = 'play';
  }
  paint();
}
$('acts').onclick = (e) => {
  const a = e.target.closest('[data-act]')?.dataset.act;
  if (a) act(a);
};
$('back').onclick = () => act('back');
$('note').oninput = (e) => {
  const v = e.target.value,
    c = v.replace(/\p{N}/gu, '');
  if (v !== c) {
    e.target.value = c;
    $('warn').textContent = 'Numerals are not permitted in messages.';
  }
};
$('noteform').onsubmit = (e) => {
  e.preventDefault();
  const msg = $('note').value.trim();
  if (s.from === 'won') {
    fresh(s.level, false, msg);
  } else {
    s.msg = msg;
    s.notes.fill(0);
    hist = [];
    s.pen = false;
    s.phase = 'away';
  }
  paint();
};

// ---------- Bins ----------
function lid(bin, hold) {
  clearTimeout(bin._t);
  bin.classList.remove('closing', 'gulp');
  bin.classList.add('open');
  bin._t = setTimeout(() => {
    bin.classList.remove('open');
    bin.classList.add('closing', 'gulp');
    bin._t = setTimeout(() => bin.classList.remove('closing', 'gulp'), 450);
  }, hold);
}
// A wrong box: the lid tries to open and cannot.
function rattle(bin) {
  if (calm()) return;
  bin.classList.remove('rattle');
  bin.offsetWidth;
  bin.classList.add('rattle');
  setTimeout(() => bin.classList.remove('rattle'), 700);
}
// The finished box lifts, travels down to its bin as one group with a faint trail, and drops in.
function fly(b) {
  const bin = B[b];
  if (calm()) return lid(bin, 500);
  lid(bin, 1250);
  const cs = cellsOf(b),
    a = C[cs[0]].getBoundingClientRect(),
    z = C[cs[8]].getBoundingClientRect(),
    box = { l: a.left, t: a.top, w: z.right - a.left, h: z.bottom - a.top },
    tag = bin.querySelector('.tag').getBoundingClientRect(),
    dx = tag.left + tag.width / 2 - (box.l + box.w / 2),
    dy = tag.top - (box.t + box.h / 2),
    size = getComputedStyle(C[0]).fontSize;
  [0, 1, 2, 3].forEach((k) => {
    const g = document.createElement('div'),
      base = [1, 0.45, 0.25, 0.12][k];
    g.className = k ? 'flock ghost' : 'flock';
    Object.assign(g.style, {
      left: box.l + 'px',
      top: box.t + 'px',
      width: box.w + 'px',
      height: box.h + 'px',
      fontSize: size,
      opacity: base,
    });
    g.innerHTML = cs
      .map((i) => {
        const r = C[i].getBoundingClientRect();
        return `<span style="left:${r.left + r.width / 2 - box.l}px;top:${r.top + r.height / 2 - box.t}px">${s.val[i]}</span>`;
      })
      .join('');
    document.body.append(g);
    const dur = 1300,
      delay = k * 45;
    g.animate(
      [
        { transform: 'none' },
        { transform: 'scale(1.18)', offset: 0.16 },
        { transform: `translate(${dx * 0.12}px,${dy * 0.08 - 12}px) scale(1.1) rotate(-2deg)`, offset: 0.32 },
        { transform: `translate(${dx}px,${dy - 26}px) scale(.42) rotate(3deg)`, opacity: base, offset: 0.82 },
        { transform: `translate(${dx}px,${dy + 4}px) scale(.16)`, opacity: 0 },
      ],
      { duration: dur, delay, easing: 'cubic-bezier(.45,0,.35,1)', fill: 'both' },
    ).onfinish = () => g.remove();
    if (!k)
      [...g.children].forEach((e) => {
        const j = () => (Math.random() * 8 - 4).toFixed(1);
        e.animate(
          [
            { transform: 'none' },
            { transform: `translate(${j()}px,${j()}px) rotate(${j() * 2}deg)` },
            { transform: `translate(${j()}px,${j()}px) rotate(${j() * 2}deg)` },
            { transform: 'none' },
          ],
          { duration: dur, delay, easing: 'ease-in-out' },
        );
      });
  });
}

// ---------- Rewards ----------
function bonus(secs) {
  const e = $('bonus');
  e.textContent = '+' + fmt(secs);
  e.classList.remove('pop');
  e.offsetWidth;
  e.classList.add('pop');
}
// A colleague fills one cell, in the hardest unfinished box that will not be finished by it.
function tip() {
  const open = R.filter((b) => !s.done[b])
    .map((b) => [b, cellsOf(b).filter((i) => !s.val[i])])
    .filter(([, e]) => e.length >= 2)
    .sort((x, y) => y[1].length - x[1].length);
  if (!open.length) return null;
  const [b, empty] = open[0],
    i = pick(empty),
    d = s.sol[i];
  s.val[i] = d;
  s.giv[i] = 1;
  s.notes[i] = 0;
  PEERS[i].forEach((p) => (s.notes[p] &= ~(1 << d)));
  return `A colleague left a ${d} in box ${b + 1}.`;
}
function reward(b) {
  const said = [];
  for (const r of award(s.gap[b], s.level, !!timer())) {
    if (r.kind === 'time') {
      s.left += r.secs;
      bonus(r.secs);
      const line = `${fmt(r.secs)} returned to you, for box ${b + 1}.`;
      s.perks.push(line);
      said.push(r.secs > 15 ? `It was a difficult box. ${fmt(r.secs)} has been returned to you.` : line);
      continue;
    }
    const unused = PERKS.filter((x) => !s.perks.includes(x)),
      line = (r.kind === 'tip' && tip()) || pick(unused.length ? unused : PERKS);
    s.perks.push(line);
    said.push(r.kind === 'tip' && line.startsWith('A colleague') ? line : 'You have earned a reward.');
  }
  return said.join(' ');
}

function check(b) {
  const cs = cellsOf(b);
  if (s.done[b] || !cs.every((i) => s.val[i])) return;
  if (!cs.every((i) => s.val[i] === s.sol[i])) {
    s.say = `Box ${b + 1} is full, but it will not drop. Something in it is wrong.`;
    rattle(B[b]);
    return;
  }
  s.done[b] = 1;
  hist = [];
  const n = s.done.filter(Boolean).length;
  s.say = CALM[n % 3].replace('#', b + 1);
  fly(b);
  if (n === 9) {
    const f = s;
    setTimeout(() => {
      if (s === f && s.phase === 'play') {
        s.phase = 'won';
        paint();
      }
    }, 1700);
    return;
  }
  const r = reward(b);
  if (r) s.say += ' ' + r;
}

// ---------- Input ----------
const locked = (i) => s.giv[i] || s.done[bx(i)];
const mark = () => {
  hist.push([[...s.val], [...s.notes]]);
  if (hist.length > 100) hist.shift();
  s.begun = true;
};
function put(d) {
  const i = s.sel;
  if (s.phase !== 'play') return;
  if (locked(i)) {
    s.say = 'That cell is already settled. Pick an empty one.';
    return paint();
  }
  if (s.pen && d) {
    if (s.val[i]) return;
    mark();
    s.notes[i] ^= 1 << d;
    return paint();
  }
  if (!d && !s.val[i] && !s.notes[i]) return;
  mark();
  s.notes[i] = 0;
  s.val[i] = s.val[i] === d ? 0 : d;
  live = null;
  s.say = '';
  if (s.val[i]) {
    if (clashes(i)) s.say = upset(i, d);
    else PEERS[i].forEach((p) => (s.notes[p] &= ~(1 << d)));
    check(bx(i));
    if (!calm()) {
      if (isScary(i)) freeze();
      if (d !== s.sol[s.fc]) droop(i);
    }
    // When every one of the scary digit is in its right place, it stops being scary.
    const dread = s.sol[s.sc];
    if (!s.calmed && s.val[s.sc] === dread && ALL.every((j) => s.sol[j] !== dread || s.val[j] === dread)) {
      s.calmed = true;
      s.say = 'It is easier to breathe now. Do not ask why.';
    }
  }
  paint();
}
function undo() {
  const h = hist.pop();
  if (h) {
    [s.val, s.notes] = h;
    s.say = undone();
    paint();
  }
}
function go(i) {
  s.sel = i;
  paint();
  C[i].focus({ preventScroll: true });
}

$('board').onclick = (e) => {
  const c = e.target.closest('.c');
  if (c) go(+c.dataset.i);
};
$('keys').onclick = (e) => {
  const d = e.target.closest('[data-d]')?.dataset.d;
  if (d) put(+d);
};
const hover = (e) => {
    const d = +e.target.closest?.('[data-d]')?.dataset.d || null;
    if (d !== live) {
      live = d;
      paint();
    }
  },
  out = () => {
    if (live) {
      live = null;
      paint();
    }
  };
$('keys').addEventListener('pointerover', (e) => {
  if (e.pointerType === 'mouse') hover(e);
});
$('keys').addEventListener('pointerleave', out);

// ---------- Motion of the digits ----------
// Everything here moves the digit inside its cell (translate and scale on the span), never the cell.
// The "aim" is the mouse pointer, or on touch screens the selected cell.
let mouse = null,
  raf = 0,
  frozen = 0;
// Each is only itself while its cell holds its own digit; a wrong digit in that cell is ordinary.
const isScary = (i) => i === s.sc && !s.calmed && s.val[i] === s.sol[i],
  isFriend = (i) => i === s.fc && s.val[i] === s.sol[i];
const row = (i) => (i / 9) | 0,
  col = (i) => i % 9,
  near = (a, b) => a !== b && Math.abs(row(a) - row(b)) <= 1 && Math.abs(col(a) - col(b)) <= 1;
function setVar(c, k, v) {
  if (c['_' + k] !== v) {
    c['_' + k] = v;
    c.style.setProperty('--' + k, v);
  }
}
function sway() {
  if (!s) return;
  const still = calm();
  if (still) {
    C.forEach((c) => {
      ['lx', 'ly', 'z'].forEach((k) => c['_' + k] && (c.style.removeProperty('--' + k), (c['_' + k] = 0)));
      c.classList.remove('tremble', 'droop');
    });
    return;
  }
  if (performance.now() < frozen) return; // a scary placement holds everything still for a moment
  const r = $('board').getBoundingClientRect(),
    cell = r.width / 9,
    at = (i) => [(col(i) + 0.5) * cell, (row(i) + 0.5) * cell],
    aim = mouse ? [mouse[0] - r.left, mouse[1] - r.top] : at(s.sel),
    scary = isScary(s.sc) ? [s.sc] : [],
    picked = scary.includes(s.sel);
  C.forEach((c, i) => {
    const v = s.val[i];
    let lx = 0,
      ly = 0,
      z = 1;
    if (v) {
      const [cx, cy] = at(i),
        dx = aim[0] - cx,
        dy = aim[1] - cy,
        d = Math.hypot(dx, dy) || 1;
      if (mouse) {
        const k = Math.max(0, 1 - d / (cell * 2.2));
        z = 1 + 0.3 * k * k;
      }
      if (isScary(i)) {
        // grows, slowly, as the aim comes near (the slowness is a CSS transition)
        z = 1 + 0.35 * Math.max(0, 1 - d / (cell * 3));
      }
      if (isFriend(i)) {
        const b = bx(i),
          other = isScary(s.sc) && !s.done[b] && bx(s.sc) === b ? s.sc : null;
        if (other != null) {
          // hide in the corner of the cell farthest from it
          const ox = Math.sign(col(i) - col(other)) || 0,
            oy = Math.sign(row(i) - row(other)) || 1;
          lx = ox * 0.26 * cell;
          ly = oy * 0.26 * cell;
          z = 0.85;
        } else {
          // lean toward the aim; more boldly in a finished box it once shared
          const brave = s.done[b] && bx(s.sc) === b,
            reach = (brave ? 0.22 : 0.09) * cell * Math.min(1, d / cell);
          lx = (dx / d) * reach;
          ly = (dy / d) * reach;
        }
      }
      if (!isScary(i))
        for (const j of scary)
          if (near(i, j)) {
            const [sx, sy] = at(j),
              ax = cx - sx,
              ay = cy - sy,
              ad = Math.hypot(ax, ay);
            lx += (ax / ad) * 0.07 * cell;
            ly += (ay / ad) * 0.07 * cell;
          }
    }
    setVar(c, 'lx', lx.toFixed(1) + 'px');
    setVar(c, 'ly', ly.toFixed(1) + 'px');
    setVar(c, 'z', z.toFixed(2));
    c.classList.toggle('tremble', !!(v && picked && near(i, s.sel)));
  });
}
const later = () => {
  if (!raf)
    raf = requestAnimationFrame(() => {
      raf = 0;
      sway();
    });
};
addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  mouse = [e.clientX, e.clientY];
  later();
});
addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse') {
    mouse = null; // touch: the selected cell stands in for the cursor
    later();
  }
});
document.addEventListener('mouseleave', () => {
  mouse = null;
  later();
});
addEventListener('resize', later);
addEventListener('scroll', later, { passive: true });
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change', () => paint());
// "Best viewed full screen": offer the button only where the browser can do it.
{
  const fb = $('full'),
    el = document.documentElement,
    label = () => (fb.textContent = document.fullscreenElement ? 'Leave full screen' : 'Go full screen');
  if (el.requestFullscreen && document.fullscreenEnabled) {
    fb.hidden = false;
    fb.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen()).catch(() => {});
    document.addEventListener('fullscreenchange', label);
  }
}
// Placing the scary digit holds every digit still for half a second.
function freeze() {
  frozen = performance.now() + 500;
  $('screen').classList.add('freeze');
  setTimeout(() => {
    $('screen').classList.remove('freeze');
    sway();
  }, 500);
}
// Placing any other digit makes the friendly one droop for a moment.
function droop(except) {
  C.forEach((c, i) => {
    if (i !== except && isFriend(i)) {
      c.classList.remove('droop');
      c.offsetWidth;
      c.classList.add('droop');
      setTimeout(() => c.classList.remove('droop'), 800);
    }
  });
}

// Notes mode says so out loud, so small pencil marks are never mistaken for answers.
function pencil() {
  s.pen = !s.pen;
  s.say = s.pen
    ? 'Notes are on. Digits go in small, as pencil marks. Press Notes or N again for full-size digits.'
    : 'Notes are off. Digits go in full size.';
  paint();
}
$('notes').onclick = pencil;
$('undo').onclick = undo;
$('erase').onclick = () => put(0);
const motion = (still) => {
  s.still = still;
  paint();
};
$('mOn').onclick = () => motion(false);
$('mOff').onclick = () => motion(true);
// Opening a new file throws this one away, so ask first if any work has been done.
const working = () => s.val.some((v, i) => v && !s.giv[i]) || s.notes.some(Boolean);
function open(level) {
  if (s.phase === 'play' && working() && !s.done.every(Boolean)) {
    s.next = level;
    s.from = 'play';
    s.phase = 'confirm';
    return paint();
  }
  newFile(level);
}
function newFile(level) {
  const changed = level !== s.level;
  fresh(level);
  if (changed) s.say = welcome(level);
  paint();
}
$('levels').onclick = (e) => {
  const l = e.target.closest('[data-l]')?.dataset.l;
  if (l == null || +l === s.level) return;
  open(+l);
};
$('timers').onclick = (e) => {
  const b = e.target.closest('[data-t]');
  if (!b || b.disabled) return;
  const before = timer();
  s.pref = +b.dataset.t;
  if (timer() === before) return paint();
  if (!s.begun) {
    s.left = timer();
    s.say = timer() ? `Shifts now last ${fmt(timer())}.` : 'The clock has been taken away. Nobody will mention it.';
  } else if (!timer()) {
    // Switched off mid-shift: remember where it stopped, so switching back on cannot refill it.
    s.held = s.left;
    s.say = 'The clock has been taken away. Nobody will mention it.';
  } else if (!before) {
    if (s.held != null) {
      s.left = s.held;
      s.say = 'The clock has been returned. It remembers where it was.';
    } else {
      s.left = timer();
      s.say = `Shifts now last ${fmt(timer())}.`;
    }
  } else s.say = `From your next shift, shifts will last ${fmt(timer())}.`;
  paint();
};
$('fresh').onclick = () => open(s.level);
$('leave').onclick = () => {
  if (s.phase !== 'play' || s.done.every(Boolean)) return;
  s.phase = 'out';
  paint();
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && (s.phase === 'note' || s.phase === 'confirm')) return act('back');
  if (s.phase !== 'play' || /INPUT/.test(e.target.tagName)) return;
  const k = e.key,
    m = e.ctrlKey || e.metaKey;
  if (m) {
    if (k.toLowerCase() === 'z') {
      e.preventDefault();
      undo();
    }
    return;
  }
  if (e.altKey) return;
  // A held key repeats; a repeated digit would erase what it just placed.
  if (e.repeat && (/^[1-9]$/.test(k) || k === 'n' || k === 'N')) return;
  if (/^[1-9]$/.test(k)) put(+k);
  else if (k === 'Backspace' || k === 'Delete') {
    e.preventDefault();
    put(0);
  } else if (k === 'n' || k === 'N') {
    pencil();
  } else if (e.target.closest('#board') && k.startsWith('Arrow')) {
    e.preventDefault();
    const r = (s.sel / 9) | 0,
      c = s.sel % 9;
    go(
      k === 'ArrowUp'
        ? ((r + 8) % 9) * 9 + c
        : k === 'ArrowDown'
          ? ((r + 1) % 9) * 9 + c
          : k === 'ArrowLeft'
            ? r * 9 + ((c + 8) % 9)
            : r * 9 + ((c + 1) % 9),
    );
  }
});

// ---------- The clock ----------
setInterval(() => {
  if (
    !s ||
    !timer() ||
    !s.begun ||
    s.phase !== 'play' ||
    s.done.every(Boolean) || // the last box is flying: the file is already sorted
    document.hidden ||
    $('screen').getBoundingClientRect().bottom < 60 // the whole screen is out of view, e.g. reading the guide
  )
    return;
  if (--s.left <= 0) {
    s.left = 0;
    let n;
    do n = (Math.random() * NOTICES.length) | 0;
    while (n === s.notice && NOTICES.length > 1);
    s.notice = n;
    let h;
    do h = (Math.random() * TIMEOUT.length) | 0;
    while (h === s.timeout && TIMEOUT.length > 1);
    s.timeout = h;
    s.say = TIMEOUT[h] + '.';
    s.phase = 'fail';
    paint();
  } else {
    clock();
    if (s.left % 10 === 0) save();
  }
}, 1000);

function boot() {
  let o = null;
  try {
    o = JSON.parse(localStorage.getItem(KEY));
    localStorage.removeItem('restless-v1');
  } catch {}
  if (o?.sol?.length === 81 && o.val?.length === 81 && o.puz?.length === 81 && LEVELS[o.level]) {
    s = o;
    s.pen = false;
    if (!(s.sc >= 0 && s.fc >= 0)) {
      delete s.scary;
      delete s.friend;
      Object.assign(s, secrets(s.sol, s.puz));
    }
    if (s.done.every(Boolean)) s.phase = 'won';
  } else fresh(0, true);
  perksShown = s.perks.length;
  paint();
}
boot();
// Another tab changed the game: show its version rather than overwrite it on the next save.
addEventListener('storage', (e) => {
  if (e.key !== KEY || !e.newValue) return;
  try {
    const o = JSON.parse(e.newValue);
    if (o?.sol?.length !== 81) return;
    s = o;
    hist = [];
    perksShown = s.perks.length;
    quiet = true;
    paint();
  } finally {
    quiet = false;
  }
});
