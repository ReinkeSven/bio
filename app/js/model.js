// Logik ohne DOM: Zahlen, Zufall, Aufgabengeneratoren, Prüfen, Lernstand. Reine Funktionen, Zufall wird übergeben.

/* ---------- Zahlen ---------- */

/** 2073600 → "2 073 600", 16.25 → "16,3" (digits Nachkommastellen) */
export function fmt(x, digits = 0) {
  const s = (Math.round(x * 10 ** digits) / 10 ** digits).toFixed(digits);
  const [i, d] = s.split('.');
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (d ? ',' + d : '');
}

/** Liest "1 200", "1.200", "12,5", "12.5", "400x", "400-fach" */
export function parseNum(str) {
  let s = String(str).trim().toLowerCase().replace(/-?fach$/, '').replace(/x$/, '').replace(/[\s\u202f]/g, '');
  if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  s = s.replace(',', '.');
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
}

/* ---------- Prüfen ---------- */

export function checkInput(item, str) {
  const v = parseNum(str);
  return !Number.isNaN(v) && Math.abs(v - item.a) <= (item.tol || 1e-9);
}

/** Auswahlfelder: je Zeile richtig oder falsch */
export const checkSelects = (item, values) => item.rows.map((r, k) => values[k] === r.a);

/** Reihenfolge: seq enthält die Indizes von item.a in der getippten Reihenfolge */
export const checkOrder = (item, seq) => seq.length === item.a.length && seq.every((v, k) => v === k);

/* ---------- Zufall ---------- */

export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (rand, arr) => arr[Math.floor(rand() * arr.length)];
export function shuffle(arr, rand) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- Aufgabengeneratoren ----------
   Aufgaben sind Datenobjekte:
   choice:  { kind, q, fig?, opts: [Text], a, why }
   input:   { kind, q, a, tol?, unit?, show, steps, why? }
   selects: { kind, q, fig?, rows: [{ label, num?, a }], opts: [Text], why? }   je Zeile ein Auswahlfeld
   order:   { kind, q, a: [Schritte in richtiger Reihenfolge], why? }
   fig: { svg: Name, nums?: { Teil: Nummer } } oder { code: Text }; gezeichnet wird in der Oberfläche.
   Signatur: GEN[name](rand, Stufe 0..2, data, arg). data kommt aus content.js. */

const OKULAR = [5, 10, 10, 10, 15];
const OBJEKTIV = [4, 10, 40, 60, 100];

export const GEN = {
  /** Gesamtvergrößerung = Okular · Objektiv, auf Stufe 2 auch rückwärts */
  magnif(rand, lvl) {
    const ok = pick(rand, OKULAR), ob = pick(rand, OBJEKTIV), tot = ok * ob;
    if (lvl < 2 || rand() < 0.5) {
      return { kind: 'input', q: `Okular ${ok}-fach, Objektiv ${ob}-fach. Wie stark ist das Bild insgesamt vergrößert?`,
        hint: lvl === 0 ? 'Gesamtvergrößerung = Okular · Objektiv' : '', a: tot, unit: '-fach', show: `${fmt(tot)}-fach`,
        steps: [`Gesamtvergrößerung = Okular · Objektiv`, `${ok} · ${ob} = ${fmt(tot)}`] };
    }
    return { kind: 'input', q: `Du willst eine ${fmt(tot)}-fache Vergrößerung. Dein Okular vergrößert ${ok}-fach. Welches Objektiv brauchst du?`,
      a: ob, unit: '-fach', show: `${ob}-fach`,
      steps: [`Okular · Objektiv = Gesamt, also Objektiv = Gesamt : Okular`, `${fmt(tot)} : ${ok} = ${ob}`] };
  },

  /** Abbildung beschriften: Stufe 0 drei Teile, Stufe 1 fünf, Stufe 2 alle */
  label(rand, lvl, data, fig) {
    const parts = data.figs[fig].parts;
    const n = [3, 5, parts.length][lvl];
    const chosen = new Set(shuffle(parts, rand).slice(0, n));
    const order = parts.filter(p => chosen.has(p));   // Nummern in Bildreihenfolge (oben nach unten)
    const nums = Object.fromEntries(order.map((p, k) => [p, k + 1]));
    return { kind: 'selects', q: `Beschrifte: ${data.figs[fig].title}.`, fig: { svg: fig, nums },
      rows: order.map((p, k) => ({ label: String(k + 1), num: true, a: p })),
      opts: [...parts, ...(data.figs[fig].distract || [])].sort((x, y) => x.localeCompare(y, 'de')) };
  },

  /** Ein Teil ist markiert: Name und Aufgabe wählen */
  partFn(rand, _lvl, data, fig) {
    const info = data.figs[fig].fn;
    const names = Object.keys(info);
    const p = pick(rand, names);
    const others = shuffle(names.filter(x => x !== p), rand).slice(0, 2);
    const opt = x => `${x}: ${info[x]}`;
    return { kind: 'choice', q: `Was ist das markierte Teil (1), und welche Aufgabe hat es?`, fig: { svg: fig, nums: { [p]: 1 } },
      opts: [opt(p), ...others.map(opt)], a: 0, why: opt(p) };
  },

  /** Versuch: Variablen, Konstante und Kontrollgruppe zuordnen */
  variables(rand, lvl, data) {
    const x = pick(rand, data.experiments);
    const rows = [['unabhängige Variable', x.uv], ['abhängige Variable', x.av], ['Konstante', x.k], ['Kontrollgruppe', x.kg]];
    return { kind: 'selects', q: `<b>${x.title}</b><br>${x.setup}`, hint: lvl === 0 ? 'Unabhängig = das, was du absichtlich veränderst. Abhängig = das, was du misst oder beobachtest.' : '',
      rows: rows.map(([label, a]) => ({ label, a })), opts: rows.map(r => r[1]), why: x.why };
  },

  /** Wortgleichung mit Lücken (je Seite höchstens eine Lücke, damit die Reihenfolge eindeutig ist) */
  equation(rand, lvl, _data, which) {
    const fs = which ? which === 'fs' : rand() < 0.5;
    const L = fs ? ['Wasser', 'Kohlenstoffdioxid'] : ['Glukose', 'Sauerstoff'];
    const R = fs ? ['Sauerstoff', 'Glukose'] : ['Kohlenstoffdioxid', 'Wasser'];
    const gaps = lvl === 0 ? [rand() < 0.5 ? ['L', Math.floor(rand() * 2)] : ['R', Math.floor(rand() * 2)]]
      : [['L', Math.floor(rand() * 2)], ['R', Math.floor(rand() * 2)]];
    let n = 0;
    const rows = [];
    const side = (arr, s) => arr.map((w, k) => {
      if (!gaps.some(([gs, gk]) => gs === s && gk === k)) return w;
      rows.push({ label: `Lücke ${++n}`, a: w });
      return `[ ${n} ]`;
    }).join(' + ');
    const code = fs ? `${side(L, 'L')}  —Lichtenergie→  ${side(R, 'R')}` : `${side(L, 'L')}  →  ${side(R, 'R')}  + Energie`;
    return { kind: 'selects', q: `Ergänze die Wortgleichung der <b>${fs ? 'Fotosynthese' : 'Zellatmung'}</b>.`, fig: { code },
      hint: lvl === 0 ? (fs ? 'Fotosynthese baut auf: Aus energiearmen Stoffen entsteht der energiereiche Zucker.' : 'Zellatmung baut ab: Der Zucker wird mit Sauerstoff zerlegt.') : '',
      rows, opts: ['Wasser', 'Kohlenstoffdioxid', 'Sauerstoff', 'Glukose', 'Stärke', 'Stickstoff'],
      why: fs ? 'Fotosynthese: Wasser + Kohlenstoffdioxid → Sauerstoff + Glukose (mit Lichtenergie)' : 'Zellatmung: Glukose + Sauerstoff → Kohlenstoffdioxid + Wasser (Energie wird frei)' };
  },

  /** Gewebe des Laubblatts und ihre Aufgabe (Tabelle wie im Buch, Aufgabe 1 S. 24) */
  tissue(rand, lvl, data) {
    const ts = shuffle(data.tissues, rand).slice(0, [3, 4, 5][lvl]);
    return { kind: 'selects', q: 'Ordne jeder Gewebeschicht ihre Aufgabe zu.', rows: ts.map(t => ({ label: t.name, a: t.fn })), opts: ts.map(t => t.fn) };
  },
};

/**
 * Baut die Aufgabenliste einer Übung.
 * ex: { items?: Aufgaben, gens?: [[Generator, Anzahl, arg?]], pick?: [[Übungs-ID, Anzahl]], mix?: true, scaffold?: true }
 * scaffold: Die k-te Aufgabe eines Generators bekommt Stufe k (0 = viel Hilfe, 2 = wie in der KA).
 */
export function buildItems(ex, rand, lookup = () => null, data = {}) {
  let list = [...(ex.items || [])];
  for (const [id, n] of ex.pick || []) {
    const src = lookup(id);
    if (src) list.push(...shuffle(src.items || [], rand).slice(0, n));
  }
  for (const [g, n, arg] of ex.gens || []) for (let k = 0; k < n; k++) list.push(GEN[g](rand, ex.scaffold ? Math.min(k, 2) : 2, data, arg));
  if (ex.mix) list = shuffle(list, rand);
  return list.map(it => shuffleOpts(it, rand));
}

/** Mischt Antworten (choice), Auswahllisten (selects) und Startreihenfolge (order) */
export function shuffleOpts(it, rand) {
  if (it.kind === 'choice' && !it.fixed) {
    const order = shuffle(it.opts.map((_, i) => i), rand);
    return { ...it, opts: order.map(i => it.opts[i]), a: order.indexOf(it.a) };
  }
  if (it.kind === 'selects' && !it.fixed && !it.fig?.svg) return { ...it, opts: shuffle(it.opts, rand) };
  if (it.kind === 'order') {
    let shown;
    do shown = shuffle(it.a.map((_, i) => i), rand); while (it.a.length > 1 && shown.every((v, k) => v === k));
    return { ...it, shown };
  }
  return it;
}

/* ---------- Lernstand ---------- */

export const KEY = 'chloro-v1';
export const freshState = () => ({ v: 1, ex: {} });

export function migrate(o) {
  const f = freshState();
  if (!o || typeof o !== 'object') return f;
  return { ...f, ...o, ex: { ...(o.ex || {}) } };
}

export function recordExercise(S, id, score, total) {
  const r = total ? score / total : 0;
  const old = S.ex[id] || { best: 0, runs: 0 };
  return { ...S, ex: { ...S.ex, [id]: { best: Math.max(old.best, r), last: r, runs: old.runs + 1 } } };
}

export function topicProgress(S, topic) {
  const done = topic.exercises.filter(e => S.ex[e.id]).length;
  return { done, total: topic.exercises.length };
}
