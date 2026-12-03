---
title: "Télécharger LMusic pour Android"
seoTitle: "Télécharger LMusic {{version}} pour Android (APK)"
description: "Téléchargez l'APK de LMusic {{version}} pour Android 13 et plus. Lecteur de musique gratuit et open source, sans compte, avec l'installation et la somme de contrôle."
kicker: "Version {{version}}"
answer: "La version actuelle de LMusic est la {{version}}, sortie le {{versionDate}}. C'est un APK gratuit de {{apkMb}} Mo pour les téléphones sous {{minAndroid}} ou version ultérieure. Téléchargez le fichier, ouvrez-le et autorisez l'installation. Les mises à jour s'installent par-dessus l'application et conservent vos données."
updated: 2026-12-03
---

## Comment l'installer ?

1. Touchez **Télécharger** ci-dessus, sur votre téléphone.
2. Ouvrez le fichier téléchargé.
3. La première fois, Android vous demande d'autoriser les installations depuis votre navigateur ou votre gestionnaire de fichiers. Autorisez-les une fois.
4. Touchez **Installer**, puis **Ouvrir**.

Le [guide d'installation](/guides/install-lmusic-apk/) détaille chaque étape et explique quoi faire si l'installation échoue.

## Que faut-il ?

| Appareil | Configuration requise |
|---|---|
| Téléphone | {{minAndroid}} ou version ultérieure, ARM 64 bits |
| Montre (facultatif) | {{minWear}} ou version ultérieure, ronde ou carrée |
| Stockage | Environ {{apkMb}} Mo pour le téléchargement |
| Compte | Aucun |

## Comment vérifier que le fichier est authentique ?

Comparez la somme de contrôle SHA-256 du fichier avec celle indiquée ci-dessous. Sur un ordinateur, lancez `shasum -a 256 {{apkName}}` (macOS, Linux) ou `Get-FileHash {{apkName}}` (Windows PowerShell).

`{{sha256}}`

Chaque version est signée avec la même clé. C'est pour cela qu'un APK plus récent s'installe comme une mise à jour, et qu'Android refuse un fichier signé par quelqu'un d'autre.

## Comment se passent les mises à jour ?

Téléchargez l'APK plus récent, ouvrez-le, puis touchez **Mettre à jour**. Votre bibliothèque, vos playlists, vos statistiques d'écoute et vos réglages restent tels quels. LMusic vérifie une fois par semaine si une nouvelle version existe et vous prévient. L'[historique des versions](/changelog/) liste les changements de chaque version, et les [anciennes versions]({{releasesUrl}}) sont sur GitHub.

## Puis-je le compiler moi-même ?

Oui. Le [code source]({{repo}}) est public, sous licence MIT. Ouvrez-le dans Android Studio et lancez la configuration `app`, ou exécutez `./gradlew :app:assembleDebug`.
