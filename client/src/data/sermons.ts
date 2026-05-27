export type Sermon = {
  id: number;
  slug: string;
  title: string;
  speaker: string;
  description: string;
  audio_url: string;
  duration_sec: number;
  topic: string;
  is_premium: number;
  display_order: number;
  source_attribution: string;
};

export const SERMONS: Sermon[] = [
  {
    id: 1,
    slug: "andrew-murray-absolute-surrender",
    title: "Absolute Surrender (Chapter 1)",
    speaker: "Andrew Murray",
    description: "Murray's foundational sermon on what it means to give yourself wholly to God — not pieces, but the whole life.",
    audio_url: "https://archive.org/download/absolutesurrende19572gut/mp3/19572-01.mp3",
    duration_sec: 28 * 60,
    topic: "Surrender",
    is_premium: 0,
    display_order: 1,
    source_attribution: "Public domain via archive.org/details/absolutesurrende19572gut",
  },
  {
    id: 2,
    slug: "andrew-murray-jesus-himself",
    title: "Jesus Himself",
    speaker: "Andrew Murray",
    description: "Not principles about Jesus. Not blessings from Jesus. Jesus himself — as the one thing you cannot live without.",
    audio_url: "https://archive.org/download/synapseml_gutenberg__jesus_himself_by_andrew_murray/_jesus_himself_by_andrew_murray.mp3",
    duration_sec: 95 * 60,
    topic: "Christ",
    is_premium: 1,
    display_order: 2,
    source_attribution: "Public domain via archive.org",
  },
  {
    id: 3,
    slug: "andrew-murray-ministry-of-intercession",
    title: "The Ministry of Intercession",
    speaker: "Andrew Murray",
    description: "Murray's classic call to a praying life — the quiet work that changes the world.",
    audio_url: "https://archive.org/download/synapseml_gutenberg_the_ministry_of_intercession_by_andrew_m/the_ministry_of_intercession_by_andrew_m.mp3",
    duration_sec: 120 * 60,
    topic: "Prayer",
    is_premium: 1,
    display_order: 3,
    source_attribution: "Public domain via archive.org",
  },
  {
    id: 4,
    slug: "andrew-murray-holy-in-christ",
    title: "Holy in Christ",
    speaker: "Andrew Murray",
    description: "Holiness is not effort piled on effort. It is union with the Holy One.",
    audio_url: "https://archive.org/download/synapseml_gutenberg_holy_in_christ_by_andrew_murray/holy_in_christ_by_andrew_murray.mp3",
    duration_sec: 110 * 60,
    topic: "Holiness",
    is_premium: 1,
    display_order: 4,
    source_attribution: "Public domain via archive.org",
  },
  {
    id: 5,
    slug: "john-bunyan-heavenly-footman",
    title: "The Heavenly Footman",
    speaker: "John Bunyan",
    description: "Bunyan's stirring call to run — not stroll — toward heaven.",
    audio_url: "https://archive.org/download/synapseml_gutenberg_the_heavenly_footman_or_a_description_of/the_heavenly_footman_or_a_description_of.mp3",
    duration_sec: 162 * 60,
    topic: "Faith",
    is_premium: 0,
    display_order: 5,
    source_attribution: "Public domain via archive.org",
  },
  {
    id: 6,
    slug: "dl-moody-sowing-and-reaping",
    title: "Sowing and Reaping",
    speaker: "D.L. Moody",
    description: "Moody's plain, urgent message: what you sow, you will reap. There is no shortcut.",
    audio_url: "https://archive.org/download/sowingandreaping_2007_librivox/sowingandreaping_01_moody.mp3",
    duration_sec: 22 * 60,
    topic: "Discipleship",
    is_premium: 0,
    display_order: 6,
    source_attribution: "Public domain via LibriVox",
  },
  {
    id: 7,
    slug: "jonathan-edwards-nature-of-true-virtue",
    title: "The Nature of True Virtue",
    speaker: "Jonathan Edwards",
    description: "Edwards' careful unfolding of what real virtue is — not appearances, but love of being itself.",
    audio_url: "https://archive.org/download/nature_of_true_virtue_1504_librivox/truevirtue_01_edwards.mp3",
    duration_sec: 22 * 60,
    topic: "Holiness",
    is_premium: 1,
    display_order: 7,
    source_attribution: "Public domain via LibriVox",
  },
  {
    id: 8,
    slug: "bb-warfield-faith-collection",
    title: "Warfield on Faith",
    speaker: "B.B. Warfield",
    description: "Warfield's rigorous and tender exposition of saving faith.",
    audio_url: "https://archive.org/download/warfieldcollection3_2110_librivox/warfieldcollection3_01_warfield.mp3",
    duration_sec: 37 * 60,
    topic: "Faith",
    is_premium: 1,
    display_order: 8,
    source_attribution: "Public domain via LibriVox",
  },
];
