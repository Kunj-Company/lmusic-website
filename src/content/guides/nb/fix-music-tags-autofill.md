---
title: Fiks manglende tagger og omslag med autoutfylling
description: Bruk automatisk utfylling i LMusic til å rette manglende eller feil musikktagger fra filnavn eller MusicBrainz, én sang om gangen eller i hele biblioteket.
answer: For å rette én sang åpner du den i LMusic, trykker på Edit song og deretter Autofill, velger et treff, krysser av for feltene du vil ha, og trykker på Save. For å rette mange åpner du Settings › Library › Library health og kjører automatisk utfylling for mange sanger. Den fyller bare tomme tagger og erstatter aldri en tagg du allerede har.
time: PT5M
minutes: 5
needs:
  - LMusic på mobilen din
  - En tilkobling, bare for treff fra nett
steps:
  - name: Åpne taggeditoren
    text: Åpne menyen til sangen og trykk på Edit song (rediger sang).
  - name: Trykk på Autofill
    text: LMusic viser forslag fra filene dine (filnavn, mappe og nabospor) og, når du er på nett, treff fra MusicBrainz rangert etter hvor godt de passer.
  - name: Velg et treff
    text: Velg forslaget som stemmer med utgivelsen din. Sjekk albumet og lengden hvis det finnes flere versjoner.
  - name: Velg feltene
    text: Hvert felt vises som nå → nytt. Kryss av for de du vil endre, og la resten stå.
  - name: Lagre
    text: Trykk på Save. Taggene og omslaget skrives til lydfilen.
  - name: Rett resten i én omgang
    text: Åpne Settings › Library › Library health for å se sanger som mangler omslag, år, albumartist eller sjanger, og kjør automatisk utfylling for alle.
faqs:
  - q: Overskriver utfylling for mange sanger tagger jeg har rettet for hånd?
    a: Nei. Den fyller bare felt som er tomme.
  - q: Hvorfor foreslås feil album?
    a: Mange sanger finnes på flere utgivelser, for eksempel en singel, et album og et samlealbum. Velg treffet der album og lengde passer med filen din. Fyller du inn albumet først, blir rangeringen mer treffsikker.
  - q: Virker automatisk utfylling uten nett?
    a: Forslagene fra filene dine gjør det. Treff fra MusicBrainz og omslag fra Cover Art Archive krever tilkobling.
related: [tag-editor]
published: 2026-12-03
updated: 2026-12-03
---

## Gi filene gode navn, så blir utfyllingen enklere

Automatisk utfylling uten nett forstår vanlige mønstre:

| Hvor | Mønster | Leses som |
|---|---|---|
| Filnavn | `01 - Artist - Title` | Spor, artist, tittel |
| Mappe | `Artist - Album (2019)` | Artist, album, år |
| Nabospor | Samme albumartist på alle spor | Albumartist |

## Hva skjer med sanger uten omslag

Hvis det ikke finnes noe omslag, kan **Cover studio** lage et mønsteromslag og lagre det i filen, så sangen ikke lenger vises med en tom rute.

## Er det trygt for filene mine?

Taggendringer skriver om taggblokken i filen og lar lyden være urørt. Hvis du synkroniserer musikken med en annen enhet, blir de endrede filene synkronisert på nytt.
