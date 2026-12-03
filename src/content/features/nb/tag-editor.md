---
track: 4
short: Taggeditor
title: En taggeditor som skriver til filen, med automatisk utfylling
seoTitle: Taggeditor for musikk på Android med autoutfylling
kicker: Tagger
description: Rediger tittel, artist, albumartist, år, komponist, sangtekst, ReplayGain og omslag i MP3-, FLAC- og M4A-filer. Fyll ut fra MusicBrainz eller filnavnene.
answer: Taggeditoren i LMusic lagrer endringene i selve lydfilen, så de overlever en ny mobil eller en annen spiller. Den redigerer tittel, artist, album, albumartist, år, sjanger, spor, plate, komponist, sangtekst, ReplayGain og omslag. Automatisk utfylling foreslår tagger ut fra filnavn og mapper, eller fra MusicBrainz når du ber om det.
accent: '#D98A1F'
art: grid
facts:
  - label: Skriver til filen
    value: 'Ja'
  - label: Formater
    value: MP3, FLAC, M4A/AAC, OGG, Opus, WAV
  - label: Nettkilde
    value: MusicBrainz
  - label: Konto eller API-nøkkel
    value: Ingen
points:
  - Tolv felt, blant annet albumartist, år, komponist og ReplayGain.
  - Automatisk utfylling fra filnavn og mapper, uten tilkobling.
  - Treff fra MusicBrainz rangert etter tittel, artist, album og lengde.
  - Se hvert felt som nå → nytt, og kryss bare av for det du vil ha.
faqs:
  - q: Kan LMusic redigere musikktagger?
    a: Ja. LMusic redigerer tittel, artist, album, albumartist, år, sjanger, spornummer, platenummer, komponist, sangtekst, ReplayGain og innebygd omslag, og skriver dem til lydfilen.
  - q: Hvilke filformater kan taggeditoren skrive til?
    a: MP3, FLAC og M4A/AAC, pluss OGG, Opus og WAV.
  - q: Hvordan fungerer automatisk utfylling uten internett?
    a: Den leser filnavnet (for eksempel «01 - Artist - Title»), navnet på albummappen (for eksempel «Artist - Album (2019)») og det de andre sporene i samme mappe er enige om, og foreslår tagger ut fra det.
  - q: Overskriver automatisk utfylling taggene jeg allerede har?
    a: Bare feltene du krysser av for. Hvert forslag vises med nåværende verdi og ny verdi side om side. Automatisk utfylling for mange sanger i Library health fyller bare tomme felt og erstatter aldri en tagg du allerede har.
  - q: Sendes biblioteket mitt til MusicBrainz?
    a: Nei. MusicBrainz kontaktes bare når du trykker på Autofill for en sang, og det søkes bare på tittelen, artisten og albumet til den sangen.
published: 2026-12-03
updated: 2026-12-03
---

## Hvilke tagger kan LMusic redigere?

| Felt | Merknad |
|---|---|
| Tittel, artist, album | Det grunnleggende |
| Albumartist | Holder samlealbum og gjesteartister samlet under ett album |
| År, sjanger | Brukes til sortering, sjangersider og statistikk |
| Spor- og platenummer | Retter rekkefølgen på albumet |
| Komponist | Nyttig for klassisk musikk og filmmusikk |
| Sangtekst | Ren eller tidsstemt |
| ReplayGain | Verdier for utjevning av lydstyrke |
| Omslag | Innebygd i filen |

## Hvordan foreslår automatisk utfylling tagger?

Åpne en sang, trykk på **Edit song** (rediger sang) og deretter **Autofill** (fyll ut automatisk). Det finnes to typer forslag.

**Fra filene dine** virker uten nett. Den leser filnavnet, albummappen og taggene som nabosporene har felles.

**På nett** søker i MusicBrainz, en gratis og åpen musikkdatabase, og rangerer treffene etter hvor godt tittel, artist, album og varighet passer med filen din. Forsideomslag kommer fra Cover Art Archive. Det trengs ingen konto og ingen API-nøkkel, og tjenesten kontaktes bare når du trykker på Autofill.

Velg et treff, så viser LMusic hvert felt som *nå → nytt*. Kryss av for de du vil ha, og trykk på Save (lagre). MusicBrainz-ID-ene lagres også i filen, så andre verktøy kan kjenne igjen utgivelsen.

## Hvordan retter jeg et helt bibliotek med dårlige tagger?

**Settings › Library › Library health** viser sanger som mangler omslag, år, albumartist eller sjanger, og finner duplikater. Automatisk utfylling for mange sanger fyller så de tomme feltene i én omgang. Den fyller bare det som er tomt.

Veiledningen [Fiks manglende tagger og omslag med autoutfylling](/guides/fix-music-tags-autofill/) viser hvordan.

## Hva med sanger helt uten omslag?

**Cover studio** lager et mønsteromslag i LMusics farger for en sang uten omslag og lagrer det i filen. Omslagene på dette nettstedet er tegnet på samme måte.

## Hvorfor er det viktig at taggene skrives til filen?

Tagger som bare ligger i databasen til en app, forsvinner når du bytter app eller mobil. Tagger i filen følger med den: til en ny mobil, en datamaskin, et bilstereoanlegg eller en hvilken som helst annen spiller.
