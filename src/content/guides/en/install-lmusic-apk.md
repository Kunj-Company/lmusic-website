---
title: How to install LMusic on Android
description: Install LMusic on an Android 13+ phone in about two minutes by downloading the APK, allowing the install once and opening it. Updates keep your data.
answer: To install LMusic, download the APK file on your Android phone, open it, allow your browser or file manager to install apps when Android asks, and tap Install. It takes about two minutes and needs Android 13 or newer. Later versions install as updates and keep your library, playlists and stats.
time: PT2M
minutes: 2
needs:
  - A phone with Android 13 or newer
  - About 80 MB of free space
steps:
  - name: Download the APK
    text: On your phone, open the LMusic download page and tap Download APK. The file is named LMusic-<version>.apk and is about 80 MB.
  - name: Open the file
    text: Tap the download notification, or open the file from your Downloads folder in the Files app.
  - name: Allow the install once
    text: The first time, Android says your browser or file manager is not allowed to install apps. Tap Settings, turn on "Allow from this source" and go back.
  - name: Install and open
    text: Tap Install, then Open. If Play Protect asks whether to scan the app, you can let it.
  - name: Give access to your music
    text: LMusic asks for permission to read audio files. Allow it, then check Settings › Library › Music folders to choose which folders count as music.
faqs:
  - q: Is LMusic on the Google Play Store?
    a: No. LMusic is distributed as an APK file from its GitHub releases page. Installing an APK directly is called sideloading and is a standard Android feature.
  - q: Is it safe to install the APK?
    a: The APK is built from public source code, and every release is signed with the same key, which is why updates install over the app. You can check the file's SHA-256 checksum against the one on the download page before installing.
  - q: How do I update LMusic?
    a: Download the newer APK and open it, then tap Update. LMusic also checks for a new version once a week and notifies you; you can turn that off in Settings › About.
  - q: Why does Android warn me about installing unknown apps?
    a: Android shows that warning for any app installed outside an app store. It is asking whether you trust the app that is doing the installing (your browser or file manager), and you allow it once.
related: [offline-music-player, backup]
published: 2026-12-03
updated: 2026-12-03
---

## Before you start

Check your Android version in **Settings › About phone**. LMusic needs Android 13 or newer. The APK is built for 64-bit ARM phones, which covers nearly all current Android phones.

## After installing

LMusic scans the folders you allowed and builds your library. Large libraries take a minute the first time. If music is missing, add its folder in **Settings › Library › Music folders**.

## What about the watch app?

LMusic also has an app for Wear OS watches. See the [watch page](/features/wear-os/) for what it does.

## If the install fails

- **"App not installed"**: you may have a build signed with a different key. Back up from Settings › Data, uninstall the old app, then install again and restore.
- **"There was a problem parsing the package"**: the download was cut off, or the phone runs Android 12 or older. Download the file again and check the Android version.
