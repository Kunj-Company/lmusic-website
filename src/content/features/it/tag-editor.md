---
track: 4
short: Editor di tag
title: Un editor di tag che scrive nel file, con compilazione automatica
seoTitle: Editor di tag musicali per Android con autofill
kicker: Tag
description: Modifica titolo, artista, anno, compositore, testo, ReplayGain e copertina nei file MP3, FLAC e M4A. Compila i tag da MusicBrainz o dai nomi dei file.
answer: L'editor di tag di LMusic salva le modifiche dentro il file audio, quindi restano anche su un telefono nuovo o in un altro lettore. Modifica titolo, artista, album, artista dell'album, anno, genere, traccia, disco, compositore, testo, ReplayGain e copertina. La compilazione automatica propone i tag a partire dai nomi di file e cartelle, oppure da MusicBrainz quando lo chiedi.
accent: '#D98A1F'
art: grid
facts:
  - label: Scrive nel file
    value: 'Sì'
  - label: Formati
    value: MP3, FLAC, M4A/AAC, OGG, Opus, WAV
  - label: Fonte online
    value: MusicBrainz
  - label: Account o chiave API
    value: Nessuno
points:
  - Dodici campi, compresi artista dell'album, anno, compositore e ReplayGain.
  - Compilazione automatica da nomi di file e cartelle, senza connessione.
  - Risultati di MusicBrainz ordinati per titolo, artista, album e durata.
  - Vedi ogni campo come ora → nuovo e spunti solo ciò che vuoi.
faqs:
  - q: LMusic può modificare i tag musicali?
    a: Sì. LMusic modifica titolo, artista, album, artista dell'album, anno, genere, numero di traccia, numero di disco, compositore, testo, ReplayGain e copertina incorporata, e li scrive nel file audio.
  - q: In quali formati di file può scrivere l'editor di tag?
    a: MP3, FLAC e M4A/AAC, più OGG, Opus e WAV.
  - q: Come funziona la compilazione automatica senza internet?
    a: Legge il nome del file (per esempio "01 - Artist - Title"), il nome della cartella dell'album (per esempio "Artist - Album (2019)") e ciò su cui concordano le altre tracce della stessa cartella, e da lì propone i tag.
  - q: La compilazione automatica sovrascrive i tag che ho già?
    a: Solo i campi che spunti. Ogni proposta mostra il valore attuale e quello nuovo, uno accanto all'altro. La compilazione in blocco di Library health riempie solo i campi vuoti e non sostituisce mai un tag che hai già.
  - q: La mia libreria viene inviata a MusicBrainz?
    a: No. MusicBrainz viene contattato solo quando tocchi Autofill su un brano, e vengono cercati solo titolo, artista e album di quel brano.
published: 2026-12-03
updated: 2026-12-03
---

## Quali tag può modificare LMusic?

| Campo | Note |
|---|---|
| Titolo, artista, album | Le basi |
| Artista dell'album | Tiene compilation e collaborazioni sotto un unico album |
| Anno, genere | Usati per l'ordinamento, le pagine dei generi e le statistiche |
| Numero di traccia e di disco | Sistema l'ordine dell'album |
| Compositore | Utile per la musica classica e le colonne sonore |
| Testo | Semplice o con i tempi |
| ReplayGain | Valori per livellare il volume |
| Copertina | Incorporata nel file |

## Come propone i tag la compilazione automatica?

Apri un brano, tocca **Edit song** (modifica brano), poi **Autofill**. Le proposte sono di due tipi.

**Dai tuoi file** funziona offline. Legge il nome del file, la cartella dell'album e i tag che le tracce vicine hanno in comune.

**Online** cerca su MusicBrainz, un database musicale gratuito e aperto, e ordina i risultati in base a quanto titolo, artista, album e durata corrispondono al tuo file. Le copertine arrivano da Cover Art Archive. Non servono account né chiavi API, e il servizio viene contattato solo quando tocchi Autofill.

Scegli un risultato e LMusic elenca ogni campo come *ora → nuovo*. Spunta quelli che vuoi e tocca Save (salva). Nel file vengono salvati anche gli ID di MusicBrainz, così altri programmi possono riconoscere la pubblicazione.

## Come sistemo un'intera libreria di tag sbagliati?

**Settings › Library › Library health** elenca i brani a cui mancano copertina, anno, artista dell'album o genere, e trova i duplicati. La compilazione in blocco riempie poi i campi vuoti in una sola passata. Riempie solo ciò che è vuoto.

La guida [Correggi tag e copertine mancanti con l'autofill](/guides/fix-music-tags-autofill/) ti accompagna passo passo.

## E i brani senza nessuna copertina?

**Cover studio** crea una copertina a motivi nei colori di LMusic per un brano senza immagine e la salva nel file. Le copertine di questo sito sono disegnate allo stesso modo.

## Perché conta che i tag siano scritti nel file?

I tag tenuti solo nel database di un'app spariscono quando cambi app o telefono. I tag nel file viaggiano con lui: su un telefono nuovo, un computer, un'autoradio o qualsiasi altro lettore.
