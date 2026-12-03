---
track: 4
short: Tag-Editor
title: 'Ein Tag-Editor, der in die Datei schreibt, mit Autofill'
seoTitle: Musik-Tag-Editor für Android mit Autofill
kicker: Tags
description: 'Bearbeite Titel, Interpret, Albuminterpret, Jahr, Komponist, Songtext, ReplayGain und Cover in MP3, FLAC und M4A. Autofill aus MusicBrainz oder Dateinamen.'
answer: 'Der Tag-Editor von LMusic speichert Änderungen in der Audiodatei selbst. Sie überstehen also ein neues Handy oder einen anderen Player. Er bearbeitet Titel, Interpret, Album, Albuminterpret, Jahr, Genre, Titelnummer, CD-Nummer, Komponist, Songtext, ReplayGain und Cover. Autofill schlägt Tags aus deinen Dateinamen und Ordnern vor oder, wenn du das willst, von MusicBrainz.'
accent: '#D98A1F'
art: grid
facts:
  - label: Schreibt in die Datei
    value: 'Ja'
  - label: Formate
    value: 'MP3, FLAC, M4A/AAC, OGG, Opus, WAV'
  - label: Online-Quelle
    value: MusicBrainz
  - label: Konto oder API-Schlüssel
    value: Keins
points:
  - 'Zwölf Felder, darunter Albuminterpret, Jahr, Komponist und ReplayGain.'
  - Autofill aus Dateinamen und Ordnern ohne Verbindung.
  - 'Treffer von MusicBrainz, sortiert nach Titel, Interpret, Album und Länge.'
  - 'Sieh jedes Feld als jetzt → neu und hake nur an, was du willst.'
faqs:
  - q: 'Kann LMusic Musik-Tags bearbeiten?'
    a: 'Ja. LMusic bearbeitet Titel, Interpret, Album, Albuminterpret, Jahr, Genre, Titelnummer, CD-Nummer, Komponist, Songtext, ReplayGain und das eingebettete Cover und schreibt alles in die Audiodatei.'
  - q: 'In welche Dateiformate kann der Tag-Editor schreiben?'
    a: 'MP3, FLAC und M4A/AAC, dazu OGG, Opus und WAV.'
  - q: 'Wie funktioniert Autofill ohne Internet?'
    a: 'Es liest den Dateinamen (zum Beispiel „01 - Artist - Title“), den Namen des Albumordners (zum Beispiel „Artist - Album (2019)“) und das, worin die anderen Titel im selben Ordner übereinstimmen, und schlägt daraus Tags vor.'
  - q: 'Überschreibt Autofill meine vorhandenen Tags?'
    a: 'Nur die Felder, die du anhakst. Jeder Vorschlag zeigt den aktuellen und den neuen Wert nebeneinander. Das Stapel-Autofill in Library health füllt nur leere Felder und ersetzt nie einen Tag, den du schon hast.'
  - q: 'Wird meine Mediathek an MusicBrainz gesendet?'
    a: 'Nein. MusicBrainz wird nur kontaktiert, wenn du bei einem Song auf Autofill tippst, und gesucht wird nur nach Titel, Interpret und Album dieses Songs.'
published: 2026-12-03
updated: 2026-12-03
---

## Welche Tags kann LMusic bearbeiten?

| Feld | Hinweise |
|---|---|
| Titel, Interpret, Album | Die Grundlagen |
| Albuminterpret | Hält Compilations und Features unter einem Album zusammen |
| Jahr, Genre | Für Sortierung, Genre-Seiten und Statistiken |
| Titel- und CD-Nummer | Bringt die Reihenfolge im Album in Ordnung |
| Komponist | Nützlich für Klassik und Filmmusik |
| Songtext | Einfach oder zeitgenau |
| ReplayGain | Werte für den Lautstärkeausgleich |
| Cover | In die Datei eingebettet |

## Wie schlägt Autofill Tags vor?

Öffne einen Song, tippe auf **Edit song** (Song bearbeiten), dann auf **Autofill**. Es gibt zwei Arten von Vorschlägen.

**From your files** (aus deinen Dateien) funktioniert offline. Es liest den Dateinamen, den Albumordner und die Tags, die benachbarte Titel gemeinsam haben.

**Online** durchsucht MusicBrainz, eine kostenlose und offene Musikdatenbank, und sortiert die Treffer danach, wie gut Titel, Interpret, Album und Länge zu deiner Datei passen. Frontcover kommen aus dem Cover Art Archive. Das braucht kein Konto und keinen API-Schlüssel und wird nur kontaktiert, wenn du auf Autofill tippst.

Wähle einen Treffer, und LMusic listet jedes Feld als *jetzt → neu* auf. Hake die gewünschten an und tippe auf Save (Speichern). Die MusicBrainz-IDs werden ebenfalls in der Datei gespeichert, damit andere Programme die Veröffentlichung erkennen.

## Wie repariere ich eine ganze Mediathek mit schlechten Tags?

**Settings › Library › Library health** listet Songs ohne Cover, Jahr, Albuminterpret oder Genre auf und findet Duplikate. Das Stapel-Autofill füllt dann die leeren Felder in einem Durchgang. Es füllt nur, was leer ist.

Die Anleitung [Fehlende Tags und Cover mit Autofill reparieren](/guides/fix-music-tags-autofill/) führt dich durch die Schritte.

## Und Songs ganz ohne Cover?

Das **Cover-Studio** erzeugt für einen Song ohne Cover ein Muster-Cover in den Farben von LMusic und speichert es in der Datei. Die Cover auf dieser Website sind genauso gezeichnet.

## Warum ist es wichtig, dass Tags in die Datei geschrieben werden?

Tags, die nur in der Datenbank einer App liegen, verschwinden, wenn du die App oder das Handy wechselst. Tags in der Datei reisen mit ihr: auf ein neues Handy, einen Computer, ein Autoradio oder in jeden anderen Player.
