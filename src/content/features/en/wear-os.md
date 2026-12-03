---
track: 7
short: On your wrist
title: A Wear OS music player that works without your phone
seoTitle: Wear OS music player that works without a phone
kicker: Watch
description: LMusic for Wear OS plays music stored on the watch, searches and streams on its own, saves playlists offline and hands playback to and from your phone.
answer: LMusic has a Wear OS app that stays useful when your phone is not there. It plays songs saved on the watch, searches the watch first and then the phone, can stream over the watch's own connection, and hands playback between watch and phone at the same position. It runs on Wear OS 2 and newer, on round and square screens.
accent: '#3B82F6'
art: orbit
facts:
  - label: Wear OS
    value: 2 and newer
  - label: Screens
    value: Round and square
  - label: Works without phone
    value: 'Yes'
  - label: Bezel and crown
    value: One item per click
points:
  - Save playlists to the watch and play them offline.
  - Search finds songs on the watch first, then on the phone.
  - Hand playback between watch and phone at the same spot.
  - The rotating bezel or crown moves one item per click.
faqs:
  - q: Does LMusic have a Wear OS app?
    a: Yes. LMusic includes a watch app for Wear OS 2 and newer that works on round and square screens. It is tested on a Samsung Galaxy Watch5 Pro.
  - q: Can I play music on my watch without my phone?
    a: Yes. Songs and playlists saved to the watch play with no phone nearby, through Bluetooth headphones paired to the watch. The watch can also search and stream on its own connection.
  - q: How do I put music on my watch?
    a: In the phone app, use "Send to watch" on a song, or save a playlist to the watch from the watch app. The playlist's songs are transferred one at a time and then play offline.
  - q: Can I move playback from my watch to my phone?
    a: Yes. The Output screen on the watch switches between watch and phone. Playback continues at the same position with the same queue, including streamed songs.
  - q: Does streaming on the watch drain the battery?
    a: Streaming uses more power than playing saved songs, because the watch turns Wi-Fi on while a stream plays and releases it 15 seconds after you pause. Saved songs never switch Wi-Fi on.
published: 2026-12-03
updated: 2026-12-03
---

## What can the LMusic watch app do without the phone?

- Play songs and playlists saved on the watch.
- Search the songs on the watch.
- Search and stream from online sources over Wi-Fi or mobile data, when you tap a source's chip.
- Control volume, seek and skip with the bezel, crown and buttons.

With the phone connected, search also covers the phone's library, and the watch can control what the phone plays.

## How does saving a playlist to the watch work?

The watch stores the playlist and fetches its songs from the phone one transfer at a time, so a long playlist does not flood the connection. The phone marks which songs can be saved, and each transfer checks the file again before copying. Once the songs are on the watch, the playlist plays with the phone switched off.

Steps are in the guide [Save a playlist to your watch](/guides/save-playlist-to-watch/).

## How does handoff between watch and phone work?

Open the **Output** screen on the watch and choose the other device. Going to the phone sends the watch's queue and position, and the phone carries on from there. Going to the watch plays the watch's own copy of the song if it has one, streams it if it is a streamed song, or asks the phone for a temporary copy.

## How does streaming work on a watch?

A watch connected to a phone normally reaches the internet through the phone's Bluetooth link, which is too slow for steady audio. So while a stream is meant to be playing, LMusic asks Wear OS for Wi-Fi, waits up to 4 seconds for it, buffers up to 3 minutes ahead and retries network errors three times per song. If only the Bluetooth link is available, it drops to a lower quality.

## How is it built for battery life?

Steady playback has no perpetual animations. The progress ring updates once a second, and position updates stop when the player page is hidden or the watch goes into ambient mode. Audio continues with the screen off.

## How do the bezel and crown behave?

Each page has one owner for rotary input, and each click moves exactly one item on Galaxy bezels. On the player page the bezel changes volume; in lists it scrolls. You can try it on the watch on [the home page](/#track-7).
