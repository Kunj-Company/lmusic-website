---
track: 2
short: Equalizer
title: A built-in equalizer that sounds the same on every phone
seoTitle: Android equalizer built into the music player
kicker: Sound
description: LMusic's equalizer runs inside the player, with simple, graphic (10, 15 or 31 bands) and parametric modes, 20 presets and a separate profile per output.
answer: LMusic has its own equalizer that processes the audio inside the player instead of handing it to the phone's system effect. That is why it sounds the same on every phone, speaker and headphone. It has simple, graphic and parametric modes, 20 presets, undo, hold-to-compare and a separate profile for each output.
accent: '#8B7CF6'
art: bars
facts:
  - label: Modes
    value: Simple, graphic, parametric
  - label: Graphic bands
    value: 10, 15 or 31
  - label: Presets
    value: '20'
  - label: Profiles
    value: One per output
points:
  - Runs inside the player, so it does not depend on the phone maker's audio effects.
  - 10, 15 or 31 graphic bands, or parametric filters you place yourself.
  - A separate profile for each pair of headphones or speaker.
  - Undo, hold to compare, and a response curve you can fold away.
faqs:
  - q: Does LMusic have an equalizer?
    a: Yes. LMusic has a built-in equalizer with simple, graphic and parametric modes. The graphic mode offers 10, 15 or 31 bands, and there are 20 presets such as Bass boost, Vocal, Rock and Late night.
  - q: Why does LMusic's equalizer sound the same on every phone?
    a: Because it does the filtering itself. Many players switch on the phone's system equalizer, which each manufacturer implements differently. LMusic applies its own filters to the audio before it reaches the phone's output, so the result does not depend on the device.
  - q: Can I have different equalizer settings for different headphones?
    a: Yes. Turn on "Separate settings per output" in the equalizer menu. LMusic then keeps one profile per output, recognising Bluetooth and USB devices by their product name, and switches profile when you connect them.
  - q: Can I import an AutoEq or EqualizerAPO profile?
    a: Yes. LMusic reads pasted or opened EqualizerAPO-style text, including AutoEq results, as either parametric filters or graphic points.
  - q: Does the equalizer work while casting?
    a: No. The equalizer is bypassed while you cast, because the receiving device plays the audio itself.
published: 2026-12-03
updated: 2026-12-03
---

## How is LMusic's equalizer different from the Android system equalizer?

The Android system equalizer is an effect that each phone maker implements in its own way, and some phones leave it out or limit it to five bands. LMusic does not use it. It filters the decoded audio itself, then passes the result on.

Two things follow from that. The same settings sound the same on a Pixel, a Galaxy or any other phone. And the app can offer things the system effect cannot, such as 31 bands, parametric filters and a preamp with a limiter that stops boosted audio from clipping.

## What are the three equalizer modes?

| Mode | For whom | What you control |
|---|---|---|
| Simple | Anyone | Bass, Mid and Treble, plus presets |
| Graphic | Most listeners | 10, 15 or 31 fixed bands |
| Parametric | People who measure | Each filter's type, frequency, gain and width |

Bass, Mid and Treble are not separate settings. They move the graphic bands, so switching modes never loses your curve. Changing between 10, 15 and 31 bands keeps the shape of the curve too.

## Which presets are included?

LMusic ships 20 presets: Flat, Bass boost, Bass reducer, Treble boost, Treble reducer, Vocal, Rock, Pop, Jazz, Classical, Electronic, Hip-hop, Acoustic, R&B, Dance, Metal, Loudness, Small speakers, Late night and Spoken word.

You can try a few of them in the equalizer on [the home page](/#track-2). It uses the same preset values as the app.

## How do per-output profiles work?

With **Separate settings per output** on, LMusic keeps one equalizer profile for each place the sound goes: the phone speaker, wired headphones, and each Bluetooth or USB device by name. Connect your earbuds and their profile is applied; unplug them and the speaker's profile returns.

There is a step-by-step version in the guide [Set a different equalizer for each pair of headphones](/guides/equalizer-per-headphone/).

## What else is in the sound controls?

- **Undo** for every change, and **hold to compare** to hear the sound with the equalizer off.
- A **response curve** that shows the combined effect of all bands, which you can collapse.
- **Preamp**, **balance**, **stereo width** and a **mono** switch.
- A **limiter** that keeps boosted audio from clipping.

## Does the equalizer affect audio quality?

With the equalizer off, the audio path is untouched, and Hi-Fi mode can pass high-resolution audio through in floating point. While the equalizer is on, LMusic processes the audio in the standard path so the filters can be applied.
