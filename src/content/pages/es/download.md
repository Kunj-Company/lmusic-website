---
title: Descargar LMusic para Android
seoTitle: Descargar LMusic {{version}} para Android (APK)
description: 'Descarga el APK de LMusic {{version}} para Android 13 y posteriores. Un reproductor de música gratuito, de código abierto y sin cuenta, con pasos de instalación.'
kicker: Versión {{version}}
answer: 'La versión actual de LMusic es la {{version}}, publicada el {{versionDate}}. Es un APK gratuito de {{apkMb}} MB para teléfonos con {{minAndroid}} o posterior. Descarga el archivo, ábrelo y permite la instalación. Las actualizaciones se instalan sobre la app y conservan tus datos.'
updated: 2026-12-03
---

## ¿Cómo lo instalo?

1. En tu teléfono, toca **Descargar** arriba.
2. Abre el archivo descargado.
3. La primera vez, Android te pide que permitas las instalaciones desde tu navegador o tu gestor de archivos. Permítelo una vez.
4. Toca **Instalar** y luego **Abrir**.

La [guía de instalación](/guides/install-lmusic-apk/) explica cada paso y qué hacer si la instalación falla.

## ¿Qué necesito?

| Dispositivo | Requisito |
|---|---|
| Teléfono | {{minAndroid}} o posterior, ARM de 64 bits |
| Reloj (opcional) | {{minWear}} o posterior, redondo o cuadrado |
| Almacenamiento | Unos {{apkMb}} MB para la descarga |
| Cuenta | Ninguna |

## ¿Cómo compruebo que el archivo es auténtico?

Compara la suma de verificación SHA-256 del archivo con la de abajo. En un ordenador, ejecuta `shasum -a 256 {{apkName}}` (macOS, Linux) o `Get-FileHash {{apkName}}` (Windows PowerShell).

`{{sha256}}`

Cada versión está firmada con la misma clave. Por eso un APK más reciente se instala como actualización, y por eso Android rechaza un archivo firmado por otra persona.

## ¿Cómo funcionan las actualizaciones?

Descarga el APK más reciente, ábrelo y toca **Actualizar**. Tu biblioteca, tus playlists, tus estadísticas de escucha y tus ajustes quedan como están. LMusic busca una versión nueva una vez por semana y te avisa. El [historial de cambios](/changelog/) recoge lo que cambió en cada versión, y las [versiones anteriores]({{releasesUrl}}) están en GitHub.

## ¿Puedo compilarlo yo mismo?

Sí. El [código fuente]({{repo}}) es público bajo la licencia MIT. Ábrelo en Android Studio y ejecuta la configuración `app`, o ejecuta `./gradlew :app:assembleDebug`.
