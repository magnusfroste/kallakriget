'use strict';
// Kalla kriget – the content of the app. core.js (stations, stars, sound, result) stays as it is.
// Five stations and a final quiz. Every station: a round of tasks drawn at random, an explanation
// after a wrong answer, and a result.

// ---------- Station 1: the timeline ----------
// [year, event, a short note shown with the right order]
const EVENTS = [
  [1945, 'Andra världskriget tar slut och FN bildas'],
  [1946, 'Churchill säger att en "järnridå" har sänkt sig över Europa'],
  [1947, 'USA presenterar Marshallplanen för att bygga upp Europa'],
  [1947, 'Indien blir självständigt från Storbritannien'],
  [1948, 'Sovjet stänger vägarna till Västberlin – luftbron börjar'],
  [1949, 'Försvarsalliansen Nato bildas'],
  [1949, 'Sovjetunionen provspränger sin första atombomb'],
  [1950, 'Koreakriget börjar'],
  [1952, 'Sovjet skjuter ned ett svenskt flygplan över Östersjön'],
  [1953, 'Koreakriget slutar med vapenstillestånd'],
  [1955, 'Warszawapakten bildas'],
  [1956, 'Upproret i Ungern slås ned av sovjetiska stridsvagnar'],
  [1957, 'Sovjet skickar upp Sputnik, den första satelliten'],
  [1960, '17 länder i Afrika blir självständiga'],
  [1961, 'Berlinmuren byggs'],
  [1961, 'Jurij Gagarin blir första människan i rymden'],
  [1962, 'Kubakrisen – världen nära ett kärnvapenkrig'],
  [1963, 'Kennedy i Västberlin: "Jag är en berlinare"'],
  [1968, 'Pragvåren slås ned av Warszawapaktens trupper'],
  [1969, 'Apollo 11 landar på månen'],
  [1972, 'USA och Sovjet skriver under SALT I om att begränsa kärnvapen'],
  [1975, 'Vietnamkriget slutar när Saigon faller'],
  [1979, 'Sovjet går in med trupper i Afghanistan'],
  [1980, 'Den fria fackföreningen Solidaritet bildas i Polen'],
  [1981, 'En sovjetisk ubåt går på grund i Karlskronas skärgård'],
  [1985, 'Michail Gorbatjov blir Sovjetunionens ledare'],
  [1986, 'Kärnkraftsolyckan i Tjernobyl'],
  [1987, 'Reagan i Berlin: "Herr Gorbatjov, riv den här muren!"'],
  [1989, 'Berlinmuren öppnas'],
  [1990, 'Öst- och Västtyskland återförenas'],
  [1991, 'Sovjetunionen upplöses'],
];

// ---------- Station 2: the map of the blocs (1975) ----------
// N = Nato, W = Warszawapakten, U = utanför pakterna. Grid of 7 columns: c, r (and spans w, h).
const COUNTRIES = [
  { id: 'is', name: 'Island', short: 'Island', b: 'N', c: 0, r: 0, why: 'Med i Nato från starten 1949 – trots att landet inte har någon egen armé.' },
  { id: 'no', name: 'Norge', short: 'Norge', b: 'N', c: 3, r: 0, why: 'Med i Nato från starten 1949, efter att ett nordiskt försvarsförbund inte blev av.' },
  { id: 'se', name: 'Sverige', short: 'Sverige', b: 'U', c: 4, r: 0, why: 'Alliansfritt: inga militära allianser i fred, för att kunna vara neutralt i krig.' },
  { id: 'fi', name: 'Finland', short: 'Finland', b: 'U', c: 5, r: 0, why: 'Utanför pakterna, men bundet till Sovjet genom ett vänskapsavtal från 1948.' },
  { id: 'su', name: 'Sovjetunionen', short: 'Sovjet', b: 'W', c: 6, r: 0, h: 4, why: 'Ledde Warszawapakten, som bildades 1955.' },
  { id: 'ie', name: 'Irland', short: 'Irland', b: 'U', c: 0, r: 1, why: 'Neutralt – Irland gick aldrig med i Nato.' },
  { id: 'gb', name: 'Storbritannien', short: 'Storbr.', b: 'N', c: 1, r: 1, why: 'Med i Nato från starten 1949.' },
  { id: 'dk', name: 'Danmark', short: 'Danmark', b: 'N', c: 3, r: 1, why: 'Med i Nato från starten 1949.' },
  { id: 'nl', name: 'Nederländerna', short: 'Nederl.', b: 'N', c: 2, r: 2, why: 'Med i Nato från starten 1949.' },
  { id: 'de', name: 'Västtyskland', short: 'Västtyskl.', b: 'N', c: 3, r: 2, h: 2, why: 'Gick med i Nato 1955. Samma månad bildades Warszawapakten.' },
  { id: 'dd', name: 'Östtyskland (DDR)', short: 'Östtyskl.', b: 'W', c: 4, r: 2, why: 'Med i Warszawapakten från 1955.' },
  { id: 'pl', name: 'Polen', short: 'Polen', b: 'W', c: 5, r: 2, why: 'Med i Warszawapakten från 1955 – pakten skrevs under i Warszawa.' },
  { id: 'fr', name: 'Frankrike', short: 'Frankrike', b: 'N', c: 1, r: 3, h: 2, why: 'Med i Nato från starten 1949. Lämnade Natos militära ledning 1966, men var fortfarande medlem.' },
  { id: 'be', name: 'Belgien', short: 'Belgien', b: 'N', c: 2, r: 3, why: 'Med i Nato från starten 1949.' },
  { id: 'cs', name: 'Tjeckoslovakien', short: 'Tjeckosl.', b: 'W', c: 4, r: 3, w: 2, why: 'Med i Warszawapakten från 1955. När landet försökte reformera sig 1968 marscherade paktens trupper in.' },
  { id: 'ch', name: 'Schweiz', short: 'Schweiz', b: 'U', c: 3, r: 4, why: 'Neutralt sedan 1815.' },
  { id: 'at', name: 'Österrike', short: 'Österrike', b: 'U', c: 4, r: 4, why: 'Lovade att vara neutralt när ockupationen slutade 1955.' },
  { id: 'hu', name: 'Ungern', short: 'Ungern', b: 'W', c: 5, r: 4, why: 'Med i Warszawapakten. Försökte lämna pakten 1956 men stoppades av sovjetiska trupper.' },
  { id: 'ro', name: 'Rumänien', short: 'Rumänien', b: 'W', c: 6, r: 4, why: 'Med i Warszawapakten från 1955.' },
  { id: 'pt', name: 'Portugal', short: 'Portugal', b: 'N', c: 0, r: 5, why: 'Med i Nato från starten 1949 – fast landet var en diktatur fram till 1974.' },
  { id: 'es', name: 'Spanien', short: 'Spanien', b: 'U', c: 1, r: 5, why: 'Styrdes av diktatorn Franco. Gick med i Nato först 1982.' },
  { id: 'it', name: 'Italien', short: 'Italien', b: 'N', c: 3, r: 5, h: 2, why: 'Med i Nato från starten 1949.' },
  { id: 'yu', name: 'Jugoslavien', short: 'Jugosl.', b: 'U', c: 4, r: 5, w: 2, why: 'Kommunistiskt, men bröt med Stalin 1948 och stod utanför båda blocken.' },
  { id: 'bg', name: 'Bulgarien', short: 'Bulgarien', b: 'W', c: 6, r: 5, why: 'Med i Warszawapakten från 1955.' },
  { id: 'al', name: 'Albanien', short: 'Albanien', b: 'U', c: 4, r: 6, why: 'Kommunistiskt, men lämnade Warszawapakten 1968.' },
  { id: 'gr', name: 'Grekland', short: 'Grekland', b: 'N', c: 5, r: 6, why: 'Gick med i Nato 1952, samtidigt som Turkiet.' },
  { id: 'tr', name: 'Turkiet', short: 'Turkiet', b: 'N', c: 6, r: 6, why: 'Gick med i Nato 1952, samtidigt som Grekland.' },
];
const BLOC = { N: 'Nato', W: 'Warszawapakten', U: 'utanför pakterna' };
const MARK = { N: 'N', W: 'W', U: '–' };

// ---------- Station 3: cause and consequence ----------
// [cause, event, consequence, why]
const CHAINS = [
  ['Sovjet börjar bygga robotbaser på Kuba', 'USA blockerar Kuba – Kubakrisen i oktober 1962', 'En direkt telefonlinje mellan Washington och Moskva dras 1963', 'Krisen visade hur farligt det var att inte kunna prata direkt. "Heta linjen" skulle hindra att ett missförstånd blev ett kärnvapenkrig.'],
  ['Många östtyskar flyr till väst genom Berlin', 'DDR bygger Berlinmuren i augusti 1961', 'Familjer och vänner skiljs åt i 28 år', 'Flykten tömde DDR på folk, särskilt unga och utbildade. Muren stoppade flykten – och stod kvar till 1989.'],
  ['Sovjet skickar upp Sputnik 1957', 'USA bildar rymdstyrelsen Nasa 1958', 'Apollo 11 landar på månen 1969', 'Sputnik chockade USA. Nasa skapades för att komma ikapp, och månlandningen blev USA:s stora seger i rymdkapplöpningen.'],
  ['Västeuropa ligger i ruiner efter andra världskriget', 'USA ger stöd genom Marshallplanen från 1948', 'Västeuropas ekonomi växer och knyts närmare USA', 'USA ville stoppa fattigdom som kunde göra kommunismen populär. Pengarna byggde upp länderna och band dem till USA.'],
  ['Västmakterna inför en ny valuta i sina delar av Tyskland', 'Sovjet stänger alla vägar till Västberlin 1948', 'Luftbron: plan flyger in mat och kol i nästan ett år', 'Sovjet ville tvinga västmakterna att lämna Berlin. I stället flög de in förnödenheter tills blockaden hävdes 1949.'],
  ['Västtyskland går med i Nato 1955', 'Sovjet och sju andra länder bildar Warszawapakten', 'Europa är delat i två militära block', 'Sovjet såg ett beväpnat Västtyskland i Nato som ett hot och svarade med en egen allians. Blocken stod mot varandra i 36 år.'],
  ['Sovjets ekonomi står still och kapprustningen kostar enormt', 'Gorbatjov inför glasnost (öppenhet) och perestrojka (omdaning)', 'Människor i Östeuropa kräver frihet – regimerna faller 1989', 'Reformerna skulle rädda systemet, men öppenheten gjorde att människor vågade protestera, och Sovjet slog inte ned protesterna.'],
  ['Hundratusentals demonstrerar i DDR hösten 1989', 'Gränsen i Berlin öppnas den 9 november 1989', 'Tyskland återförenas den 3 oktober 1990', 'Trycket från gatan fick DDR-regimen att öppna gränsen. Utan muren föll DDR, och landet blev en del av Förbundsrepubliken.'],
  ['Ett kuppförsök mot Gorbatjov misslyckas i augusti 1991', 'Estland, Lettland, Litauen och andra republiker lämnar Sovjet', 'Sovjetunionen upplöses i december 1991', 'Kuppen skulle rädda Sovjet men gjorde motsatsen: republikerna lämnade unionen och till slut fanns inget kvar att leda.'],
  ['Sovjet går in med trupper i Afghanistan 1979', 'USA och många andra länder bojkottar OS i Moskva 1980', 'Sovjet och flera östländer bojkottar OS i Los Angeles 1984', 'Idrotten blev en del av kalla kriget. Bojkotten 1980 besvarades fyra år senare.'],
  ['Sovjet provspränger sin första atombomb 1949', 'Kapprustningen tar fart på allvar', 'Till slut har USA och Sovjet tiotusentals kärnvapen', 'När USA inte längre ensamt hade atombomben började båda sidor bygga fler och starkare vapen.'],
  ['Korea delas vid 38:e breddgraden efter andra världskriget', 'Nordkorea anfaller Sydkorea 1950', 'Kriget slutar 1953 med vapenstillestånd – Korea är fortfarande delat', 'Nord fick stöd av Sovjet och Kina, syd av USA och FN. Gränsen hamnade nära där den började.'],
  ['Frankrike förlorar sin koloni Vietnam 1954, och landet delas', 'USA skickar allt fler soldater för att stoppa kommunismen', 'Nordvietnam tar Saigon 1975 och landet enas', 'USA trodde att om ett land blev kommunistiskt skulle grannarna följa efter. Kriget blev långt och USA drog sig ur.'],
  ['Ungrare kräver frihet och vill lämna Warszawapakten 1956', 'Sovjetiska stridsvagnar slår ned upproret', 'Omkring 200 000 ungrare flyr västerut', 'Sovjet tillät inte att ett land lämnade blocket. Väst protesterade men ingrep inte.'],
  ['Kolonialmakterna i Europa är försvagade efter andra världskriget', 'Indien blir självständigt 1947', 'Fler kolonier följer – 17 länder i Afrika blir självständiga 1960', 'Krigen hade kostat Europa makt och pengar. Självständighetsrörelser växte, och supermakterna tävlade om de nya staternas stöd.'],
  ['Arbetare strejkar på varvet i Gdańsk 1980', 'Den fria fackföreningen Solidaritet bildas', 'Polen håller delvis fria val 1989 och får en icke-kommunistisk regeringschef', 'Solidaritet blev en folkrörelse med miljoner medlemmar. Den förbjöds 1981 men kom tillbaka och vann valet 1989.'],
  ['Förhandlingar om ett nordiskt försvarsförbund misslyckas 1949', 'Norge och Danmark går med i Nato', 'Sverige står kvar som alliansfritt land', 'Sverige ville hålla sig utanför stormakternas block, men byggde i stället upp ett starkt eget försvar.'],
  ['USA och Sovjet bygger allt fler kärnvapen', 'Båda sidor kan förstöra varandra – en terrorbalans', 'Avtal om att begränsa vapnen, till exempel SALT I 1972', 'Ingen kunde vinna ett kärnvapenkrig. Därför började supermakterna förhandla om att sätta tak för vapnen.'],
];

// ---------- Station 4: the space race ----------
// [what, W (Sovjet) or N (USA), year, note]
const SPACE = [
  ['Första satelliten i omloppsbana', 'W', 1957, 'Sputnik 1, oktober 1957.'],
  ['Första djuret i omloppsbana runt jorden', 'W', 1957, 'Hunden Lajka i Sputnik 2. Hon överlevde inte färden.'],
  ['Första sonden som når månens yta', 'W', 1959, 'Luna 2 slog ned på månen 1959.'],
  ['Första bilderna av månens baksida', 'W', 1959, 'Luna 3 fotograferade baksidan 1959.'],
  ['Första människan i rymden', 'W', 1961, 'Jurij Gagarin, 12 april 1961.'],
  ['Första kvinnan i rymden', 'W', 1963, 'Valentina Teresjkova, 1963.'],
  ['Första färden med tre personer ombord', 'W', 1964, 'Voschod 1, 1964.'],
  ['Första rymdpromenaden', 'W', 1965, 'Aleksej Leonov, mars 1965.'],
  ['Första mjuka landningen på månen', 'W', 1966, 'Luna 9, februari 1966 – USA:s Surveyor 1 kom fyra månader senare.'],
  ['Första mätningarna från ytan av en annan planet', 'W', 1970, 'Venera 7 skickade data från Venus yta 1970.'],
  ['Första fjärrstyrda fordonet på månen', 'W', 1970, 'Lunochod 1, 1970.'],
  ['Första rymdstationen', 'W', 1971, 'Saljut 1, 1971.'],
  ['Första lyckade färden förbi en annan planet', 'N', 1962, 'Mariner 2 flög förbi Venus 1962.'],
  ['Första direktsända TV-bilderna över Atlanten via satellit', 'N', 1962, 'Telstar 1, 1962.'],
  ['Första lyckade färden förbi Mars', 'N', 1965, 'Mariner 4 tog de första närbilderna av Mars 1965.'],
  ['Första människorna i bana runt månen', 'N', 1968, 'Apollo 8, december 1968.'],
  ['Första människorna på månen', 'N', 1969, 'Apollo 11: Neil Armstrong och Buzz Aldrin, 20 juli 1969.'],
  ['Första sonden förbi Jupiter', 'N', 1973, 'Pioneer 10, december 1973.'],
  ['Första rymdfärjan som kunde användas igen', 'N', 1981, 'Columbia, 1981.'],
];

// ---------- Station 5: sources ----------
// Posters are drawn here in a simple flat style – new drawings in the style of the time, not copies.
const POSTERS = {
  peace: { title: 'Affisch: "Vi försvarar freden!"', meta: 'Sovjetisk stil, 1950-talet. Nyritad i samma stil som tidens affischer.',
    svg: `<svg viewBox="0 0 320 220" role="img" aria-label="Affisch: en arbetare i röd skjorta håller upp en vit duva. Nere till höger sitter en mörk man med hög hatt på en hög bomber märkta med dollartecken. Text: Vi försvarar freden!">
      <rect width="320" height="220" fill="#f1e2c0"/><rect width="320" height="38" fill="#b8322a"/>
      <text x="160" y="26" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">Vi försvarar freden!</text>
      <g class="hot" data-hot="worker"><rect x="40" y="70" width="110" height="150" fill="transparent"/>
        <circle cx="95" cy="98" r="22" fill="#e9b98f"/><rect x="66" y="122" width="58" height="98" rx="12" fill="#c0392b"/>
        <rect x="112" y="92" width="14" height="44" rx="7" fill="#c0392b" transform="rotate(-25 119 114)"/></g>
      <g class="hot" data-hot="dove"><rect x="112" y="40" width="80" height="58" fill="transparent"/>
        <ellipse cx="150" cy="70" rx="26" ry="13" fill="#fff" stroke="#555" stroke-width="2"/><path d="M140 66 L128 46 L158 62 Z" fill="#fff" stroke="#555" stroke-width="2"/><circle cx="172" cy="66" r="2.5" fill="#333"/><path d="M176 68 l9 2 -9 3z" fill="#e0a030"/></g>
      <g class="hot" data-hot="bombs"><rect x="196" y="100" width="124" height="120" fill="transparent"/>
        <ellipse cx="230" cy="200" rx="26" ry="11" fill="#3a3a3a"/><ellipse cx="282" cy="200" rx="26" ry="11" fill="#3a3a3a"/><ellipse cx="256" cy="181" rx="26" ry="11" fill="#3a3a3a"/>
        <text x="230" y="205" text-anchor="middle" font-size="13" fill="#e9d38a">$</text><text x="282" y="205" text-anchor="middle" font-size="13" fill="#e9d38a">$</text><text x="256" y="186" text-anchor="middle" font-size="13" fill="#e9d38a">$</text>
        <rect x="240" y="130" width="34" height="44" rx="8" fill="#222"/><circle cx="257" cy="118" r="14" fill="#d9c2a5"/><rect x="244" y="92" width="26" height="20" fill="#111"/><rect x="238" y="110" width="38" height="5" fill="#111"/></g>
    </svg>` },
  hand: { title: 'Affisch: "Håll den röda faran borta!"', meta: 'Amerikansk stil, 1950-talet. Nyritad i samma stil som tidens affischer.',
    svg: `<svg viewBox="0 0 320 220" role="img" aria-label="Affisch: en karta över Europa. En stor röd hand med klor sträcker sig in från öster. Till vänster står en familj framför sitt hus. Text: Håll den röda faran borta!">
      <rect width="320" height="220" fill="#dfeaf5"/><rect y="182" width="320" height="38" fill="#24406e"/>
      <text x="160" y="207" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">Håll den röda faran borta!</text>
      <g class="hot" data-hot="map"><rect x="70" y="10" width="150" height="165" fill="transparent"/>
        <path d="M90 40 Q130 15 175 30 Q210 45 205 90 Q200 140 160 160 Q120 172 100 140 Q78 110 92 80 Z" fill="#b9cfe6" stroke="#7a95b5" stroke-width="2"/></g>
      <g class="hot" data-hot="hand"><rect x="190" y="20" width="130" height="150" fill="transparent"/>
        <path d="M320 70 L250 70 Q235 70 232 82 L232 130 L320 130 Z" fill="#c0392b"/>
        <path d="M234 84 L196 64 M234 96 L190 92 M234 110 L192 120 M236 124 L202 148" stroke="#c0392b" stroke-width="14" stroke-linecap="round"/>
        <path d="M196 64 l-8 -4 M190 92 l-9 0 M192 120 l-8 3 M202 148 l-6 6" stroke="#222" stroke-width="4" stroke-linecap="round"/></g>
      <g class="hot" data-hot="family"><rect x="0" y="80" width="80" height="100" fill="transparent"/>
        <path d="M10 130 L40 104 L70 130 Z" fill="#8a5a3b"/><rect x="16" y="130" width="48" height="36" fill="#f5f0e6" stroke="#8a5a3b" stroke-width="2"/>
        <circle cx="24" cy="150" r="5" fill="#333"/><rect x="20" y="155" width="8" height="18" fill="#333"/><circle cx="40" cy="152" r="5" fill="#333"/><rect x="36" y="157" width="8" height="16" fill="#555"/><circle cx="55" cy="158" r="4" fill="#333"/><rect x="52" y="162" width="6" height="11" fill="#555"/></g>
    </svg>` },
  space: { title: 'Affisch: "Först i rymden!"', meta: 'Sovjetisk stil, 1961. Nyritad i samma stil som tidens affischer.',
    svg: `<svg viewBox="0 0 320 220" role="img" aria-label="Affisch: mörkblå himmel med stjärnor. En kosmonaut i vit hjälm ler. En raket med en röd stjärna flyger uppåt. Text: Först i rymden!">
      <rect width="320" height="220" fill="#1d2b55"/><circle cx="40" cy="30" r="2" fill="#fff"/><circle cx="290" cy="50" r="2" fill="#fff"/><circle cx="250" cy="20" r="1.5" fill="#fff"/><circle cx="120" cy="190" r="1.5" fill="#fff"/>
      <text x="20" y="206" font-size="20" font-weight="700" fill="#f4d35e">Först i rymden!</text>
      <g class="hot" data-hot="cosmonaut"><rect x="20" y="30" width="120" height="150" fill="transparent"/>
        <circle cx="80" cy="100" r="48" fill="#eee"/><circle cx="80" cy="102" r="32" fill="#e9b98f"/><circle cx="70" cy="96" r="3" fill="#333"/><circle cx="90" cy="96" r="3" fill="#333"/><path d="M68 112 Q80 122 92 112" stroke="#333" stroke-width="3" fill="none"/></g>
      <g class="hot" data-hot="rocket"><rect x="180" y="20" width="90" height="170" fill="transparent"/>
        <path d="M225 25 Q246 60 246 120 L204 120 Q204 60 225 25 Z" fill="#f2f2f2"/><path d="M204 100 L188 140 L204 128 Z M246 100 L262 140 L246 128 Z" fill="#c0392b"/>
        <path d="M212 122 L238 122 L232 160 L218 160 Z" fill="#f08a24"/></g>
      <g class="hot" data-hot="star"><rect x="208" y="62" width="34" height="34" fill="transparent"/>
        <path d="M225 66 l4.5 9.5 10.5 1.2 -7.8 7.2 2.2 10.3 -9.4 -5.3 -9.4 5.3 2.2 -10.3 -7.8 -7.2 10.5 -1.2z" fill="#c0392b"/></g>
    </svg>` },
  wall: { title: 'Affisch: "Skyddsvallen skyddar freden"', meta: 'Östtysk stil, 1960-talet. Nyritad i samma stil som tidens affischer.',
    svg: `<svg viewBox="0 0 320 220" role="img" aria-label="Affisch: en mur går rakt genom bilden. Till vänster, på den östra sidan, står en lugn soldat i ljust solsken. Till höger, på den västra sidan, mörk rök och en stridsvagn. Text: Skyddsvallen skyddar freden.">
      <rect width="320" height="220" fill="#f3ecd6"/><rect x="180" width="140" height="220" fill="#4a4a52"/>
      <text x="90" y="28" text-anchor="middle" font-size="15" font-weight="700" fill="#24406e">Skyddsvallen</text><text x="90" y="48" text-anchor="middle" font-size="15" font-weight="700" fill="#24406e">skyddar freden</text>
      <g class="hot" data-hot="soldier"><rect x="40" y="60" width="110" height="160" fill="transparent"/>
        <circle cx="95" cy="92" r="18" fill="#e9b98f"/><path d="M75 82 Q95 62 115 82 Z" fill="#4f6b3a"/><rect x="74" y="110" width="42" height="80" rx="10" fill="#5d7a45"/><rect x="80" y="190" width="12" height="28" fill="#3d4d2e"/><rect x="98" y="190" width="12" height="28" fill="#3d4d2e"/></g>
      <g class="hot" data-hot="wall"><rect x="160" y="40" width="34" height="180" fill="transparent"/>
        <rect x="166" y="60" width="22" height="160" fill="#bdb6a6"/><path d="M166 80 h22 M166 100 h22 M166 120 h22 M166 140 h22 M166 160 h22 M166 180 h22 M166 200 h22" stroke="#8d8676" stroke-width="2"/></g>
      <g class="hot" data-hot="west"><rect x="196" y="20" width="124" height="200" fill="transparent"/>
        <circle cx="240" cy="70" r="24" fill="#2a2a2e"/><circle cx="268" cy="56" r="28" fill="#2a2a2e"/><circle cx="292" cy="78" r="22" fill="#2a2a2e"/>
        <rect x="222" y="168" width="70" height="22" rx="6" fill="#1c1c1f"/><rect x="238" y="154" width="34" height="16" rx="4" fill="#1c1c1f"/><rect x="206" y="158" width="36" height="5" fill="#1c1c1f"/></g>
    </svg>` },
  brochure: { title: 'Broschyren "Om kriget kommer"', meta: 'Svenska myndigheter, delades ut till alla hushåll i Sverige under kalla kriget. Omslaget är nyritat.',
    svg: `<svg viewBox="0 0 320 220" role="img" aria-label="Ett enkelt omslag med en blå och gul rand och titeln Om kriget kommer. Under står meningen: Varje meddelande om att motståndet skall uppges är falskt.">
      <rect width="320" height="220" fill="#fbf8ef"/><rect y="0" width="320" height="16" fill="#2e5fa8"/><rect y="16" width="320" height="8" fill="#f2c230"/>
      <text x="160" y="72" text-anchor="middle" font-size="26" font-weight="700" fill="#1d2430">Om kriget kommer</text>
      <text x="160" y="96" text-anchor="middle" font-size="13" fill="#444">Vägledning för Sveriges medborgare</text>
      <rect x="22" y="122" width="276" height="74" rx="10" fill="#eef1f4"/>
      <text x="160" y="150" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1d2430">"Varje meddelande om att motståndet</text>
      <text x="160" y="172" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1d2430">skall uppges är falskt."</text>
    </svg>` },
};
const QUOTES = {
  churchill: { title: 'Tal av Winston Churchill, 1946', meta: 'Storbritanniens förre premiärminister, i ett tal i Fulton i USA, mars 1946 (översatt).',
    text: '"Från Stettin vid Östersjön till Trieste vid Adriatiska havet har en järnridå sänkt sig över kontinenten."' },
  kennedy: { title: 'Tal av John F. Kennedy, 1963', meta: 'USA:s president, i ett tal i Västberlin i juni 1963, två år efter att muren byggts (översatt).',
    text: '"Alla fria människor, var de än bor, är medborgare i Berlin. Därför är jag, som en fri människa, stolt över orden: Ich bin ein Berliner – jag är en berlinare."' },
  reagan: { title: 'Tal av Ronald Reagan, 1987', meta: 'USA:s president, vid Brandenburger Tor i Västberlin, juni 1987 (översatt).',
    text: '"Herr Gorbatjov, öppna den här porten! Herr Gorbatjov, riv den här muren!"' },
};
// Tasks: { s: source key, q, hot: right hotspot (tap in the picture) | a: [right, wrong…], why }
const SRC_TASKS = [
  { s: 'peace', q: 'Tryck på den del av bilden som ska få USA att verka farligt.', hot: 'bombs', why: 'Mannen med hög hatt är en vanlig bild av en rik kapitalist. Han sitter på bomber med dollartecken: USA:s pengar och vapen hotar freden.' },
  { s: 'peace', q: 'Vad vill affischen att du ska tro?', a: ['Att Sovjet vill fred och att USA hotar freden', 'Att Sovjet och USA är lika fredliga', 'Att alla kärnvapen ska förbjudas', 'Att arbetare i USA har det bra'], why: 'Duvan är en fredssymbol och arbetaren i rött står för Sovjet. Fienden är mannen med pengar och bomber. Propaganda delar in världen i goda och onda.' },
  { s: 'peace', q: 'Vilken historisk fråga kan affischen bäst svara på?', a: ['Hur ville Sovjets ledning att folk skulle se USA?', 'Hur många kärnvapen hade USA på 1950-talet?', 'Vad tyckte vanliga sovjetmedborgare om USA?', 'Planerade USA ett anfall mot Sovjet?'], why: 'Affischen gjordes av staten för att påverka. Den säger mycket om vad ledningen ville att folk skulle tro – men inget säkert om USA:s vapen eller om vad folk faktiskt tyckte.' },
  { s: 'hand', q: 'Tryck på symbolen för kommunismen i bilden.', hot: 'hand', why: 'Den röda handen med klor kommer österifrån och griper efter Europa. Rött var kommunismens färg, och klorna gör den till ett rovdjur.' },
  { s: 'hand', q: 'Varför finns det en familj med på affischen?', a: ['För att du ska känna att ditt eget hem är hotat', 'För att visa hur amerikanska hus såg ut', 'För att familjen hade gjort affischen', 'För att visa att Europa var fattigt'], why: 'Propaganda vill väcka känslor. En familj framför sitt hus gör hotet personligt: det gäller inte bara länder, utan dina närmaste.' },
  { s: 'hand', q: 'Är affischen ett bra bevis för att Sovjet tänkte anfalla Västeuropa?', a: ['Nej – den är gjord för att skapa rädsla, inte för att visa fakta', 'Ja – affischer från en regering är alltid sanna', 'Ja – eftersom den är gammal', 'Nej – för att den är tecknad'], why: 'Källkritik: fråga vem som gjort källan och varför. En affisch som vill väcka rädsla är tendentiös. Den visar hur USA ville att folk skulle tänka, inte vad Sovjet planerade.' },
  { s: 'space', q: 'Tryck på det i bilden som visar vilket land affischen kommer från.', hot: 'star', why: 'Den röda stjärnan var en symbol för Sovjetunionen och kommunismen. Den fanns på flaggor, uniformer och raketer.' },
  { s: 'space', q: 'Varför användes rymdsegrar i propagandan?', a: ['För att visa att det egna systemet var bäst – också i vetenskap och teknik', 'För att sälja biljetter till rymden', 'För att rymden var viktig för jordbruket', 'För att USA bad om det'], why: 'Rymdkapplöpningen var en tävling om vilket system som var bäst. Den som kom först kunde säga till hela världen: titta vad vi klarar.' },
  { s: 'space', q: 'Vad säger affischen INTE något om?', a: ['Vad rymdprogrammet kostade och vad som gick fel', 'Att Sovjet var först med en människa i rymden', 'Att Sovjet var stolt över sin rymdfart', 'Vilka symboler Sovjet använde'], why: 'Propaganda visar segrar och tiger om misslyckanden och kostnader. För att veta mer behövs andra källor, till exempel dokument som öppnades efter 1991.' },
  { s: 'wall', q: 'Tryck på det som ska föreställa hotet från väst.', hot: 'west', why: 'Västsidan är mörk, med rök och en stridsvagn. Östsidan är ljus och lugn. Bilden vill säga att muren skyddar mot ett farligt väst.' },
  { s: 'wall', q: 'DDR kallade muren "antifascistiska skyddsvallen". Vad skulle namnet få folk att tro?', a: ['Att muren skyddade mot ett hot utifrån', 'Att muren byggdes för att stoppa östtyskar från att fly', 'Att muren bara skulle stå en kort tid', 'Att muren var Västtysklands idé'], why: 'Namnet knöt muren till kampen mot nazismen och fick väst att likna fascister. Men muren byggdes för att stoppa DDR:s egna invånare från att fly.' },
  { s: 'wall', q: 'Vilken uppgift talar emot affischens budskap?', a: ['Gränssoldaterna hade order att stoppa människor som försökte fly västerut', 'Muren var flera mil lång', 'Muren byggdes 1961', 'Många turister besökte Berlin'], why: 'Om muren bara skyddade mot väst skulle vakterna titta västerut. I stället vaktade de mot sitt eget folk – flera hundra dog när de försökte ta sig över gränsen.' },
  { s: 'brochure', q: 'Vem gav ut broschyren, och till vilka?', a: ['Svenska myndigheter, till alla hushåll i Sverige', 'Sovjet, till svenska soldater', 'Nato, till alla länder i Europa', 'En tidning, till sina prenumeranter'], why: 'Broschyren skickades ut av staten så att alla skulle veta vad de skulle göra om Sverige blev angripet.' },
  { s: 'brochure', q: 'Varför stod det att varje meddelande om att ge upp är falskt?', a: ['En fiende kunde sprida falska order – svenskarna skulle fortsätta göra motstånd', 'Sverige hade bestämt att aldrig förhandla om fred', 'Radion fungerade inte i krig', 'Alla meddelanden i krig är falska'], why: 'I andra världskriget hade länder anfallits med hjälp av falska order och förvirring. Meningen skulle göra motståndet säkert – även om en fiende låtsades vara regeringen.' },
  { s: 'brochure', q: 'Vad säger broschyren om Sveriges läge under kalla kriget?', a: ['Att Sverige var alliansfritt men räknade med att kunna bli anfallet', 'Att Sverige var med i Nato', 'Att Sverige inte hade något försvar', 'Att Sverige var med i Warszawapakten'], why: 'Sverige stod utanför blocken men förberedde hela befolkningen på krig. Alliansfrihet betydde inte att man kände sig säker.' },
  { s: 'churchill', q: 'Vad menade Churchill med "järnridån"?', a: ['Gränsen mellan det kommunistiska Östeuropa och Västeuropa', 'En riktig mur av järn genom Europa', 'Berlinmuren', 'Gränsen mellan Sverige och Finland'], why: 'Järnridån var en bild för hur Europa delades. Berlinmuren byggdes först 1961, femton år efter talet.' },
  { s: 'churchill', q: 'Churchill var britt och talade i USA. Vad är viktigt att tänka på när du använder talet som källa?', a: ['Han var en part i konflikten och ville få USA att stå emot Sovjet', 'Han kunde inte veta något om Europa', 'Talet är för gammalt för att användas', 'Han var neutral'], why: 'Tendens: Churchill ville påverka sin publik. Talet är en bra källa till hur väst började se Sovjet – men inte en neutral beskrivning.' },
  { s: 'kennedy', q: 'Varför sa USA:s president "jag är en berlinare" i Västberlin?', a: ['För att visa att USA stod på västberlinarnas sida', 'För att han var född i Berlin', 'För att han ville flytta till Berlin', 'För att han talade till Sovjets ledare'], why: 'Västberlin låg som en ö inne i DDR. Talet var ett löfte: USA överger inte staden.' },
  { s: 'reagan', q: 'Vilken fråga kan Reagans tal bäst svara på?', a: ['Hur ville USA:s president att världen skulle se muren?', 'Varför föll muren 1989?', 'Vad tyckte Gorbatjov om muren?', 'Hur många östtyskar flydde 1987?'], why: 'Ett tal visar talarens syfte och budskap. Det förklarar inte ensamt varför muren föll två år senare – det krävs fler källor.' },
  { s: 'reagan', q: 'Talet hölls 1987 och muren öppnades 1989. Vilken slutsats är för snabb?', a: ['Att muren föll för att Reagan sa så', 'Att Reagan var kritisk mot muren', 'Att talet fick uppmärksamhet', 'Att muren fanns kvar 1987'], why: 'Att något händer efter något annat betyder inte att det orsakades av det. Muren föll främst för att människor i DDR protesterade och Sovjet inte ingrep.' },
];

// ---------- The final quiz: [question, right, wrong, wrong, wrong, explanation] ----------
const BANK = [
  ['Vilka var de två supermakterna under kalla kriget?', 'USA och Sovjetunionen', 'USA och Kina', 'Storbritannien och Tyskland', 'Sovjetunionen och Frankrike', 'USA och Sovjetunionen var de två supermakterna. Båda hade kärnvapen och ledde var sitt block.'],
  ['Varför kallas det "kalla" kriget?', 'Supermakterna krigade aldrig direkt mot varandra', 'Det utkämpades mest på vintern', 'Det handlade om Arktis', 'Det var ett krig utan vapen', 'Det blev aldrig krig direkt mellan USA och Sovjet. Men det var heta krig på andra håll, till exempel i Korea, Vietnam och Afghanistan.'],
  ['Vilket år byggdes Berlinmuren?', '1961', '1949', '1956', '1968', 'Natten mot den 13 augusti 1961 stängde DDR gränsen genom Berlin.'],
  ['Vilket år öppnades Berlinmuren?', '1989', '1985', '1991', '1979', 'Den 9 november 1989 öppnades gränsen, efter stora protester i DDR.'],
  ['När upplöstes Sovjetunionen?', '1991', '1989', '1985', '1995', 'Sovjetunionen upplöstes i december 1991 och delades i 15 självständiga stater.'],
  ['Vad hände i Kubakrisen 1962?', 'Sovjet byggde robotbaser på Kuba och USA blockerade ön', 'USA invaderade Kuba och tog makten', 'Kuba anföll USA med kärnvapen', 'Kuba gick med i Nato', 'I tretton dagar i oktober 1962 var världen nära ett kärnvapenkrig. Sovjet tog bort robotarna, och USA lovade att inte invadera Kuba.'],
  ['Vad var Nato?', 'En försvarsallians mellan USA, Kanada och länder i Västeuropa', 'Sovjets allians i Östeuropa', 'En del av FN', 'Ett handelsavtal mellan Europas länder', 'Nato bildades 1949. Ett anfall på ett land räknas som ett anfall på alla.'],
  ['Vad var Warszawapakten?', 'En militär allians mellan Sovjet och kommunistiska länder i Östeuropa', 'Ett fredsavtal efter andra världskriget', 'En allians mellan Polen och Västtyskland', 'Ett avtal om att förbjuda kärnvapen', 'Warszawapakten bildades 1955 som svar på att Västtyskland gick med i Nato.'],
  ['Vad hette den första satelliten?', 'Sputnik 1', 'Apollo 11', 'Telstar', 'Vostok 1', 'Sovjet skickade upp Sputnik 1 i oktober 1957. Det blev början på rymdkapplöpningen.'],
  ['Vem var den första människan i rymden?', 'Jurij Gagarin', 'Neil Armstrong', 'Valentina Teresjkova', 'John Glenn', 'Gagarin från Sovjet flög ett varv runt jorden den 12 april 1961.'],
  ['Vem var först att gå på månen?', 'Neil Armstrong', 'Jurij Gagarin', 'Buzz Aldrin', 'Aleksej Leonov', 'Neil Armstrong från USA klev ut på månen den 20 juli 1969. Buzz Aldrin följde efter.'],
  ['Vad menas med kapprustning?', 'Att båda sidor tävlar om att ha fler och bättre vapen', 'Att länder rustar ned tillsammans', 'Att soldater tävlar i löpning', 'Att länder köper vapen av varandra', 'USA och Sovjet byggde allt fler kärnvapen och robotar för att inte hamna efter.'],
  ['Vad var Sveriges linje under kalla kriget?', 'Alliansfrihet i fred, för att kunna vara neutralt i krig', 'Medlem i Nato från 1949', 'Medlem i Warszawapakten', 'Inget försvar alls', 'Sverige stod utanför blocken men hade ett starkt eget försvar.'],
  ['Vad var Marshallplanen?', 'USA:s stöd för att bygga upp Västeuropa efter kriget', 'Sovjets plan för att ta Berlin', 'En plan för att skicka människor till månen', 'Ett avtal om att dela Korea', 'Från 1948 fick länder i Västeuropa stöd från USA. Sovjet sa nej för sig och sina grannar.'],
  ['Vad betyder avkolonisering?', 'Att kolonier blir självständiga stater', 'Att stormakter skaffar nya kolonier', 'Att människor flyttar från landet till staden', 'Att ett land delas i två', 'Efter 1945 blev de flesta kolonier i Asien och Afrika självständiga. Supermakterna tävlade om att få de nya staterna på sin sida.'],
  ['Vem ledde Sovjetunionen när Berlinmuren föll?', 'Michail Gorbatjov', 'Josef Stalin', 'Nikita Chrusjtjov', 'Boris Jeltsin', 'Gorbatjov blev ledare 1985. Han lät bli att skicka trupper när Östeuropa protesterade 1989.'],
  ['Vad betyder glasnost?', 'Öppenhet – större frihet att kritisera', 'Ombyggnad av ekonomin', 'Kapprustning', 'Fredsavtal', 'Glasnost betyder öppenhet. Perestrojka betyder omdaning och handlade om ekonomin.'],
  ['Vilket land delades vid 38:e breddgraden?', 'Korea', 'Vietnam', 'Tyskland', 'Kina', 'Korea delades 1945. Kriget 1950–1953 slutade nära samma gräns, och landet är fortfarande delat.'],
  ['Vad var luftbron 1948–1949?', 'Västmakterna flög in mat och bränsle till Västberlin', 'En bro mellan Öst- och Västberlin', 'Sovjets flygvapen över Berlin', 'Det första passagerarflyget över Atlanten', 'När Sovjet stängde vägarna till Västberlin flög USA och Storbritannien in förnödenheter i nästan ett år.'],
  ['Vad är ett ombudskrig?', 'Ett krig där supermakterna stöder var sin sida utan att själva kriga mot varandra', 'Ett krig som bara förs med ord', 'Ett krig mellan två grannländer i fred', 'Ett krig som FN bestämmer', 'Vietnam och Afghanistan är exempel: en supermakt krigade, den andra stödde motståndarna med vapen.'],
  ['Vad hände i Karlskronas skärgård 1981?', 'En sovjetisk ubåt gick på grund', 'Sverige gick med i Nato', 'Ett amerikanskt flygplan kraschade', 'Sverige provsprängde en atombomb', 'Ubåten, som kallades U 137, gick på grund djupt inne i ett skyddat område nära Karlskrona.'],
  ['Vilken stad var delad i en östlig och en västlig del?', 'Berlin', 'Wien', 'Warszawa', 'Prag', 'Berlin låg inne i DDR men var delat. Västberlin hörde till väst.'],
  ['Vad hände med Tyskland 1990?', 'Öst- och Västtyskland återförenades', 'Tyskland delades i två', 'Tyskland gick med i Warszawapakten', 'Berlinmuren byggdes', 'Den 3 oktober 1990 blev Tyskland ett land igen.'],
  ['Vad betyder terrorbalans?', 'Ingen anfaller, eftersom motståndaren kan slå tillbaka med kärnvapen', 'Att båda sidor har lika många soldater', 'Att terrorister hotar båda sidor', 'Att länder byter vapen med varandra', 'Båda supermakterna kunde förstöra varandra. Rädslan för det höll dem från att kriga direkt.'],
  ['Vilket land blev självständigt 1947, tidigt i avkoloniseringen?', 'Indien', 'Kenya', 'Algeriet', 'Ghana', 'Indien blev självständigt från Storbritannien 1947. Ghana kom 1957, Algeriet 1962 och Kenya 1963.'],
  ['Vilka länder vid Östersjön blev självständiga när Sovjet föll?', 'Estland, Lettland och Litauen', 'Finland, Sverige och Danmark', 'Polen, Tyskland och Danmark', 'Norge, Finland och Ryssland', 'De baltiska länderna hade ockuperats av Sovjet under andra världskriget och blev fria 1991.'],
  ['När gick Sverige med i Nato?', '2024', '1949', '1995', '1991', 'Efter kalla kriget förändrades maktförhållandena igen. Efter Rysslands fullskaliga invasion av Ukraina 2022 sökte Sverige medlemskap och blev medlem 2024.'],
];

// ---------- the game ----------
const G = game({ id: 'kallakriget', stations: [
  { id: 'tl', max: 5, start: startTimeline },
  { id: 'map', max: 8, start: startMap },
  { id: 'chain', max: 6, start: startChain },
  { id: 'space', max: 6, start: startSpace },
  { id: 'src', max: 6, start: startSource },
  { id: 'quiz', max: 8, start: startQuiz },
] });
const { feedback, finish, choices } = G;

// A station's round: show the play area, hide the result; at the end the reverse.
function begin(sid) { $(sid + '-play').hidden = false; const r = $(sid + '-res'); r.hidden = true; r.innerHTML = ''; }
function end(sid, got, max, text) { $(sid + '-play').hidden = true; const r = $(sid + '-res'); r.hidden = false; finish(sid, got, max, r, text); window.scrollTo(0, 0); }
const verdict = (got, max) => got === max ? 'Full pott!' : got >= max * 0.7 ? 'Snyggt.' : 'Kör en gång till – uppgifterna blandas.';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Station 1: put four events in order. The years come closer as the round goes on.
function startTimeline() {
  begin('tl');
  const N = 5; const gaps = [8, 5, 3, 2, 1]; let i = 0; let got = 0;
  const list = $('tl-list');
  const pick = (gap) => {
    for (let tries = 0; tries < 200; tries++) {
      const chosen = [];
      for (const e of shuffle(EVENTS)) { if (chosen.every((c) => Math.abs(c[0] - e[0]) >= gap)) chosen.push(e); if (chosen.length === 4) return chosen; }
    }
    return shuffle(EVENTS).slice(0, 4);
  };
  const show = () => {
    $('tl-count').textContent = `${i + 1}/${N}`; $('tl-fb').textContent = ''; $('tl-fb').className = 'feedback';
    let evs = pick(gaps[i]); const sorted = [...evs].sort((a, b) => a[0] - b[0]);
    while (evs.every((e, k) => e === sorted[k])) evs = shuffle(evs);
    list.innerHTML = '';
    evs.forEach((e) => list.append(sortItem(e)));
    $('tl-check').hidden = false; $('tl-next').hidden = true; list.classList.remove('locked');
  };
  $('tl-check').onclick = () => {
    const items = [...list.children]; const order = items.map((li) => li._ev);
    const sorted = [...order].sort((a, b) => a[0] - b[0]);
    const ok = order.every((e, k) => e[0] === sorted[k][0]);
    list.classList.add('locked');
    items.forEach((li, k) => { li.querySelector('.yr').textContent = li._ev[0]; li.classList.add(li._ev[0] === sorted[k][0] ? 'good' : 'bad'); });
    if (ok) { got++; feedback($('tl-fb'), true, '✓ Rätt ordning!'); }
    else { sk('hint'); feedback($('tl-fb'), false, `✗ Inte riktigt. Så här är ordningen:<br>${sorted.map((e) => `<b>${e[0]}</b> ${esc(e[1])}`).join('<br>')}`); }
    $('tl-check').hidden = true; $('tl-next').hidden = false; $('tl-next').textContent = i < N - 1 ? 'Nästa' : 'Se resultatet';
  };
  $('tl-next').onclick = () => { i++; if (i < N) show(); else end('tl', got, N, `rätt ordning. ${verdict(got, N)}`); };
  show();
}
// A list item that can be dragged up and down (pointer events) or moved with its arrow buttons.
function sortItem(ev) {
  const li = document.createElement('li'); li._ev = ev; li.className = 'sortitem';
  li.innerHTML = `<span class="grip" aria-hidden="true">⠿</span><span class="txt">${esc(ev[1])}</span><span class="yr"></span>
    <span class="arrows"><button type="button" class="up" aria-label="Flytta upp">▲</button><button type="button" class="down" aria-label="Flytta ned">▼</button></span>`;
  const list = () => li.parentElement;
  li.querySelector('.up').onclick = () => { if (list().classList.contains('locked')) return; const p = li.previousElementSibling; if (p) list().insertBefore(li, p); };
  li.querySelector('.down').onclick = () => { if (list().classList.contains('locked')) return; const n = li.nextElementSibling; if (n) list().insertBefore(n, li); };
  let startY = 0; let dragging = false;
  li.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || list().classList.contains('locked')) return;
    dragging = true; startY = e.clientY; li.setPointerCapture(e.pointerId); li.classList.add('drag');
  });
  li.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    let dy = e.clientY - startY;
    const gap = 8; const n = li.nextElementSibling; const p = li.previousElementSibling;
    if (n && dy > n.offsetHeight / 2 + gap) { list().insertBefore(n, li); startY += n.offsetHeight + gap; dy = e.clientY - startY; }
    else if (p && dy < -(p.offsetHeight / 2 + gap)) { list().insertBefore(li, p); startY -= p.offsetHeight + gap; dy = e.clientY - startY; }
    li.style.transform = `translateY(${dy}px)`;
  });
  const stop = () => { if (!dragging) return; dragging = false; li.style.transform = ''; li.classList.remove('drag'); };
  li.addEventListener('pointerup', stop); li.addEventListener('pointercancel', stop);
  return li;
}

// Station 2: paint eight countries with the colour of their bloc.
function startMap() {
  begin('map');
  const grid = $('map-grid'); grid.innerHTML = '';
  const by = { N: shuffle(COUNTRIES.filter((c) => c.b === 'N')), W: shuffle(COUNTRIES.filter((c) => c.b === 'W')), U: shuffle(COUNTRIES.filter((c) => c.b === 'U')) };
  const targets = shuffle([...by.N.slice(0, 2), ...by.W.slice(0, 2), ...by.U.slice(0, 2), ...shuffle([...by.N.slice(2), ...by.W.slice(2), ...by.U.slice(2)]).slice(0, 2)]);
  const isT = new Set(targets.map((c) => c.id)); const painted = {}; let brush = 'N'; let checked = false;
  document.querySelectorAll('.brush').forEach((b) => {
    b.setAttribute('aria-checked', String(b.dataset.b === brush));
    b.onclick = () => { brush = b.dataset.b; document.querySelectorAll('.brush').forEach((x) => x.setAttribute('aria-checked', String(x === b))); };
  });
  for (const c of COUNTRIES) {
    const t = document.createElement('button'); t.type = 'button'; t.className = 'tile';
    t.style.gridColumn = `${c.c + 1} / span ${c.w || 1}`; t.style.gridRow = `${c.r + 1} / span ${c.h || 1}`;
    if (isT.has(c.id)) {
      t.classList.add('target'); t.innerHTML = `<span class="nm">${c.short}</span><span class="mk">?</span>`; t.setAttribute('aria-label', `${c.name}: inte målat än`);
      t.onclick = () => {
        if (checked) return;
        painted[c.id] = brush; t.className = `tile target p-${brush}`; t.querySelector('.mk').textContent = MARK[brush];
        t.setAttribute('aria-label', `${c.name}: ${BLOC[brush]}`); G.tone(brush === 'N' ? 520 : brush === 'W' ? 440 : 380, 0.08, 0.1);
        $('map-check').disabled = Object.keys(painted).length < targets.length;
        $('map-fb').className = 'feedback'; $('map-fb').textContent = `${c.name}: ${BLOC[brush]}`;
      };
    } else {
      t.classList.add('given', `p-${c.b}`); t.innerHTML = `<span class="nm">${c.short}</span><span class="mk">${MARK[c.b]}</span>`;
      t.setAttribute('aria-label', `${c.name}: ${BLOC[c.b]}`); t.tabIndex = -1;
    }
    t.dataset.id = c.id; grid.append(t);
  }
  $('map-check').disabled = true; $('map-check').hidden = false; $('map-next').hidden = true; $('map-fb').textContent = ''; $('map-fb').className = 'feedback';
  $('map-check').onclick = () => {
    checked = true; let got = 0; const wrong = [];
    for (const c of targets) {
      const t = grid.querySelector(`[data-id="${c.id}"]`); const ok = painted[c.id] === c.b;
      if (ok) got++; else { wrong.push(c); t.className = `tile target p-${c.b} bad`; t.querySelector('.mk').textContent = MARK[c.b]; }
      t.classList.add(ok ? 'good' : 'bad'); t.insertAdjacentHTML('beforeend', `<span class="ok" aria-hidden="true">${ok ? '✓' : '✗'}</span>`);
    }
    if (!wrong.length) feedback($('map-fb'), true, `✓ Alla åtta rätt! Europa var delat: ${COUNTRIES.filter((c) => c.b === 'N').length} Nato-länder och ${COUNTRIES.filter((c) => c.b === 'W').length} i Warszawapakten på kartan.`);
    else { sk('hint'); feedback($('map-fb'), false, `${got} av ${targets.length} rätt. Så här var det:<br>${wrong.map((c) => `✗ <b>${c.name}</b> – ${BLOC[c.b]}. ${c.why}`).join('<br>')}`); }
    $('map-check').hidden = true; $('map-next').hidden = false;
    $('map-next').onclick = () => end('map', got, targets.length, `länder rätt. ${verdict(got, targets.length)}`);
  };
}

// Station 3: build the chain cause – event – consequence by tapping the cards in order.
// The cards hide the years (else the order is just a sort by year); the explanation shows them.
const MONTHS = 'januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december';
const NOYEAR = new RegExp(`,?\\s*(den \\d+ (${MONTHS}) |i (${MONTHS}) |hösten |från )?(19|20)\\d\\d\\b`, 'g');
const noYear = (s) => s.replace(NOYEAR, '');
function startChain() {
  begin('chain');
  const N = 6; const rounds = shuffle(CHAINS).slice(0, N); let i = 0; let got = 0;
  const LABELS = ['Orsak', 'Händelse', 'Följd'];
  const show = () => {
    const ch = rounds[i]; let placed = [];
    $('chain-count').textContent = `${i + 1}/${N}`; $('chain-fb').textContent = ''; $('chain-fb').className = 'feedback';
    $('chain-check').hidden = false; $('chain-check').disabled = true; $('chain-next').hidden = true;
    const cards = shuffle([0, 1, 2]);
    const draw = () => {
      $('chain-slots').innerHTML = LABELS.map((l, k) => {
        const c = placed[k];
        return `<button type="button" class="slot${c !== undefined ? ' filled' : ''}" data-k="${k}" aria-label="${l}${c !== undefined ? ': ' + esc(noYear(ch[c])) : ': tom'}"><small>${k + 1}. ${l}</small>${c !== undefined ? esc(noYear(ch[c])) : '<span class="empty">…</span>'}</button>`;
      }).join('<span class="arrow" aria-hidden="true">↓</span>');
      $('chain-pool').innerHTML = '';
      for (const c of cards) {
        if (placed.includes(c)) continue;
        const b = document.createElement('button'); b.type = 'button'; b.className = 'card'; b.textContent = noYear(ch[c]);
        b.onclick = () => { placed.push(c); G.tone(500, 0.06, 0.08); draw(); };
        $('chain-pool').append(b);
      }
      $('chain-slots').querySelectorAll('.slot.filled').forEach((s) => { s.onclick = () => { if ($('chain-check').hidden) return; placed = placed.slice(0, +s.dataset.k); draw(); }; });
      $('chain-check').disabled = placed.length < 3;
    };
    $('chain-check').onclick = () => {
      const ok = placed.every((c, k) => c === k);
      $('chain-slots').querySelectorAll('.slot').forEach((s, k) => s.classList.add(placed[k] === k ? 'good' : 'bad'));
      if (ok) { got++; feedback($('chain-fb'), true, `✓ Rätt kedja! ${esc(ch[3])}`); }
      else { sk('hint'); feedback($('chain-fb'), false, `✗ Inte riktigt. Rätt kedja: <b>${esc(ch[0])}</b> → <b>${esc(ch[1])}</b> → <b>${esc(ch[2])}</b>.<br>Så här hänger det ihop: ${esc(ch[3])}`); }
      $('chain-check').hidden = true; $('chain-next').hidden = false; $('chain-next').textContent = i < N - 1 ? 'Nästa' : 'Se resultatet';
    };
    draw();
  };
  $('chain-next').onclick = () => { i++; if (i < N) show(); else end('chain', got, N, `kedjor rätt. ${verdict(got, N)}`); };
  show();
}

// Station 4: sort six "firsts" of the space race – drag to a side, or tap the card and then a side.
function startSpace() {
  begin('space');
  const W = shuffle(SPACE.filter((s) => s[1] === 'W')); const Nn = shuffle(SPACE.filter((s) => s[1] === 'N'));
  const nN = 2 + Math.floor(Math.random() * 2); const set = shuffle([...Nn.slice(0, nN), ...W.slice(0, 6 - nN)]);
  const pool = $('space-pool'); const zones = { W: $('space-W'), N: $('space-N') };
  pool.innerHTML = ''; for (const z of Object.values(zones)) z.querySelectorAll('.card').forEach((c) => c.remove());
  $('space-count').textContent = `${set.length} kort`; $('space-fb').textContent = ''; $('space-fb').className = 'feedback';
  $('space-check').hidden = false; $('space-check').disabled = true; $('space-next').hidden = true;
  let selected = null; let checked = false;
  const update = () => { $('space-check').disabled = pool.children.length > 0; pool.hidden = pool.children.length === 0; };
  const select = (c) => { if (selected) selected.classList.remove('sel'); selected = selected === c ? null : c; if (selected) selected.classList.add('sel'); };
  const place = (card, z) => { card.classList.remove('sel'); selected = null; zones[z].append(card); G.tone(z === 'W' ? 440 : 560, 0.07, 0.08); update(); };
  set.forEach((s) => {
    const c = document.createElement('button'); c.type = 'button'; c.className = 'card dragcard'; c._s = s; c.textContent = s[0];
    let sx = 0; let sy = 0; let moved = false; let down = false;
    c.addEventListener('pointerdown', (e) => { if (checked) return; down = true; moved = false; c._dragged = false; sx = e.clientX; sy = e.clientY; c.setPointerCapture(e.pointerId); });
    c.addEventListener('pointermove', (e) => {
      if (!down) return; const dx = e.clientX - sx; const dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) > 8) { moved = true; c.classList.add('drag'); }
      if (moved) c.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    c.addEventListener('pointerup', (e) => {
      if (!down) return; down = false;
      if (!moved) return;   // a tap: handled by click
      c.style.transform = ''; c.classList.remove('drag'); c._dragged = true;
      const under = document.elementsFromPoint(e.clientX, e.clientY).find((el) => el.classList?.contains('zone'));
      if (under) place(c, under.id.slice(-1));
    });
    c.addEventListener('pointercancel', () => { down = false; c.style.transform = ''; c.classList.remove('drag'); });
    c.addEventListener('click', () => { if (c._dragged) { c._dragged = false; return; } if (checked) return;
      if (c.parentElement !== pool) { pool.append(c); update(); } select(c); });
    pool.append(c);
  });
  document.querySelectorAll('.zonehead').forEach((h) => { h.onclick = () => { if (selected && !checked) place(selected, h.dataset.z); }; });
  $('space-check').onclick = () => {
    checked = true; let got = 0; const lines = [];
    for (const z of ['W', 'N']) for (const c of zones[z].querySelectorAll('.card')) {
      const ok = c._s[1] === z; if (ok) got++;
      c.classList.add(ok ? 'good' : 'bad'); c.innerHTML = `${ok ? '✓' : '✗'} ${esc(c._s[0])} <small>${c._s[2]} · ${c._s[1] === 'W' ? 'Sovjet' : 'USA'}</small>`;
      if (!ok) lines.push(`✗ <b>${esc(c._s[0])}</b>: ${c._s[1] === 'W' ? 'Sovjet' : 'USA'} – ${esc(c._s[3])}`);
    }
    if (!lines.length) feedback($('space-fb'), true, '✓ Alla rätt! Sovjet tog många av de första stegen, USA vann loppet till månen.');
    else { sk('hint'); feedback($('space-fb'), false, `${got} av ${set.length} rätt. Så här var det:<br>${lines.join('<br>')}`); }
    $('space-check').hidden = true; $('space-next').hidden = false;
    $('space-next').onclick = () => end('space', got, set.length, `rätt. ${verdict(got, set.length)}`);
  };
  update();
}

// Station 5: sources – tap in the picture, or choose the best interpretation.
function startSource() {
  begin('src');
  const N = 6;
  // at most two tasks per source, so a round shows several sources
  const per = {}; const tasks = [];
  for (const t of shuffle(SRC_TASKS)) { if ((per[t.s] || 0) < 2 && tasks.length < N) { per[t.s] = (per[t.s] || 0) + 1; tasks.push(t); } }
  tasks.sort((a, b) => (a.s < b.s ? -1 : a.s > b.s ? 1 : 0));
  const order = shuffle([...new Set(tasks.map((t) => t.s))]); tasks.sort((a, b) => order.indexOf(a.s) - order.indexOf(b.s));
  let i = 0; let got = 0;
  const show = () => {
    const t = tasks[i]; const src = POSTERS[t.s] || QUOTES[t.s];
    $('src-count').textContent = `${i + 1}/${N}`; $('src-fb').textContent = ''; $('src-fb').className = 'feedback'; $('src-next').hidden = true;
    $('src-box').innerHTML = `<p class="srctitle">${esc(src.title)}</p>${src.svg ? `<div class="poster">${src.svg}</div>` : `<blockquote>${esc(src.text)}</blockquote>`}<p class="meta">${esc(src.meta)}</p>`;
    $('src-q').textContent = t.q; $('src-choices').innerHTML = '';
    const next = () => { $('src-next').hidden = false; $('src-next').textContent = i < N - 1 ? 'Nästa' : 'Se resultatet'; };
    if (t.hot) {
      $('src-box').classList.add('tapme'); let missed = false; let done = false;
      $('src-box').querySelectorAll('.hot').forEach((g) => {
        g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
        g.setAttribute('aria-label', { worker: 'Arbetaren', dove: 'Duvan', bombs: 'Mannen på bomberna', map: 'Kartan', hand: 'Den röda handen', family: 'Familjen', cosmonaut: 'Kosmonauten', rocket: 'Raketen', star: 'Den röda stjärnan', soldier: 'Soldaten', wall: 'Muren', west: 'Västsidan' }[g.dataset.hot]);
        const hit = () => {
          if (done) return;
          if (g.dataset.hot === t.hot) { done = true; g.classList.add('good'); if (!missed) got++; feedback($('src-fb'), true, `✓ Rätt! ${esc(t.why)}`); next(); }
          else { missed = true; g.classList.add('bad'); sk('hint'); feedback($('src-fb'), false, `✗ Inte den. ${hintFor(t)} Tryck på en annan del.`); }
        };
        g.addEventListener('click', hit); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(); } });
      });
    } else {
      $('src-box').classList.remove('tapme');
      choices($('src-choices'), t.a, (first) => { if (first) got++; feedback($('src-fb'), true, `✓ Rätt! ${esc(t.why)}`); next(); },
        () => { feedback($('src-fb'), false, `✗ Inte riktigt. Så här kan du tänka: ${esc(t.why)}`); });
    }
  };
  $('src-next').onclick = () => { i++; if (i < N) show(); else { $('src-box').innerHTML = ''; end('src', got, N, `rätt på första försöket. ${verdict(got, N)}`); } };
  show();
}
function hintFor(t) {
  return { bombs: 'Leta efter det som ser hotfullt ut och har med pengar att göra.', hand: 'Vilken färg hade kommunismen?', star: 'Vilken symbol fanns på Sovjets flagga?', west: 'Vilken sida är mörk?' }[t.hot] || '';
}

// The final quiz: eight mixed questions; a wrong answer shows the explanation, then try again.
function startQuiz() {
  const N = 8; const qs = shuffle(BANK).slice(0, N); let i = 0; let got = 0;
  const show = () => {
    const [q, ...rest] = qs[i]; const answers = rest.slice(0, 4); const why = rest[4];
    $('q-count').textContent = `${i + 1}/${N}`; $('q-text').textContent = q; $('q-fb').textContent = ''; $('q-fb').className = 'feedback'; $('q-next').hidden = true;
    choices($('q-choices'), answers, (first) => {
      if (first) got++; feedback($('q-fb'), true, `✓ Rätt! ${esc(why)}`);
      $('q-next').hidden = false; $('q-next').textContent = i < N - 1 ? 'Nästa fråga' : 'Se resultatet';
    }, () => feedback($('q-fb'), false, `✗ Inte riktigt. ${esc(why)} Välj rätt svar för att gå vidare.`));
  };
  $('q-next').onclick = () => {
    if (i < N - 1) { i++; show(); return; }
    $('q-count').textContent = ''; $('q-text').textContent = ''; $('q-choices').innerHTML = ''; $('q-next').hidden = true; $('q-fb').textContent = '';
    finish('quiz', got, N, $('q-choices'), `rätt på första försöket. ${verdict(got, N)}`);
  };
  show();
}
