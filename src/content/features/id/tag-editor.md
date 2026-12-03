---
track: 4
short: Editor tag
title: Editor tag yang menulis ke berkas, dengan isi otomatis
seoTitle: Editor tag musik Android dengan isi otomatis
kicker: Tag
description: Edit judul, artis, artis album, tahun, komposer, lirik, ReplayGain, dan sampul di berkas MP3, FLAC, dan M4A. Isi otomatis dari MusicBrainz atau nama berkas.
answer: Editor tag LMusic menyimpan perubahan ke dalam berkas audio itu sendiri, jadi perubahan tetap ada saat Anda berganti ponsel atau pemutar. Editor ini mengedit judul, artis, album, artis album, tahun, genre, nomor lagu, nomor disk, komposer, lirik, ReplayGain, dan sampul. Isi otomatis menyarankan tag dari nama berkas dan folder Anda, atau dari MusicBrainz saat Anda memintanya.
accent: '#D98A1F'
art: grid
facts:
  - label: Menulis ke berkas
    value: 'Ya'
  - label: Format
    value: MP3, FLAC, M4A/AAC, OGG, Opus, WAV
  - label: Sumber online
    value: MusicBrainz
  - label: Akun atau kunci API
    value: Tidak ada
points:
  - Dua belas kolom, termasuk artis album, tahun, komposer, dan ReplayGain.
  - Isi otomatis dari nama berkas dan folder tanpa koneksi.
  - Hasil MusicBrainz diurutkan menurut judul, artis, album, dan durasi.
  - Lihat tiap kolom sebagai sekarang → baru dan centang yang Anda mau saja.
faqs:
  - q: Bisakah LMusic mengedit tag musik?
    a: Bisa. LMusic mengedit judul, artis, album, artis album, tahun, genre, nomor lagu, nomor disk, komposer, lirik, ReplayGain, dan sampul tertanam, lalu menulisnya ke dalam berkas audio.
  - q: Format berkas apa saja yang bisa ditulis editor tag?
    a: MP3, FLAC, dan M4A/AAC, plus OGG, Opus, dan WAV.
  - q: Bagaimana isi otomatis bekerja tanpa internet?
    a: Fitur ini membaca nama berkas (misalnya "01 - Artist - Title"), nama folder album (misalnya "Artist - Album (2019)"), dan hal yang sama di lagu-lagu lain dalam folder itu, lalu mengusulkan tag dari sana.
  - q: Apakah isi otomatis menimpa tag saya yang sudah ada?
    a: Hanya kolom yang Anda centang. Tiap saran ditampilkan sebagai nilai saat ini dan nilai baru secara berdampingan. Isi otomatis massal di Library health hanya mengisi kolom kosong dan tidak pernah mengganti tag yang sudah Anda punya.
  - q: Apakah koleksi saya dikirim ke MusicBrainz?
    a: Tidak. MusicBrainz hanya dihubungi saat Anda mengetuk Autofill pada sebuah lagu, dan hanya judul, artis, dan album lagu itu yang dicari.
published: 2026-12-03
updated: 2026-12-03
---

## Tag apa saja yang bisa diedit LMusic?

| Kolom | Catatan |
|---|---|
| Judul, artis, album | Hal dasar |
| Artis album | Menjaga kompilasi dan lagu kolaborasi tetap dalam satu album |
| Tahun, genre | Dipakai untuk pengurutan, halaman genre, dan statistik |
| Nomor lagu dan disk | Membetulkan urutan album |
| Komposer | Berguna untuk musik klasik dan musik film |
| Lirik | Polos atau berwaktu |
| ReplayGain | Nilai penyetaraan volume |
| Sampul | Tertanam di berkas |

## Bagaimana isi otomatis menyarankan tag?

Buka sebuah lagu, ketuk **Edit song**, lalu **Autofill** (isi otomatis). Ada dua jenis saran.

**Dari berkas Anda** berfungsi offline. Fitur ini membaca nama berkas, folder album, dan tag yang sama di lagu-lagu tetangganya.

**Online** mencari di MusicBrainz, database musik gratis dan terbuka, lalu mengurutkan hasil menurut seberapa cocok judul, artis, album, dan durasinya dengan berkas Anda. Sampul depan berasal dari Cover Art Archive. Tidak perlu akun atau kunci API, dan layanan ini hanya dihubungi saat Anda mengetuk Autofill.

Pilih satu hasil, dan LMusic menampilkan tiap kolom sebagai *sekarang → baru*. Centang yang Anda mau lalu ketuk Save. ID MusicBrainz juga disimpan di berkas, jadi alat lain bisa mengenali rilisnya.

## Bagaimana cara memperbaiki seluruh koleksi yang tag-nya berantakan?

**Settings › Library › Library health** menampilkan lagu yang tidak punya sampul, tahun, artis album, atau genre, dan menemukan duplikat. Isi otomatis massal lalu mengisi kolom kosong dalam satu kali jalan. Hanya yang kosong yang diisi.

Panduan [Memperbaiki tag dan sampul yang hilang dengan isi otomatis](/guides/fix-music-tags-autofill/) menjelaskan langkah-langkahnya.

## Bagaimana dengan lagu yang sama sekali tidak punya sampul?

**Cover studio** membuat sampul berpola dengan warna LMusic untuk lagu tanpa sampul dan menyimpannya ke dalam berkas. Sampul di situs ini digambar dengan cara yang sama.

## Mengapa penting tag ditulis ke dalam berkas?

Tag yang hanya disimpan di database aplikasi akan hilang saat Anda berganti aplikasi atau ponsel. Tag di dalam berkas ikut ke mana pun berkasnya pergi: ke ponsel baru, komputer, audio mobil, atau pemutar lain mana pun.
