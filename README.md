# Chloro

[![CI & Deploy](https://github.com/ReinkeSven/bio/actions/workflows/ci.yml/badge.svg)](https://github.com/ReinkeSven/bio/actions/workflows/ci.yml)

Lern-App Biologie 8. Klasse für die Klassenarbeit zur Fotosynthese, als installierbare Web-App fürs Handy.

**App:** https://reinkesven.github.io/bio/

## Themen (nach Lernzettel)

1. Fotosynthese und Versuche (Buch S. 8–10, Abb. 03–05, Nachweisreaktionen)
2. Pflanzen sind aus Zellen aufgebaut (S. 14–15, Schemazeichnung)
3. Wissenschaftlich arbeiten (Arbeitsblatt: Variablen, Konstanten, Kontrollgruppe)
4. Das Lichtmikroskop (S. 18–19: Bau, Bedienung, Zeichnen)
5. Das Laubblatt (S. 22–24: Blattgewebe, Spaltöffnungen, CAM nur 8D)
6. Zellatmung und Fotosynthese (S. 28–29: Stoff- und Energieumwandlung)
7. Probe-KA

Jedes Thema hat Erklärungen, Merksätze und Übungen. Aufgabenarten: Auswahl, Beschriften von Abbildungen (Zelle, Mikroskop, Blattquerschnitt), Zuordnen (Variablen, Gewebe, Wortgleichungen), Reihenfolge und Rechnen (Vergrößerung). Generierte Aufgaben ändern sich bei jedem Durchgang und werden in der Übung schrittweise schwerer.

Die Abbildungen sind selbst gezeichnet (SVG). Inhalte der Arbeitsblätter lagen nicht vor und sind als „mit Heft abgleichen“ markiert.

## Daten

Der Fortschritt liegt nur im Browser (`localStorage`). Kein Server, kein Tracking.

## Entwicklung

```bash
npm install
npm run check   # ESLint und Unit-Tests
npm start       # http://localhost:8080
```

## Lizenz

[MIT](LICENSE)
