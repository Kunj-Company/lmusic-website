---
title: Move LMusic to a new phone
description: Take your LMusic playlists, likes, listening stats, lyrics, equalizer profiles and settings to a new Android phone with one backup file.
answer: On the old phone, create a backup in LMusic under Settings › Data. Copy the backup file and your music folders to the new phone, install LMusic, let it scan the music, then restore the backup. LMusic matches your playlists and listening stats to the songs on the new phone.
time: PT10M
minutes: 10
needs:
  - Both phones, or a computer to copy files between them
  - Your music files
steps:
  - name: Back up on the old phone
    text: Open Settings › Data and create a backup. Save the file somewhere you can reach from the new phone.
  - name: Copy your music
    text: Copy your music folders to the new phone. Keeping the same folder names helps LMusic match songs exactly.
  - name: Install LMusic on the new phone
    text: Download and install the APK, then allow access to your music and let the first scan finish.
  - name: Restore the backup
    text: Open Settings › Data, choose Restore and pick the backup file. You can restore everything or only some sections.
  - name: Check the result
    text: Open Stats and a few playlists. Songs are matched by file path first, then by title and artist, then by album and length.
faqs:
  - q: Do I need to copy the music before restoring?
    a: Yes. Stats and playlists are linked to songs, so the songs need to be in the library before the backup is restored.
  - q: What if some songs are not matched?
    a: The restore reports anything it could not match. That usually means the file is missing on the new phone or its tags changed. Copy the file over and restore that section again.
  - q: Can I restore only my playlists?
    a: Yes. The restore screen lets you choose which sections to bring back.
related: [backup, listening-stats]
published: 2026-12-03
updated: 2026-12-03
---

## What comes across

Playlists, liked songs, listening and skip history, lyrics, equalizer profiles, streamed songs you have played, and settings. The audio files themselves are not in the backup, which is why you copy them separately.

## Keep a weekly backup anyway

Turn on the weekly automatic backup in **Settings › Data** and you will always have a recent file. Automatic backups are stored in the app's own folder, which Android removes when the app is uninstalled, so copy one elsewhere before uninstalling.

## Signing in again

Sign-ins to online sources are not carried in a backup. Sign in again on the new phone if you use them.
