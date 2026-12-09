# Datenschutz-Prüfung: callianimal.tinfo.space (Hase & Schildkröte)

Stand: Prüfung des Codes und eines Browserlaufs (Playwright, Desktop und Smartphone-Breite). Keine Rechtsberatung.

## Ergebnis in Kürze

**Es ist kein Einwilligungs-Popup nötig.** Beim Seitenaufruf werden keine Dienste Dritter geladen, es werden keine Cookies gesetzt, und es gibt kein Tracking.

## Was tatsächlich passiert

| Punkt | Befund |
|---|---|
| Netzwerkaufrufe beim Laden von `index.html` und `simulator.html` | Nur zur eigenen Domain. Keine Anfragen an Google, CDNs, Analyse- oder Werbedienste. |
| Schriften | Merriweather, Source Sans 3 und Atkinson Hyperlegible Next liegen unter `fonts/` (SIL Open Font License). Die frühere Einbindung über Google Fonts wurde entfernt. |
| 3D-Bibliothek, Entpacker | three.js, OrbitControls, LZMA und TypeScript-Werkzeuge liegen unter `sim/vendor/`. |
| Cookies | Keine (Browserlauf: leere Cookie-Liste). |
| Browser-Speicher | `localStorage`: `ht-state` (Sprache, gewähltes Tier, letztes Kapitel, LRS-Modus, Python-Modus, Hardware-Schalter) und `sim-garden` (gewählter Garten). Kein `sessionStorage`, keine IndexedDB. |
| Eingebettete Inhalte | Keine (keine iframes, Videos, Karten, Schaltflächen sozialer Netzwerke). |
| .hex-Dateien im Simulator | Werden nur im Browser gelesen und in einem Web Worker ausgeführt. Es wird nichts hochgeladen. |
| Lehrkräfte-Bereich | Das Passwort wird nur im Browser verglichen. Es wird nichts übertragen. Hinweis: Es steht im Quelltext (`js/content-de.js`) und schützt die Lösungen nicht wirklich. |
| Externe Links | Erst nach Klick: tinfo.space (Weitere Apps, Kontakt, Impressum, Datenschutz), Buy Me a Coffee, Linktree, GitHub, MakeCode, später Eduki. Ein einfacher Link sendet vor dem Klick keine Daten an das Ziel. |

## Einordnung

* **Speicherung von Sprache, LRS-Modus und Kapitel:** Die Einstellungen setzen Besucherinnen und Besucher selbst. Sie bleiben nur im eigenen Browser und werden nie an einen Server gesendet. Das fällt nach üblicher Auslegung unter „unbedingt erforderlich“ (§ 25 Abs. 2 TDDDG), daher keine Einwilligung. Der Hinweis gehört trotzdem in die Datenschutzerklärung.
* **Google Fonts:** Wären die Schriften von Google-Servern geladen worden, hätte das ohne Einwilligung die IP-Adresse an Google übermittelt. Das ist durch das Selbst-Hosting erledigt.
* **Hosting:** Die Seite wird über GitHub Pages ausgeliefert (die Datei `CNAME` verweist auf `callianimal.tinfo.space`). GitHub verarbeitet dabei technisch notwendige Zugriffsdaten (z. B. IP-Adresse, Zeitpunkt, aufgerufene Datei, Browserkennung). Darauf hast du nur begrenzten Einfluss.

## Prüfung der Datenschutzerklärung auf tinfo.space

Diese Seite konnte ich nicht in deinem Namen bearbeiten. Bitte prüfe, ob sie diese Punkte für die Unterseite `callianimal.tinfo.space` abdeckt, und ergänze sonst den folgenden Text.

### Ergänzungstext (Vorschlag)

> **Lernwebsite „Hase & Schildkröte“ (callianimal.tinfo.space)**
>
> *Hosting.* Diese Website wird über GitHub Pages bereitgestellt (GitHub Inc. bzw. dessen Konzerngesellschaften, USA). Beim Aufruf verarbeitet der Hoster technisch notwendige Zugriffsdaten, etwa die IP-Adresse, Datum und Uhrzeit, die aufgerufene Datei und Angaben zum Browser, um die Seite auszuliefern und die Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (Interesse an einer sicheren und effizienten Bereitstellung). Weitere Informationen: Datenschutzerklärung von GitHub.
>
> *Keine Cookies, kein Tracking.* Die Website setzt keine Cookies und verwendet keine Analyse- oder Werbedienste. Schriften und Programmbibliotheken werden von der eigenen Domain geladen, nicht von Servern Dritter.
>
> *Lokale Speicherung im Browser.* Damit deine Einstellungen nach dem Neuladen erhalten bleiben, speichert die Website folgende Angaben im lokalen Speicher deines Browsers: gewählte Sprache, gewähltes Tier, zuletzt geöffnetes Kapitel, LRS-Modus, Python-Modus, Hardware-Schalter und den gewählten Garten des Simulators. Diese Daten verlassen dein Gerät nicht. Du kannst sie jederzeit über die Browser-Einstellungen („Websitedaten löschen“) entfernen. Rechtsgrundlage: § 25 Abs. 2 Nr. 2 TDDDG, Art. 6 Abs. 1 lit. f DSGVO.
>
> *Garten-Simulator.* Hochgeladene .hex-Dateien werden ausschließlich lokal im Browser gelesen und ausgeführt. Es erfolgt keine Übertragung an einen Server.
>
> *Externe Links.* Auf der Website gibt es Links zu anderen Anbietern (z. B. Calliope MakeCode, Buy Me a Coffee, Eduki, Linktree, GitHub). Erst wenn du einen Link anklickst, werden Daten an den jeweiligen Anbieter übertragen. Für deren Datenverarbeitung gelten die dortigen Datenschutzerklärungen.

## Offene Punkte (bitte klären)

1. **GitHub Pages:** Speicherdauer der Server-Logs, Auftragsverarbeitung bzw. Standardvertragsklauseln und Datenübermittlung in die USA richten sich nach den Bedingungen von GitHub. Das habe ich nicht verbindlich geprüft. Entscheidend ist, ob du einen anderen Hoster mit Standort in der EU nutzen möchtest.
2. **Datenschutzerklärung der Stammwebsite:** Prüfen, ob dort GitHub Pages als Hoster der Unterseite genannt ist und ob der lokale Speicher beschrieben wird.
3. **Impressum:** Gilt die Seite `tinfo.space/about/impressum.html` auch für diese Unterseite (gleiche verantwortliche Person)? Das ist durch den Link in der Fußzeile abgedeckt, solange es sich um dieselbe Person handelt.
4. **Eduki und Buy Me a Coffee:** Beides sind reine Links. Der Kauf bzw. die Spende läuft dort unter deren eigenen Bedingungen und Datenschutzerklärungen. Auf der Website werden dafür keine Skripte geladen.
5. **Kontakt:** Der Link führt zu `contact.tinfo.space`. Wenn dort ein Formular steht, muss dessen Datenverarbeitung in der Datenschutzerklärung stehen.
6. **Zukünftige Änderungen:** Sobald du Analyse, Videos, Karten oder Schriften von einem CDN einbindest, wäre eine Einwilligung (Popup mit „Alle akzeptieren“ / „Alle ablehnen“ und Auswahl nach Zweck, Widerruf über „Datenschutzeinstellungen“ in der Fußzeile) nötig.
