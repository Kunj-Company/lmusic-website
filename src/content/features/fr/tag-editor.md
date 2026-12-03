---
track: 4
short: "Éditeur de tags"
title: "Un éditeur de tags qui écrit dans le fichier, avec remplissage automatique"
seoTitle: "Éditeur de tags MP3 et FLAC pour Android"
kicker: "Tags"
description: "Modifiez titre, artiste, artiste de l'album, année, paroles, ReplayGain et pochette des fichiers MP3, FLAC et M4A. Remplissage automatique via MusicBrainz."
answer: "L'éditeur de tags de LMusic enregistre les modifications dans le fichier audio lui-même. Elles survivent donc à un changement de téléphone ou de lecteur. Il modifie le titre, l'artiste, l'album, l'artiste de l'album, l'année, le genre, la piste, le disque, le compositeur, les paroles, le ReplayGain et la pochette. Le remplissage automatique propose des tags à partir de vos noms de fichiers et de dossiers, ou de MusicBrainz quand vous le demandez."
accent: '#D98A1F'
art: grid
facts:
  - label: "Écrit dans le fichier"
    value: "Oui"
  - label: "Formats"
    value: "MP3, FLAC, M4A/AAC, OGG, Opus, WAV"
  - label: "Source en ligne"
    value: "MusicBrainz"
  - label: "Compte ou clé d'API"
    value: "Aucun"
points:
  - "Douze champs, dont l'artiste de l'album, l'année, le compositeur et le ReplayGain."
  - "Remplissage automatique à partir des noms de fichiers et de dossiers, sans connexion."
  - "Correspondances MusicBrainz classées par titre, artiste, album et durée."
  - "Chaque champ s'affiche sous la forme actuel → nouveau, et vous ne cochez que ce que vous voulez."
faqs:
  - q: "LMusic peut-il modifier les tags de la musique ?"
    a: "Oui. LMusic modifie le titre, l'artiste, l'album, l'artiste de l'album, l'année, le genre, le numéro de piste, le numéro de disque, le compositeur, les paroles, le ReplayGain et la pochette intégrée, et les écrit dans le fichier audio."
  - q: "Dans quels formats de fichiers l'éditeur de tags peut-il écrire ?"
    a: "MP3, FLAC et M4A/AAC, ainsi qu'OGG, Opus et WAV."
  - q: "Comment le remplissage automatique fonctionne-t-il sans Internet ?"
    a: "Il lit le nom du fichier (par exemple « 01 - Artist - Title »), le nom du dossier de l'album (par exemple « Artist - Album (2019) ») et les points communs des autres pistes du même dossier, puis propose des tags à partir de ces éléments."
  - q: "Le remplissage automatique écrase-t-il mes tags existants ?"
    a: "Seulement les champs que vous cochez. Chaque suggestion montre côte à côte la valeur actuelle et la nouvelle. Le remplissage automatique par lot de Library health (santé de la bibliothèque) ne remplit que les champs vides et ne remplace jamais un tag existant."
  - q: "Ma bibliothèque est-elle envoyée à MusicBrainz ?"
    a: "Non. MusicBrainz n'est contacté que lorsque vous touchez Autofill sur un morceau, et la recherche ne porte que sur le titre, l'artiste et l'album de ce morceau."
published: 2026-12-03
updated: 2026-12-03
---

## Quels tags LMusic peut-il modifier ?

| Champ | Remarques |
|---|---|
| Titre, artiste, album | La base |
| Artiste de l'album | Garde les compilations et les featurings sous un seul album |
| Année, genre | Servent au tri, aux pages de genre et aux statistiques |
| Numéro de piste et de disque | Rétablit l'ordre de l'album |
| Compositeur | Utile pour le classique et la musique de film |
| Paroles | Simples ou synchronisées |
| ReplayGain | Valeurs de normalisation du volume |
| Pochette | Intégrée au fichier |

## Comment le remplissage automatique propose-t-il des tags ?

Ouvrez un morceau, touchez **Edit song** (modifier le morceau), puis **Autofill** (remplissage automatique). Il y a deux types de suggestions.

**À partir de vos fichiers** : cela fonctionne hors ligne. LMusic lit le nom du fichier, le dossier de l'album et les tags communs aux pistes voisines.

**En ligne** : LMusic cherche dans MusicBrainz, une base de données musicale gratuite et ouverte, et classe les correspondances selon que le titre, l'artiste, l'album et la durée collent plus ou moins à votre fichier. Les pochettes viennent de Cover Art Archive. Il ne faut ni compte ni clé d'API, et le service n'est contacté que lorsque vous touchez Autofill.

Choisissez une correspondance, et LMusic affiche chaque champ sous la forme *actuel → nouveau*. Cochez ceux que vous voulez et touchez Save (enregistrer). Les identifiants MusicBrainz sont aussi enregistrés dans le fichier, pour que d'autres outils reconnaissent l'édition.

## Comment corriger toute une bibliothèque mal taguée ?

**Settings › Library › Library health** liste les morceaux sans pochette, sans année, sans artiste de l'album ou sans genre, et repère les doublons. Le remplissage automatique par lot remplit ensuite les champs vides en un seul passage. Il ne remplit que ce qui est vide.

Le guide [Corriger les tags et pochettes manquants](/guides/fix-music-tags-autofill/) détaille la marche à suivre.

## Et les morceaux sans aucune pochette ?

**Cover studio** crée une pochette à motifs aux couleurs de LMusic pour un morceau sans pochette et l'enregistre dans le fichier. Les pochettes de ce site sont dessinées de la même façon.

## Pourquoi est-ce important que les tags soient écrits dans le fichier ?

Les tags gardés seulement dans la base de données d'une application disparaissent quand vous changez d'application ou de téléphone. Les tags du fichier le suivent partout : sur un nouveau téléphone, un ordinateur, un autoradio ou n'importe quel autre lecteur.
