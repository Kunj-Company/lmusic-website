---
track: 9
short: Backups
title: Backups that move your stats and settings to a new phone
seoTitle: Back up and move music stats to a new phone
kicker: Data
description: LMusic backs up playlists, likes, listening history, lyrics, equalizer profiles and settings to one file, weekly if you want, and matches stats on a new phone.
answer: LMusic can save your playlists, likes, listening history, lyrics, equalizer profiles and settings into one backup file. Restoring it on a new phone matches your stats to the songs there by file path, then title and artist, then album and length. Backups can also run on their own every week.
accent: '#8C7A54'
art: stack
facts:
  - label: Automatic backups
    value: Weekly, optional
  - label: Restore
    value: Choose what to bring back
  - label: Updates
    value: Keep all your data
  - label: Cloud account
    value: Not needed
points:
  - Playlists, likes, history, lyrics, equalizer and settings in one file.
  - Stats are matched to your songs on a new phone.
  - Optional weekly automatic backup.
  - App updates install on top and keep everything.
faqs:
  - q: Does updating LMusic delete my data?
    a: No. Each release installs as an update on top of the one you have. Your library, playlists, listening stats and settings stay as they are.
  - q: How do I move LMusic to a new phone?
    a: Create a backup in Settings › Data on the old phone, copy the backup file and your music to the new phone, install LMusic there and restore the backup. LMusic matches your stats and playlists to the songs it finds.
  - q: What does a backup include?
    a: Playlists, liked songs, listening history, skip history, lyrics found online, equalizer profiles, the streamed songs you have played, streaming quality and the app's settings, including Focus, garden and widget settings.
  - q: Is my music itself in the backup?
    a: No. The backup holds your data about the music, not the audio files. Copy the music files to the new phone separately.
  - q: Where are automatic backups stored?
    a: In LMusic's own folder in the phone's shared storage. Android deletes that folder when the app is uninstalled, so copy a backup somewhere else before uninstalling.
published: 2026-12-03
updated: 2026-12-03
---

## What is in an LMusic backup?

| Section | Contents |
|---|---|
| Library data | Playlists, liked songs, streamed songs you have played |
| History | Listening history, skip history, Focus and garden history |
| Lyrics | Lyrics found online or added by you |
| Sound | Equalizer profiles, streaming and download quality |
| Settings | Appearance, playback, haptics, gestures, widgets and the rest |

API keys you have entered in the app are never exported.

## How does restoring on a new phone work?

A new phone stores files at different paths and gives them different internal IDs, so a plain copy of the database would lose the link between a song and its history. LMusic re-links each song in three steps: by file path, then by title and artist, then by album and length. You can also restore only some sections.

The full walk-through is in the guide [Move LMusic to a new phone](/guides/move-lmusic-to-new-phone/).

## How do automatic backups work?

Turn on the weekly backup in **Settings › Data**. LMusic then writes a backup every week without being asked.

## What happens to my data when I update the app?

Nothing. Updates are signed with the same key and install over the existing app. A backup is only needed when you change phones or uninstall.
