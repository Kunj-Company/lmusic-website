---
track: 7
short: Al polso
title: Un lettore musicale per Wear OS che funziona senza telefono
seoTitle: Lettore musicale per Wear OS, anche senza telefono
kicker: Orologio
description: LMusic per Wear OS riproduce la musica salvata sull'orologio, cerca e fa streaming da solo, salva le playlist offline e passa l'ascolto al telefono e viceversa.
answer: LMusic ha un'app per Wear OS che resta utile anche quando il telefono non c'è. Riproduce i brani salvati sull'orologio, cerca prima sull'orologio e poi sul telefono, può fare streaming con la connessione dell'orologio e passa la riproduzione tra orologio e telefono dallo stesso punto. Funziona su Wear OS 2 e successivi, con schermi rotondi e quadrati.
accent: '#3B82F6'
art: orbit
facts:
  - label: Wear OS
    value: 2 e successivi
  - label: Schermi
    value: Rotondi e quadrati
  - label: Funziona senza telefono
    value: 'Sì'
  - label: Ghiera e corona
    value: Un elemento per scatto
points:
  - Salva le playlist sull'orologio e ascoltale offline.
  - La ricerca trova prima i brani sull'orologio, poi quelli sul telefono.
  - Passa la riproduzione tra orologio e telefono dallo stesso punto.
  - La ghiera girevole o la corona spostano di un elemento per scatto.
faqs:
  - q: LMusic ha un'app per Wear OS?
    a: Sì. LMusic comprende un'app per orologi con Wear OS 2 e successivi, che funziona su schermi rotondi e quadrati. È testata su un Samsung Galaxy Watch5 Pro.
  - q: Posso ascoltare musica dall'orologio senza il telefono?
    a: Sì. I brani e le playlist salvati sull'orologio suonano senza telefono nei paraggi, con cuffie Bluetooth associate all'orologio. L'orologio può anche cercare e fare streaming con la propria connessione.
  - q: Come metto la musica sull'orologio?
    a: Nell'app del telefono usa "Send to watch" (invia all'orologio) su un brano, oppure salva una playlist sull'orologio dall'app dell'orologio. I brani della playlist vengono trasferiti uno alla volta e poi suonano offline.
  - q: Posso spostare la riproduzione dall'orologio al telefono?
    a: Sì. La schermata Output dell'orologio passa da orologio a telefono e viceversa. La riproduzione continua dallo stesso punto e con la stessa coda, brani in streaming compresi.
  - q: Lo streaming sull'orologio scarica la batteria?
    a: Lo streaming consuma più energia dei brani salvati, perché l'orologio accende il Wi-Fi mentre uno streaming suona e lo rilascia 15 secondi dopo la pausa. I brani salvati non accendono mai il Wi-Fi.
published: 2026-12-03
updated: 2026-12-03
---

## Che cosa sa fare l'app LMusic per l'orologio senza il telefono?

- Riprodurre i brani e le playlist salvati sull'orologio.
- Cercare tra i brani sull'orologio.
- Cercare e fare streaming da fonti online via Wi-Fi o rete mobile, quando tocchi il chip di una fonte.
- Regolare il volume, andare avanti e indietro nel brano e cambiare brano con ghiera, corona e pulsanti.

Con il telefono collegato, la ricerca copre anche la libreria del telefono e l'orologio può comandare ciò che il telefono riproduce.

## Come funziona il salvataggio di una playlist sull'orologio?

L'orologio memorizza la playlist e recupera i brani dal telefono un trasferimento alla volta, così una playlist lunga non intasa la connessione. Il telefono indica quali brani si possono salvare, e ogni trasferimento ricontrolla il file prima di copiarlo. Quando i brani sono sull'orologio, la playlist suona anche con il telefono spento.

I passaggi sono nella guida [Salvare una playlist sull'orologio Wear OS](/guides/save-playlist-to-watch/).

## Come funziona il passaggio tra orologio e telefono?

Apri la schermata **Output** sull'orologio e scegli l'altro dispositivo. Se passi al telefono, l'orologio gli invia la coda e la posizione, e il telefono riprende da lì. Se passi all'orologio, questo riproduce la propria copia del brano se ce l'ha, lo riproduce in streaming se è un brano in streaming, oppure chiede al telefono una copia temporanea.

## Come funziona lo streaming su un orologio?

Un orologio collegato a un telefono di solito raggiunge internet attraverso il Bluetooth del telefono, troppo lento per un audio stabile. Per questo, quando uno streaming deve suonare, LMusic chiede il Wi-Fi a Wear OS, lo aspetta fino a 4 secondi, bufferizza fino a 3 minuti in anticipo e riprova tre volte per brano in caso di errori di rete. Se è disponibile solo il collegamento Bluetooth, scende a una qualità più bassa.

## Come è pensato per la durata della batteria?

Durante la riproduzione normale non ci sono animazioni continue. L'anello di avanzamento si aggiorna una volta al secondo, e gli aggiornamenti della posizione si fermano quando la pagina del lettore è nascosta o l'orologio entra in modalità ambient. L'audio continua a schermo spento.

## Come si comportano ghiera e corona?

In ogni pagina un solo elemento riceve la rotazione, e ogni scatto sposta esattamente di un elemento sulle ghiere dei Galaxy. Nella pagina del lettore la ghiera regola il volume; negli elenchi fa scorrere. Puoi provarla sull'orologio della [home page](/#track-7).
