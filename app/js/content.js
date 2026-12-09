// Lerninhalte: Themen, Erklärungen, Merksätze, Übungen. Reine Daten, kein DOM.
// Grundlage: Lernzettel KA Biologie 8A/8D und Buch S. 8–10, 14–15, 18–19, 22–24, 28–29.
// Arbeitsblatt-Inhalte (Nachweisreaktionen, wissenschaftliches Arbeiten) lagen nicht vor: Standardstoff, mit Heft abgleichen.
//
// Topic:    { id, title, short, src, tldr: [..], learn: [Abschnitt], merk: [..], exercises: [..] }
// Abschnitt: { h, tag?, cls?, key?, list?, steps?, table?: { head, rows }, fig?: Name, warn?, ex?, note?, more?: [..] }
// Übung:    { id, title, items?: [Aufgabe], gens?: [[Generator, Anzahl, arg?]], pick?: [[Übungs-ID, Anzahl]], mix?, scaffold? }
// Aufgabe:  choice { q, opts, a, why } · order { q, a: [Schritte richtig sortiert], why } · selects (siehe model.js)

const ch = (q, opts, a, why) => ({ kind: 'choice', q, opts, a, why });
const rf = (q, right, why) => ({ ...ch(q, ['richtig', 'falsch'], right ? 0 : 1, why), fixed: true });
const ord = (q, a, why) => ({ kind: 'order', q, a, why });

/* ---------- Daten für die Generatoren ---------- */

export const DATA = {
  figs: {
    cell: {
      title: 'grüne Pflanzenzelle (Schema)',
      parts: ['Zellkern', 'Zellmembran', 'Chloroplast', 'Vakuole', 'Zellplasma', 'Zellwand'],
      distract: ['Kutikula', 'Spaltöffnung'],
      fn: {
        Zellwand: 'gibt der Zelle Stabilität (enthält Fasern aus Zellulose)',
        Zellmembran: 'grenzt das Zellplasma nach außen ab, liegt innen an der Zellwand',
        Zellplasma: 'Grundsubstanz der Zelle, darin liegen Zellkern und Chloroplasten',
        Zellkern: 'steuert die Vorgänge in der Zelle',
        Vakuole: 'großer Raum mit Zellsaft, von einer Biomembran umgeben',
        Chloroplast: 'enthält Chlorophyll, hier läuft die Fotosynthese ab',
      },
    },
    micro: {
      title: 'Lichtmikroskop',
      parts: ['Okular', 'Tubus', 'Objektivrevolver', 'Stativ', 'Objektiv', 'Objekttisch', 'Blende', 'Triebrad', 'Mikroskopleuchte', 'Fuß'],
      distract: ['Deckgläschen', 'Lupe'],
      fn: {
        Okular: 'Linse, durch die man schaut; vergrößert das Bild',
        Tubus: 'Röhre mit dem Okular am oberen Ende',
        Objektivrevolver: 'dreht verschiedene Objektive über das Objekt',
        Objektiv: 'Linse nah am Objekt; vergrößert das Objekt',
        Objekttisch: 'Auflage für den Objektträger',
        Blende: 'regelt Helligkeit und Kontrast',
        Triebrad: 'verändert den Abstand zwischen Objekttisch und Objektiv, stellt scharf',
        Mikroskopleuchte: 'durchleuchtet das Objekt von unten',
        Stativ: 'hält die Teile zusammen; daran trägt man das Mikroskop',
        Fuß: 'gibt dem Mikroskop sicheren Stand',
      },
    },
    leaf: {
      title: 'Querschnitt durch ein Laubblatt',
      parts: ['Kutikula', 'obere Epidermis', 'Palisadengewebe', 'Schwammgewebe', 'Blattader', 'Hohlraum', 'Schließzelle', 'untere Epidermis', 'Spaltöffnung'],
      distract: ['Zellkern', 'Wurzel'],
      fn: {
        Kutikula: 'Wachsschicht, vermindert den Wasserverlust',
        'obere Epidermis': 'lückenlose Schutzschicht ohne Chloroplasten',
        Palisadengewebe: 'dicht stehende Zellen mit vielen Chloroplasten, Hauptort der Fotosynthese',
        Schwammgewebe: 'lockere Zellen mit Lufträumen, für den Gasaustausch',
        Blattader: 'Leitungsbahnen, verteilen Wasser und Stoffe im Blatt',
        'untere Epidermis': 'untere Schutzschicht, enthält die Spaltöffnungen',
        Spaltöffnung: 'Öffnung für Gasaustausch und Transpiration',
        Schließzelle: 'öffnet und schließt die Spaltöffnung',
        Hohlraum: 'luftgefüllter Raum über der Spaltöffnung, Teil des Luftverteilungssystems',
      },
    },
  },

  tissues: [
    { name: 'Kutikula', fn: 'Wachsschicht: vermindert den Wasserverlust' },
    { name: 'obere Epidermis', fn: 'lückenlose Schutzschicht mit verdickten Zellwänden, ohne Chloroplasten' },
    { name: 'Palisadengewebe', fn: 'lange, dicht stehende Zellen mit sehr vielen Chloroplasten: Hauptort der Fotosynthese' },
    { name: 'Schwammgewebe', fn: 'rundliche, locker liegende Zellen mit luftgefüllten Zwischenräumen: Gasaustausch' },
    { name: 'Blattader', fn: 'Leitungsbahnen: verteilen Wasser und Stoffe im Blatt' },
    { name: 'untere Epidermis', fn: 'Schutzschicht an der Unterseite mit Spaltöffnungen' },
    { name: 'Spaltöffnungen', fn: 'zwischen zwei Schließzellen: Gasaustausch und Transpiration, können sich schließen' },
  ],

  experiments: [
    { title: 'Stärke im Licht (Buch S. 9, Abb. 04)', setup: 'Bei einer Pflanze wird ein Streifen auf einigen Blättern mit Alufolie abgedeckt. Nach einem sonnigen Tag macht man den Stärketest.',
      uv: 'Licht: Blattteil abgedeckt oder nicht', av: 'Stärke im Blatt (Färbung mit Iodlösung)', k: 'dieselbe Pflanze, gleiche Zeit, gleiche Temperatur', kg: 'der nicht abgedeckte Teil des Blattes',
      why: 'Nur das Licht wird verändert. Ergebnis: Nur belichtete Teile werden blau-schwarz, also braucht Fotosynthese Licht.' },
    { title: 'Grün-weißes Blatt (Buch S. 10, Abb. 05)', setup: 'Ein panaschiertes Blatt (grüne und weiße Bereiche) wird belichtet, entfärbt und mit Iodlösung getestet.',
      uv: 'Chlorophyll: grüner oder weißer Bereich', av: 'Stärkenachweis (Blaufärbung)', k: 'gleiches Blatt, gleiche Belichtung', kg: 'die grünen Bereiche des Blattes',
      why: 'Nur grüne Bereiche zeigen Stärke. Fotosynthese braucht Chlorophyll.' },
    { title: 'Kresse im Dunkeln', setup: 'Zwei Schalen mit je 30 Kressesamen werden gleich gegossen. Eine steht am Fenster, eine im Schrank. Nach 7 Tagen misst man die Höhe.',
      uv: 'Licht: Fenster oder Schrank', av: 'Höhe der Kresse nach 7 Tagen', k: 'gleiche Samenzahl, Wassermenge und Temperatur', kg: 'die Schale am Fenster (normale Bedingungen)',
      why: 'Nur der Standort (Licht) unterscheidet sich, gemessen wird die Höhe.' },
    { title: 'Wasserpest und Licht', setup: 'Ein Zweig Wasserpest steht im Wasser. Eine Lampe wird in 10, 20 und 40 cm Abstand aufgestellt. Man zählt die Gasbläschen pro Minute.',
      uv: 'Abstand der Lampe (Lichtstärke)', av: 'Anzahl der Gasbläschen pro Minute', k: 'gleicher Zweig, gleiche Wassertemperatur', kg: 'gleicher Aufbau, aber ohne Wasserpest',
      why: 'Der Ansatz ohne Pflanze zeigt, dass die Bläschen wirklich von der Pflanze kommen.' },
    { title: 'Bohnen mit Dünger', setup: 'Zehn Bohnenpflanzen bekommen Dünger, zehn bekommen keinen. Nach 3 Wochen misst man die Höhe.',
      uv: 'Dünger: ja oder nein', av: 'Höhe der Pflanzen nach 3 Wochen', k: 'gleiche Sorte, gleiches Licht, gleiche Wassermenge', kg: 'die Pflanzen ohne Dünger',
      why: 'Die Pflanzen ohne Dünger sind der Vergleich, an dem man die Wirkung des Düngers sieht.' },
    { title: 'Keimung und Temperatur', setup: 'Je 20 Kressesamen keimen bei 10 °C, 20 °C und 30 °C. Nach 3 Tagen zählt man, wie viele gekeimt sind.',
      uv: 'Temperatur', av: 'Anzahl der gekeimten Samen nach 3 Tagen', k: 'gleiche Samenzahl, Wassermenge und Licht', kg: 'der Ansatz bei Zimmertemperatur (20 °C)',
      why: 'Verändert wird nur die Temperatur, gezählt werden die gekeimten Samen.' },
    { title: 'Wasserverlust über die Blattunterseite', setup: 'Zwei gleich große Zweige stehen in Messzylindern mit Wasser. Bei einem werden die Blattunterseiten mit Vaseline bestrichen. Nach 2 Tagen liest man ab, wie viel Wasser fehlt.',
      uv: 'Blattunterseite mit Vaseline oder ohne', av: 'Wasserverlust im Messzylinder', k: 'gleich große Zweige, gleicher Standort, gleiche Wassermenge', kg: 'der Zweig ohne Vaseline',
      why: 'Vaseline verschließt die Spaltöffnungen an der Unterseite. Der Zweig verliert dann viel weniger Wasser.' },
  ],
};

/* ---------- Themen ---------- */

export const TOPICS = [
  {
    id: 'fs',
    title: 'Fotosynthese und Versuche',
    short: 'Buch S. 8–10: Glukose, Stärke, Licht, Chlorophyll',
    tldr: [
      'Wasser + Kohlenstoffdioxid <b>—Lichtenergie→</b> Sauerstoff + Glukose',
      'Lichtenergie wird in <b>chemische Energie</b> der Glukose umgewandelt. Aus Glukose macht die Pflanze <b>Stärke</b> (Speicher).',
      'Drei Versuche: Apfelbaum (Masse kommt aus der Luft), abgedeckte Blätter (Licht nötig), grün-weiße Blätter (Chlorophyll nötig).',
    ],
    learn: [
      { h: 'Pflanzen ernähren sich selbst', key: 'Pflanzen bauen aus Wasser und Kohlenstoffdioxid Glukose (Traubenzucker). Dabei entsteht Sauerstoff.', list: [
        'Wasser kommt über die Wurzeln, Kohlenstoffdioxid aus der Luft.',
        'Energie dafür liefert das <b>Sonnenlicht</b>. Die Lichtenergie wird in <b>chemische Energie</b> der Glukose umgewandelt.',
        'Stoffumwandlung <b>und</b> Energieumwandlung finden gleichzeitig statt.',
        'Aus Glukose bildet die Pflanze <b>Stärke</b>, einen Speicherstoff (Vielfachzucker aus Hunderten Traubenzucker-Bausteinen).',
        'Pflanzen sind <b>autotroph</b> (griech. „sich selbst ernährend“).',
        '<b>Biomasse</b> = die Masse, die in Lebewesen gebunden ist (Früchte, Wurzeln, Stängel, Blätter).',
      ], ex: 'Wasser + Kohlenstoffdioxid → Sauerstoff + Glukose (mit Lichtenergie)<br>Glukose → Stärke (Speicherung)' },
      { h: 'Versuch 1: Woher kommt die Masse? (Abb. 03)', table: { head: ['', 'Beginn', 'nach 5 Jahren'], rows: [
        ['Biomasse Baum', '2,5 kg', '84,5 kg'], ['Trockenmasse Baum', '0,3 kg', '9,2 kg'], ['Erde im Topf', '90 kg', '89,94 kg'],
      ] }, list: [
        '<b>Beobachtung:</b> Die Trockenmasse des Baums wächst um 8,9 kg. Die Erde verliert nur 0,06 kg (60 g).',
        '<b>Schluss:</b> Die Masse kann nicht aus der Erde stammen. Sie kommt aus der <b>Luft</b>: Die Pflanze nimmt Kohlenstoffdioxid auf und baut daraus mit Wasser Glukose.',
        'Die Biomasse besteht überwiegend aus Wasser. Deshalb schaut man auf die <b>Trockenmasse</b> (ohne Wasser).',
      ], key: '„Pflanzen leben von Luft und Licht.“ Der Baustoff kommt aus der Luft (CO₂), die Energie aus dem Licht.' },
      { h: 'Versuch 2: Brauchen Pflanzen Licht? (Abb. 04)', fig: 'starch', steps: [
        'Auf einigen Blättern wird ein Streifen mit Alufolie abgedunkelt. Die Pflanze steht im Licht.',
        'Blatt abnehmen und <b>entfärben</b> (Chlorophyll herauslösen), damit man die Farbe sieht.',
        'Iodlösung auftropfen (Stärkenachweis).',
        '<b>Ergebnis:</b> Belichtete Teile werden blau-schwarz, der abgedunkelte Streifen bleibt hell.',
        '<b>Erklärung:</b> Im Dunkeln entsteht keine Stärke. Für die Fotosynthese ist Licht nötig.',
      ] },
      { h: 'Versuch 3: Brauchen Pflanzen Chlorophyll? (Abb. 05)', fig: 'varieg', list: [
        '<b>Panaschierte</b> Blätter haben grüne und weiße Bereiche.',
        'Nach Belichtung, Entfärben und Iodlösung färben sich nur die <b>grünen</b> Bereiche blau.',
        'In den weißen Bereichen ist keine Stärke, dort findet keine Fotosynthese statt.',
        '<b>Erklärung:</b> Fotosynthese braucht den grünen Blattfarbstoff <b>Chlorophyll</b>. Er nimmt die Sonnenenergie auf.',
        'Alle grünen Pflanzenteile können Fotosynthese betreiben, Hauptort sind die Laubblätter.',
      ] },
      { h: 'Rote Blätter (Blutbuche, Abb. 06)', list: [
        'Trennt man die Farbstoffe eines roten Blattes, findet man <b>auch Chlorophyll</b> und einen roten Farbstoff.',
        'Der rote Farbstoff überdeckt das Grün. Die Blutbuche betreibt trotzdem Fotosynthese.',
        'Der rote Farbstoff schützt das Blatt vor zu starker Sonne.',
      ] },
      { h: 'Nachweisreaktionen', tag: 'Arbeitsblatt', table: { head: ['Stoff', 'Nachweis', 'positiv, wenn …'], rows: [
        ['Stärke', 'Iod-Kaliumiodid-Lösung (Lugolsche Lösung)', 'blau-schwarz bis violett'],
        ['Sauerstoff', 'Glimmspanprobe', 'glimmender Span flammt auf'],
        ['Kohlenstoffdioxid', 'Kalkwasser', 'Kalkwasser wird trüb'],
        ['Glukose', 'Glukose-Teststreifen (oder Fehling-Probe)', 'Streifen verfärbt sich (Fehling: ziegelrot)'],
      ] }, list: [
        'Vor dem Stärketest: Blatt kurz in <b>kochendes Wasser</b>, dann in <b>heißen Alkohol</b> (im Wasserbad, nie über offener Flamme). Der Alkohol löst das Chlorophyll, das Blatt wird hell.',
        'Iodlösung selbst ist gelb-braun. Bleibt es gelb-braun: keine Stärke.',
      ], note: 'Das Arbeitsblatt lag beim Erstellen nicht vor. Mit dem Heft abgleichen.' },
    ],
    merk: [
      'Fotosynthese: Wasser + Kohlenstoffdioxid → Sauerstoff + Glukose (mit Lichtenergie).',
      'Bei der Fotosynthese wird Lichtenergie in chemische Energie der Glukose umgewandelt. Aus Glukose bildet die Pflanze den Speicherstoff Stärke.',
      'Für die Fotosynthese braucht die Pflanze Licht und Chlorophyll.',
      'Pflanzen sind autotroph: Sie stellen ihre Nährstoffe selbst her.',
      'Stärke weist man mit Iodlösung nach (Blaufärbung).',
    ],
    exercises: [
      { id: 'fs-grund', title: 'Grundlagen der Fotosynthese', mix: true, items: [
        ch('Welche Stoffe braucht eine Pflanze für die Fotosynthese?', ['Wasser und Kohlenstoffdioxid', 'Sauerstoff und Glukose', 'Erde und Sauerstoff'], 0, 'Ausgangsstoffe sind Wasser (aus dem Boden) und Kohlenstoffdioxid (aus der Luft).'),
        ch('Welche Stoffe entstehen bei der Fotosynthese?', ['Sauerstoff und Glukose', 'Wasser und Kohlenstoffdioxid', 'Stärke und Kohlenstoffdioxid'], 0, 'Es entstehen Glukose (Zucker) und Sauerstoff.'),
        ch('Welche Energieumwandlung findet bei der Fotosynthese statt?', ['Lichtenergie → chemische Energie', 'Chemische Energie → Wärme', 'Bewegungsenergie → Lichtenergie'], 0, 'Die Energie des Lichts steckt danach als chemische Energie in der Glukose.'),
        ch('Was ist Stärke?', ['Ein Speicherstoff aus vielen Traubenzucker-Bausteinen', 'Ein Gas, das bei der Fotosynthese entsteht', 'Der grüne Blattfarbstoff'], 0, 'Stärke ist ein Vielfachzucker, gebildet aus Glukose.'),
        ch('Was bedeutet „autotroph“?', ['sich selbst ernährend', 'von anderen ernährt', 'ohne Licht lebend'], 0, 'Autotrophe Lebewesen stellen ihre Nährstoffe selbst her.'),
        ch('Was ist Biomasse?', ['Die Masse, die in Lebewesen gebunden ist', 'Die Masse der Erde im Topf', 'Nur die Masse der Früchte'], 0, 'Zur Biomasse gehören Früchte, Wurzeln, Stängel und Blätter.'),
        ch('Glukose ist ein anderes Wort für …', ['Traubenzucker', 'Stärke', 'Chlorophyll'], 0, 'Glukose = Traubenzucker.'),
        ch('„Foto“ und „Synthese“ kommen aus dem Griechischen. Was bedeuten sie?', ['Licht und Aufbau', 'Grün und Blatt', 'Luft und Wasser'], 0, 'phos = Licht, synthesis = Aufbau.'),
        rf('Pflanzen können auch ohne Licht Glukose herstellen.', false, 'Im Dunkeln findet keine Fotosynthese statt (Versuch mit abgedeckten Blättern).'),
        rf('Bei der Fotosynthese gibt die Pflanze Sauerstoff ab.', true, 'Sauerstoff ist ein Produkt der Fotosynthese.'),
      ] },
      { id: 'fs-gleichung', title: 'Wortgleichung ergänzen', scaffold: true, gens: [['equation', 4, 'fs']] },
      { id: 'fs-versuche', title: 'Die drei Versuche erklären', mix: true, items: [
        ch('Apfelbaum-Versuch: Die Trockenmasse wächst um 8,9 kg, die Erde verliert nur 0,06 kg. Was folgt daraus?', ['Die Masse stammt vor allem aus der Luft (Kohlenstoffdioxid).', 'Die Masse stammt aus der Erde.', 'Die Masse stammt nur aus dem Gießwasser.'], 0, 'Die Erde hat kaum abgenommen. Also kommt der Baustoff aus der Luft: Kohlenstoffdioxid.'),
        ch('Warum betrachtet man beim Apfelbaum die Trockenmasse und nicht nur die Biomasse?', ['Die Biomasse besteht überwiegend aus Wasser.', 'Die Trockenmasse ist leichter zu wiegen.', 'Die Biomasse ändert sich nicht.'], 0, 'Ohne das Wasser sieht man, wie viel neuer Stoff (aus CO₂) aufgebaut wurde.'),
        ch('Warum entfärbt man das Blatt vor dem Stärketest?', ['Damit man die Blaufärbung sehen kann', 'Damit die Stärke entsteht', 'Damit das Blatt Licht aufnimmt'], 0, 'Das Grün des Chlorophylls würde die Farbe verdecken.'),
        ch('Ein Blattstreifen war abgedunkelt. Nach dem Iodtest bleibt er hell. Warum?', ['Ohne Licht wurde dort keine Stärke gebildet.', 'Dort fehlt das Wasser.', 'Die Alufolie hat die Stärke aufgelöst.'], 0, 'Ohne Licht keine Fotosynthese, also keine Glukose und keine Stärke.'),
        ch('Beim panaschierten Blatt werden nur die grünen Bereiche blau. Was zeigt das?', ['Fotosynthese braucht Chlorophyll.', 'Fotosynthese braucht Wasser.', 'Weiße Bereiche speichern mehr Stärke.'], 0, 'Nur wo Chlorophyll ist, wird Licht aufgenommen und Stärke gebildet.'),
        ch('Womit weist man Stärke nach?', ['Iodlösung (färbt blau-schwarz)', 'Kalkwasser (wird trüb)', 'Glimmspan (flammt auf)'], 0, 'Iod-Kaliumiodid-Lösung färbt Stärke blau-schwarz bis violett.'),
        ch('Womit weist man Sauerstoff nach?', ['Glimmspanprobe', 'Iodlösung', 'Kalkwasser'], 0, 'Ein glimmender Span flammt in Sauerstoff auf.'),
        ch('Womit weist man Kohlenstoffdioxid nach?', ['Kalkwasser wird trüb', 'Iodlösung wird blau', 'Glimmspan flammt auf'], 0, 'Kalkwasserprobe.'),
        ch('Eine Blutbuche hat dunkelrote Blätter. Kann sie Fotosynthese betreiben?', ['Ja, ein roter Farbstoff überdeckt nur das Chlorophyll.', 'Nein, sie hat kein Chlorophyll.', 'Nur im Herbst.'], 0, 'Die Blätter enthalten Chlorophyll. Der rote Farbstoff schützt vor zu starker Sonne.'),
        ch('Wofür nutzt die Pflanze die Glukose?', ['Zum Wachsen, für andere Lebensvorgänge und zur Stärkebildung', 'Nur, um Sauerstoff herzustellen', 'Gar nicht, sie gibt sie ab'], 0, 'Mit Glukose wächst die Pflanze und bildet z. B. Früchte. Überschuss wird als Stärke gespeichert.'),
      ] },
      { id: 'fs-ablauf', title: 'Ablauf Stärketest', items: [
        ord('Bring den Stärketest in die richtige Reihenfolge.', [
          'Blattstreifen abdunkeln, Pflanze ins Licht stellen',
          'Blatt abnehmen und kurz in kochendes Wasser legen',
          'Blatt in heißem Alkohol entfärben',
          'Iodlösung auftropfen',
          'Färbung beobachten und auswerten',
        ], 'Erst belichten, dann entfärben, dann färben. Ohne Entfärben sieht man das Blau nicht.'),
      ] },
    ],
  },

  {
    id: 'zelle',
    title: 'Pflanzen sind aus Zellen aufgebaut',
    short: 'Buch S. 14–15: Zellbestandteile, Schemazeichnung',
    tldr: [
      'Bestandteile der Pflanzenzelle: <b>Zellwand, Zellmembran, Zellplasma, Zellkern, Vakuole, Chloroplasten</b>.',
      'Zellkern steuert, Chloroplasten machen Fotosynthese, Zellwand gibt Stabilität.',
      'Abgegrenzte Räume in der Zelle heißen <b>Kompartimente</b>.',
    ],
    learn: [
      { h: 'Blätter bestehen aus Zellen', list: [
        'Unter dem Mikroskop sieht ein Blatt der <b>Wasserpest</b> wie eine Mauer aus: fast rechteckige Einheiten in versetzten Reihen.',
        'Diese Einheiten heißen <b>Zellen</b>.',
      ] },
      { h: 'Die Pflanzenzelle (Schema)', fig: 'cell', table: { head: ['Bestandteil', 'Aufgabe / Merkmal'], rows: [
        ['<b>Zellwand</b>', 'Fasern aus Zellulose, gibt Stabilität'],
        ['<b>Zellmembran</b>', 'dünnes Häutchen um das Zellplasma, liegt innen an der Zellwand (im Mikroskop kaum zu sehen)'],
        ['<b>Zellplasma</b>', 'Flüssigkeit, Grundsubstanz der Zelle; darin liegen Zellkern und Chloroplasten'],
        ['<b>Zellkern</b>', 'kugelförmig, durchsichtig; steuert die Vorgänge der Zelle'],
        ['<b>Vakuole</b>', 'füllt den größten Teil der Zelle, mit Zellsaft gefüllt, von einer Biomembran umgeben'],
        ['<b>Chloroplasten</b>', 'kleine grüne Körperchen mit Chlorophyll; hier läuft die Fotosynthese ab'],
      ] } },
      { h: 'Warum liegen die Chloroplasten am Rand?', key: 'Weil die große Vakuole die Mitte der Zelle ausfüllt.', list: [
        'In der Wasserpest sieht die Mitte farblos aus. In der <b>roten Küchenzwiebel</b> ist die Vakuole rot gefärbt und daher gut zu sehen.',
        'Das Zellplasma mit Chloroplasten und Zellkern bleibt als schmaler Saum am Rand.',
      ] },
      { h: 'Kompartimente und Membranen', list: [
        'Zellen haben abgegrenzte Räume mit bestimmten Aufgaben: <b>Kompartimente</b> (z. B. Zellkern, Chloroplasten, Vakuole).',
        'Abgegrenzt werden sie durch dünne Häutchen, die <b>Biomembranen</b>.',
        'Die Biomembran um das Zellplasma heißt <b>Zellmembran</b>.',
      ] },
      { h: 'Ebenen im Mikroskop', list: [
        'Das Lichtmikroskop zeigt immer nur <b>eine Ebene</b> scharf.',
        'Stellt man nacheinander verschiedene Ebenen scharf, sieht man verschiedene Bestandteile.',
        'Erst alle Ebenen zusammen ergeben ein dreidimensionales Bild der Zelle.',
      ] },
      { h: 'Schemazeichnung anfertigen (Aufgabe S. 15)', steps: [
        'Rechteck mit abgerundeten Ecken und doppelter Linie: Zellwand.',
        'Direkt innen eine dünne Linie: Zellmembran.',
        'Große Vakuole in die Mitte.',
        'Zellkern und mehrere Chloroplasten an den Rand ins Zellplasma.',
        'Mit Lineal beschriften, Striche dürfen sich nicht kreuzen.',
      ] },
    ],
    merk: [
      'Pflanzen bestehen aus Zellen.',
      'Bestandteile der Pflanzenzelle: Zellwand (Stabilität), Zellmembran (Abgrenzung), Zellplasma (Grundsubstanz), Zellkern (Steuerung), Vakuole (Zellsaft), Chloroplasten (Fotosynthese).',
      'Abgegrenzte Räume mit bestimmten Aufgaben heißen Kompartimente. Sie sind von Biomembranen umgeben.',
    ],
    exercises: [
      { id: 'zelle-beschriften', title: 'Pflanzenzelle beschriften', scaffold: true, gens: [['label', 3, 'cell']] },
      { id: 'zelle-aufgaben', title: 'Bestandteile und Aufgaben', mix: true, gens: [['partFn', 3, 'cell']], items: [
        ch('Welcher Bestandteil steuert die Vorgänge in der Zelle?', ['Zellkern', 'Vakuole', 'Zellwand'], 0, 'Der Zellkern ist die „Steuerzentrale“.'),
        ch('Wo läuft die Fotosynthese ab?', ['In den Chloroplasten', 'Im Zellkern', 'In der Vakuole'], 0, 'Chloroplasten enthalten Chlorophyll.'),
        ch('Was gibt der Pflanzenzelle Stabilität?', ['Die Zellwand aus Zellulose', 'Die Zellmembran', 'Das Zellplasma'], 0, 'Die Zellwand enthält Fasern aus Zellulose.'),
        ch('Was füllt den größten Teil einer Pflanzenzelle aus?', ['Die Vakuole', 'Der Zellkern', 'Die Chloroplasten'], 0, 'Bei der roten Zwiebel sieht man sie gut, weil sie rot gefärbt ist.'),
        ch('Wie heißt das dünne Häutchen um die Vakuole?', ['Biomembran', 'Zellwand', 'Kutikula'], 0, 'Biomembranen grenzen Räume in der Zelle ab.'),
        ch('Warum liegen die Chloroplasten meist am Rand der Zelle?', ['Weil die Vakuole die Mitte ausfüllt', 'Weil dort mehr Wasser ist', 'Weil der Zellkern sie wegdrückt'], 0, 'Die große Vakuole lässt nur einen schmalen Saum Zellplasma übrig.'),
        ch('Warum ist die Zellmembran im Lichtmikroskop kaum zu sehen?', ['Sie liegt der Zellwand von innen eng an.', 'Sie ist durchsichtig grün.', 'Es gibt sie nur in Tierzellen.'], 0, 'Membran und Zellwand liegen direkt aufeinander.'),
        ch('Was sind Kompartimente?', ['Abgegrenzte Räume in der Zelle mit bestimmten Aufgaben', 'Die Zellen eines Blattes', 'Die Teile eines Mikroskops'], 0, 'Beispiele: Zellkern, Chloroplasten, Vakuole.'),
        ch('In welchem Bestandteil liegen Zellkern und Chloroplasten?', ['Im Zellplasma', 'In der Vakuole', 'In der Zellwand'], 0, 'Das Zellplasma ist die Grundsubstanz der Zelle.'),
        rf('Im Lichtmikroskop sieht man immer nur eine Ebene der Zelle scharf.', true, 'Darum stellt man nacheinander verschiedene Ebenen scharf.'),
      ] },
    ],
  },

  {
    id: 'forschen',
    title: 'Wissenschaftlich arbeiten',
    short: 'Arbeitsblatt: Variablen, Konstanten, Kontrollgruppe',
    tldr: [
      'Frage → Hypothese → Experiment → Beobachtung → Auswertung.',
      '<b>Unabhängige Variable:</b> das, was ich verändere. <b>Abhängige Variable:</b> das, was ich messe.',
      '<b>Konstanten</b> bleiben gleich. Die <b>Kontrollgruppe</b> ist der Vergleich ohne Veränderung.',
    ],
    learn: [
      { h: 'Der Weg zur Erkenntnis', tag: 'Arbeitsblatt', steps: [
        '<b>Beobachtung</b> und <b>Fragestellung</b>: Was will ich wissen?',
        '<b>Hypothese</b>: begründete Vermutung, die man überprüfen kann („Ich vermute, dass …, weil …“).',
        '<b>Experiment planen</b>: Was verändere ich, was messe ich, was halte ich gleich?',
        '<b>Durchführen</b> und genau <b>protokollieren</b>.',
        '<b>Auswerten</b>: Ergebnis beschreiben und deuten. Hypothese bestätigt oder widerlegt?',
      ] },
      { h: 'Kriterien für ein gutes Experiment', list: [
        'Es wird <b>nur eine Bedingung</b> verändert (die unabhängige Variable).',
        'Alle anderen Bedingungen bleiben gleich (<b>Konstanten</b>).',
        'Es gibt eine <b>Kontrollgruppe</b> zum Vergleich.',
        'Es ist <b>wiederholbar</b>: Andere erhalten bei gleichem Vorgehen das gleiche Ergebnis.',
        'Es wird <b>genau gemessen</b> und <b>protokolliert</b>, nicht geschätzt oder geraten.',
        'Am besten <b>mehrere</b> Pflanzen oder Ansätze, nicht nur einer (Zufall ausschließen).',
      ] },
      { h: 'Die vier Begriffe am Beispiel (Buch S. 9, Abb. 04)', table: { head: ['Begriff', 'Bedeutung', 'Im Stärke-Versuch'], rows: [
        ['<b>unabhängige Variable</b>', 'wird absichtlich verändert', 'Licht: abgedeckt oder nicht'],
        ['<b>abhängige Variable</b>', 'wird gemessen oder beobachtet', 'Stärke im Blatt (Blaufärbung)'],
        ['<b>Konstanten</b>', 'bleiben gleich, damit nur eine Ursache wirkt', 'gleiche Pflanze, Zeit, Temperatur, Wasser'],
        ['<b>Kontrollgruppe</b>', 'Vergleichsansatz ohne die Veränderung', 'der nicht abgedeckte Blattteil'],
      ] }, warn: 'Unabhängig und abhängig nicht verwechseln: Die abhängige Variable <b>hängt davon ab</b>, was ich verändere.',
      ex: 'Merkhilfe: „Ich ändere X und schaue, was mit Y passiert.“ X = unabhängig, Y = abhängig.',
      note: 'Das Arbeitsblatt lag beim Erstellen nicht vor. Begriffe und Kriterien mit dem Heft abgleichen.' },
      { h: 'Warum eine Kontrollgruppe?', list: [
        'Ohne Vergleich weiß man nicht, ob das Ergebnis wirklich an der Veränderung liegt.',
        'Beispiel: Bohnen mit Dünger wachsen 20 cm. Ist das viel? Erst die Bohnen <b>ohne</b> Dünger (Kontrollgruppe) zeigen es.',
      ] },
    ],
    merk: [
      'Unabhängige Variable: die Bedingung, die im Experiment absichtlich verändert wird.',
      'Abhängige Variable: das, was gemessen oder beobachtet wird.',
      'Konstanten: alle Bedingungen, die gleich gehalten werden.',
      'Kontrollgruppe: Vergleichsansatz ohne Veränderung der unabhängigen Variablen.',
      'Ein Experiment muss wiederholbar sein und genau protokolliert werden.',
    ],
    exercises: [
      { id: 'wa-variablen', title: 'Variablen zuordnen', scaffold: true, gens: [['variables', 4]] },
      { id: 'wa-begriffe', title: 'Begriffe und Kriterien', mix: true, items: [
        ch('Was ist die unabhängige Variable?', ['Die Bedingung, die ich absichtlich verändere', 'Das, was ich messe', 'Das, was gleich bleibt'], 0, 'Sie wird vom Forscher festgelegt und verändert.'),
        ch('Was ist die abhängige Variable?', ['Das, was ich messe oder beobachte', 'Die Bedingung, die ich verändere', 'Der Vergleichsansatz'], 0, 'Sie hängt von der unabhängigen Variablen ab.'),
        ch('Wozu dient eine Kontrollgruppe?', ['Zum Vergleich, um zu sehen, ob die Veränderung wirkt', 'Damit mehr Pflanzen wachsen', 'Um das Experiment schneller zu machen'], 0, 'Sie zeigt, was ohne die Veränderung passiert.'),
        ch('Warum hält man Konstanten gleich?', ['Damit nur die unabhängige Variable das Ergebnis beeinflusst', 'Damit das Experiment billiger wird', 'Weil man sie nicht messen kann'], 0, 'Sonst weiß man nicht, welche Ursache gewirkt hat.'),
        ch('Was ist eine Hypothese?', ['Eine begründete, überprüfbare Vermutung', 'Das Ergebnis eines Experiments', 'Eine Messreihe'], 0, '„Ich vermute, dass …, weil …“'),
        ch('Lena gießt Pflanze A mit Dünger und stellt sie ans Fenster. Pflanze B bekommt keinen Dünger und steht im Keller. Was ist falsch?', ['Sie verändert zwei Bedingungen gleichzeitig.', 'Sie hat keine abhängige Variable.', 'Nichts, das Experiment ist gut.'], 0, 'Dünger und Licht unterscheiden sich. Man weiß nicht, was den Unterschied bewirkt.'),
        ch('Warum sollte man mehrere Pflanzen pro Ansatz nehmen?', ['Damit ein Zufall das Ergebnis nicht verfälscht', 'Damit es schneller geht', 'Weil eine Pflanze nicht wächst'], 0, 'Eine einzelne Pflanze kann zufällig krank oder besonders stark sein.'),
        rf('Ein Experiment ist wiederholbar, wenn andere bei gleichem Vorgehen das gleiche Ergebnis bekommen.', true, 'Das ist ein Kriterium wissenschaftlichen Arbeitens.'),
        rf('Bei einem guten Experiment verändert man möglichst viele Bedingungen gleichzeitig.', false, 'Nur eine Bedingung wird verändert.'),
      ] },
      { id: 'wa-weg', title: 'Weg der Erkenntnis', items: [
        ord('Bring die Schritte in die richtige Reihenfolge.', [
          'Beobachtung und Frage formulieren',
          'Hypothese aufstellen',
          'Experiment planen (Variablen, Konstanten, Kontrollgruppe)',
          'Experiment durchführen und protokollieren',
          'Ergebnis auswerten und Hypothese prüfen',
        ], 'Erst fragen und vermuten, dann planen, durchführen, auswerten.'),
      ] },
    ],
  },

  {
    id: 'mikro',
    title: 'Das Lichtmikroskop',
    short: 'Buch S. 18–19: Bau, Bedienung, Zeichnen',
    tldr: [
      'Teile: Okular, Tubus, Objektivrevolver, Objektiv, Objekttisch, Blende, Triebrad, Leuchte, Stativ und Fuß.',
      '<b>Gesamtvergrößerung = Okular · Objektiv</b>, z. B. 10 · 40 = 400-fach.',
      'Mit kleinstem Objektiv anfangen. Bild ist <b>seitenverkehrt und steht auf dem Kopf</b>.',
    ],
    learn: [
      { h: 'Bau des Lichtmikroskops', fig: 'micro', table: { head: ['Teil', 'Aufgabe'], rows: [
        ['<b>Okular</b>', 'vergrößert das Bild; Vergrößerung ist eingraviert'],
        ['<b>Tubus</b>', 'Röhre mit dem Okular am oberen Ende'],
        ['<b>Objektivrevolver</b>', 'dreht verschiedene Objektive über das Objekt'],
        ['<b>Objektiv</b>', 'vergrößert das Objekt; Vergrößerung seitlich eingraviert'],
        ['<b>Objekttisch</b>', 'Auflage für das Objekt, über der Öffnung im Lichtstrahl'],
        ['<b>Blende</b>', 'regelt Helligkeit und Kontrast'],
        ['<b>Triebrad</b>', 'verändert den Abstand Objekttisch–Objektiv, stellt scharf (Grob- und Feintrieb)'],
        ['<b>Mikroskopleuchte</b>', 'durchleuchtet das Objekt'],
        ['<b>Stativ und Fuß</b>', 'halten alle Teile; am Stativ trägt man das Mikroskop'],
      ] } },
      { h: 'Objekt vorbereiten', list: [
        'Das Objekt muss <b>dünn und durchsichtig</b> sein, damit Licht hindurchgeht.',
        'Es liegt auf einer Glasplatte, dem <b>Objektträger</b>, und wird mit einem <b>Deckgläschen</b> abgedeckt.',
      ] },
      { h: 'Vergrößerung berechnen', key: 'Gesamtvergrößerung = Vergrößerung Okular · Vergrößerung Objektiv', ex: 'Okular 10-fach, Objektiv 40-fach: 10 · 40 = 400-fach<br>Schulmikroskope: bis etwa 400-fach. Forschungsmikroskope: bis 2000-fach.', warn: 'Malnehmen, nicht addieren! 10 + 40 = 50 ist falsch.' },
      { h: 'Bedienung in 6 Schritten', steps: [
        '<b>Transport:</b> eine Hand am Stativ, die andere unter dem Fuß.',
        '<b>Vorbereitung:</b> Strom anschließen, Licht an, <b>kleinstes Objektiv</b> über die Öffnung drehen.',
        '<b>Objektträger auflegen:</b> Unterseite abtrocknen, in den Lichtstrahl über die Öffnung legen.',
        '<b>Scharf stellen:</b> Mit dem <b>Grobtrieb</b> den Tisch nah ans Objektiv fahren und dabei <b>von der Seite</b> schauen, dass nichts berührt. Dann durchs Okular schauen und mit dem <b>Feintrieb</b> den Tisch nach unten drehen, bis das Bild scharf ist.',
        '<b>Helligkeit und Kontrast</b> mit der Blende einstellen.',
        '<b>Geeignete Stelle suchen:</b> Objektträger verschieben. Das Bild ist seitenverkehrt und steht auf dem Kopf.',
      ], warn: 'Beim Heranfahren seitlich schauen: Das Objektiv darf den Objektträger nicht berühren.' },
      { h: 'Mikroskopische Zeichnung: 5 Regeln', steps: [
        'Weißes, unliniertes Papier; groß zeichnen, mindestens eine halbe DIN-A4-Seite.',
        'Nur mit Bleistift, klare durchgehende Linien.',
        'Nur zeichnen, was du wirklich siehst und was wichtig ist.',
        'Beschriftungsstriche mit dem Lineal, sie dürfen sich nicht kreuzen.',
        'Oben angeben: Objekt, Vergrößerung, Vorbehandlung (z. B. Färbung), Datum, Name.',
      ] },
    ],
    merk: [
      'Teile des Lichtmikroskops: Okular, Tubus, Objektivrevolver, Objektiv, Objekttisch, Blende, Triebrad, Mikroskopleuchte, Stativ und Fuß.',
      'Gesamtvergrößerung = Vergrößerung des Okulars · Vergrößerung des Objektivs.',
      'Man beginnt immer mit dem Objektiv mit der kleinsten Vergrößerung.',
      'Das mikroskopische Bild ist seitenverkehrt und steht auf dem Kopf.',
    ],
    exercises: [
      { id: 'mik-beschriften', title: 'Mikroskop beschriften', scaffold: true, gens: [['label', 3, 'micro']] },
      { id: 'mik-teile', title: 'Teile und Aufgaben', mix: true, gens: [['partFn', 3, 'micro']], items: [
        ch('Mit welchem Teil stellt man das Bild scharf?', ['Triebrad', 'Blende', 'Objektivrevolver'], 0, 'Das Triebrad verändert den Abstand zwischen Objekttisch und Objektiv.'),
        ch('Mit welchem Teil regelt man Helligkeit und Kontrast?', ['Blende', 'Okular', 'Triebrad'], 0, 'Die Blende sitzt unter dem Objekttisch.'),
        ch('Wozu dient der Objektivrevolver?', ['Verschiedene Objektive über das Objekt drehen', 'Das Bild scharf stellen', 'Das Objekt beleuchten'], 0, 'So wechselt man die Vergrößerung.'),
        ch('Wie trägt man ein Mikroskop richtig?', ['Eine Hand am Stativ, eine unter dem Fuß', 'Am Tubus mit einer Hand', 'Am Objekttisch mit beiden Händen'], 0, 'So kann nichts abbrechen oder herunterfallen.'),
        ch('Mit welchem Objektiv beginnt man?', ['Mit der kleinsten Vergrößerung', 'Mit der größten Vergrößerung', 'Egal'], 0, 'So findet man das Objekt leichter und nichts stößt an.'),
        ch('Warum muss das Objekt dünn und durchsichtig sein?', ['Damit es von Licht durchstrahlt wird', 'Damit es auf den Objekttisch passt', 'Damit es nicht trocknet'], 0, 'Die Leuchte durchleuchtet das Objekt von unten.'),
        ch('Wie heißt das dünne Glasplättchen, das das Objekt abdeckt?', ['Deckgläschen', 'Objektträger', 'Blende'], 0, 'Das Objekt liegt auf dem Objektträger und wird mit dem Deckgläschen abgedeckt.'),
        ch('Wie erscheint das Bild im Mikroskop?', ['Seitenverkehrt und auf dem Kopf', 'Genau wie in Wirklichkeit', 'Nur auf dem Kopf, nicht seitenverkehrt'], 0, 'Schiebst du den Objektträger nach links, wandert das Bild nach rechts.'),
        ch('Warum schaut man beim Hochfahren des Objekttisches von der Seite?', ['Damit das Objektiv den Objektträger nicht berührt', 'Damit das Licht besser wird', 'Damit man das Bild schneller findet'], 0, 'Sonst kann das Deckgläschen oder das Objektiv kaputtgehen.'),
        rf('Bei einer mikroskopischen Zeichnung darf man mit Buntstiften schattieren.', false, 'Nur Bleistift und klare, durchgehende Linien.'),
        rf('Beschriftungsstriche zieht man mit dem Lineal, und sie dürfen sich nicht kreuzen.', true, 'Regel 4 der mikroskopischen Zeichnung.'),
        ch('Was gehört NICHT in die Kopfzeile einer mikroskopischen Zeichnung?', ['Die Uhrzeit', 'Die Vergrößerung', 'Das Objekt'], 0, 'Oben stehen Objekt, Vergrößerung, Vorbehandlung, Datum und Name.'),
      ] },
      { id: 'mik-vergr', title: 'Vergrößerung berechnen', scaffold: true, gens: [['magnif', 5]] },
      { id: 'mik-bedienung', title: 'Bedienung: Reihenfolge', items: [
        ord('Bring die Bedienung des Mikroskops in die richtige Reihenfolge.', [
          'Mikroskop am Stativ und unter dem Fuß tragen',
          'Licht an und kleinstes Objektiv einstellen',
          'Objektträger abtrocknen und über die Öffnung legen',
          'Mit dem Grobtrieb den Tisch nah ans Objektiv fahren (seitlich schauen)',
          'Durchs Okular schauen, mit dem Feintrieb scharf stellen',
          'Mit der Blende Helligkeit und Kontrast einstellen',
        ], 'Transport, Vorbereitung, Auflegen, Scharfstellen, Helligkeit, dann Stelle suchen.'),
        ord('Scharfstellen: Wie gehst du vor?', [
          'Seitlich schauen und Objekttisch mit dem Grobtrieb hochfahren',
          'Durch das Okular schauen',
          'Mit dem Feintrieb den Tisch langsam nach unten drehen',
          'Aufhören, sobald das Bild scharf ist',
        ], 'Erst nah heran (seitlich kontrolliert), dann beim Durchschauen nur nach unten drehen.'),
      ] },
    ],
  },

  {
    id: 'blatt',
    title: 'Das Laubblatt: Ort der Fotosynthese',
    short: 'Buch S. 22–24: Blattgewebe, Spaltöffnungen',
    tldr: [
      'Von oben: <b>Kutikula, obere Epidermis, Palisadengewebe, Schwammgewebe, untere Epidermis</b> mit Spaltöffnungen.',
      'Palisaden: Licht und Fotosynthese. Schwamm: Gasaustausch. Kutikula: Verdunstungsschutz.',
      '<b>Spaltöffnungen:</b> Gasaustausch und Transpiration. Schließzellen prall = offen, schlaff = zu.',
    ],
    learn: [
      { h: 'Blattadern', list: [
        'Blattadern bilden ein Netz aus <b>Leitungsbahnen</b>. Sie verteilen das Wasser aus den Wurzeln im ganzen Blatt.',
        'Die Flächen dazwischen betreiben Fotosynthese. So gibt es im Blatt eine <b>Aufgabenteilung</b>.',
        '<b>Gewebe</b> = Ansammlung gleichartiger Zellen.',
      ] },
      { h: 'Schicht für Schicht', fig: 'leaf', table: { head: ['Schicht', 'Bau (Struktur)', 'Aufgabe (Funktion)'], rows: [
        ['<b>Kutikula</b>', 'wachsartiger Überzug', 'vermindert Wasserverlust'],
        ['<b>obere Epidermis</b>', 'lückenlos, verdickte Zellwände, keine Chloroplasten', 'Schutz nach außen, lässt Licht durch'],
        ['<b>Palisadengewebe</b>', 'lang gestreckt, dicht nebeneinander, sehr viele Chloroplasten, fast lückenlos', 'Hauptort der Fotosynthese: viel Licht wird genutzt'],
        ['<b>Schwammgewebe</b>', 'rundlich-ovale Zellen, wenige Chloroplasten, große luftgefüllte Zwischenräume', 'Gasaustausch: Luftverteilungssystem bis zu den Spaltöffnungen'],
        ['<b>Blattader</b>', 'Leitungsbahnen', 'Stoffverteilung (Wasser, Mineralstoffe, Zucker)'],
        ['<b>untere Epidermis</b>', 'Schutzschicht mit regelmäßigen Öffnungen', 'enthält die Spaltöffnungen'],
        ['<b>Spaltöffnungen</b>', 'Spalt zwischen zwei Schließzellen', 'Gasaustausch und Transpiration'],
      ] } },
      { h: 'Warum Palisaden so gebaut sind', list: [
        'Licht fällt senkrecht auf das Blatt. Durch die längliche Ausrichtung muss es kaum Zellwände durchdringen und kommt tief in die Zellen.',
        'So können auch die Chloroplasten unten in der Zelle noch Fotosynthese machen.',
        'Weil das Gewebe fast lückenlos ist, wird ein großer Teil des Lichts genutzt: hohe Fotosyntheserate.',
      ] },
      { h: 'Spaltöffnungen: Gasaustausch und Transpiration', list: [
        'Durch die Spaltöffnungen kommt <b>Kohlenstoffdioxid</b> für die Fotosynthese ins Blatt.',
        'Gleichzeitig entweicht <b>Wasserdampf</b>, weil die Luft im Schwammgewebe sehr feucht ist. Diese Wasserdampfabgabe heißt <b>Transpiration</b>.',
        'Transpiration zieht Wasser nach: Es entsteht ein <b>Wasserstrom von der Wurzel bis zu den Blättern</b>, der die Mineralstoffe aus dem Boden mitnimmt.',
        'Problem: Bei Wassermangel würde die Pflanze verwelken. Lösung: Spaltöffnungen können sich <b>schließen</b>.',
      ] },
      { h: 'Wie Schließzellen funktionieren', fig: 'stoma', list: [
        'Zwei längliche <b>Schließzellen</b>, an den Enden verbunden, dazwischen der Spalt.',
        'Die Zellwände <b>am Spalt sind dick</b>, die gegenüberliegenden Wände <b>dünn</b>.',
        '<b>Viel Wasser:</b> Schließzellen sind prall, die dünnen Wände wölben sich nach außen. Die Zellen krümmen sich bohnenförmig: Spalt <b>offen</b>.',
        '<b>Wassermangel:</b> Schließzellen werden schlaff und gerade: Spalt <b>geschlossen</b>.',
      ], ex: 'Struktur: ungleich dicke Zellwände. Funktion: Öffnen und Schließen je nach Wassergehalt.' },
      { h: 'Basiskonzept Struktur und Funktion', key: 'Der Bau (Struktur) eines Gewebes passt zu seiner Aufgabe (Funktion).', list: [
        'Schwammgewebe hat viele Zwischenräume → guter Gasaustausch.',
        'Palisadengewebe hat keine Zwischenräume → kein Licht geht ungenutzt verloren.',
        'Schwammgewebe hat wenige Chloroplasten → unten kommt wenig Licht an, mehr wären Verschwendung.',
        'Kutikula aus Wachs → wenig Verdunstung.',
        'Schließzellen mit ungleich dicken Wänden → können öffnen und schließen.',
      ] },
      { h: 'CAM-Pflanzen', tag: 'nur 8D', cls: 'only8d', list: [
        'CAM-Pflanzen wachsen an <b>heißen, trockenen</b> Standorten, z. B. Kakteen, Agaven, Aloe, Dickblattgewächse.',
        'Sie öffnen ihre Spaltöffnungen <b>nachts</b>, wenn es kühler und feuchter ist. Dann nehmen sie Kohlenstoffdioxid auf und speichern es als Säure (Äpfelsäure) in der Vakuole.',
        '<b>Tagsüber</b> bleiben die Spaltöffnungen geschlossen: kaum Wasserverlust. Das gespeicherte Kohlenstoffdioxid wird freigesetzt und mit Licht für die Fotosynthese genutzt.',
        'CAM = Crassulaceen-Säurestoffwechsel (nach den Dickblattgewächsen, lat. Crassulaceae).',
      ], note: 'Laut Lernzettel nicht für die 8A. Stand nicht auf den Buchseiten: mit Heft abgleichen.' },
    ],
    merk: [
      'Aufbau des Laubblatts von oben: Kutikula, obere Epidermis, Palisadengewebe, Schwammgewebe, untere Epidermis mit Spaltöffnungen. Blattadern sind Leitungsbahnen.',
      'Palisadengewebe: Hauptort der Fotosynthese. Schwammgewebe: Gasaustausch.',
      'Spaltöffnungen dienen dem Gasaustausch und der Transpiration (Wasserdampfabgabe).',
      'Schließzellen: prall mit Wasser → Spalt offen; Wassermangel → Spalt geschlossen.',
      'Basiskonzept Struktur und Funktion: Der Bau einer Struktur passt zu ihrer Aufgabe.',
    ],
    exercises: [
      { id: 'blatt-beschriften', title: 'Blattquerschnitt beschriften', scaffold: true, gens: [['label', 3, 'leaf']] },
      { id: 'blatt-tabelle', title: 'Gewebe und Aufgaben (Tabelle)', scaffold: true, gens: [['tissue', 3], ['partFn', 2, 'leaf']] },
      { id: 'blatt-spalt', title: 'Spaltöffnungen und Transpiration', mix: true, items: [
        ch('Was gelangt durch die Spaltöffnungen ins Blatt?', ['Kohlenstoffdioxid', 'Wasser aus dem Boden', 'Glukose'], 0, 'CO₂ wird für die Fotosynthese gebraucht.'),
        ch('Was ist Transpiration?', ['Die Abgabe von Wasserdampf über die Blätter', 'Die Aufnahme von Licht', 'Der Transport von Stärke'], 0, 'Wasserdampf entweicht durch die Spaltöffnungen.'),
        ch('Wozu ist die Transpiration gut?', ['Sie zieht Wasser mit Mineralstoffen von der Wurzel bis in die Blätter.', 'Sie stellt Glukose her.', 'Sie schützt vor Sonne.'], 0, 'Es entsteht ein Wasserstrom durch die ganze Pflanze.'),
        ch('Schließzellen sind prall mit Wasser gefüllt. Was passiert?', ['Sie krümmen sich bohnenförmig, der Spalt öffnet sich.', 'Sie werden gerade, der Spalt schließt sich.', 'Sie platzen.'], 0, 'Die dünnen Außenwände wölben sich nach außen.'),
        ch('Was passiert bei Wassermangel?', ['Die Schließzellen werden gerade, der Spalt schließt sich.', 'Der Spalt öffnet sich weit.', 'Die Kutikula löst sich.'], 0, 'So verliert die Pflanze weniger Wasser.'),
        ch('Welche Zellwände der Schließzellen sind dick?', ['Die Wände direkt am Spalt', 'Die Außenwände', 'Alle gleich dick'], 0, 'Die ungleich dicken Wände sorgen für die Krümmung.'),
        ch('Wo liegen die meisten Spaltöffnungen?', ['In der unteren Epidermis', 'In der oberen Epidermis', 'Im Palisadengewebe'], 0, 'Die untere Epidermis hat regelmäßige Öffnungen.'),
        ch('Warum entweicht durch die Spaltöffnungen Wasserdampf?', ['Die Luft im Schwammgewebe ist sehr feucht.', 'Die Kutikula drückt Wasser heraus.', 'Die Palisaden sind voller Wasser.'], 0, 'Feuchte Luft im Blatt, trockenere Luft außen.'),
        ch('Was würde ohne Schließen der Spaltöffnungen bei Trockenheit passieren?', ['Die Pflanze würde verwelken.', 'Die Pflanze würde schneller wachsen.', 'Nichts.'], 0, 'Sie verlöre zu viel Wasser.'),
      ] },
      { id: 'blatt-sf', title: 'Struktur und Funktion', mix: true, items: [
        ch('Warum hat das Palisadengewebe kaum Zellzwischenräume?', ['Damit kein Licht ungenutzt durchgeht', 'Damit Gase gut strömen', 'Damit Wasser verdunstet'], 0, 'Zwischenräume würden die Fotosynthese beeinträchtigen.'),
        ch('Warum hat das Schwammgewebe große Zwischenräume?', ['Für einen effektiven Gasaustausch', 'Für mehr Chloroplasten', 'Zum Schutz vor Sonne'], 0, 'Die verbundenen Lufträume führen zu den Spaltöffnungen.'),
        ch('Warum hat das Schwammgewebe nur wenige Chloroplasten?', ['Unten kommt nur noch wenig Licht an.', 'Es braucht keine Energie.', 'Chloroplasten würden die Lufträume verstopfen.'], 0, 'Mehr Chloroplasten wären Verschwendung von Zellmaterial.'),
        ch('Warum sind die Palisadenzellen lang gestreckt und stehen senkrecht?', ['Licht dringt tief ein, ohne viele Zellwände zu durchqueren.', 'Damit sie mehr Wasser speichern.', 'Damit das Blatt dicker wird.'], 0, 'So betreiben auch die unteren Chloroplasten Fotosynthese.'),
        ch('Welche Aufgabe hat die Kutikula?', ['Sie vermindert den Wasserverlust.', 'Sie macht Fotosynthese.', 'Sie öffnet die Spaltöffnungen.'], 0, 'Wachs lässt kaum Wasser durch.'),
        ch('Welche Merkmale der oberen Epidermis begünstigen ihre Schutzfunktion?', ['Kutikula, verdickte Zellwände, keine Zellzwischenräume', 'Viele Chloroplasten und Lufträume', 'Spaltöffnungen und Blattadern'], 0, 'Lückenlos und mit Wachsschicht: guter Schutz.'),
        ch('Was meint das Basiskonzept „Struktur und Funktion“?', ['Der Bau passt zur Aufgabe.', 'Jede Zelle hat dieselbe Aufgabe.', 'Funktionen sind wichtiger als Strukturen.'], 0, 'Beispiel: Lockeres Schwammgewebe ↔ Gasaustausch.'),
        ch('Was ist ein Gewebe?', ['Eine Ansammlung gleichartiger Zellen', 'Ein einzelner Zellbestandteil', 'Eine Blattader'], 0, 'Z. B. Palisadengewebe aus gleichartigen Palisadenzellen.'),
      ] },
      { id: 'blatt-cam', title: 'CAM-Pflanzen (nur 8D)', mix: true, items: [
        ch('Wann öffnen CAM-Pflanzen ihre Spaltöffnungen?', ['Nachts', 'Mittags', 'Nie'], 0, 'Nachts ist es kühler und feuchter: weniger Wasserverlust.'),
        ch('Wo leben CAM-Pflanzen typischerweise?', ['An heißen, trockenen Standorten', 'Im Wasser', 'Im Schatten feuchter Wälder'], 0, 'Beispiele: Kakteen, Agaven, Aloe.'),
        ch('Wie speichern CAM-Pflanzen das nachts aufgenommene Kohlenstoffdioxid?', ['Als Säure in der Vakuole', 'Als Stärke im Zellkern', 'Als Gas in der Kutikula'], 0, 'Tagsüber wird es wieder freigesetzt und für die Fotosynthese genutzt.'),
        ch('Warum machen CAM-Pflanzen die Fotosynthese trotzdem tagsüber?', ['Weil sie dafür Licht brauchen', 'Weil es tagsüber feuchter ist', 'Weil nachts kein Wasser da ist'], 0, 'Die Fotosynthese braucht Licht, die CO₂-Aufnahme verschieben sie auf die Nacht.'),
        ch('Welchen Vorteil hat der CAM-Weg?', ['Die Pflanze verliert viel weniger Wasser.', 'Die Pflanze wächst schneller.', 'Die Pflanze braucht kein Licht.'], 0, 'Tagsüber bleiben die Spaltöffnungen zu.'),
      ] },
      { id: 'blatt-ablauf', title: 'Spaltöffnung schließt sich', items: [
        ord('Was passiert nacheinander, wenn es trocken wird?', [
          'Die Pflanze bekommt zu wenig Wasser',
          'Der Wassergehalt der Schließzellen nimmt ab',
          'Die Schließzellen werden schlaff und gerade',
          'Der Spalt schließt sich',
          'Es entweicht kaum noch Wasserdampf',
        ], 'Weniger Wasser → schlaffe, gerade Schließzellen → Spalt zu → weniger Transpiration.'),
      ] },
    ],
  },

  {
    id: 'atmung',
    title: 'Zellatmung und Fotosynthese',
    short: 'Buch S. 28–29: Stoff- und Energieumwandlung',
    tldr: [
      '<b>Zellatmung:</b> Glukose + Sauerstoff → Kohlenstoffdioxid + Wasser (Energie wird frei).',
      'Fotosynthese baut auf (Licht → chemische Energie), Zellatmung baut ab (chemische Energie → nutzbare Energie).',
      'Pflanzen sind <b>autotroph</b>, Tiere und Menschen <b>heterotroph</b>. Alle betreiben Zellatmung.',
    ],
    learn: [
      { h: 'Zellatmung', key: 'Glukose + Sauerstoff → Kohlenstoffdioxid + Wasser, dabei wird Energie frei.', list: [
        'Lebewesen brauchen Energie: zum Wachsen, für Bewegung, für Wärme (z. B. warmer Nektar, der Hummeln anlockt), für das Gehirn.',
        'Die Energie steckt in der energiereichen <b>Glukose</b>. Mit Sauerstoff wird sie zu den energiearmen Stoffen Kohlenstoffdioxid und Wasser abgebaut.',
        'Die Zellatmung findet in <b>allen Zellen</b> statt, bei Pflanzen, Tieren und Menschen, <b>Tag und Nacht</b>.',
        'Sie heißt Zellatmung, weil dafür <b>Sauerstoff</b> nötig ist.',
      ] },
      { h: 'Fotosynthese und Zellatmung im Vergleich', table: { head: ['', 'Fotosynthese', 'Zellatmung'], rows: [
        ['Ausgangsstoffe', 'Wasser, Kohlenstoffdioxid', 'Glukose, Sauerstoff'],
        ['Produkte', 'Glukose, Sauerstoff', 'Kohlenstoffdioxid, Wasser'],
        ['Energie', 'Lichtenergie → chemische Energie (gespeichert)', 'chemische Energie → nutzbare Energie (z. B. Wärme, Bewegung)'],
        ['Art', '<b>aufbauend</b>', '<b>abbauend</b>'],
        ['Wo?', 'in Chloroplasten (grüne Pflanzenteile)', 'in allen Zellen aller Lebewesen'],
        ['Wann?', 'nur bei Licht', 'immer, Tag und Nacht'],
      ] }, ex: 'Die Produkte der einen sind die Ausgangsstoffe der anderen: Die Pflanze nutzt ihre eigene Glukose für ihre Zellatmung.' },
      { h: 'Autotroph und heterotroph', list: [
        '<b>autotroph</b> (griech. „sich selbst ernährend“): bildet Nährstoffe selbst. Pflanzen bauen Glukose durch Fotosynthese auf.',
        '<b>heterotroph</b> (griech. heteros = anders, trophé = Ernährung): kann Nährstoffe nicht selbst bilden, muss sie aufnehmen. Tiere und Menschen.',
        'Die Nährstoffe der Heterotrophen stammen ursprünglich immer von autotrophen Lebewesen.',
      ] },
      { h: 'Basiskonzept Stoff- und Energieumwandlung', list: [
        'Lebewesen können Energie nur in bestimmten Formen nutzen.',
        'Mit jeder Energieumwandlung ist auch eine <b>Stoffumwandlung</b> verbunden.',
        'Lebewesen sind gleichzeitig <b>Stoffumwandler und Energieumwandler</b>.',
        'Die beiden wichtigsten Stoff- und Energieumwandlungen der Erde: <b>Fotosynthese und Zellatmung</b>.',
        'Beispiel Mensch: Energie der Glukose → Wärme (konstante Körpertemperatur), Bewegungsenergie (Laufen).',
      ] },
    ],
    merk: [
      'Zellatmung: Glukose + Sauerstoff → Kohlenstoffdioxid + Wasser; die gespeicherte Energie wird frei und nutzbar.',
      'Zellatmung findet in allen Zellen aller Lebewesen statt.',
      'Fotosynthese ist ein aufbauender, Zellatmung ein abbauender Prozess.',
      'Autotroph: bildet Nährstoffe selbst (Pflanzen). Heterotroph: muss Nährstoffe aufnehmen (Tiere, Menschen).',
      'Basiskonzept Stoff- und Energieumwandlung: Lebewesen wandeln Stoffe um, um die darin gespeicherte Energie nutzbar zu machen.',
    ],
    exercises: [
      { id: 'za-gleichung', title: 'Wortgleichungen (beide)', scaffold: true, gens: [['equation', 3, 'za'], ['equation', 3]] },
      { id: 'za-vergleich', title: 'Fotosynthese oder Zellatmung?', mix: true, items: [
        ch('Findet nur bei Licht statt.', ['Fotosynthese', 'Zellatmung', 'beide'], 0, 'Fotosynthese braucht Lichtenergie.'),
        ch('Findet in allen Zellen statt, auch in Wurzelzellen.', ['Fotosynthese', 'Zellatmung', 'beide'], 1, 'Wurzeln haben keine Chloroplasten, atmen aber.'),
        ch('Ist ein aufbauender Prozess.', ['Fotosynthese', 'Zellatmung', 'beide'], 0, 'Aus energiearmen Stoffen wird Glukose aufgebaut.'),
        ch('Setzt Kohlenstoffdioxid frei.', ['Fotosynthese', 'Zellatmung', 'beide'], 1, 'CO₂ ist ein Produkt der Zellatmung.'),
        ch('Verbraucht Sauerstoff.', ['Fotosynthese', 'Zellatmung', 'beide'], 1, 'Glukose wird mit Sauerstoff abgebaut.'),
        ch('Wird von Pflanzen betrieben.', ['Fotosynthese', 'Zellatmung', 'beide'], 2, 'Pflanzen machen Fotosynthese und Zellatmung.'),
        ch('Wird von Menschen betrieben.', ['Fotosynthese', 'Zellatmung', 'beide'], 1, 'Menschen können keine Fotosynthese machen.'),
        ch('Wandelt Lichtenergie in chemische Energie um.', ['Fotosynthese', 'Zellatmung', 'beide'], 0, 'Die Energie wird in der Glukose gespeichert.'),
        ch('Macht die Energie der Glukose für Lebensvorgänge nutzbar.', ['Fotosynthese', 'Zellatmung', 'beide'], 1, 'Z. B. als Wärme oder Bewegung.'),
        ch('Findet in den Chloroplasten statt.', ['Fotosynthese', 'Zellatmung', 'beide'], 0, 'Chloroplasten enthalten Chlorophyll.'),
      ].map(it => ({ ...it, fixed: true })) },
      { id: 'za-begriffe', title: 'Energie, autotroph, heterotroph', mix: true, items: [
        ch('Was bedeutet „heterotroph“?', ['Muss Nährstoffe aufnehmen, kann sie nicht selbst bilden', 'Ernährt sich selbst durch Fotosynthese', 'Braucht keinen Sauerstoff'], 0, 'heteros = anders, trophé = Ernährung.'),
        ch('Welche Lebewesen sind autotroph?', ['Pflanzen', 'Menschen', 'Hummeln'], 0, 'Pflanzen bilden Glukose durch Fotosynthese.'),
        ch('Woher stammen die Nährstoffe heterotropher Lebewesen ursprünglich?', ['Von autotrophen Lebewesen', 'Aus dem Wasser', 'Aus der Luft'], 0, 'Am Anfang jeder Nahrungskette steht eine Pflanze.'),
        ch('Woher nimmt eine Pflanze die Energie, um ihren Nektar zu erwärmen?', ['Aus Glukose durch Zellatmung', 'Direkt aus dem Boden', 'Aus dem Sauerstoff der Luft'], 0, 'Die Zellatmung setzt die Energie der Glukose als Wärme frei.'),
        ch('Wozu braucht die Zellatmung Sauerstoff?', ['Um Glukose abzubauen und Energie freizusetzen', 'Um Glukose aufzubauen', 'Um Wasser aufzunehmen'], 0, 'Glukose + Sauerstoff → Kohlenstoffdioxid + Wasser.'),
        ch('In welche Energieformen wandelt der Mensch die Energie der Glukose u. a. um?', ['Wärme und Bewegungsenergie', 'Lichtenergie', 'Gar keine'], 0, 'Körpertemperatur halten, laufen, denken.'),
        ch('Was besagt das Basiskonzept Stoff- und Energieumwandlung?', ['Lebewesen wandeln Stoffe um, um die gespeicherte Energie nutzbar zu machen.', 'Energie entsteht aus dem Nichts.', 'Nur Pflanzen wandeln Stoffe um.'], 0, 'Energieumwandlungen sind immer mit Stoffumwandlungen verbunden.'),
        rf('Pflanzen betreiben nur Fotosynthese, aber keine Zellatmung.', false, 'Pflanzen atmen in allen Zellen, Tag und Nacht.'),
        rf('Glukose ist energiereich, Kohlenstoffdioxid und Wasser sind energiearm.', true, 'Darum wird bei der Zellatmung Energie frei.'),
      ] },
    ],
  },

  {
    id: 'ka',
    title: 'Probe-KA',
    short: 'Alles gemischt, wie in der Arbeit',
    tldr: ['Alles gemischt, jedes Mal andere Aufgaben.', 'Beschriftungen und Wortgleichungen auch auf Papier üben.'],
    learn: [
      { h: 'Checkliste vor der Arbeit', list: [
        'Wortgleichungen von Fotosynthese und Zellatmung aufschreiben können?',
        'Die drei Versuche (Apfelbaum, abgedeckte Blätter, grün-weiße Blätter) mit Ergebnis und Erklärung?',
        'Stärkenachweis: Entfärben, Iodlösung, blau-schwarz?',
        'Pflanzenzelle zeichnen und beschriften (6 Bestandteile)?',
        'Unabhängige/abhängige Variable, Konstante, Kontrollgruppe an einem Beispiel?',
        'Mikroskop beschriften, Vergrößerung = Okular · Objektiv, Bedienung in Schritten?',
        'Blattquerschnitt beschriften, jede Schicht mit Aufgabe?',
        'Schließzellen erklären (prall = offen)?',
        'Autotroph und heterotroph, aufbauend und abbauend?',
      ], key: 'Etwas falsch? Erklärung lesen, dann die passende Übung im Thema nochmal machen.' },
    ],
    merk: [
      'Fotosynthese: Wasser + Kohlenstoffdioxid → Sauerstoff + Glukose (Lichtenergie).',
      'Zellatmung: Glukose + Sauerstoff → Kohlenstoffdioxid + Wasser (Energie wird frei).',
      'Gesamtvergrößerung = Okular · Objektiv.',
    ],
    exercises: [
      { id: 'ka-a', title: 'Probe-KA (20 Aufgaben)', mix: true,
        gens: [['equation', 2], ['label', 1, 'cell'], ['label', 1, 'micro'], ['label', 1, 'leaf'], ['variables', 1], ['magnif', 1], ['tissue', 1]],
        pick: [['fs-versuche', 3], ['zelle-aufgaben', 2], ['mik-teile', 2], ['blatt-spalt', 2], ['blatt-sf', 1], ['za-begriffe', 2]] },
      { id: 'ka-b', title: 'Kurztest Beschriften (6 Aufgaben)', mix: true,
        gens: [['label', 2, 'cell'], ['label', 2, 'micro'], ['label', 2, 'leaf']] },
      { id: 'ka-c', title: 'Kurztest Wissen (14 Aufgaben)', mix: true,
        pick: [['fs-grund', 2], ['fs-versuche', 2], ['zelle-aufgaben', 2], ['wa-begriffe', 2], ['mik-teile', 2], ['blatt-sf', 2], ['za-vergleich', 2]] },
    ],
  },
];

export const topicById = id => TOPICS.find(t => t.id === id);
export const exerciseById = id => TOPICS.flatMap(t => t.exercises).find(e => e.id === id);
