---
track: 3
short: Lirik tersinkron
title: Lirik tersinkron yang mengikuti lagu, dicarikan untuk Anda
seoTitle: Lirik tersinkron di pemutar musik Android
kicker: Lirik
description: LMusic menampilkan lirik tersinkron dari berkas, berkas .lrc di sebelahnya, atau pencarian online gratis di LRCLIB. Tidak ada yang ditulis ke berkas audio Anda.
answer: LMusic menampilkan lirik baris demi baris seirama dengan lagu. LMusic memakai lirik berwaktu yang sudah dimiliki lagu (tersimpan di aplikasi, tertanam di berkas, atau berkas .lrc di sebelahnya) dan, jika tidak ada, mencari lagunya di LRCLIB, database lirik gratis. Pencarian ini aktif secara default dan bisa dimatikan.
accent: '#E0457B'
art: lines
facts:
  - label: Lirik berwaktu
    value: 'Ya'
  - label: Sumber online
    value: LRCLIB
  - label: Membaca berkas .lrc
    value: 'Ya'
  - label: Mengubah berkas Anda
    value: 'Tidak'
points:
  - Lirik baris demi baris yang bergulir mengikuti lagu.
  - Memakai lirik tertanam dan berkas .lrc lebih dulu, tanpa online.
  - Mencari lirik tersinkron yang belum ada di LRCLIB selagi lagu diputar.
  - Tidak pernah mengganti lirik yang Anda ketik atau impor.
faqs:
  - q: Apakah LMusic menampilkan lirik tersinkron?
    a: Ya. LMusic menampilkan lirik tersinkron dengan waktu yang menyorot baris saat ini. Lirik dibaca dari tag berkas atau dari berkas .lrc bernama sama, dan yang belum ada bisa dicari secara online.
  - q: Dari mana LMusic mendapatkan lirik?
    a: Pertama dari yang sudah dimiliki lagu, yaitu lirik yang tersimpan di aplikasi, lirik yang tertanam di berkas, atau berkas .lrc di sebelahnya. Jika tidak ada yang berwaktu, LMusic bertanya ke LRCLIB, database lirik gratis dan terbuka, untuk lagu yang sedang diputar.
  - q: Bisakah saya menghentikan LMusic mencari lirik secara online?
    a: Bisa. Matikan "Find synced lyrics online" di Settings › Lyrics. LMusic lalu hanya memakai lirik yang sudah ada di ponsel Anda.
  - q: Apakah LMusic menulis lirik ke berkas musik saya?
    a: Tidak dengan sendirinya. Lirik yang ditemukan online disimpan di database aplikasi, jadi ikut masuk ke cadangan, dan tidak ada yang ditulis ke berkas audio atau di sebelahnya. Editor tag hanya menulis lirik ke berkas saat Anda memintanya.
published: 2026-12-03
updated: 2026-12-03
---

## Bagaimana LMusic menemukan lirik tersinkron?

LMusic memeriksa sumber dalam urutan tetap dan berhenti di sumber pertama yang punya baris berwaktu:

1. Lirik yang sudah tersimpan untuk lagu itu di LMusic.
2. Lirik yang tertanam di tag berkas audio.
3. Berkas `.lrc` di sebelah berkas audio.
4. Pencarian online di LRCLIB, untuk lagu yang sedang diputar.

Pencarian online lebih dulu mencoba judul, artis, dan album yang persis, lalu tanpa album, lalu pencarian bebas. Lirik berwaktu lebih diutamakan daripada lirik polos, dan hasil yang durasinya tidak cocok dengan berkas Anda dibuang, jadi versi live tidak mendapat pewaktuan versi studio.

## Apa yang dikirim saat lirik dicari?

Hanya yang diperlukan untuk menemukan lagunya: judul, artis, album, dan durasi. Tidak ada akun, ID perangkat, atau riwayat mendengarkan yang dikirim. Pencarian dilakukan untuk satu lagu yang sedang diputar; LMusic tidak pernah memindai seluruh koleksi Anda ke layanan itu.

## Bagaimana jika lirik tidak ditemukan?

LMusic mengingat selama tiga hari bahwa tidak ada yang ditemukan, dan selama tujuh hari bahwa hanya teks polos yang ditemukan, lalu mencari lagi. Pencarian yang gagal karena Anda sedang offline tidak diingat, jadi akan dicoba lagi saat lagu itu diputar berikutnya.

## Bisakah saya menambah atau memperbaiki lirik sendiri?

Bisa. Anda bisa mengetik atau menempel lirik di editor tag, atau mengimpor berkas `.lrc`. Lirik yang Anda masukkan sendiri tidak pernah diganti oleh hasil online. Jika Anda lebih suka hasil online meski berkas sudah punya lirik, atur prioritas sumber ke **Online first**.

## Apakah lirik berfungsi untuk lagu streaming?

Ya. Lagu yang Anda streaming dicari dengan cara yang sama. Lagu itu tidak punya berkas di ponsel, jadi langkah lirik tertanam dan `.lrc` dilewati.
