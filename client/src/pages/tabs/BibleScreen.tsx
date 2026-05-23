// ============================================================
// SELAH LANE — Bible Screen
// NIV Bible reader with book/chapter selection, search, highlights, bookmarks
// FUNCTIONAL: Persistent highlights/bookmarks via AppContext + localStorage
// Design: Starfield Devotional — Cosmic Sacred Minimalism
// ============================================================

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bookmark, BookmarkCheck, Highlighter, ChevronRight, ChevronDown, X, BookOpen } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { bibleBooks, bibleChapters, philippians4, BibleVerse } from '@/lib/mockData';
import { toast } from 'sonner';

const BIBLE_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663555998255/ihyq3B829yBJoM4YAmfH59/hero-bible-iqVaNZs2btH6tjSBj87iHB.webp";

const SEARCH_RESULTS: { ref: string; text: string; book: string; chapter: number; verse: number }[] = [
  { ref: "Philippians 4:13", text: "I can do all this through him who gives me strength.", book: "Philippians", chapter: 4, verse: 13 },
  { ref: "Isaiah 40:31", text: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.", book: "Isaiah", chapter: 40, verse: 31 },
  { ref: "Psalm 46:10", text: "Be still, and know that I am God.", book: "Psalms", chapter: 46, verse: 10 },
  { ref: "Matthew 11:28", text: "Come to me, all you who are weary and burdened, and I will give you rest.", book: "Matthew", chapter: 11, verse: 28 },
  { ref: "Jeremiah 29:11", text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.", book: "Jeremiah", chapter: 29, verse: 11 },
  { ref: "Romans 8:28", text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.", book: "Romans", chapter: 8, verse: 28 },
  { ref: "Isaiah 41:10", text: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.", book: "Isaiah", chapter: 41, verse: 10 },
  { ref: "Psalm 23:1", text: "The Lord is my shepherd, I lack nothing.", book: "Psalms", chapter: 23, verse: 1 },
  { ref: "Philippians 4:6", text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.", book: "Philippians", chapter: 4, verse: 6 },
  { ref: "Psalm 23:4", text: "Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.", book: "Psalms", chapter: 23, verse: 4 },
  { ref: "Romans 8:38", text: "For I am convinced that neither death nor life, neither angels nor demons, neither the present nor the future, nor any powers, neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God.", book: "Romans", chapter: 8, verse: 38 },
  { ref: "Psalm 46:1", text: "God is our refuge and strength, an ever-present help in trouble.", book: "Psalms", chapter: 46, verse: 1 },
];

const READING_PLANS = [
  { id: 'plan-strength', title: "Strength for the Weary", color: '#7CA982', totalDays: 7 },
  { id: 'plan-peace', title: "Peace That Passes Understanding", color: '#88BDBF', totalDays: 10 },
  { id: 'plan-psalms', title: "Psalms of the Night", color: '#D98A94', totalDays: 14 },
];

export default function BibleScreen() {
  const { bookmarks, toggleBookmark, highlightedVerses, toggleHighlight, readingProgress, updateReadingProgress } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [currentVerses, setCurrentVerses] = useState<BibleVerse[]>(philippians4);
  const [currentRef, setCurrentRef] = useState('Philippians 4');
  const [showBookSelector, setShowBookSelector] = useState(false);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return SEARCH_RESULTS.filter(r =>
      r.text.toLowerCase().includes(q) ||
      r.ref.toLowerCase().includes(q) ||
      r.book.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const loadChapter = (key: string, label: string) => {
    const chapter = bibleChapters[key];
    if (chapter) {
      setCurrentVerses(chapter);
      setCurrentRef(label);
      setShowBookSelector(false);
      setShowSearch(false);
      setSearchQuery('');
    } else {
      toast('Chapter not yet available', { description: 'More chapters coming soon.' });
    }
  };

  const handleReadingPlanTap = (plan: typeof READING_PLANS[0]) => {
    const currentProgress = readingProgress[plan.id] || 0;
    const daysCompleted = Math.floor((currentProgress / 100) * plan.totalDays);
    if (daysCompleted < plan.totalDays) {
      const newDays = daysCompleted + 1;
      const newProgress = Math.min(100, Math.round((newDays / plan.totalDays) * 100));
      updateReadingProgress(plan.id, newProgress);
      toast.success(`Day ${newDays} of ${plan.totalDays} complete!`, {
        description: newProgress >= 100 ? '🎉 Plan completed!' : `${plan.title}`,
      });
    } else {
      toast('Plan completed! 🎉', { description: 'You finished this reading plan.' });
    }
  };

  const quickChapters = [
    { key: 'Philippians-4', label: 'Philippians 4', tag: 'Strength' },
    { key: 'Psalms-23', label: 'Psalm 23', tag: 'Peace' },
    { key: 'Psalms-46', label: 'Psalm 46', tag: 'Refuge' },
  ];

  return (
    <div className="min-h-full">
      {/* Header with hero image */}
      <div className="relative overflow-hidden" style={{ height: '160px' }}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${BIBLE_BG})` }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(10,25,47,0.5) 0%, rgba(10,25,47,0.95) 100%)' }}
        />
        <div className="relative z-10 px-5 pt-12 pb-4">
          <h1 className="text-[#E0E0E0] text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
            The Bible
          </h1>
          <p className="text-[#A0A0A0] text-sm mt-1" style={{ fontFamily: 'Lato, sans-serif' }}>
            New International Version (NIV)
          </p>
        </div>
      </div>

      <div className="px-5 mt-4 space-y-5">
        {/* Search bar */}
        <div className="relative">
          <div
            className="flex items-center gap-3 rounded-xl px-4 py-3"
            style={{ background: 'rgba(13,31,60,0.9)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <Search size={18} className="text-[#A0A0A0] flex-shrink-0" />
            <input
              type="text"
              placeholder="Search scripture... (e.g. 'strength', 'peace')"
              value={searchQuery}
              onChange={e => { setSearchQuery(e.target.value); setShowSearch(true); }}
              onFocus={() => setShowSearch(true)}
              className="flex-1 bg-transparent text-[#E0E0E0] text-sm outline-none placeholder:text-[#A0A0A0]"
              style={{ fontFamily: 'Lato, sans-serif' }}
            />
            {searchQuery && (
              <button onClick={() => { setSearchQuery(''); setShowSearch(false); }}>
                <X size={16} className="text-[#A0A0A0]" />
              </button>
            )}
          </div>

          {/* Search results */}
          <AnimatePresence>
            {showSearch && searchQuery && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute top-full left-0 right-0 mt-2 rounded-xl overflow-hidden z-30"
                style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.1)', maxHeight: '300px', overflowY: 'auto' }}
              >
                {searchResults.length === 0 ? (
                  <p className="text-[#A0A0A0] text-sm p-4 text-center" style={{ fontFamily: 'Lato, sans-serif' }}>
                    No results found. Try "strength" or "peace".
                  </p>
                ) : (
                  searchResults.map(result => (
                    <button
                      key={result.ref}
                      onClick={() => {
                        const key = `${result.book}-${result.chapter}`;
                        loadChapter(key, `${result.book} ${result.chapter}`);
                      }}
                      className="w-full text-left px-4 py-3 border-b border-white/5 last:border-0 transition-colors hover:bg-white/5 active:bg-white/10"
                    >
                      <p className="text-[#7CA982] text-xs font-semibold mb-0.5" style={{ fontFamily: 'Lato, sans-serif' }}>
                        {result.ref}
                      </p>
                      <p className="text-[#C0C0C0] text-sm leading-relaxed line-clamp-2" style={{ fontFamily: 'Lato, sans-serif' }}>
                        {result.text}
                      </p>
                    </button>
                  ))
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quick access chapters */}
        <div>
          <p className="text-[#A0A0A0] text-xs font-semibold uppercase tracking-wider mb-3" style={{ fontFamily: 'Lato, sans-serif' }}>
            Quick Access
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {quickChapters.map(ch => (
              <button
                key={ch.key}
                onClick={() => loadChapter(ch.key, ch.label)}
                className="flex-shrink-0 px-4 py-2 rounded-xl flex items-center gap-2 transition-all duration-200 active:scale-95"
                style={{
                  background: currentRef === ch.label ? 'rgba(124,169,130,0.2)' : 'rgba(13,31,60,0.8)',
                  border: `1px solid ${currentRef === ch.label ? 'rgba(124,169,130,0.4)' : 'rgba(255,255,255,0.08)'}`,
                }}
              >
                <span className="text-[#E0E0E0] text-sm font-semibold" style={{ fontFamily: 'Lato, sans-serif' }}>
                  {ch.label}
                </span>
                <span
                  className="text-[10px] px-1.5 py-0.5 rounded-full"
                  style={{ background: 'rgba(124,169,130,0.15)', color: '#7CA982', fontFamily: 'Lato, sans-serif' }}
                >
                  {ch.tag}
                </span>
              </button>
            ))}
            <button
              onClick={() => setShowBookSelector(!showBookSelector)}
              className="flex-shrink-0 px-4 py-2 rounded-xl flex items-center gap-2 transition-all duration-200 active:scale-95"
              style={{
                background: 'rgba(13,31,60,0.8)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <BookOpen size={14} className="text-[#88BDBF]" />
              <span className="text-[#88BDBF] text-sm font-semibold" style={{ fontFamily: 'Lato, sans-serif' }}>
                All Books
              </span>
              <ChevronDown size={14} className="text-[#88BDBF]" />
            </button>
          </div>
        </div>

        {/* Book selector */}
        <AnimatePresence>
          {showBookSelector && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div
                className="rounded-xl p-4"
                style={{ background: 'rgba(13,31,60,0.9)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <p className="text-[#A0A0A0] text-xs font-semibold uppercase tracking-wider mb-3" style={{ fontFamily: 'Lato, sans-serif' }}>
                  New Testament
                </p>
                <div className="flex flex-wrap gap-2">
                  {bibleBooks.filter(b => b.testament === 'NT').map(book => {
                    const available = book.name === 'Philippians';
                    return (
                      <button
                        key={book.id}
                        onClick={() => {
                          if (available) loadChapter('Philippians-4', 'Philippians 4');
                          else toast('Coming soon', { description: `${book.name} will be available in a future update.` });
                        }}
                        className="px-3 py-1.5 rounded-lg text-sm transition-all duration-150 active:scale-95"
                        style={{
                          background: available ? 'rgba(124,169,130,0.2)' : 'rgba(124,169,130,0.05)',
                          color: available ? '#7CA982' : '#666',
                          fontFamily: 'Lato, sans-serif',
                          border: `1px solid ${available ? 'rgba(124,169,130,0.4)' : 'rgba(255,255,255,0.05)'}`,
                          opacity: available ? 1 : 0.6,
                        }}
                      >
                        {book.name}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[#A0A0A0] text-xs font-semibold uppercase tracking-wider mb-3 mt-4" style={{ fontFamily: 'Lato, sans-serif' }}>
                  Old Testament
                </p>
                <div className="flex flex-wrap gap-2">
                  {bibleBooks.filter(b => b.testament === 'OT').map(book => {
                    const available = book.name === 'Psalms';
                    return (
                      <button
                        key={book.id}
                        onClick={() => {
                          if (available) loadChapter('Psalms-23', 'Psalm 23');
                          else toast('Coming soon', { description: `${book.name} will be available in a future update.` });
                        }}
                        className="px-3 py-1.5 rounded-lg text-sm transition-all duration-150 active:scale-95"
                        style={{
                          background: available ? 'rgba(136,189,191,0.2)' : 'rgba(136,189,191,0.05)',
                          color: available ? '#88BDBF' : '#666',
                          fontFamily: 'Lato, sans-serif',
                          border: `1px solid ${available ? 'rgba(136,189,191,0.4)' : 'rgba(255,255,255,0.05)'}`,
                          opacity: available ? 1 : 0.6,
                        }}
                      >
                        {book.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reading Plans — now interactive with persistent progress */}
        <div>
          <p className="text-[#A0A0A0] text-xs font-semibold uppercase tracking-wider mb-3" style={{ fontFamily: 'Lato, sans-serif' }}>
            Reading Plans
          </p>
          <div className="space-y-2">
            {READING_PLANS.map(plan => {
              const progress = readingProgress[plan.id] || 0;
              return (
                <button
                  key={plan.id}
                  onClick={() => handleReadingPlanTap(plan)}
                  className="w-full rounded-xl p-3 flex items-center gap-3 transition-all duration-200 active:scale-[0.98]"
                  style={{ background: 'rgba(13,31,60,0.8)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="flex-1 text-left">
                    <p className="text-[#E0E0E0] text-sm font-semibold" style={{ fontFamily: 'Lato, sans-serif' }}>
                      {plan.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="flex-1 h-1.5 rounded-full bg-white/10">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: plan.color }}
                          initial={false}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                        />
                      </div>
                      <span className="text-[#A0A0A0] text-xs" style={{ fontFamily: 'Lato, sans-serif' }}>
                        {progress}%
                      </span>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-[#A0A0A0]" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Current chapter reader */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[#E0E0E0] text-lg font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              {currentRef}
            </h2>
            <span className="text-[#A0A0A0] text-xs" style={{ fontFamily: 'Lato, sans-serif' }}>NIV</span>
          </div>

          <div className="space-y-1 pb-6">
            {currentVerses.map((verse, i) => {
              const ref = `${verse.book} ${verse.chapter}:${verse.verse}`;
              const isHighlighted = highlightedVerses.includes(ref);
              const isBookmarked = bookmarks.includes(ref);

              return (
                <motion.div
                  key={ref}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="group flex gap-3 py-2 px-3 rounded-xl transition-all duration-200"
                  style={{
                    background: isHighlighted ? 'rgba(124,169,130,0.08)' : 'transparent',
                    borderLeft: isHighlighted ? '2px solid rgba(124,169,130,0.4)' : '2px solid transparent',
                  }}
                >
                  <span
                    className="text-[#7CA982] text-xs font-bold mt-1 flex-shrink-0 w-5 text-right"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    {verse.verse}
                  </span>
                  <p
                    className="flex-1 leading-[1.8] text-[15px]"
                    style={{
                      fontFamily: 'Lato, sans-serif',
                      color: isHighlighted ? '#E0E0E0' : '#C0C0C0',
                    }}
                  >
                    {verse.text}
                  </p>
                  <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 sm:opacity-100 transition-opacity flex-shrink-0">
                    <button
                      onClick={() => {
                        toggleHighlight(ref);
                        toast(isHighlighted ? 'Highlight removed' : 'Verse highlighted ✨');
                      }}
                      className="w-7 h-7 rounded-lg flex items-center justify-center transition-all active:scale-90"
                      style={{ background: isHighlighted ? 'rgba(124,169,130,0.2)' : 'rgba(255,255,255,0.05)' }}
                    >
                      <Highlighter size={12} className={isHighlighted ? 'text-[#7CA982]' : 'text-[#A0A0A0]'} />
                    </button>
                    <button
                      onClick={() => {
                        toggleBookmark(ref);
                        toast(isBookmarked ? 'Bookmark removed' : 'Verse bookmarked 📖');
                      }}
                      className="w-7 h-7 rounded-lg flex items-center justify-center transition-all active:scale-90"
                      style={{ background: isBookmarked ? 'rgba(217,138,148,0.2)' : 'rgba(255,255,255,0.05)' }}
                    >
                      {isBookmarked ? (
                        <BookmarkCheck size={12} className="text-[#D98A94]" />
                      ) : (
                        <Bookmark size={12} className="text-[#A0A0A0]" />
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
