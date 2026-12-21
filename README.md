# ASNEL-Logistiek - Website

Eenvoudige website voor **ASNEL-Logistiek**, een koeriers- en transportbedrijf voor bedrijven en particulieren in heel Nederland (België op aanvraag).

## Inhoud van de pagina

- Diensten: spoedkoerier, transport & distributie, deur-tot-deur, maatwerk
- Werkwijze in 3 stappen (aanvraag → offerte met vaste prijs → rit)
- Over ons, missie en visie
- Vacatures
- Offerteformulier (opent het e-mailprogramma van de bezoeker met de ingevulde aanvraag)
- Veelgestelde vragen
- Privacyverklaring (AVG)
- Drie talen: Nederlands, Engels en Arabisch (met RTL)

Er staan bewust **geen prijzen, rekenmodules of cijfers/claims** op de site. Prijzen worden altijd via een offerte gegeven.

## Bestanden

```
index.html                  Hoofdpagina
assets/css/style.css        Extra opmaak en animaties
assets/js/translations.js   Teksten in NL / EN / AR
assets/js/app.js            Taalwissel, formulier, FAQ, menu, animaties
assets/images/              Logo en foto's
```

Elke tekst met `data-i18n="..."` in `index.html` moet in alle drie de talen in `translations.js` staan.

## Openen

Open `index.html` in de browser, of start een lokale server:

```
python3 -m http.server 8080
```

## Nog te bevestigen door de eigenaar

De KvK- en btw-placeholders zijn van de site gehaald. Zodra de gegevens bekend zijn, horen ze weer in de footer (Bedrijfsgegevens):

1. **KvK-nummer**: verplicht op de website zodra het bedrijf is ingeschreven (Handelsregisterwet).
2. **Btw-nummer**: verplicht te vermelden voor ondernemers met een btw-id.
3. **Vestigingsadres**: verwacht in de bedrijfsgegevens en als contactgegevens van de verwerkingsverantwoordelijke in de privacyverklaring (AVG art. 13).
4. **Bewaartermijnen**: de privacyverklaring noemt alleen de fiscale bewaarplicht van 7 jaar voor facturen. Bevestig hoe lang e-mails, WhatsApp-berichten en sollicitaties worden bewaard.
5. **Telefoonnummer / WhatsApp**: `+31 6 2226 4979` (in de `tel:`- en `wa.me/`-links).
6. **E-mailadres**: `asnel.logistiek@gmail.com` (een gewoon Gmail-account, geen Google Workspace; ook `REQUEST_EMAIL` in `app.js`).

Het offerteformulier stuurt niets naar een server: het opent het e-mailprogramma van de bezoeker. De site staat op GitHub Pages (HTTPS afgedwongen).

Daarnaast aan te raden:

- Controleer of u een **Eurovergunning (NIWO)** nodig heeft. Die is verplicht bij beroepsvervoer met een voertuig met meer dan 500 kg laadvermogen.
- Vervang de **Tailwind CDN** door een lokaal gebouwd CSS-bestand. De CDN is niet bedoeld voor productie en stuurt het IP-adres van bezoekers naar een externe partij.
- Laat de privacyverklaring en voorwaarden eventueel nog controleren door een jurist.
