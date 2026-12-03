---
track: 3
short: Letras sincronizadas
title: Letras sincronizadas que siguen la canción y se buscan solas
seoTitle: Letras sincronizadas en tu reproductor Android
kicker: Letras
description: 'LMusic muestra letras sincronizadas del archivo, de un .lrc junto a él o de una búsqueda gratuita en LRCLIB. No se escribe nada en tus archivos de audio.'
answer: 'LMusic muestra la letra línea a línea, al ritmo de la canción. Usa la letra sincronizada que la canción ya tiene (guardada en la app, incrustada en el archivo o en un archivo .lrc junto a él) y, cuando no hay ninguna, busca la canción en LRCLIB, una base de datos de letras gratuita. La búsqueda viene activada por defecto y se puede desactivar.'
accent: '#E0457B'
art: lines
facts:
  - label: Letras sincronizadas
    value: 'Sí'
  - label: Fuente en línea
    value: LRCLIB
  - label: Lee archivos .lrc
    value: 'Sí'
  - label: Modifica tus archivos
    value: 'No'
points:
  - Letras línea a línea que avanzan con la canción.
  - Usa primero las letras incrustadas y los archivos .lrc, sin conectarse.
  - Encuentra en LRCLIB las letras sincronizadas que faltan mientras suena la canción.
  - Nunca reemplaza las letras que escribiste o importaste.
faqs:
  - q: '¿LMusic muestra letras sincronizadas?'
    a: 'Sí. LMusic muestra letras sincronizadas con el tiempo de la canción y resalta la línea actual. Las lee de las etiquetas del archivo o de un archivo .lrc con el mismo nombre, y puede buscar en línea las que faltan.'
  - q: '¿De dónde saca LMusic las letras?'
    a: 'Primero de lo que la canción ya tiene, es decir, la letra guardada en la app, la letra incrustada en el archivo o un archivo .lrc junto a él. Si ninguna de ellas está sincronizada, le pide a LRCLIB, una base de datos de letras gratuita y abierta, la de la canción que está sonando.'
  - q: '¿Puedo impedir que LMusic busque letras en línea?'
    a: 'Sí. Desactiva "Find synced lyrics online" (buscar letras sincronizadas en línea) en Settings › Lyrics. LMusic usa entonces solo las letras que ya están en tu teléfono.'
  - q: '¿LMusic escribe las letras en mis archivos de música?'
    a: 'No por su cuenta. Las letras encontradas en línea se guardan en la base de datos de la app, así que van en las copias de seguridad, y no se escribe nada en el archivo de audio ni junto a él. El editor de etiquetas escribe la letra en un archivo solo cuando tú se lo pides.'
published: 2026-12-03
updated: 2026-12-03
---

## ¿Cómo encuentra LMusic las letras sincronizadas?

Recorre las fuentes en un orden fijo y se detiene en la primera que tiene líneas con tiempos:

1. La letra ya guardada para la canción en LMusic.
2. La letra incrustada en las etiquetas del archivo de audio.
3. Un archivo `.lrc` junto al archivo de audio.
4. Una búsqueda en línea en LRCLIB, para la canción que está sonando.

La búsqueda en línea prueba primero con el título, el artista y el álbum exactos, luego sin el álbum y luego con una búsqueda general. Prefiere las letras sincronizadas a las de texto simple y descarta los resultados cuya duración no coincide con tu archivo, para que una versión en directo no reciba los tiempos de la de estudio.

## ¿Qué se envía cuando se busca una letra?

Solo lo necesario para encontrar la canción: su título, artista, álbum y duración. No se envía ninguna cuenta, identificador del dispositivo ni historial de escucha. La búsqueda se hace para la única canción que está sonando; LMusic nunca coteja toda tu biblioteca con el servicio.

## ¿Y si no se encuentra ninguna letra?

LMusic recuerda durante tres días que no se encontró nada, y durante siete que solo se encontró texto simple; después vuelve a buscar. Las búsquedas que fallaron porque estabas sin conexión no se recuerdan, así que se repiten la próxima vez que suena la canción.

## ¿Puedo añadir o corregir letras yo mismo?

Sí. Puedes escribir o pegar la letra en el editor de etiquetas, o importar un archivo `.lrc`. Las letras que introdujiste tú nunca se reemplazan por un resultado en línea. Si prefieres los resultados en línea aunque el archivo tenga letra, pon la prioridad de fuentes en **Online first** (primero en línea).

## ¿Las letras funcionan con las canciones en streaming?

Sí. Las canciones que escuchas en streaming se buscan de la misma manera. No tienen archivo en el teléfono, así que se omiten los pasos de la letra incrustada y del `.lrc`.
