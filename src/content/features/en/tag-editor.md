---
track: 4
short: Tag editor
title: A tag editor that writes into the file, with autofill
seoTitle: Music tag editor for Android with autofill
kicker: Tags
description: Edit title, artist, album artist, year, composer, lyrics, ReplayGain and cover art in MP3, FLAC and M4A files. Autofill from MusicBrainz or your filenames.
answer: LMusic's tag editor saves changes into the audio file itself, so they survive a new phone or another player. It edits title, artist, album, album artist, year, genre, track, disc, composer, lyrics, ReplayGain and cover art. Autofill suggests tags from your filenames and folders, or from MusicBrainz when you ask.
accent: '#D98A1F'
art: grid
facts:
  - label: Writes to the file
    value: 'Yes'
  - label: Formats
    value: MP3, FLAC, M4A/AAC, OGG, Opus, WAV
  - label: Online source
    value: MusicBrainz
  - label: Account or API key
    value: None
points:
  - Twelve fields including album artist, year, composer and ReplayGain.
  - Autofill from filenames and folders with no connection.
  - MusicBrainz matches ranked by title, artist, album and length.
  - See every field as now → new and tick only what you want.
faqs:
  - q: Can LMusic edit music tags?
    a: Yes. LMusic edits title, artist, album, album artist, year, genre, track number, disc number, composer, lyrics, ReplayGain and embedded cover art, and writes them into the audio file.
  - q: Which file formats can the tag editor write?
    a: MP3, FLAC and M4A/AAC, plus OGG, Opus and WAV.
  - q: How does autofill work without the internet?
    a: It reads the filename (for example "01 - Artist - Title"), the album folder name (for example "Artist - Album (2019)") and what the other tracks in the same folder agree on, and proposes tags from those.
  - q: Does autofill overwrite my existing tags?
    a: Only the fields you tick. Each suggestion is shown as the current value and the new value side by side. Batch autofill in Library health fills empty fields only and never replaces a tag you already have.
  - q: Is my library sent to MusicBrainz?
    a: No. MusicBrainz is contacted only when you tap Autofill on a song, and only that song's title, artist and album are searched.
published: 2026-12-03
updated: 2026-12-03
---

## Which tags can LMusic edit?

| Field | Notes |
|---|---|
| Title, artist, album | The basics |
| Album artist | Keeps compilations and features under one album |
| Year, genre | Used by sorting, genre pages and stats |
| Track and disc number | Fixes album order |
| Composer | Useful for classical and film music |
| Lyrics | Plain or timed |
| ReplayGain | Volume levelling values |
| Cover art | Embedded in the file |

## How does autofill suggest tags?

Open a song, tap **Edit song**, then **Autofill**. There are two kinds of suggestion.

**From your files** works offline. It reads the filename, the album folder and the tags that neighbouring tracks share.

**Online** searches MusicBrainz, a free and open music database, and ranks matches by how well the title, artist, album and duration fit your file. Front covers come from Cover Art Archive. It needs no account and no API key, and it is contacted only when you tap Autofill.

Pick a match and LMusic lists each field as *now → new*. Tick the ones you want and tap Save. The MusicBrainz IDs are stored in the file as well, so other tools can recognise the release.

## How do I fix a whole library of bad tags?

**Settings › Library › Library health** lists songs with missing artwork, year, album artist or genre, and finds duplicates. Batch autofill then fills the empty fields in one pass. It only fills what is empty.

The guide [Fix missing tags and covers with autofill](/guides/fix-music-tags-autofill/) walks through it.

## What about songs with no cover at all?

**Cover studio** makes a pattern cover in LMusic's colours for a song without artwork and saves it into the file. The covers on this website are drawn the same way.

## Why does it matter that tags are written into the file?

Tags kept only in an app's database disappear when you change apps or phones. Tags in the file travel with it: to a new phone, a computer, a car stereo or any other player.
