'use strict';
// Computerland: coins and chips come from the quiz, every other part is bought here.
const Computerland = (() => {
  const CASELESS = '<rect x="390" y="80" width="340" height="410" rx="8" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>';
  const GAPS = { board: [414, 104, 182, 228, 92], cooler: [462, 142, 62, 62], memory: [544, 112, 36, 118], graphics: [416, 252, 184, 50], storage: [622, 338, 82, 62], power: [412, 418, 130, 54], monitor: [64, 204, 272, 168] };
  const NEEDED = SLOTS.filter(s => !s.extra);
  const chips = new Map(CPUS.map(c => [c.id, c]));
  const part = (slot, id) => slot.parts.find(p => p.id === id);
  const slotOf = id => SLOTS.find(s => s.id === id);

  let coins = store.get('coins', 0), won = store.get('won', []).filter(id => chips.has(id)), owned = store.get('owned', []);
  let fit = store.get('build', {}), tab = 'chip', on = store.get('on', false);
  let wanted = null; // a chip the player went to buy a board for
  if (!won.includes(fit.chip)) { delete fit.chip; on = false; }

  // Jeff Parkin runs the shop. One line for each shelf, shown until something happens.
  const JEFF = {
    chip: () => won.length ? 'Pick the chip you want to build around. I will tell you which board it needs.' : 'I cannot sell you a chip. Win one in the quiz and bring it here.',
    board: 'Match the board to the chip. If you force it the pins bend, and I have to fill in a form.',
    cooler: 'Every chip needs one. The bigger ones are quieter.',
    memory: 'Buy what you can afford. Your web browser will use the rest.',
    graphics: 'The big one does fit. I measured it twice.',
    storage: 'Whichever one you buy, back it up.',
    power: 'The cheap one is fine for a basic PC. I have one at home.',
    case: 'Everything goes in here. I have tested the lights and they do not make it faster.',
    monitor: 'You can manage without one, but you will be guessing.',
    keys: 'No drinks near the keyboard, please.',
    desk: 'The duck is staff. The cat came with the building.'
  };
  const tip = () => { const t = JEFF[tab]; return typeof t === 'function' ? t() : t; };
  const look = id => { tab = id; say(tip()); draw(); };

  const save = () => { store.set('coins', coins); store.set('won', won); store.set('owned', owned); store.set('build', fit); store.set('on', on); drawPurse(); };
  // Whole names only, so that Socket 7 does not match Socket 754 or AM3 match AM3+.
  const fitsBoard = (b, c) => b.fits === 'all' || b.fits.some(s => c.socket.startsWith(s) && !/[\w+-]/.test(c.socket[s.length] || ' '));
  const boardFor = c => slotOf('board').parts.find(b => b.id !== 'any' && fitsBoard(b, c));
  const inUse = (slot, id) => slot.many ? (fit[slot.id] || []).includes(id) : fit[slot.id] === id;
  const filled = slot => slot.many ? (fit[slot.id] || []).length > 0 : !!fit[slot.id];
  const missing = () => NEEDED.filter(s => !fit[s.id]);

  function drawPurse() {
    for (const e of document.querySelectorAll('[data-coins]')) e.textContent = coins;
    $('landLine').textContent = won.length ? `${count(coins, 'coin')} to spend, ${count(won.length, 'chip')} won.` : 'Spend your coins on parts for your own PC.';
    $('purse').setAttribute('aria-label', `Computerland, you have ${count(coins, 'coin')}`);
  }

  // Called by the quiz for every right answer. Returns true if the chip is new to the player.
  function win(cpu, pts) {
    const fresh = !won.includes(cpu.id);
    coins += pts;
    if (fresh) won.unshift(cpu.id);
    save();
    return fresh;
  }

  /* ---------- the picture ---------- */

  const artOf = (p, c) => typeof p.art === 'function' ? p.art(c) : p.art;
  const gap = id => { const [x, y, w, h, drop = 0] = GAPS[id]; return `<g class="gap"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><path d="M${x + w / 2 - 9} ${y + h / 2 + drop}h18M${x + w / 2} ${y + h / 2 + drop - 9}v18"/></g>`; };

  function screen([x, y, w, h], c) {
    if (!on) return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#060a1e"/><path d="M${x} ${y}h${w * .5}L${x} ${y + h * .8}z" fill="#fff" opacity=".06"/>`;
    const size = Math.min(34, w * .86 / (c.name.length * .56));
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#desktop)"/><rect x="${x}" y="${y + h - 14}" width="${w}" height="14" fill="#0a1a5c"/><rect x="${x + 4}" y="${y + h - 11}" width="26" height="8" rx="2" fill="#ffd400"/>
      <text class="t" x="${x + w / 2}" y="${y + h * .47}" font-size="${size.toFixed(1)}" text-anchor="middle" fill="#fff">${c.name}</text><text class="t" x="${x + w / 2}" y="${y + h * .47 + 27}" font-size="19" text-anchor="middle" fill="#ffd400">up and running</text>`;
  }

  function drawScene() {
    const c = chips.get(fit.chip), got = id => fit[id] && part(slotOf(id), fit[id]);
    const box = got('case'), monitor = got('monitor'), extras = slotOf('desk').parts.filter(p => inUse(slotOf('desk'), p.id));
    const layer = id => got(id) ? artOf(got(id), c) : gap(id);
    const sticker = c ? `<g transform="translate(638 444) rotate(-3)"><rect x="-64" y="-20" width="128" height="40" rx="5" fill="url(#steel)" stroke="#fff" stroke-width="1.5"/><text class="t" x="0" y="-5" font-size="10" text-anchor="middle" fill="#0b34c9">powered by</text><text class="t" x="0" y="12" font-size="${Math.min(17, 116 / (c.name.length * .57)).toFixed(1)}" text-anchor="middle" fill="#d92a13">${c.name}</text></g>` : '';
    const socketed = c && fit.board && !fit.cooler ? `<use href="#${boardFor(c).id === 'retro' ? 'oldchip' : 'newchip'}" x="468" y="148" width="50" height="50"/>` : '';
    $('scene').innerHTML = `<defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f8cff"/><stop offset="1" stop-color="#8fb0ff"/></linearGradient>
        <pattern id="pegs" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="14" cy="14" r="2.600" fill="#2f5fe6" opacity=".5"/></pattern>
        <linearGradient id="desktop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f55f5"/><stop offset="1" stop-color="#08269c"/></linearGradient>
        <linearGradient id="halo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9ed2" stop-opacity="0"/><stop offset="1" stop-color="#ff9ed2" stop-opacity=".75"/></linearGradient></defs>
      <rect width="820" height="560" fill="url(#wall)"/><rect width="820" height="466" fill="url(#pegs)"/>
      ${extras.filter(p => p.back).map(p => p.art).join('')}
      <rect y="468" width="820" height="78" fill="#f2bd72"/><path d="M0 468h820v4H0z" fill="#ffdca6"/><rect y="546" width="820" height="14" fill="#b87a32"/>
      <path d="M396 496h348l26 16H420zM120 488h170l14 8H130z" fill="#a8691f" opacity=".35"/>
      ${monitor ? monitor.art + screen(monitor.screen, c) : gap('monitor')}
      ${box ? box.art.back : CASELESS}${layer('board')}${socketed}${fit.cooler || !fit.board || !c ? layer('cooler') : ''}${layer('memory')}${layer('storage')}${layer('graphics')}
      ${box ? box.art.front : ''}${layer('power')}${box ? box.art.glass : ''}${box ? sticker : ''}
      ${got('keys') ? got('keys').art : ''}${extras.filter(p => !p.back).map(p => p.id === 'x4' && !box ? `<g transform="translate(0 412)">${p.art}</g>` : p.art).join('')}`;
    $('scene').classList.toggle('on', on);
  }

  function thumb(slot, p) {
    const art = slot.id === 'case' ? p.art.back + p.art.front + p.art.glass : artOf(p, chips.get(fit.chip)) + (p.screen ? `<rect x="${p.screen[0]}" y="${p.screen[1]}" width="${p.screen[2]}" height="${p.screen[3]}" fill="url(#desktop)"/>` : '');
    return `<svg class="on" viewBox="${p.view || slot.view}" aria-hidden="true" focusable="false">${art}</svg>`;
  }

  /* ---------- the shop ---------- */

  function draw() {
    drawScene();
    const need = missing(), lower = s => s.name.toLowerCase();
    $('power').hidden = need.length > 0;
    $('power').textContent = on ? 'Switch it off' : 'Switch it on';
    $('buildLine').textContent = !need.length ? (on ? `Your ${chips.get(fit.chip).name} PC is running.${fit.monitor ? '' : ' A monitor would let you see it.'}` : 'Every part is in. Switch it on.')
      : `${NEEDED.length - need.length} of ${NEEDED.length} parts fitted. Still needed: ${need.map(lower).join(', ')}.`;
    $('tabs').replaceChildren(...SLOTS.map(s => {
      const b = el('button', { type: 'button', textContent: s.name, className: filled(s) ? 'has' : '' });
      b.setAttribute('aria-pressed', s.id === tab);
      b.append(el('small', { textContent: filled(s) ? (s.many ? 'On the desk' : 'Fitted') : s.extra ? 'Optional' : 'Needed' }));
      b.addEventListener('click', () => { look(s.id); refocus('#tabs [aria-pressed=true]'); });
      return b;
    }));
    const slot = slotOf(tab);
    $('goods').replaceChildren(...(tab === 'chip' ? chipRows() : slot.parts.map(p => partRow(slot, p))));
    drawPurse();
  }

  const refocus = sel => document.querySelector(sel)?.focus({ preventScroll: true });
  const say = t => { $('till').textContent = t; };

  function row(pic, name, about, button) {
    const li = el('li', {}, pic, el('div', {}, el('b', { textContent: name }), el('p', { textContent: about })), button);
    return li;
  }

  function partRow(slot, p) {
    const has = owned.includes(p.id), used = inUse(slot, p.id), short = p.price - coins;
    const pic = el('span', { className: 'pic', innerHTML: thumb(slot, p) });
    const b = el('button', { type: 'button', className: 'btn' + (has ? ' alt' : '') });
    b.dataset.part = p.id;
    if (has) {
      b.textContent = used ? (slot.many ? 'Put away' : 'Fitted') : slot.many ? 'Put out' : 'Fit';
      b.disabled = used && !slot.many;
      b.setAttribute('aria-label', `${b.textContent}: ${p.name}`);
    } else {
      b.innerHTML = `<svg class="coin" aria-hidden="true" focusable="false"><use href="#coin"/></svg>${p.price}`;
      b.disabled = short > 0;
      b.setAttribute('aria-label', `Buy ${p.name} for ${count(p.price, 'coin')}`);
    }
    let about = p.about;
    if (slot.id === 'board') { const n = won.filter(id => fitsBoard(p, chips.get(id))).length; about += n ? ` Fits ${n} of your ${count(won.length, 'chip')}.` : won.length ? ' Fits none of your chips yet.' : ''; }
    const li = row(pic, p.name, about, b);
    if (used) li.className = 'used';
    if (!has && short > 0) li.querySelector('div').append(el('p', { className: 'short', textContent: `${count(short, 'more coin')} needed` }));
    b.addEventListener('click', () => {
      if (!owned.includes(p.id)) {
        if (coins < p.price) return;
        coins -= p.price;
        owned.push(p.id);
        say(`Sold. One ${p.name}. You have ${count(coins, 'coin')} left.`);
        use(slot, p, true, true);
      } else use(slot, p, !inUse(slot, p.id));
      changed(`[data-part="${p.id}"]`);
    });
    return li;
  }

  // Put a part in the PC (or on the desk). A board that cannot take the fitted chip sends the chip back to the tray.
  function use(slot, p, yes, bought = false) {
    if (slot.many) { if (!bought) say(`${p.name} ${yes ? 'back on the desk' : 'put away'}.`); fit[slot.id] = (fit[slot.id] || []).filter(id => id !== p.id).concat(yes ? p.id : []); return; }
    if (!bought) say(`${p.name} fitted.`);
    fit[slot.id] = p.id;
    if (slot.id !== 'board') return;
    const c = chips.get(fit.chip), goal = chips.get(wanted);
    wanted = null;
    if (c && fitsBoard(p, c) && !goal) return;
    const next = goal && fitsBoard(p, goal) ? goal : c && fitsBoard(p, c) ? c : won.map(id => chips.get(id)).find(x => fitsBoard(p, x));
    if (next) { fit.chip = next.id; say(`${p.name} fitted, with your ${next.name} in it.`); }
    else if (c) { delete fit.chip; say(`${p.name} fitted. It does not take the ${c.name}, so that chip is back in your tray.`); }
  }

  function chipRows() {
    if (!won.length) return [el('li', { className: 'none' }, el('p', { textContent: 'Chips are not for sale. Name one correctly in the quiz and it is yours, whichever clue you got it on.' }))];
    return won.map(id => {
      const c = chips.get(id), used = fit.chip === id, board = boardFor(c);
      const mine = slotOf('board').parts.filter(b => owned.includes(b.id) && fitsBoard(b, c));
      const b = el('button', { type: 'button', className: 'btn alt', textContent: used ? 'Fitted' : mine.length ? 'Fit' : 'Get a board', disabled: used });
      b.dataset.chip = id;
      b.setAttribute('aria-label', `${b.textContent}: ${c.name}`);
      b.addEventListener('click', () => {
        if (!mine.length) { tab = 'board'; wanted = id; say(`The ${c.name} needs the ${board.name}.`); draw(); refocus(`[data-part="${board.id}"]`); return; }
        if (!mine.some(m => m.id === fit.board)) { fit.board = mine[0].id; say(`${c.name} fitted, and the ${mine[0].name} with it.`); }
        else say(`${c.name} fitted.`);
        fit.chip = id;
        changed(`[data-chip="${id}"]`);
      });
      const li = row(el('span', { className: 'pic' }, el('img', { src: c.img + 'a.webp', alt: '', loading: 'lazy' })), c.name, `${c.year}. Goes in the ${board.name}.`, b);
      if (used) li.className = 'used';
      return li;
    });
  }

  function changed(focus) {
    if (missing().length) on = false;
    save();
    draw();
    const b = document.querySelector(focus);
    (b && !b.disabled ? b : document.querySelector('#tabs [aria-pressed=true]')).focus({ preventScroll: true });
  }

  $('power').addEventListener('click', () => {
    on = !on;
    save();
    draw();
    say(on ? 'It started first time. I am writing that down.' : 'Off and on again. That fixes most things.');
    if (on) confetti($('scene'), 60);
  });

  // Pressing part of the picture opens that shelf. The tabs do the same job for keyboards.
  $('scene').addEventListener('click', e => {
    const s = $('scene').getBoundingClientRect(), x = (e.clientX - s.left) * 820 / s.width, y = (e.clientY - s.top) * 560 / s.height;
    const hit = Object.entries({ cooler: GAPS.cooler, memory: GAPS.memory, graphics: GAPS.graphics, storage: GAPS.storage, power: GAPS.power, board: GAPS.board, chip: [574, 420, 134, 50], case: [390, 80, 340, 410], keys: [84, 498, 300, 46], monitor: [10, 180, 370, 310] })
      .find(([, [l, t, w, h]]) => x >= l && x <= l + w && y >= t && y <= t + h);
    look(hit ? hit[0] : 'desk');
  });

  return {
    win, draw, drawPurse,
    open() { tab = missing()[0]?.id || tab; if (!won.length) tab = 'chip'; const hello = Player.name ? `Hello ${Player.name}. ` : ''; look(tab); say(hello + tip()); },
    totals: () => ({ coins, won: won.length, parts: owned.length }),

    // For save codes: coins, chips won as one bit per chip number, parts owned, parts in use, the fitted chip, and the power.
    dump: () => [coins, won.reduce((n, id) => n | 1n << BigInt(id), 0n).toString(36), owned.join('.'), SLOTS.filter(s => s.parts).flatMap(s => fit[s.id] || []).join('.'), fit.chip || '', on ? 1 : 0],
    // Turns that list back into a game, leaving out anything this version does not know.
    read([c, bits, have, used, chip, power]) {
      let n = 0n;
      for (const d of String(bits)) { const v = parseInt(d, 36); if (Number.isNaN(v)) throw Error('bits'); n = n * 36n + BigInt(v); }
      const s = { coins: Number.isInteger(c) && c > 0 ? Math.min(c, 99999) : 0, won: CPUS.filter(x => n >> BigInt(x.id) & 1n).map(x => x.id).reverse(), fit: {} };
      const sold = SLOTS.flatMap(x => x.parts || []).map(p => p.id), got = new Set(String(have).split('.')), inUse = new Set(String(used).split('.'));
      s.owned = sold.filter(id => got.has(id));
      for (const slot of SLOTS) {
        const ids = (slot.parts || []).map(p => p.id).filter(id => got.has(id) && inUse.has(id));
        if (ids.length) s.fit[slot.id] = slot.many ? ids : ids[0];
      }
      if (s.won.includes(chip) && s.fit.board && fitsBoard(part(slotOf('board'), s.fit.board), chips.get(chip))) s.fit.chip = chip;
      s.on = power === 1 && NEEDED.every(x => s.fit[x.id]);
      return s;
    },
    restore(s) { ({ coins, won, owned, fit, on } = s); wanted = null; save(); }
  };
})();
