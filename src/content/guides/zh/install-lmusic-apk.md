---
title: 如何在 Android 手机上安装 LMusic
description: 在 Android 13 及以上的手机上安装 LMusic 大约需要两分钟：下载 APK，允许安装一次，然后打开。之后的更新会保留你的数据。
answer: 安装 LMusic 的方法：在 Android 手机上下载 APK 文件，打开它，在 Android 询问时允许浏览器或文件管理器安装应用，然后点按 Install。大约需要两分钟，要求 Android 13 或更高版本。以后的版本会作为更新安装，并保留你的音乐库、播放列表和统计。
time: PT2M
minutes: 2
needs:
  - 一部 Android 13 或更高版本的手机
  - 大约 80 MB 的可用空间
steps:
  - name: 下载 APK
    text: 在手机上打开 LMusic 的下载页面，点按“下载 APK”。文件名为 LMusic-<version>.apk，大小约 80 MB。
  - name: 打开文件
    text: 点按下载完成的通知，或者在“文件”应用的 Downloads 文件夹里打开这个文件。
  - name: 允许安装一次
    text: 第一次安装时，Android 会提示你的浏览器或文件管理器不允许安装应用。点按“设置”，打开“允许来自此来源的应用”，然后返回。
  - name: 安装并打开
    text: 点按 Install（安装），再点 Open（打开）。如果 Play Protect 询问是否扫描这个应用，可以让它扫描。
  - name: 允许访问你的音乐
    text: LMusic 会请求读取音频文件的权限。允许之后，到 Settings › Library › Music folders 里选择哪些文件夹算作音乐。
faqs:
  - q: LMusic 在 Google Play 商店上架了吗？
    a: 没有。LMusic 以 APK 文件的形式，通过它的 GitHub 发布页分发。直接安装 APK 叫作侧载，是 Android 的一项标准功能。
  - q: 安装这个 APK 安全吗？
    a: 这个 APK 由公开的源代码构建，每个版本都用同一个密钥签名，所以更新才能覆盖安装。安装前，你可以把文件的 SHA-256 校验和与下载页面上的值比对。
  - q: 怎么更新 LMusic？
    a: 下载新的 APK 并打开，然后点按 Update（更新）。LMusic 也会每周检查一次新版本并通知你；可以在 Settings › About 里关掉。
  - q: 为什么 Android 会警告我正在安装未知应用？
    a: 凡是在应用商店之外安装的应用，Android 都会显示这个警告。它问的是你是否信任执行安装的那个应用（你的浏览器或文件管理器），你只需允许一次。
related: [offline-music-player, backup]
published: 2026-12-03
updated: 2026-12-03
---

## 开始之前

在手机的**设置 › 关于手机**里查看 Android 版本。LMusic 需要 Android 13 或更高版本。这个 APK 是为 64 位 ARM 手机构建的，目前几乎所有 Android 手机都属于这一类。

## 安装之后

LMusic 会扫描你允许的文件夹，建立音乐库。音乐库很大时，第一次需要一分钟左右。如果有音乐没出现，就在 **Settings › Library › Music folders** 里添加它所在的文件夹。

## 手表应用呢？

LMusic 还有一个 Wear OS 手表应用。它能做什么，请看[手表页面](/features/wear-os/)。

## 安装失败怎么办

- **“应用未安装”（App not installed）**：你手机上的可能是用另一个密钥签名的版本。先在 Settings › Data 里备份，卸载旧应用，再重新安装并恢复。
- **“解析软件包时出现问题”（There was a problem parsing the package）**：下载中途断了，或者手机运行的是 Android 12 或更早的版本。重新下载文件，并检查 Android 版本。
