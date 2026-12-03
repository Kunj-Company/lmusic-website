---
title: "Corriger les tags et pochettes manquants"
description: "Corrigez les tags manquants ou faux avec le remplissage automatique de LMusic, d'après les noms de fichiers ou MusicBrainz, morceau par morceau ou par lot."
answer: "Pour corriger un morceau, ouvrez-le dans LMusic, touchez Edit song, puis Autofill, choisissez une correspondance, cochez les champs voulus et touchez Save. Pour en corriger beaucoup, ouvrez Settings › Library › Library health et lancez le remplissage automatique par lot. Il ne remplit que les tags vides et ne remplace jamais un tag existant."
time: PT5M
minutes: 5
needs:
  - "LMusic sur votre téléphone"
  - "Une connexion, seulement pour les correspondances en ligne"
steps:
  - name: "Ouvrez l'éditeur de tags"
    text: "Ouvrez le menu du morceau et touchez Edit song (modifier le morceau)."
  - name: "Touchez Autofill"
    text: "LMusic affiche des suggestions tirées de vos fichiers (nom du fichier, dossier et pistes voisines) et, si vous êtes en ligne, des correspondances MusicBrainz classées de la plus proche à la moins proche."
  - name: "Choisissez une correspondance"
    text: "Choisissez la suggestion qui correspond à votre édition. Vérifiez l'album et la durée s'il existe plusieurs versions."
  - name: "Choisissez les champs"
    text: "Chaque champ s'affiche sous la forme actuel → nouveau. Cochez ceux que vous voulez modifier et laissez les autres."
  - name: "Enregistrez"
    text: "Touchez Save (enregistrer). Les tags et la pochette sont écrits dans le fichier audio."
  - name: "Corrigez le reste d'un coup"
    text: "Ouvrez Settings › Library › Library health pour voir les morceaux sans pochette, sans année, sans artiste de l'album ou sans genre, et lancez le remplissage automatique par lot sur ces morceaux."
faqs:
  - q: "Le remplissage automatique par lot écrase-t-il les tags que j'ai corrigés à la main ?"
    a: "Non. Le remplissage automatique par lot ne remplit que les champs vides."
  - q: "Pourquoi le mauvais album est-il proposé ?"
    a: "Beaucoup de morceaux existent sur plusieurs éditions, par exemple un single, un album et une compilation. Choisissez la correspondance dont l'album et la durée collent à votre fichier. Renseigner d'abord l'album rend le classement plus précis."
  - q: "Le remplissage automatique fonctionne-t-il hors ligne ?"
    a: "Les suggestions tirées de vos fichiers, oui. Les correspondances MusicBrainz et les pochettes de Cover Art Archive demandent une connexion."
related: [tag-editor]
published: 2026-12-03
updated: 2026-12-03
---

## Nommez bien vos fichiers, le remplissage automatique sera plus simple

Le remplissage automatique hors ligne comprend les modèles courants :

| Où | Modèle | Lu comme |
|---|---|---|
| Nom du fichier | `01 - Artist - Title` | Piste, artiste, titre |
| Dossier | `Artist - Album (2019)` | Artiste, album, année |
| Pistes voisines | Même artiste de l'album sur toutes les pistes | Artiste de l'album |

## Ce qui arrive aux morceaux sans pochette

Si aucune pochette n'est trouvée, **Cover studio** peut créer une pochette à motifs et l'enregistrer dans le fichier. Le morceau n'affiche alors plus un carré vide.

## Est-ce sans risque pour mes fichiers ?

Modifier les tags réécrit le bloc de tags du fichier et ne touche pas au son. Si vous synchronisez votre musique avec un autre appareil, les fichiers modifiés seront synchronisés à nouveau.
