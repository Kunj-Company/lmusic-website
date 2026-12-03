---
title: Sett en egen equalizer for hvert par hodetelefoner
seoTitle: Egen equalizer for hvert par hodetelefoner
description: Slå på profiler per utgang i LMusic, så øreproppene, hodetelefonene med kabel og mobilens høyttaler får hver sin equalizer og bytter automatisk.
answer: Åpne equalizeren i LMusic, åpne menyen og slå på «Separate settings per output» (egne innstillinger per utgang). Fra da av har LMusic én equalizer-profil for hver utgang (mobilens høyttaler, hodetelefoner med kabel og hver Bluetooth- eller USB-enhet etter navn) og bruker den riktige når du kobler den til.
time: PT3M
minutes: 3
needs:
  - LMusic 1.5 eller nyere
  - Hodetelefonene eller høyttaleren du vil justere
steps:
  - name: Koble til hodetelefonene
    text: Koble til hodetelefonene eller høyttaleren du vil justere, og start en sang du kjenner godt.
  - name: Åpne equalizeren
    text: Åpne Settings og trykk på Equalizer, som er en av de seks innstillingene øverst. Slå deretter på equalizeren.
  - name: Slå på innstillinger per utgang
    text: Åpne equalizer-menyen og slå på «Separate settings per output». Skjermen sier nå at innstillingene bare gjelder denne utgangen.
  - name: Form lyden
    text: Velg en forhåndsinnstilling eller flytt båndene. Hold inne sammenligningsknappen for å høre lyden uten equalizeren, og bruk angre hvis du går for langt.
  - name: Gjenta for andre utganger
    text: Koble fra, koble til neste utgang og juster den. Hver utgang beholder sin egen profil, og LMusic bytter mellom dem av seg selv.
faqs:
  - q: Hvordan kjenner LMusic igjen hodetelefonene mine?
    a: På produktnavnet enheten oppgir over Bluetooth eller USB, ikke på maskinvareadressen. To par av samme modell deler én profil.
  - q: Hva skjer med en utgang jeg ikke har justert?
    a: Den starter med innstillingene du har nå, første gang du kobler den til, og beholder sin egen profil fra da av.
  - q: Kan jeg laste inn en målt korreksjon for hodetelefonene mine?
    a: Ja. I parametrisk modus kan du lime inn eller åpne en tekstfil i EqualizerAPO-format, også resultater fra AutoEq, og LMusic gjør den om til filtre.
related: [equalizer]
published: 2026-12-03
updated: 2026-12-03
---

## Hvilken modus bør jeg bruke?

Begynn med **Enkel** og en forhåndsinnstilling. Gå over til **Grafisk** når du vil justere et bestemt område, for eksempel dempe skarp diskant rundt 4 kHz til 8 kHz. Bruk **Parametrisk** når du har målinger eller en publisert korreksjon for hodetelefonene dine.

## Tips for å justere på øret

- Demp før du forsterker. Å senke et område som er for sterkt, låter renere enn å heve alt det andre.
- Gjør endringer på 2 til 3 dB, og sammenlign.
- Juster på volumet du vanligvis lytter på, for bass og diskant virker svakere på lavt volum.

## Hvor profilene lagres

Equalizer-profilene er med i LMusics [sikkerhetskopi](/features/backup/), så de følger deg til en ny mobil.
