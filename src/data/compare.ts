import type { QA } from './faq';

export const compareRows = [
  { area: 'Design', pixel: 'Material You, colours from your wallpaper', lmusic: 'Yuyu ink-and-paper design in light and dark, with Material You as an option' },
  { area: 'Equalizer', pixel: 'Uses the phone’s system equalizer', lmusic: 'Its own equalizer inside the player: simple, graphic (10, 15 or 31 bands) and parametric, with a profile per output' },
  { area: 'Tag editor', pixel: 'Title, artist, album, genre, track, disc and lyrics', lmusic: 'Adds album artist, year and composer, all written into the file' },
  { area: 'Tag autofill', pixel: 'None', lmusic: 'From filenames and folders offline, or from MusicBrainz when you ask' },
  { area: 'Play counting', pixel: 'Counts plays', lmusic: 'A play counts after 30 seconds of listening' },
  { area: 'Listening history', pixel: 'Trimmed to two years', lmusic: 'Kept for life, with custom date ranges, skip rate and recaps' },
  { area: 'Spaces', pixel: 'None', lmusic: 'Lofi generator, focus timer, noise, sleep space, party queue, taste match' },
  { area: 'Watch app', pixel: 'Companion app', lmusic: 'Works without the phone: own search, saved playlists, streaming and handoff' },
  { area: 'Backups', pixel: 'Included', lmusic: 'Wider contents, optional weekly backup, stats matched on a new phone' },
  { area: 'Licence', pixel: 'MIT up to the version LMusic started from', lmusic: 'MIT' },
];

export const compareFaqs: QA[] = [
  { q: 'Is LMusic a fork of PixelPlayer?', a: 'Yes. LMusic is built on PixelPlayer by theovilardo and contributors, starting from the last version released under the MIT licence, dated 12 May 2026. It has been developed separately since.' },
  { q: 'Can I install LMusic and PixelPlayer side by side?', a: 'Yes. They are separate apps with different package names, so both can be installed on the same phone.' },
  { q: 'Will LMusic find the music I played in PixelPlayer?', a: 'Yes. LMusic scans the same music files on your phone, so your library appears as soon as the first scan finishes, and tags stored in the files carry over.' },
  { q: 'Does LMusic still get PixelPlayer’s updates?', a: 'No. LMusic and PixelPlayer are developed independently, so changes made to one do not appear in the other.' },
];
