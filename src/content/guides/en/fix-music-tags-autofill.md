---
title: Fix missing tags and covers with autofill
description: Use LMusic's autofill to repair missing or wrong music tags from filenames or MusicBrainz, one song at a time or across your library with Library health.
answer: To fix one song, open it in LMusic, tap Edit song, then Autofill, pick a match, tick the fields you want and tap Save. To fix many, open Settings › Library › Library health and run batch autofill, which fills empty tags only and never replaces a tag you already have.
time: PT5M
minutes: 5
needs:
  - LMusic on your phone
  - A connection, only for online matches
steps:
  - name: Open the tag editor
    text: Open the song's menu and tap Edit song.
  - name: Tap Autofill
    text: LMusic lists suggestions from your files (filename, folder and neighbouring tracks) and, when you are online, matches from MusicBrainz ranked by how well they fit.
  - name: Pick a match
    text: Choose the suggestion that matches your release. Check the album and the length if there are several versions.
  - name: Choose the fields
    text: Each field is shown as now → new. Tick the ones you want to change and leave the rest.
  - name: Save
    text: Tap Save. The tags and cover are written into the audio file.
  - name: Fix the rest in one go
    text: Open Settings › Library › Library health to see songs with missing artwork, year, album artist or genre, and run batch autofill on them.
faqs:
  - q: Will batch autofill overwrite tags I fixed by hand?
    a: No. Batch autofill only fills fields that are empty.
  - q: Why is the wrong album suggested?
    a: Many songs exist on several releases, such as a single, an album and a compilation. Choose the match whose album and length fit your file. Filling in the album first makes the ranking more accurate.
  - q: Does autofill work offline?
    a: The suggestions from your files do. Matches from MusicBrainz and covers from Cover Art Archive need a connection.
related: [tag-editor]
published: 2026-12-03
updated: 2026-12-03
---

## Name your files well and autofill gets easier

Offline autofill understands common patterns:

| Where | Pattern | Read as |
|---|---|---|
| Filename | `01 - Artist - Title` | Track, artist, title |
| Folder | `Artist - Album (2019)` | Artist, album, year |
| Neighbouring tracks | Same album artist on every track | Album artist |

## What happens to songs with no cover

If no cover is found, **Cover studio** can make a pattern cover and save it into the file, so the song no longer shows a blank square.

## Is it safe for my files?

Tag changes rewrite the file's tag block and leave the audio untouched. If you sync your music with another device, the changed files will sync again.
