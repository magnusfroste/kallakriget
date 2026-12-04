# Kalla kriget

En skolapp i historia för åk 7–9: kalla kriget 1945–1991. Fem stationer och ett slutprov. Ren HTML, CSS
och JavaScript utan byggsteg och utan paket; `core.js` är Skolappars stationsmotor, innehållet ligger i
`app.js`.

## Stationerna
1. **Tidslinjen** – dra fyra händelser i rätt ordning (fem uppgifter; åren ligger närmare varandra för varje uppgift). 31 händelser i banken.
2. **Blockkartan** – en schematisk karta över Europa 1975: välj Nato, Warszawapakten eller utanför och måla åtta länder. 27 länder, var och ett med en förklaring.
3. **Orsak och följd** – bygg kedjan orsak → händelse → följd (sex kedjor av 18).
4. **Rymdkapplöpningen** – dra sex "första gången" till Sovjet eller USA (19 i banken).
5. **Källan** – nyritade affischer i samma stil som tidens propaganda, ett svenskt myndighetsomslag och tre översatta tal: tryck i bilden och tolka källan (sex uppgifter av 20).
6. **Slutprovet** – åtta blandade frågor av 27, med förklaring.

## Läroplanen (Lgr22, historia 7–9)
- **HI.7-9.3.2** – Kalla krigets konflikter samt nya maktförhållanden och utmaningar i världen efter det kalla krigets slut.
- **HI.7-9.3.4** – Tolkning av historiska källor från tidsperioden och granskning utifrån källkritiska kriterier. Värdering av källornas relevans utifrån historiska frågor.

Samma id:n finns i `curriculum.json` och i appens vy "För läraren".

## Bilder
Alla bilder är ritade i koden (SVG). Affischerna är inga kopior av verkliga affischer.

## Speldata
`window.skolappar?.event(...)`: `round_start` och `level` (stationens nummer) när en runda börjar, `hint` efter
fel svar, `round_done` med procent, `sound_off`.
