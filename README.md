# Yivi-demo's (Amsterdam Design System)

Werkende demo's met de Yivi-app, gebouwd met het
[Amsterdam Design System](https://designsystem.amsterdam). De gegevens komen uit het
demo-scheme `irma-demo` ([attribuut-index](https://portal.yivi.app/attribute-index)).

**Demo 1 — Registratie Ateliers en Broedplaatsen** (Figma: *Ateliers en broedplaatsen*)
start → "Vul gegevens in via Yivi" → dialoog met QR-code → delen in de Yivi-app → bevestiging.
Gevraagd worden:

| Gegeven | Attribuut |
|---|---|
| Naam, geboortedatum | `irma-demo.gemeente.personalData.fullname`, `.dateofbirth` |
| E-mailadres | `irma-demo.sidn-pbdf.email.email` of het echte `pbdf.sidn-pbdf.email.email` |
| Telefoonnummer | `irma-demo.sidn-pbdf.mobilenumber.mobilenumber` of het echte `pbdf.sidn-pbdf.mobilenumber.mobilenumber` |
| Inkomen, **alleen afgeleid** | `irma-demo.cluis.inkomenConclusie.bracket` ("lager dan € 51.537"), `.periode` |

Het exacte inkomen wordt niet gedeeld. Yivi (Idemix) kan geen "kleiner dan"-bewijs maken over een
bedrag; daarom moet de uitgever het afgeleide gegeven als eigen attribuut uitgeven. De pagina
/demo-gegevens speelt die uitgever: hij zet het exacte bedrag in `amsterdam.incomeStatement` én het
afgeleide gegeven in `cluis.inkomenConclusie.bracket`. Is dat "€ 51.537 of hoger", dan volgt een
afwijzing. De grens is in te stellen met `ATELIER_INCOME_LIMIT`.

**Demo 2 — Inloggen bij Ateliers en Broedplaatsen** (Figma: *ABA - Inloggen met Yivi of e-mailadres*)
start ("Log in op Ateliers en Broedplaatsen") → inlogpagina → "Login met Yivi" → dialoog met QR-code →
alleen het e-mailadres delen (`irma-demo.sidn-pbdf.email.email` of `pbdf.sidn-pbdf.email.email`) →
"Mijn portfolio". De login is een demo: hij wordt alleen in de browser (sessionStorage) bewaard.

## Opstarten

```bash
npm install
npm run setup:yivi   # eenmalig: downloadt bin/yivi en controleert de checksum
npm run dev
```

Dit start twee processen:

- **Yivi-server** (`bin/yivi irma server`, v1.7.2 van privacybydesign/irmago) op poort 8088.
  De QR-code verwijst naar `http://<LAN-IP van deze Mac>:8088`.
- **Website + API** op http://localhost:3000.

## Telefoon voorbereiden (eenmalig)

1. Installeer de Yivi-app.
2. Zet **ontwikkelaarsmodus** aan: tik 7 keer op het versienummer onderaan het tabblad *Meer*,
   en zet daarna in *Instellingen* de schakelaar *Ontwikkelaarsmodus* aan.
   Zonder ontwikkelaarsmodus weigert de app een lokale (http-)server.
3. Verbind de telefoon met **hetzelfde wifi-netwerk** als deze Mac.
   (Gastnetwerken en sommige bedrijfsnetwerken blokkeren verkeer tussen apparaten; gebruik dan een
   hotspot of een tunnel, zie hieronder.)
4. Open http://localhost:3000/demo-gegevens, pas eventueel de waarden aan en scan de QR-code:
   de app krijgt dan demo-persoonsgegevens, e-mailadres en geregistreerd inkomen.
   (Ze kunnen ook via de [Yivi-portal](https://portal.yivi.app/attribute-index/credentials/demo/amsterdam/incomeStatement).)

## Via een https-tunnel (andere netwerken)

```bash
brew install cloudflared
cloudflared tunnel --url http://localhost:8088
YIVI_PUBLIC_URL=https://<naam>.trycloudflare.com npm run dev
```

## Online zetten (Render)

De repo bevat een `Dockerfile` en `render.yaml`. De container draait de Yivi-server en de website
samen; alleen de website is publiek bereikbaar en stuurt `/irma` door naar de Yivi-server.
De requestor-API van de Yivi-server (zonder authenticatie) blijft zo intern.

1. Maak een (gratis) account op [render.com](https://render.com) en koppel je GitHub.
2. Kies **New → Blueprint** en selecteer deze repo. Render leest `render.yaml` en bouwt de container.
3. Na de build staat de demo op `https://yivi-demo-xxxx.onrender.com`. Het publieke adres wordt
   automatisch gebruikt (`RENDER_EXTERNAL_URL`); bij een eigen domein zet je `YIVI_PUBLIC_URL`.

Ook online heeft de Yivi-app **ontwikkelaarsmodus** nodig: de server draait niet in Yivi's
`production`-modus en gebruikt het demo-scheme. Het gratis Render-plan valt na ±15 minuten
zonder bezoek in slaap; de eerste keer laden duurt dan zo'n halve minuut.

Lokaal de productieversie testen (zonder Docker):

```bash
npm run build
NODE_ENV=production PORT=3000 YIVI_PUBLIC_URL=http://localhost:3000 sh scripts/start-container.sh
```

## Nieuwe demo toevoegen

1. Voeg in `server/scenarios.js` een scenario toe: een `request()` (disclosure- of issuance-request)
   en eventueel `evaluate(attributes)` voor de beslissing.
2. Maak een pagina in `src/pages/` en gebruik `<YiviQr scenario="<id>" onResult={...} />`.
3. Voeg een route toe in `src/App.tsx` en een kaart in `src/pages/Home.tsx`.

## Opbouw

```
bin/yivi                 Yivi-server (niet in git; download van GitHub-release v1.7.2)
scripts/start-yivi.js    start de server met de juiste --url
server/index.js          Express: /api/yivi/... en proxy /irma -> Yivi-server
scripts/start-container.sh  start alles in de container (Render)
server/scenarios.js      alle demo-verzoeken
src/                     React + Amsterdam Design System
```

## Let op

- Alleen voor demo's: de Yivi-server draait zonder requestor-authenticatie (`--no-auth`) en zonder TLS.
  Zet hem niet onbeschermd op internet.
- `yivi-client` weigert normaal http-sessie-URL's buiten localhost. `src/yivi.ts` staat dat alleen toe
  voor privé-LAN-adressen (10.x, 172.16–31.x, 192.168.x). Online (https) is dat niet nodig.
- Lokaal draait de Yivi-server zonder TLS op je LAN; online zorgt Render voor https.
- In de app staat als verzoeker het IP-adres, niet "Gemeente Amsterdam": daarvoor is een geregistreerde
  requestor in het Yivi-scheme nodig.
- De betaalstap en "gegevens zelf invullen" zitten niet in de demo.
