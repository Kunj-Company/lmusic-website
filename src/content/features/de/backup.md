---
track: 9
short: Backups
title: 'Backups, die Statistiken und Einstellungen aufs neue Handy bringen'
seoTitle: 'Musik-Backup: Statistiken aufs neue Handy umziehen'
kicker: Daten
description: 'LMusic sichert Playlists, Likes, Verlauf, Songtexte, Equalizer und Einstellungen in einer Datei, optional jede Woche, und ordnet Statistiken am neuen Handy zu.'
answer: 'LMusic kann deine Playlists, Likes, deinen Hörverlauf, Songtexte, Equalizer-Profile und Einstellungen in einer Backup-Datei speichern. Beim Wiederherstellen auf einem neuen Handy werden deine Statistiken den Songs dort zugeordnet: über den Dateipfad, dann über Titel und Interpret, dann über Album und Länge. Backups können auch jede Woche von selbst laufen.'
accent: '#8C7A54'
art: stack
facts:
  - label: Automatische Backups
    value: 'Wöchentlich, optional'
  - label: Wiederherstellen
    value: 'Du wählst, was zurückkommt'
  - label: Updates
    value: Behalten alle deine Daten
  - label: Cloud-Konto
    value: Nicht nötig
points:
  - 'Playlists, Likes, Verlauf, Songtexte, Equalizer und Einstellungen in einer Datei.'
  - Statistiken werden auf einem neuen Handy deinen Songs zugeordnet.
  - Optionales wöchentliches automatisches Backup.
  - App-Updates werden über die App installiert und behalten alles.
faqs:
  - q: 'Löscht ein Update von LMusic meine Daten?'
    a: 'Nein. Jede Version wird als Update über die vorhandene installiert. Deine Mediathek, Playlists, Hörstatistiken und Einstellungen bleiben, wie sie sind.'
  - q: 'Wie ziehe ich mit LMusic auf ein neues Handy um?'
    a: 'Erstelle auf dem alten Handy unter Settings › Data ein Backup. Kopiere die Backup-Datei und deine Musik auf das neue Handy, installiere dort LMusic und stelle das Backup wieder her. LMusic ordnet deine Statistiken und Playlists den Songs zu, die es findet.'
  - q: 'Was enthält ein Backup?'
    a: 'Playlists, gelikte Songs, Hörverlauf, Skip-Verlauf, online gefundene Songtexte, Equalizer-Profile, die gestreamten Songs, die du gehört hast, die Streaming-Qualität und die Einstellungen der App, auch die für Fokus, Garten und Widgets.'
  - q: 'Ist meine Musik selbst im Backup?'
    a: 'Nein. Das Backup enthält deine Daten über die Musik, nicht die Audiodateien. Kopiere die Musikdateien getrennt auf das neue Handy.'
  - q: 'Wo werden automatische Backups gespeichert?'
    a: 'Im eigenen Ordner von LMusic im gemeinsamen Speicher des Handys. Android löscht diesen Ordner, wenn die App deinstalliert wird. Kopiere also vor dem Deinstallieren ein Backup an einen anderen Ort.'
published: 2026-12-03
updated: 2026-12-03
---

## Was steckt in einem LMusic-Backup?

| Bereich | Inhalt |
|---|---|
| Mediathek-Daten | Playlists, gelikte Songs, gestreamte Songs, die du gehört hast |
| Verlauf | Hörverlauf, Skip-Verlauf, Fokus- und Gartenverlauf |
| Songtexte | Songtexte, die online gefunden oder von dir hinzugefügt wurden |
| Klang | Equalizer-Profile, Streaming- und Download-Qualität |
| Einstellungen | Aussehen, Wiedergabe, Haptik, Gesten, Widgets und der Rest |

API-Schlüssel, die du in der App eingetragen hast, werden nie exportiert.

## Wie funktioniert das Wiederherstellen auf einem neuen Handy?

Ein neues Handy speichert Dateien unter anderen Pfaden und gibt ihnen andere interne IDs. Bei einer einfachen Kopie der Datenbank ginge die Verbindung zwischen einem Song und seinem Verlauf verloren. LMusic verknüpft jeden Song in drei Schritten neu: über den Dateipfad, dann über Titel und Interpret, dann über Album und Länge. Du kannst auch nur einzelne Bereiche wiederherstellen.

Alle Schritte stehen in der Anleitung [LMusic auf ein neues Handy umziehen](/guides/move-lmusic-to-new-phone/).

## Wie funktionieren automatische Backups?

Schalte das wöchentliche Backup unter **Settings › Data** ein. LMusic schreibt dann jede Woche ein Backup, ohne dass du etwas tun musst.

## Was passiert mit meinen Daten, wenn ich die App aktualisiere?

Nichts. Updates sind mit demselben Schlüssel signiert und werden über die vorhandene App installiert. Ein Backup brauchst du nur, wenn du das Handy wechselst oder die App deinstallierst.
