// Abbildungen als SVG: Pflanzenzelle, Lichtmikroskop, Blattquerschnitt, Spaltöffnung, Stärkenachweis.
// figSvg(name, nums): ohne nums mit Namen beschriftet (Lernseite), mit nums nur nummeriert (Übung).

const R = (x, y, w, h, rx, cls) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${cls}"/>`;
const E = (cx, cy, rx, ry, cls, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="${cls}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ''}/>`;
const C = (cx, cy, r, cls) => `<circle cx="${cx}" cy="${cy}" r="${r}" class="${cls}"/>`;
const P = (pts, cls) => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" class="${cls}"/>`;

/** Beschriftungen links/rechts: Höhen so verteilen, dass sie sich nicht überlappen */
function layout(list, top, bottom, gap) {
  const s = [...list].sort((a, b) => a.at[1] - b.at[1]);
  const ys = s.map(p => p.at[1]);
  for (let i = 0; i < ys.length; i++) ys[i] = Math.max(ys[i], top, i ? ys[i - 1] + gap : top);
  for (let i = ys.length - 1; i >= 0; i--) ys[i] = Math.min(ys[i], i === ys.length - 1 ? bottom : ys[i + 1] - gap);
  return s.map((p, i) => ({ ...p, ly: ys[i] }));
}

function labels(parts, nums, { xL, xR, top, bottom, gap = 24 }) {
  const shown = parts.filter(p => !nums || nums[p.name]);
  let out = '';
  for (const side of ['L', 'R']) {
    for (const p of layout(shown.filter(q => q.side === side), top, bottom, gap)) {
      const x2 = side === 'R' ? xR - (nums ? 14 : 4) : xL + (nums ? 14 : 4);
      out += `<line x1="${p.at[0]}" y1="${p.at[1]}" x2="${x2}" y2="${p.ly}" class="lead"/><circle cx="${p.at[0]}" cy="${p.at[1]}" r="2" class="dot"/>`;
      if (nums) out += `<circle cx="${side === 'R' ? xR : xL}" cy="${p.ly}" r="11" class="numc"/><text x="${side === 'R' ? xR : xL}" y="${p.ly + 4.5}" text-anchor="middle" class="numt">${nums[p.name]}</text>`;
      else out += `<text x="${side === 'R' ? xR : xL}" y="${p.ly + 4}" text-anchor="${side === 'R' ? 'start' : 'end'}" class="lbl">${p.name}</text>`;
    }
  }
  return out;
}

/* ---------- Pflanzenzelle (Schema wie Buch S. 15, Abb. 03, aber grün) ---------- */

function cell() {
  const chl = [[34, 52, 60], [30, 100, 90], [34, 152, 120], [78, 170, 0], [128, 172, 10], [172, 170, 0], [204, 160, 40], [210, 105, 90], [98, 40, 0], [144, 40, 0]];
  return R(10, 20, 220, 170, 18, 'wall') + R(19, 29, 202, 152, 12, 'plasma') + R(20.5, 30.5, 199, 149, 11, 'membrane')
    + R(50, 55, 120, 95, 36, 'vacuole') + C(190, 62, 17, 'nucleus') + C(194, 58, 4.5, 'nucleolus')
    + chl.map(([x, y, r]) => E(x, y, 8, 4.5, 'chloro', r) + `<line x1="${x - 4}" y1="${y}" x2="${x + 4}" y2="${y}" class="thyl" transform="rotate(${r} ${x} ${y})"/>`).join('');
}
const CELL = [
  { name: 'Zellkern', at: [190, 62], side: 'R' },
  { name: 'Zellmembran', at: [219.5, 84], side: 'R' },
  { name: 'Chloroplast', at: [212, 105], side: 'R' },
  { name: 'Vakuole', at: [150, 112], side: 'R' },
  { name: 'Zellplasma', at: [192, 130], side: 'R' },
  { name: 'Zellwand', at: [225.5, 172], side: 'R' },
];

/* ---------- Lichtmikroskop (wie Buch S. 18, Abb. 01) ---------- */

function micro() {
  return `<path d="M100 262 h140 a8 8 0 0 1 8 8 v8 a8 8 0 0 1 -8 8 h-140 a8 8 0 0 1 -8 -8 v-8 a8 8 0 0 1 8 -8z" class="mbody"/>`
    + R(108, 66, 28, 200, 10, 'mbody') + R(108, 58, 88, 34, 9, 'mbody')
    + P([[166.9, 54.4], [181.1, 65.6], [219.1, 17.6], [204.9, 6.4]], 'mdark')
    + P([[207.3, 8.3], [216.7, 15.7], [226.7, 3.1], [217.3, -4.3]], 'mblack')
    + P([[140, 92], [192, 92], [186, 106], [146, 106]], 'mmetal')
    + P([[146, 104], [156, 106], [148, 134], [138, 131]], 'mobj') + R(158, 106, 13, 34, 2, 'mobj') + P([[186, 104], [176, 106], [184, 134], [194, 131]], 'mobj')
    + R(158, 132, 13, 8, 1, 'mdark')
    + `<polygon points="152,240 176,240 174,186 154,186" class="beam"/>`
    + R(125, 168, 106, 8, 2, 'mdark') + R(150, 164, 52, 4, 1, 'slide')
    + R(152, 178, 24, 8, 2, 'mmetal') + `<line x1="176" y1="182" x2="190" y2="185" class="lever"/>`
    + R(150, 240, 28, 22, 3, 'mbody') + E(164, 240, 14, 4, 'lamp')
    + C(122, 205, 13, 'mdark') + C(122, 205, 6, 'mmetal');
}
const MICRO = [
  { name: 'Okular', at: [218, 4], side: 'R' },
  { name: 'Tubus', at: [194, 37], side: 'R' },
  { name: 'Objektivrevolver', at: [184, 99], side: 'R' },
  { name: 'Objektiv', at: [188, 124], side: 'R' },
  { name: 'Objekttisch', at: [222, 172], side: 'R' },
  { name: 'Blende', at: [172, 182], side: 'R' },
  { name: 'Mikroskopleuchte', at: [176, 252], side: 'R' },
  { name: 'Stativ', at: [118, 120], side: 'L' },
  { name: 'Triebrad', at: [114, 205], side: 'L' },
  { name: 'Fuß', at: [104, 276], side: 'L' },
];

/* ---------- Laubblatt im Querschnitt (wie Buch S. 23, Abb. 02) ---------- */

function leaf() {
  const x0 = 110, x1 = 270;
  let s = R(x0, 93, x1 - x0, 70, 0, 'air');
  for (let x = x0; x < x1; x += 20) s += R(x, 13, 20, 20, 2, 'epi');                       // obere Epidermis
  for (let x = x0; x < x1 - 1; x += 13.33) {                                                // Palisaden
    s += R(x + 0.8, 34, 11.7, 58, 5, 'pali');
    for (let y = 40; y < 88; y += 8) s += C(x + 3.2, y, 1.7, 'chl') + C(x + 9.6, y + 4, 1.7, 'chl');
  }
  const vein = [236, 120], hole = [152, 186, 140, 163];
  const rows = [[101, 0], [117, 9], [133, 3], [149, 11]];
  for (const [y, off] of rows) {                                                             // Schwammgewebe, locker
    for (let x = x0 + 8 + off; x < x1 - 4; x += 19) {
      if (Math.hypot(x - vein[0], y - vein[1]) < 30) continue;
      if (x > hole[0] - 6 && x < hole[1] + 6 && y > hole[2] - 8) continue;
      s += E(x, y, 8.5, 6, 'spongy', (x * 7 + y) % 40 - 20) + C(x - 2, y - 1, 1.5, 'chl');
    }
  }
  s += C(vein[0], vein[1], 21, 'sheath');                                                   // Blattader (Leitbündel)
  for (const [dx, dy] of [[-8, -8], [0, -10], [8, -8], [-4, -2], [4, -2]]) s += C(vein[0] + dx, vein[1] + dy, 3.2, 'xylem');
  for (const [dx, dy] of [[-7, 7], [0, 9], [7, 7], [-2, 3], [4, 4]]) s += C(vein[0] + dx, vein[1] + dy, 2.4, 'phloem');
  for (let x = x0; x < x1; x += 20) if (x + 20 <= 152 || x >= 186) s += R(x, 163, 20, 18, 2, 'epi');  // untere Epidermis
  s += R(150, 163, 6, 18, 2, 'epi') + R(182, 163, 8, 18, 2, 'epi');
  s += E(163, 172, 7, 8.5, 'guard') + E(175, 172, 7, 8.5, 'guard');                         // Schließzellen, Spalt dazwischen
  s += R(x0, 9.5, x1 - x0, 3.5, 1, 'cuti') + R(x0, 181, x1 - x0, 3, 1, 'cuti');
  return s;
}
const LEAF = [
  { name: 'Kutikula', at: [262, 11], side: 'R' },
  { name: 'obere Epidermis', at: [116, 23], side: 'L' },
  { name: 'Palisadengewebe', at: [117, 63], side: 'L' },
  { name: 'Schwammgewebe', at: [123, 117], side: 'L' },
  { name: 'untere Epidermis', at: [118, 172], side: 'L' },
  { name: 'Blattader', at: [244, 120], side: 'R' },
  { name: 'Hohlraum', at: [169, 152], side: 'R' },
  { name: 'Schließzelle', at: [177, 168], side: 'R' },
  { name: 'Spaltöffnung', at: [169, 181], side: 'R' },
];

/* ---------- Registry ---------- */

const FIGS = {
  cell: { box: [0, 0, 345, 205], draw: cell, parts: CELL, opt: { xL: 0, xR: 248, top: 14, bottom: 196, gap: 26 } },
  micro: { box: [0, -16, 372, 312], draw: micro, parts: MICRO, opt: { xL: 90, xR: 262, top: -8, bottom: 288, gap: 26 } },
  leaf: { box: [-16, 0, 391, 214], draw: leaf, parts: LEAF, opt: { xL: 100, xR: 284, top: 8, bottom: 200, gap: 22 } },
};

/** Liste der beschriftbaren Teile einer Abbildung (für Tests) */
export const figParts = name => FIGS[name].parts.map(p => p.name);

export function figSvg(name, nums = null) {
  if (name === 'stoma') return stomaSvg();
  if (name === 'starch') return starchSvg();
  if (name === 'varieg') return variegSvg();
  const f = FIGS[name];
  return `<svg class="bfig ${name}" viewBox="${f.box.join(' ')}" role="img">${f.draw()}${labels(f.parts, nums, f.opt)}</svg>`;
}

/* ---------- Spaltöffnung offen / geschlossen (Buch S. 24) ---------- */

function stoma(cx, open) {
  const rx = open ? 50 : 40, ry = 46, px = open ? 11 : 1.5, py = 30, top = 60 - ry, bot = 60 + ry;
  const half = sw => `<path d="M${cx} ${top} A${rx} ${ry} 0 0 ${sw} ${cx} ${bot} L${cx} ${60 + py} A${px} ${py} 0 0 ${1 - sw} ${cx} ${60 - py} Z" class="guard2"/>`;
  const dots = [-1, 1].flatMap(s => [[s * (px + 12), 40], [s * (px + 20), 60], [s * (px + 12), 80], [s * (px + 28), 48], [s * (px + 28), 72]])
    .map(([dx, y]) => C(cx + dx, y, 3, 'chl')).join('');
  return half(0) + half(1) + `<ellipse cx="${cx}" cy="60" rx="${px}" ry="${py}" class="${open ? 'pore' : 'pore shut'}"/>` + dots;
}
function stomaSvg() {
  return `<svg class="bfig stoma" viewBox="0 0 300 146" role="img">${stoma(75, true)}${stoma(225, false)}
    <text x="75" y="124" text-anchor="middle" class="lbl">offen</text><text x="75" y="138" text-anchor="middle" class="cap2">genug Wasser</text><text x="225" y="124" text-anchor="middle" class="lbl">geschlossen</text><text x="225" y="138" text-anchor="middle" class="cap2">Wassermangel</text></svg>`;
}

/* ---------- Stärkenachweis (Buch S. 9 Abb. 04, S. 10 Abb. 05) ---------- */

const LEAFPATH = 'M0 -38 C 26 -38 40 -14 40 4 C 40 26 22 38 0 38 C -22 38 -40 26 -40 4 C -40 -14 -26 -38 0 -38 Z';
const leafAt = (x, inner) => `<g transform="translate(${x} 50)">${inner}<line x1="0" y1="38" x2="0" y2="58" class="stem"/></g>`;
const clipLeaf = id => `<clipPath id="${id}"><path d="${LEAFPATH}"/></clipPath>`;

function starchSvg() {
  return `<svg class="bfig starch" viewBox="-10 0 350 140" role="img"><defs>${clipLeaf('lc1')}${clipLeaf('lc2')}${clipLeaf('lc3')}</defs>
    ${leafAt(50, `<path d="${LEAFPATH}" class="lgreen"/><rect x="-40" y="-6" width="80" height="14" class="foil" clip-path="url(#lc1)"/>`)}
    ${leafAt(165, `<path d="${LEAFPATH}" class="lpale"/>`)}
    ${leafAt(280, `<path d="${LEAFPATH}" class="lstarch"/><rect x="-40" y="-6" width="80" height="14" class="lpale" clip-path="url(#lc3)"/>`)}
    <text x="50" y="130" text-anchor="middle" class="lbl">abgedeckt</text><text x="165" y="130" text-anchor="middle" class="lbl">entfärbt</text><text x="280" y="130" text-anchor="middle" class="lbl">Iodlösung</text>
    <text x="107" y="54" text-anchor="middle" class="arrow">→</text><text x="222" y="54" text-anchor="middle" class="arrow">→</text></svg>`;
}

function variegSvg() {
  const inner = cls => `<path d="M0 -26 C 18 -26 27 -10 27 3 C 27 18 15 26 0 26 C -15 26 -27 18 -27 3 C -27 -10 -18 -26 0 -26 Z" class="${cls}"/>`;
  return `<svg class="bfig starch" viewBox="-10 0 350 140" role="img">
    ${leafAt(50, `<path d="${LEAFPATH}" class="lwhite"/>${inner('lgreen')}`)}
    ${leafAt(165, `<path d="${LEAFPATH}" class="lpale"/>`)}
    ${leafAt(280, `<path d="${LEAFPATH}" class="lpale"/>${inner('lstarch')}`)}
    <text x="50" y="130" text-anchor="middle" class="lbl">grün-weiß</text><text x="165" y="130" text-anchor="middle" class="lbl">entfärbt</text><text x="280" y="130" text-anchor="middle" class="lbl">Iodlösung</text>
    <text x="107" y="54" text-anchor="middle" class="arrow">→</text><text x="222" y="54" text-anchor="middle" class="arrow">→</text></svg>`;
}
