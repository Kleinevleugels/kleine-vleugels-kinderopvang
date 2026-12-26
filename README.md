# Kleine Vleugels Kinderopvang

Dit pakket bevat de complete website voor kleinevleugels.nl. In `docs` staan de 24 webpagina’s met de bijbehorende bestanden. Je kunt het pakket direct gebruiken zonder installatiestappen of een build.

## Publiceren via jullie bestaande GitHub Pages

1. Pak de zip uit. Je ziet de map `docs` en dit bestand.
2. Open de [bestaande repository](https://github.com/KleineVleugels/kleine-vleugels-kinderopvang) op de branch `main`. Blijf in de hoofdmap.
3. Kies **Add file** en dan **Upload files**. Sleep de uitgepakte map `docs` en `README.md` naar het uploadvak. Controleer of je `docs/index.html` ziet. Als je `docs/docs/index.html` ziet, ga je één map terug.
4. Controleer de wijzigingen en kies **Commit changes** als je wilt publiceren. Laat de instelling voor GitHub Pages op `main` en `/docs` staan. Het bestand `docs/CNAME` blijft verwijzen naar kleinevleugels.nl.
5. Controleer na publicatie de [homepage](https://kleinevleugels.nl/), de [maandbedragen](https://kleinevleugels.nl/tarieven/) en de [kennismaking](https://kleinevleugels.nl/contact/?onderwerp=kennismaken) op je telefoon. Vernieuw de pagina als je de oude versie nog ziet.

De bronbestanden voor jullie eerdere ontwikkelomgeving buiten `docs` mogen blijven staan. De nieuwe pagina’s gebruiken de oude rekenmodules en eerdere sfeerbeelden niet meer. Oude bestanden die niet worden overschreven kunnen nog wel bereikbaar zijn via hun rechtstreekse URL.

## Als je de website op Netlify wilt bekijken

Sleep alleen de uitgepakte map `docs` naar Netlify Drop. In die map staat de startpagina. De canonieke links voor zoekmachines, de sitemap en de bevestiging na het verzenden van een bericht verwijzen naar het eigen domein kleinevleugels.nl. Voor de bestaande site hoef je geen hosting of domeininstelling te veranderen.

## Inhoud en controle

- De dagopvang voor 0 tot 4 jaar in Amsterdam en omgeving is in voorbereiding. Adres, startdatum, groepscapaciteit en LRK-nummer zijn nog niet vermeld.
- Eén vaste opvangdag per week staat voor 46 uur per maand. Het tarief is € 12,07 per uur, inclusief luiers, eten, drinken en creatieve materialen. De maandbedragen zijn bruto. Controleer bij het vastleggen van de definitieve openingskalender of de contracturen nog kloppen.
- De tien beleidsteksten, de downloads en het originele logo zijn vergeleken met de aangeleverde versie. Fotoverantwoording staat in `docs/images/fotografie.txt`. De beelden zijn sfeerfoto’s uit de beeldbank Pexels.
- Het bestaande formulier gebruikt Web3Forms. Validatie, foutafhandeling en bevestiging zijn gecontroleerd met gesimuleerde reacties. Stuur na publicatie één eigen testbericht zonder kindgegevens om de aflevering in de mailbox te controleren. Deze website bewaart op de hosting geen lijst met inzendingen.
- De navigatie, het zoeken, de links en de maandbedragen zijn automatisch gecontroleerd. De desktopweergave is nagekeken. Een visuele test op een echte telefoon staat nog open.

## Onderhoud

De gedeelde opmaak staat in `docs/assets/website.css`. Voor menu’s en zoeken zie `docs/assets/site.js`. Het verzendscript staat in `docs/assets/contact.js`. Verwerk bij latere wijzigingen in prijs, uren of openingsstatus dezelfde gegevens op alle relevante pagina’s, ook in de veelgestelde vragen.
