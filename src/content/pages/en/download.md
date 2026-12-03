---
title: Download LMusic for Android
seoTitle: Download LMusic {{version}} for Android (APK)
description: Download the LMusic {{version}} APK for Android 13 and newer. A free, open-source music player with no account, plus install steps and the checksum.
kicker: Version {{version}}
answer: The current version of LMusic is {{version}}, released on {{versionDate}}. It is a free {{apkMb}} MB APK for phones running {{minAndroid}} or newer. Download the file, open it and allow the install. Updates install over the app and keep your data.
updated: 2026-12-03
---

## How do I install it?

1. Tap **Download** above on your phone.
2. Open the downloaded file.
3. The first time, Android asks you to allow installs from your browser or file manager. Allow it once.
4. Tap **Install**, then **Open**.

The [install guide](/guides/install-lmusic-apk/) covers each step and what to do if the install fails.

## What do I need?

| Device | Requirement |
|---|---|
| Phone | {{minAndroid}} or newer, 64-bit ARM |
| Watch (optional) | {{minWear}} or newer, round or square |
| Storage | About {{apkMb}} MB for the download |
| Account | None |

## How do I check the file is genuine?

Compare the file's SHA-256 checksum with the one below. On a computer, run `shasum -a 256 {{apkName}}` (macOS, Linux) or `Get-FileHash {{apkName}}` (Windows PowerShell).

`{{sha256}}`

Every release is signed with the same key. That is why a newer APK installs as an update, and why Android refuses a file signed by someone else.

## How do updates work?

Download the newer APK and open it, then tap **Update**. Your library, playlists, listening stats and settings stay as they are. LMusic checks for a new version once a week and notifies you. The [changelog](/changelog/) lists what changed in each release, and [older versions]({{releasesUrl}}) are on GitHub.

## Can I build it myself?

Yes. The [source code]({{repo}}) is public under the MIT licence. Open it in Android Studio and run the `app` configuration, or run `./gradlew :app:assembleDebug`.
