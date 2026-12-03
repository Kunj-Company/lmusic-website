---
title: Slik installerer du LMusic på Android
description: Installer LMusic på Android 13+ på omtrent to minutter. Last ned APK-filen, tillat installeringen én gang og åpne appen. Oppdateringer beholder dataene.
answer: For å installere LMusic laster du ned APK-filen på Android-mobilen, åpner den, lar nettleseren eller filbehandleren installere apper når Android spør, og trykker på Installer. Det tar omtrent to minutter og krever Android 13 eller nyere. Senere versjoner installeres som oppdateringer og beholder biblioteket, spillelistene og statistikken.
time: PT2M
minutes: 2
needs:
  - En mobil med Android 13 eller nyere
  - Omtrent 80 MB ledig plass
steps:
  - name: Last ned APK-filen
    text: Åpne nedlastingssiden til LMusic på mobilen og trykk på Last ned APK. Filen heter LMusic-<version>.apk og er på omtrent 80 MB.
  - name: Åpne filen
    text: Trykk på nedlastingsvarselet, eller åpne filen fra Nedlastinger-mappen i Filer-appen.
  - name: Tillat installeringen én gang
    text: Første gang sier Android at nettleseren eller filbehandleren ikke har lov til å installere apper. Trykk på Innstillinger, slå på «Tillat fra denne kilden» og gå tilbake.
  - name: Installer og åpne
    text: Trykk på Installer og deretter Åpne. Hvis Play Protect spør om den skal skanne appen, kan du la den gjøre det.
  - name: Gi tilgang til musikken din
    text: LMusic ber om tillatelse til å lese lydfiler. Tillat det, og gå så til Settings › Library › Music folders for å velge hvilke mapper som teller som musikk.
faqs:
  - q: Finnes LMusic i Google Play-butikken?
    a: Nei. LMusic distribueres som en APK-fil fra utgivelsessiden på GitHub. Å installere en APK direkte kalles sideloading og er en vanlig Android-funksjon.
  - q: Er det trygt å installere APK-filen?
    a: APK-filen bygges fra offentlig kildekode, og hver versjon er signert med samme nøkkel. Det er derfor oppdateringer installeres over appen. Før du installerer, kan du sammenligne filens SHA-256-sjekksum med den som står på nedlastingssiden.
  - q: Hvordan oppdaterer jeg LMusic?
    a: Last ned den nyere APK-filen, åpne den og trykk på Oppdater. LMusic ser også etter en ny versjon én gang i uken og varsler deg. Det kan du slå av i Settings › About.
  - q: Hvorfor advarer Android meg mot å installere ukjente apper?
    a: Android viser den advarselen for alle apper som installeres utenfor en appbutikk. Den spør om du stoler på appen som utfører installeringen (nettleseren eller filbehandleren), og du tillater det én gang.
related: [offline-music-player, backup]
published: 2026-12-03
updated: 2026-12-03
---

## Før du begynner

Sjekk Android-versjonen din i **Settings › About phone** (Innstillinger › Om telefonen). LMusic krever Android 13 eller nyere. APK-filen er bygd for 64-biters ARM-mobiler, og det dekker nesten alle Android-mobiler som selges i dag.

## Etter installeringen

LMusic skanner mappene du har gitt tilgang til, og bygger biblioteket ditt. Store bibliotek tar et minutt første gang. Hvis det mangler musikk, legger du til mappen i **Settings › Library › Music folders**.

## Hva med klokkeappen?

LMusic har også en app for klokker med Wear OS. På [siden om klokken](/features/wear-os/) ser du hva den gjør.

## Hvis installeringen mislykkes

- **«Appen ble ikke installert»**: du har kanskje en versjon som er signert med en annen nøkkel. Ta en sikkerhetskopi fra Settings › Data, avinstaller den gamle appen, installer på nytt og gjenopprett.
- **«Det oppsto et problem under analysering av pakken»**: nedlastingen ble avbrutt, eller mobilen har Android 12 eller eldre. Last ned filen på nytt og sjekk Android-versjonen.
