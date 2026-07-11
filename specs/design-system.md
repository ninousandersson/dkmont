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

---

## 8. REWORK — Logo-Integration (verbindlich, ersetzt widersprechende Angaben oben)

> Anlass: Harun hat ein echtes Logo geliefert (Navy-Blau + Gold). Dessen Farbwelt ersetzt den Hitze-Akzent. Diese Sektion ist **verbindlich** und schlägt bei Widerspruch alle Angaben in §1–§7. Klassennamen und Markup-Struktur bleiben weitgehend erhalten — es ist ein **Farb- und Marken-Swap**, kein Redesign. Das Werkstattzeichnungs-Rückgrat (Blueprint-Grid, Corner-Ticks, Maßlinien, Mono-Annotationen, Positionsnummern) bleibt **komplett** bestehen.

### 8.0 Neu-Interpretation des Konzepts (die Metapher wird stärker, nicht schwächer)

Aus **„Die heiße Werkstattzeichnung"** wird **„Die Blaupause mit der Messingnaht"**:

- **Navy = die Blaupause.** Cyanotypie/Blueprint ist historisch tiefblau. Navy ist damit die **Zeichnungs-Ebene** (Plane) und der Marken-Anker (Logo). Das Blueprint-Grid wird jetzt tatsächlich navy-getönt — endlich buchstäblich eine Blaupause, nicht nur eine Metapher. Das ist der Grund, warum Navy hier **nicht** in „Anwaltskanzlei/Premium-Immobilie" abrutscht: Navy ist Substrat einer technischen Zeichnung mit goldenen Annotationen, nicht Corporate-Deko.
- **Gold = die Naht (Fügung/Aktion/fertig).** Statt orange TIG-Glut jetzt eine **Messing-/Lötnaht (Hartlöten)**: Messinglot fließt goldgelb — eine real existierende, handwerklich saubere Fügefarbe. Die Naht-Metapher (fügt zusammen = Fortschritt/Auswahl/Trenner) **überlebt vollständig**, wechselt nur von Glut-Orange auf Löt-Gold und gehört jetzt zur Logo-Welt, statt mit ihr zu konkurrieren.

Merksatz der Rollenteilung: **Gold handelt, Navy trägt, Cyan fokussiert, Rot warnt.**

### 8.1 Palette-Rework

**A) Gold ersetzt Hitze 1:1 (Primär-Akzent — CTA, selected, Naht, Glow, Akzent-Labels).**
Gold hat auf dunklem Stahl exzellenten Kontrast → alle bisherigen Hitze-Einsätze werden mechanisch zu Gold. Ableitung aus dem Logo-Gold (#F0A93F…#E8A33D), plus heller/dunkler gestufte Nachbarn für Verlauf und Glut-Kern:

| ALT (Hitze) | ALT Hex | NEU (Gold) | NEU Hex | Rolle |
|---|---|---|---|---|
| `--heat-500` | `#FF6A1A` | `--gold-500` | `#E8A33D` | Primär: CTA-Fill-Basis, Naht-Basis, aktive/selected Ränder (Logo-Gold-Kern) |
| `--heat-400` | `#FF8A3D` | `--gold-400` | `#F0A93F` | Highlight, CTA-Gradient oben, Hover (Logo-Gold hell) |
| `--heat-300` | `#FFB347` | `--gold-300` | `#F6C06A` | Helles legibles Gold: Eyebrow, Pos-Nummern, Mono-Akzent-Labels, Naht-Rippe hell |
| `--heat-100` | `#FFE7C4` | `--gold-100` | `#FBE4B0` | Blank-Kern/Specular der frischen Lötnaht, Lichtbogen-Kern |
| `--heat-glow` | `rgba(255,106,26,.45)` | `--gold-glow` | `rgba(232,163,61,.42)` | Weicher Gold-Schein (box-/drop-shadow) |
| Seam-Core-Overlay | `rgba(255,231,196,.9)` | — | `rgba(251,228,176,.9)` | oberer Blank-Streifen in `.naht` / `.naht--arc` |
| Selected-Overlay | `rgba(255,106,26,.06)` | — | `rgba(232,163,61,.08)` | warmer Flächen-Overlay selektierter Kacheln |

*Umsetzungsempfehlung:* Die Property-**Namen** `--heat-*` dürfen zur Risikominimierung bestehen bleiben und einfach auf die neuen Hex-Werte zeigen (dann ändert sich **nur** der `:root`-Block, alle `var(--heat-*)`-Referenzen in CSS/HTML ziehen automatisch nach). Sauberer, aber mit Suchen-&-Ersetzen: `--heat-` → `--gold-` überall. Beide Wege ergeben dasselbe Bild.

**B) Navy = neue Träger-/Plane-Familie (Sekundär, NICHT für Text auf dunklem Stahl).**
Kontrast-Wahrheit: Navy-700 `#22397B` auf `--stahl-900` `#0F1214` ≈ 1.3:1 → **als Text/Hairline unlesbar**. Regel deshalb hart:

> **Navy-700/900 nur als FLÄCHE/Plane** (mit weißem/goldenem Inhalt darauf). **Navy als Text oder Linie ausschließlich über `--navy-300`** (`#7C93D6`, ≈ 6:1 auf Stahl-900 → ok).

| Token | Hex | Kontrast auf `--stahl-900` | Einsatz |
|---|---|---|---|
| `--navy-900` | `#16244F` | Plane (dunkler als Logo-Kern) | **Blaupausen-Plane**: Recruiting-Block (POS.02), optional Footer-Fond. Trägt weißen Text + Gold-CTA. |
| `--navy-700` | `#22397B` | Plane/Fill | Logo-Navy-Kern (Monogramm-D, „DK", Logo-Unterstrich auf hellem Grund). Flächen-Akzent. |
| `--navy-500` | `#33509E` | Border auf Navy-Plane | Ränder/Trenner **innerhalb** navy-Flächen, K-Unterschenkel. |
| `--navy-300` | `#7C93D6` | ~6:1 → Text/Linie OK | Einziges „navy-sichtbares" Token auf Dunkel: navy-getöntes Blueprint-Grid, navy-Mono-Labels, Logo-Unterstrich **auf dunklem Grund** (Ersatz für Navy-700, aus Lesbarkeit). |
| `--linie-blau` | `rgba(124,147,214,.14)` | Grid | Blueprint-Grid-Töunung (ersetzt `--linie` **nur** im `.blueprint-grid`). Macht die Blaupause buchstäblich blau. |

**C) Stahl-Nachjustierung (subtil Richtung Navy — empfohlen, nicht dramatisch).**
Die Stahltöne sind bereits blaustichig; ein *Hauch* mehr Navy in den mittleren/oberen Stufen verbindet die neutrale Struktur mit dem Logo, ohne ins Corporate-Blau zu kippen. 900/800/700 (fast schwarz) bleiben unverändert; nur Hairline-/Border-/Text-Stufen minimal wärmer Richtung Navy:

| Token | ALT | NEU (subtil) | Δ |
|---|---|---|---|
| `--stahl-600` | `#2C333A` | `#2B3446` | Border/Trenner: Spur mehr Navy |
| `--stahl-500` | `#3A424B` | `#3A4356` | Hairlines/Corner-Ticks: Spur mehr Navy |
| `--stahl-400` | `#566069` | `#59616F` | Disabled |
| `--stahl-300` | `#8A939C` | **unverändert** | Sekundärtext bleibt neutral-legibel (nicht tönen) |

*Wenn Unsicherheit: nur `--stahl-600`/`--stahl-500` nudgen, Rest lassen. Keep it a whisper.*

**D) Signal-Farben — Prüf-Entscheidungen.**
- **`--error` `#FF352B` bleibt.** Reines Rot, unverändert. Verwechslungsrisiko mit dem Akzent **sinkt sogar**, weil Gold weniger orange ist als die alte Glut.
- **`--arc` `#4FB0FF` bleibt** (Fokus-Ring). Es kollidiert **nicht** mit Navy: Arc ist ein helles Cyan (~L 70), Navy-300 ein entsättigtes Periwinkle, Navy-700 fast schwarz — und der Fokusring ist zeitlich isoliert (nur bei Tastatur-Fokus, 2px outline mit Offset). Klare Vier-Wege-Trennung bleibt: Gold=Aktion, Navy=Plane, Cyan=Fokus, Rot=Fehler. *(Optionaler Feinschliff: `#5CC5FF`, falls neben `--navy-300` noch mehr Abstand gewünscht — nicht nötig.)*

**Neuer `:root`-Zielzustand (ergänzt/ersetzt den Block in §7 und in `css/style.css`):**
```css
:root{
  /* Stahl (600/500/400 subtil navy-kalibriert) */
  --stahl-900:#0F1214; --stahl-800:#171B1F; --stahl-700:#1E2429;
  --stahl-600:#2B3446; --stahl-500:#3A4356; --stahl-400:#59616F; --stahl-300:#8A939C;
  --papier:#EDF1F4; --papier-dim:#B9C1C9;
  --linie:rgba(237,241,244,.14); --linie-stark:rgba(237,241,244,.28);
  --linie-blau:rgba(124,147,214,.14);

  /* Gold — ersetzt Hitze (Primär-Akzent) */
  --gold-500:#E8A33D; --gold-400:#F0A93F; --gold-300:#F6C06A; --gold-100:#FBE4B0;
  --gold-glow:rgba(232,163,61,.42);
  /* Alias-Fallback für minimalen Diff (optional statt Umbenennen aller Referenzen): */
  --heat-500:var(--gold-500); --heat-400:var(--gold-400);
  --heat-300:var(--gold-300); --heat-100:var(--gold-100); --heat-glow:var(--gold-glow);

  /* Navy — Plane/Identität (NICHT als Text auf Dunkel außer navy-300) */
  --navy-900:#16244F; --navy-700:#22397B; --navy-500:#33509E; --navy-300:#7C93D6;

  --error:#FF352B; --error-glow:rgba(255,53,43,.32); --arc:#4FB0FF;
  --r:3px;
  --s1:4px; --s2:8px; --s3:12px; --s4:16px; --s5:24px; --s6:32px; --s7:48px; --s8:64px; --s9:96px;
}
```
*Neue Gradienten (Löt-Gold-Bead statt Glut):*
- Naht/Rippen: `repeating-linear-gradient(100deg, var(--gold-500) 0 4px, var(--gold-300) 4px 7px, var(--gold-500) 7px 10px)`
- Naht-Blank-Kern (oberer Streifen): `linear-gradient(180deg, rgba(251,228,176,.9) 0 3px, transparent 3px)`
- CTA-Fill: `linear-gradient(180deg, var(--gold-400) 0%, var(--gold-500) 100%)`, Text weiter `--stahl-900` (dunkel auf Gold = hoher Kontrast).
- Naht-Vertikalverlauf (SVG/Wortmarken-Rest): `linear-gradient(180deg, #FBE4B0 0%, #F0A93F 42%, #E8A33D 100%)`

### 8.2 Naht-Entscheidung (verbindlich)

**Die Naht überlebt — als goldene Löt-/Messingnaht (Hartlöten).** Begründung: Messing-/Silberlot fließt goldgelb; das ist eine echte, handwerklich korrekte Fügefarbe im Metallbau — die Metapher „fügt zusammen" bleibt intakt und ist jetzt **farblich vom Logo abgeleitet**, statt eine zweite konkurrierende Signalfarbe (Orange) einzuführen. Alle drei funktionalen Rollen bleiben unverändert:
1. Funnel-Fortschritt (erledigt = gold-Rippen, aktiv = Lichtbogen mit `--gold-100`-Kern + Schimmer, kommend = kalte gestrichelte Fuge in `--stahl-500`).
2. Auswahl-Zustand (4px Gold-Naht linke Kachelkante = Heftlötung).
3. Sektions-Trenner (kalt gestrichelt = Default; sparsam heiß/gold = Hero→Inhalt und POS.02).

Der Weißglut-Kern wird zum **Blank-/Specular-Streifen** frischen Lots (`--gold-100` `#FBE4B0`) — dieselbe Optik-Logik (heller Kamm oben), nur goldfarben. `.naht--arc`-Animation bleibt (fließendes Lot schimmert ebenso). Keine Klassenumbenennung nötig.

### 8.3 Logo-Integration — SVG-Rekonstruktion (PLATZHALTER für Haruns Originalfile)

> **PLATZHALTER-HINWEIS (verbindlich):** Die folgende SVG ist eine **Rekonstruktion nach Beschreibung**, kein Original. Sie ersetzt die reine Typo-Marke aus §7. Sobald Harun das Original-Logofile (SVG bevorzugt) liefert, wird der Inhalt des `.logo`-Containers 1:1 dagegen getauscht — Container, Größen und Platzierung bleiben. Alle Koordinaten unten sind **Richtwerte**, am Originalfile final zu kalibrieren.

**Marken-Container ersetzt `.marke`.** Neue Klasse `.logo` (Wrapper), Kompakt-Variante `.logo--klein`. Die alte Typo-Wortmarke inkl. `.marke__naht` (Gold-Balken zwischen DK|MONT) entfällt — die **Naht-Identität wandert in das Monogramm** (der goldene K-Diagonalstrich IST jetzt die Naht in der Marke).

**Bausteine (Reihenfolge im Lockup: Monogramm links → Wortmarke rechts → [Footer: Unterstrich + Icon-Zeile darunter]).**

**(a) Monogramm `DK` — SVG, `viewBox="0 0 200 100"` (Cap-Height = 100, geometrische Sans, Stammbreite ≈ 18):**
Zeichen-Reihenfolge (wichtig, damit der Gold-Strich „durchschneidet"): D → K-Stamm → K-Unterschenkel → **K-Oberschenkel Gold zuletzt** (liegt oben, überlappt D leicht).
```html
<svg class="logo__mono" viewBox="0 0 200 100" role="img" aria-label="DK Mont">
  <!-- D: Navy, gefüllt mit Even-Odd-Counter -->
  <path fill="var(--navy-700)" fill-rule="evenodd"
        d="M0,0 H52 C79,0 92,22 92,50 C92,78 79,100 52,100 H0 Z
           M18,17 H52 C67,17 74,32 74,50 C74,68 67,83 52,83 H18 Z"/>
  <!-- K-Stamm: Navy -->
  <path fill="var(--navy-700)" d="M104,0 H122 V100 H104 Z"/>
  <!-- K-Unterschenkel: Navy (Stamm-Mitte -> unten rechts) -->
  <line x1="118" y1="50" x2="186" y2="100" stroke="var(--navy-700)" stroke-width="18"/>
  <!-- K-Oberschenkel: GOLD, durchgehende Diagonale oben-rechts -> Mitte,
       läuft über den Stamm hinaus leicht auf das D (Überlappung) -->
  <line x1="196" y1="2" x2="100" y2="55" stroke="var(--gold-500)" stroke-width="18"
        stroke-linecap="butt"/>
</svg>
```
Wirkung: sattes navy „DK"-Block, ein **goldener Schrägstrich durchschneidet** das Blau — das ist visuell dieselbe Aussage wie die alte Gold-Naht zwischen den Wörtern, jetzt im Zeichen selbst.
*Auf **hellem** Grund bleibt Navy-700; auf **dunklem Stahl** funktioniert das Navy-D allein zu kontrastarm — dort das Monogramm in einem **navy-getönten Plättchen** (`--stahl-800`-Kachel mit `--navy-500`-Hairline, Radius 3px) setzen ODER das D-Navy auf `--navy-500` anheben, damit die Form ablesbar bleibt. Der Gold-Strich trägt ohnehin den Kontrast.*

**(b) Wortmarke `DK MONT` — geometrische Sans, versal, weite Sperrung:**
```html
<span class="logo__wort" aria-hidden="true">
  <span class="logo__dk">DK</span><span class="logo__mont">MONT</span>
</span>
```
```css
.logo__wort{ font-family:var(--font-body); font-weight:600; text-transform:uppercase;
  letter-spacing:.18em; font-size:1.125rem; display:inline-flex; gap:.28em; line-height:1; }
.logo__dk{ color:var(--navy-300); }   /* Navy-300 statt Navy-700: Lesbarkeit auf Stahl */
.logo__mont{ color:var(--gold-500); }
```
*Hinweis: Logo-Wortmarke ist **geometrische Sans** (NICHT Saira Condensed). Zur Vermeidung eines 4. Fonts wird als Platzhalter `Archivo 600` weit gesperrt genutzt; im Originalfile sind die Buchstaben Outlines. „DK" im Logo ist Navy — auf dunklem Grund als `--navy-300` ausgeben (sonst unlesbar), „MONT" bleibt Gold.*

**(c) Unterstrich + Icon-Zeile (nur wo Platz — Footer):**
```html
<span class="logo__underline" aria-hidden="true"></span>
<span class="logo__icons" aria-hidden="true">
  <!-- 3 Produkt-Strichsymbole (Überdachung/Pergola, Fenster-/Türelement, Zaun-/Gitterfeld),
       Hairlines in var(--navy-300)/var(--papier); getrennt durch GOLD-Vertikalbalken -->
</span>
```
```css
.logo__underline{ display:block; height:1.5px; background:var(--navy-300); margin:.4em 0 .35em; }
.logo__icons{ display:inline-flex; align-items:center; gap:.6em; }
.logo__icons .sep{ width:2px; height:1em; background:var(--gold-500); } /* GOLD-Trennbalken */
.logo__icons svg{ height:1.1em; stroke:var(--navy-300); fill:none; stroke-width:1.5; }
```
Die drei Icons = dieselbe Liniensprache wie die Produkt-Platzhalter (§6); **keine Stock-Piktogramme**.

**(d) Platzierungs-Matrix:**
| Ort | Monogramm | Wortmarke | Unterstrich | Icon-Zeile | Höhe (Richtwert) |
|---|---|---|---|---|---|
| **Website-Header** (`index.html`) | ja | ja | nein | **nein** (Header schlank halten) | Monogramm ~26px, Wort ~18px |
| **Website-Footer** (`index.html`) | ja | ja | ja | **ja** (Platz vorhanden, Marken-Abbinder) | Lockup-Breite ~180px |
| **Funnel-Header** (`funnel.html`, 56px) | **ja (nur Monogramm)** | nein | nein | nein | Monogramm ~30px |

Der Funnel-Header trägt aus Platzgründen **nur das Monogramm** (kompaktes Zeichen zwischen Zurück-Button und Schritt-Zähler). Das Monogramm allein ist als Marke tragfähig, weil der Gold-Strich das wiedererkennbare Signature-Detail ist.

**Austausch-Anker (sauber gekennzeichnet):** Jeder `.logo`-Container bekommt einen Kommentar `<!-- PLATZHALTER-LOGO — bei Erhalt von Haruns Originalfile Inhalt hier ersetzen; Container/Größe bleiben -->`. Ein späteres `<img class="logo__img" src="logo.svg" alt="DK Mont">` ersetzt die inneren Bausteine ohne Layout-Shift (Container hält Höhe).

### 8.4 Änderungs-Satz — konkrete Stellen im bestehenden Build

**`css/style.css`:**
1. **`:root` (Z. 7–21):** Block durch Ziel-`:root` aus §8.1 ersetzen (Gold-Tokens + Navy-Familie + `--linie-blau`; Stahl 600/500/400 subtil nachjustiert; `--heat-*` als Alias auf Gold, oder global umbenennen).
2. **`.naht` (Z. 100–107):** Blank-Kern-rgba `255,231,196` → `251,228,176`; Rippen-`repeating-linear-gradient` nutzt via Token nun Gold automatisch; `box-shadow` via `--heat-glow`/`--gold-glow` automatisch.
3. **`.naht--arc` (Z. 112–120):** Blank-Kern-rgba `255,231,196,1` → `251,228,176,1`; Rippen/Glow via Token automatisch.
4. **`.trenner--heiss` (Z. 132–136):** Gold via Token automatisch (keine Hardcodes) — prüfen, dass keine Hex fest steht.
5. **`.marke` / `.marke__naht` / `.marke--gross` / `.marke--klein` / `.marke__sub` (Z. 138–156):** **entfernen/ersetzen** durch `.logo`-Regeln aus §8.3. Die Gold-Naht in der Wortmarke entfällt (wandert ins Monogramm).
6. **`.btn--primary` Fill (Z. 209):** `--heat-400 → --heat-500` = jetzt Gold-Verlauf (via Token automatisch). Text bleibt `--stahl-900`.
7. **`.btn--primary::after` Rippen + Hover-Glow (Z. 214–222):** via Token automatisch Gold.
8. **`.phone-chip:hover` (Z. 268):** `border-color`/`color` → Gold via Token automatisch.
9. **`.phone-chip__dot` (Z. 269):** `background`/`box-shadow` → Gold via Token (goldener Puls-Punkt).
10. **`.hero__eyebrow` (Z. 293):** `color:var(--heat-300)` → Gold-300 (automatisch).
11. **`.section-head__pos` (Z. 307):** `--heat-300` → Gold-300 (automatisch).
12. **`.value-hook` linke Border (Z. 454):** `border-left:3px solid var(--heat-500)` → Gold-500 (automatisch).
13. **`.kachel[aria-pressed/checked]` selected (Z. 500–519):** Border/Glow/Rippen/Tick-Fill → Gold automatisch; **Overlay `rgba(255,106,26,.06)` → `rgba(232,163,61,.08)`** (Z. 502) hart ersetzen; Tick-Häkchen bleibt `--stahl-900` (dunkel auf Gold, Kontrast ok).
14. **`.kachel__kuerzel` selected (Z. 484–486):** Gold via Token automatisch.
15. **`.multi-counter` (Z. 526):** `color:var(--heat-300)` → Gold-300 (automatisch).
16. **`.funnel-progress__label` (Z. 404):** `--heat-300` → Gold-300 (automatisch).
17. **`.screen__eyebrow` (Z. 448):** `--heat-300` → Gold-300 (automatisch).
18. **`.field__input:focus-visible` (Z. 547):** Border `--heat-500` → Gold-500 (automatisch); `outline:var(--arc)` bleibt.
19. **`.field--invalid` (Z. 554):** unverändert (Rot bleibt).
20. **`.form-note a` (Z. 568):** `color:var(--heat-300)` → Gold-300 (automatisch).
21. **`.verstaerkung` (Z. 337–339):** Hintergrund `--stahl-900` → **`--navy-900` Blaupausen-Plane**; darüber navy-getöntes Blueprint-Grid (`--linie-blau`) + Gold-Trenner oben. Headline `--papier`, CTA Gold. (Stärkster Markenmoment; jetzt sieht der Block aus wie ein Blaupausen-Blatt.)
22. **`.blueprint-grid` (Z. 174–179):** `--linie` → `--linie-blau` (Grid wird navy = echte Blaupause). Gilt für Hero-Grid und Foto-Platzhalter-Grids.

**`index.html`:**
23. **Header-Marke (Z. 15–18):** `.marke marke--gross` → `.logo` (Monogramm-SVG + Wortmarke, keine Icon-Zeile). Platzhalter-Kommentar einfügen.
24. **Inline-Pos-Nummern (Z. 90, 121, 150, 184):** `style="color:var(--heat-300)"` → falls Tokens umbenannt: `var(--gold-300)`; bei Alias-Weg unverändert (zieht automatisch). Sonst mechanisch ersetzen.
25. **`hero__eyebrow`-Text/Trenner (Z. 38, 44):** Farbe automatisch Gold; `trenner--heiss` = jetzt Gold-Naht.
26. **POS.02-Sektion (`verstaerkung`, ~Z. 193 ff.):** Klasse ergänzen für Navy-Plane + navy Grid + Gold-Trenner oben (s. Punkt 21).
27. **Footer-Marke (Z. 212):** `.marke marke--klein` → `.logo` **mit** Unterstrich + Icon-Zeile (voller Lockup als Abbinder).

**`funnel.html`:**
28. **Header-Marke (Z. 24):** `.marke marke--klein` → `.logo--klein` **nur Monogramm** (30px). Platzhalter-Kommentar.
29. **Progress-Segmente (Z. 30–34) / `js/funnel.js` (Z. 84–107):** **keine Änderung** — JS toggelt nur Klassen (`naht`, `naht--kalt`, `naht--arc`); die Farbe kommt komplett aus CSS-Tokens. Gold-Swap greift automatisch.
30. **Confirm-Screen-Icon (`.confirm-screen__icon`) prüfen:** falls Inline-Hex/Hitze-Farbe im SVG → auf `--gold-500`/`--gold-100` umstellen (Häkchen als „fertig geschweißte/gelötete Naht"). Falls `currentColor` → Elternfarbe auf Gold setzen.

**Nicht anfassen:** Error-Rot (`--error`), Fokus-Arc (`--arc`), Spacing-Skala, Typo-System, Layout-Raster, Corner-Ticks-Mechanik, Foto-Platzhalter-Struktur (nur Grid-Tönung navy), alle `--stahl-900/800/700`.

### 8.5 Nicht-generisch-Check (Navy+Gold-Fallen vermieden)
- **Kein** Navy-Vollflächen-Hero, **kein** Gold-Serifen-Monogramm-im-Kreis, **keine** Hochglanz-Verläufe → das wäre „Kanzlei/Immobilie".
- Navy erscheint **nur** als Blaupausen-Substrat (Grid-Tönung + POS.02-Plane) und im Logo; die dominante Fläche bleibt fast-schwarzer Stahl.
- Gold ist **knapp und semantisch** (Aktion/fertig/Naht), nie dekorative Großfläche.
- Das Werkstattzeichnungs-Vokabular (Corner-Ticks, Maßlinien, Positionsnummern, Mono-Annotationen, Produkt-Strichzeichnungen) trägt weiter — und passt zu Navy **besser** als vorher, weil eine Blaupause per Definition blau ist.
