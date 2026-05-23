// ============================================================
// SELAH LANE — Mock Data Layer
// Devotionals, Bible passages, worship tracks, prayers, community
// ============================================================

// ─── Utility ────────────────────────────────────────────────
export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Good Morning';
  if (hour >= 12 && hour < 17) return 'Good Afternoon';
  if (hour >= 17 && hour < 21) return 'Good Evening';
  return 'Rest Well';
}

// ─── Types ──────────────────────────────────────────────────
export interface DailyVerse {
  text: string;
  reference: string;
  book: string;
}

export interface Devotional {
  id: string;
  title: string;
  verse: string;
  verseRef: string;
  content: string;
  theme: string;
  author: string;
  date: string;
}

export interface BibleVerse {
  book: string;
  chapter: number;
  verse: number;
  text: string;
  highlighted?: boolean;
  bookmarked?: boolean;
}

export interface BibleBook {
  id: string;
  name: string;
  testament: 'OT' | 'NT';
  chapters: number;
}

export interface WorshipTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  mood: 'Post-Shift Wind Down' | 'Morning Strength' | 'Meditation';
  category: string;
  coverUrl: string;
}

export interface PrayerEntry {
  id: string;
  title: string;
  content: string;
  category: 'Family' | 'Work' | 'Personal Growth' | 'Health' | 'Gratitude' | 'Community';
  status: 'active' | 'answered';
  verse?: string;
  verseRef?: string;
  createdAt: string;
  answeredAt?: string;
}

export interface CommunityVideo {
  id: string;
  title: string;
  speaker: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  duration: string;
  hearts: number;
  hearted: boolean;
  category: string;
}

export interface PrayerWallEntry {
  id: string;
  firstName: string;
  request: string;
  category: string;
  createdAt: string;
  prayingCount: number;
  isPraying: boolean;
}

// ─── Daily Verse ────────────────────────────────────────────
const dailyVerses: DailyVerse[] = [
  { text: "Be still, and know that I am God.", reference: "Psalm 46:10", book: "Psalms" },
  { text: "I can do all this through him who gives me strength.", reference: "Philippians 4:13", book: "Philippians" },
  { text: "The Lord is my shepherd, I lack nothing.", reference: "Psalm 23:1", book: "Psalms" },
  { text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.", reference: "Jeremiah 29:11", book: "Jeremiah" },
  { text: "Come to me, all you who are weary and burdened, and I will give you rest.", reference: "Matthew 11:28", book: "Matthew" },
  { text: "And we know that in all things God works for the good of those who love him.", reference: "Romans 8:28", book: "Romans" },
  { text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.", reference: "Philippians 4:6", book: "Philippians" },
];

export function getTodayVerse(): DailyVerse {
  const day = new Date().getDay();
  return dailyVerses[day % dailyVerses.length];
}

// ─── Devotionals ────────────────────────────────────────────
export const devotionals: Devotional[] = [
  {
    id: 'dev-001',
    title: 'Rest Is Not Laziness',
    verse: 'Come to me, all you who are weary and burdened, and I will give you rest.',
    verseRef: 'Matthew 11:28',
    content: `After a long night shift, the world expects you to just keep going. But God's economy is different — He designed rest as holy. When Jesus said "Come to me," He wasn't speaking to the rested and refreshed. He was calling the exhausted, the overworked, the ones running on empty.\n\nYour tiredness is not a failure. It is an invitation. Right now, in this moment, you are invited to lay down the weight of the night — every difficult patient, every hard decision, every moment you had to be strong when you felt weak.\n\nGod sees the sacrifice of your night shifts. He counts every hour you gave. And He says: come. Not when you've recovered. Not when you feel worthy. Now. Just as you are.`,
    theme: 'Rest',
    author: 'Selah Lane',
    date: '2026-05-21',
  },
  {
    id: 'dev-002',
    title: 'Strength That Doesn\'t Run Out',
    verse: 'I can do all this through him who gives me strength.',
    verseRef: 'Philippians 4:13',
    content: `Paul wrote Philippians 4:13 from a prison cell. Not from a mountaintop of victory, but from chains. He had learned something most of us spend a lifetime trying to understand: the strength that matters most doesn't come from you.\n\nWhen you feel like you have nothing left — when the shift was too long, the demands too heavy, the loneliness of night too loud — this verse is not a motivational poster. It is a lifeline. "Through him" is the key. Not through willpower. Not through coffee. Through Christ.\n\nToday, let Him be your strength. Breathe in. Ask. Receive. He is not stingy with His power.`,
    theme: 'Strength',
    author: 'Selah Lane',
    date: '2026-05-20',
  },
  {
    id: 'dev-003',
    title: 'Be Still',
    verse: 'Be still, and know that I am God.',
    verseRef: 'Psalm 46:10',
    content: `The Hebrew word for "be still" is raphah — it means to release, to let go, to cease striving. In a world that rewards hustle, this command feels almost countercultural. But God doesn't ask us to be still because nothing matters. He asks because He wants us to remember who He is.\n\nWhen you are still, you remember: He is God. You are not. The world doesn't rest on your shoulders. The outcomes you worry about are in His hands. The people you love are known by Him more deeply than you know them.\n\nToday, take sixty seconds. Just sixty. Put down the phone. Close your eyes. Breathe. And know — really know — that He is God.`,
    theme: 'Peace',
    author: 'Selah Lane',
    date: '2026-05-19',
  },
  {
    id: 'dev-004',
    title: 'The Shepherd Who Lacks Nothing',
    verse: 'The Lord is my shepherd, I lack nothing.',
    verseRef: 'Psalm 23:1',
    content: `David wrote this psalm as a shepherd himself. He knew what it meant to care for sheep — to lead them to green pastures, to protect them from predators, to seek the one that wandered. And he looked at his own life and said: God is doing that for me.\n\nWhat do you feel like you're lacking today? Rest? Peace? Provision? Clarity? The promise of Psalm 23 is not that you'll never feel the need — it's that the Shepherd will meet every need. Not always in the way you expect. But always in the way you truly need.\n\nYou are not a lost sheep. You are a known sheep. He calls you by name.`,
    theme: 'Provision',
    author: 'Selah Lane',
    date: '2026-05-18',
  },
  {
    id: 'dev-005',
    title: 'Peace That Guards',
    verse: 'And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.',
    verseRef: 'Philippians 4:7',
    content: `Paul describes God's peace as a guard — like a soldier standing watch at the gate of your heart. When anxious thoughts try to rush in, when fear tries to take residence, this peace stands at the door.\n\nBut notice the order: the peace comes after the prayer. "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God." The pathway to peace is through prayer.\n\nToday, whatever is weighing on you — name it before God. Say it out loud or write it down. Then release it. The guard will take his post.`,
    theme: 'Anxiety',
    author: 'Selah Lane',
    date: '2026-05-17',
  },
  {
    id: 'dev-006',
    title: 'Plans for a Future',
    verse: 'For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.',
    verseRef: 'Jeremiah 29:11',
    content: `God spoke these words to people in exile — people who had lost everything familiar, who were living in a foreign land, wondering if God had forgotten them. And into that darkness, He spoke: I know the plans.\n\nNot "I'm figuring it out." Not "I hope it works." I know. Past tense certainty about a future that hasn't happened yet. That is the confidence of a God who exists outside of time.\n\nWhatever season you are in — the hard shift, the uncertain future, the unanswered prayer — He knows the plans. And they are good.`,
    theme: 'Hope',
    author: 'Selah Lane',
    date: '2026-05-16',
  },
  {
    id: 'dev-007',
    title: 'Soaring on Wings',
    verse: 'But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.',
    verseRef: 'Isaiah 40:31',
    content: `Notice the progression: soar, run, walk. We might expect it the other way — start with walking, build to running, then soar. But Isaiah reverses it. Because sometimes the most miraculous thing isn't the dramatic soar. Sometimes it's the faithful walk.\n\nOn the days when you can't soar, when you can barely walk — that's still the promise. He renews. He restores. He doesn't ask you to manufacture your own energy. He asks you to hope in Him, and He does the renewing.\n\nToday, hope. Even if it's just a small, quiet hope. That's enough for Him to work with.`,
    theme: 'Renewal',
    author: 'Selah Lane',
    date: '2026-05-15',
  },
];

export function getTodayDevotional(): Devotional {
  const day = new Date().getDay();
  return devotionals[day % devotionals.length];
}

// ─── Bible Books ────────────────────────────────────────────
export const bibleBooks: BibleBook[] = [
  { id: 'gen', name: 'Genesis', testament: 'OT', chapters: 50 },
  { id: 'psa', name: 'Psalms', testament: 'OT', chapters: 150 },
  { id: 'pro', name: 'Proverbs', testament: 'OT', chapters: 31 },
  { id: 'isa', name: 'Isaiah', testament: 'OT', chapters: 66 },
  { id: 'jer', name: 'Jeremiah', testament: 'OT', chapters: 52 },
  { id: 'mat', name: 'Matthew', testament: 'NT', chapters: 28 },
  { id: 'jhn', name: 'John', testament: 'NT', chapters: 21 },
  { id: 'rom', name: 'Romans', testament: 'NT', chapters: 16 },
  { id: 'phi', name: 'Philippians', testament: 'NT', chapters: 4 },
  { id: 'heb', name: 'Hebrews', testament: 'NT', chapters: 13 },
  { id: 'jas', name: 'James', testament: 'NT', chapters: 5 },
  { id: 'rev', name: 'Revelation', testament: 'NT', chapters: 22 },
];

// ─── Bible Chapters ─────────────────────────────────────────
export const philippians4: BibleVerse[] = [
  { book: 'Philippians', chapter: 4, verse: 1, text: 'Therefore, my brothers and sisters, you whom I love and long for, my joy and crown, stand firm in the Lord in this way, dear friends!' },
  { book: 'Philippians', chapter: 4, verse: 2, text: 'I plead with Euodia and I plead with Syntyche to be of the same mind in the Lord.' },
  { book: 'Philippians', chapter: 4, verse: 3, text: 'Yes, and I ask you, my true companion, help these women since they have contended at my side in the cause of the gospel, along with Clement and the rest of my co-workers, whose names are in the book of life.' },
  { book: 'Philippians', chapter: 4, verse: 4, text: 'Rejoice in the Lord always. I will say it again: Rejoice!', highlighted: true },
  { book: 'Philippians', chapter: 4, verse: 5, text: 'Let your gentleness be evident to all. The Lord is near.' },
  { book: 'Philippians', chapter: 4, verse: 6, text: 'Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.', highlighted: true },
  { book: 'Philippians', chapter: 4, verse: 7, text: 'And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.', highlighted: true },
  { book: 'Philippians', chapter: 4, verse: 8, text: 'Finally, brothers and sisters, whatever is true, whatever is noble, whatever is right, whatever is pure, whatever is lovely, whatever is admirable—if anything is excellent or praiseworthy—think about such things.' },
  { book: 'Philippians', chapter: 4, verse: 9, text: 'Whatever you have learned or received or heard from me, or seen in me—put it into practice. And the God of peace will be with you.' },
  { book: 'Philippians', chapter: 4, verse: 10, text: 'I rejoiced greatly in the Lord that at last you renewed your concern for me. Indeed, you were concerned, but you had no opportunity to show it.' },
  { book: 'Philippians', chapter: 4, verse: 11, text: 'I am not saying this because I am in need, for I have learned to be content whatever the circumstances.' },
  { book: 'Philippians', chapter: 4, verse: 12, text: 'I know what it is to be in need, and I know what it is to have plenty. I have learned the secret of being content in any and every situation, whether well fed or hungry, whether living in plenty or in want.' },
  { book: 'Philippians', chapter: 4, verse: 13, text: 'I can do all this through him who gives me strength.', highlighted: true, bookmarked: true },
  { book: 'Philippians', chapter: 4, verse: 14, text: 'Yet it was good of you to share in my troubles.' },
  { book: 'Philippians', chapter: 4, verse: 19, text: 'And my God will meet all your needs according to the riches of his glory in Christ Jesus.' },
  { book: 'Philippians', chapter: 4, verse: 20, text: 'To our God and Father be glory for ever and ever. Amen.' },
];

export const psalm23: BibleVerse[] = [
  { book: 'Psalms', chapter: 23, verse: 1, text: 'The Lord is my shepherd, I lack nothing.', highlighted: true, bookmarked: true },
  { book: 'Psalms', chapter: 23, verse: 2, text: 'He makes me lie down in green pastures, he leads me beside quiet waters,' },
  { book: 'Psalms', chapter: 23, verse: 3, text: 'he refreshes my soul. He guides me along the right paths for his name\'s sake.', highlighted: true },
  { book: 'Psalms', chapter: 23, verse: 4, text: 'Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.' },
  { book: 'Psalms', chapter: 23, verse: 5, text: 'You prepare a table before me in the presence of my enemies. You anoint my head with oil; my cup overflows.' },
  { book: 'Psalms', chapter: 23, verse: 6, text: 'Surely your goodness and love will follow me all the days of my life, and I will dwell in the house of the Lord forever.', highlighted: true },
];

export const psalm46: BibleVerse[] = [
  { book: 'Psalms', chapter: 46, verse: 1, text: 'God is our refuge and strength, an ever-present help in trouble.', highlighted: true },
  { book: 'Psalms', chapter: 46, verse: 2, text: 'Therefore we will not fear, though the earth give way and the mountains fall into the heart of the sea,' },
  { book: 'Psalms', chapter: 46, verse: 3, text: 'though its waters roar and foam and the mountains quake with their surging.' },
  { book: 'Psalms', chapter: 46, verse: 4, text: 'There is a river whose streams make glad the city of God, the holy place where the Most High dwells.' },
  { book: 'Psalms', chapter: 46, verse: 5, text: 'God is within her, she will not fall; God will help her at break of day.' },
  { book: 'Psalms', chapter: 46, verse: 7, text: 'The Lord Almighty is with us; the God of Jacob is our fortress.' },
  { book: 'Psalms', chapter: 46, verse: 10, text: 'He says, "Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth."', highlighted: true, bookmarked: true },
  { book: 'Psalms', chapter: 46, verse: 11, text: 'The Lord Almighty is with us; the God of Jacob is our fortress.' },
];

export const bibleChapters: Record<string, BibleVerse[]> = {
  'Philippians-4': philippians4,
  'Psalms-23': psalm23,
  'Psalms-46': psalm46,
};

// ─── Worship Tracks ─────────────────────────────────────────
export const worshipTracks: WorshipTrack[] = [
  {
    id: 'wt-001',
    title: 'Oceans (Where Feet May Fail)',
    artist: 'Hillsong United',
    album: 'Zion',
    duration: 428,
    mood: 'Post-Shift Wind Down',
    category: 'Worship',
    coverUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80',
  },
  {
    id: 'wt-002',
    title: 'What a Beautiful Name',
    artist: 'Hillsong Worship',
    album: 'Let There Be Light',
    duration: 346,
    mood: 'Morning Strength',
    category: 'Praise',
    coverUrl: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=400&q=80',
  },
  {
    id: 'wt-003',
    title: 'Way Maker',
    artist: 'Sinach',
    album: 'Way Maker',
    duration: 312,
    mood: 'Morning Strength',
    category: 'Praise',
    coverUrl: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=80',
  },
  {
    id: 'wt-004',
    title: 'Goodness of God',
    artist: 'Bethel Music',
    album: 'Victory',
    duration: 298,
    mood: 'Post-Shift Wind Down',
    category: 'Worship',
    coverUrl: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=400&q=80',
  },
  {
    id: 'wt-005',
    title: 'Reckless Love',
    artist: 'Cory Asbury',
    album: 'Reckless Love',
    duration: 327,
    mood: 'Post-Shift Wind Down',
    category: 'Worship',
    coverUrl: 'https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?w=400&q=80',
  },
  {
    id: 'wt-006',
    title: 'King of Kings',
    artist: 'Hillsong Worship',
    album: 'King of Kings',
    duration: 356,
    mood: 'Morning Strength',
    category: 'Praise',
    coverUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80',
  },
  {
    id: 'wt-007',
    title: 'Breathe',
    artist: 'Hillsong United',
    album: 'Empires',
    duration: 289,
    mood: 'Meditation',
    category: 'Meditation',
    coverUrl: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&q=80',
  },
  {
    id: 'wt-008',
    title: 'Holy Spirit',
    artist: 'Francesca Battistelli',
    album: 'If We\'re Honest',
    duration: 267,
    mood: 'Meditation',
    category: 'Meditation',
    coverUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&q=80',
  },
  {
    id: 'wt-009',
    title: 'Raise a Hallelujah',
    artist: 'Bethel Music',
    album: 'Victory',
    duration: 334,
    mood: 'Morning Strength',
    category: 'Praise',
    coverUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80',
  },
  {
    id: 'wt-010',
    title: 'Still',
    artist: 'Hillsong Worship',
    album: 'Hail King Jesus',
    duration: 243,
    mood: 'Post-Shift Wind Down',
    category: 'Worship',
    coverUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80',
  },
];

// ─── Prayer Entries ──────────────────────────────────────────
export const prayerEntries: PrayerEntry[] = [
  {
    id: 'pr-001',
    title: 'Strength for the Night Shifts',
    content: 'Lord, I need your strength to carry me through these long nights. When my body is tired and my mind is weary, be my sustaining power. Let me be a light to those I care for.',
    category: 'Work',
    status: 'active',
    verse: 'I can do all this through him who gives me strength.',
    verseRef: 'Philippians 4:13',
    createdAt: '2026-05-20',
  },
  {
    id: 'pr-002',
    title: 'Peace Over My Family',
    content: 'Father, I lift my family to you. Cover them in your peace. Protect my children, strengthen my relationships, and let your love be the foundation of our home.',
    category: 'Family',
    status: 'active',
    verse: 'The Lord is my shepherd, I lack nothing.',
    verseRef: 'Psalm 23:1',
    createdAt: '2026-05-18',
  },
  {
    id: 'pr-003',
    title: 'Healing for My Body',
    content: 'God, I ask for healing and restoration. You are Jehovah Rapha, the God who heals. I trust you with my health and ask for strength in my body.',
    category: 'Health',
    status: 'active',
    createdAt: '2026-05-15',
  },
  {
    id: 'pr-004',
    title: 'Promotion at Work',
    content: 'Lord, I believe you have more for me. I ask for favor with leadership, wisdom in my work, and open doors that no one can close. Your timing is perfect.',
    category: 'Work',
    status: 'answered',
    verse: 'For I know the plans I have for you, declares the Lord.',
    verseRef: 'Jeremiah 29:11',
    createdAt: '2026-04-01',
    answeredAt: '2026-05-10',
  },
  {
    id: 'pr-005',
    title: 'Gratitude for This Season',
    content: 'Thank you, Lord, for the gift of this day. For breath in my lungs, for the people who love me, for the work that provides for my needs. You are so good.',
    category: 'Gratitude',
    status: 'active',
    createdAt: '2026-05-21',
  },
  {
    id: 'pr-006',
    title: 'Growth in My Faith',
    content: 'Lord, I want to know you more deeply. Deepen my roots in your Word. Help me to trust you even when I cannot see the path ahead. Grow my faith.',
    category: 'Personal Growth',
    status: 'active',
    verse: 'Be still, and know that I am God.',
    verseRef: 'Psalm 46:10',
    createdAt: '2026-05-12',
  },
];

// ─── Community Videos ────────────────────────────────────────
export const communityVideos: CommunityVideo[] = [
  {
    id: 'cv-001',
    title: 'When God Seems Silent',
    speaker: 'Sarah Jakes Roberts',
    description: 'In this powerful message, Sarah Jakes Roberts speaks to the seasons when God feels distant — and how to hold on to faith when you cannot hear His voice.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=9uoETqT8b-g',
    duration: '18:45',
    hearts: 0,
    hearted: false,
    category: 'Faith',
  },
  {
    id: 'cv-002',
    title: 'The Power of the Night Watch',
    speaker: 'John Hannah',
    description: 'Pastor John Hannah delivers a message specifically for those who serve in the night — nurses, first responders, and all who sacrifice sleep to serve others.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=600&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=nXaUYT1gmvI',
    duration: '22:10',
    hearts: 1,
    hearted: true,
    category: 'Purpose',
  },
  {
    id: 'cv-003',
    title: 'Peace in the Storm',
    speaker: 'Billy Graham',
    description: 'A timeless message from Billy Graham on finding the peace that surpasses understanding — even when life\'s storms are at their fiercest.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=600&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=wpCLxQc_S8E',
    duration: '31:22',
    hearts: 0,
    hearted: false,
    category: 'Peace',
  },
  {
    id: 'cv-004',
    title: 'You Are Not Too Much',
    speaker: 'Sarah Jakes Roberts',
    description: 'Sarah speaks to the women who have been told they are too emotional, too ambitious, too broken. God says you are exactly enough.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1492681290082-e932832941e6?w=600&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=FAMniAUiKrQ',
    duration: '25:38',
    hearts: 0,
    hearted: false,
    category: 'Identity',
  },
  {
    id: 'cv-005',
    title: 'Prayer Changes Everything',
    speaker: 'John Hannah',
    description: 'A practical and inspiring teaching on the power of prayer — not as a last resort, but as a first response to every situation we face.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=4YB52cofc6k',
    duration: '14:22',
    hearts: 0,
    hearted: false,
    category: 'Prayer',
  },
];

// ─── Prayer Wall ─────────────────────────────────────────────
export const prayerWallEntries: PrayerWallEntry[] = [
  {
    id: 'pw-001',
    firstName: 'Maria',
    request: 'Please pray for my mother who is in the hospital. She needs healing and the doctors need wisdom.',
    category: 'Health',
    createdAt: '2026-05-21',
    prayingCount: 3,
    isPraying: false,
  },
  {
    id: 'pw-002',
    firstName: 'James',
    request: 'Asking for prayer for provision. I\'ve been out of work for 3 months and trusting God for a breakthrough.',
    category: 'Provision',
    createdAt: '2026-05-20',
    prayingCount: 5,
    isPraying: true,
  },
  {
    id: 'pw-003',
    firstName: 'Anonymous',
    request: 'Struggling with anxiety and fear. Asking for peace that passes understanding.',
    category: 'Peace',
    createdAt: '2026-05-20',
    prayingCount: 7,
    isPraying: false,
  },
  {
    id: 'pw-004',
    firstName: 'Denise',
    request: 'My marriage needs restoration. We are going through a difficult season. Praying for God to heal what is broken.',
    category: 'Family',
    createdAt: '2026-05-19',
    prayingCount: 2,
    isPraying: false,
  },
  {
    id: 'pw-005',
    firstName: 'Robert',
    request: 'Praise report — after 6 months of prayer, I got the job! God is faithful. Sharing this to encourage someone.',
    category: 'Praise',
    createdAt: '2026-05-18',
    prayingCount: 12,
    isPraying: true,
  },
  {
    id: 'pw-006',
    firstName: 'Tanya',
    request: 'Night shift nurse here. Asking for strength and protection during my shifts. It\'s been a hard season.',
    category: 'Guidance',
    createdAt: '2026-05-17',
    prayingCount: 4,
    isPraying: false,
  },
];
