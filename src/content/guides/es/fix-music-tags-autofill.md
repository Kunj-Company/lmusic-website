---
title: Corrige etiquetas y portadas con el autocompletado
description: 'Usa el autocompletado de LMusic para reparar etiquetas de música que faltan o están mal, con los nombres de archivo o MusicBrainz, de una en una o en lote.'
answer: 'Para corregir una canción, ábrela en LMusic, toca Edit song, luego Autofill, elige una coincidencia, marca los campos que quieres y toca Save. Para corregir muchas, abre Settings › Library › Library health y ejecuta el autocompletado por lotes, que rellena solo las etiquetas vacías y nunca reemplaza una etiqueta que ya tienes.'
time: PT5M
minutes: 5
needs:
  - LMusic en tu teléfono
  - Una conexión, solo para las coincidencias en línea
steps:
  - name: Abre el editor de etiquetas
    text: Abre el menú de la canción y toca Edit song (editar canción).
  - name: Toca Autofill
    text: LMusic muestra sugerencias a partir de tus archivos (nombre del archivo, carpeta y pistas vecinas) y, cuando tienes conexión, coincidencias de MusicBrainz ordenadas según lo bien que encajan.
  - name: Elige una coincidencia
    text: Elige la sugerencia que corresponde a tu edición. Si hay varias versiones, fíjate en el álbum y la duración.
  - name: Elige los campos
    text: Cada campo se muestra como ahora → nuevo. Marca los que quieres cambiar y deja el resto.
  - name: Guarda
    text: Toca Save (guardar). Las etiquetas y la portada se escriben en el archivo de audio.
  - name: Arregla el resto de una vez
    text: Abre Settings › Library › Library health para ver las canciones a las que les falta portada, año, artista del álbum o género, y ejecuta en ellas el autocompletado por lotes.
faqs:
  - q: '¿El autocompletado por lotes sobrescribe las etiquetas que corregí a mano?'
    a: 'No. El autocompletado por lotes solo rellena los campos que están vacíos.'
  - q: '¿Por qué me sugiere el álbum equivocado?'
    a: 'Muchas canciones están en varias ediciones, como un sencillo, un álbum y una recopilación. Elige la coincidencia cuyo álbum y duración encajan con tu archivo. Rellenar primero el álbum hace que el orden sea más preciso.'
  - q: '¿El autocompletado funciona sin conexión?'
    a: 'Las sugerencias a partir de tus archivos, sí. Las coincidencias de MusicBrainz y las portadas de Cover Art Archive necesitan conexión.'
related: [tag-editor]
published: 2026-12-03
updated: 2026-12-03
---

## Nombra bien tus archivos y el autocompletado será más fácil

El autocompletado sin conexión entiende los patrones habituales:

| Dónde | Patrón | Se lee como |
|---|---|---|
| Nombre del archivo | `01 - Artist - Title` | Pista, artista, título |
| Carpeta | `Artist - Album (2019)` | Artista, álbum, año |
| Pistas vecinas | El mismo artista del álbum en todas las pistas | Artista del álbum |

## Qué pasa con las canciones sin portada

Si no se encuentra ninguna portada, **Cover studio** puede crear una portada con un patrón y guardarla en el archivo, para que la canción deje de mostrar un cuadro vacío.

## ¿Es seguro para mis archivos?

Los cambios de etiquetas reescriben el bloque de etiquetas del archivo y dejan el audio intacto. Si sincronizas tu música con otro dispositivo, los archivos modificados se volverán a sincronizar.
