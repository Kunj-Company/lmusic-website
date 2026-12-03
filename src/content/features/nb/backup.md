---
track: 9
short: Sikkerhetskopi
title: Sikkerhetskopier som tar statistikk og innstillinger med til ny mobil
seoTitle: 'Sikkerhetskopi: flytt musikkstatistikk til ny mobil'
kicker: Data
description: LMusic lagrer spillelister, liker, historikk, sangtekster, equalizer-profiler og innstillinger i én fil, gjerne hver uke, og kobler statistikken på ny mobil.
answer: LMusic kan lagre spillelister, likte sanger, lyttehistorikk, sangtekster, equalizer-profiler og innstillinger i én sikkerhetskopifil. Når du gjenoppretter den på en ny mobil, kobles statistikken til sangene der etter filbane, deretter tittel og artist, deretter album og lengde. Sikkerhetskopier kan også kjøre av seg selv hver uke.
accent: '#8C7A54'
art: stack
facts:
  - label: Automatisk sikkerhetskopi
    value: Ukentlig, valgfritt
  - label: Gjenoppretting
    value: Velg hva du vil ha tilbake
  - label: Oppdateringer
    value: Beholder alle dataene dine
  - label: Skykonto
    value: Trengs ikke
points:
  - Spillelister, likte sanger, historikk, sangtekster, equalizer og innstillinger i én fil.
  - Statistikken kobles til sangene dine på en ny mobil.
  - Valgfri automatisk sikkerhetskopi hver uke.
  - Appoppdateringer installeres oppå og beholder alt.
faqs:
  - q: Sletter en oppdatering av LMusic dataene mine?
    a: Nei. Hver versjon installeres som en oppdatering oppå den du har. Biblioteket, spillelistene, lyttestatistikken og innstillingene blir som de er.
  - q: Hvordan flytter jeg LMusic til en ny mobil?
    a: Lag en sikkerhetskopi i Settings › Data på den gamle mobilen. Kopier sikkerhetskopifilen og musikken til den nye mobilen, installer LMusic der og gjenopprett sikkerhetskopien. LMusic kobler statistikken og spillelistene til sangene den finner.
  - q: Hva inneholder en sikkerhetskopi?
    a: Spillelister, likte sanger, lyttehistorikk, historikk over sanger du har hoppet over, sangtekster funnet på nett, equalizer-profiler, strømmede sanger du har spilt, strømmekvalitet og appens innstillinger, også for Focus, hagen og widgetene.
  - q: Er selve musikken med i sikkerhetskopien?
    a: Nei. Sikkerhetskopien inneholder dataene dine om musikken, ikke lydfilene. Kopier musikkfilene til den nye mobilen for seg.
  - q: Hvor lagres automatiske sikkerhetskopier?
    a: I LMusics egen mappe i mobilens delte lagring. Android sletter den mappen når appen avinstalleres, så kopier en sikkerhetskopi til et annet sted før du avinstallerer.
published: 2026-12-03
updated: 2026-12-03
---

## Hva inneholder en sikkerhetskopi fra LMusic?

| Del | Innhold |
|---|---|
| Bibliotekdata | Spillelister, likte sanger, strømmede sanger du har spilt |
| Historikk | Lyttehistorikk, sanger du har hoppet over, historikk for Focus og hagen |
| Sangtekster | Tekster funnet på nett eller lagt inn av deg |
| Lyd | Equalizer-profiler, kvalitet for strømming og nedlasting |
| Innstillinger | Utseende, avspilling, haptikk, bevegelser, widgeter og resten |

API-nøkler du har lagt inn i appen, eksporteres aldri.

## Hvordan fungerer gjenoppretting på en ny mobil?

En ny mobil lagrer filene på andre baner og gir dem andre interne ID-er. En ren kopi av databasen ville derfor miste koblingen mellom en sang og historikken dens. LMusic kobler hver sang på nytt i tre steg: etter filbane, deretter etter tittel og artist, deretter etter album og lengde. Du kan også gjenopprette bare noen av delene.

Hele framgangsmåten står i veiledningen [Flytt LMusic til en ny mobil](/guides/move-lmusic-to-new-phone/).

## Hvordan fungerer automatiske sikkerhetskopier?

Slå på ukentlig sikkerhetskopi i **Settings › Data**. Da skriver LMusic en sikkerhetskopi hver uke uten at du må be om det.

## Hva skjer med dataene mine når jeg oppdaterer appen?

Ingenting. Oppdateringer er signert med samme nøkkel og installeres over appen du har. Du trenger bare en sikkerhetskopi når du bytter mobil eller avinstallerer.
