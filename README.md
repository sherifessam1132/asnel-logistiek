# ASNEL-Logistiek - Website

Eenvoudige website voor **ASNEL-Logistiek**, een koeriers- en transportbedrijf in Utrecht.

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

## Verplicht invullen vóór livegang

Deze gegevens zijn wettelijk verplicht op een Nederlandse bedrijfswebsite en staan nu als `[...]` in `index.html`:

1. **KvK-nummer** (footer)
2. **Btw-nummer** (footer)
3. **Vestigingsadres** (contactblok en footer)
4. **Telefoonnummer / WhatsApp**: `+31 6 2226 4979` (ook gebruikt in de `tel:`- en `wa.me/`-links).
5. **E-mailadres**: controleer of `asnel.logistiek@gmail.com` werkt (ook in `REQUEST_EMAIL` in `app.js`). Het adres wordt niet als tekst getoond; bezoekers zien "Stuur een e-mail naar ASNEL-Logistiek", maar het staat wel in de `mailto:`-links.

Daarnaast aan te raden:

- Controleer of u een **Eurovergunning (NIWO)** nodig heeft. Die is verplicht bij beroepsvervoer met een voertuig met meer dan 500 kg laadvermogen.
- Vervang de **Tailwind CDN** door een lokaal gebouwd CSS-bestand. De CDN is niet bedoeld voor productie en stuurt het IP-adres van bezoekers naar een externe partij.
- Laat de privacyverklaring en voorwaarden eventueel nog controleren door een jurist.
