---
track: 4
short: Editor de etiquetas
title: Un editor de etiquetas que escribe en el archivo, con autocompletado
seoTitle: Editor de etiquetas de música para Android
kicker: Etiquetas
description: 'Edita título, artista, artista del álbum, año, compositor, letra, ReplayGain y portada en archivos MP3, FLAC y M4A. Autocompleta con MusicBrainz o tus archivos.'
answer: 'El editor de etiquetas de LMusic guarda los cambios en el propio archivo de audio, así que sobreviven a un teléfono nuevo o a otro reproductor. Edita título, artista, álbum, artista del álbum, año, género, pista, disco, compositor, letra, ReplayGain y portada. El autocompletado sugiere etiquetas a partir de los nombres de tus archivos y carpetas, o de MusicBrainz cuando se lo pides.'
accent: '#D98A1F'
art: grid
facts:
  - label: Escribe en el archivo
    value: 'Sí'
  - label: Formatos
    value: MP3, FLAC, M4A/AAC, OGG, Opus, WAV
  - label: Fuente en línea
    value: MusicBrainz
  - label: Cuenta o clave de API
    value: Ninguna
points:
  - Doce campos, entre ellos artista del álbum, año, compositor y ReplayGain.
  - Autocompletado a partir de nombres de archivo y carpetas, sin conexión.
  - Coincidencias de MusicBrainz ordenadas por título, artista, álbum y duración.
  - Ves cada campo como ahora → nuevo y marcas solo lo que quieres.
faqs:
  - q: '¿LMusic puede editar etiquetas de música?'
    a: 'Sí. LMusic edita título, artista, álbum, artista del álbum, año, género, número de pista, número de disco, compositor, letra, ReplayGain y la portada incrustada, y los escribe en el archivo de audio.'
  - q: '¿En qué formatos de archivo puede escribir el editor de etiquetas?'
    a: 'MP3, FLAC y M4A/AAC, además de OGG, Opus y WAV.'
  - q: '¿Cómo funciona el autocompletado sin internet?'
    a: 'Lee el nombre del archivo (por ejemplo, "01 - Artista - Título"), el nombre de la carpeta del álbum (por ejemplo, "Artista - Álbum (2019)") y aquello en lo que coinciden las demás pistas de la misma carpeta, y propone etiquetas a partir de eso.'
  - q: '¿El autocompletado sobrescribe mis etiquetas actuales?'
    a: 'Solo los campos que marcas. Cada sugerencia se muestra con el valor actual y el valor nuevo, uno al lado del otro. El autocompletado por lotes de Library health rellena solo los campos vacíos y nunca reemplaza una etiqueta que ya tienes.'
  - q: '¿Mi biblioteca se envía a MusicBrainz?'
    a: 'No. Solo se contacta con MusicBrainz cuando tocas Autofill en una canción, y solo se buscan el título, el artista y el álbum de esa canción.'
published: 2026-12-03
updated: 2026-12-03
---

## ¿Qué etiquetas puede editar LMusic?

| Campo | Notas |
|---|---|
| Título, artista, álbum | Lo básico |
| Artista del álbum | Mantiene las recopilaciones y las colaboraciones en un solo álbum |
| Año, género | Se usan para ordenar, en las páginas de género y en las estadísticas |
| Número de pista y de disco | Corrige el orden del álbum |
| Compositor | Útil para música clásica y bandas sonoras |
| Letra | Simple o sincronizada |
| ReplayGain | Valores para nivelar el volumen |
| Portada | Incrustada en el archivo |

## ¿Cómo sugiere etiquetas el autocompletado?

Abre una canción, toca **Edit song** (editar canción) y luego **Autofill** (autocompletar). Hay dos tipos de sugerencia.

**From your files** (de tus archivos) funciona sin conexión. Lee el nombre del archivo, la carpeta del álbum y las etiquetas que comparten las pistas vecinas.

**Online** (en línea) busca en MusicBrainz, una base de datos de música gratuita y abierta, y ordena las coincidencias según lo bien que el título, el artista, el álbum y la duración encajan con tu archivo. Las portadas vienen de Cover Art Archive. No necesita cuenta ni clave de API, y solo se contacta cuando tocas Autofill.

Elige una coincidencia y LMusic muestra cada campo como *ahora → nuevo*. Marca los que quieres y toca Save (guardar). Los identificadores de MusicBrainz también se guardan en el archivo, para que otras herramientas reconozcan la edición.

## ¿Cómo arreglo toda una biblioteca con etiquetas malas?

**Settings › Library › Library health** muestra las canciones a las que les falta portada, año, artista del álbum o género, y encuentra duplicados. El autocompletado por lotes rellena entonces los campos vacíos de una sola pasada. Solo rellena lo que está vacío.

La guía [Corrige etiquetas y portadas con el autocompletado](/guides/fix-music-tags-autofill/) lo explica paso a paso.

## ¿Y las canciones que no tienen ninguna portada?

**Cover studio** crea una portada con un patrón, en los colores de LMusic, para una canción sin portada y la guarda en el archivo. Las portadas de este sitio web se dibujan igual.

## ¿Por qué importa que las etiquetas se escriban en el archivo?

Las etiquetas que solo están en la base de datos de una app desaparecen cuando cambias de app o de teléfono. Las etiquetas del archivo viajan con él: a un teléfono nuevo, a un ordenador, al equipo de sonido del coche o a cualquier otro reproductor.
