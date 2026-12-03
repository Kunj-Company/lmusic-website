---
track: 3
short: Synchronisierte Songtexte
title: 'Synchronisierte Songtexte, die dem Song folgen und für dich gefunden werden'
seoTitle: Synchronisierte Songtexte im Player für Android
kicker: Songtexte
description: 'LMusic zeigt zeitsynchrone Songtexte aus der Datei, aus einer .lrc daneben oder per kostenloser Suche bei LRCLIB. In deine Audiodateien wird nichts geschrieben.'
answer: 'LMusic zeigt Songtexte Zeile für Zeile im Takt des Songs. Es nutzt zeitgenaue Songtexte, die der Song schon hat (in der App gespeichert, in die Datei eingebettet oder als .lrc-Datei daneben). Gibt es keine, schlägt es den Song bei LRCLIB nach, einer kostenlosen Songtext-Datenbank. Die Suche ist standardmäßig an und lässt sich abschalten.'
accent: '#E0457B'
art: lines
facts:
  - label: Zeitgenaue Songtexte
    value: 'Ja'
  - label: Online-Quelle
    value: LRCLIB
  - label: Liest .lrc-Dateien
    value: 'Ja'
  - label: Ändert deine Dateien
    value: 'Nein'
points:
  - 'Songtexte Zeile für Zeile, die mit dem Song mitlaufen.'
  - 'Nutzt zuerst eingebettete Songtexte und .lrc-Dateien, ohne online zu gehen.'
  - 'Findet fehlende synchronisierte Songtexte bei LRCLIB, während der Song läuft.'
  - 'Ersetzt nie Songtexte, die du eingetippt oder importiert hast.'
faqs:
  - q: 'Zeigt LMusic synchronisierte Songtexte?'
    a: 'Ja. LMusic zeigt zeitsynchrone Songtexte und hebt die aktuelle Zeile hervor. Es liest sie aus den Tags der Datei oder aus einer .lrc-Datei mit demselben Namen und kann fehlende online nachschlagen.'
  - q: 'Woher bekommt LMusic die Songtexte?'
    a: 'Zuerst aus dem, was der Song schon hat: Songtexte, die in der App gespeichert sind, in die Datei eingebettete Songtexte oder eine .lrc-Datei daneben. Ist nichts davon zeitgenau, fragt es LRCLIB, eine kostenlose und offene Songtext-Datenbank, nach dem Song, der gerade läuft.'
  - q: 'Kann ich verhindern, dass LMusic Songtexte online sucht?'
    a: 'Ja. Schalte „Find synced lyrics online“ unter Settings › Lyrics aus. LMusic nutzt dann nur die Songtexte, die schon auf deinem Handy sind.'
  - q: 'Schreibt LMusic Songtexte in meine Musikdateien?'
    a: 'Nicht von selbst. Online gefundene Songtexte werden in der Datenbank der App gespeichert und sind deshalb in Backups enthalten. In die Audiodatei oder daneben wird nichts geschrieben. Der Tag-Editor schreibt Songtexte nur dann in eine Datei, wenn du das willst.'
published: 2026-12-03
updated: 2026-12-03
---

## Wie findet LMusic synchronisierte Songtexte?

Es geht die Quellen in fester Reihenfolge durch und hört bei der ersten auf, die zeitgenaue Zeilen hat:

1. Songtexte, die in LMusic schon für den Song gespeichert sind.
2. Songtexte, die in die Tags der Audiodatei eingebettet sind.
3. Eine `.lrc`-Datei neben der Audiodatei.
4. Eine Online-Suche bei LRCLIB, für den Song, der gerade läuft.

Die Online-Suche probiert zuerst genau Titel, Interpret und Album, dann ohne Album, dann eine freie Suche. Sie zieht zeitgenaue Songtexte einfachen vor und verwirft Ergebnisse, deren Länge nicht zu deiner Datei passt. So bekommt eine Live-Version nicht die Zeiten der Studioversion.

## Was wird gesendet, wenn Songtexte gesucht werden?

Nur das, was nötig ist, um den Song zu finden: Titel, Interpret, Album und Länge. Kein Konto, keine Geräte-ID und kein Hörverlauf werden gesendet. Gesucht wird nur für den einen Song, der gerade läuft. LMusic gleicht nie deine ganze Mediathek mit dem Dienst ab.

## Was ist, wenn kein Songtext gefunden wird?

LMusic merkt sich drei Tage lang, dass nichts gefunden wurde, und sieben Tage lang, dass nur einfacher Text gefunden wurde. Danach sucht es noch einmal. Suchen, die scheiterten, weil du offline warst, werden nicht gemerkt. Sie werden wiederholt, wenn der Song das nächste Mal läuft.

## Kann ich Songtexte selbst hinzufügen oder korrigieren?

Ja. Du kannst Songtexte im Tag-Editor eintippen oder einfügen oder eine `.lrc`-Datei importieren. Songtexte, die du selbst eingegeben hast, werden nie durch ein Online-Ergebnis ersetzt. Wenn du Online-Ergebnisse auch dann bevorzugst, wenn die Datei Songtexte hat, stell die Quellenpriorität auf **Online first** (online zuerst).

## Funktionieren Songtexte bei gestreamten Songs?

Ja. Songs, die du streamst, werden genauso nachgeschlagen. Sie haben keine Datei auf dem Handy. Die Schritte mit eingebetteten Songtexten und `.lrc` entfallen deshalb.
