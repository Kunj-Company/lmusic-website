---
title: Cómo instalar LMusic en Android
description: 'Instala LMusic en un teléfono Android 13+ en unos dos minutos. Descarga el APK, permite instalarlo una vez y ábrelo. Las actualizaciones conservan tus datos.'
answer: 'Para instalar LMusic, descarga el archivo APK en tu teléfono Android, ábrelo, permite que tu navegador o tu gestor de archivos instale apps cuando Android te lo pida y toca Instalar. Lleva unos dos minutos y requiere Android 13 o posterior. Las versiones siguientes se instalan como actualizaciones y conservan tu biblioteca, tus playlists y tus estadísticas.'
time: PT2M
minutes: 2
needs:
  - Un teléfono con Android 13 o posterior
  - Unos 80 MB de espacio libre
steps:
  - name: Descarga el APK
    text: En tu teléfono, abre la página de descarga de LMusic y toca Descargar APK. El archivo se llama LMusic-<version>.apk y pesa unos 80 MB.
  - name: Abre el archivo
    text: Toca la notificación de la descarga, o abre el archivo desde tu carpeta de descargas en la app Archivos.
  - name: Permite la instalación una vez
    text: 'La primera vez, Android avisa de que tu navegador o tu gestor de archivos no tiene permiso para instalar apps. Toca Ajustes, activa "Permitir desde esta fuente" y vuelve atrás.'
  - name: Instala y abre
    text: Toca Instalar y luego Abrir. Si Play Protect pregunta si quieres analizar la app, puedes dejar que lo haga.
  - name: Da acceso a tu música
    text: LMusic pide permiso para leer archivos de audio. Concédelo y luego revisa Settings › Library › Music folders para elegir qué carpetas cuentan como música.
faqs:
  - q: '¿LMusic está en Google Play Store?'
    a: 'No. LMusic se distribuye como archivo APK desde su página de versiones en GitHub. Instalar un APK directamente se llama sideloading y es una función estándar de Android.'
  - q: '¿Es seguro instalar el APK?'
    a: 'El APK se compila a partir de código fuente público, y cada versión está firmada con la misma clave; por eso las actualizaciones se instalan sobre la app. Antes de instalar, puedes comparar la suma de verificación SHA-256 del archivo con la de la página de descarga.'
  - q: '¿Cómo actualizo LMusic?'
    a: 'Descarga el APK más reciente, ábrelo y toca Actualizar. LMusic también busca una versión nueva una vez por semana y te avisa; puedes desactivarlo en Settings › About.'
  - q: '¿Por qué Android me advierte sobre instalar apps desconocidas?'
    a: 'Android muestra esa advertencia con cualquier app instalada fuera de una tienda de apps. Te pregunta si confías en la app que hace la instalación (tu navegador o tu gestor de archivos), y se lo permites una vez.'
related: [offline-music-player, backup]
published: 2026-12-03
updated: 2026-12-03
---

## Antes de empezar

Comprueba tu versión de Android en **Ajustes › Acerca del teléfono**. LMusic requiere Android 13 o posterior. El APK está compilado para teléfonos ARM de 64 bits, lo que abarca casi todos los teléfonos Android actuales.

## Después de instalar

LMusic analiza las carpetas que permitiste y arma tu biblioteca. Las bibliotecas grandes tardan un minuto la primera vez. Si falta música, añade su carpeta en **Settings › Library › Music folders**.

## ¿Y la app para el reloj?

LMusic también tiene una app para relojes Wear OS. Consulta la [página del reloj](/features/wear-os/) para ver qué hace.

## Si la instalación falla

- **"No se instaló la aplicación"**: puede que tengas una compilación firmada con otra clave. Haz una copia de seguridad en Settings › Data, desinstala la app antigua, vuelve a instalar y restaura.
- **"Se produjo un problema al analizar el paquete"**: la descarga se cortó, o el teléfono tiene Android 12 o anterior. Descarga el archivo de nuevo y comprueba la versión de Android.
