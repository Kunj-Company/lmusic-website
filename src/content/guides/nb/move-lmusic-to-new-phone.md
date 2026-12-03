---
title: Flytt LMusic til en ny mobil
description: Ta med spillelister, likte sanger, lyttestatistikk, sangtekster, equalizer-profiler og innstillinger fra LMusic til ny Android-mobil med én sikkerhetskopifil.
answer: Lag en sikkerhetskopi i LMusic under Settings › Data på den gamle mobilen. Kopier sikkerhetskopifilen og musikkmappene til den nye mobilen, installer LMusic, la den skanne musikken, og gjenopprett så sikkerhetskopien. LMusic kobler spillelistene og lyttestatistikken til sangene på den nye mobilen.
time: PT10M
minutes: 10
needs:
  - Begge mobilene, eller en datamaskin for å kopiere filer mellom dem
  - Musikkfilene dine
steps:
  - name: Ta sikkerhetskopi på den gamle mobilen
    text: Åpne Settings › Data og lag en sikkerhetskopi. Lagre filen et sted du kommer til fra den nye mobilen.
  - name: Kopier musikken
    text: Kopier musikkmappene til den nye mobilen. Beholder du de samme mappenavnene, blir det lettere for LMusic å koble sangene nøyaktig.
  - name: Installer LMusic på den nye mobilen
    text: Last ned og installer APK-filen. Gi deretter tilgang til musikken og la den første skanningen bli ferdig.
  - name: Gjenopprett sikkerhetskopien
    text: Åpne Settings › Data, velg Restore (gjenopprett) og velg sikkerhetskopifilen. Du kan gjenopprette alt eller bare noen deler.
  - name: Sjekk resultatet
    text: Åpne Stats og noen spillelister. Sangene kobles først etter filbane, deretter etter tittel og artist, deretter etter album og lengde.
faqs:
  - q: Må jeg kopiere musikken før jeg gjenoppretter?
    a: Ja. Statistikk og spillelister er knyttet til sanger, så sangene må ligge i biblioteket før sikkerhetskopien gjenopprettes.
  - q: Hva om noen sanger ikke blir koblet?
    a: Gjenopprettingen melder fra om alt den ikke klarte å koble. Som regel betyr det at filen mangler på den nye mobilen, eller at taggene er endret. Kopier filen over og gjenopprett den delen på nytt.
  - q: Kan jeg gjenopprette bare spillelistene?
    a: Ja. På gjenopprettingsskjermen velger du hvilke deler du vil ha tilbake.
related: [backup, listening-stats]
published: 2026-12-03
updated: 2026-12-03
---

## Dette blir med over

Spillelister, likte sanger, historikk over det du har lyttet til og hoppet over, sangtekster, equalizer-profiler, strømmede sanger du har spilt, og innstillinger. Selve lydfilene er ikke med i sikkerhetskopien, og derfor kopierer du dem for seg.

## Ha en ukentlig sikkerhetskopi uansett

Slå på den ukentlige automatiske sikkerhetskopien i **Settings › Data**, så har du alltid en fersk fil. Automatiske sikkerhetskopier lagres i appens egen mappe. Android fjerner den når appen avinstalleres, så kopier en til et annet sted før du avinstallerer.

## Logge inn på nytt

Innlogginger hos nettkilder følger ikke med i en sikkerhetskopi. Logg inn på nytt på den nye mobilen hvis du bruker dem.
