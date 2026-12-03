---
track: 2
short: Ecualizador
title: Un ecualizador integrado que suena igual en todos los teléfonos
seoTitle: Ecualizador para Android dentro del reproductor
kicker: Sonido
description: 'El ecualizador de LMusic funciona dentro del reproductor, con modos simple, gráfico (10, 15 o 31 bandas) y paramétrico, 20 preajustes y un perfil por salida.'
answer: 'LMusic tiene su propio ecualizador, que procesa el audio dentro del reproductor en vez de pasárselo al efecto del sistema del teléfono. Por eso suena igual en todos los teléfonos, altavoces y auriculares. Tiene modos simple, gráfico y paramétrico, 20 preajustes, deshacer, mantener para comparar y un perfil distinto para cada salida.'
accent: '#8B7CF6'
art: bars
facts:
  - label: Modos
    value: Simple, gráfico, paramétrico
  - label: Bandas del modo gráfico
    value: 10, 15 o 31
  - label: Preajustes
    value: '20'
  - label: Perfiles
    value: Uno por salida
points:
  - Funciona dentro del reproductor, así que no depende de los efectos de audio del fabricante del teléfono.
  - 10, 15 o 31 bandas gráficas, o filtros paramétricos que colocas tú.
  - Un perfil distinto para cada par de auriculares o altavoz.
  - Deshacer, mantener para comparar y una curva de respuesta que puedes plegar.
faqs:
  - q: '¿LMusic tiene ecualizador?'
    a: 'Sí. LMusic tiene un ecualizador integrado con modos simple, gráfico y paramétrico. El modo gráfico ofrece 10, 15 o 31 bandas, y hay 20 preajustes como Más graves, Voz, Rock y Noche.'
  - q: '¿Por qué el ecualizador de LMusic suena igual en todos los teléfonos?'
    a: 'Porque hace el filtrado él mismo. Muchos reproductores activan el ecualizador del sistema del teléfono, que cada fabricante implementa de forma distinta. LMusic aplica sus propios filtros al audio antes de que llegue a la salida del teléfono, así que el resultado no depende del dispositivo.'
  - q: '¿Puedo tener ajustes de ecualizador distintos para distintos auriculares?'
    a: 'Sí. Activa "Separate settings per output" (ajustes separados por salida) en el menú del ecualizador. LMusic guarda entonces un perfil por salida, reconoce los dispositivos Bluetooth y USB por su nombre de producto y cambia de perfil cuando los conectas.'
  - q: '¿Puedo importar un perfil de AutoEq o EqualizerAPO?'
    a: 'Sí. LMusic lee texto con el formato de EqualizerAPO, pegado o abierto desde un archivo, incluidos los resultados de AutoEq, como filtros paramétricos o como puntos gráficos.'
  - q: '¿El ecualizador funciona mientras transmito a otro dispositivo?'
    a: 'No. El ecualizador se omite mientras transmites, porque el dispositivo receptor reproduce el audio por su cuenta.'
published: 2026-12-03
updated: 2026-12-03
---

## ¿En qué se diferencia el ecualizador de LMusic del ecualizador del sistema Android?

El ecualizador del sistema Android es un efecto que cada fabricante implementa a su manera, y algunos teléfonos no lo incluyen o lo limitan a cinco bandas. LMusic no lo usa. Filtra él mismo el audio ya decodificado y luego entrega el resultado.

De ahí salen dos cosas. Los mismos ajustes suenan igual en un Pixel, en un Galaxy o en cualquier otro teléfono. Y la app puede ofrecer cosas que el efecto del sistema no puede, como 31 bandas, filtros paramétricos y un preamplificador con un limitador que evita que el audio amplificado sature.

## ¿Cuáles son los tres modos del ecualizador?

| Modo | Para quién | Qué controlas |
|---|---|---|
| Simple | Cualquiera | Graves, medios y agudos, más los preajustes |
| Gráfico | La mayoría de los oyentes | 10, 15 o 31 bandas fijas |
| Paramétrico | Quienes miden | El tipo, la frecuencia, la ganancia y el ancho de cada filtro |

Graves, medios y agudos no son ajustes aparte. Mueven las bandas gráficas, así que cambiar de modo nunca pierde tu curva. Cambiar entre 10, 15 y 31 bandas también conserva la forma de la curva.

## ¿Qué preajustes incluye?

LMusic trae 20 preajustes: Plano, Más graves, Menos graves, Más agudos, Menos agudos, Voz, Rock, Pop, Jazz, Clásica, Electrónica, Hip-hop, Acústica, R&B, Dance, Metal, Sonoridad, Altavoces pequeños, Noche y Voz hablada.

Puedes probar algunos en el ecualizador de [la página de inicio](/#track-2). Usa los mismos valores de preajuste que la app.

## ¿Cómo funcionan los perfiles por salida?

Con **Separate settings per output** activado, LMusic guarda un perfil de ecualizador para cada lugar por donde sale el sonido: el altavoz del teléfono, los auriculares con cable y cada dispositivo Bluetooth o USB por su nombre. Conecta tus auriculares y se aplica su perfil; desconéctalos y vuelve el perfil del altavoz.

Hay una versión paso a paso en la guía [Configura un ecualizador distinto para cada par de auriculares](/guides/equalizer-per-headphone/).

## ¿Qué más hay en los controles de sonido?

- **Deshacer** para cada cambio, y **mantener para comparar** para oír el sonido con el ecualizador apagado.
- Una **curva de respuesta** que muestra el efecto combinado de todas las bandas y que puedes plegar.
- **Preamplificador**, **balance**, **amplitud estéreo** y un interruptor de **mono**.
- Un **limitador** que evita que el audio amplificado sature.

## ¿El ecualizador afecta a la calidad del audio?

Con el ecualizador apagado, la ruta del audio queda intacta, y el modo Hi-Fi puede dejar pasar el audio de alta resolución en coma flotante. Mientras el ecualizador está encendido, LMusic procesa el audio por la ruta estándar para poder aplicar los filtros.
