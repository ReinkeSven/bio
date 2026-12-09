import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fmt, parseNum, checkInput, checkSelects, checkOrder, seeded, GEN, buildItems, shuffleOpts, recordExercise, migrate, freshState, topicProgress } from '../app/js/model.js';
import { TOPICS, DATA, exerciseById } from '../app/js/content.js';
import { figParts, figSvg } from '../app/js/figures.js';

test('Zahlen formatieren und einlesen', () => {
  assert.equal(fmt(400), '400');
  assert.equal(fmt(1500), '1 500');
  assert.equal(parseNum('400'), 400);
  assert.equal(parseNum('400x'), 400);
  assert.equal(parseNum('400-fach'), 400);
  assert.equal(parseNum('1.000'), 1000);
  assert.equal(parseNum('12,5'), 12.5);
  assert.ok(Number.isNaN(parseNum('viel')));
});

test('Prüfen: Eingabe, Auswahlfelder, Reihenfolge', () => {
  assert.ok(checkInput({ a: 400 }, '400'));
  assert.ok(!checkInput({ a: 400 }, '50'));
  assert.deepEqual(checkSelects({ rows: [{ a: 'x' }, { a: 'y' }] }, ['x', 'z']), [true, false]);
  assert.ok(checkOrder({ a: ['a', 'b', 'c'] }, [0, 1, 2]));
  assert.ok(!checkOrder({ a: ['a', 'b', 'c'] }, [1, 0, 2]));
  assert.ok(!checkOrder({ a: ['a', 'b', 'c'] }, [0, 1]));
});

test('Vergrößerung: Okular mal Objektiv', () => {
  const rand = seeded(3);
  for (let k = 0; k < 200; k++) {
    const it = GEN.magnif(rand, k % 3);
    const [a, b] = it.steps[1].replace(/\u202f/g, '').split(' = ')[0].split(/ [·:] /).map(Number);
    assert.equal(it.a, it.steps[1].includes('·') ? a * b : a / b);
    assert.ok(Number.isInteger(it.a));
  }
});

test('Abbildungen und Inhaltsdaten passen zusammen', () => {
  for (const name of ['cell', 'micro', 'leaf']) {
    assert.deepEqual([...DATA.figs[name].parts].sort(), [...figParts(name)].sort(), name);
    assert.deepEqual(Object.keys(DATA.figs[name].fn).sort(), [...figParts(name)].sort(), `${name} fn`);
    const svg = figSvg(name);
    for (const p of figParts(name)) assert.ok(svg.includes(`>${p}<`), `${name}: ${p}`);
    const nums = figSvg(name, { [figParts(name)[0]]: 1 });
    assert.ok(!nums.includes(`>${figParts(name)[0]}<`), 'nummerierte Abbildung verrät keinen Namen');
  }
});

test('Beschriften: Stufen, Nummern in Bildreihenfolge, Lösung in den Optionen', () => {
  const rand = seeded(11);
  for (const fig of ['cell', 'micro', 'leaf']) {
    const parts = DATA.figs[fig].parts;
    for (const lvl of [0, 1, 2]) {
      const it = GEN.label(rand, lvl, DATA, fig);
      assert.equal(it.rows.length, [3, 5, parts.length][lvl]);
      const idx = it.rows.map(r => parts.indexOf(r.a));
      assert.deepEqual(idx, [...idx].sort((x, y) => x - y));
      it.rows.forEach((r, k) => { assert.equal(it.fig.nums[r.a], k + 1); assert.ok(it.opts.includes(r.a)); });
    }
  }
});

test('Wortgleichung: Lücken eindeutig, Lösung wählbar', () => {
  const rand = seeded(5);
  for (let k = 0; k < 200; k++) {
    const it = GEN.equation(rand, k % 3, DATA, k % 2 ? 'fs' : 'za');
    assert.equal(it.rows.length, k % 3 === 0 ? 1 : 2);
    for (const r of it.rows) assert.ok(it.opts.includes(r.a));
    assert.equal(new Set(it.rows.map(r => r.a)).size, it.rows.length);
    const shown = it.fig.code.replace(/\[ \d \]/g, '');
    for (const r of it.rows) assert.ok(!shown.includes(r.a), it.fig.code);
  }
});

test('Variablen und Gewebe: jede Lösung genau einmal', () => {
  const rand = seeded(9);
  for (let k = 0; k < 50; k++) {
    const v = GEN.variables(rand, k % 3, DATA);
    assert.equal(new Set(v.opts).size, 4);
    v.rows.forEach(r => assert.ok(v.opts.includes(r.a)));
    const t = GEN.tissue(rand, k % 3, DATA);
    assert.equal(new Set(t.opts).size, t.rows.length);
  }
});

test('Reihenfolge-Aufgaben starten nie schon sortiert', () => {
  const rand = seeded(2);
  const it = { kind: 'order', a: ['a', 'b', 'c'] };
  for (let k = 0; k < 100; k++) assert.ok(!shuffleOpts(it, rand).shown.every((v, j) => v === j));
});

test('Inhalte: IDs eindeutig, Aufgaben gültig, alle Übungen baubar', () => {
  const ids = TOPICS.flatMap(t => t.exercises.map(e => e.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(TOPICS.map(t => t.id)).size, TOPICS.length);
  const rand = seeded(1);
  for (const t of TOPICS) {
    assert.ok(t.tldr.length && t.learn.length && t.merk.length && t.exercises.length, t.id);
    for (const ex of t.exercises) {
      for (const [id] of ex.pick || []) assert.ok(exerciseById(id), `${ex.id}: pick ${id}`);
      for (const [g] of ex.gens || []) assert.ok(GEN[g], `${ex.id}: Generator ${g}`);
      for (let run = 0; run < 20; run++) {
        const items = buildItems(ex, rand, exerciseById, DATA);
        assert.ok(items.length > 0, ex.id);
        for (const it of items) {
          if (it.kind === 'choice') {
            assert.ok(it.a >= 0 && it.a < it.opts.length, `${ex.id}: ${it.q}`);
            assert.equal(new Set(it.opts).size, it.opts.length, `${ex.id}: doppelte Antwort in ${it.q}`);
          }
          if (it.kind === 'selects') for (const r of it.rows) assert.ok(it.opts.includes(r.a), `${ex.id}: ${r.a}`);
          if (it.kind === 'order') assert.equal(it.shown.length, it.a.length);
        }
      }
    }
  }
});

test('Lernstand', () => {
  let S = migrate(null);
  assert.deepEqual(S, freshState());
  S = recordExercise(S, 'fs-grund', 8, 10);
  S = recordExercise(S, 'fs-grund', 6, 10);
  assert.equal(S.ex['fs-grund'].best, 0.8);
  assert.equal(S.ex['fs-grund'].runs, 2);
  assert.equal(topicProgress(S, TOPICS[0]).done, 1);
});
