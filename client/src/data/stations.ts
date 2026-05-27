export type RadioStation = {
  id: number;
  slug: string;
  name: string;
  stream_url: string;
  description: string;
  is_premium: number;
  display_order: number;
};

export const STATIONS: RadioStation[] = [
  {
    id: 1,
    slug: "k-love",
    name: "K-LOVE",
    stream_url: "https://maestro.emfcdn.com/stream_for/k-love/web/aac",
    description: "Positive, encouraging contemporary Christian music.",
    is_premium: 0,
    display_order: 1,
  },
  {
    id: 2,
    slug: "air1",
    name: "Air1 Worship",
    stream_url: "https://maestro.emfcdn.com/stream_for/air1/web/aac",
    description: "Worship songs from the church around the world.",
    is_premium: 0,
    display_order: 2,
  },
  {
    id: 3,
    slug: "moody",
    name: "Moody Radio",
    stream_url: "https://playerservices.streamtheworld.com/api/livestream-redirect/WMBIFM.mp3",
    description: "Bible teaching, music, and family-focused programming.",
    is_premium: 0,
    display_order: 3,
  },
  {
    id: 4,
    slug: "his-radio",
    name: "His Radio",
    stream_url: "https://rtn.cdnstream1.com/2566_96.aac",
    description: "Christian music that lifts the heart and the eyes.",
    is_premium: 0,
    display_order: 4,
  },
  {
    id: 5,
    slug: "moody-praise",
    name: "Moody Praise & Worship",
    stream_url: "https://playerservices.streamtheworld.com/api/livestream-redirect/IM_1AAC.aac",
    description: "Around-the-clock praise and worship.",
    is_premium: 0,
    display_order: 5,
  },
  {
    id: 6,
    slug: "quorum-worship",
    name: "Quorum Worship Radio",
    stream_url: "https://rtn.cdnstream1.com/2568_96.aac",
    description: "Curated worship for the sanctuary — instrumental, ambient, soaring choruses.",
    is_premium: 1,
    display_order: 6,
  },
];
