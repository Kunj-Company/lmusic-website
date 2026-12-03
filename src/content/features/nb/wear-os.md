---
track: 7
short: På håndleddet
title: En musikkspiller for Wear OS som virker uten mobilen
seoTitle: Wear OS-musikkspiller som virker uten mobilen
kicker: Klokke
description: LMusic for Wear OS spiller musikk lagret på klokken, søker og strømmer på egen hånd, lagrer spillelister offline og flytter avspillingen til og fra mobilen.
answer: LMusic har en Wear OS-app som er nyttig også når mobilen ikke er der. Den spiller sanger som er lagret på klokken, søker først på klokken og deretter på mobilen, kan strømme over klokkens egen tilkobling og flytter avspillingen mellom klokke og mobil på samme sted i sangen. Den kjører på Wear OS 2 og nyere, på runde og firkantede skjermer.
accent: '#3B82F6'
art: orbit
facts:
  - label: Wear OS
    value: 2 og nyere
  - label: Skjermer
    value: Runde og firkantede
  - label: Virker uten mobil
    value: 'Ja'
  - label: Ramme og krone
    value: Ett element per klikk
points:
  - Lagre spillelister på klokken og spill dem uten nett.
  - Søket finner sanger på klokken først, deretter på mobilen.
  - Flytt avspillingen mellom klokke og mobil på samme sted i sangen.
  - Den dreibare rammen eller kronen flytter ett element per klikk.
faqs:
  - q: Har LMusic en app for Wear OS?
    a: Ja. LMusic har en klokkeapp for Wear OS 2 og nyere som virker på runde og firkantede skjermer. Den er testet på en Samsung Galaxy Watch5 Pro.
  - q: Kan jeg spille musikk på klokken uten mobilen?
    a: Ja. Sanger og spillelister som er lagret på klokken, spilles uten mobilen i nærheten, gjennom Bluetooth-hodetelefoner som er paret med klokken. Klokken kan også søke og strømme over sin egen tilkobling.
  - q: Hvordan får jeg musikk over på klokken?
    a: Bruk «Send to watch» (send til klokken) på en sang i mobilappen, eller lagre en spilleliste på klokken fra klokkeappen. Sangene i spillelisten overføres én om gangen og kan deretter spilles uten nett.
  - q: Kan jeg flytte avspillingen fra klokken til mobilen?
    a: Ja. Output-skjermen på klokken bytter mellom klokke og mobil. Avspillingen fortsetter på samme sted med samme kø, også for strømmede sanger.
  - q: Tapper strømming på klokken batteriet?
    a: Strømming bruker mer strøm enn å spille lagrede sanger, fordi klokken slår på Wi-Fi mens en strøm spilles, og slipper det 15 sekunder etter at du setter på pause. Lagrede sanger slår aldri på Wi-Fi.
published: 2026-12-03
updated: 2026-12-03
---

## Hva kan klokkeappen til LMusic gjøre uten mobilen?

- Spille sanger og spillelister som er lagret på klokken.
- Søke i sangene på klokken.
- Søke og strømme fra nettkilder over Wi-Fi eller mobildata, når du trykker på brikken til en kilde.
- Styre volum, spoling og hopp med rammen, kronen og knappene.

Når mobilen er tilkoblet, dekker søket også biblioteket på mobilen, og klokken kan styre det mobilen spiller.

## Hvordan fungerer det å lagre en spilleliste på klokken?

Klokken lagrer spillelisten og henter sangene fra mobilen én overføring om gangen, så en lang spilleliste ikke overbelaster forbindelsen. Mobilen merker hvilke sanger som kan lagres, og hver overføring sjekker filen på nytt før den kopieres. Når sangene ligger på klokken, kan spillelisten spilles med mobilen slått av.

Stegene står i veiledningen [Lagre en spilleliste på klokken](/guides/save-playlist-to-watch/).

## Hvordan flyttes avspillingen mellom klokke og mobil?

Åpne **Output**-skjermen på klokken og velg den andre enheten. Går du til mobilen, sendes klokkens kø og posisjon, og mobilen fortsetter derfra. Går du til klokken, spilles klokkens egen kopi av sangen hvis den har en. Er det en strømmet sang, strømmes den, og ellers ber klokken mobilen om en midlertidig kopi.

## Hvordan fungerer strømming på en klokke?

En klokke som er koblet til en mobil, når vanligvis internett gjennom mobilens Bluetooth-forbindelse, og den er for treg til jevn lyd. Mens en strøm skal spilles, ber derfor LMusic Wear OS om Wi-Fi, venter opptil 4 sekunder på det, bufrer opptil 3 minutter framover og prøver nettverksfeil på nytt tre ganger per sang. Hvis bare Bluetooth-forbindelsen er tilgjengelig, går den ned til lavere kvalitet.

## Hvordan er den bygd for batteritid?

Jevn avspilling har ingen animasjoner som går hele tiden. Framdriftsringen oppdateres én gang i sekundet, og posisjonsoppdateringene stopper når spillersiden er skjult eller klokken går i hvilemodus. Lyden fortsetter med skjermen av.

## Hvordan oppfører rammen og kronen seg?

Hver side har én eier av dreieinndata, og hvert klikk flytter nøyaktig ett element på Galaxy-rammer. På spillersiden endrer rammen volumet, og i lister ruller den. Du kan prøve det på klokken på [forsiden](/#track-7).
