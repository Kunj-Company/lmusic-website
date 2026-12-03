---
track: 3
short: "Paroles synchronisées"
title: "Des paroles synchronisées qui suivent le morceau, trouvées pour vous"
seoTitle: "Paroles synchronisées : le lecteur pour Android"
kicker: "Paroles"
description: "LMusic affiche des paroles synchronisées tirées du fichier, d'un .lrc voisin ou d'une recherche gratuite sur LRCLIB. Rien n'est écrit dans vos fichiers audio."
answer: "LMusic affiche les paroles ligne par ligne, au rythme du morceau. Il utilise les paroles synchronisées que le morceau a déjà (enregistrées dans l'application, intégrées au fichier ou dans un fichier .lrc placé à côté). S'il n'y en a pas, il cherche le morceau sur LRCLIB, une base de paroles gratuite. Cette recherche est activée par défaut et peut être désactivée."
accent: '#E0457B'
art: lines
facts:
  - label: "Paroles synchronisées"
    value: "Oui"
  - label: "Source en ligne"
    value: "LRCLIB"
  - label: "Lit les fichiers .lrc"
    value: "Oui"
  - label: "Modifie vos fichiers"
    value: "Non"
points:
  - "Des paroles ligne par ligne qui défilent avec le morceau."
  - "Utilise d'abord les paroles intégrées et les fichiers .lrc, sans passer par Internet."
  - "Trouve les paroles synchronisées manquantes sur LRCLIB pendant la lecture."
  - "Ne remplace jamais les paroles que vous avez saisies ou importées."
faqs:
  - q: "LMusic affiche-t-il des paroles synchronisées ?"
    a: "Oui. LMusic affiche des paroles synchronisées et met en avant la ligne en cours. Il les lit dans les tags du fichier ou dans un fichier .lrc du même nom, et peut chercher en ligne celles qui manquent."
  - q: "D'où viennent les paroles dans LMusic ?"
    a: "D'abord de ce que le morceau a déjà : des paroles enregistrées dans l'application, des paroles intégrées au fichier ou un fichier .lrc placé à côté. Si aucune n'est synchronisée, il interroge LRCLIB, une base de paroles gratuite et ouverte, pour le morceau en cours de lecture."
  - q: "Puis-je empêcher LMusic de chercher des paroles en ligne ?"
    a: "Oui. Désactivez « Find synced lyrics online » (trouver les paroles synchronisées en ligne) dans Settings › Lyrics. LMusic n'utilise alors que les paroles déjà présentes sur votre téléphone."
  - q: "LMusic écrit-il des paroles dans mes fichiers de musique ?"
    a: "Pas de lui-même. Les paroles trouvées en ligne sont enregistrées dans la base de données de l'application et figurent donc dans les sauvegardes. Rien n'est écrit dans le fichier audio ni à côté. L'éditeur de tags n'écrit des paroles dans un fichier que si vous le lui demandez."
published: 2026-12-03
updated: 2026-12-03
---

## Comment LMusic trouve-t-il les paroles synchronisées ?

Il parcourt les sources dans un ordre fixe et s'arrête à la première qui a des lignes synchronisées :

1. Les paroles déjà enregistrées pour le morceau dans LMusic.
2. Les paroles intégrées aux tags du fichier audio.
3. Un fichier `.lrc` placé à côté du fichier audio.
4. Une recherche en ligne sur LRCLIB, pour le morceau en cours de lecture.

La recherche en ligne essaie d'abord le titre, l'artiste et l'album exacts, puis sans l'album, puis une recherche libre. Elle préfère les paroles synchronisées aux paroles simples et écarte les résultats dont la durée ne correspond pas à votre fichier. Une version live ne reçoit donc pas le minutage de la version studio.

## Qu'est-ce qui est envoyé lors d'une recherche de paroles ?

Seulement ce qu'il faut pour trouver le morceau : son titre, son artiste, son album et sa durée. Aucun compte, aucun identifiant d'appareil ni aucun historique d'écoute n'est envoyé. La recherche ne concerne que le morceau en cours de lecture ; LMusic ne compare jamais toute votre bibliothèque avec le service.

## Et si aucune parole n'est trouvée ?

LMusic retient pendant trois jours que rien n'a été trouvé, et pendant sept jours que seul du texte simple a été trouvé, puis il cherche à nouveau. Les recherches qui ont échoué parce que vous étiez hors ligne ne sont pas retenues. Elles sont donc relancées à la lecture suivante du morceau.

## Puis-je ajouter ou corriger des paroles moi-même ?

Oui. Vous pouvez saisir ou coller des paroles dans l'éditeur de tags, ou importer un fichier `.lrc`. Les paroles que vous avez saisies vous-même ne sont jamais remplacées par un résultat en ligne. Si vous préférez les résultats en ligne même quand le fichier contient des paroles, réglez la priorité des sources sur **Online first** (en ligne d'abord).

## Les paroles fonctionnent-elles pour les morceaux en streaming ?

Oui. Les morceaux que vous écoutez en streaming sont recherchés de la même façon. Ils n'ont pas de fichier sur le téléphone : les étapes des paroles intégrées et du `.lrc` sont donc sautées.
