---
title: Set a different equalizer for each pair of headphones
seoTitle: A different equalizer for each headphone
description: Turn on per-output profiles in LMusic so your earbuds, wired headphones and phone speaker each keep their own equalizer settings and switch automatically.
answer: Open the equalizer in LMusic, open its menu and turn on "Separate settings per output". From then on, LMusic keeps one equalizer profile for each output (phone speaker, wired headphones and each Bluetooth or USB device by name) and applies the right one when you connect it.
time: PT3M
minutes: 3
needs:
  - LMusic 1.5 or newer
  - The headphones or speaker you want to tune
steps:
  - name: Connect the headphones
    text: Connect the headphones or speaker you want to tune and start a song you know well.
  - name: Open the equalizer
    text: Open Settings and tap Equalizer, which is one of the six settings at the top, then switch the equalizer on.
  - name: Turn on per-output settings
    text: Open the equalizer's menu and turn on "Separate settings per output". The screen now says the settings are only for this output.
  - name: Shape the sound
    text: Pick a preset or move the bands. Hold the compare button to hear the sound without the equalizer, and use undo if you go too far.
  - name: Repeat for other outputs
    text: Disconnect, connect the next output and tune it. Each one keeps its own profile and LMusic switches between them by itself.
faqs:
  - q: How does LMusic recognise my headphones?
    a: By the product name the device reports over Bluetooth or USB, not by its hardware address. Two pairs of the same model share one profile.
  - q: What happens with an output I have not tuned?
    a: It starts from your current settings the first time you connect it, and keeps its own profile from then on.
  - q: Can I load a measured correction for my headphones?
    a: Yes. In parametric mode you can paste or open an EqualizerAPO-style text file, including AutoEq results, and LMusic turns it into filters.
related: [equalizer]
published: 2026-12-03
updated: 2026-12-03
---

## Which mode should I use?

Start with **Simple** and a preset. Move to **Graphic** when you want to adjust a specific range, such as taming harsh treble around 4 kHz to 8 kHz. Use **Parametric** when you have measurements or a published correction for your headphones.

## Tips for tuning by ear

- Cut before you boost. Lowering a range that is too loud sounds cleaner than raising everything else.
- Make changes of 2 to 3 dB, then compare.
- Tune at the volume you normally listen at, because bass and treble seem weaker at low volume.

## Where the profiles are kept

Equalizer profiles are part of LMusic's [backup](/features/backup/), so they move with you to a new phone.
