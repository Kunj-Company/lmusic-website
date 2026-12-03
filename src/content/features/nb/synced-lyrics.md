---
track: 3
short: Synkroniserte sangtekster
title: Synkroniserte sangtekster som følger sangen, funnet for deg
seoTitle: Synkroniserte sangtekster på Android
kicker: Sangtekster
description: LMusic viser tidssynkroniserte sangtekster fra filen, fra en .lrc-fil ved siden av eller fra et gratis oppslag på LRCLIB. Ingenting skrives til lydfilene dine.
answer: LMusic viser sangteksten linje for linje i takt med sangen. Den bruker tidsstemt tekst som sangen allerede har (lagret i appen, innebygd i filen eller i en .lrc-fil ved siden av). Finnes det ingen, slår den opp sangen på LRCLIB, en gratis sangtekstdatabase. Oppslaget er på som standard og kan slås av.
accent: '#E0457B'
art: lines
facts:
  - label: Tidsstemte sangtekster
    value: 'Ja'
  - label: Nettkilde
    value: LRCLIB
  - label: Leser .lrc-filer
    value: 'Ja'
  - label: Endrer filene dine
    value: 'Nei'
points:
  - Sangtekster linje for linje som ruller med sangen.
  - Bruker innebygde tekster og .lrc-filer først, uten å gå på nett.
  - Finner manglende synkroniserte sangtekster på LRCLIB mens sangen spiller.
  - Erstatter aldri tekster du har skrevet inn eller importert.
faqs:
  - q: Viser LMusic synkroniserte sangtekster?
    a: Ja. LMusic viser tidssynkroniserte sangtekster og markerer linjen som synges. Den leser dem fra filens tagger eller fra en .lrc-fil med samme navn, og kan slå opp manglende tekster på nett.
  - q: Hvor henter LMusic sangtekster fra?
    a: Først fra det sangen allerede har, altså tekst lagret i appen, tekst innebygd i filen eller en .lrc-fil ved siden av. Hvis ingen av dem er tidsstemt, spør den LRCLIB, en gratis og åpen sangtekstdatabase, om sangen som spilles.
  - q: Kan jeg hindre LMusic i å slå opp sangtekster på nett?
    a: Ja. Slå av «Find synced lyrics online» (finn synkroniserte sangtekster på nett) i Settings › Lyrics. Da bruker LMusic bare tekstene som allerede ligger på mobilen.
  - q: Skriver LMusic sangtekster inn i musikkfilene mine?
    a: Ikke av seg selv. Tekster funnet på nett lagres i appens database, så de er med i sikkerhetskopier, og ingenting skrives til lydfilen eller ved siden av den. Taggeditoren skriver bare tekst til en fil når du ber om det.
published: 2026-12-03
updated: 2026-12-03
---

## Hvordan finner LMusic synkroniserte sangtekster?

Den går gjennom kildene i fast rekkefølge og stopper ved den første som har tidsstemte linjer:

1. Tekst som allerede er lagret for sangen i LMusic.
2. Tekst som er innebygd i lydfilens tagger.
3. En `.lrc`-fil ved siden av lydfilen.
4. Et oppslag på nett hos LRCLIB, for sangen som spilles.

Oppslaget på nett prøver først nøyaktig tittel, artist og album, deretter uten album, deretter et søk. Det foretrekker tidsstemt tekst framfor ren tekst og forkaster treff der lengden ikke stemmer med filen din. Slik får ikke en liveversjon tidene fra studioversjonen.

## Hva sendes når sangtekster slås opp?

Bare det som trengs for å finne sangen: tittel, artist, album og lengde. Ingen konto, enhets-ID eller lyttehistorikk sendes. Oppslaget gjelder den ene sangen som spilles. LMusic sjekker aldri hele biblioteket ditt mot tjenesten.

## Hva om det ikke finnes noen sangtekst?

LMusic husker i tre dager at ingenting ble funnet, og i sju dager at bare ren tekst ble funnet. Så ser den igjen. Oppslag som mislyktes fordi du var uten nett, huskes ikke, så de prøves på nytt neste gang sangen spilles.

## Kan jeg legge til eller rette sangtekster selv?

Ja. Du kan skrive eller lime inn tekst i taggeditoren, eller importere en `.lrc`-fil. Tekst du har lagt inn selv, erstattes aldri av et treff fra nett. Hvis du foretrekker treff fra nett selv når filen har tekst, setter du kildeprioriteten til **Online first** (nett først).

## Virker sangtekster for strømmede sanger?

Ja. Sanger du strømmer, slås opp på samme måte. De har ingen fil på mobilen, så stegene med innebygd tekst og `.lrc` hoppes over.
