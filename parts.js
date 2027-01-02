// Everything Computerland sells. To add a part, copy one in the same group and give it a new id.
// `art` draws the part in place on an 820 x 560 picture of the desk, and `view` is the piece of that
// picture used as its shop photo. Things with class "lit" glow and things with class "fan" spin once
// the PC is switched on. A board's `fits` lists the sockets it takes, as they start in cpus.js.

const fan = (x, y, r, rim = '#2b3040', blade = '#4a5168') => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#10131c" stroke="${rim}" stroke-width="${r * .12}"/><g class="fan" fill="${blade}">${
  Array.from({ length: 7 }, (_, i) => `<path transform="rotate(${i * 360 / 7}) scale(${r / 32})" d="M4 -6Q6 -22 20 -23Q24 -12 9 -2Z"/>`).join('')}</g><circle r="${r * .27}" fill="#20242f" stroke="${blade}"/></g>`;
const litFan = (x, y, r) => `<circle class="lit" cx="${x}" cy="${y}" r="${r + 3}" fill="url(#foil)"/>${fan(x, y, r, '#fff', '#c9dcff')}`;
const fins = (x, y, w, h, gap, col) => `<path stroke="${col}" stroke-width="1.6" d="${Array.from({ length: Math.floor((h - 4) / gap) }, (_, i) => `M${x} ${y + 4 + i * gap}h${w}`).join('')}"/>`;

const caseArt = o => ({
  back: `<path d="M420 488h34v9h-34zM668 488h34v9h-34z" fill="#10131c"/><rect x="390" y="80" width="340" height="410" rx="${o.r || 8}" fill="${o.shell}"/>${o.edge || ''}
    <rect x="402" y="92" width="${o.w || 316}" height="386" rx="3" fill="${o.inside}"/>${o.fans || ''}`,
  front: `<rect x="402" y="410" width="${o.w || 316}" height="68" fill="${o.shroud}"/><path d="M402 410h${o.w || 316}v3h-${o.w || 316}z" fill="#fff" opacity=".18"/>`,
  glass: `<path d="M402 92h150L402 330z" fill="#fff" opacity=".09"/><path d="M590 92h40L402 446v-62z" fill="#fff" opacity=".07"/>${o.trim || ''}`
});
const boardArt = (pcb, sink, mark, extra = '') => `<rect x="414" y="104" width="182" height="228" rx="3" fill="${pcb}"/>
  <path d="M424 322V250h60M434 322v-62h70M444 322v-52h90M590 240h-40v-22M590 250h-60" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>
  <rect x="420" y="112" width="26" height="92" rx="3" fill="${sink}"/><rect x="456" y="110" width="76" height="22" rx="3" fill="${sink}"/>
  <path d="M425 118v80M432 118v80M439 118v80M462 116h64M462 122h64" stroke="#000" stroke-opacity=".25" stroke-width="2"/>
  <rect x="462" y="142" width="62" height="62" rx="3" fill="#d6dae2"/><rect x="467" y="147" width="52" height="52" fill="#2a2e38"/>
  ${[544, 554, 564, 574].map(x => `<rect x="${x}" y="112" width="6" height="118" rx="1" fill="#0d0f15"/>`).join('')}
  <rect x="424" y="262" width="150" height="8" rx="2" fill="#0d0f15"/><rect x="424" y="306" width="110" height="7" rx="2" fill="#0d0f15"/>
  <rect x="546" y="284" width="42" height="38" rx="4" fill="${sink}"/>${extra}<text class="t" x="567" y="308" font-size="13" text-anchor="middle" fill="${mark}">${extra ? '?' : 'PC'}</text>`;
const ramArt = (xs, body, top) => xs.map(x => `<rect x="${x - 1}" y="110" width="8" height="122" rx="1.5" fill="${body}"/>${top(x)}`).join('');
const keys = (x, y, cols, rows, w, fill) => Array.from({ length: cols * rows }, (_, i) => `<rect x="${x + (i % cols) * (w + 3)}" y="${y + Math.floor(i / cols) * 9}" width="${w}" height="6.5" rx="1.5" fill="${typeof fill === 'string' ? fill : fill(i % cols)}"/>`).join('');
const WHEEL = ['#ff5a5a', '#ff9d3c', '#ffe14d', '#6bf08a', '#4de3ff', '#6c8bff', '#c98bff', '#ff82cf'];

const SLOTS = [
  { id: 'chip', name: 'Chip' },
  { id: 'board', name: 'Motherboard', parts: [
    { id: 'retro', name: 'Retro board', price: 2, about: 'For chips from the 386 to the Pentium III.', art: boardArt('#3d8a4a', '#b9c0c9', '#1b3d22'),
      fits: ['132-pin', '168-pin', 'Socket 3', 'Socket 4', 'Socket 7', 'Socket 8', 'Super Socket 7', 'Slot 1', 'Socket 370', '320-pin', '463-pin'] },
    { id: 'y2k', name: 'Noughties board', price: 2, about: 'For Athlon, Pentium 4, Core 2 and Phenom chips.', art: boardArt('#c0392b', '#e8b24a', '#5a1a12'),
      fits: ['Socket A', 'Socket 423', 'Socket 478', 'Socket 754', 'Socket 939', 'LGA 775', 'Socket AM2+', 'Socket AM3'] },
    { id: 'core', name: '2010s board', price: 2, about: 'For Core i chips up to the 9th generation, plus FX, A8 and the first Threadripper.', art: boardArt('#1f4fa8', '#9fb6e8', '#0c2452'),
      fits: ['LGA 1366', 'LGA 1156', 'LGA 1155', 'LGA 2011', 'LGA 2011-3', 'LGA 1150', 'LGA 1151', 'LGA 2066', 'Socket AM3+', 'Socket FM2+', 'Socket TR4'] },
    { id: 'am4', name: 'AM4 board', price: 2, about: 'For Ryzen chips from the 1000 to the 5000 series.', art: boardArt('#30343f', '#ff7a2e', '#3b1600'), fits: ['Socket AM4'] },
    { id: 'lga1700', name: 'LGA 1700 board', price: 2, about: 'For 12th, 13th and 14th generation Core chips.', art: boardArt('#262a35', '#59b7ff', '#06243d'), fits: ['LGA 1700'] },
    { id: 'am5', name: 'AM5 board', price: 2, about: 'For Ryzen 7000 and 9000 chips.', art: boardArt('#dfe3ea', '#8b93a5', '#fff'), fits: ['Socket AM5'] },
    { id: 'any', name: 'The Anything board', price: 15, about: 'Takes every chip ever made. The staff will not say how.', fits: 'all',
      art: boardArt('#3a1f78', 'url(#foil)', '#3a1f78', '<rect class="lit" x="410" y="100" width="190" height="236" rx="6" fill="none" stroke="url(#foil)" stroke-width="4"/>') }
  ], view: '404 94 202 248' },
  { id: 'cooler', name: 'Cooler', view: '424 104 138 138', parts: [
    { id: 'c1', name: 'Boxed fan', price: 1, about: 'Small, noisy, does the job.', art: `<rect x="457" y="137" width="72" height="72" rx="10" fill="#aab1bf"/>${fan(493, 173, 33)}` },
    { id: 'c2', name: 'Tower cooler', price: 4, about: 'A stack of metal fins with a quiet fan.', art: `<rect x="452" y="118" width="82" height="110" rx="3" fill="#ccd3de"/>${fins(452, 118, 82, 110, 5, '#8790a2')}${fan(493, 173, 37, '#7a5230', '#d9b48a')}` },
    { id: 'c3', name: 'Twin tower cooler', price: 8, about: 'Two towers, two fans, a lot of metal.', view: '410 96 166 166', art: `<rect x="428" y="112" width="56" height="124" rx="3" fill="#2a2f3c"/><rect x="502" y="112" width="40" height="124" rx="3" fill="#2a2f3c"/>${fins(428, 112, 56, 124, 5, '#4d566c')}${fins(502, 112, 40, 124, 5, '#4d566c')}<path d="M428 112h114v8H428z" fill="#ffd400"/>${fan(462, 176, 31, '#ffd400', '#717b93')}${fan(514, 176, 31, '#ffd400', '#717b93')}` },
    { id: 'c4', name: 'Liquid cooler with a screen', price: 14, about: 'The screen on the pump shows the name of your chip.', view: '406 84 244 150',
      art: c => `<rect x="414" y="94" width="230" height="14" rx="2" fill="#1a1e29"/>${[453, 529, 605].map(x => `<rect x="${x - 36}" y="108" width="72" height="13" rx="2" fill="#10131c"/><rect class="lit" x="${x - 34}" y="111" width="68" height="6" rx="3" fill="url(#foil)"/>`).join('')}
        <path d="M524 160C560 150 606 170 606 120M524 184C580 190 626 180 626 120" fill="none" stroke="#10131c" stroke-width="10"/><path d="M524 158C560 148 604 168 604 122" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>
        <circle cx="493" cy="173" r="40" fill="#10131c"/><circle class="lit" cx="493" cy="173" r="37" fill="none" stroke="url(#foil)" stroke-width="4"/><circle cx="493" cy="173" r="32" fill="#06102e"/>${screenName(c, 493, 173, 54)}` }
  ] },
  { id: 'memory', name: 'Memory', view: '526 98 78 146', parts: [
    { id: 'm1', name: '16 GB of memory', price: 1, about: 'One plain green stick.', art: ramArt([554], '#2f9a55', x => `<path d="M${x + 1} 118h4v14h-4zM${x + 1} 140h4v14h-4zM${x + 1} 162h4v14h-4zM${x + 1} 184h4v14h-4z" fill="#0d2a17"/>`) },
    { id: 'm2', name: '32 GB of memory', price: 4, about: 'A matched pair in red jackets.', art: ramArt([554, 574], '#e03a22', x => `<path d="M${x + 1} 116h3v110h-3z" fill="#ff9d86"/>`) },
    { id: 'm3', name: '64 GB of lit memory', price: 9, about: 'Four sticks, every one with lights.', art: ramArt([544, 554, 564, 574], '#171a24', x => `<rect class="lit" x="${x}" y="112" width="6" height="118" rx="2" fill="${['#7df3ff', '#c9a6ff', '#ff9ed2', '#ffe98a'][(x - 544) / 10]}"/>`) }
  ] },
  { id: 'graphics', name: 'Graphics card', view: '410 236 250 92', parts: [
    { id: 'g1', name: 'Starter graphics card', price: 2, about: 'Runs a desktop and the games you grew up with.', art: `<rect x="416" y="252" width="130" height="48" rx="4" fill="#3b4254"/><rect x="416" y="252" width="130" height="7" rx="3" fill="#59627a"/>${fan(484, 279, 19)}` },
    { id: 'g2', name: 'Twin-fan graphics card', price: 7, about: 'Happy with anything new at 1440p.', art: `<rect x="416" y="248" width="184" height="58" rx="6" fill="#e9edf5"/><path d="M416 254q0-6 6-6h172q6 0 6 6v4H416z" fill="#b6bfd0"/>${fan(466, 281, 22, '#8a94a8', '#68718a')}${fan(548, 281, 22, '#8a94a8', '#68718a')}` },
    { id: 'g3', name: 'Triple-fan monster', price: 15, about: 'Barely fits. Needs its own little stand.', art: `<path d="M634 312h8v98h-8z" fill="#79839a"/><rect x="414" y="242" width="234" height="72" rx="7" fill="#151823"/><rect class="lit" x="420" y="245" width="222" height="6" rx="3" fill="url(#foil)"/>${[452, 531, 610].map(x => fan(x, 283, 27, '#ffd400', '#5b657e')).join('')}` }
  ] },
  { id: 'storage', name: 'Storage', view: '612 330 100 78', parts: [
    { id: 's1', name: '1 TB hard drive', price: 1, about: 'It spins, it clicks, it holds a lot.', art: `<rect x="622" y="338" width="82" height="62" rx="4" fill="#c3cad6"/><circle cx="655" cy="369" r="25" fill="#eef1f6" stroke="#8d96a8" stroke-width="2"/><circle cx="655" cy="369" r="7" fill="#8d96a8"/><path d="M694 392L662 372" stroke="#59627a" stroke-width="5" stroke-linecap="round"/><circle cx="694" cy="391" r="6" fill="#59627a"/>` },
    { id: 's2', name: '1 TB SSD', price: 3, about: 'No moving parts. Starts up before the kettle does.', art: `<rect x="626" y="344" width="76" height="54" rx="5" fill="#171a24"/><path d="M626 380h76v13q0 5-5 5h-66q-5 0-5-5z" fill="#e03a22"/><text class="t" x="664" y="370" font-size="20" text-anchor="middle" fill="#fff">SSD</text>` },
    { id: 's3', name: '4 TB NVMe drive', price: 8, about: 'Plugs straight into the board, under a gold heatsink.', view: '414 310 146 44', art: `<rect x="424" y="318" width="120" height="22" rx="3" fill="#10131c"/><rect x="430" y="320" width="108" height="18" rx="2" fill="url(#gold)"/><path d="M436 325h96M436 329h96M436 333h96" stroke="#8a6010" stroke-width="1.5"/>` }
  ] },
  { id: 'power', name: 'Power supply', view: '406 408 156 74', parts: [
    { id: 'p1', name: '450 W power supply', price: 1, about: 'A grey box with a fan and some cables.', art: `<rect x="412" y="418" width="116" height="54" rx="2" fill="#9aa2b1"/>${fan(446, 445, 21)}<path d="M480 430h38M480 438h38M480 446h26" stroke="#59627a" stroke-width="3"/>` },
    { id: 'p2', name: '750 W power supply', price: 4, about: 'Use only the cables you need.', art: `<rect x="412" y="416" width="132" height="57" rx="3" fill="#20242f"/>${fan(446, 445, 22)}<text class="t" x="508" y="452" font-size="22" text-anchor="middle" fill="#ffd400">750</text>` },
    { id: 'p3', name: '1,200 W power supply', price: 9, about: 'Far more than you need, with a lit fan.', art: `<rect x="412" y="415" width="140" height="58" rx="3" fill="#f2f5fa"/>${litFan(446, 444, 21)}<text class="t" x="513" y="451" font-size="20" text-anchor="middle" fill="#0b34c9">1200</text>` }
  ] },
  { id: 'case', name: 'Case', view: '372 62 376 444', parts: [
    { id: 'k1', name: 'Plain black case', price: 2, about: 'A box with a side panel. Nothing wrong with that.', art: caseArt({ shell: '#1b1e28', inside: '#343a4a', shroud: '#14161e', trim: '<path d="M390 88q0-8 8-8h324q8 0 8 8v3H390z" fill="#3a4052"/>' }) },
    { id: 'k2', name: 'White mesh case', price: 5, about: 'Good airflow, and it goes with everything.', art: caseArt({ shell: '#f3f6fb', inside: '#8792aa', shroud: '#dde3ee', fans: [140, 214, 288].map(y => fan(678, y, 30)).join(''), edge: '<path d="M390 482V88q0-8 8-8h4v410h-4q-8 0-8-8z" fill="#c4ccda"/>', trim: '<path d="M722 96v380M726 96v380" stroke="#9aa5ba" stroke-width="2" stroke-dasharray="3 4"/>' }) },
    { id: 'k3', name: 'Walnut-front case', price: 8, about: 'For people whose PC lives in the front room.', art: caseArt({ shell: '#23262f', inside: '#4b4a50', shroud: '#1a1c23', fans: [140, 214, 288].map(y => fan(674, y, 29, '#7a5230', '#d9b48a')).join(''), w: 308, edge: '<path d="M712 80h10q8 0 8 8v394q0 8-8 8h-10z" fill="#9a5f33"/><path d="M716 82v406M721 81v408M726 84v402" stroke="#6b3d1c" stroke-width="1.5"/>' }) },
    { id: 'k4', name: 'Glass case with lit fans', price: 12, about: 'Three glowing fans and a tinted window.', art: caseArt({ shell: '#12141d', inside: '#1d2236', shroud: '#0d0f16', fans: [140, 214, 288].map(y => litFan(677, y, 29)).join(''), trim: '<rect class="lit" x="404" y="404" width="312" height="5" rx="2" fill="url(#foil)"/>' }) },
    { id: 'k5', name: 'Panoramic glass case', price: 15, about: 'Glass on the front and the side, lit from every edge.', art: caseArt({ r: 14, shell: '#fbfcff', inside: '#2b3a86', shroud: '#eef2fb', fans: [140, 214, 288].map(y => litFan(677, y, 29)).join(''), edge: '<rect class="lit" x="396" y="86" width="328" height="398" rx="9" fill="url(#foil)"/>', trim: '<path d="M716 92v318M711 92v318" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/>' }) }
  ] },
  { id: 'monitor', name: 'Monitor', extra: true, view: '4 180 372 320', parts: [
    { id: 'd1', name: '24-inch monitor', price: 3, about: 'Now you can see what the PC is doing.', screen: [74, 214, 252, 142], art: '<path d="M184 364h32v110h-32z" fill="#3a4052"/><path d="M132 474h136q8 0 8 10H124q0-10 8-10z" fill="#20242f"/><rect x="64" y="204" width="272" height="168" rx="6" fill="#20242f"/>' },
    { id: 'd2', name: '27-inch monitor', price: 7, about: 'Sharper, thinner, white stand.', screen: [50, 198, 300, 170], art: '<path d="M188 372h24v102h-24z" fill="#dfe4ee"/><path d="M130 474h140q10 0 10 10H120q0-10 10-10z" fill="#f3f6fb"/><rect x="44" y="192" width="312" height="184" rx="6" fill="#f3f6fb"/>' },
    { id: 'd3', name: 'Curved ultrawide', price: 13, about: 'As wide as the desk allows.', screen: [22, 212, 346, 146], art: '<path d="M184 364h28v96h-28z" fill="#20242f"/><path d="M198 452L112 484h22l64-22 64 22h22z" fill="#3a4052"/><path d="M12 198Q195 216 378 198V370Q195 388 12 370z" fill="#10131c"/><path class="lit" d="M12 374Q195 392 378 374v4Q195 396 12 378z" fill="url(#foil)"/>' }
  ] },
  { id: 'keys', name: 'Keyboard', extra: true, view: '76 488 320 66', parts: [
    { id: 'b1', name: 'Office keyboard and mouse', price: 1, about: 'Beige is back. It never left the stationery cupboard.', art: `<path d="M92 502h244l8 38H84z" fill="#d8d2c0"/>${keys(97, 506, 17, 3, 11, '#f7f3e6')}<path d="M150 533h110v5H150z" fill="#f7f3e6"/><path d="M360 512q0-10 11-10t11 10v16q0 12-11 12t-11-12z" fill="#e9e3d1"/><path d="M371 502v13" stroke="#a9a28d" stroke-width="2"/>` },
    { id: 'b2', name: 'Lit mechanical keyboard', price: 6, about: 'Loud, bright and slightly faster.', art: `<path d="M92 502h244l8 38H84z" fill="#171a24"/><g class="lit">${keys(97, 506, 17, 3, 11, i => WHEEL[Math.floor(i / 2.2)])}<path d="M150 533h110v5H150z" fill="#4de3ff"/></g><path d="M360 512q0-10 11-10t11 10v16q0 12-11 12t-11-12z" fill="#171a24"/><path class="lit" d="M371 504v12" stroke="#4de3ff" stroke-width="3"/>` }
  ] },
  { id: 'desk', name: 'Desk extras', extra: true, many: true, parts: [
    { id: 'x1', name: 'Rubber duck', price: 2, about: 'Explain the problem to it. It helps.', view: '336 426 56 64', art: '<path d="M342 470q0-14 14-14 2 0 5 1-4-4-4-10 0-11 11-11t11 11q0 6-4 10 9 2 9 12 0 17-22 17-20 0-20-16z" fill="#ffd400"/><path d="M379 446l9 3-9 4z" fill="#ff7a1a"/><circle cx="371" cy="444" r="2.2" fill="#10131c"/><path d="M350 470q10 9 20 0" fill="none" stroke="#d69a00" stroke-width="3"/>' },
    { id: 'x2', name: 'Desk plant', price: 3, about: 'The only part that runs on water on purpose.', view: '734 372 84 122', art: '<path d="M776 452Q744 440 742 400q28 8 34 46 0-50 14-68 16 26-8 70 10-26 32-30-4 34-34 36z" fill="#2f9a55"/><path d="M776 452Q760 424 742 400M778 448q2-44 12-70" fill="none" stroke="#1c6b38" stroke-width="2"/><path d="M752 448h50l-7 42h-36z" fill="#e9683a"/><path d="M749 444h56v11h-56z" fill="#ff8354"/>' },
    { id: 'x3', name: 'Light strip', price: 5, about: 'Sticks along the back of the desk.', view: '230 380 150 110', back: true, art: '<path class="lit halo" d="M0 300h820v170H0z" fill="url(#halo)"/><path class="lit" d="M0 464h820v6H0z" fill="url(#foil)"/>' },
    { id: 'x4', name: 'Sleeping cat', price: 12, about: 'Found the warmest spot in the house.', view: '468 16 190 76', art: '<path d="M490 81q-8-38 42-44 62-8 84 16 14 18 2 28z" fill="#e8862e"/><path d="M500 81q-22-4-20-20 2-16 18-18l2-14 11 9q8-2 14 0l12-8 1 16q9 10 4 21-6 14-24 14z" fill="#f59a45"/><path d="M616 62q24 4 30 20-50 4-76-1 30 2 46-19z" fill="#f59a45"/><path d="M560 37q4 12 0 20M576 36q5 12 1 22M592 39q5 10 2 20" stroke="#b95f14" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M494 60q5 4 9 0M516 60q5 4 9 0" stroke="#5a2b07" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M507 66h5l-2.500 3z" fill="#5a2b07"/>' }
  ] }
];

function screenName(c, x, y, w) {
  const words = (c ? c.name : 'PC').split(' '), cut = Math.ceil(words.length / 2);
  const lines = words.length > 1 ? [words.slice(0, cut).join(' '), words.slice(cut).join(' ')] : words;
  const size = Math.min(17, ...lines.map(l => w / (l.length * .6)));
  return lines.map((l, i) => `<text class="t" x="${x}" y="${y + size * .35 + (i - (lines.length - 1) / 2) * size * 1.15}" font-size="${size.toFixed(1)}" text-anchor="middle" fill="#fff">${l}</text>`).join('');
}
