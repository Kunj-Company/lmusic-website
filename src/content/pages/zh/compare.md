---
title: LMusic 与 PixelPlayer 对比
seoTitle: LMusic 与 PixelPlayer 对比：有哪些不同？
description: LMusic 与 PixelPlayer 对比：LMusic 在这款开源 Android 播放器的基础上增加了什么，哪些保持不变，以及该选哪一个。
kicker: 对比
answer: LMusic 基于 PixelPlayer 开发。PixelPlayer 是 theovilardo 和贡献者们开发的开源 Android 音乐播放器，LMusic 从它最后一个采用 MIT 许可证的版本（2026 年 5 月 12 日）开始。LMusic 保留了 PixelPlayer 的播放器，加入了自己的均衡器、带自动填充的更深入的标签编辑器、终身听歌统计、Spaces、可独立使用的 Wear OS 应用和 Yuyu 设计。
faqs:
  - q: LMusic 是 PixelPlayer 的分支（fork）吗？
    a: 是的。LMusic 基于 theovilardo 和贡献者们开发的 PixelPlayer，从它最后一个以 MIT 许可证发布的版本（日期为 2026 年 5 月 12 日）开始。此后一直独立开发。
  - q: LMusic 和 PixelPlayer 可以同时安装吗？
    a: 可以。它们是两个独立的应用，包名不同，所以可以装在同一台手机上。
  - q: LMusic 能找到我在 PixelPlayer 里听过的音乐吗？
    a: 能。LMusic 扫描的是你手机上同样的音乐文件，所以第一次扫描一结束，你的音乐库就会出现，保存在文件里的标签也会一并带过来。
  - q: LMusic 还会收到 PixelPlayer 的更新吗？
    a: 不会。LMusic 和 PixelPlayer 各自独立开发，一方的改动不会出现在另一方。
updated: 2026-12-03
---

## LMusic 和 PixelPlayer 有什么不同？

PixelPlayer 一栏描述的是 LMusic 起步时所基于的那个版本。此后 PixelPlayer 作为独立项目继续发展，它现在的功能请以它自己的页面为准。

| 方面 | PixelPlayer（LMusic 起步时的版本） | LMusic 1.5 |
|---|---|---|
| 设计 | Material You，颜色取自你的壁纸 | Yuyu 墨与纸设计，有浅色和深色，Material You 作为可选项 |
| 均衡器 | 使用手机的系统均衡器 | 播放器内自带的均衡器：简易、图形（10、15 或 31 段）和参数模式，每个输出设备一套配置 |
| 标签编辑器 | 标题、艺术家、专辑、流派、音轨号、碟片号和歌词 | 增加专辑艺术家、年份和作曲者，全部写入文件 |
| 标签自动填充 | 无 | 离线时根据文件名和文件夹填充，或在你要求时从 MusicBrainz 获取 |
| 播放计数 | 统计播放次数 | 听满 30 秒才算一次播放 |
| 听歌历史 | 只保留两年 | 终身保留，支持自定义日期范围、跳过率和回顾 |
| Spaces | 无 | lofi 生成器、专注计时器、噪音、睡眠空间、派对队列、口味匹配 |
| 手表应用 | 配套应用 | 不用手机也能用：自带搜索、已保存的播放列表、在线播放和接力 |
| 备份 | 有 | 内容更全，可选每周自动备份，在新手机上匹配统计 |
| 许可证 | 到 LMusic 起步的那个版本为止是 MIT | MIT |

## 哪些保持不变？

播放器的核心：可拖放排序的播放队列、随机播放和循环播放、播放列表、无缝播放、睡眠定时器、文件夹、流派、搜索、交叉淡化、小组件、Chromecast 和 Android Auto。LMusic 改了其中不少功能的外观，但没有动它们的工作方式。

## 我该用哪一个？

如果你想要均衡器、带自动填充的标签编辑、长期统计、手表应用或墨与纸的外观，选 **LMusic**。如果你更喜欢 Material You 设计，或者想跟随原项目，选 **PixelPlayer**。两者都免费，也可以同时安装。

## 许可证为什么重要？

LMusic 以 MIT 许可证发布，任何人都可以使用、修改和分享代码。它从 PixelPlayer 最后一个以 MIT 发布的版本开始，并按 MIT 的要求，在 LMusic 的许可证文件里保留了原始版权声明。

另见 [LMusic 的全部功能](/features/)、[关于 LMusic](/about/) 和 [GitHub 上的 PixelPlayer](https://github.com/theovilardo/PixelPlayer)。
