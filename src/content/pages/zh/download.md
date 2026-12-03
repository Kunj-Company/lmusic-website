---
title: 下载 Android 版 LMusic
seoTitle: 下载 LMusic {{version}} 安卓版（APK）
description: 下载适用于 Android 13 及更高版本的 LMusic {{version}} APK。免费、开源的音乐播放器，无需账号。本页附安装步骤和校验和。
kicker: 版本 {{version}}
answer: LMusic 的当前版本是 {{version}}，发布于 {{versionDate}}。它是一个免费的 APK，大小 {{apkMb}} MB，适用于运行 {{minAndroid}} 或更高版本的手机。下载文件，打开它，然后允许安装。更新直接覆盖安装，你的数据会保留。
updated: 2026-12-03
---

## 怎么安装？

1. 在手机上点按上方的 **Download**（下载）。
2. 打开下载好的文件。
3. 第一次安装时，Android 会请你允许浏览器或文件管理器安装应用。允许一次即可。
4. 点按 **Install**（安装），再点 **Open**（打开）。

[安装指南](/guides/install-lmusic-apk/)讲解了每一步，以及安装失败时该怎么办。

## 需要什么条件？

| 设备 | 要求 |
|---|---|
| 手机 | {{minAndroid}} 或更高版本，64 位 ARM |
| 手表（可选） | {{minWear}} 或更高版本，圆形或方形 |
| 存储空间 | 下载约需 {{apkMb}} MB |
| 账号 | 不需要 |

## 怎么确认文件是真的？

把文件的 SHA-256 校验和与下面的值比对。在电脑上运行 `shasum -a 256 {{apkName}}`（macOS、Linux）或 `Get-FileHash {{apkName}}`（Windows PowerShell）。

`{{sha256}}`

每个版本都用同一个密钥签名。所以新的 APK 会作为更新安装，而 Android 会拒绝由其他人签名的文件。

## 更新是怎么进行的？

下载新的 APK 并打开，然后点按 **Update**（更新）。你的音乐库、播放列表、听歌统计和设置都保持原样。LMusic 每周检查一次新版本并通知你。[更新日志](/changelog/)列出了每个版本的改动，[旧版本]({{releasesUrl}})可以在 GitHub 上找到。

## 可以自己构建吗？

可以。[源代码]({{repo}})以 MIT 许可证公开。用 Android Studio 打开它并运行 `app` 配置，或者运行 `./gradlew :app:assembleDebug`。
