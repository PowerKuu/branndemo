# Brannrådgivning AS – nettside

Statisk nettside for Brannrådgivning AS. Håndskrevet HTML, ett felles stilark og
et lite menyskript – ingen rammeverk, ingen byggesteg, ingen eksterne avhengigheter.
Alt (font, logo, ikoner) ligger lokalt under `assets/`, så mappen kan legges rett
på en hvilken som helst statisk vert.

## Innhold

| Fil | Beskrivelse |
| --- | --- |
| `index.html` | Forside |
| `tjenester.html` | Tjenester (seks seksjoner med ankere, f.eks. `#brannkonsept`) |
| `om-oss.html` | Om oss |
| `kontakt.html` | Kontaktinformasjon og skjema |
| `404.html` | Feilside (bruker rot-absolutte stier, forutsetter hosting på domenerot) |
| `robots.txt`, `sitemap.xml` | For søkemotorer, peker mot `www.brannradgivning.no` |
| `favicon.ico` | Generert fra `691c238c37c0abef043e7536.webp` (flammemerket, 16/32/48 px, gjennomsiktige hjørner) |
| `assets/css/style.css` | Felles stilark |
| `assets/js/nav.js` | Mobilmeny (siden fungerer også uten JavaScript) |
| `assets/fonts/inter-var-latin.woff2` | Selvhostet Inter (variabel font, 47 KB) |
| `assets/img/` | Logo, hvit logovariant til footer, og-image og optimaliserte fotografier |
| `logo.png`, `691c...webp`, `test-images/` (rot) | Kildefiler i original oppløsning – brukes ikke av sidene og kan slettes før publisering |

Fotografiene er nedskalert og komprimert (57–175 KB per bilde); samlet sidevekt
ligger på ca. 250–420 KB per side inkludert font, logo og bilder.

## Forhåndsvisning lokalt

```sh
cd <denne mappen>
python3 -m http.server 8000
```

Åpne deretter <http://localhost:8000>.

## Publisering

**Netlify / GitHub Pages / Cloudflare Pages:** last opp eller pek tjenesten mot
mappen som den er. Det finnes ikke noe byggesteg – "publish directory" er roten.

**Apache / nginx:** kopier innholdet til dokumentroten. Sett gjerne opp `404.html`
som feilside (`ErrorDocument 404 /404.html` i Apache, `error_page 404 /404.html;`
i nginx).

Domenet i `sitemap.xml`, `robots.txt` og `<link rel="canonical">`-taggene er satt
til `https://www.brannradgivning.no/` – oppdater disse hvis siden skal ligge et
annet sted.

## Kontaktskjema

Skjemaet i `kontakt.html` sender i dag via `mailto:` (åpner besøkendes
e-postprogram). For innsending uten e-postklient, bytt `action` på `<form>`-taggen –
en kommentar rett over skjemaet i `kontakt.html` viser nøyaktig hva som skal endres:

- **Netlify Forms:** legg til `data-netlify="true"` og et skjult
  `form-name`-felt; Netlify plukker opp skjemaet automatisk ved deploy.
- **Formspree:** sett `action="https://formspree.io/f/DIN-SKJEMA-ID"`.

`name`-attributtene (`navn`, `epost`, `telefon`, `melding`) er allerede på plass
og fungerer med begge tjenestene.
