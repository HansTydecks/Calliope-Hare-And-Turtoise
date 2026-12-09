/* =============================================
   BIENENSTOCK — Klasse 8 (Fortsetzung von Hase & Schildkröte)
   content-bienen-de.js

   Die Lernenden programmieren eine Arbeiterbiene. Die Lehrkraft ist
   die Königin (eigener Calliope, Programm im Lehrkräfte-Bereich).
   Leitidee: die Laufbahn einer Arbeiterbiene – jedes Kapitel ist ein
   neuer Job und bringt eine neue Grundstruktur.

   Gliederung 3 + 2 + 2 + 2:
     Block 1 (Kap. 1–3) Schlüpfen und erste Jobs: Grundlagen + Variablen
     Block 2 (Kap. 4–5) Im Stock: Verzweigung, Funk, Logik
     Block 3 (Kap. 6–7) Ausfliegen: Funktionen, Schleifen, MotionKit
     Block 4 (Kap. 8–9) Das Volk: Daten senden, Zustände

   Funkgruppen:
     Stock-Funkgruppe (ganze Klasse + Königin): 100 (nach Umzug 101, 102 …)
     Paar-Funkgruppe (zwei Partner): Tischnummer 1–40
   ============================================= */

(function () {
  'use strict';

  const DE = window.CONTENT_DE;
  if (!DE) return;

  const b = (t) => `<span class="calliope-block">${t}</span>`;

  /* ---------- Ablaufdiagramme ---------- */
  const D = {
    hatch: [
      { event: 'beim Start', body: [
        { a: 'setze name auf "Maja"', t: 'var' },
        { a: 'zeige Text name' }
      ] },
      { event: 'dauerhaft', loop: true, body: [
        { a: 'zeige LEDs: Flügel oben' },
        { a: 'pausiere (ms) 150', t: 'wait' },
        { a: 'zeige LEDs: Flügel unten' },
        { a: 'pausiere (ms) 150', t: 'wait' }
      ] },
      { event: 'wenn Knopf A gedrückt', body: [
        { a: 'spiele Ton Mittleres C', t: 'sound' }
      ] }
    ],
    clean: [
      { event: 'beim Start', body: [{ a: 'setze sauber auf 0', t: 'var' }] },
      { event: 'wenn Knopf A gedrückt', body: [{ a: 'ändere sauber um 1', t: 'var' }] },
      { event: 'wenn Knopf B gedrückt', body: [{ a: 'setze sauber auf 0', t: 'var' }] },
      { event: 'dauerhaft', loop: true, body: [
        { a: 'zeichne Balkendiagramm von sauber bis 10' }
      ] }
    ],
    nurse: [
      { event: 'wenn Knopf A gedrückt', body: [{ a: 'ändere hunger um -3', t: 'var' }] },
      { event: 'dauerhaft', loop: true, body: [
        { a: 'pausiere (ms) 2000', t: 'wait' },
        { a: 'ändere hunger um 1', t: 'var' },
        { if: 'hunger > 8',
          then: [{ a: 'zeige Symbol: traurig' }, { a: 'spiele Ton', t: 'sound' }],
          else: [{ a: 'zeige Zahl hunger' }] }
      ] }
    ],
    fan: [
      { event: 'dauerhaft', loop: true, body: [
        { a: 'setze temp auf Temperatur (°C)', t: 'var' },
        { if: 'temp > heiss',
          then: [{ a: 'fächeln (Flügel-Animation)' }],
          else: [
            { if: 'temp < kalt',
              then: [{ a: 'zittern und heizen' }],
              else: [{ a: 'zeige Symbol: glücklich' }] }
          ] }
      ] }
    ],
    guard: [
      { event: 'wenn Wert empfangen', body: [
        { if: 'name = "duft"',
          then: [{ a: 'setze stockduft auf wert', t: 'var' }],
          else: [
            { if: 'wert = stockduft UND NICHT alarm',
              then: [{ a: 'zeige Symbol: Haken' }],
              else: [{ a: 'zeige Symbol: X' }] }
          ] }
      ] },
      { event: 'wenn geschüttelt', body: [
        { a: 'setze alarm auf wahr', t: 'var' },
        { a: 'sende Zahl 0 (Alarm)', t: 'radio' }
      ] }
    ],
    dance: [
      { event: 'Funktion tanze(runden)', body: [
        { repeat: 'wiederhole runden mal', body: [
          { a: 'zeige LEDs: Tanz links' },
          { a: 'zeige LEDs: Tanz rechts' }
        ] },
        { a: 'sende Wert "tanz" = runden', t: 'radio' }
      ] },
      { event: 'wenn Knopf B gedrückt', body: [
        { a: 'Aufruf tanze(blume)', t: 'func' }
      ] }
    ],
    collect: [
      { event: 'wenn "tanz" empfangen', body: [
        { a: 'setze ziel auf value', t: 'var' },
        { a: 'setze streifen auf 0', t: 'var' },
        { repeat: 'während streifen < ziel', body: [
          { a: 'Aufruf schritt (Linie folgen, Streifen zählen)', t: 'func' }
        ] },
        { a: 'Motor beide anhalten', t: 'motor' },
        { a: 'ändere nektar um ziel', t: 'var' }
      ] }
    ],
    deliver: [
      { event: 'wenn Knopf A+B gedrückt', body: [
        { a: 'setze Funkgruppe auf stock', t: 'radio' },
        { a: 'sende Wert "nektar" = nektar', t: 'radio' },
        { a: 'setze nektar auf 0', t: 'var' },
        { a: 'setze Funkgruppe auf paar', t: 'radio' }
      ] }
    ],
    swarm: [
      { event: 'wenn Wert empfangen', body: [
        { if: 'name = "modus"', then: [{ a: 'setze modus auf wert', t: 'var' }] },
        { if: 'name = "umzug"', then: [
          { a: 'setze stock auf wert', t: 'var' },
          { a: 'setze Funkgruppe auf stock', t: 'radio' }
        ] }
      ] },
      { event: 'dauerhaft', loop: true, body: [
        { if: 'modus = 1', then: [{ a: 'sammeln' }], else: [
          { if: 'modus = 2', then: [{ a: 'fächeln' }], else: [
            { if: 'modus = 3', then: [{ a: 'verteidigen' }], else: [{ a: 'schwärmen' }] }
          ] }
        ] }
      ] }
    ]
  };

  /* ---------- Merksätze (stehen auch auf dem Arbeitsblatt) ---------- */
  const M = {
    hatch: 'Ein Programm reagiert auf <strong>Ereignisse</strong> (Start, Knopf, dauerhaft). Eine <strong>Variable</strong> hat einen <strong>Namen</strong> und speichert einen <strong>Wert</strong> – auch Text.',
    clean: '<strong>setze</strong> überschreibt den Wert einer Variable. <strong>ändere um</strong> rechnet mit dem alten Wert weiter.',
    nurse: 'Mit Variablen kann man <strong>rechnen</strong> (+, −). Ein <strong>Vergleich</strong> (&lt;, &gt;, =) ist entweder <strong>wahr</strong> oder <strong>falsch</strong>.',
    fan: 'Bei <strong>wenn – sonst wenn – sonst</strong> prüft der Calliope von oben nach unten. Nur der <strong>erste</strong> wahre Fall wird ausgeführt.',
    guard: 'Über <strong>Funk</strong> hören sich nur Geräte in derselben <strong>Funkgruppe</strong>. <strong>UND</strong>: beides muss stimmen. <strong>ODER</strong>: eins reicht. <strong>NICHT</strong> dreht wahr und falsch um.',
    dance: 'Eine <strong>Funktion</strong> ist ein Befehl, den ich selbst baue und mit Namen <strong>aufrufe</strong>. Ein <strong>Parameter</strong> gibt ihr beim Aufruf einen Wert mit.',
    collect: '<strong>dauerhaft</strong> läuft endlos, <strong>wiederhole n mal</strong> zählt, <strong>solange</strong> läuft, bis die Bedingung falsch wird.',
    deliver: 'Mit <strong>sende Wert</strong> verschicke ich einen <strong>Namen</strong> und eine <strong>Zahl</strong>. Der Empfänger erkennt am Namen, was die Zahl bedeutet.',
    swarm: 'Ein <strong>Zustand</strong> ist eine Variable, die festlegt, wie sich das Programm gerade verhält. Ein <strong>Ereignis</strong> kann den Zustand wechseln.'
  };

  /* ---------- Kurze Erklärungen ---------- */
  const C = {
    hatch: `<p>Wiederholung aus Klasse 7: ${b('beim Start')} läuft einmal, ${b('dauerhaft')} immer wieder, ${b('wenn Knopf A gedrückt')} nur, wenn das <strong>Ereignis</strong> passiert.</p><p>Neu: Deine Biene bekommt gleich am ersten Tag eine <strong>Variable</strong>. Eine Variable ist wie ein Fach mit Etikett: Das Etikett ist der <strong>Name</strong> (<code>name</code>), im Fach liegt der <strong>Wert</strong> (<code>"Maja"</code>). Werte können <strong>Zahlen</strong> oder <strong>Text</strong> sein.</p>`,
    clean: `<p>Zwei Blöcke verändern eine Variable – und sie tun Verschiedenes:</p><ul><li>${b('setze sauber auf 0')} wirft den alten Wert weg und legt <strong>0</strong> hinein.</li><li>${b('ändere sauber um 1')} nimmt den alten Wert und rechnet <strong>+1</strong>.</li></ul><p>Profis verfolgen Variablen in einer <strong>Werte-Tabelle</strong>: Nach jedem Befehl wird notiert, welcher Wert gerade im Fach liegt.</p>`,
    nurse: `<p>Variablen sind Zahlen – also kann man mit ihnen <strong>rechnen</strong>. ${b('ändere hunger um -3')} zieht 3 ab.</p><p>Ein <strong>Vergleich</strong> wie ${b('hunger > 8')} ist eine Frage mit genau zwei Antworten: <strong>wahr</strong> oder <strong>falsch</strong>. Genau das braucht ${b('wenn … dann … sonst')}.</p>`,
    fan: `<p>Echte Bienen halten ihr Brutnest bei etwa 35 °C. Ist es zu warm, <strong>fächeln</strong> sie mit den Flügeln. Ist es zu kalt, <strong>zittern</strong> sie mit den Flugmuskeln und heizen.</p><p>Das sind <strong>drei Fälle</strong>. Dafür gibt es ${b('wenn … dann … sonst wenn … sonst')}: Der Calliope prüft die Bedingungen von oben nach unten und führt nur den <strong>ersten wahren</strong> Fall aus.</p>`,
    guard: `<p>Jeder Bienenstock hat einen eigenen <strong>Duft</strong>. Wächterinnen am Flugloch lassen nur Bienen mit dem richtigen Duft hinein.</p><p>Bei uns ist der Duft eine Zahl, die die <strong>Königin</strong> per <strong>Funk</strong> schickt. Funk erreicht nur Geräte in derselben <strong>Funkgruppe</strong> – das ist wie ein Kanal. ${b('sende Wert "duft" = 42')} schickt einen <strong>Namen</strong> und eine <strong>Zahl</strong>.</p><p>Mit <strong>UND</strong>, <strong>ODER</strong> und <strong>NICHT</strong> verbindest du Bedingungen.</p>`,
    dance: `<p>Hat eine Kundschafterin Blumen gefunden, tanzt sie im Stock den <strong>Schwänzeltanz</strong>. Die anderen Bienen lesen daraus ab, wohin sie fliegen müssen. Bei uns tanzt die Biene so viele Runden, wie die Blume Nummern hat.</p><p>Den Tanz baust du als <strong>Funktion</strong>: Du gibst einer Reihe von Befehlen einen Namen (<code>tanze</code>) und kannst sie überall <strong>aufrufen</strong>. Der <strong>Parameter</strong> <code>runden</code> sagt der Funktion, wie viele Runden sie tanzen soll.</p>`,
    collect: `<p>Jetzt fliegt deine Biene wirklich: Das MotionKit fährt eine <strong>Flugroute</strong> (schwarze Linie) entlang. Jede Blume ist ein <strong>Querstreifen</strong>. Die Sammlerin zählt die Streifen, bis sie an der Blume aus dem Tanz ist.</p><p>Drei Schleifen kennst du jetzt:</p><ul><li>${b('dauerhaft')} – läuft endlos.</li><li>${b('wiederhole 4 mal')} – läuft eine feste Anzahl.</li><li>${b('während … mache')} – läuft, <strong>solange</strong> die Bedingung wahr ist.</li></ul>`,
    deliver: `<p>Die Sammlerin bringt den Nektar in den Stock. Dazu wechselt sie die <strong>Funkgruppe</strong>: von der Paar-Gruppe in die <strong>Stock-Gruppe</strong> der Königin und wieder zurück.</p><p>Die Königin bekommt Nachrichten von allen Bienen. Am <strong>Namen</strong> (<code>"nektar"</code>) erkennt sie, was die Zahl bedeutet. Namen dürfen höchstens <strong>8 Zeichen</strong> lang sein.</p>`,
    swarm: `<p>Ein Bienenvolk verhält sich je nach Lage ganz anders: sammeln, fächeln, verteidigen, schwärmen. Das ist ein <strong>Zustand</strong>.</p><p>Im Programm ist ein Zustand einfach eine Variable (<code>modus</code>). Der ${b('dauerhaft')}-Block fragt sie ab und verhält sich passend. Die Königin <strong>wechselt</strong> den Zustand per Funk – für das ganze Volk auf einmal.</p>`
  };

  /* ---------- Kapitel ---------- */
  const bee = [

    /* ===== BLOCK 1: SCHLÜPFEN UND ERSTE JOBS ===== */

    /* ---- KAPITEL 1: SCHLÜPFEN (Wiederholung + erste Variable) ---- */
    {
      id: 1,
      title: 'Schlüpfen',
      conceptLabel: 'Ereignisse, Schleife – und die erste Variable',
      conceptShort: 'Wiederholung',
      image: 'img/chapters/bee/b1.png',
      narrative: `<p>Im Stock knackt eine Wabe. Eine junge Arbeiterbiene schlüpft – deine Biene. Sie ist eine von zehntausenden, aber sie hat einen eigenen Namen. Und sie hat viel vor: In ihrem Leben wird sie putzen, Larven füttern, den Stock bewachen und am Ende ausfliegen.</p>`,
      problem: `<p>Deine Biene soll beim Start <strong>ihren Namen</strong> zeigen, danach <strong>dauerhaft mit den Flügeln schlagen</strong> und auf Knopf A <strong>summen</strong>.</p>`,
      concept: C.hatch,
      merksatz: M.hatch,
      diagram: D.hatch,
      guidedTask: {
        title: 'Deine Biene schlüpft',
        steps: [
          { title: 'Neues Projekt',
            text: `Öffne <a href="https://makecode.calliope.cc" target="_blank" rel="noopener">makecode.calliope.cc</a> und lege das Projekt <strong>Biene</strong> an. An diesem Projekt arbeitest du in allen Kapiteln weiter.` },
          { title: 'Variable name',
            text: `Erstelle unter <strong>Variablen</strong> die Variable <code>name</code>. Lege ${b('setze name auf …')} in ${b('beim Start')} und tippe den Namen deiner Biene in ein Text-Feld (aus <strong>Text</strong>).` },
          { title: 'Namen zeigen',
            text: `Lege darunter ${b('zeige Text')} und ziehe die runde Variable ${b('name')} hinein.` },
          { title: 'Flügelschlag',
            text: `In ${b('dauerhaft')}: zwei ${b('zeige LEDs')} (Flügel oben, Flügel unten) mit je ${b('pausiere (ms) 150')}. Bienen schlagen ihre Flügel über 200-mal pro Sekunde – schneller kann der Calliope nicht.` },
          { title: 'Summen',
            text: `Lege ${b('wenn Knopf A gedrückt')} auf eine freie Fläche und darin einen Ton aus <strong>Musik</strong>.` },
          { title: 'Testen',
            text: 'Starte den Simulator: Name, Flügelschlag, Summen auf A?',
            textHw: 'Lade das Programm auf deinen Calliope: Name, Flügelschlag, Summen auf A?' }
        ]
      }
    },

    /* ---- KAPITEL 2: PUTZBIENE (Variablen: setze / ändere) ---- */
    {
      id: 2,
      title: 'Putzbiene',
      conceptLabel: 'Variablen – setzen und ändern',
      conceptShort: 'Variablen',
      image: 'img/chapters/bee/b2.png',
      narrative: `<p>Der erste Job jeder jungen Biene: <strong>Waben putzen</strong>. Erst wenn eine Zelle blitzsauber ist, legt die Königin dort ein Ei hinein. Deine Biene muss mitzählen, wie viele Zellen schon sauber sind.</p>`,
      problem: `<p>Jeder Druck auf <strong>A</strong> putzt eine Zelle. Die Biene zeigt als Balken, wie viele Zellen sauber sind. <strong>B</strong> heißt: neue Wabe, wieder bei 0 anfangen.</p>`,
      concept: C.clean,
      merksatz: M.clean,
      diagram: D.clean,
      guidedTask: {
        title: 'Waben putzen',
        steps: [
          { title: 'Variable sauber',
            text: `Erstelle die Variable <code>sauber</code>. Setze sie in ${b('beim Start')} auf <strong>0</strong>.` },
          { title: 'Putzen mit A',
            text: `Ersetze das Summen in ${b('wenn Knopf A gedrückt')} durch ${b('ändere sauber um 1')}. (Das Summen darf bleiben, wenn du willst.)` },
          { title: 'Neue Wabe mit B',
            text: `Lege ${b('wenn Knopf B gedrückt')} mit ${b('setze sauber auf 0')} an.` },
          { title: 'Balken zeigen',
            text: `Ersetze den Flügelschlag in ${b('dauerhaft')} durch ${b('zeichne Balkendiagramm von sauber bis 10')} aus <strong>LED</strong>. Der Name beim Start bleibt.` },
          { title: 'Testen und vergleichen',
            text: 'Drücke A fünfmal, dann B, dann A zweimal. Wie hoch ist der Balken? Prüfe deine Vermutung mit der Werte-Tabelle auf dem Arbeitsblatt.' },
          { title: 'Für Schnelle',
            text: `Ist die Wabe voll (10 Zellen), soll die Biene „fertig" anzeigen. Welchen Block aus Klasse 7 brauchst du dafür?` }
        ]
      }
    },

    /* ---- KAPITEL 3: AMMENBIENE (Rechnen + Vergleichen) ---- */
    {
      id: 3,
      title: 'Ammenbiene',
      conceptLabel: 'Rechnen und Vergleichen mit Variablen',
      conceptShort: 'Vergleiche',
      image: 'img/chapters/bee/b3.png',
      narrative: `<p>Aus den Eiern schlüpfen Larven – und die haben ständig Hunger. Eine Ammenbiene füttert jede Larve viele hundert Mal am Tag. Deine Biene kümmert sich um eine Larve und muss aufpassen, dass sie nie zu hungrig wird.</p>`,
      problem: `<p>Der <strong>Hunger</strong> der Larve steigt alle 2 Sekunden um 1. Knopf <strong>A</strong> füttert (Hunger −3). Ist der Hunger <strong>größer als 8</strong>, weint die Larve.</p>`,
      concept: C.nurse,
      merksatz: M.nurse,
      diagram: D.nurse,
      guidedTask: {
        title: 'Die Larve füttern',
        steps: [
          { title: 'Variable hunger',
            text: `Erstelle <code>hunger</code> und setze sie beim Start auf <strong>0</strong>. Die Blöcke aus Kapitel 2 kannst du auf die Seite schieben – nicht löschen, du brauchst sie nicht mehr, aber sie stören nicht.` },
          { title: 'Hunger wächst',
            text: `In ${b('dauerhaft')}: ${b('pausiere (ms) 2000')}, dann ${b('ändere hunger um 1')}.` },
          { title: 'Füttern',
            text: `In ${b('wenn Knopf A gedrückt')}: ${b('ändere hunger um -3')}. Das Minus tippst du einfach vor die Zahl.` },
          { title: 'Vergleichen',
            text: `Lege ${b('wenn … dann … sonst')} unter das Ändern in ${b('dauerhaft')}. Bedingung: ${b('hunger > 8')} (aus <strong>Logik</strong>).` },
          { title: 'Reagieren',
            text: `Im <strong>dann</strong>-Teil weint die Larve (Symbol + Ton). Im <strong>sonst</strong>-Teil zeigt die Biene ${b('zeige Zahl hunger')}.` },
          { title: 'Fehler finden',
            text: 'Füttere oft hintereinander. Was passiert mit dem Hunger? Ein negativer Hunger ist Unsinn – baue eine zweite Bedingung ein, die das verhindert.' }
        ]
      }
    },

    /* ===== BLOCK 2: IM STOCK ===== */

    /* ---- KAPITEL 4: FÄCHLERIN (wenn – sonst wenn – sonst) ---- */
    {
      id: 4,
      title: 'Fächlerin',
      conceptLabel: 'Verzweigung mit mehreren Fällen',
      conceptShort: 'sonst wenn',
      image: 'img/chapters/bee/b4.png',
      narrative: `<p>Im Sommer wird es im Stock heiß, in kalten Nächten kühl. Doch die Brut braucht immer etwa 35 °C. Deine Biene wird <strong>Klimaanlage</strong>: Sie misst die Temperatur und entscheidet, ob sie fächelt, heizt oder sich ausruht.</p>`,
      problem: `<p>Deine Biene misst die Temperatur. <strong>Zu warm</strong> → fächeln. <strong>Zu kalt</strong> → zittern und heizen. <strong>Sonst</strong> → zufrieden. Drei Fälle, eine Entscheidung.</p>`,
      concept: C.fan,
      merksatz: M.fan,
      diagram: D.fan,
      guidedTask: {
        title: 'Die Klimaanlage des Stocks',
        steps: [
          { title: 'Erst messen',
            text: `Erstelle <code>temp</code>. In ${b('dauerhaft')}: ${b('setze temp auf Temperatur (°C)')} (aus <strong>Eingabe</strong>) und ${b('zeige Zahl temp')}. Notiere die Raumtemperatur.` },
          { title: 'Grenzen festlegen',
            text: `Erstelle <code>heiss</code> und <code>kalt</code> und setze sie beim Start: <code>heiss</code> = Raumtemperatur + 2, <code>kalt</code> = Raumtemperatur − 2. So musst du die Zahlen später nur an einer Stelle ändern.` },
          { title: 'Drei Fälle',
            text: `Ersetze ${b('zeige Zahl temp')} durch ${b('wenn … dann … sonst')}. Klicke auf das <strong>+</strong> am Block – so entsteht ${b('sonst wenn')}. Bedingungen: ${b('temp > heiss')} und ${b('temp < kalt')}.` },
          { title: 'Fächeln, zittern, ruhen',
            text: 'Fächeln: schnelle Flügel-Animation. Zittern: zwei Bilder, die sich minimal unterscheiden. Ruhe: ein zufriedenes Symbol. (Mit MotionKit darf die Biene beim Fächeln auf der Stelle drehen.)' },
          { title: 'Testen',
            text: 'Stelle im Simulator das Thermometer höher und tiefer.',
            textHw: 'Halte den Calliope in der warmen Hand oder hauche ihn an. Der Sensor ist langsam – hab etwas Geduld.' },
          { title: 'Für Schnelle',
            text: `Simuliere Sonne und Nacht: Knopf A erhöht eine Variable <code>sonne</code> um 3, Knopf B senkt sie. Rechne <code>temp</code> = Temperatur + <code>sonne</code>.` }
        ]
      }
    },

    /* ---- KAPITEL 5: WÄCHTERIN (Funk + UND/ODER/NICHT) ---- */
    {
      id: 5,
      title: 'Wächterin',
      conceptLabel: 'Funk, Funkgruppen und Logik',
      conceptShort: 'Funk + Logik',
      image: 'img/chapters/bee/b5.png',
      narrative: `<p>Deine Biene ist jetzt alt genug für einen verantwortungsvollen Job: <strong>Wache am Flugloch</strong>. Fremde Bienen wollen Honig stehlen. Nur wer nach dem eigenen Stock duftet, darf hinein. Den Duft des Stocks verrät heute die <strong>Königin</strong> – per Funk.</p>`,
      problem: `<p>Die Wächterin speichert den <strong>Stockduft</strong>, den die Königin sendet. Kommt eine Biene mit dem richtigen Duft, darf sie hinein. Sonst: abweisen. Wird der Stock <strong>geschüttelt</strong>, ist Alarm – und dann kommt niemand mehr hinein.</p>`,
      concept: C.guard,
      merksatz: M.guard,
      diagram: D.guard,
      guidedTask: {
        title: 'Wache am Flugloch',
        steps: [
          { title: 'In den Stock',
            text: `Lege ${b('setze Funkgruppe auf 100')} aus <strong>Funk</strong> in ${b('beim Start')}. 100 ist die <strong>Stock-Funkgruppe</strong> eurer Klasse – dort sendet auch die Königin.` },
          { title: 'Duft empfangen',
            text: `Erstelle <code>stockduft</code>. Lege ${b('wenn Datenpaket empfangen name value')} auf die Fläche. Darin: wenn ${b('name = "duft"')} dann ${b('setze stockduft auf value')}. Die Königin sendet den Duft, sobald alle so weit sind.` },
          { title: 'Gast spielen',
            text: `Dein Partner ist der Gast. Knopf A sendet ${b('sende Wert "gast" = stockduft')} (richtiger Duft), Knopf B sendet ${b('sende Wert "gast" = Zufallszahl')} (fremde Biene).` },
          { title: 'Kontrolle',
            text: `Im Empfangsblock: <strong>sonst wenn</strong> ${b('name = "gast"')}: Stimmt ${b('value = stockduft')}? Dann Haken, sonst X.` },
          { title: 'Alarm',
            text: `Erstelle <code>alarm</code> (Wahrheitswert, beim Start ${b('falsch')}). ${b('wenn geschüttelt')}: ${b('setze alarm auf wahr')}. Erweitere die Kontrolle zu ${b('value = stockduft UND NICHT alarm')}.` },
          { title: 'Für Schnelle',
            text: 'Beim Schütteln soll die Wächterin den Alarm an den ganzen Stock senden. Alle Wächterinnen, die ihn empfangen, gehen ebenfalls in Alarm. Was passiert in der Klasse?' }
        ]
      }
    },

    /* ===== BLOCK 3: AUSFLIEGEN ===== */

    /* ---- KAPITEL 6: KUNDSCHAFTERIN (Funktionen + Parameter) ---- */
    {
      id: 6,
      title: 'Kundschafterin',
      conceptLabel: 'Funktionen mit Parametern',
      conceptShort: 'Funktionen',
      image: 'img/chapters/bee/b6.png',
      narrative: `<p>Endlich darf deine Biene ausfliegen. Als <strong>Kundschafterin</strong> sucht sie Blumen. Hat sie welche gefunden, fliegt sie zurück und tanzt – den <strong>Schwänzeltanz</strong>. Daran erkennen die Sammlerinnen, zu welcher Blume sie fliegen sollen.</p>`,
      problem: `<p>Mit Knopf A wählt die Kundschafterin eine Blume (1, 2 oder 3). Mit Knopf B tanzt sie: so viele Runden wie die Blumennummer. Danach funkt sie die Nummer an ihre Partnerbiene.</p>`,
      concept: C.dance,
      merksatz: M.dance,
      diagram: D.dance,
      guidedTask: {
        title: 'Der Schwänzeltanz',
        steps: [
          { title: 'Paar-Funkgruppe',
            text: 'Ab jetzt arbeitet ihr zu zweit in eurer eigenen <strong>Paar-Funkgruppe</strong>: eure Tischnummer. Erstelle die Variable <code>paar</code>, setze sie beim Start auf eure Nummer und danach ' + b('setze Funkgruppe auf paar') + '.' },
          { title: 'Blume wählen',
            text: `Erstelle <code>blume</code> (Start: 1). Knopf A: ${b('ändere blume um 1')}. Wird <code>blume</code> größer als 3, setze sie wieder auf 1. Zeige danach die Nummer.` },
          { title: 'Funktion anlegen',
            text: `Unter <strong>Fortgeschritten → Funktionen</strong>: ${b('Funktion erstellen')}. Name: <code>tanze</code>. Füge einen <strong>Zahl-Parameter</strong> hinzu und nenne ihn <code>runden</code>.` },
          { title: 'Tanzen',
            text: `In die Funktion: ${b('wiederhole runden mal')} (aus <strong>Schleifen</strong>) mit zwei Tanzbildern. Danach ${b('sende Wert "tanz" = runden')}.` },
          { title: 'Aufrufen',
            text: `Knopf B: ${b('Aufruf tanze(blume)')}. Beim Aufruf wird der Wert von <code>blume</code> an den Parameter <code>runden</code> übergeben.` },
          { title: 'Partner liest den Tanz',
            text: `Empfangen: ${b('wenn Datenpaket empfangen name value')} → wenn ${b('name = "tanz"')}, zeige ${b('value')}. Tanzt ihr abwechselnd – liest dein Partner die richtige Blume ab?` }
        ]
      }
    },

    /* ---- KAPITEL 7: SAMMLERIN (Schleifen + MotionKit) ---- */
    {
      id: 7,
      title: 'Sammlerin',
      conceptLabel: 'Schleifen: n-mal, solange, dauerhaft',
      conceptShort: 'Schleifen',
      image: 'img/chapters/bee/b7.png',
      narrative: `<p>Jetzt wird es ernst: Deine Biene fliegt als <strong>Sammlerin</strong> wirklich los. Sie folgt der Flugroute, zählt die Blumen am Weg und landet genau an der Blume, die ihr der Tanz verraten hat. Dort sammelt sie Nektar.</p>`,
      problem: `<p>Die Sammlerin empfängt die Blumennummer aus dem Tanz deines Partners. Sie folgt der Linie und zählt die <strong>Querstreifen</strong>, <strong>solange</strong> sie noch nicht an der Ziel-Blume ist. Dort hält sie an und sammelt Nektar.</p><p>Ihr habt ein MotionKit zu zweit: Eine Biene tanzt, die andere fliegt – dann tauscht ihr.</p>`,
      concept: C.collect,
      merksatz: M.collect,
      diagram: D.collect,
      guidedTask: {
        title: 'Flug zur Blume',
        steps: [
          { title: 'MotionKit laden',
            text: 'Lade unter <strong>Erweiterungen</strong> das <strong>MotionKit (V2)</strong>. Schau dir die Blöcke für die beiden <strong>Liniensensoren</strong> an: Sie melden, ob unter ihnen Schwarz ist.' },
          { title: 'Linie folgen',
            text: `Die Linie liegt <strong>zwischen</strong> den Sensoren. Sieht nur der linke Sensor Schwarz → nach links lenken. Nur der rechte → nach rechts. Keiner → geradeaus. Baue das mit ${b('wenn … sonst wenn … sonst')} in eine Funktion <code>schritt</code>.` },
          { title: 'Streifen erkennen',
            text: `Sehen <strong>beide</strong> Sensoren Schwarz, steht die Biene auf einem Querstreifen. Erstelle <code>streifen</code> und erhöhe es dann um 1. Achtung: Die Biene steht mehrere Durchläufe auf demselben Streifen! Merke dir mit einer Variable <code>aufStreifen</code>, ob du ihn schon gezählt hast.` },
          { title: 'Solange-Schleife',
            text: `Empfängt die Biene ${b('"tanz"')}: ${b('setze ziel auf value')}, ${b('setze streifen auf 0')}, dann ${b('während streifen < ziel mache')} → ${b('Aufruf schritt')}.` },
          { title: 'Nektar sammeln',
            text: `Nach der Schleife: Motoren anhalten, RGB-LEDs gelb, ${b('wiederhole 3 mal')} eine Sammel-Animation. Erstelle <code>nektar</code> und ${b('ändere nektar um ziel')} – weiter entfernte Blumen geben mehr Nektar.` },
          { title: 'Testflug',
            text: 'Legt die Flugroute aus. Dein Partner tanzt Blume 2 – landet deine Biene am zweiten Streifen? Dann tauscht ihr die Rollen.' }
        ]
      }
    },

    /* ===== BLOCK 4: DAS VOLK ===== */

    /* ---- KAPITEL 8: HONIG ABLIEFERN (Daten senden, Funkgruppe wechseln) ---- */
    {
      id: 8,
      title: 'Honig abliefern',
      conceptLabel: 'Daten senden und Funkgruppen wechseln',
      conceptShort: 'Daten',
      image: 'img/chapters/bee/b8.png',
      narrative: `<p>Nektar im Bauch ist noch kein Honig. Die Sammlerin muss ihn im Stock abliefern. Die Königin sammelt den Nektar aller Bienen – und das ganze Volk hat ein Ziel: genug Honig für den Winter.</p>`,
      problem: `<p>Deine Biene liefert ihren Nektar bei der Königin ab: Sie wechselt in die <strong>Stock-Funkgruppe</strong>, sendet ihren Nektar, leert ihren Speicher und kehrt in die <strong>Paar-Funkgruppe</strong> zurück. Schafft eure Klasse das Honig-Ziel der Königin?</p>`,
      concept: C.deliver,
      merksatz: M.deliver,
      diagram: D.deliver,
      guidedTask: {
        title: 'Ab in den Stock',
        goal: 'Deine Biene liefert ihren Nektar bei der Königin ab, ohne die Verbindung zum Partner zu verlieren.',
        requirements: [
          'Es gibt die Variablen <code>stock</code> (Stock-Funkgruppe, 100) und <code>paar</code> (eure Tischnummer).',
          'Auf <strong>A+B</strong> wechselt die Biene in die Stock-Gruppe, sendet <code>"nektar"</code> mit ihrem Nektar und kehrt in die Paar-Gruppe zurück.',
          'Nach dem Abliefern ist <code>nektar</code> wieder 0.',
          'Hat die Biene keinen Nektar (0), fliegt sie gar nicht erst los – sie zeigt ein Symbol.',
          'Der Rest aus Kapitel 6 und 7 funktioniert weiter.'
        ],
        hints: [
          `Zwischen dem Wechsel der Funkgruppe und dem Senden hilft eine kurze Pause (${b('pausiere (ms) 100')}).`,
          'Warum nutzt ihr für den Tanz nicht einfach auch die Stock-Gruppe? Probiert es aus, wenn alle Paare gleichzeitig tanzen.'
        ]
      }
    },

    /* ---- KAPITEL 9: SCHWARM (Zustände) ---- */
    {
      id: 9,
      title: 'Schwarm',
      conceptLabel: 'Zustände und Zustandswechsel',
      conceptShort: 'Zustände',
      image: 'img/chapters/bee/b9.png',
      narrative: `<p>Das Volk ist groß geworden. Eines Tages gibt die Königin das Signal: <strong>Wir schwärmen aus!</strong> Tausende Bienen ziehen gemeinsam in einen neuen Stock. Doch vorher muss das Volk zeigen, dass es auf die Königin hört – egal, ob gesammelt, gefächelt oder verteidigt werden muss.</p>`,
      problem: `<p>Deine Biene hat einen <strong>Modus</strong>: 1 sammeln, 2 fächeln, 3 verteidigen, 4 schwärmen. Die Königin wechselt den Modus für alle. Beim <strong>Umzug</strong> sendet sie die neue Stock-Funkgruppe – und alle Bienen ziehen mit.</p>`,
      concept: C.swarm,
      merksatz: M.swarm,
      diagram: D.swarm,
      guidedTask: {
        title: 'Das Volk hört auf die Königin',
        goal: 'Deine Biene wird Teil des Schwarms: Sie reagiert auf jeden Befehl der Königin und zieht beim Umzug mit.',
        requirements: [
          'Deine Biene bleibt in diesem Kapitel in der <strong>Stock-Funkgruppe</strong>, damit sie jeden Befehl der Königin hört.',
          'Es gibt die Variable <code>modus</code>. Empfängt die Biene <code>"modus"</code>, übernimmt sie den Wert.',
          'Im <strong>dauerhaft</strong>-Block zeigt jeder Modus ein eigenes, passendes Verhalten (Bilder, Töne, RGB-LEDs, Motoren).',
          'Modus 2 (fächeln) nutzt dein Programm aus Kapitel 4, Modus 3 (verteidigen) das aus Kapitel 5.',
          'Empfängt die Biene <code>"umzug"</code>, speichert sie den Wert in <code>stock</code> und wechselt in diese Funkgruppe.',
          'Zeichnet vorher den Zustandsplan eurer Biene auf das Arbeitsblatt: Kreise für Zustände, Pfeile für Wechsel.'
        ],
        hints: [
          'Ein Tipp für Ordnung: Baut jedes Verhalten als eigene Funktion (<code>sammeln</code>, <code>faecheln</code>, …). Dann bleibt der dauerhaft-Block kurz und übersichtlich.'
        ]
      }
    }
  ];

  /* ---------- Lehrkräfte-Lösungen ---------- */
  const solutions = [
    { chapter: 1, title: 'Kapitel 1 — Schlüpfen', code: `beim Start
    setze name auf "Maja"
    zeige Text name

dauerhaft
    zeige LEDs      (Flügel oben)
    pausiere (ms) 150
    zeige LEDs      (Flügel unten)
    pausiere (ms) 150

wenn Knopf A gedrückt
    spiele Ton Mittleres C für 1/4 Takt` },
    { chapter: 2, title: 'Kapitel 2 — Putzbiene', code: `beim Start
    setze name auf "Maja"
    zeige Text name
    setze sauber auf 0

wenn Knopf A gedrückt
    ändere sauber um 1

wenn Knopf B gedrückt
    setze sauber auf 0

dauerhaft
    zeichne Balkendiagramm von sauber bis 10

(Für Schnelle, in dauerhaft:)
    wenn sauber ≥ 10 dann
        zeige Text "fertig"` },
    { chapter: 3, title: 'Kapitel 3 — Ammenbiene', code: `beim Start
    setze hunger auf 0

wenn Knopf A gedrückt
    ändere hunger um -3
    wenn hunger < 0 dann
        setze hunger auf 0

dauerhaft
    pausiere (ms) 2000
    ändere hunger um 1
    wenn hunger > 8 dann
        zeige Symbol traurig
        spiele Ton Tiefes C für 1/4 Takt
    sonst
        zeige Zahl hunger` },
    { chapter: 4, title: 'Kapitel 4 — Fächlerin', note: 'Grenzwerte hängen von der Raumtemperatur ab (Beispiel: Raum 22 °C).', code: `beim Start
    setze heiss auf 24
    setze kalt auf 20

dauerhaft
    setze temp auf Temperatur (°C)
    wenn temp > heiss dann
        zeige LEDs (Flügel oben) · pausiere 80 · zeige LEDs (Flügel unten) · pausiere 80
    sonst wenn temp < kalt dann
        zeige LEDs (Biene) · pausiere 40 · zeige LEDs (Biene leicht versetzt) · pausiere 40
    sonst
        zeige Symbol glücklich

(Für Schnelle: Knopf A ändere sonne um 3, Knopf B ändere sonne um -3,
 setze temp auf Temperatur (°C) + sonne)` },
    { chapter: 5, title: 'Kapitel 5 — Wächterin', code: `beim Start
    setze Funkgruppe auf 100
    setze stockduft auf 0
    setze alarm auf falsch

wenn Datenpaket empfangen (name, value)
    wenn name = "duft" dann
        setze stockduft auf value
    sonst wenn name = "gast" dann
        wenn value = stockduft UND NICHT alarm dann
            zeige Symbol Haken
        sonst
            zeige Symbol X
    sonst wenn name = "alarm" dann          (für Schnelle)
        setze alarm auf wahr

wenn Knopf A gedrückt
    sende Wert "gast" = stockduft

wenn Knopf B gedrückt
    sende Wert "gast" = wähle zufällig von 1 bis 99

wenn geschüttelt
    setze alarm auf wahr
    zeige Symbol überrascht
    sende Wert "alarm" = 1                    (für Schnelle)` },
    { chapter: 6, title: 'Kapitel 6 — Kundschafterin', code: `beim Start
    setze paar auf 7            (Tischnummer)
    setze Funkgruppe auf paar
    setze blume auf 1

Funktion tanze (runden)
    wiederhole runden mal
        zeige LEDs (Tanz links)
        pausiere (ms) 200
        zeige LEDs (Tanz rechts)
        pausiere (ms) 200
    sende Wert "tanz" = runden

wenn Knopf A gedrückt
    ändere blume um 1
    wenn blume > 3 dann
        setze blume auf 1
    zeige Zahl blume

wenn Knopf B gedrückt
    Aufruf tanze(blume)

wenn Datenpaket empfangen (name, value)
    wenn name = "tanz" dann
        zeige Zahl value` },
    { chapter: 7, title: 'Kapitel 7 — Sammlerin', note: 'Linie liegt zwischen den beiden Liniensensoren; Querstreifen = beide Sensoren sehen Schwarz. Blocknamen der Liniensensoren je nach MotionKit-Version. Tempo und Lenkung vor Ort anpassen.', code: `Funktion schritt
    wenn linker Sensor schwarz UND rechter Sensor schwarz dann
        Motor beide vorwärts Tempo 60
        wenn NICHT aufStreifen dann
            ändere streifen um 1
            setze aufStreifen auf wahr
    sonst wenn linker Sensor schwarz dann
        Motor links Tempo 0 · Motor rechts Tempo 80     (links lenken)
        setze aufStreifen auf falsch
    sonst wenn rechter Sensor schwarz dann
        Motor links Tempo 80 · Motor rechts Tempo 0     (rechts lenken)
        setze aufStreifen auf falsch
    sonst
        Motor beide vorwärts Tempo 80
        setze aufStreifen auf falsch

wenn Datenpaket empfangen (name, value)
    wenn name = "tanz" dann
        setze ziel auf value
        setze streifen auf 0
        setze aufStreifen auf falsch
        während streifen < ziel
            Aufruf schritt
        Motor beide anhalten
        setze RGB-LEDs auf gelb
        wiederhole 3 mal
            zeige LEDs (Blume) · pausiere 300 · Bildschirminhalt löschen · pausiere 300
        ändere nektar um ziel` },
    { chapter: 8, title: 'Kapitel 8 — Honig abliefern', code: `beim Start
    setze stock auf 100
    setze paar auf 7
    setze nektar auf 0
    setze Funkgruppe auf paar

wenn Knopf A+B gedrückt
    wenn nektar > 0 dann
        setze Funkgruppe auf stock
        pausiere (ms) 100
        sende Wert "nektar" = nektar
        setze nektar auf 0
        setze Funkgruppe auf paar
        zeige Symbol Haken
    sonst
        zeige Symbol traurig` },
    { chapter: 9, title: 'Kapitel 9 — Schwarm', note: 'Damit die Bienen Befehle der Königin hören, bleiben sie in diesem Kapitel in der Stock-Gruppe (Tanz und Abliefern optional über Gruppenwechsel).', code: `beim Start
    setze stock auf 100
    setze Funkgruppe auf stock
    setze modus auf 1

wenn Datenpaket empfangen (name, value)
    wenn name = "modus" dann
        setze modus auf value
    sonst wenn name = "umzug" dann
        setze stock auf value
        setze Funkgruppe auf stock
        zeige Zahl stock

dauerhaft
    wenn modus = 1 dann
        Aufruf sammeln
    sonst wenn modus = 2 dann
        Aufruf faecheln        (Programm aus Kapitel 4)
    sonst wenn modus = 3 dann
        Aufruf verteidigen     (Alarm-Bild, rote RGB-LEDs, Wächterin aus Kapitel 5)
    sonst
        Aufruf schwaermen      (Pfeil-Animation, Ton, ggf. Fahrt)` }
  ];

  /* Programm für die Lehrkraft: die Königin */
  const queen = {
    title: 'Die Königin — Programm für den Calliope der Lehrkraft',
    note: 'Stock-Funkgruppe 100. Knopf A: Duft senden (beliebig oft, auch für Nachzügler). Knopf B: Modus weiterschalten 1 → 2 → 3 → 4 → 1 (sammeln, fächeln, verteidigen, schwärmen) und senden. A+B: Umzug in die nächste Funkgruppe. Logo berühren: Klassenhonig anzeigen. Nektar der Bienen wird automatisch addiert; beim Honig-Ziel erklingt eine Melodie.',
    code: `beim Start
    setze stock auf 100
    setze Funkgruppe auf stock
    setze duft auf wähle zufällig von 10 bis 99
    setze modus auf 1
    setze honig auf 0
    setze ziel auf 50              (Honig-Ziel der Klasse)
    zeige Symbol Krone / Herz

wenn Knopf A gedrückt                     (Kap. 5: Stockduft)
    sende Wert "duft" = duft
    zeige Zahl duft

wenn Knopf B gedrückt                     (Kap. 9: Modus)
    ändere modus um 1
    wenn modus > 4 dann
        setze modus auf 1
    sende Wert "modus" = modus
    zeige Zahl modus

wenn Knopf A+B gedrückt                   (Kap. 9: Umzug)
    ändere stock um 1
    sende Wert "umzug" = stock
    pausiere (ms) 200
    setze Funkgruppe auf stock
    zeige Zahl stock

wenn Logo berührt                         (Kap. 8: Honigstand)
    zeige Zahl honig

wenn Datenpaket empfangen (name, value)   (Kap. 8: Nektar)
    wenn name = "nektar" dann
        ändere honig um value
        zeichne Balkendiagramm von honig bis ziel
        wenn honig ≥ ziel dann
            spiele Melodie Power-Up einmal
    sonst wenn name = "alarm" dann
        zeige Symbol überrascht`,
    js: `let stock = 100
let duft = randint(10, 99)
let modus = 1
let honig = 0
let ziel = 50
radio.setGroup(stock)
basic.showIcon(IconNames.Heart)

input.onButtonPressed(Button.A, function () {
    radio.sendValue("duft", duft)
    basic.showNumber(duft)
})
input.onButtonPressed(Button.B, function () {
    modus += 1
    if (modus > 4) {
        modus = 1
    }
    radio.sendValue("modus", modus)
    basic.showNumber(modus)
})
input.onButtonPressed(Button.AB, function () {
    stock += 1
    radio.sendValue("umzug", stock)
    basic.pause(200)
    radio.setGroup(stock)
    basic.showNumber(stock)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showNumber(honig)
})
radio.onReceivedValue(function (name, value) {
    if (name == "nektar") {
        honig += value
        led.plotBarGraph(honig, ziel)
        if (honig >= ziel) {
            music.startMelody(music.builtInMelody(Melodies.PowerUp), MelodyOptions.Once)
        }
    } else if (name == "alarm") {
        basic.showIcon(IconNames.Surprised)
    }
})`
  };

  /* ---------- Einhängen in CONTENT_DE ---------- */
  DE.chapters.bee = bee;
  DE.teacherSolutions.bee = solutions;
  DE.teacherSolutions.queen = queen;
})();
