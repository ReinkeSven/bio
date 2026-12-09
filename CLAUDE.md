# Hinweise für Claude

- Lerninhalte (Themen, Erklärungen, Merksätze, Übungen) und Generator-Daten (`DATA`) gehören in `app/js/content.js` (reine Daten).
- Aufgabengeneratoren und Prüflogik gehören in `app/js/model.js` (reine Funktionen, Zufall injizierbar) und werden in `tests/` getestet.
- Abbildungen (SVG) in `app/js/figures.js`. Teilenamen müssen mit `DATA.figs` übereinstimmen (Test prüft das).
- `app/` wird unverändert ausgeliefert: kein Build-Schritt, keine Laufzeit-Abhängigkeiten.
- Vor jedem Commit `npm run check`.
- Bei Änderungen in `app/` die Version erhöhen, gleichlautend in `app/sw.js`, `app/js/app.js` und `package.json`.
- Keine Buchscans ins Repo (öffentlich, urheberrechtlich geschützt).
- Begriffe wie im Buch (Biologie 8, Kapitel „Wie Pflanzen und Tiere leben“). CAM-Pflanzen nur 8D.
- UI-Texte auf Deutsch, Zielgruppe 8. Klasse Gymnasium. Bewusst schlicht halten.
