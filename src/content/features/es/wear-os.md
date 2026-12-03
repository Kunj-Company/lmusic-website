---
track: 7
short: En tu muñeca
title: Un reproductor de música para Wear OS que funciona sin tu teléfono
seoTitle: Reproductor de música para Wear OS sin teléfono
kicker: Reloj
description: 'LMusic para Wear OS reproduce la música guardada en el reloj, busca y hace streaming por su cuenta, guarda playlists sin conexión y pasa la música al teléfono.'
answer: 'LMusic tiene una app para Wear OS que sigue siendo útil cuando tu teléfono no está. Reproduce las canciones guardadas en el reloj, busca primero en el reloj y luego en el teléfono, puede hacer streaming con la conexión del propio reloj y pasa la reproducción entre el reloj y el teléfono en la misma posición. Funciona en Wear OS 2 y posteriores, en pantallas redondas y cuadradas.'
accent: '#3B82F6'
art: orbit
facts:
  - label: Wear OS
    value: 2 y posteriores
  - label: Pantallas
    value: Redondas y cuadradas
  - label: Funciona sin teléfono
    value: 'Sí'
  - label: Bisel y corona
    value: Un elemento por clic
points:
  - Guarda playlists en el reloj y escúchalas sin conexión.
  - La búsqueda encuentra primero las canciones del reloj y luego las del teléfono.
  - Pasa la reproducción entre el reloj y el teléfono en el mismo punto.
  - El bisel giratorio o la corona avanzan un elemento por clic.
faqs:
  - q: '¿LMusic tiene app para Wear OS?'
    a: 'Sí. LMusic incluye una app de reloj para Wear OS 2 y posteriores que funciona en pantallas redondas y cuadradas. Está probada en un Samsung Galaxy Watch5 Pro.'
  - q: '¿Puedo escuchar música en mi reloj sin el teléfono?'
    a: 'Sí. Las canciones y playlists guardadas en el reloj suenan sin el teléfono cerca, por unos auriculares Bluetooth vinculados al reloj. El reloj también puede buscar y hacer streaming con su propia conexión.'
  - q: '¿Cómo paso música a mi reloj?'
    a: 'En la app del teléfono, usa "Send to watch" (enviar al reloj) en una canción, o guarda una playlist en el reloj desde la app del reloj. Las canciones de la playlist se transfieren de una en una y luego suenan sin conexión.'
  - q: '¿Puedo pasar la reproducción del reloj al teléfono?'
    a: 'Sí. La pantalla Output del reloj cambia entre el reloj y el teléfono. La reproducción continúa en la misma posición y con la misma cola, incluidas las canciones en streaming.'
  - q: '¿El streaming en el reloj gasta mucha batería?'
    a: 'El streaming gasta más energía que reproducir canciones guardadas, porque el reloj enciende el Wi-Fi mientras suena una canción en streaming y lo libera 15 segundos después de que pausas. Las canciones guardadas nunca encienden el Wi-Fi.'
published: 2026-12-03
updated: 2026-12-03
---

## ¿Qué puede hacer la app de LMusic para el reloj sin el teléfono?

- Reproducir canciones y playlists guardadas en el reloj.
- Buscar entre las canciones del reloj.
- Buscar y hacer streaming desde fuentes en línea por Wi-Fi o datos móviles, cuando tocas el chip de una fuente.
- Controlar el volumen, avanzar o retroceder y saltar de canción con el bisel, la corona y los botones.

Con el teléfono conectado, la búsqueda también abarca la biblioteca del teléfono, y el reloj puede controlar lo que suena en el teléfono.

## ¿Cómo funciona guardar una playlist en el reloj?

El reloj guarda la playlist y trae sus canciones del teléfono de una transferencia en una, para que una playlist larga no sature la conexión. El teléfono marca qué canciones se pueden guardar, y cada transferencia vuelve a comprobar el archivo antes de copiarlo. Cuando las canciones están en el reloj, la playlist suena con el teléfono apagado.

Los pasos están en la guía [Guarda una playlist en tu reloj Wear OS](/guides/save-playlist-to-watch/).

## ¿Cómo funciona el traspaso entre el reloj y el teléfono?

Abre la pantalla **Output** (salida) en el reloj y elige el otro dispositivo. Al pasar al teléfono se envían la cola y la posición del reloj, y el teléfono sigue desde ahí. Al pasar al reloj suena la copia de la canción que tiene el reloj, si la tiene; se reproduce en streaming, si es una canción en streaming; o se le pide al teléfono una copia temporal.

## ¿Cómo funciona el streaming en un reloj?

Un reloj conectado a un teléfono normalmente llega a internet por el enlace Bluetooth del teléfono, que es demasiado lento para un audio estable. Por eso, mientras una canción en streaming debe estar sonando, LMusic le pide Wi-Fi a Wear OS, lo espera hasta 4 segundos, carga en el búfer hasta 3 minutos por adelantado y reintenta los errores de red tres veces por canción. Si solo está disponible el enlace Bluetooth, baja a una calidad menor.

## ¿Cómo está pensada para cuidar la batería?

La reproducción estable no tiene animaciones continuas. El anillo de progreso se actualiza una vez por segundo, y las actualizaciones de posición se detienen cuando la página del reproductor está oculta o el reloj entra en modo ambiente. El audio sigue con la pantalla apagada.

## ¿Cómo se comportan el bisel y la corona?

Cada página tiene un único responsable de la entrada giratoria, y cada clic avanza exactamente un elemento en los biseles de los Galaxy. En la página del reproductor el bisel cambia el volumen; en las listas, desplaza. Puedes probarlo en el reloj de [la página de inicio](/#track-7).
