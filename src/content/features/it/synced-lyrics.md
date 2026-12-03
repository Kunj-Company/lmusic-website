---
track: 3
short: Testi sincronizzati
title: Testi sincronizzati che seguono il brano, trovati per te
seoTitle: Testi sincronizzati nel lettore per Android
kicker: Testi
description: LMusic mostra i testi sincronizzati presi dal file, da un .lrc accanto o da una ricerca online gratuita su LRCLIB. Nei tuoi file audio non scrive nulla.
answer: LMusic mostra il testo riga per riga, a tempo con il brano. Usa i testi con i tempi che il brano ha già (salvati nell'app, incorporati nel file o in un file .lrc accanto) e, quando non ce ne sono, cerca il brano su LRCLIB, un database gratuito di testi. La ricerca è attiva all'inizio e si può disattivare.
accent: '#E0457B'
art: lines
facts:
  - label: Testi con i tempi
    value: 'Sì'
  - label: Fonte online
    value: LRCLIB
  - label: Legge i file .lrc
    value: 'Sì'
  - label: Modifica i tuoi file
    value: 'No'
points:
  - Testi riga per riga che scorrono con il brano.
  - Usa prima i testi incorporati e i file .lrc, senza andare online.
  - Trova su LRCLIB i testi sincronizzati mancanti mentre il brano suona.
  - Non sostituisce mai i testi che hai scritto o importato tu.
faqs:
  - q: LMusic mostra i testi sincronizzati?
    a: Sì. LMusic mostra i testi sincronizzati ed evidenzia la riga in corso. Li legge dai tag del file o da un file .lrc con lo stesso nome, e può cercare online quelli mancanti.
  - q: Da dove prende i testi LMusic?
    a: Prima da ciò che il brano ha già, cioè testi salvati nell'app, testi incorporati nel file o un file .lrc accanto. Se nessuno di questi ha i tempi, chiede il testo del brano in riproduzione a LRCLIB, un database di testi gratuito e aperto.
  - q: Posso impedire a LMusic di cercare i testi online?
    a: Sì. Disattiva "Find synced lyrics online" (trova online i testi sincronizzati) in Settings › Lyrics. LMusic userà solo i testi già presenti sul telefono.
  - q: LMusic scrive i testi nei miei file musicali?
    a: Non di sua iniziativa. I testi trovati online vengono salvati nel database dell'app, quindi rientrano nei backup, e niente viene scritto nel file audio o accanto. L'editor di tag scrive il testo in un file solo quando glielo chiedi.
published: 2026-12-03
updated: 2026-12-03
---

## Come trova LMusic i testi sincronizzati?

Passa in rassegna le fonti in un ordine fisso e si ferma alla prima che ha righe con i tempi:

1. Il testo già salvato per il brano in LMusic.
2. Il testo incorporato nei tag del file audio.
3. Un file `.lrc` accanto al file audio.
4. Una ricerca online su LRCLIB, per il brano in riproduzione.

La ricerca online prova prima con titolo, artista e album esatti, poi senza l'album, poi con una ricerca libera. Preferisce i testi con i tempi a quelli semplici e scarta i risultati la cui durata non corrisponde al tuo file, così una versione dal vivo non riceve i tempi di quella in studio.

## Che cosa viene inviato quando si cerca un testo?

Solo ciò che serve per trovare il brano: titolo, artista, album e durata. Non vengono inviati account, ID del dispositivo o cronologia di ascolto. La ricerca riguarda solo il brano in riproduzione; LMusic non confronta mai tutta la tua libreria con il servizio.

## E se non viene trovato nessun testo?

LMusic ricorda per tre giorni che non è stato trovato nulla, e per sette che è stato trovato solo testo semplice, poi cerca di nuovo. Le ricerche fallite perché eri offline non vengono ricordate, quindi vengono ripetute la volta successiva che il brano suona.

## Posso aggiungere o correggere i testi da solo?

Sì. Puoi scrivere o incollare il testo nell'editor di tag, oppure importare un file `.lrc`. I testi che hai inserito tu non vengono mai sostituiti da un risultato online. Se preferisci i risultati online anche quando il file ha già un testo, imposta la priorità delle fonti su **Online first** (prima online).

## I testi funzionano per i brani in streaming?

Sì. I brani che ascolti in streaming vengono cercati allo stesso modo. Non hanno un file sul telefono, quindi i passaggi del testo incorporato e del `.lrc` vengono saltati.
