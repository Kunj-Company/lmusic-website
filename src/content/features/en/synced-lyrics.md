---
track: 3
short: Synced lyrics
title: Synced lyrics that follow the song, found for you
seoTitle: Synced lyrics player for Android
kicker: Lyrics
description: LMusic shows time-synced lyrics from the file, a .lrc beside it, or a free online lookup on LRCLIB. Nothing is written into your audio files.
answer: LMusic shows lyrics line by line in time with the song. It uses timed lyrics the song already has (stored in the app, embedded in the file, or a .lrc file next to it) and, when there are none, looks the song up on LRCLIB, a free lyrics database. The lookup is on by default and can be turned off.
accent: '#E0457B'
art: lines
facts:
  - label: Timed lyrics
    value: 'Yes'
  - label: Online source
    value: LRCLIB
  - label: Reads .lrc files
    value: 'Yes'
  - label: Changes your files
    value: 'No'
points:
  - Line-by-line lyrics that scroll with the song.
  - Uses embedded lyrics and .lrc files first, without going online.
  - Finds missing synced lyrics on LRCLIB as the song plays.
  - Never replaces lyrics you typed or imported.
faqs:
  - q: Does LMusic show synced lyrics?
    a: Yes. LMusic shows time-synced lyrics that highlight the current line. It reads them from the file's tags or from a .lrc file with the same name, and can look up missing ones online.
  - q: Where does LMusic get lyrics from?
    a: First from what the song already has, which is lyrics saved in the app, lyrics embedded in the file, or a .lrc file beside it. If none of those are timed, it asks LRCLIB, a free and open lyrics database, for the song that is playing.
  - q: Can I stop LMusic from looking up lyrics online?
    a: Yes. Turn off "Find synced lyrics online" in Settings › Lyrics. LMusic then uses only the lyrics already on your phone.
  - q: Does LMusic write lyrics into my music files?
    a: Not on its own. Lyrics found online are saved in the app's database, so they are included in backups, and nothing is written into the audio file or next to it. The tag editor writes lyrics into a file only when you ask it to.
published: 2026-12-03
updated: 2026-12-03
---

## How does LMusic find synced lyrics?

It works through sources in a fixed order and stops at the first one that has timed lines:

1. Lyrics already saved for the song in LMusic.
2. Lyrics embedded in the audio file's tags.
3. A `.lrc` file next to the audio file.
4. An online lookup on LRCLIB, for the song being played.

The online lookup tries the exact title, artist and album first, then without the album, then a search. It prefers timed lyrics over plain ones and drops results whose length does not match your file, so a live version does not get the studio timing.

## What is sent when lyrics are looked up?

Only what is needed to find the song: its title, artist, album and length. No account, device ID or listening history is sent. The lookup happens for the one song that is playing; LMusic never scans your whole library against the service.

## What if no lyrics are found?

LMusic remembers that nothing was found for three days, and that only plain text was found for seven, then looks again. Lookups that failed because you were offline are not remembered, so they are retried the next time the song plays.

## Can I add or fix lyrics myself?

Yes. You can type or paste lyrics in the tag editor, or import a `.lrc` file. Lyrics you entered yourself are never replaced by an online result. If you prefer online results even when the file has lyrics, set the source priority to **Online first**.

## Do lyrics work for streamed songs?

Yes. Songs you stream are looked up the same way. They have no file on the phone, so the embedded and `.lrc` steps are skipped.
