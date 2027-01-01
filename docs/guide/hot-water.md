# Sett opp varmtvann med Høiax eller relé

Legg først til berederen eller det tilhørende releet under [Enheter → Styrte enheter](./devices.md). Åpne **Varme → Varmtvann** og finn kortet for varmtvannsberederen (VVB).

## Høiax Connected via myUplink

Bruk berederen fra den offisielle myUplink-appen i Homey. Den gamle, uoffisielle Høiax-appen støttes ikke.

1. Slå på **Styr berederen med Power Guard** på berederkortet. Power Guard kan da be myUplink bytte fra normal drift til **Ekstern styring**. Du trenger ingen egen Flow for programbyttet.
2. Se etter **Rapportert program** under **Smart varmtvannsbereder** på kortet. Ved tilgangsvarsel velger du **Innstillinger → Tilgang til myUplink → Sjekk tilgang**. Se [Power Guard-oppsett](./getting-started.md) hvis appen ber om mer tilgang.
3. Sjekk **Minste tankreserve (kWh)** under **Innstillinger**. I Ekstern styring kan en fersk måling under grensen gi varmtvannet prioritet. **Lær varmtvannsbruk** trenger minst tre sammenlignbare dager per tidsrom.

Power Guard kan justere effekttrinnet etter behov og ledig kapasitet. På støttede modeller finner du **Høiax Smart Connect** under **Innstillinger → Oppvarmingseffekt og tilkobling**.

Under [Ferie](./holiday.md) kan Power Guard velge berederens ferieprogram og be om Ekstern styring igjen ved forvarming eller når Ferie avsluttes. Ferie startet på selve berederen, Boost og legionellabeskyttelse har forrang.

Vil du overlate styringen til myUplink? Slå av **Styr berederen med Power Guard**, vent på lagring og velg ønsket program i myUplink. Power Guard avslutter egne begrensninger og viser deretter bare målinger.

## Bereder via relé

Her styrer Power Guard av/på. Berederens egen termostat bestemmer vanntemperaturen.

1. Åpne **Innstillinger → Oppvarmingseffekt og tilkobling**. Hvis effekten er ukjent, oppgi samlet merkeeffekt under **Berederens effekt (W)**. Et relé kan brukes uten wattmåler.
2. Har du en separat måler bare for berederen, velg den under **Effektkilde**. Måleren må stå utenfor **Styrte enheter**.
3. Har du en ekstern føler, velg riktig inngang under **Temperaturkilde**. Velg **Type føler → Tankføler** hvis den måler vannet i tanken. **Overflateføler** brukes bare til visning.

Med tankføler er **Temperaturstyrt prioritering** på som standard. Under 40 °C kan en prispause avsluttes tidligere hvis minste av-tid er over og det er ledig effekt. Du kan endre grensen. Ved manglende måling eller en måling som er minst 90 minutter gammel, gjelder vanlig styring.

## Velg prisstyring og tider

1. Slå på **Prisstyring av varmtvann** på berederkortet. Åpne **Prisregler** og velg **Finjuster** for riktig bereder. **Hopp over pristopper** retter seg mot pristopper. **Spar mer** vurderer også mindre prisforskjeller.
2. Sjekk **Innstillinger → Tider og grenser**. **Maksimal av-tid** kan utløse gjenoppvarming også når prisstyring er av. **Planlagt sikkerhetsoppvarming** har et eget ukentlig tidsvindu.

## Hvis VVB ikke varmer

Åpne **Innstillinger → Beslutning og måledetaljer** på berederkortet. Sjekk ventetid og ledig effekt i **Mer → Styringsoversikt**. **På** bekrefter bryterstillingen. 0 W kan bety at termostaten har nådd målet, men sier ingenting sikkert om vanntemperaturen.

Ved varselet **Varmtvannsberederen kan fortsatt være avslått** sjekker du tilgjengelighet og rapportert av/på i Homey. Power Guard følger opp gjeninnkoblingen og sperrer nye automatiske utkoblinger og prispauser mens den er uavklart. [Send en privat støtterapport](./support.md) hvis varselet vedvarer.
