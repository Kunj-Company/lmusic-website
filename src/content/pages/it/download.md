---
title: Scarica LMusic per Android
seoTitle: Scarica LMusic {{version}} per Android (APK)
description: Scarica l'APK di LMusic {{version}} per Android 13 e successivi. Un lettore musicale gratuito e open source, senza account, con istruzioni e checksum.
kicker: Versione {{version}}
answer: La versione attuale di LMusic è la {{version}}, pubblicata il {{versionDate}}. È un APK gratuito da {{apkMb}} MB per telefoni con {{minAndroid}} o successivo. Scarica il file, aprilo e consenti l'installazione. Gli aggiornamenti si installano sopra l'app e conservano i tuoi dati.
updated: 2026-12-03
---

## Come lo installo?

1. Sul telefono, tocca **Scarica** qui sopra.
2. Apri il file scaricato.
3. La prima volta Android ti chiede di consentire le installazioni dal browser o dal gestore di file. Consentilo una volta.
4. Tocca **Installa**, poi **Apri**.

La [guida all'installazione](/guides/install-lmusic-apk/) spiega ogni passaggio e che cosa fare se l'installazione non riesce.

## Che cosa mi serve?

| Dispositivo | Requisito |
|---|---|
| Telefono | {{minAndroid}} o successivo, ARM a 64 bit |
| Orologio (facoltativo) | {{minWear}} o successivo, rotondo o quadrato |
| Spazio | Circa {{apkMb}} MB per il download |
| Account | Nessuno |

## Come verifico che il file sia autentico?

Confronta il checksum SHA-256 del file con quello qui sotto. Su un computer, esegui `shasum -a 256 {{apkName}}` (macOS, Linux) oppure `Get-FileHash {{apkName}}` (Windows PowerShell).

`{{sha256}}`

Ogni versione è firmata con la stessa chiave. Per questo un APK più recente si installa come aggiornamento, e Android rifiuta un file firmato da qualcun altro.

## Come funzionano gli aggiornamenti?

Scarica l'APK più recente e aprilo, poi tocca **Aggiorna**. Libreria, playlist, statistiche di ascolto e impostazioni restano come sono. LMusic controlla una volta alla settimana se c'è una nuova versione e ti avvisa. La pagina delle [novità](/changelog/) elenca che cosa è cambiato in ogni versione, e le [versioni precedenti]({{releasesUrl}}) sono su GitHub.

## Posso compilarlo da solo?

Sì. Il [codice sorgente]({{repo}}) è pubblico, con licenza MIT. Aprilo in Android Studio ed esegui la configurazione `app`, oppure esegui `./gradlew :app:assembleDebug`.
