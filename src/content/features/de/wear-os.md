---
track: 7
short: Am Handgelenk
title: 'Ein Musikplayer für Wear OS, der ohne dein Handy funktioniert'
seoTitle: 'Musikplayer für Wear OS, der ohne Handy läuft'
kicker: Uhr
description: 'LMusic für Wear OS spielt Musik von der Uhr, sucht und streamt allein, speichert Playlists offline und übergibt die Wiedergabe ans Handy und zurück.'
answer: 'LMusic hat eine App für Wear OS, die auch dann nützlich bleibt, wenn dein Handy nicht da ist. Sie spielt Songs, die auf der Uhr gespeichert sind, durchsucht zuerst die Uhr und dann das Handy, kann über die eigene Verbindung der Uhr streamen und übergibt die Wiedergabe zwischen Uhr und Handy an derselben Stelle. Sie läuft auf Wear OS 2 und neuer, auf runden und eckigen Displays.'
accent: '#3B82F6'
art: orbit
facts:
  - label: Wear OS
    value: 2 und neuer
  - label: Displays
    value: Rund und eckig
  - label: Funktioniert ohne Handy
    value: 'Ja'
  - label: Lünette und Krone
    value: Ein Eintrag pro Klick
points:
  - Playlists auf der Uhr speichern und offline abspielen.
  - 'Die Suche findet Songs zuerst auf der Uhr, dann auf dem Handy.'
  - Wiedergabe zwischen Uhr und Handy an derselben Stelle übergeben.
  - Die drehbare Lünette oder die Krone bewegt einen Eintrag pro Klick.
faqs:
  - q: 'Hat LMusic eine App für Wear OS?'
    a: 'Ja. Zu LMusic gehört eine Uhren-App für Wear OS 2 und neuer, die auf runden und eckigen Displays funktioniert. Getestet wird sie auf einer Samsung Galaxy Watch5 Pro.'
  - q: 'Kann ich auf meiner Uhr Musik ohne mein Handy hören?'
    a: 'Ja. Songs und Playlists, die auf der Uhr gespeichert sind, laufen ohne Handy in der Nähe, über Bluetooth-Kopfhörer, die mit der Uhr gekoppelt sind. Die Uhr kann auch über ihre eigene Verbindung suchen und streamen.'
  - q: 'Wie bekomme ich Musik auf meine Uhr?'
    a: 'Nutze in der Handy-App „Send to watch“ (an die Uhr senden) bei einem Song oder speichere in der Uhren-App eine Playlist auf der Uhr. Die Songs der Playlist werden nacheinander übertragen und laufen dann offline.'
  - q: 'Kann ich die Wiedergabe von der Uhr aufs Handy verschieben?'
    a: 'Ja. Der Bildschirm Output auf der Uhr wechselt zwischen Uhr und Handy. Die Wiedergabe läuft an derselben Stelle mit derselben Warteschlange weiter, auch bei gestreamten Songs.'
  - q: 'Zieht Streaming auf der Uhr den Akku leer?'
    a: 'Streaming braucht mehr Strom als das Abspielen gespeicherter Songs. Die Uhr schaltet WLAN ein, solange ein Stream läuft, und gibt es 15 Sekunden nach dem Pausieren wieder frei. Gespeicherte Songs schalten WLAN nie ein.'
published: 2026-12-03
updated: 2026-12-03
---

## Was kann die Uhren-App von LMusic ohne das Handy?

- Songs und Playlists abspielen, die auf der Uhr gespeichert sind.
- Die Songs auf der Uhr durchsuchen.
- Über WLAN oder mobile Daten in Online-Quellen suchen und daraus streamen, wenn du auf den Chip einer Quelle tippst.
- Lautstärke, Spulen und Überspringen mit Lünette, Krone und Tasten steuern.

Ist das Handy verbunden, umfasst die Suche auch die Mediathek des Handys, und die Uhr kann steuern, was das Handy spielt.

## Wie funktioniert das Speichern einer Playlist auf der Uhr?

Die Uhr speichert die Playlist und holt ihre Songs einzeln vom Handy, eine Übertragung nach der anderen. So überlastet eine lange Playlist die Verbindung nicht. Das Handy markiert, welche Songs gespeichert werden können, und jede Übertragung prüft die Datei vor dem Kopieren noch einmal. Sobald die Songs auf der Uhr sind, läuft die Playlist auch bei ausgeschaltetem Handy.

Die Schritte stehen in der Anleitung [Playlist auf deiner Uhr speichern](/guides/save-playlist-to-watch/).

## Wie funktioniert die Übergabe zwischen Uhr und Handy?

Öffne den Bildschirm **Output** auf der Uhr und wähle das andere Gerät. Beim Wechsel zum Handy werden Warteschlange und Position der Uhr gesendet, und das Handy macht von dort weiter. Beim Wechsel zur Uhr spielt sie ihre eigene Kopie des Songs, wenn sie eine hat. Ist es ein gestreamter Song, streamt sie ihn. Sonst bittet sie das Handy um eine vorübergehende Kopie.

## Wie funktioniert Streaming auf einer Uhr?

Eine Uhr, die mit einem Handy verbunden ist, erreicht das Internet normalerweise über die Bluetooth-Verbindung des Handys. Die ist für gleichmäßigen Ton zu langsam. Solange ein Stream laufen soll, bittet LMusic deshalb Wear OS um WLAN, wartet bis zu 4 Sekunden darauf, puffert bis zu 3 Minuten voraus und wiederholt Netzwerkfehler dreimal pro Song. Ist nur die Bluetooth-Verbindung verfügbar, wechselt es auf eine niedrigere Qualität.

## Wie schont die App den Akku?

Die laufende Wiedergabe hat keine Daueranimationen. Der Fortschrittsring aktualisiert sich einmal pro Sekunde. Positions-Updates stoppen, wenn die Player-Seite verdeckt ist oder die Uhr in den Ambient-Modus geht. Der Ton läuft bei ausgeschaltetem Display weiter.

## Wie verhalten sich Lünette und Krone?

Auf jeder Seite ist genau ein Element für die Dreheingabe zuständig, und auf Galaxy-Lünetten bewegt jeder Klick genau einen Eintrag. Auf der Player-Seite ändert die Lünette die Lautstärke, in Listen scrollt sie. Ausprobieren kannst du das an der Uhr auf [der Startseite](/#track-7).
