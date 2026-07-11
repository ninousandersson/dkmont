# DK Mont — Recruiting-Funnel: Copy + Frage-Logik

**Kunde:** DK Mont, Metallbau & Montage, Wiesbaden — Inhaber: Harun
**Ziel:** Meta-Ads (IG/FB, mobil) → Bewerbungs-Funnel. Real gesucht: 1–2 **erfahrene** Metallbauer / Schlosser.
**Zielgruppe:** Fachkräfte, die meist in Lohn und Brot stehen. Wechseln nur bei minimaler Reibung und echtem Mehrwert. Ansprache auf Augenhöhe. Keine Azubis, keine Quereinsteiger, keine „Jeder-kann-das"-Sprache.

**Konvention für den Entwickler:**
- Alles in eckigen Klammern `[SO]` ist ein **Platzhalter, den Harun ausfüllen/freigeben muss** — nicht raten, nicht live schalten, bis geklärt.
- Alle Fragen sind **Auswahl-Kacheln** (Tap = weiter, kein „Weiter"-Button nötig, außer bei Mehrfachauswahl). Kein Freitext außer Name/Telefon.
- Mobil-first, große Tap-Flächen, ein Screen = ein Gedanke.

---

## Segmentierungs-Logik (global)

Der erste Klick auf Screen 1 setzt das Segment. Es steuert **Tonalität und drei Mikrotexte** im weiteren Verlauf — nicht die Fragen selbst (die bleiben gleich, damit der Filter für Harun sauber bleibt).

| Segment | Interne ID | Grundhaltung des Textes |
|---|---|---|
| „Ich suche aktiv" | `aktiv` | Direkter, mehr Tempo, „lass uns das klarmachen". |
| „Bin offen, wenn's passt" | `passiv` | Weniger Druck, mehr „schau's dir in Ruhe an", Mehrwert vor Frage. |

**Welche Texte wechseln je Segment** (alle drei unten jeweils wörtlich ausformuliert):
1. Subline auf **Frage 1** (Erfahrung)
2. Vertrauens-/Rahmensatz auf dem **Kontakt-Screen**
3. Erwartungssatz auf dem **Bestätigungs-Screen**

Alles andere ist für beide Segmente identisch. Wenn kein Segment gesetzt ist (Fallback), immer die `passiv`-Variante nehmen — sie ist die vorsichtigere.

---

## Screen 1 — Einstieg

**Fortschrittsanzeige:** _(keine — Fortschritt startet erst nach dem Segment-Klick, siehe Begründung)_

**Headline:**
> Metallbauer / Schlosser (m/w/d) in Wiesbaden gesucht.

**Subline:**
> Kleiner Betrieb, der Chef steht selbst mit an der Maschine. 2 Minuten, kein Lebenslauf, kein Anschreiben — nur ein paar ehrliche Fragen.

**Value-Hook (direkt unter der Subline, optisch abgesetzt):**
> Wir sagen dir gleich am Anfang, was du verdienst: **[GEHALTSSPANNE — MIT HARUN KLÄREN, z. B. „X–Y € brutto/Monat, je nach Erfahrung"]**. Bevor du auch nur deinen Namen tippst.
>
> Und ganz ehrlich: Das ist keine Massen-Kampagne — Harun sucht gerade wirklich nur ein, zwei Leute.

**Frage / Call-to-Action:**
> Wo stehst du gerade?

**Antwort-Kacheln (Klick = Segment + weiter zu Frage 1):**
- `[Kachel A → aktiv]` **Ich suche aktiv was Neues.**
- `[Kachel B → passiv]` **Bin zufrieden, aber offen — wenn's passt.**

**Mikrotext ganz unten (Fußzeile):**
> DK Mont · Metallbau & Montage · Wiesbaden

**Begründung:** Die Headline nennt die echte Rolle (Rahmen) und setzt das ehrliche Versprechen (2 Min, kein Lebenslauf) → senkt die Einstiegshürde für Leute, die eigentlich keine Bewerbung schreiben wollen. Der Value-Hook mit Gehalt **vor** der ersten Frage ist Reziprozität + der eigentliche Grund, warum ein zufrieden Angestellter überhaupt stoppt — Geld ist bei passiven Kandidaten der stärkste Scroll-Stopper, deshalb steht die Spanne hier ganz oben und nicht versteckt am Ende. Die zwei Kacheln sind das Foot-in-the-door: ein winziger, risikofreier erster Klick, der sofort in den Funnel zieht und gleichzeitig segmentiert. Der Satz „nur ein, zwei Leute" steht bewusst hier auf Screen 1 statt am Ask: Als ruhiger Rahmen ganz oben gibt er dem passiven Kandidaten einen echten Grund, die 2 Minuten zu investieren (echte, kleine Chance statt Massen-Funnel), ohne am Kontaktpunkt nach erzwungener Dringlichkeit zu klingen.

---

## Screen 2 — Frage 1: Erfahrung (Haruns wichtigster Filter)

**Fortschrittsanzeige:**
> ●●○○○ · Frage 1 von 3

_(Der Segment-Klick zählt bereits als erster gefüllter Punkt → Endowed Progress: der Nutzer startet nicht bei null, sondern hat „schon was geschafft".)_

**Headline:**
> Wie lange machst du das schon — Metallbau, Schlosserei, Montage?

**Subline — Variante `aktiv`:**
> Sei ehrlich, kein Test. Wir wollen nur wissen, ob's grad passt.

**Subline — Variante `passiv`:**
> Ganz ehrlich gefragt — die Erfahrung entscheidet bei uns am meisten.

**Antwort-Kacheln (Klick = weiter):**
- **Unter 1 Jahr** — noch am Anfang.
- **1–3 Jahre** — kann die Basics sicher.
- **3–5 Jahre** — arbeite selbstständig.
- **5+ Jahre** — hab's im Griff.

**Begründung:** Haruns härtester Filter steht bewusst ganz vorne (Frage 1) — kein Zeitverlust für beide Seiten, und die Fortschrittsanzeige hält die Zielgruppe trotzdem im Fluss. Die Kachel-Beschriftungen sind auf Augenhöhe formuliert („hab's im Griff"), nicht bürokratisch.

### Verhalten bei Auswahl „Unter 1 Jahr"

Keine Tür vor der Nase — aber ehrliche Erwartung. Statt normal weiterzuleiten, erscheint ein **Zwischen-Screen** (Overlay/eigener Screen), dann geht es normal in Frage 2:

**Headline:**
> Danke für die Ehrlichkeit.

**Text:**
> Sagen wir's, wie's ist: Harun sucht gerade jemanden, der von Tag eins mitlaufen kann — er hat aktuell nicht die Kapazität, jemanden von Grund auf anzulernen. Heißt nicht automatisch Nein. Wenn du in einer verwandten Ecke schon was drauf hast, kann's trotzdem passen.

**Button 1 (weiter im Funnel):**
> Trotzdem weiter — ich zeig, was ich kann

**Button 2 (sanfter Ausstieg, kein Dark Pattern):**
> Passt gerade nicht — trotzdem danke

_(Button 2 führt auf einen kurzen, freundlichen Schluss-Screen: „Kein Ding. Wenn du in ein, zwei Jahren mehr Praxis hast, meld dich gern wieder. — Harun / DK Mont" + Link zur Hauptwebsite. Ehrlich, respektvoll, keine erzwungene Fortsetzung.)_

**Begründung:** Ehrliche Erwartungssetzung schützt beide Seiten und hält den Ton glaubwürdig (steht im Vorstellungsgespräch stand). Wer mit „unter 1 Jahr" trotzdem weitermacht, hat aktiv Commitment gezeigt — die Info bleibt für Harun trotzdem sichtbar getaggt.

---

## Screen 3 — Frage 2: Was ist dir wichtig? (Mehrfachauswahl)

**Fortschrittsanzeige:**
> ●●●○○ · Frage 2 von 3

**Headline:**
> Was muss ein Arbeitgeber für dich draufhaben?

**Subline:**
> Mehrfach möglich. Kein richtig oder falsch — Harun will nur wissen, worauf's dir ankommt.

**Antwort-Kacheln (Mehrfachauswahl, danach „Weiter"-Button):**
- **Ich will fair bezahlt werden** — leistungsgerecht und pünktlich.
- **Ich arbeite gern eigenverantwortlich** — ohne dass mir einer über die Schulter schaut.
- **Ich will ins kleine Team** — kein Rädchen im Konzern.
- **Mir sind geregelte Arbeitszeiten wichtig** — Feierabend ist Feierabend.
- **Ich will mich weiterentwickeln** — neue Techniken, mehr Verantwortung.

**Button-Label:**
> Weiter

**Mikrotext (falls nichts gewählt und „Weiter" gedrückt):**
> Wähl mindestens eins aus — dann geht's weiter.

**Begründung:** Ich-Sätze in aktiver Sprache → der Kandidat formuliert seine eigenen Kriterien und baut Commitment-Konsistenz auf (was ich hier ankreuze, will ich auch verteidigen). Für Harun ist das gleichzeitig ein Gesprächsleitfaden fürs erste Telefonat. Bewusst nur die überprüfbaren Stärken eines kleinen Betriebs als Optionen (kleines Team, Eigenverantwortung) — keine leeren Versprechen.

---

## Screen 4 — Frage 3: Verfügbarkeit

**Fortschrittsanzeige:**
> ●●●●○ · Frage 3 von 3

**Headline:**
> Wann könntest du bei uns anfangen?

**Subline:**
> Wegen Kündigungsfrist — kein Problem, wir planen danach.

**Antwort-Kacheln (Klick = weiter):**
- **Sofort** — bin verfügbar.
- **In 4 Wochen** — hab eine Kündigungsfrist.
- **In 3 Monaten** — längere Frist.
- **Später / erst mal schauen** — noch nichts entschieden.

**Begründung:** Niedrigschwellige Sachfrage kurz vor dem Ask hält den Flow; die Antwort ist für Harun operativ direkt verwertbar. Die letzte Option fängt die passiven Kandidaten auf, ohne sie rauszudrängen.

---

## Screen 5 — Kontaktdaten

**Fortschrittsanzeige:**
> ●●●●● · Fast fertig

**Headline:**
> Geschafft. Wohin darf Harun sich melden?

**Reziprozitäts-/Wert-Block (direkt über den Feldern, optisch abgesetzt):**
> Damit du weißt, worauf du dich einlässt: **[GEHALTSSPANNE — MIT HARUN KLÄREN]**, kleiner Betrieb in Wiesbaden, der Chef arbeitet selbst mit. Das ist der Rahmen — den Rest klärt ihr am Telefon.

**Vertrauens-Satz — Variante `aktiv`:**
> Kein Callcenter, keine Warteschleife: Harun ruft dich **persönlich** an, in der Regel **innerhalb von [RÜCKMELDEZEIT — MIT HARUN KLÄREN, z. B. „24–48 Stunden"]**.

**Vertrauens-Satz — Variante `passiv`:**
> Ganz unverbindlich: Harun meldet sich **persönlich** — in der Regel innerhalb von **[RÜCKMELDEZEIT — MIT HARUN KLÄREN, z. B. „24–48 Stunden"]**. Ein kurzes Gespräch, mehr erst mal nicht.

**Eingabefelder:**
- **Name** — Platzhalter im Feld: `Vor- und Nachname`
- **Telefonnummer** — Platzhalter im Feld: `z. B. 0170 1234567`

**Button-Label:**
> Absenden — Harun meldet sich

**Mikrotext unter dem Button (Datenschutz, ehrlich & knapp):**
> Deine Nummer geht direkt an Harun, an sonst niemanden. Nur für die Bewerbung. [LINK: Datenschutz]

**Begründung:** Nur zwei Felder = minimale Reibung, exakt der Punkt, an dem wechselwillige Fachkräfte sonst abspringen. Die Gehaltsspanne steht hier ein zweites Mal — als Reziprozität **direkt vor dem Ask** (die Stelle mit der stärksten Wirkung: „ihr habt mir schon was gegeben, jetzt geb ich meine Nummer"). Der Vertrauens-Satz nimmt die zwei größten Ängste bei Kontaktabgabe: Wer ruft an (Harun selbst, kein Callcenter) und wann (konkrete Zeit).

### Validierungs- und Fehlertexte (Kontakt-Screen)

| Situation | Text |
|---|---|
| Name leer | Sag uns kurz, wie du heißt. |
| Name zu kurz (< 2 Zeichen) | Das sieht noch nicht ganz vollständig aus. |
| Telefon leer | Ohne Nummer kann Harun dich leider nicht erreichen. |
| Telefon ungültiges Format | Diese Nummer sieht nicht ganz richtig aus — magst du sie nochmal prüfen? |
| Absenden erfolgreich, aber Server-Fehler | Da ist grad was schiefgelaufen — probier's bitte gleich nochmal. Deine Angaben sind noch da. |
| Doppel-Absenden (schon gesendet) | Passt schon — deine Bewerbung ist raus. Harun meldet sich. |

_(Validierung erst beim Absenden oder beim Verlassen des Feldes zeigen, nicht bei jedem Tastendruck. Telefon-Format tolerant prüfen: Leerzeichen, `+49`, `0170...` alle erlauben.)_

---

## Screen 6 — Bestätigung

**Fortschrittsanzeige:** _(keine mehr — Ziel erreicht)_

**Headline:**
> Danke, [VORNAME] — deine Bewerbung ist bei Harun.

**Erwartungssatz — Variante `aktiv`:**
> Er ruft dich persönlich an, in der Regel innerhalb von **[RÜCKMELDEZEIT]**. Beim ersten Gespräch geht's nur ums Kennenlernen — was du kannst, was du suchst. Kein Assessment-Center.

**Erwartungssatz — Variante `passiv`:**
> Er meldet sich persönlich, in der Regel innerhalb von **[RÜCKMELDEZEIT]**. Ganz locker — ein kurzes Gespräch, ob's für beide passt. Du entscheidest danach in Ruhe.

**Zusatz (beide Segmente):**
> Falls du zwischendurch Fragen hast: **[TELEFONNUMMER HARUN — MIT HARUN KLÄREN]**.

**Button-Label (Weiterleitung zur Hauptwebsite):**
> Schau dir an, was wir bauen → [LINK: Hauptwebsite]

**Mikrotext:**
> DK Mont · Geländer, Zäune, Überdachungen, Wintergärten · Wiesbaden

**Begründung:** Klare Erwartungssetzung (wer, wann, wie) schließt den Vertrauensbogen und reduziert No-Shows beim Rückruf. Die Weiterleitung auf die Hauptseite gibt den — meist noch angestellten — Kandidaten echte Substanz zum Nachschauen („was bauen die eigentlich"), statt sie im Leeren zu lassen.

---

## Zusammenfassung: eingesetzte Mechanismen & wo

| Mechanismus | Umsetzung im Funnel | Ehrlich? |
|---|---|---|
| Foot-in-the-door | Segment-Klick auf Screen 1 als winziger erster Schritt | ✓ |
| Endowed Progress | Segment-Klick füllt schon den 1. Fortschrittspunkt → Frage 1 startet bei ●●○○○ | ✓ |
| Frühe Segmentierung | 2 Kacheln steuern Ton + 3 Mikrotexte (Frage-1-Subline, Vertrauenssatz, Erwartungssatz) | ✓ |
| Reziprozität | Gehaltsspanne **zweimal**: als Hook auf Screen 1 + als Wert direkt vor dem Ask auf Screen 5 | ✓ (Platzhalter) |
| Konkretheit statt Floskeln | Wiesbaden, kleiner Betrieb, Chef steht selbst an der Maschine — nur Überprüfbares. Kein „dynamisches Team" | ✓ |
| Loss Aversion (nur wahr) | Platziert im Value-Hook auf Screen 1: „Harun sucht gerade wirklich nur ein, zwei Leute"; **keine** Fake-Verknappung, **kein** Countdown | ✓ |
| Commitment-Konsistenz | Alle Fragen als Kacheln, Ich-Sätze bei Frage 2; kein Freitext außer Name/Tel | ✓ |

## Offene Platzhalter für Harun (vor Go-live klären)
1. `[GEHALTSSPANNE]` — echte Brutto-Spanne nach Erfahrung. **Wichtigster Hebel des ganzen Funnels.**
2. `[RÜCKMELDEZEIT]` — wie schnell ruft er realistisch zurück (lieber ehrlich 48 h als geloge 2 h).
3. `[TELEFONNUMMER HARUN]` — für Bestätigungs-Screen.
4. `[LINK: Hauptwebsite]` und `[LINK: Datenschutz]` — sobald vorhanden.
