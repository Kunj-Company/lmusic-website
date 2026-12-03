---
title: Save a playlist to your Wear OS watch
description: Copy an LMusic playlist to your Wear OS watch so it plays offline through Bluetooth headphones, with your phone left at home.
answer: Open LMusic on your watch while your phone is connected, find the playlist and save it to the watch. The watch copies the songs from the phone one at a time. When the transfer finishes, the playlist plays offline through headphones paired to the watch.
time: PT5M
minutes: 5
needs:
  - LMusic installed on the phone and on the watch
  - A Wear OS 2 or newer watch, connected to the phone
  - Enough free storage on the watch
steps:
  - name: Keep the phone nearby
    text: Make sure the watch is connected to the phone and both have LMusic open at least once, so they can find each other.
  - name: Open the playlist on the watch
    text: In the watch app, open the phone's library and choose the playlist you want.
  - name: Save it to the watch
    text: Choose to save the playlist to the watch. The songs are copied one at a time; a notification on the phone shows the progress.
  - name: Wait for the transfer
    text: Leave the watch on its charger for long playlists. Songs that are already on the watch are not copied again.
  - name: Play it without the phone
    text: Pair Bluetooth headphones with the watch, open the saved playlist and press play. The phone can be switched off.
faqs:
  - q: Can I send a single song to the watch?
    a: Yes. In the phone app, open a song's information and tap "Send to watch".
  - q: Why are some songs not saved?
    a: The phone marks which songs can be saved, and each transfer checks that the file is really there. Songs that only stream have no file to copy.
  - q: How long does a transfer take?
    a: It depends on the connection between phone and watch and on the size of the files. Bluetooth is slow, so long playlists are best started while the watch is charging.
related: [wear-os]
published: 2026-12-03
updated: 2026-12-03
---

## Why transfers go one song at a time

A watch has a small battery and a slow link to the phone. Copying one song at a time keeps the watch responsive and means an interrupted transfer loses one song at most, not the whole playlist.

## Playing from the watch

Saved playlists appear in the watch app's library. Search on the watch finds saved songs first, so they are quick to reach. The rotating bezel or crown scrolls one item per click.

## Moving back to the phone

When you get home, open **Output** on the watch and switch to the phone. Playback continues at the same position. See [how handoff works](/features/wear-os/).
