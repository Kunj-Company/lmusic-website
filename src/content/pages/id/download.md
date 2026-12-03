---
title: Unduh LMusic untuk Android
seoTitle: Unduh LMusic {{version}} untuk Android (APK)
description: Unduh APK LMusic {{version}} untuk Android 13 ke atas. Pemutar musik gratis dan open source tanpa akun, lengkap dengan langkah pemasangan dan checksum.
kicker: Versi {{version}}
answer: Versi LMusic saat ini adalah {{version}}, dirilis pada {{versionDate}}. Bentuknya APK gratis berukuran {{apkMb}} MB untuk ponsel dengan {{minAndroid}} atau lebih baru. Unduh berkasnya, buka, lalu izinkan pemasangan. Pembaruan dipasang di atas aplikasi dan data Anda tetap ada.
updated: 2026-12-03
---

## Bagaimana cara memasangnya?

1. Ketuk **Unduh** di atas dari ponsel Anda.
2. Buka berkas yang sudah diunduh.
3. Pada kali pertama, Android meminta Anda mengizinkan pemasangan dari browser atau pengelola berkas. Izinkan sekali.
4. Ketuk **Install**, lalu **Open**.

[Panduan pemasangan](/guides/install-lmusic-apk/) membahas tiap langkah dan apa yang harus dilakukan jika pemasangan gagal.

## Apa yang saya butuhkan?

| Perangkat | Persyaratan |
|---|---|
| Ponsel | {{minAndroid}} atau lebih baru, ARM 64-bit |
| Jam tangan (opsional) | {{minWear}} atau lebih baru, bulat atau persegi |
| Penyimpanan | Sekitar {{apkMb}} MB untuk unduhan |
| Akun | Tidak perlu |

## Bagaimana cara memastikan berkasnya asli?

Bandingkan checksum SHA-256 berkas dengan yang ada di bawah ini. Di komputer, jalankan `shasum -a 256 {{apkName}}` (macOS, Linux) atau `Get-FileHash {{apkName}}` (Windows PowerShell).

`{{sha256}}`

Setiap rilis ditandatangani dengan kunci yang sama. Itulah sebabnya APK yang lebih baru dipasang sebagai pembaruan, dan Android menolak berkas yang ditandatangani pihak lain.

## Bagaimana pembaruan bekerja?

Unduh APK yang lebih baru dan buka, lalu ketuk **Update**. Koleksi, playlist, statistik mendengarkan, dan pengaturan Anda tetap seperti semula. LMusic memeriksa versi baru seminggu sekali dan memberi tahu Anda. [Catatan perubahan](/changelog/) memuat apa yang berubah di tiap rilis, dan [versi lama]({{releasesUrl}}) ada di GitHub.

## Bisakah saya mem-build-nya sendiri?

Bisa. [Kode sumbernya]({{repo}}) terbuka dengan lisensi MIT. Buka di Android Studio dan jalankan konfigurasi `app`, atau jalankan `./gradlew :app:assembleDebug`.
