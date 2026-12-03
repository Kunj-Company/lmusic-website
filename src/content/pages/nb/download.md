---
title: Last ned LMusic for Android
seoTitle: Last ned LMusic {{version}} for Android (APK)
description: Last ned LMusic {{version}} som APK for Android 13 og nyere. En gratis musikkspiller med åpen kildekode og uten konto, pluss installasjonssteg og sjekksum.
kicker: Versjon {{version}}
answer: Gjeldende versjon av LMusic er {{version}}, utgitt {{versionDate}}. Det er en gratis APK på {{apkMb}} MB for mobiler med {{minAndroid}} eller nyere. Last ned filen, åpne den og tillat installeringen. Oppdateringer installeres over appen og beholder dataene dine.
updated: 2026-12-03
---

## Hvordan installerer jeg den?

1. Trykk på **Last ned** ovenfor på mobilen.
2. Åpne den nedlastede filen.
3. Første gang ber Android deg om å tillate installering fra nettleseren eller filbehandleren. Tillat det én gang.
4. Trykk på **Installer** og deretter **Åpne**.

[Installasjonsveiledningen](/guides/install-lmusic-apk/) går gjennom hvert steg og hva du gjør hvis installeringen mislykkes.

## Hva trenger jeg?

| Enhet | Krav |
|---|---|
| Mobil | {{minAndroid}} eller nyere, 64-biters ARM |
| Klokke (valgfritt) | {{minWear}} eller nyere, rund eller firkantet |
| Lagring | Omtrent {{apkMb}} MB til nedlastingen |
| Konto | Ingen |

## Hvordan sjekker jeg at filen er ekte?

Sammenlign filens SHA-256-sjekksum med den nedenfor. På en datamaskin kjører du `shasum -a 256 {{apkName}}` (macOS, Linux) eller `Get-FileHash {{apkName}}` (Windows PowerShell).

`{{sha256}}`

Hver versjon er signert med samme nøkkel. Det er derfor en nyere APK installeres som en oppdatering, og derfor Android avviser en fil som er signert av noen andre.

## Hvordan fungerer oppdateringer?

Last ned den nyere APK-filen, åpne den og trykk på **Oppdater**. Biblioteket, spillelistene, lyttestatistikken og innstillingene blir som de er. LMusic ser etter en ny versjon én gang i uken og varsler deg. [Endringsloggen](/changelog/) viser hva som er endret i hver versjon, og [eldre versjoner]({{releasesUrl}}) ligger på GitHub.

## Kan jeg bygge den selv?

Ja. [Kildekoden]({{repo}}) er offentlig under MIT-lisensen. Åpne den i Android Studio og kjør konfigurasjonen `app`, eller kjør `./gradlew :app:assembleDebug`.
