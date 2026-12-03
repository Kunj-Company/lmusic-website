---
title: Correggi tag e copertine mancanti con l'autofill
description: Usa la compilazione automatica di LMusic per sistemare i tag mancanti o sbagliati dai nomi dei file o da MusicBrainz, un brano alla volta o in blocco.
answer: Per sistemare un brano, aprilo in LMusic, tocca Edit song, poi Autofill, scegli un risultato, spunta i campi che vuoi e tocca Save. Per sistemarne molti, apri Settings › Library › Library health e avvia la compilazione in blocco, che riempie solo i tag vuoti e non sostituisce mai un tag che hai già.
time: PT5M
minutes: 5
needs:
  - LMusic sul tuo telefono
  - Una connessione, solo per i risultati online
steps:
  - name: Apri l'editor di tag
    text: Apri il menu del brano e tocca Edit song (modifica brano).
  - name: Tocca Autofill
    text: LMusic elenca le proposte ricavate dai tuoi file (nome del file, cartella e tracce vicine) e, quando sei online, i risultati di MusicBrainz ordinati in base a quanto corrispondono.
  - name: Scegli un risultato
    text: Scegli la proposta che corrisponde alla tua pubblicazione. Se ci sono più versioni, controlla l'album e la durata.
  - name: Scegli i campi
    text: Ogni campo è mostrato come ora → nuovo. Spunta quelli che vuoi cambiare e lascia stare gli altri.
  - name: Salva
    text: Tocca Save (salva). I tag e la copertina vengono scritti nel file audio.
  - name: Sistema il resto in un colpo solo
    text: Apri Settings › Library › Library health per vedere i brani a cui mancano copertina, anno, artista dell'album o genere, e avvia su di loro la compilazione in blocco.
faqs:
  - q: La compilazione in blocco sovrascrive i tag che ho corretto a mano?
    a: No. La compilazione in blocco riempie solo i campi vuoti.
  - q: Perché viene proposto l'album sbagliato?
    a: Molti brani esistono in più pubblicazioni, per esempio un singolo, un album e una compilation. Scegli il risultato con l'album e la durata che corrispondono al tuo file. Se prima compili l'album, l'ordinamento diventa più preciso.
  - q: La compilazione automatica funziona offline?
    a: Le proposte ricavate dai tuoi file sì. I risultati di MusicBrainz e le copertine di Cover Art Archive richiedono una connessione.
related: [tag-editor]
published: 2026-12-03
updated: 2026-12-03
---

## Dai nomi chiari ai file e la compilazione diventa più facile

La compilazione automatica offline capisce gli schemi più comuni:

| Dove | Schema | Letto come |
|---|---|---|
| Nome del file | `01 - Artist - Title` | Traccia, artista, titolo |
| Cartella | `Artist - Album (2019)` | Artista, album, anno |
| Tracce vicine | Stesso artista dell'album su ogni traccia | Artista dell'album |

## Che cosa succede ai brani senza copertina

Se non viene trovata nessuna copertina, **Cover studio** può creare una copertina a motivi e salvarla nel file, così il brano non mostra più un quadrato vuoto.

## È sicuro per i miei file?

Le modifiche ai tag riscrivono il blocco dei tag del file e non toccano l'audio. Se sincronizzi la tua musica con un altro dispositivo, i file modificati verranno sincronizzati di nuovo.
