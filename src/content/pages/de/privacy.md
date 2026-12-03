---
title: Datenschutz
seoTitle: 'LMusic Datenschutz: was App und Website erfassen'
description: 'LMusic hat kein Konto, keine Analyse, keine Werbung. Hier steht genau, wann die App online geht, wozu sie jede Berechtigung braucht und was die Website erfasst.'
kicker: Datenschutz
answer: 'LMusic erfasst nichts über dich. Die App hat kein Konto, keine Analyse- und keine Werbesoftware. Deine Mediathek, dein Hörverlauf und deine Einstellungen bleiben auf deinem Handy. Diese Website setzt keine Cookies und nutzt keine Tracker.'
updated: 2026-12-03
---

## Was erfasst die App?

An die Leute, die LMusic machen, wird nichts gesendet. Es gibt keinen LMusic-Server. Deine Mediathek, Playlists, dein Hörverlauf, Songtexte und Einstellungen liegen im eigenen Speicher der App auf deinem Handy. Sie verlassen es nur in einer Backup-Datei, die du selbst erstellst.

## Wann geht die App online?

| Funktion | Wer kontaktiert wird | Was gesendet wird | So vermeidest du es |
|---|---|---|---|
| Synchronisierte Songtexte | LRCLIB | Titel, Interpret, Album und Länge des laufenden Songs | Schalte „Find synced lyrics online“ aus |
| Autofill für Tags | MusicBrainz, Cover Art Archive | Titel, Interpret und Album des Songs, bei dem du auf Autofill getippt hast | Nutze die Online-Treffer nicht |
| Update-Prüfung | GitHub | Eine Anfrage nach der neuesten Versionsnummer, einmal pro Woche | Schalte sie unter Settings › About aus |
| Wetter im Bildschirmschoner | Open-Meteo | Ein ungefährer Standort | Erteile die Standortberechtigung nicht oder schalte das Wetter aus |
| Streaming | Die Online-Quelle, die du gewählt hast | Deine Suchanfragen dort und die Songs, die du von dort abspielst | Schalte keine Online-Quelle ein |
| Lofi-Radio | Der öffentliche Sender, den du auswählst | Eine normale Streaming-Anfrage | Nutze den Generator auf dem Gerät |
| Dein eigener Medienserver | Der Server, den du verbunden hast | Anfragen nach deiner Mediathek und deinen Songs | Verbinde keinen |
| KI-Funktionen | Der KI-Anbieter, dessen API-Schlüssel du eingetragen hast | Dein Prompt und die Songdetails, die für die Antwort nötig sind | Trag keinen API-Schlüssel ein |
| Fehlerberichte | GitHub | Nur das, was du in der Vorschau siehst und selbst abschickst | Schick den Bericht nicht ab |

Jeder dieser Dienste hat eine eigene Datenschutzerklärung und sieht deine IP-Adresse, wie jede Website, die du besuchst.

## Warum fragt die App nach diesen Berechtigungen?

| Berechtigung | Wofür |
|---|---|
| Musik und Audio | Die Songs auf deinem Handy lesen |
| Fotos und Medien | Cover auswählen |
| Benachrichtigungen | Die Wiedergabe-Benachrichtigung und der Fortschritt von Übertragungen |
| Geräte in der Nähe, Bluetooth | Lautsprecher, Kopfhörer, deine Uhr und Cast-Geräte sehen |
| Kamera | QR-Codes für die Party-Warteschlange und den Geschmacksabgleich scannen |
| Standort | Wetter im Bildschirmschoner |
| Wecker und Akku | Der Sleep-Timer und zuverlässige Wiedergabe im Hintergrund |

Berechtigungen werden abgefragt, wenn du die Funktion zum ersten Mal nutzt, die sie braucht. Der Rest der App funktioniert auch, wenn du ablehnst.

## Was steht in einem Fehlerbericht?

Ein Bericht wird auf deinem Handy vorbereitet und dir gezeigt, bevor irgendetwas passiert. Passwörter, Tokens, Link-Parameter, E-Mail- und IP-Adressen sowie Ordnernamen werden entfernt. Nichts wird automatisch gesendet. Du schickst ihn selbst ab, mit deinem eigenen GitHub-Konto.

## Was erfasst diese Website?

Diese Website besteht aus statischen Seiten. Sie setzt keine Cookies, hat keine Analyse- oder Werbeskripte und lädt keine Schriften oder Skripte von Dritten. Deine Wahl zwischen hell und dunkel wird im lokalen Speicher deines Browsers abgelegt und verlässt ihn nie. Die Klangdemo entsteht in deinem Browser und lädt nichts herunter.

Die Website wird von Vercel gehostet. Vercel führt übliche Server-Logs (IP-Adresse, Uhrzeit, aufgerufene Seite), um den Dienst zu betreiben und zu schützen. Der Download-Button verweist auf eine Datei bei GitHub, das eine eigene Datenschutzerklärung hat.

## Wen kann ich fragen?

Leg ein Issue auf [GitHub]({{issuesUrl}}) an. Weil der Code öffentlich ist, kann jeder diese Aussagen anhand des [Quellcodes]({{repo}}) prüfen.
