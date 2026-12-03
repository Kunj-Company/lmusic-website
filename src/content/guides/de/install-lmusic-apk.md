---
title: LMusic auf Android installieren
description: 'Installiere LMusic in etwa zwei Minuten auf einem Handy mit Android 13+. APK herunterladen, Installation einmal erlauben, öffnen. Updates behalten deine Daten.'
answer: 'Um LMusic zu installieren, lädst du die APK-Datei auf dein Android-Handy, öffnest sie, erlaubst deinem Browser oder Dateimanager das Installieren von Apps, wenn Android fragt, und tippst auf Installieren. Das dauert etwa zwei Minuten und braucht Android 13 oder neuer. Spätere Versionen werden als Update installiert und behalten deine Mediathek, Playlists und Statistiken.'
time: PT2M
minutes: 2
needs:
  - Ein Handy mit Android 13 oder neuer
  - Etwa 80 MB freier Speicher
steps:
  - name: APK herunterladen
    text: 'Öffne auf deinem Handy die Download-Seite von LMusic und tippe auf „APK herunterladen“. Die Datei heißt LMusic-<version>.apk und ist etwa 80 MB groß.'
  - name: Datei öffnen
    text: 'Tippe auf die Download-Benachrichtigung oder öffne die Datei in der Dateien-App im Ordner Downloads.'
  - name: Installation einmal erlauben
    text: 'Beim ersten Mal meldet Android, dass dein Browser oder Dateimanager keine Apps installieren darf. Tippe auf Einstellungen, schalte „Aus dieser Quelle zulassen“ ein und geh zurück.'
  - name: Installieren und öffnen
    text: 'Tippe auf Installieren, dann auf Öffnen. Wenn Play Protect fragt, ob die App geprüft werden soll, kannst du das zulassen.'
  - name: Zugriff auf deine Musik geben
    text: 'LMusic bittet um die Berechtigung, Audiodateien zu lesen. Erlaube sie und sieh dann unter Settings › Library › Music folders nach, welche Ordner als Musik zählen sollen.'
faqs:
  - q: 'Gibt es LMusic im Google Play Store?'
    a: 'Nein. LMusic gibt es als APK-Datei auf der Releases-Seite bei GitHub. Eine APK direkt zu installieren heißt Sideloading und ist eine normale Android-Funktion.'
  - q: 'Ist es sicher, die APK zu installieren?'
    a: 'Die APK wird aus öffentlichem Quellcode gebaut, und jede Version ist mit demselben Schlüssel signiert. Deshalb werden Updates über die App installiert. Vor der Installation kannst du die SHA-256-Prüfsumme der Datei mit der auf der Download-Seite vergleichen.'
  - q: 'Wie aktualisiere ich LMusic?'
    a: 'Lade die neuere APK herunter, öffne sie und tippe auf Aktualisieren. LMusic sucht außerdem einmal pro Woche nach einer neuen Version und benachrichtigt dich. Das kannst du unter Settings › About abschalten.'
  - q: 'Warum warnt Android mich vor der Installation unbekannter Apps?'
    a: 'Android zeigt diese Warnung bei jeder App, die außerhalb eines App-Stores installiert wird. Die Frage ist, ob du der App vertraust, die installiert (deinem Browser oder Dateimanager). Du erlaubst es einmal.'
related: [offline-music-player, backup]
published: 2026-12-03
updated: 2026-12-03
---

## Bevor du anfängst

Sieh unter **Settings › About phone** (auf einem deutschen Handy: Einstellungen › Über das Telefon) nach, welche Android-Version du hast. LMusic braucht Android 13 oder neuer. Die APK ist für Handys mit 64-Bit-ARM gebaut. Das trifft auf fast alle aktuellen Android-Handys zu.

## Nach der Installation

LMusic durchsucht die erlaubten Ordner und baut deine Mediathek auf. Bei großen Mediatheken dauert das beim ersten Mal eine Minute. Wenn Musik fehlt, füge ihren Ordner unter **Settings › Library › Music folders** hinzu.

## Und die Uhren-App?

LMusic hat auch eine App für Uhren mit Wear OS. Was sie kann, steht auf der [Seite zur Uhr](/features/wear-os/).

## Wenn die Installation scheitert

- **„App nicht installiert“**: Vielleicht hast du einen Build, der mit einem anderen Schlüssel signiert ist. Erstelle unter Settings › Data ein Backup, deinstalliere die alte App, installiere neu und stelle das Backup wieder her.
- **„Beim Parsen des Pakets ist ein Problem aufgetreten“**: Der Download wurde abgebrochen, oder auf dem Handy läuft Android 12 oder älter. Lade die Datei noch einmal herunter und prüfe die Android-Version.
