'use strict';
// Small helpers used by the quiz and by Computerland.
const $ = id => document.getElementById(id);
const count = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('guesscpu.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('guesscpu.' + k, JSON.stringify(v)); } catch { /* private mode */ } }
};

function el(tag, props = {}, ...kids) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
}

// A burst of paper scraps from the right-hand side of a box.
function confetti(from, scraps) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = from.getBoundingClientRect(), rand = (a, b) => a + Math.random() * (b - a);
  const bits = Array.from({ length: scraps }, (_, i) => {
    const b = el('i', { className: 'bit' });
    b.style.cssText = `left:${box.left + box.width * .8}px;top:${Math.min(box.top + 40, innerHeight - 80)}px;` +
      `--x:${rand(-340, 200)}px;--up:${rand(-260, -60)}px;--down:${rand(160, 460)}px;--r:${rand(-900, 900)}deg;` +
      `background:${['#ffd400', '#fff', '#ff5330', '#7df3ff', '#ff9ed2'][i % 5]};animation-delay:${rand(0, 120)}ms`;
    return b;
  });
  document.body.append(...bits);
  setTimeout(() => bits.forEach(b => b.remove()), 1900);
}
