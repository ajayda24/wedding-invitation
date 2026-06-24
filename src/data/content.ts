/**
 * CONTENT — single source of truth.
 * Every piece of copy, every date, every asset path lives here as a typed
 * constant. Swapping placeholder content for the real wedding details = editing
 * this one file. Asset paths point at /public/assets and are filled in once the
 * couple's real photos / oud track are supplied.
 */

export type EventInfo = {
  title: string;
  date: string; // human-readable
  time: string;
  venue: string;
  address: string;
};

export type StoryBlock = {
  side: 'left' | 'right';
  heading: string;
  body: string;
};

export type GalleryPhoto = {
  /** Path under /public/assets/gallery — supplied later. */
  src: string;
  alt: string;
};

export const content = {
  /** Bismillah, rendered in the Amiri Arabic typeface. */
  bismillah: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  bismillahTranslit: 'In the name of Allah, the Most Gracious, the Most Merciful',

  couple: {
    bride: 'Aisha',
    groom: 'Yusuf',
    /** Shown small above the names. */
    invitePrefix: 'Together with their families, we invite you to celebrate the wedding of',
  },

  /** Drives the hero countdown. ISO 8601 with timezone offset. */
  weddingDate: '2026-12-12T18:00:00+04:00',
  weddingDateLabel: 'Saturday, 12 December 2026',

  /** Section 2 — Event Details cards. */
  events: {
    nikah: {
      title: 'Nikah',
      date: '12 December 2026',
      time: '5:00 PM',
      venue: 'Grand Pearl Ballroom',
      address: 'Jumeirah, Dubai, UAE',
    },
    walima: {
      title: 'Walima',
      date: '12 December 2026',
      time: '7:30 PM',
      venue: 'Grand Pearl Ballroom',
      address: 'Jumeirah, Dubai, UAE',
    },
    dressCode: {
      title: 'Dress Code',
      date: 'Formal Modest Attire',
      time: 'Emerald & Gold',
      venue: 'Traditional or Evening Wear',
      address: 'We kindly request elegant, modest dress.',
    },
  } satisfies Record<string, EventInfo>,

  /** Section 3 — alternating story blocks. */
  story: [
    {
      side: 'left',
      heading: 'How we met',
      body: 'A chance introduction at a family gathering became a conversation that never quite ended.',
    },
    {
      side: 'right',
      heading: 'The promise',
      body: 'Under a sky full of stars, two families became one in intention and in love.',
    },
    {
      side: 'left',
      heading: 'Forever, insha’Allah',
      body: 'We begin this new chapter with gratitude, and we would be honoured by your duʿā and presence.',
    },
  ] satisfies StoryBlock[],

  /** Section 4 — gallery. Paths are slots to be filled with real photos. */
  gallery: [
    { src: '/assets/gallery/photo-1.jpg', alt: 'The couple' },
    { src: '/assets/gallery/photo-2.jpg', alt: 'Engagement' },
    { src: '/assets/gallery/photo-3.jpg', alt: 'Henna night' },
    { src: '/assets/gallery/photo-4.jpg', alt: 'Family' },
    { src: '/assets/gallery/photo-5.jpg', alt: 'Together' },
  ] satisfies GalleryPhoto[],

  /** Section 5 — location. Replace mapEmbedUrl with the real venue embed. */
  location: {
    label: 'Grand Pearl Ballroom',
    address: 'Jumeirah, Dubai, United Arab Emirates',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Jumeirah,Dubai&output=embed',
  },

  /** Section 6 — RSVP. */
  rsvp: {
    heading: 'Will you join us?',
    subheading: 'Kindly respond by 1 December 2026',
    fields: [
      { name: 'name', label: 'Full Name', type: 'text' },
      { name: 'guests', label: 'Number of Guests', type: 'number' },
      { name: 'message', label: 'A note for the couple', type: 'textarea' },
    ],
    attendanceOptions: ['Joyfully accepts', 'Regretfully declines'],
  },

  /** Optional ambient audio — slot to be filled with the oud track. */
  audio: {
    src: '/assets/audio/oud-ambient.mp3',
    enabledByDefault: false,
  },
} as const;

export type Content = typeof content;
