/** Invented songs and lines for the on-page demos. None of these are real releases. */
export const demoSongs = [
  { title: 'Paper Lanterns', artist: 'Mira Okonjo', album: 'Small Hours', len: '3:42', art: 'rings', accent: '#C2410C' },
  { title: 'Low Tide Radio', artist: 'The Ferrymen', album: 'Harbour Lights', len: '4:05', art: 'waves', accent: '#3B82F6' },
  { title: 'Ember Season', artist: 'Halden', album: 'Ember Season', len: '2:58', art: 'spark', accent: '#E2603A' },
  { title: 'Night Bus Home', artist: 'Sol Varga', album: 'Route 9', len: '3:27', art: 'lines', accent: '#8B7CF6' },
  { title: 'Glass Orchard', artist: 'Inés and the Quiet', album: 'Glass Orchard', len: '5:11', art: 'leaf', accent: '#5C9E31' },
  { title: 'Seventeen Kilometres', artist: 'Tomasz Rey', album: 'Long Way Round', len: '3:50', art: 'dots', accent: '#18A37A' },
] as const;

export const demoLyrics = [
  'Airplane mode and the song still plays',
  'Every file right where I left it',
  'Thirty seconds, then it counts',
  'Bass a little warmer on the train',
  'The cover lends the room its colour',
  'One click of the bezel, one song down',
  'Nothing in here phones home',
  'Press play, it is yours',
];

/** Sample listening minutes per weekday, for the stats card. */
export const demoWeek = [
  { day: 'Mon', min: 48 }, { day: 'Tue', min: 72 }, { day: 'Wed', min: 35 }, { day: 'Thu', min: 96 },
  { day: 'Fri', min: 124 }, { day: 'Sat', min: 81 }, { day: 'Sun', min: 57 },
];
