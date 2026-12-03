---
title: Fehlende Tags und Cover mit Autofill reparieren
description: 'Repariere mit Autofill in LMusic fehlende oder falsche Musik-Tags aus Dateinamen oder MusicBrainz, einzeln oder in der ganzen Mediathek mit Library health.'
answer: 'Für einen einzelnen Song öffnest du ihn in LMusic, tippst auf Edit song (Song bearbeiten), dann auf Autofill, wählst einen Treffer, hakst die gewünschten Felder an und tippst auf Save (Speichern). Für viele Songs öffnest du Settings › Library › Library health und startest das Stapel-Autofill. Es füllt nur leere Tags und ersetzt nie einen Tag, den du schon hast.'
time: PT5M
minutes: 5
needs:
  - LMusic auf deinem Handy
  - 'Eine Verbindung, nur für Online-Treffer'
steps:
  - name: Tag-Editor öffnen
    text: 'Öffne das Menü des Songs und tippe auf Edit song.'
  - name: Auf Autofill tippen
    text: 'LMusic listet Vorschläge aus deinen Dateien auf (Dateiname, Ordner und benachbarte Titel). Wenn du online bist, kommen Treffer von MusicBrainz dazu, sortiert danach, wie gut sie passen.'
  - name: Treffer wählen
    text: 'Wähle den Vorschlag, der zu deiner Veröffentlichung passt. Prüfe Album und Länge, wenn es mehrere Versionen gibt.'
  - name: Felder wählen
    text: 'Jedes Feld wird als jetzt → neu angezeigt. Hake die an, die du ändern willst, und lass den Rest.'
  - name: Speichern
    text: 'Tippe auf Save. Tags und Cover werden in die Audiodatei geschrieben.'
  - name: Den Rest in einem Durchgang reparieren
    text: 'Öffne Settings › Library › Library health. Dort siehst du Songs ohne Cover, Jahr, Albuminterpret oder Genre und kannst das Stapel-Autofill darauf anwenden.'
faqs:
  - q: 'Überschreibt das Stapel-Autofill Tags, die ich von Hand korrigiert habe?'
    a: 'Nein. Das Stapel-Autofill füllt nur Felder, die leer sind.'
  - q: 'Warum wird das falsche Album vorgeschlagen?'
    a: 'Viele Songs gibt es auf mehreren Veröffentlichungen, etwa als Single, auf einem Album und auf einer Compilation. Wähle den Treffer, dessen Album und Länge zu deiner Datei passen. Wenn du zuerst das Album einträgst, wird die Reihenfolge genauer.'
  - q: 'Funktioniert Autofill offline?'
    a: 'Die Vorschläge aus deinen Dateien ja. Treffer von MusicBrainz und Cover aus dem Cover Art Archive brauchen eine Verbindung.'
related: [tag-editor]
published: 2026-12-03
updated: 2026-12-03
---

## Mit guten Dateinamen wird Autofill einfacher

Das Offline-Autofill versteht gängige Muster:

| Wo | Muster | Gelesen als |
|---|---|---|
| Dateiname | `01 - Artist - Title` | Titelnummer, Interpret, Titel |
| Ordner | `Artist - Album (2019)` | Interpret, Album, Jahr |
| Benachbarte Titel | Derselbe Albuminterpret bei jedem Titel | Albuminterpret |

## Was mit Songs ohne Cover passiert

Wenn kein Cover gefunden wird, kann das **Cover-Studio** ein Muster-Cover erzeugen und in der Datei speichern. Dann zeigt der Song kein leeres Quadrat mehr.

## Ist das sicher für meine Dateien?

Tag-Änderungen schreiben den Tag-Block der Datei neu und lassen den Ton unberührt. Wenn du deine Musik mit einem anderen Gerät synchronisierst, werden die geänderten Dateien noch einmal synchronisiert.
