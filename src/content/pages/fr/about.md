---
title: "À propos de LMusic"
seoTitle: "À propos de LMusic : qui le crée et pourquoi"
description: "LMusic est créé par Abhiram NJ et édité par Kunj Company. Pourquoi ce lecteur de musique existe, sur quoi il est construit et les règles qu'il suit."
kicker: "À propos"
answer: "LMusic est un lecteur de musique gratuit et open source pour Android et Wear OS, créé par {{author}} et édité par {{org}}. La première version est sortie le {{firstReleaseDate}}. Il est construit sur PixelPlayer et publié sous licence MIT."
updated: 2026-12-03
---

## Pourquoi LMusic existe-t-il ?

La plupart des applications de musique partent d'un catalogue dans le cloud et traitent vos propres fichiers comme un détail. LMusic part de l'autre bout. La musique de votre téléphone passe en premier, elle se lit sans compte ni connexion, et tout ce qui est en ligne ne s'active que si vous le choisissez.

Autour de cela, on trouve les outils que réclament ceux qui ont leur propre collection de musique : un égaliseur qui se comporte pareil sur tous les téléphones, un éditeur de tags qui corrige vraiment les fichiers, des statistiques qui ne sont jamais effacées, et une application pour montre qui fonctionne quand le téléphone est resté à la maison.

## Qui le crée ?

LMusic est conçu et développé par [{{author}}]({{authorUrl}}), connu sous le nom de {{alias}}, et édité par [{{org}}]({{orgUrl}}). Les contributeurs sont cités sur l'écran À propos de l'application et dans le dépôt.

## Sur quoi est-il construit ?

- [PixelPlayer](https://github.com/theovilardo/PixelPlayer), de theovilardo et de ses contributeurs, à partir de sa dernière version sous licence MIT. Voyez [LMusic vs PixelPlayer](/compare/lmusic-vs-pixelplayer/).
- Kotlin, Jetpack Compose et Media3 pour l'application.
- Le système de design Yuyu, avec les polices Bricolage Grotesque et Figtree (SIL Open Font License).
- MusicBrainz et Cover Art Archive pour le remplissage automatique des tags, et LRCLIB pour les paroles synchronisées.
- YAMNet (Apache-2.0) pour la détection d'ambiance facultative, sur l'appareil.

## Quelles règles suit-il ?

- **Hors ligne d'abord.** Vos propres morceaux ne passent jamais par Internet pour être lus.
- **Aucun suivi.** Pas d'analyse d'audience, pas de publicité, pas de compte.
- **Vos fichiers restent les vôtres.** Les tags sont écrits dans le fichier et fonctionnent donc dans n'importe quel lecteur.
- **Les mises à jour conservent tout.** Chaque version s'installe par-dessus la précédente.
- **Ouvert.** Le code, les tickets et l'historique des versions sont publics.

## Comment puis-je aider ?

Signalez les bugs depuis **Settings › About › Report a problem** (Réglages › À propos › Signaler un problème) dans l'application, ou ouvrez un ticket sur [GitHub]({{repo}}). Les contributions de code passent par un ticket, une branche et une pull request ; le guide de contribution du dépôt donne les détails.

## Comment prendre contact ?

Le plus rapide est d'ouvrir un [ticket GitHub]({{issuesUrl}}). Pour la presse, voyez le [kit de presse](/press/).

## En bref

- Première version : {{firstReleaseDate}}
- Version actuelle : {{version}}
- Licence : MIT
- Plateformes : Android, Wear OS
