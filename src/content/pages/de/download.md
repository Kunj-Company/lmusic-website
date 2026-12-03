---
title: LMusic für Android herunterladen
seoTitle: 'LMusic {{version}} für Android herunterladen (APK)'
description: 'Lade die APK von LMusic {{version}} für Android 13 und neuer herunter. Ein kostenloser Open-Source-Musikplayer ohne Konto, mit Installationsschritten und Prüfsumme.'
kicker: 'Version {{version}}'
answer: 'Die aktuelle Version von LMusic ist {{version}}, veröffentlicht am {{versionDate}}. Es ist eine kostenlose APK mit {{apkMb}} MB für Handys mit {{minAndroid}} oder neuer. Lade die Datei herunter, öffne sie und erlaube die Installation. Updates werden über die App installiert und behalten deine Daten.'
updated: 2026-12-03
---

## Wie installiere ich LMusic?

1. Tippe auf deinem Handy oben auf **Herunterladen**.
2. Öffne die heruntergeladene Datei.
3. Beim ersten Mal bittet Android dich, Installationen aus deinem Browser oder Dateimanager zu erlauben. Erlaube es einmal.
4. Tippe auf **Installieren**, dann auf **Öffnen**.

Die [Installationsanleitung](/guides/install-lmusic-apk/) erklärt jeden Schritt und was du tun kannst, wenn die Installation scheitert.

## Was brauche ich?

| Gerät | Voraussetzung |
|---|---|
| Handy | {{minAndroid}} oder neuer, 64-Bit-ARM |
| Uhr (optional) | {{minWear}} oder neuer, rund oder eckig |
| Speicher | Etwa {{apkMb}} MB für den Download |
| Konto | Keins |

## Wie prüfe ich, ob die Datei echt ist?

Vergleiche die SHA-256-Prüfsumme der Datei mit der hier unten. Führe auf einem Computer `shasum -a 256 {{apkName}}` (macOS, Linux) oder `Get-FileHash {{apkName}}` (Windows PowerShell) aus.

`{{sha256}}`

Jede Version ist mit demselben Schlüssel signiert. Deshalb wird eine neuere APK als Update installiert, und deshalb lehnt Android eine Datei ab, die jemand anderes signiert hat.

## Wie funktionieren Updates?

Lade die neuere APK herunter, öffne sie und tippe auf **Aktualisieren**. Deine Mediathek, Playlists, Hörstatistiken und Einstellungen bleiben, wie sie sind. LMusic sucht einmal pro Woche nach einer neuen Version und benachrichtigt dich. Im [Changelog](/changelog/) steht, was sich in jeder Version geändert hat, und [ältere Versionen]({{releasesUrl}}) findest du auf GitHub.

## Kann ich die App selbst bauen?

Ja. Der [Quellcode]({{repo}}) ist öffentlich und steht unter der MIT-Lizenz. Öffne ihn in Android Studio und starte die Konfiguration `app`, oder führe `./gradlew :app:assembleDebug` aus.
