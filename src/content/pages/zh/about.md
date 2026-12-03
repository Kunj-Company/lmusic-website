---
title: 关于 LMusic
seoTitle: 关于 LMusic：谁做的，为什么做
description: LMusic 由 Abhiram NJ 制作，由 Kunj Company 发布。这里介绍它为什么存在、建立在什么基础上，以及它遵守哪些原则。
kicker: 关于
answer: LMusic 是一款免费、开源的音乐播放器，适用于 Android 和 Wear OS，由 {{author}} 制作，由 {{org}} 发布。第一个版本发布于 {{firstReleaseDate}}。它基于 PixelPlayer 开发，以 MIT 许可证发布。
updated: 2026-12-03
---

## 为什么会有 LMusic？

大多数音乐应用从云端曲库出发，把你自己的文件当成附带功能。LMusic 反过来做。手机里的音乐排在第一位，不用账号、不用联网就能播放，所有在线功能都由你自己决定要不要打开。

围绕这一点，是有自己音乐收藏的人一直想要的工具：在每台手机上表现一致的均衡器，能把文件真正修好的标签编辑器，永远不会被清掉的统计，还有手机留在家里也能用的手表应用。

## 谁做的？

LMusic 由 [{{author}}]({{authorUrl}}) 设计和开发，他的网名是 {{alias}}。应用由 [{{org}}]({{orgUrl}}) 发布。贡献者的名字列在应用的 About 页面和代码仓库里。

## 它建立在什么之上？

- theovilardo 和贡献者们开发的 [PixelPlayer](https://github.com/theovilardo/PixelPlayer)，取自它最后一个采用 MIT 许可证的版本。参见 [LMusic 与 PixelPlayer 对比](/compare/lmusic-vs-pixelplayer/)。
- 应用本身使用 Kotlin、Jetpack Compose 和 Media3。
- Yuyu 设计系统，字体为 Bricolage Grotesque 和 Figtree（SIL Open Font License）。
- 标签自动填充使用 MusicBrainz 和 Cover Art Archive，同步歌词使用 LRCLIB。
- 可选的本机情绪标记使用 YAMNet（Apache-2.0）。

## 它遵守哪些原则？

- **离线优先。** 播放你自己的歌曲时，绝不联网。
- **不追踪。** 没有统计分析，没有广告，没有账号。
- **文件始终是你的。** 标签写进文件里，换任何播放器都能用。
- **更新不丢数据。** 每个版本都覆盖安装在上一个版本上。
- **公开。** 代码、issue 和发布历史都是公开的。

## 我能帮上什么忙？

在应用的 **Settings › About › Report a problem** 里报告错误，或者在 [GitHub]({{repo}}) 上提交 issue。贡献代码的流程是先开 issue，再建分支，然后提交 pull request；细节见代码仓库里的贡献指南。

## 怎么联系？

最快的方式是提交 [GitHub issue]({{issuesUrl}})。媒体相关事宜请看[媒体资料包](/press/)。

## 一览

- 首次发布：{{firstReleaseDate}}
- 当前版本：{{version}}
- 许可证：MIT
- 平台：Android、Wear OS
