---
title: "Comment installer LMusic sur Android"
description: "Installez LMusic sur un téléphone Android 13+ en deux minutes environ : téléchargez l'APK, autorisez l'installation une fois, ouvrez-le. Vos données restent."
answer: "Pour installer LMusic, téléchargez le fichier APK sur votre téléphone Android, ouvrez-le, autorisez votre navigateur ou votre gestionnaire de fichiers à installer des applications quand Android le demande, puis touchez Installer. Cela prend environ deux minutes et demande Android 13 ou une version ultérieure. Les versions suivantes s'installent comme des mises à jour et conservent votre bibliothèque, vos playlists et vos statistiques."
time: PT2M
minutes: 2
needs:
  - "Un téléphone sous Android 13 ou version ultérieure"
  - "Environ 80 Mo d'espace libre"
steps:
  - name: "Téléchargez l'APK"
    text: "Sur votre téléphone, ouvrez la page de téléchargement de LMusic et touchez Télécharger l'APK. Le fichier s'appelle LMusic-<version>.apk et pèse environ 80 Mo."
  - name: "Ouvrez le fichier"
    text: "Touchez la notification de téléchargement, ou ouvrez le fichier depuis votre dossier Téléchargements dans l'application Files."
  - name: "Autorisez l'installation une fois"
    text: "La première fois, Android indique que votre navigateur ou votre gestionnaire de fichiers n'a pas le droit d'installer des applications. Touchez Paramètres, activez « Autoriser cette source » et revenez en arrière."
  - name: "Installez et ouvrez"
    text: "Touchez Installer, puis Ouvrir. Si Play Protect propose d'analyser l'application, vous pouvez accepter."
  - name: "Donnez accès à votre musique"
    text: "LMusic demande l'autorisation de lire les fichiers audio. Accordez-la, puis allez dans Settings › Library › Music folders pour choisir les dossiers qui comptent comme de la musique."
faqs:
  - q: "LMusic est-il sur le Google Play Store ?"
    a: "Non. LMusic est distribué sous forme de fichier APK, depuis sa page de versions sur GitHub. Installer un APK directement s'appelle le sideloading. C'est une fonction standard d'Android."
  - q: "Installer l'APK est-il sûr ?"
    a: "L'APK est compilé à partir d'un code source public, et chaque version est signée avec la même clé. C'est pour cela que les mises à jour s'installent par-dessus l'application. Avant d'installer, vous pouvez comparer la somme de contrôle SHA-256 du fichier avec celle de la page de téléchargement."
  - q: "Comment mettre LMusic à jour ?"
    a: "Téléchargez l'APK plus récent, ouvrez-le, puis touchez Mettre à jour. LMusic vérifie aussi une fois par semaine si une nouvelle version existe et vous prévient ; vous pouvez désactiver cette vérification dans Settings › About."
  - q: "Pourquoi Android m'avertit-il au sujet des applications inconnues ?"
    a: "Android affiche cet avertissement pour toute application installée hors d'une boutique d'applications. Il vous demande si vous faites confiance à l'application qui lance l'installation (votre navigateur ou votre gestionnaire de fichiers), et vous l'autorisez une seule fois."
related: [offline-music-player, backup]
published: 2026-12-03
updated: 2026-12-03
---

## Avant de commencer

Vérifiez votre version d'Android dans **Paramètres › À propos du téléphone**. LMusic demande Android 13 ou une version ultérieure. L'APK est compilé pour les téléphones ARM 64 bits, soit presque tous les téléphones Android actuels.

## Après l'installation

LMusic analyse les dossiers que vous avez autorisés et construit votre bibliothèque. Pour une grande bibliothèque, cela prend une minute la première fois. S'il manque de la musique, ajoutez son dossier dans **Settings › Library › Music folders**.

## Et l'application pour montre ?

LMusic a aussi une application pour les montres Wear OS. Voyez la [page consacrée à la montre](/features/wear-os/) pour savoir ce qu'elle fait.

## Si l'installation échoue

- **« Application non installée »** : vous avez peut-être une version signée avec une autre clé. Faites une sauvegarde depuis Settings › Data, désinstallez l'ancienne application, puis réinstallez et restaurez.
- **« Un problème est survenu lors de l'analyse du package »** : le téléchargement a été interrompu, ou le téléphone est sous Android 12 ou une version antérieure. Téléchargez à nouveau le fichier et vérifiez la version d'Android.
