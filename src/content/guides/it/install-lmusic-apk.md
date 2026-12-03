---
title: Come installare LMusic su Android
description: Installa LMusic su un telefono Android 13+ in circa due minuti. Scarica l'APK, consenti l'installazione una volta e aprilo. Gli aggiornamenti conservano i dati.
answer: Per installare LMusic, scarica il file APK sul tuo telefono Android, aprilo, consenti al browser o al gestore di file di installare app quando Android te lo chiede e tocca Installa. Bastano circa due minuti e serve Android 13 o successivo. Le versioni successive si installano come aggiornamenti e conservano libreria, playlist e statistiche.
time: PT2M
minutes: 2
needs:
  - Un telefono con Android 13 o successivo
  - Circa 80 MB di spazio libero
steps:
  - name: Scarica l'APK
    text: Sul telefono, apri la pagina di download di LMusic e tocca Scarica l'APK. Il file si chiama LMusic-<version>.apk e pesa circa 80 MB.
  - name: Apri il file
    text: Tocca la notifica del download, oppure apri il file dalla cartella Download nell'app File.
  - name: Consenti l'installazione una volta
    text: La prima volta Android avvisa che il browser o il gestore di file non può installare app. Tocca Impostazioni, attiva "Consenti da questa origine" e torna indietro.
  - name: Installa e apri
    text: Tocca Installa, poi Apri. Se Play Protect chiede di analizzare l'app, puoi lasciarglielo fare.
  - name: Dai accesso alla tua musica
    text: LMusic chiede l'autorizzazione a leggere i file audio. Concedila, poi vai in Settings › Library › Music folders per scegliere quali cartelle contano come musica.
faqs:
  - q: LMusic è sul Google Play Store?
    a: No. LMusic è distribuito come file APK dalla sua pagina delle release su GitHub. Installare direttamente un APK si chiama sideloading ed è una funzione standard di Android.
  - q: È sicuro installare l'APK?
    a: L'APK è compilato da codice sorgente pubblico e ogni versione è firmata con la stessa chiave. Per questo gli aggiornamenti si installano sopra l'app. Prima di installare puoi confrontare il checksum SHA-256 del file con quello riportato nella pagina di download.
  - q: Come aggiorno LMusic?
    a: Scarica l'APK più recente e aprilo, poi tocca Aggiorna. LMusic controlla anche una volta alla settimana se c'è una nuova versione e ti avvisa; puoi disattivare il controllo in Settings › About.
  - q: Perché Android mi avvisa sull'installazione di app sconosciute?
    a: Android mostra quell'avviso per qualsiasi app installata fuori da uno store. Ti sta chiedendo se ti fidi dell'app che esegue l'installazione (il browser o il gestore di file), e basta consentirlo una volta.
related: [offline-music-player, backup]
published: 2026-12-03
updated: 2026-12-03
---

## Prima di iniziare

Controlla la tua versione di Android in **Settings › About phone** (Impostazioni › Informazioni sul telefono). LMusic richiede Android 13 o successivo. L'APK è compilato per i telefoni ARM a 64 bit, cioè quasi tutti i telefoni Android attuali.

## Dopo l'installazione

LMusic analizza le cartelle che hai autorizzato e costruisce la tua libreria. Con le librerie grandi, la prima volta ci vuole un minuto. Se manca della musica, aggiungi la sua cartella in **Settings › Library › Music folders**.

## E l'app per l'orologio?

LMusic ha anche un'app per gli orologi Wear OS. Nella [pagina dell'orologio](/features/wear-os/) trovi che cosa fa.

## Se l'installazione non riesce

- **"App non installata"**: forse hai una build firmata con una chiave diversa. Fai un backup da Settings › Data, disinstalla la vecchia app, poi installa di nuovo e ripristina.
- **"Si è verificato un problema durante l'analisi del pacchetto"**: il download si è interrotto, oppure il telefono ha Android 12 o precedente. Scarica di nuovo il file e controlla la versione di Android.
