'use strict';
// The player's name and picture, and the save code that carries everything to another device.

const FACES = (() => {
  const eyes = '<ellipse cx="40" cy="46" rx="4.500" ry="6"/><ellipse cx="60" cy="46" rx="4.500" ry="6"/>';
  const line = d => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`;
  const cheeks = '<circle cx="32" cy="57" r="4.500" fill="#ff8f8f" opacity=".75"/><circle cx="68" cy="57" r="4.500" fill="#ff8f8f" opacity=".75"/>';
  const pins = (fill, n, from, step) => `<path stroke="${fill}" stroke-width="4" stroke-linecap="round" d="${Array.from({ length: n }, (_, i) => { const a = from + i * step; return `M${a} 5v90M5 ${a}h90`; }).join('')}"/>`;
  const face = (ink, art) => `<g fill="${ink}" color="${ink}">${art}</g>`;
  const dots = [13, 24.6, 36.2, 47.8, 59.4, 71, 82.6].map(a => `<circle cx="${a + 2}" cy="11.500" r="2.200"/><circle cx="${a + 2}" cy="88.500" r="2.200"/><circle cx="11.500" cy="${a + 2}" r="2.200"/><circle cx="88.500" cy="${a + 2}" r="2.200"/>`).join('');
  return [
    { id: 'gold', name: 'Gold chip, smiling', art: `<path d="M12 5h76l7 7v76l-7 7H12l-7-7V12z" fill="#7d6a8c"/><g fill="#e9c25a">${dots}</g><rect x="19" y="19" width="62" height="62" rx="3" fill="url(#gold)"/><path d="M19 22q0-3 3-3h36L19 58z" fill="#fff" opacity=".35"/>${cheeks}${face('#3b2604', eyes + line('M38 60Q50 72 62 60'))}` },
    { id: 'silver', name: 'Silver chip, laughing', art: `<rect x="5" y="5" width="90" height="90" rx="4" fill="#0c5d68"/><path d="M5 9q0-4 4-4h12L5 21z" fill="#ffd97a"/><path d="M18 11h15v8h11v-8h12v8h11v-8h15q7 0 7 7v15h-8v11h8v12h-8v11h8v15q0 7-7 7H67v-8H56v8H44v-8H33v8H18q-7 0-7-7V67h8V56h-8V44h8V33h-8V18q0-7 7-7z" fill="url(#steel)"/>${cheeks}${face('#0a1a5c', line('M34 47q5-8 11 0') + line('M55 47q5-8 11 0') + '<path d="M36 57h28q-1 16-14 16T36 57z"/><path d="M42 68q8-6 16 0-3 5-8 5t-8-5z" fill="#ff6b5a"/>')}` },
    { id: 'black', name: 'Black chip, winking', art: `${pins('#c3cad6', 8, 22, 8)}<rect x="12" y="12" width="76" height="76" rx="6" fill="#20242f"/><path d="M12 18q0-6 6-6h40L12 58z" fill="#fff" opacity=".1"/><circle cx="21" cy="21" r="3.500" fill="#59627a"/>${cheeks}${face('#fff', '<ellipse cx="40" cy="46" rx="4.500" ry="6"/>' + line('M54 47h12') + line('M38 60Q50 72 62 60'))}` },
    { id: 'green', name: 'Green chip, sticking its tongue out', art: `<rect x="5" y="5" width="90" height="90" rx="4" fill="#2f9a55"/><path d="M14 30V14h16M86 70v16H70M14 70v16h16M86 30V14H70" fill="none" stroke="#9be8b4" stroke-width="3"/><g fill="#ffd97a"><path d="M40 10h4v6h-4zM48 10h4v6h-4zM56 10h4v6h-4zM40 84h4v6h-4zM48 84h4v6h-4zM56 84h4v6h-4zM10 40h6v4h-6zM10 48h6v4h-6zM10 56h6v4h-6zM84 40h6v4h-6zM84 48h6v4h-6zM84 56h6v4h-6z"/></g><rect x="21" y="21" width="58" height="58" rx="5" fill="#ffe14d"/>${cheeks}${face('#1b3d22', eyes + line('M37 59q13 8 26 0') + '<path d="M50 63.500h10v5q0 6-5 6t-5-6z" fill="#ff5a5a"/>')}` },
    { id: 'red', name: 'Red chip in sunglasses', art: `${pins('#ffd97a', 6, 20, 12)}<rect x="11" y="11" width="78" height="78" rx="12" fill="url(#red)"/><path d="M11 23q0-12 12-12h36L11 59z" fill="#fff" opacity=".2"/>${face('#10131c', '<path d="M22 38h56v4q0 15-13 15-11 0-13-12h-4q-2 12-13 12-13 0-13-15z"/><path d="M28 42h8l-6 8q-2-3-2-8zM58 42h8l-6 8q-2-3-2-8z" fill="#7df3ff"/>')}${face('#fff', line('M38 66q14 9 24-3'))}` },
    { id: 'foil', name: 'Rainbow chip, delighted', art: `<rect x="5" y="5" width="90" height="90" rx="10" fill="#0a1a5c"/><rect x="11" y="11" width="78" height="78" rx="6" fill="url(#foil)"/><path d="M37 11v78M63 11v78M11 37h78M11 63h78" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>${cheeks}${face('#0a1a5c', '<ellipse cx="39" cy="45" rx="7" ry="8.500"/><ellipse cx="61" cy="45" rx="7" ry="8.500"/><circle cx="41.500" cy="42" r="2.600" fill="#fff"/><circle cx="63.500" cy="42" r="2.600" fill="#fff"/><path d="M40 59h20q0 13-10 13T40 59z"/>')}` }
  ];
})();

const Player = (() => {
  const LONGEST = 16;
  const tidy = s => [...String(s).replace(/\s+/g, ' ').trim()].slice(0, LONGEST).join('');
  const faceOf = id => FACES.find(f => f.id === id) || FACES[0];
  const picture = id => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${faceOf(id).art}</svg>`;
  const saved = store.get('player', {});
  let name = tidy(saved.name || ''), face = faceOf(saved.face).id, found = null;

  const keep = () => { store.set('player', { name, face }); draw(); };

  function draw() {
    for (const e of document.querySelectorAll('[data-face]')) e.innerHTML = picture(face);
    for (const e of document.querySelectorAll('[data-name]')) e.textContent = name || e.dataset.name;
    $('meBtn').setAttribute('aria-label', `${name || 'Player'}: player card and save code`);
    const { coins, won, parts } = Computerland.totals();
    $('stats').replaceChildren(...[['Coins', coins], ['Chips won', `${won} of ${CPUS.length}`], ['Parts bought', parts]].map(([k, v]) => el('div', {}, el('dt', { textContent: k }), el('dd', { textContent: v }))));
  }

  /* ---------- save codes ----------
     GCPU-<data>.<check>, where the data is a list packed as base64 and the check catches a code that was cut short. */

  const check = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(36).padStart(7, '0').slice(-6); };
  const pack = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unpack = s => new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));

  function makeCode() {
    const data = pack(JSON.stringify([1, name, face, store.get('best25', null), store.get('best25.today', null), ...Computerland.dump()]));
    return `GCPU-${data}.${check(data)}`;
  }

  // Returns the saved game, or a sentence saying what is wrong with the code.
  function readCode(text) {
    const m = text.replace(/\s+/g, '').match(/GCPU-([\w-]+)\.([0-9a-z]{6})/);
    if (!m) return /GCPU-/.test(text) ? 'The end of that code is missing. Copy the whole thing and try again.' : 'That is not a save code. They start with GCPU-.';
    if (check(m[1]) !== m[2]) return 'Part of that code is missing or has changed. Copy the whole thing and try again.';
    try {
      const [version, n, f, best, bestToday, ...land] = JSON.parse(unpack(m[1]));
      if (version !== 1) return 'That code comes from a newer version of the game. Refresh this page and try again.';
      const score = x => Number.isInteger(x) && x >= 0 && x <= 25 ? x : null;
      return { name: tidy(n), face: faceOf(f).id, best: score(best), bestToday: score(bestToday), land: Computerland.read(land) };
    } catch { return 'That code could not be read.'; }
  }

  const summary = (who, coins, chips, parts) => `${who || 'No name'}: ${count(coins, 'coin')}, ${count(chips, 'chip')} and ${count(parts, 'part')}`;

  function showFound(f) {
    found = f;
    $('found').hidden = !f;
    if (!f) return;
    const now = Computerland.totals();
    $('foundFace').innerHTML = picture(f.face);
    $('foundLine').textContent = summary(f.name, f.land.coins, f.land.won.length, f.land.owned.length) + '.';
    $('foundWarn').textContent = now.won || now.coins || now.parts
      ? `Loading it replaces what is on this device (${summary(name, now.coins, now.won, now.parts)}).` : 'There is nothing on this device to lose.';
  }

  $('nameBox').addEventListener('input', () => { name = tidy($('nameBox').value); keep(); $('codeBox').value = makeCode(); });
  $('nameBox').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });
  $('faces').append(...FACES.map(f => {
    const input = el('input', { type: 'radio', name: 'face', value: f.id, className: 'sr' });
    input.setAttribute('aria-label', f.name);
    input.addEventListener('change', () => { face = f.id; keep(); $('codeBox').value = makeCode(); });
    return el('label', { title: f.name }, input, el('span', { innerHTML: picture(f.id) }));
  }));

  $('copyCode').addEventListener('click', async () => {
    $('codeBox').value = makeCode();
    try { await navigator.clipboard.writeText($('codeBox').value); $('codeSay').textContent = 'Copied. Paste it into this page on your other device.'; }
    catch { $('codeBox').focus(); $('codeBox').select(); $('codeSay').textContent = 'Press copy on your keyboard or phone. The code is selected.'; }
  });
  $('codeBox').addEventListener('focus', () => $('codeBox').select());

  $('loadForm').addEventListener('submit', e => {
    e.preventDefault();
    const r = readCode($('pasteBox').value);
    $('loadSay').textContent = typeof r === 'string' ? r : '';
    showFound(typeof r === 'string' ? null : r);
    if (found) $('loadIt').focus();
  });
  $('pasteBox').addEventListener('input', () => { showFound(null); $('loadSay').textContent = ''; });
  $('loadNo').addEventListener('click', () => { showFound(null); $('pasteBox').focus(); });
  $('loadIt').addEventListener('click', () => {
    if (!found) return;
    ({ name, face } = found);
    store.set('best25', found.best);
    store.set('best25.today', found.bestToday);
    Computerland.restore(found.land);
    keep();
    open();
    $('loadSay').textContent = `Loaded. Welcome back${name ? ', ' + name : ''}.`;
    $('meTitle').focus({ preventScroll: true });
  });

  function open() {
    $('nameBox').value = name;
    for (const i of document.getElementsByName('face')) i.checked = i.value === face;
    $('codeBox').value = makeCode();
    $('pasteBox').value = $('codeSay').textContent = $('loadSay').textContent = '';
    showFound(null);
    draw();
  }

  return { open, draw, get name() { return name; } };
})();
