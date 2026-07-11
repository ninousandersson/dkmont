# DK MONT — Visuelles System

> Ein durchgängiges System für Firmenwebsite (One-Page) **und** mobilen Recruiting-Funnel.
> Quelle jeder Entscheidung: die Welt des Metallbaus — Stahl, Funke, Schweißnaht, technische Zeichnung.
> Reines HTML/CSS/JS, kein Build-Step. Mobile-first. Ohne Fotos voll funktionsfähig.

---

## 1. Konzept-Idee — "Die heiße Werkstattzeichnung"

Das System stellt DK Mont als eine **Fabrikations-Zeichnung dar, die unter Strom steht**. Jede Fläche ist kaltgewalzter Stahl (tiefes Blaugrau-Schwarz), jede Layout-Linie ist eine präzise Maschinisten-Hairline mit Maß-Ticks und Positionsnummern wie auf einem echten Reißbrett — und die **einzige Farbe ist Hitze**: das glühende Orange-Weiß einer frischen Schweißnaht, das ausschließlich dort erscheint, wo der Nutzer gerade handelt oder wo Arbeit „verbunden / fertig" ist. Das wiederkehrende Motiv ist **die Naht** (Schweißnaht): sie fügt buchstäblich Teile zusammen — sie ist Fortschrittsanzeige im Funnel, Auswahl-Zustand auf Kacheln und Sektions-Trenner auf der Website. Durch die Seite navigieren = eine Naht schweißen. Nichts ist Dekoration: jedes Pixel ist entweder **Stahl (Fläche)**, **Linie (Struktur)** oder **Hitze (Interaktion/Aufmerksamkeit)**.

**Warum nicht generisch:** kein Creme, kein Terracotta, kein weicher SaaS-Look. Dunkler Stahl statt heller Business-Seite. Radien sind fast Null (Blech wird geschnitten, nicht abgerundet). Farbe ist knapp und semantisch (Hitze = aktiv), nicht dekorativ. Nummerierung existiert nur, weil eine technische Zeichnung Positionsnummern hat — mit echtem Grund.

---

## 2. Farbpalette

### Stahl (Flächen & Struktur)
| Token | Hex | Einsatz |
|---|---|---|
| `--stahl-900` | `#0F1214` | Basis-Hintergrund (Seite, Funnel). Dominante Fläche. |
| `--stahl-800` | `#171B1F` | Erhöhte Flächen: Cards, Formular-Inset, Funnel-Header. |
| `--stahl-700` | `#1E2429` | Auswahl-Kacheln (Default), Sekundär-Panels. |
| `--stahl-600` | `#2C333A` | Ränder, Trennlinien (default), Kachel-Border (kalt). |
| `--stahl-500` | `#3A424B` | Gebürsteter Stahl / Hairlines, Corner-Ticks, Ghost-Border. |
| `--stahl-400` | `#566069` | Disabled-Text, sehr schwache Elemente. |
| `--stahl-300` | `#8A939C` | Gedämpfter Text, inaktive Mono-Labels. |

### Blueprint / Text
| Token | Hex / Wert | Einsatz |
|---|---|---|
| `--papier` | `#EDF1F4` | Primärer Text auf Stahl. Kühles Weiß, **kein** Creme. |
| `--papier-dim` | `#B9C1C9` | Sekundärtext, Fließtext-Absätze. |
| `--linie` | `rgba(237,241,244,.14)` | Blueprint-Grid, feinste Hairlines auf Stahl. |
| `--linie-stark` | `rgba(237,241,244,.28)` | Betonte technische Linien, Maßlinien. |

### Hitze (Akzent — Funke & Naht)
| Token | Hex | Einsatz |
|---|---|---|
| `--heat-500` | `#FF6A1A` | Primärer Akzent: CTA-Fill-Basis, Naht-Kern, aktive Ränder. |
| `--heat-400` | `#FF8A3D` | Highlight, CTA-Gradient oben, Hover-Aufhellung. |
| `--heat-300` | `#FFB347` | Amber, Naht-Verlauf, Mono-Akzent-Labels. |
| `--heat-100` | `#FFE7C4` | Weißglut-Kern der Naht (Mitte des Beads), Funken-Spitze. |
| `--heat-glow` | `rgba(255,106,26,.45)` | Weicher Schein (box-shadow / drop-shadow) um heiße Elemente. |

**Hitze-Verlauf (Naht/Button):** `linear-gradient(180deg, #FFE7C4 0%, #FF8A3D 42%, #FF6A1A 100%)`
*(oben Weißglut, unten sattes Schweißorange — wie ein echtes Bead im Querschnitt.)*

### Signal (semantisch getrennt von Hitze)
| Token | Hex / Wert | Einsatz |
|---|---|---|
| `--error` | `#FF352B` | Fehler. **Reines Rot** (kein Amber) + Warn-Tick ▲, damit nie mit Hitze verwechselt. |
| `--error-glow` | `rgba(255,53,43,.32)` | Dezenter Fehler-Schein. |
| `--arc` | `#4FB0FF` | Elektrisch-blaue Lichtbogen-Farbe. **Ausschließlich** für Tastatur-Fokus-Ringe (2px outline). Metallurgisch begründet: der TIG-Lichtbogen ist blau-weiß. Trennt Fokus sauber von Selected(Hitze) und Error(Rot). |

### Zustands-Regeln (gilt kachelweit und funnelweit)
- **Fläche:** `--stahl-900` dominiert; Cards `--stahl-800`; Kacheln `--stahl-700`. Hitze **nie** als große flache Füllung — nur Linien, Nähte, kleine Füllungen, Glow, und *ein* Primär-Button.
- **hover:** Fläche +1 Stufe heller (`700→600`-Ton als Overlay `rgba(255,255,255,.03)`); Hairline wird zu `--heat-500` bei 60 % Deckkraft.
- **selected:** 2px solide `--heat-500`-Border **+ heiße Naht** an der linken Kante (4px) **+** Häkchen-Tick in Hitze; Fläche bekommt warmen Overlay `rgba(255,106,26,.06)`.
- **error:** 2px `--error`-Border, rote Mono-Meldung mit vorangestelltem ▲, dezenter `--error-glow`. Kein Amber.
- **disabled:** Fläche `--stahl-700` @ 50 % Deckkraft, Text `--stahl-400`, keine Border-Glut, `cursor: not-allowed`.
- **focus (Tastatur):** `outline: 2px solid var(--arc); outline-offset: 2px;` — nur hier erscheint Blau.

---

## 3. Typografie

Drei-Schichten-System, alle Google Fonts, jeweils mit Fallback-Stack. Die Mono-Schicht trägt die DNA der technischen Zeichnung.

### Font-Paarung
1. **Display / Headlines — `Saira Condensed`** (Google Fonts). Gewichte **600, 700, 800**. Kondensiert, technisch, industriell (Fabrik-Beschriftung / gestanztes Stahlschild), nicht so abgenutzt wie Oswald. In Versalien gesetzt für Hero & Sektionstitel.
   `font-family: "Saira Condensed", "Oswald", "Arial Narrow", system-ui, sans-serif;`
2. **Body / UI — `Archivo`** (Google Fonts). Gewichte **400, 500, 600**. Engineered Grotesk, ruhig, auf dem Smartphone bestens lesbar — für Handwerker klar und ohne Verspieltheit.
   `font-family: "Archivo", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;`
3. **Technik / Annotation — `IBM Plex Mono`** (Google Fonts). Gewichte **400, 500**. Trägt Positionsnummern, Schritt-Zähler, Maß-Labels, Feld-Labels, Telefonnummer, Button-Mikro-Labels. Versal, gesperrt.
   `font-family: "IBM Plex Mono", "Courier New", ui-monospace, monospace;`

Einbindung (ein Request):
`https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@600;700;800&family=Archivo:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap`
*Fallback-Stacks oben sind so gewählt, dass die Seite auch ohne Google Fonts nicht bricht.*

### Typo-Skala (root = 16px; Werte in rem: **Mobile / Desktop**)
| Rolle | Font / Gewicht | Mobile | Desktop | Details |
|---|---|---|---|---|
| Display XL (Hero) | Saira Cond. 800 | `2.75rem` | `4.5rem` | `line-height:.95; letter-spacing:-.01em; text-transform:uppercase` |
| H1 (Sektionstitel) | Saira Cond. 800 | `2rem` | `3rem` | `line-height:1.0; uppercase` |
| H2 | Saira Cond. 700 | `1.5rem` | `2rem` | `line-height:1.05; uppercase` |
| H3 (Kachel/Card-Titel) | Saira Cond. 700 | `1.125rem` | `1.375rem` | uppercase |
| Body | Archivo 400 | `1rem` | `1.0625rem` | `line-height:1.55` |
| Body Small | Archivo 400 | `0.875rem` | `0.9375rem` | `line-height:1.5` |
| Mono-Label | IBM Plex Mono 500 | `0.75rem` | `0.8125rem` | `letter-spacing:.14em; uppercase` |
| Mono-Micro | IBM Plex Mono 400 | `0.6875rem` | `0.6875rem` | `letter-spacing:.12em; uppercase` |

---

## 4. SIGNATURE-ELEMENT — „Die Naht" (die Schweißnaht)

Das eine wiedererkennbare Motiv. Es ist funktional in **drei** Rollen und stammt direkt aus dem Metallbau: die Naht **fügt zusammen** — genau das, was der Nutzer beim Durchlaufen des Funnels tut (er baut seine Bewerbung „zusammen") und was DK Mont handwerklich tut.

### Geometrie & Optik
Eine Schweißnaht ist optisch ein „Stack of Dimes": eine Reihe überlappender Halbmond-Rippen. Das bauen wir maßhaltig nach.

- **Band-Höhe:** `14px` (Funnel-Progress) bzw. `4px` (Kachel-Kante) bzw. `3px` (Sektions-Trenner-Hairline, kalt).
- **Rippen-Abstand (Bead-Pitch):** `10px`.
- **Zustände:**
  - **Kalt (ungeschweißt / offen):** transparentes Band mit `2px` gestrichelter Mittellinie in `--stahl-500`. `stroke-dasharray: 6 6`. Signalisiert „diese Fuge ist noch zu schweißen".
  - **Heiß (geschweißt / erledigt):** die Rippen erscheinen, gefüllt mit dem Hitze-Verlauf, plus weicher Außen-Schein.
  - **Lichtbogen (aktiv gerade jetzt):** wie heiß, aber heller Weißglut-Kern (`--heat-100`) + Schimmer-Animation (der „Arc" wandert).

### Umsetzung A — CSS (schnell, ohne SVG), das vereinfachte Bead
```css
.naht {
  height: 14px;
  border-radius: 7px;
  background-image:
    /* Weißglut-Kern oben */
    linear-gradient(180deg, rgba(255,231,196,.9) 0 3px, transparent 3px),
    /* schräge Bead-Rippen */
    repeating-linear-gradient(100deg,
      #FF6A1A 0 4px, #FFB347 4px 7px, #FF6A1A 7px 10px);
  box-shadow: 0 0 8px 1px var(--heat-glow);
}
.naht--kalt {
  background: none;
  box-shadow: none;
  border-top: 2px dashed var(--stahl-500);
  height: 0;
}
```

### Umsetzung B — SVG (gestochen scharfe Halbmonde, für Hero/Trenner)
Reihe überlappender Bögen; über eine Maske füllt sich die Naht „von links nach rechts" (Fortschritt/Weld-Animation):
```html
<svg class="naht-svg" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <linearGradient id="heat" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0"  stop-color="#FFE7C4"/>
      <stop offset=".42" stop-color="#FF8A3D"/>
      <stop offset="1"  stop-color="#FF6A1A"/>
    </linearGradient>
  </defs>
  <!-- pro 10px eine überlappende Rippe -->
  <path d="M0,12 Q5,2 10,12 Q15,2 20,12 …" fill="url(#heat)"/>
</svg>
```
Glow über `filter: drop-shadow(0 0 6px rgba(255,106,26,.5));`.

### Funktionale Einsätze (das ist der Punkt — kein Deko-Gimmick)
1. **Funnel-Fortschritt (Primär-Rolle):** Die Naht läuft über die volle Breite unter dem Header, segmentiert in *N* Schritte.
   - Erledigte Schritte = **heiße** Rippen (geschweißt).
   - Aktueller Schritt = **Lichtbogen** (heller Kern + Schimmer-Animation).
   - Kommende Schritte = **kalte** gestrichelte Fuge.
   Darunter Mono-Zähler `SCHRITT 02 / 06`. Metapher: die Bewerbung wird Schritt für Schritt „zusammengeschweißt".
2. **Auswahl-Zustand:** eine selektierte Kachel bekommt eine `4px` heiße Naht an der **linken Kante** — wie eine Heftschweißung („Tack Weld"), die die Auswahl fixiert.
3. **Sektions-Trenner (Website):** zwei Sektionen = zwei Stahlplatten, verbunden durch eine Naht. Standard-Trenner kalt (gestrichelte Fuge). **Sparsam** ein bis zwei *heiße* Nähte (Hero → Inhalt, und der „Wir suchen Verstärkung"-Block), damit Hitze bedeutungsvoll bleibt.
4. **Button-Detail:** beim Hover des Primär-CTA zündet eine dünne heiße Naht an der Unterkante.

---

## 5. Layout-Prinzipien

### Raster & Spacing
- **Baseline-Einheit 4px.** Spacing-Skala (Tokens): `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96` → `--s1 … --s9`.
- **Website:** 12-Spalten, Gutter `24px`, Container `max-width: 1200px`, Seitenrand Mobile `20px` / Desktop `48px`.
- **Funnel:** Single-Column, `max-width: 480px`, zentriert, Seitenrand `20px`.
- **Radien bewusst minimal** (geschnittenes Blech, kein Soft-SaaS): `--r: 3px` für Kacheln/Buttons/Felder; große „Platten"/Hero-Frame `0px` **mit Corner-Registration-Ticks** statt Rundung.

### Die technische Sprache (durchgängig)
- **Drafting-Frame:** Hero und große Cards sitzen in einem Rahmen mit **L-förmigen Corner-Ticks** (12×12px, 2px Strich, `--stahl-500`, an allen vier Ecken) — wie der Rand eines Zeichnungsblatts.
- **Positionsnummern (echter Grund für Nummerierung):** Sektionen und Leistungen tragen Mono-Labels als *Positionsnummern einer Zeichnung*: `POS. 01 — LEISTUNGEN`, `POS. 02 — VERSTÄRKUNG`. Das ist Konvention der technischen Zeichnung, kein dekoratives 01/02/03.
- **Maßlinien:** Sektionstitel werden von einer dünnen Maßlinie mit Endticks begleitet (`--linie-stark`), Mono-Label daneben.
- **Blueprint-Grid:** Hero-Hintergrund trägt ein feines `--linie`-Raster (`background-size: 24px 24px`) über einem gebürsteten Stahl-Verlauf.

### Website-Sektionen (One-Page, von oben)
1. **Header (sticky, schlank):** Text-Marke „DK MONT" links, rechts Mono-Nav / Anker + Telefon-Chip. `--stahl-900` mit unterer `--linie`-Hairline.
2. **Hero:** gebürsteter Stahl + Blueprint-Grid + Corner-Ticks. Riesige Display-XL-Headline (z. B. „MASSGESCHNEIDERT AUS STAHL"), Mono-Subline, Primär-CTA. Abschluss nach unten mit einer **heißen Naht** als Trenner.
3. **POS. 01 — Leistungen:** vier „geschnittene Platten"-Cards: **Geländer · Zäune · Überdachungen · Wintergärten**. Jede Card = Foto-Platzhalter (technische Zeichnung, s. §6) + Mono-Positionslabel + H3 + Kurztext.
4. **POS. 02 — Wir suchen Verstärkung:** hochkontrastiger Recruiting-Block (dunkelste Fläche `--stahl-900` + heiße Naht oben), großer Claim, Primär-CTA → führt in den Funnel. Zielgruppe: erfahrene Metallbauer/Schlosser direkt angesprochen.
5. **Footer:** `--stahl-900`, Mono. Kontakt, Anker, **Impressum-Platzhalter** (klar als Platzhalter markiert), gebürstete Maßlinie als oberer Abschluss.

### Ein Funnel-Screen (mobil, von oben)
1. **Fixed Header (Höhe 56px):** links **Zurück** („‹ ZURÜCK", Mono, Tick-Pfeil), mittig winzige Text-Marke „DK MONT", rechts Schritt-Zähler `02/06`.
2. **Progress-Naht:** direkt unter dem Header, volle Breite (s. §4).
3. **Inhalt (scrollbar):** Frage-Headline (Saira Cond., 1.5–2rem) + Mono-Hinweis (z. B. `MEHRFACHAUSWAHL MÖGLICH`), darunter die Auswahl-Kacheln oder Formularfelder.
4. **Fixed Footer-CTA:** Primär-Button „WEITER", volle Breite, `disabled` bis Eingabe gültig.

### Auswahl-Kacheln (Look konkret)
- Voll-breit, `min-height: 68px` (großes Tap-Target), Fläche `--stahl-700`, `1.5px` **gestrichelte** `--stahl-600`-Border (kalt = „noch nicht verschweißt"), Radius `3px`, Innenabstand `16–20px`, Icon/Kürzel links, große H3-Beschriftung.
- **hover/press:** Border solide `--stahl-500`, Overlay `rgba(255,255,255,.03)`.
- **selected:** `2px` solide `--heat-500`-Border **+ 4px heiße Naht linke Kante** + Hitze-Häkchen oben rechts + warmer Overlay `rgba(255,106,26,.06)` + `box-shadow: 0 0 10px var(--heat-glow)`.
- **multi-select:** Tick wird ein gefülltes Quadrat-Häkchen; oben ein Mono-Zähler-Chip `2 GEWÄHLT`.
- **disabled:** s. Zustands-Regeln.

### Buttons
- **Primär (CTA):** volle Breite (Mobile), Höhe `56px`, Fill = Hitze-Verlauf (`--heat-400 → --heat-500`), **Text `--stahl-900`** (dunkel auf hell für max. Kontrast), Saira Cond. 700 versal, `letter-spacing:.04em`, Radius `3px`. **hover:** heller + heiße Naht an der Unterkante zündet + `box-shadow: 0 0 16px var(--heat-glow)`. **active:** `translateY(1px)`. **disabled:** Fill `--stahl-600`, Text `--stahl-400`, kein Glow.
- **Sekundär / Zurück:** Ghost — transparent, `1.5px --stahl-500`-Border, Text `--papier`, Mono. Zurück-Pfeil als Maßlinien-Tick.

### Formularfelder (Name, Telefon)
- Höhe `56px`, Fläche `--stahl-800` mit **Inset-Schatten** (`inset 0 1px 2px rgba(0,0,0,.5)` — wirkt in den Stahl eingelassen), `1.5px --stahl-600`-Border, Text `--papier`, Radius `3px`.
- **Label** darüber: Mono-Label in `--stahl-300` (z. B. `NAME`, `TELEFON`).
- **Telefon:** Nummer in IBM Plex Mono gesetzt (technisch), `inputmode="tel"`.
- **focus:** `outline: 2px solid var(--arc)` + Border → `--heat-500`. **Placeholder:** `--stahl-400`. **error:** `--error`-Border + Mono-Meldung mit ▲.

### Übergänge zwischen Screens
- Screen-Wechsel: horizontaler Slide `transform: translateX()` + `opacity`, `220ms cubic-bezier(.2,.6,.2,1)` (vorwärts nach links, zurück nach rechts).
- Beim Vorwärts-Schritt: das neue Progress-Segment „schweißt" — die kalte Fuge füllt sich per Masken-Wipe mit heißer Naht (`~400ms`), kurzer Lichtbogen-Flash am Übergang.
- `prefers-reduced-motion`: Slides/Weld-Animation auf Opacity-Fade reduzieren.

---

## 6. Foto-Platzhalter-Strategie

Keine Fotos vorhanden — deshalb sind Platzhalter **keine grauen Boxen**, sondern **technische Zeichnungen des jeweiligen Produkts**: das lässt die Seite fertig (wie ein Fabrikations-Katalog) statt kaputt wirken.

- **Aufbau je Platzhalter:** Container `--stahl-800` + feines Blueprint-Grid (`--linie`, `24px`) + Corner-Ticks + zentral eine **SVG-Strichzeichnung** des Produkts (Geländer / Zaun / Überdachung / Wintergarten) in `--papier`-Hairlines, garniert mit **Maßlinien + Endticks** und Mono-Caption unten: `ABB. 01 — GELÄNDER · MASS N.N.` (Massstab noch nicht notiert).
- **Wirkung:** liest sich als gewollte Werkstattzeichnung, passt 1:1 zur Konzept-Idee.
- **Austauschbarkeit (klar & sauber):** die SVG-Zeichnung liegt als Hintergrund/Unterschicht im Container; ein echtes Foto wird als `<img>` mit `object-fit: cover` darüber gelegt und verdeckt die Zeichnung vollständig. Ein Toggle-Klasse `.hat-foto` blendet die Caption um. Kein Layout-Shift beim Tausch, weil der Container ein festes `aspect-ratio` (z. B. `4 / 3`) hält.
- **Regel:** jeder Platzhalter zeigt genau *ein* Produkt-Liniensymbol — nie Stock-Piktogramme, nie generische Icon-Sets.

---

## 7. Logo-Behandlung — reine Text-/Typo-Marke

Es gibt kein Logo. Die Marke ist rein typografisch, in zwei festen Größen (Header groß, Funnel/Footer klein).

**Setzweise:**
```
DK|MONT
METALLBAU · WIESBADEN
```
- **„DK MONT":** Saira Condensed **800**, versal, `letter-spacing:-.01em`, Farbe `--papier`.
- **Der Trenner „|"** zwischen `DK` und `MONT` ist **kein Zeichen**, sondern ein kurzes vertikales **Naht-Segment** (Signature-Element): `3px` breit, Höhe = Cap-Height, Hitze-Verlauf, dezenter Glow. So trägt schon die Wortmarke die Naht.
- **Ergänzungszeile „METALLBAU · WIESBADEN":** IBM Plex Mono 500, versal, `letter-spacing:.16em`, Farbe `--stahl-300`, Größe Mono-Micro. Mittenpunkt `·` als Trenner.
- **Kompakt-Variante** (Funnel-Header, Footer): nur `DK|MONT` (mit Naht-Trenner), ohne Sublinie.
- **Schutzzone:** rundum mindestens Cap-Height Freiraum. Marke nie kursiv, nie in Hitze-Vollfarbe (nur der Naht-Trenner glüht).

---

### Token-Kurzreferenz (CSS Custom Properties)
```css
:root{
  --stahl-900:#0F1214; --stahl-800:#171B1F; --stahl-700:#1E2429;
  --stahl-600:#2C333A; --stahl-500:#3A424B; --stahl-400:#566069; --stahl-300:#8A939C;
  --papier:#EDF1F4; --papier-dim:#B9C1C9;
  --linie:rgba(237,241,244,.14); --linie-stark:rgba(237,241,244,.28);
  --heat-500:#FF6A1A; --heat-400:#FF8A3D; --heat-300:#FFB347; --heat-100:#FFE7C4;
  --heat-glow:rgba(255,106,26,.45);
  --error:#FF352B; --error-glow:rgba(255,53,43,.32); --arc:#4FB0FF;
  --r:3px;
  --s1:4px; --s2:8px; --s3:12px; --s4:16px; --s5:24px; --s6:32px; --s7:48px; --s8:64px; --s9:96px;
}
```
