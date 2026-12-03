---
track: 7
short: "Au poignet"
title: "Un lecteur de musique Wear OS qui fonctionne sans votre téléphone"
seoTitle: "Lecteur de musique Wear OS, sans téléphone"
kicker: "Montre"
description: "LMusic pour Wear OS lit la musique stockée sur la montre, cherche et lit en streaming seul, garde des playlists hors ligne et passe la lecture au téléphone."
answer: "LMusic a une application Wear OS qui reste utile quand votre téléphone n'est pas là. Elle lit les morceaux enregistrés sur la montre, cherche d'abord sur la montre puis sur le téléphone, peut lire en streaming avec la connexion de la montre et fait passer la lecture de la montre au téléphone, et inversement, à la même position. Elle fonctionne sous Wear OS 2 et versions ultérieures, sur les écrans ronds et carrés."
accent: '#3B82F6'
art: orbit
facts:
  - label: "Wear OS"
    value: "2 et versions ultérieures"
  - label: "Écrans"
    value: "Ronds et carrés"
  - label: "Fonctionne sans téléphone"
    value: "Oui"
  - label: "Lunette et couronne"
    value: "Un élément par cran"
points:
  - "Enregistrez des playlists sur la montre et écoutez-les hors ligne."
  - "La recherche trouve d'abord les morceaux de la montre, puis ceux du téléphone."
  - "Passez la lecture de la montre au téléphone, et inversement, au même endroit."
  - "La lunette rotative ou la couronne avance d'un élément par cran."
faqs:
  - q: "LMusic a-t-il une application Wear OS ?"
    a: "Oui. LMusic comprend une application pour montre, pour Wear OS 2 et versions ultérieures, qui fonctionne sur les écrans ronds et carrés. Elle est testée sur une Samsung Galaxy Watch5 Pro."
  - q: "Puis-je écouter de la musique sur ma montre sans mon téléphone ?"
    a: "Oui. Les morceaux et les playlists enregistrés sur la montre se lisent sans téléphone à proximité, avec un casque Bluetooth associé à la montre. La montre peut aussi chercher et lire en streaming avec sa propre connexion."
  - q: "Comment mettre de la musique sur ma montre ?"
    a: "Dans l'application du téléphone, utilisez « Send to watch » (envoyer vers la montre) sur un morceau. Ou enregistrez une playlist sur la montre depuis l'application de la montre. Les morceaux de la playlist sont transférés un par un, puis se lisent hors ligne."
  - q: "Puis-je faire passer la lecture de ma montre à mon téléphone ?"
    a: "Oui. L'écran Output (sortie) de la montre bascule entre la montre et le téléphone. La lecture continue à la même position, avec la même file d'attente, morceaux en streaming compris."
  - q: "Le streaming sur la montre vide-t-il la batterie ?"
    a: "Le streaming consomme plus que la lecture de morceaux enregistrés. La montre active le Wi-Fi pendant la lecture en streaming et le libère 15 secondes après la mise en pause. Les morceaux enregistrés n'activent jamais le Wi-Fi."
published: 2026-12-03
updated: 2026-12-03
---

## Que peut faire l'application LMusic pour montre sans le téléphone ?

- Lire les morceaux et les playlists enregistrés sur la montre.
- Chercher parmi les morceaux de la montre.
- Chercher et lire en streaming depuis des sources en ligne, en Wi-Fi ou en données mobiles, quand vous touchez la pastille d'une source.
- Régler le volume, avancer dans le morceau et changer de morceau avec la lunette, la couronne et les boutons.

Quand le téléphone est connecté, la recherche couvre aussi sa bibliothèque, et la montre peut commander ce que lit le téléphone.

## Comment se passe l'enregistrement d'une playlist sur la montre ?

La montre enregistre la playlist et récupère ses morceaux depuis le téléphone, un transfert à la fois, pour qu'une longue playlist ne sature pas la connexion. Le téléphone indique quels morceaux peuvent être enregistrés, et chaque transfert vérifie à nouveau le fichier avant de le copier. Une fois les morceaux sur la montre, la playlist se lit téléphone éteint.

Les étapes sont dans le guide [Enregistrer une playlist sur votre montre](/guides/save-playlist-to-watch/).

## Comment la lecture passe-t-elle de la montre au téléphone ?

Ouvrez l'écran **Output** (sortie) sur la montre et choisissez l'autre appareil. Vers le téléphone, la montre envoie sa file d'attente et sa position, et le téléphone reprend à partir de là. Vers la montre, celle-ci lit sa propre copie du morceau si elle en a une, le lit en streaming s'il s'agit d'un morceau en streaming, ou demande au téléphone une copie temporaire.

## Comment fonctionne le streaming sur une montre ?

Une montre connectée à un téléphone accède normalement à Internet par la liaison Bluetooth du téléphone, trop lente pour un son régulier. Tant qu'un morceau en streaming doit être lu, LMusic demande donc le Wi-Fi à Wear OS, l'attend jusqu'à 4 secondes, met jusqu'à 3 minutes en mémoire tampon et relance trois fois par morceau en cas d'erreur réseau. Si seule la liaison Bluetooth est disponible, il passe à une qualité inférieure.

## Comment l'application ménage-t-elle la batterie ?

La lecture continue n'a aucune animation permanente. L'anneau de progression se met à jour une fois par seconde, et les mises à jour de position s'arrêtent quand la page du lecteur est masquée ou que la montre passe en mode ambiant. Le son continue écran éteint.

## Comment se comportent la lunette et la couronne ?

Sur chaque page, un seul élément reçoit la rotation, et chaque cran avance d'exactement un élément sur les lunettes Galaxy. Sur la page du lecteur, la lunette règle le volume ; dans les listes, elle fait défiler. Vous pouvez l'essayer sur la montre de [la page d'accueil](/#track-7).
