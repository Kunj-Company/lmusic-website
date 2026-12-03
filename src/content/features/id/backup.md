---
track: 9
short: Cadangan
title: Cadangan yang memindahkan statistik dan pengaturan ke ponsel baru
seoTitle: Cadangkan dan pindahkan statistik musik ke HP baru
kicker: Data
description: LMusic mencadangkan playlist, suka, riwayat, lirik, profil equalizer, dan pengaturan ke satu berkas, bisa tiap minggu, dan mencocokkan statistik di ponsel baru.
answer: LMusic bisa menyimpan playlist, lagu yang disukai, riwayat mendengarkan, lirik, profil equalizer, dan pengaturan Anda ke dalam satu berkas cadangan. Saat dipulihkan di ponsel baru, statistik Anda dicocokkan dengan lagu di sana lewat lokasi berkas, lalu judul dan artis, lalu album dan durasi. Pencadangan juga bisa berjalan sendiri setiap minggu.
accent: '#8C7A54'
art: stack
facts:
  - label: Cadangan otomatis
    value: Mingguan, opsional
  - label: Pemulihan
    value: Pilih yang ingin dikembalikan
  - label: Pembaruan
    value: Semua data tetap ada
  - label: Akun cloud
    value: Tidak perlu
points:
  - Playlist, suka, riwayat, lirik, equalizer, dan pengaturan dalam satu berkas.
  - Statistik dicocokkan dengan lagu Anda di ponsel baru.
  - Cadangan otomatis mingguan, opsional.
  - Pembaruan aplikasi dipasang di atas versi lama dan semuanya tetap ada.
faqs:
  - q: Apakah memperbarui LMusic menghapus data saya?
    a: Tidak. Setiap rilis dipasang sebagai pembaruan di atas versi yang sudah ada. Koleksi, playlist, statistik mendengarkan, dan pengaturan Anda tetap seperti semula.
  - q: Bagaimana cara memindahkan LMusic ke ponsel baru?
    a: Buat cadangan di Settings › Data pada ponsel lama, salin berkas cadangan dan musik Anda ke ponsel baru, pasang LMusic di sana, lalu pulihkan cadangannya. LMusic mencocokkan statistik dan playlist Anda dengan lagu yang ditemukannya.
  - q: Apa saja isi cadangan?
    a: Playlist, lagu yang disukai, riwayat mendengarkan, riwayat lewati, lirik yang ditemukan online, profil equalizer, lagu streaming yang pernah Anda putar, kualitas streaming, dan pengaturan aplikasi, termasuk pengaturan Focus, taman, dan widget.
  - q: Apakah musik saya ikut masuk ke cadangan?
    a: Tidak. Cadangan berisi data Anda tentang musik, bukan berkas audionya. Salin berkas musik ke ponsel baru secara terpisah.
  - q: Di mana cadangan otomatis disimpan?
    a: Di folder milik LMusic pada penyimpanan bersama ponsel. Android menghapus folder itu saat aplikasi dicopot, jadi salin satu cadangan ke tempat lain sebelum mencopot aplikasi.
published: 2026-12-03
updated: 2026-12-03
---

## Apa isi cadangan LMusic?

| Bagian | Isi |
|---|---|
| Data koleksi | Playlist, lagu yang disukai, lagu streaming yang pernah Anda putar |
| Riwayat | Riwayat mendengarkan, riwayat lewati, riwayat Focus dan taman |
| Lirik | Lirik yang ditemukan online atau yang Anda tambahkan |
| Suara | Profil equalizer, kualitas streaming dan unduhan |
| Pengaturan | Tampilan, pemutaran, haptik, gestur, widget, dan lainnya |

Kunci API yang Anda masukkan di aplikasi tidak pernah diekspor.

## Bagaimana pemulihan di ponsel baru bekerja?

Ponsel baru menyimpan berkas di lokasi yang berbeda dan memberinya ID internal yang berbeda. Karena itu, menyalin database begitu saja akan memutus hubungan antara lagu dan riwayatnya. LMusic menghubungkan kembali setiap lagu dalam tiga langkah: lewat lokasi berkas, lalu judul dan artis, lalu album dan durasi. Anda juga bisa memulihkan sebagian bagian saja.

Langkah lengkapnya ada di panduan [Memindahkan LMusic ke ponsel baru](/guides/move-lmusic-to-new-phone/).

## Bagaimana cadangan otomatis bekerja?

Aktifkan cadangan mingguan di **Settings › Data**. Setelah itu LMusic membuat cadangan setiap minggu tanpa perlu diminta.

## Apa yang terjadi pada data saya saat aplikasi diperbarui?

Tidak ada. Pembaruan ditandatangani dengan kunci yang sama dan dipasang di atas aplikasi yang sudah ada. Cadangan hanya diperlukan saat Anda berganti ponsel atau mencopot aplikasi.
