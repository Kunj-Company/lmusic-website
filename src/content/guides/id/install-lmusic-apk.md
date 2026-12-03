---
title: Cara memasang LMusic di Android
description: Pasang LMusic di ponsel Android 13+ dalam sekitar dua menit. Unduh APK, izinkan pemasangan sekali, lalu buka. Pembaruan tidak menghapus data Anda.
answer: Untuk memasang LMusic, unduh berkas APK di ponsel Android Anda, buka, izinkan browser atau pengelola berkas memasang aplikasi saat Android bertanya, lalu ketuk Install. Prosesnya sekitar dua menit dan memerlukan Android 13 atau lebih baru. Versi berikutnya dipasang sebagai pembaruan, dan koleksi, playlist, serta statistik Anda tetap ada.
time: PT2M
minutes: 2
needs:
  - Ponsel dengan Android 13 atau lebih baru
  - Ruang kosong sekitar 80 MB
steps:
  - name: Unduh APK
    text: Di ponsel Anda, buka halaman unduhan LMusic dan ketuk Unduh APK. Berkasnya bernama LMusic-<version>.apk dan berukuran sekitar 80 MB.
  - name: Buka berkasnya
    text: Ketuk notifikasi unduhan, atau buka berkasnya dari folder Downloads di aplikasi Files.
  - name: Izinkan pemasangan sekali
    text: Pada kali pertama, Android memberi tahu bahwa browser atau pengelola berkas Anda tidak diizinkan memasang aplikasi. Ketuk Settings, aktifkan "Allow from this source" (izinkan dari sumber ini), lalu kembali.
  - name: Pasang dan buka
    text: Ketuk Install, lalu Open. Jika Play Protect bertanya apakah aplikasi perlu dipindai, Anda boleh mengizinkannya.
  - name: Beri akses ke musik Anda
    text: LMusic meminta izin membaca berkas audio. Izinkan, lalu periksa Settings › Library › Music folders untuk memilih folder mana yang dianggap musik.
faqs:
  - q: Apakah LMusic ada di Google Play Store?
    a: Tidak. LMusic dibagikan sebagai berkas APK dari halaman rilisnya di GitHub. Memasang APK secara langsung disebut sideloading dan merupakan fitur standar Android.
  - q: Apakah aman memasang APK ini?
    a: APK dibuat dari kode sumber yang terbuka, dan setiap rilis ditandatangani dengan kunci yang sama. Itulah sebabnya pembaruan bisa dipasang di atas aplikasi. Sebelum memasang, Anda bisa mencocokkan checksum SHA-256 berkas dengan yang ada di halaman unduhan.
  - q: Bagaimana cara memperbarui LMusic?
    a: Unduh APK yang lebih baru dan buka, lalu ketuk Update. LMusic juga memeriksa versi baru seminggu sekali dan memberi tahu Anda; Anda bisa mematikannya di Settings › About.
  - q: Mengapa Android memperingatkan saya soal memasang aplikasi tidak dikenal?
    a: Android menampilkan peringatan itu untuk aplikasi apa pun yang dipasang di luar toko aplikasi. Android bertanya apakah Anda memercayai aplikasi yang melakukan pemasangan (browser atau pengelola berkas Anda), dan Anda cukup mengizinkannya sekali.
related: [offline-music-player, backup]
published: 2026-12-03
updated: 2026-12-03
---

## Sebelum mulai

Periksa versi Android Anda di **Settings › About phone**. LMusic memerlukan Android 13 atau lebih baru. APK dibuat untuk ponsel ARM 64-bit, yang mencakup hampir semua ponsel Android masa kini.

## Setelah memasang

LMusic memindai folder yang Anda izinkan dan menyusun koleksi Anda. Koleksi besar butuh sekitar satu menit pada kali pertama. Jika ada musik yang tidak muncul, tambahkan foldernya di **Settings › Library › Music folders**.

## Bagaimana dengan aplikasi jam tangan?

LMusic juga punya aplikasi untuk jam tangan Wear OS. Lihat [halaman jam tangan](/features/wear-os/) untuk mengetahui fungsinya.

## Jika pemasangan gagal

- **"App not installed"**: mungkin Anda punya build yang ditandatangani dengan kunci berbeda. Buat cadangan dari Settings › Data, copot aplikasi lama, lalu pasang lagi dan pulihkan.
- **"There was a problem parsing the package"**: unduhan terputus, atau ponsel memakai Android 12 atau lebih lama. Unduh lagi berkasnya dan periksa versi Android.
