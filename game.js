'use strict';
{
const ROUNDS = 5;
// Best scores are kept under new names because games used to be out of 20.
const MODES = {
  all: { name: 'All of History', best: 'best25', recent: 'recent', has: () => true },
  today: { name: 'Today Mode', best: 'best25.today', recent: 'recent.today', has: c => c.today }
};
const KINDS = ['Little-known fact', 'Specs', 'Photo', 'Generation', 'Socket'];
const CLUES = KINDS.length, PHOTO = KINDS.indexOf('Photo');
const plural = n => n + (n === 1 ? ' point' : ' points');

const NAMES = [...CPUS, ...DECOYS].map(c => ({ name: c.name, maker: c.maker, today: c.today, key: squash(c.maker + c.name + ' ' + (c.aka || '')) }))
  .sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }));

function squash(s) { return s.toLowerCase().replace(/[^a-z0-9]/g, ''); }
function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- game state ---------- */

let mode = MODES.all, LIST = NAMES;
let at = 'start'; // the screen showing
const from = { land: 'start', me: 'start' }; // where Computerland and the player card were opened from
let game, picked = null, active = -1, shown = [];

function deal() {
  // Chips from recent games go to the back of the queue so replays stay fresh.
  const pool = CPUS.filter(mode.has), recent = store.get(mode.recent, []);
  const fresh = shuffle(pool.filter(c => !recent.includes(c.id)));
  const stale = pool.filter(c => recent.includes(c.id)).sort((a, b) => recent.indexOf(a.id) - recent.indexOf(b.id));
  const hand = [...fresh, ...stale].slice(0, ROUNDS);
  const ids = hand.map(c => c.id);
  store.set(mode.recent, [...recent.filter(id => !ids.includes(id)), ...ids].slice(-Math.max(ROUNDS, pool.length - ROUNDS * 2)));
  return hand;
}

function show(id) {
  at = id;
  for (const s of ['start', 'game', 'end', 'land', 'me']) $(s).hidden = s !== id;
  $('bar').hidden = id === 'start';
  $('bar').classList.toggle('shop', id === 'land' || id === 'me');
  if (id === 'start') drawBests();
  scrollTo(0, 0);
}

function drawBests() {
  for (const b of document.querySelectorAll('[data-best]')) {
    const best = store.get(MODES[b.dataset.best].best, null);
    b.textContent = best === null ? '' : `Best so far: ${best} out of ${ROUNDS * CLUES}`;
  }
}

const goHome = () => show('start');

// Open Computerland ('land') or the player card ('me'), remembering the way back.
function openPage(id) {
  if (at === id) return;
  if (from[at] !== id) from[id] = at;
  (id === 'land' ? Computerland : Player).open();
  $(id + 'Back').textContent = { start: 'Back to the quiz', game: 'Back to your game', end: 'Back to your score', land: 'Back to Computerland', me: 'Back to your player card' }[from[id]];
  show(id);
  $(id + 'Title').focus({ preventScroll: true });
}

function newGame(m = mode) {
  mode = m;
  LIST = NAMES.filter(mode.has);
  $('modeName').textContent = mode.name;
  $('mystery').setAttribute('href', mode === MODES.today ? '#newchip' : '#oldchip');
  game = { hand: deal(), log: [], clue: 0, done: false };
  show('game');
  startRound();
}

const total = () => game.log.reduce((n, r) => n + r.pts, 0);

function drawBar() {
  $('roundNo').textContent = `Round ${Math.min(game.log.length + (game.done ? 0 : 1), ROUNDS)} of ${ROUNDS}`;
  $('score').textContent = plural(total());
  $('slots').replaceChildren(...game.hand.map((_, i) => {
    const r = game.log[i], now = i === game.log.length && !game.done;
    return el('li', { className: r ? (r.pts ? 'won' : 'lost') : now ? 'now' : '', textContent: r ? r.pts : i + 1 });
  }));
}

function startRound() {
  const cpu = game.hand[game.log.length];
  game.cpu = cpu; game.clue = 0; game.done = false;
  for (const v of 'qa') new Image().src = cpu.img + v + '.webp'; // ready before they are needed
  $('game').classList.remove('done');
  $('result').hidden = true;
  $('guess').hidden = false;
  $('photo').hidden = true;
  $('photo').removeAttribute('src');
  $('credit').textContent = '';
  $('shutter').classList.remove('open');
  $('window').classList.add('shut');
  $('worth').hidden = false;
  clearPick('');
  $('hint').textContent = '';
  $('gameTitle').textContent = `Round ${game.log.length + 1} of ${ROUNDS}`;
  drawBar();
  drawClues();
  scrollTo(0, 0);
  $('gameTitle').focus({ preventScroll: true });
}

function drawClues() {
  const { cpu, clue, done } = game;
  const text = [cpu.fact, cpu.specs, done ? 'With the name uncovered.' : 'The model name is covered up. Do you know the chip by sight?', cpu.gen, cpu.socket];
  $('clues').replaceChildren(...KINDS.map((kind, i) => {
    const open = done || i <= clue;
    const li = el('li', { className: open ? (i === clue && !done ? 'now' : '') : 'off' });
    li.append(el('span', { className: 'pts', textContent: CLUES - i }),
      el('div', {}, el('h3', { textContent: kind }), ...(open ? [el('p', { textContent: text[i] })] : [])));
    return li;
  }));
  $('worth').textContent = `Worth ${plural(CLUES - clue)}`;
  $('more').textContent = clue < CLUES - 1 ? 'Show next clue' : 'Give up';
  if ((clue >= PHOTO || done) && !$('shutter').classList.contains('open')) openWindow();
}

function openWindow() {
  setPhoto(game.done);
  $('window').classList.remove('shut');
  $('shutter').classList.add('open');
}

function setPhoto(reveal) {
  const c = game.cpu, img = $('photo');
  img.src = c.img + (reveal ? 'a' : 'q') + '.webp';
  img.alt = reveal ? `${c.name}, uncovered` : c.alt;
  img.hidden = false;
}

function creditLine(c, withName) {
  const s = el('span');
  s.append(withName ? c.name + ': ' : 'Photo: ');
  s.append(el('a', { href: c.credit.page, target: '_blank', rel: 'noopener', textContent: c.credit.by }), ', ');
  s.append(c.credit.url
    ? el('a', { href: c.credit.url, target: '_blank', rel: 'noopener', textContent: c.credit.licence })
    : c.credit.licence);
  return s;
}

function finish(guess) {
  const c = game.cpu, win = guess === c.name, pts = win ? CLUES - game.clue : 0;
  game.done = true;
  game.log.push({ cpu: c, guess, pts, clue: game.clue });
  closeList();
  drawClues();
  setPhoto(true);
  $('credit').replaceChildren(creditLine(c));
  $('worth').hidden = true;
  $('guess').hidden = true;
  $('result').hidden = false;
  $('game').classList.add('done');
  $('result').classList.toggle('win', win);
  $('prize').textContent = win ? '+' + pts : '0';
  if (win) confetti($('result'), pts * 14);
  $('haul').hidden = !win;
  if (win) {
    const fresh = Computerland.win(c, pts);
    $('haulLine').textContent = `${count(pts, 'coin')} earned. ${fresh ? 'The chip is yours for your PC.' : 'You already have this chip.'}`;
  }
  $('verdict').textContent = win ? `Correct, ${plural(pts)}` : guess ? 'Wrong chip' : 'No points';
  $('answer').textContent = win ? `${c.name}, ${c.year}` : `It was the ${c.name}, ${c.year}.`;
  $('after').textContent = (!win && guess ? `You said ${guess}. ` : '') + (c.after || '');
  $('next').textContent = game.log.length < ROUNDS ? 'Next chip' : 'See your score';
  drawBar();
  $('verdict').focus({ preventScroll: true });
  if (innerWidth <= 780) scrollTo(0, 0);
}

function endGame() {
  const t = total(), max = ROUNDS * CLUES, old = store.get(mode.best, null);
  if (old === null || t > old) store.set(mode.best, t);
  $('endTitle').textContent = `${t}/${max}`;
  const verdict = t >= 21 ? 'You have definitely lapped a heat spreader.'
    : t >= 15 ? 'You clearly read the spec sheet before buying.'
    : t >= 9 ? 'Solid. You have built a PC or two.'
    : t >= 1 ? 'A start. Try holding out for the photo.'
    : 'No points this time. The socket clue is there for a reason.';
  $('endLine').textContent = verdict + (old === null ? '' : t > old ? ` A new best, up from ${old}.` : ` Your best is ${old}.`);
  $('recap').replaceChildren(...game.log.map(r => el('li', {},
    el('img', { src: r.cpu.img + 'a.webp', alt: '', loading: 'lazy' }),
    el('div', {}, el('b', { textContent: r.cpu.name }),
      el('span', { textContent: r.pts ? `Got it on clue ${r.clue + 1}` : r.guess ? `You said ${r.guess}` : 'Gave up' })),
    el('span', { className: 'pts' + (r.pts ? '' : ' nil'), textContent: r.pts }))));
  $('earned').textContent = t ? `You earned ${count(t, 'coin')}.` : 'Right answers earn coins for Computerland.';
  $('copied').textContent = '';
  $('swap').textContent = `Play ${other().name}`;
  show('end');
  $('endTitle').focus({ preventScroll: true });
}

const other = () => mode === MODES.all ? MODES.today : MODES.all;

async function copyResult() {
  const text = `Guess CPU, ${mode.name}: ${total()}/${ROUNDS * CLUES}\nRound by round: ${game.log.map(r => r.pts).join(', ')}\n${location.origin + location.pathname}`;
  try { await navigator.clipboard.writeText(text); $('copied').textContent = 'Copied.'; }
  catch { $('copied').textContent = text; }
}

/* ---------- guess box ---------- */

function search(q) {
  const words = q.toLowerCase().split(/\s+/).map(squash).filter(Boolean), whole = squash(q);
  if (!whole) return LIST;
  return LIST.filter(c => c.key.includes(whole) || words.every(w => c.key.includes(w)));
}

function drawList() {
  const q = $('q').value;
  shown = search(q);
  active = shown.length && q.trim() ? 0 : -1;
  $('opts').replaceChildren(...shown.map((c, i) => {
    const li = el('li', { id: 'o' + i, textContent: c.name });
    li.setAttribute('role', 'option');
    li.append(el('small', { textContent: c.maker }));
    return li;
  }));
  const open = shown.length > 0;
  $('opts').hidden = !open;
  $('opts').scrollTop = 0;
  placeList();
  $('q').setAttribute('aria-expanded', open);
  $('hint').textContent = open ? '' : 'Nothing in the list matches that.';
  mark();
}

// Open upwards when there is more room above the box than below it.
function placeList() {
  const box = $('q').getBoundingClientRect(), high = window.visualViewport?.height ?? innerHeight;
  const below = high - box.bottom - 16, above = box.top - 16, up = below < 200 && above > below;
  $('opts').classList.toggle('up', up);
  $('opts').style.maxHeight = Math.max(132, Math.min(320, up ? above : below)) + 'px';
}

function mark() {
  [...$('opts').children].forEach((li, i) => li.setAttribute('aria-selected', i === active));
  const on = $('opts').children[active];
  if (on) { $('q').setAttribute('aria-activedescendant', on.id); on.scrollIntoView({ block: 'nearest' }); }
  else $('q').removeAttribute('aria-activedescendant');
}

function closeList() {
  $('opts').hidden = true;
  active = -1;
  $('q').setAttribute('aria-expanded', false);
  $('q').removeAttribute('aria-activedescendant');
}

function choose(i) {
  picked = shown[i].name;
  $('q').value = picked;
  $('hint').textContent = `Ready to lock in for ${plural(CLUES - game.clue)}.`;
  closeList();
}

function clearPick(v) { picked = null; $('q').value = v; closeList(); }

$('q').addEventListener('input', () => { picked = null; drawList(); });
$('q').addEventListener('focus', () => { if (!picked) drawList(); });
$('q').addEventListener('click', () => { if ($('opts').hidden && !picked) drawList(); });
$('q').addEventListener('blur', closeList);
$('q').addEventListener('keydown', e => {
  const open = !$('opts').hidden;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (!open) return drawList();
    const n = shown.length, d = e.key === 'ArrowDown' ? 1 : -1;
    active = active < 0 ? (d > 0 ? 0 : n - 1) : (active + d + n) % n;
    mark();
  } else if (e.key === 'Escape' && open) { e.preventDefault(); closeList(); }
  else if (e.key === 'Enter' && open && active >= 0) { e.preventDefault(); choose(active); }
});
$('opts').addEventListener('pointerdown', e => e.preventDefault()); // keep focus in the box
$('opts').addEventListener('mousedown', e => e.preventDefault());
$('opts').addEventListener('click', e => {
  const li = e.target.closest('li');
  if (li) choose([...$('opts').children].indexOf(li));
});

$('guess').addEventListener('submit', e => {
  e.preventDefault();
  if (game.done) return;
  const exact = LIST.find(c => squash(c.name) === squash($('q').value));
  const name = picked || (exact && exact.name);
  if (!name) {
    $('q').focus();
    $('hint').textContent = 'Pick a processor from the list first.';
    return;
  }
  finish(name);
});
$('more').addEventListener('click', () => {
  if (game.clue >= CLUES - 1) return finish(null);
  game.clue++;
  drawClues();
  if (innerWidth <= 780) (game.clue === PHOTO ? $('window') : $('clues').children[game.clue]).scrollIntoView({ block: 'nearest' });
  if (picked) $('hint').textContent = `Ready to lock in for ${plural(CLUES - game.clue)}.`;
});
$('next').addEventListener('click', () => game.log.length < ROUNDS ? startRound() : endGame());
for (const b of document.querySelectorAll('[data-mode]')) b.addEventListener('click', () => newGame(MODES[b.dataset.mode]));
$('again').addEventListener('click', () => newGame());
$('swap').addEventListener('click', () => newGame(other()));
$('home').addEventListener('click', goHome);
for (const b of document.querySelectorAll('[data-land]')) b.addEventListener('click', () => openPage('land'));
for (const b of document.querySelectorAll('[data-me]')) b.addEventListener('click', () => openPage('me'));
for (const id of ['land', 'me']) $(id + 'Back').addEventListener('click', () => from[id] in from ? openPage(from[id]) : show(from[id]));
$('copy').addEventListener('click', copyResult);

/* ---------- page furniture ---------- */

for (const t of document.querySelectorAll('[data-count]')) t.textContent = CPUS.filter(MODES[t.dataset.count].has).length;
$('credits').append(...CPUS.map(c => el('li', {}, creditLine(c, true))));
Computerland.drawPurse();
Player.draw();
goHome();
}
