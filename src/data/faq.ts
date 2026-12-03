export interface QA { q: string; a: string; }
export interface FaqGroup { id: string; title: string; items: QA[]; }

/** General questions. Feature-specific questions live in each feature's front matter. */
export const faqGroups: FaqGroup[] = [
  {
    id: 'basics',
    title: 'The basics',
    items: [
      {
        q: 'What is LMusic?',
        a: 'LMusic is a free, open-source music player for Android 13 and newer, with a companion app for Wear OS. It plays the audio files on your phone first, and adds a built-in equalizer, synced lyrics, a tag editor, lifetime listening stats and optional streaming from online sources.',
      },
      {
        q: 'Is LMusic free?',
        a: 'Yes. LMusic is free to download and use, has no ads, no subscription and no in-app purchases. The source code is public under the MIT licence.',
      },
      {
        q: 'Who makes LMusic?',
        a: 'LMusic is made by Abhiram NJ (Twilight Abhi) and published by Kunj Company. It is built on PixelPlayer by theovilardo and contributors, starting from the last version released under the MIT licence.',
      },
      {
        q: 'Is LMusic open source?',
        a: 'Yes. The full source code for the phone and watch apps is on GitHub under the MIT licence, and anyone can read it, build it or contribute.',
      },
      {
        q: 'Which devices does LMusic support?',
        a: 'Phones running Android 13 or newer, and watches running Wear OS 2 or newer with round or square screens. There is no version for iPhone, Windows or the web.',
      },
    ],
  },
  {
    id: 'install',
    title: 'Installing and updating',
    items: [
      {
        q: 'How do I install LMusic?',
        a: 'Download the APK file on your phone, open it and allow the install when Android asks. It takes about two minutes. LMusic is not on the Google Play Store.',
      },
      {
        q: 'Is LMusic on the Google Play Store or F-Droid?',
        a: 'No. At the moment LMusic is distributed only as an APK file from its GitHub releases page.',
      },
      {
        q: 'Will an update delete my playlists or stats?',
        a: 'No. Every release is signed with the same key and installs on top of the one you have. Your library, playlists, listening stats and settings stay as they are.',
      },
      {
        q: 'How big is the download?',
        a: 'The APK for version 1.5.1 is about 80 MB.',
      },
      {
        q: 'How do I know when a new version is out?',
        a: 'LMusic checks for a new version once a week and shows a notification. You can turn that off in Settings › About. The changelog on this site lists every release and has an RSS feed.',
      },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy',
    items: [
      {
        q: 'Does LMusic collect my data?',
        a: 'No. LMusic contains no analytics or advertising software and has no account system. Your library, listening history and settings are stored on your phone.',
      },
      {
        q: 'When does LMusic connect to the internet?',
        a: 'Only for features that need it: looking up synced lyrics for the song that is playing, tag autofill when you tap it, the weekly update check, weather on the screensaver, and streaming when you choose an online source. Each of these can be switched off or simply not used.',
      },
      {
        q: 'Does LMusic work in airplane mode?',
        a: 'Yes. Everything that concerns the music stored on your phone works with no connection at all.',
      },
      {
        q: 'Why does LMusic ask for camera, location or nearby-devices permission?',
        a: 'Each is asked for only when you use the feature that needs it. The camera scans QR codes for party queue and taste match, location gives the screensaver its weather, and nearby devices lets LMusic see Bluetooth speakers, your watch and cast devices.',
      },
    ],
  },
  {
    id: 'using',
    title: 'Using LMusic',
    items: [
      {
        q: 'Can LMusic replace my current music player?',
        a: 'If your music is in files on your phone, yes. LMusic covers the essentials (library, playlists, queue, gapless playback, crossfade, sleep timer, widgets, Android Auto, Chromecast) and adds an equalizer, a tag editor, lyrics and stats.',
      },
      {
        q: 'Does LMusic support FLAC and high-resolution audio?',
        a: 'Yes. LMusic plays FLAC files, and Hi-Fi mode passes high-resolution audio through in floating point when the equalizer is off.',
      },
      {
        q: 'Can I import playlists?',
        a: 'Yes. Playlists from a backup are restored, and playlists and albums from online sources can be imported into your library.',
      },
      {
        q: 'How do I report a bug or ask for a feature?',
        a: 'In the app, open Settings › About › Report a problem. It prepares a GitHub issue with private details removed and shows it to you before anything is sent. You can also open an issue on GitHub directly.',
      },
    ],
  },
];

export const allGeneralFaqs = faqGroups.flatMap((g) => g.items);
/** The questions shown on the home page. */
export const homeFaqs: QA[] = [
  faqGroups[0].items[0],
  faqGroups[0].items[1],
  faqGroups[1].items[0],
  faqGroups[2].items[0],
  faqGroups[2].items[1],
  faqGroups[3].items[0],
];
