# ASNEL Logistiek - Officiële Website & Koeriersportaal

Website voor **ASNEL Logistiek**, een snelgroeiend koeriers- en transportbedrijf gevestigd in Utrecht, opererend in heel Nederland en de Benelux.

> **Motto:** *"Moving Your Business Forward. Reliable. Flexible. On Time."*

---

## 🌟 Belangrijkste Functionaliteiten

1. **Officiële Soft Launch**:
   - De website is ingericht voor de officiële **Soft Launch** fase van ASNEL Logistiek.
   - Duidelijke focus op **100% klanttevredenheid**, persoonlijke service en opbouw van een hechte kring van tevreden eerste zakelijke partners en particuliere klanten in regio Utrecht en heel Nederland.

2. **Nieuwe Delivery Banner Showcase (Echte Bezorgfoto)**:
   - Authentieke showcase banner met de nieuwe bezorgafbeelding (`delivery-banner.jpg`): ASNEL koerier en bestelbus bij een klant aan de voordeur in Utrecht.
   - De oude generieke ribbon sectie is vervangen door een overtuigend, modern bannerontwerp met directe boekings- en offerteknoppen.

3. **Meertalig Systeem (Nederlands, Engels & Arabisch / ثلاث لغات مع دعم RTL)**:
   - Direct schakelen tussen **Nederlands (NL)**, **Engels (EN)** en **Arabisch (AR)**.
   - Volledige ondersteuning voor **RTL (Right-To-Left)** bij het selecteren van Arabisch, inclusief geoptimaliseerde Arabische typografie (Google Cairo font), aangepaste uitlijning van formulieren, statussen en knoppen.
   - Alle 221 i18n teksten, knoppen, formulieren en calculaties zijn naadloos vertaald.

4. **Interactieve Tarieven Calculator (Live Prijsindicatie)**:
   - Automatische afstandsberekening voor Nederlandse steden en 4-cijferige postcodes (o.a. Utrecht, Amsterdam, Rotterdam, Den Haag, Eindhoven, Schiphol).
   - Ondersteuning voor 4 serviceniveaus:
     - **Spoedkoerier** (Directe non-stop A naar B levering binnen 45 min opgehaald)
     - **Same-Day Delivery** (Dezelfde dag bezorgd voor 18:00)
     - **Next-Day Distributie** (Volgende werkdag geleverd)
     - **Pallet & Zwaar Transport** (Groot transport met laadklep)
   - Transparante weergave van basistarief, kilometervergoeding, brandstoftoeslag en BTW.
   - **Direct Reserveren Knop**: Neemt berekende locaties en tarieven automatisch over in het reserveringsformulier.

5. **Werken bij ASNEL Logistiek (Vacatures & Carrière met Voorkeur Utrecht)**:
   - Nieuwe wervingssectie voor chauffeurs en koeriers.
   - Duidelijke vermelding van de **sterke voorkeur voor collega's die in (of rondom) Utrecht wonen** (minimale reistijd, snelle inzetbaarheid bij spoed, en grondige stratenkennis).
   - Belichting van de fijne werksfeer, modern wagenpark, goede arbeidsvoorwaarden en flexibele uren.
   - Direct solliciteren in 1 minuut via WhatsApp of e-mail.

6. **Onze Diensten & Missie/Visie**:
   - Focus op de 4 pijlers: *Spoedleveringen*, *Transport & Distributie*, *Deur-tot-Deur Service*, en *Logistieke Oplossingen op Maat*.
   - Missie & visie geconcentreerd op maximale klanttevredenheid en betrouwbaarheid.

7. **Directe Contact- & Boekingsintegraties**:
   - 24/7 Spoedtelefoon: `+31 6 1234 5678`
   - WhatsApp Direct Dispatcher & Sollicitatie knoppen
   - E-mail contact: `info@asnel-logistiek.nl`
   - Offerte- en reserveringsformulier met validatie en bevestigingsmodal.

---

## 📁 Bestandsstructuur

```
asnel-logistiek/
├── index.html                   # Hoofdpagina van de website
├── README.md                    # Handleiding en documentatie
└── assets/
    ├── css/
    │   └── style.css            # Aangepaste styling, animaties en huiskleuren
    ├── js/
    │   ├── translations.js      # Tweetalige woordenboeken (NL & EN)
    │   ├── calculator.js        # Tarieven- en afstandslogica
    │   ├── tracking.js          # Track & Trace zendingen en statusdata
    │   └── app.js               # Hoofdcontroller, interacties en formulierafhandeling
    └── images/
        ├── logo.jpg             # Origineel ASNEL Logistiek logo
        └── hero-fleet.jpg       # Wagenpark en distributiecentrum afbeelding
```

---

## 🚀 Hoe De Website Te Openen en Testen

### Optie 1: Direct in de Browser
Dubbelklik op `index.html` of open het bestand in Google Chrome, Microsoft Edge, Safari of Firefox.

### Optie 2: Lokale Webserver (PowerShell / Python / Node)
In PowerShell kan een eenvoudige HTTP-server gestart worden met:
```powershell
cd "C:\Users\mgalal\.gemini\antigravity\scratch\asnel-logistiek"
# Via Python (indien geïnstalleerd):
python -m http.server 8080
# Of open index.html direct:
Invoke-Item .\index.html
```

---

## ⚙️ Aanpassingen voor Productie

Voor livegang kunnen de volgende placeholders eenvoudig worden aangepast in `index.html` en `translations.js`:
1. **Telefoonnummer & WhatsApp**: Vervang `+31 6 1234 5678` door uw definitieve mobiele nummer.
2. **E-mailadres**: Vervang `info@asnel-logistiek.nl` door uw operationele mailbox.
3. **KvK-nummer & Btw-id**: Voeg in de footer uw officiële Kamer van Koophandel nummer en Btw-nummer toe.
4. **Kantooradres**: Voer het exacte vestigingsadres in Utrecht in (bijv. Bedrijventerrein Lage Weide of Papendorp).
