// ============================================================
// SELAH LANE — Prayer Journal Screen
// Categorized prayers, answered log, add prayer modal
// Design: Starfield Devotional — Cosmic Sacred Minimalism
// ============================================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, CheckCircle, Clock, Heart, Trash2, X, BookOpen, ChevronDown } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { PrayerEntry } from '@/lib/mockData';
import { toast } from 'sonner';

const PRAYER_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663555998255/ihyq3B829yBJoM4YAmfH59/hero-prayer-BhG3jdHUS994xgS6u4itBd.webp";

const CATEGORIES = ['All', 'Family', 'Work', 'Personal Growth', 'Health', 'Gratitude', 'Community'] as const;
type Category = typeof CATEGORIES[number];

const CATEGORY_COLORS: Record<string, string> = {
  'Family': '#D98A94',
  'Work': '#88BDBF',
  'Personal Growth': '#7CA982',
  'Health': '#D98A94',
  'Gratitude': '#7CA982',
  'Community': '#88BDBF',
};

const VERSE_SUGGESTIONS = [
  { verse: "I can do all this through him who gives me strength.", ref: "Philippians 4:13" },
  { verse: "And the peace of God, which transcends all understanding, will guard your hearts.", ref: "Philippians 4:7" },
  { verse: "For I know the plans I have for you, declares the Lord.", ref: "Jeremiah 29:11" },
  { verse: "The Lord is my shepherd, I lack nothing.", ref: "Psalm 23:1" },
  { verse: "Be still, and know that I am God.", ref: "Psalm 46:10" },
  { verse: "Come to me, all you who are weary and burdened, and I will give you rest.", ref: "Matthew 11:28" },
];

function AddPrayerModal({ onClose }: { onClose: () => void }) {
  const { addPrayer } = useApp();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<PrayerEntry['category']>('Personal Growth');
  const [selectedVerse, setSelectedVerse] = useState<{ verse: string; ref: string } | null>(null);
  const [showVersePicker, setShowVersePicker] = useState(false);

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) {
      toast.error('Please add a title and your prayer.');
      return;
    }
    addPrayer({
      title: title.trim(),
      content: content.trim(),
      category,
      status: 'active',
      verse: selectedVerse?.verse,
      verseRef: selectedVerse?.ref,
    });
    toast.success('Prayer added to your journal 🙏');
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{ background: 'rgba(10,25,47,0.92)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        className="w-full max-w-[480px] rounded-t-3xl overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #112240 0%, #0A192F 100%)', maxHeight: '92vh' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="overflow-y-auto" style={{ maxHeight: '92vh' }}>
          <div className="p-6 pb-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[#E0E0E0] text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                New Prayer
              </h2>
              <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10">
                <X size={16} className="text-[#A0A0A0]" />
              </button>
            </div>

            {/* Title */}
            <div className="mb-4">
              <label className="text-[#A0A0A0] text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ fontFamily: 'Lato, sans-serif' }}>
                Title
              </label>
              <input
                type="text"
                placeholder="What are you bringing to God today?"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full rounded-xl px-4 py-3 text-[#E0E0E0] text-sm outline-none"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  fontFamily: 'Lato, sans-serif',
                }}
              />
            </div>

            {/* Category */}
            <div className="mb-4">
              <label className="text-[#A0A0A0] text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ fontFamily: 'Lato, sans-serif' }}>
                Category
              </label>
              <div className="flex flex-wrap gap-2">
                {(['Family', 'Work', 'Personal Growth', 'Health', 'Gratitude', 'Community'] as PrayerEntry['category'][]).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 active:scale-95"
                    style={{
                      background: category === cat ? `${CATEGORY_COLORS[cat]}30` : 'rgba(255,255,255,0.05)',
                      color: category === cat ? CATEGORY_COLORS[cat] : '#A0A0A0',
                      border: `1px solid ${category === cat ? CATEGORY_COLORS[cat] + '50' : 'rgba(255,255,255,0.08)'}`,
                      fontFamily: 'Lato, sans-serif',
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Prayer content */}
            <div className="mb-4">
              <label className="text-[#A0A0A0] text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ fontFamily: 'Lato, sans-serif' }}>
                Your Prayer
              </label>
              <textarea
                placeholder="Write your prayer here... speak freely to God."
                value={content}
                onChange={e => setContent(e.target.value)}
                rows={5}
                className="w-full rounded-xl px-4 py-3 text-[#E0E0E0] text-sm outline-none resize-none"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  fontFamily: 'Playfair Display, serif',
                  lineHeight: '1.7',
                }}
              />
            </div>

            {/* Attach verse */}
            <div className="mb-6">
              <button
                onClick={() => setShowVersePicker(!showVersePicker)}
                className="flex items-center gap-2 text-[#88BDBF] text-sm font-semibold"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                <BookOpen size={14} />
                {selectedVerse ? `Attached: ${selectedVerse.ref}` : 'Attach a verse'}
                <ChevronDown size={14} className={`transition-transform ${showVersePicker ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {showVersePicker && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 overflow-hidden"
                  >
                    <div className="space-y-2">
                      {VERSE_SUGGESTIONS.map(vs => (
                        <button
                          key={vs.ref}
                          onClick={() => { setSelectedVerse(vs); setShowVersePicker(false); }}
                          className="w-full text-left rounded-xl p-3 transition-all duration-150 active:scale-[0.98]"
                          style={{
                            background: selectedVerse?.ref === vs.ref ? 'rgba(136,189,191,0.15)' : 'rgba(255,255,255,0.04)',
                            border: `1px solid ${selectedVerse?.ref === vs.ref ? 'rgba(136,189,191,0.3)' : 'rgba(255,255,255,0.06)'}`,
                          }}
                        >
                          <p className="text-[#88BDBF] text-xs font-semibold mb-0.5" style={{ fontFamily: 'Lato, sans-serif' }}>
                            {vs.ref}
                          </p>
                          <p className="text-[#C0C0C0] text-xs leading-relaxed line-clamp-2" style={{ fontFamily: 'Lato, sans-serif' }}>
                            "{vs.verse}"
                          </p>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full py-4 rounded-2xl font-semibold text-[#0A192F] transition-all duration-200 active:scale-95"
              style={{
                background: '#7CA982',
                fontFamily: 'Lato, sans-serif',
                boxShadow: '0 0 20px rgba(124,169,130,0.3)',
              }}
            >
              Add to Prayer Journal
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function PrayerCard({ prayer, onMarkAnswered, onDelete }: {
  prayer: PrayerEntry;
  onMarkAnswered: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const color = CATEGORY_COLORS[prayer.category] || '#7CA982';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="rounded-xl overflow-hidden"
      style={{
        background: 'rgba(13,31,60,0.85)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderLeft: `3px solid ${color}`,
      }}
    >
      <button
        className="w-full text-left p-4"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{ background: `${color}20`, color, fontFamily: 'Lato, sans-serif' }}
              >
                {prayer.category}
              </span>
              {prayer.status === 'answered' && (
                <span
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1"
                  style={{ background: 'rgba(124,169,130,0.15)', color: '#7CA982', fontFamily: 'Lato, sans-serif' }}
                >
                  <CheckCircle size={10} /> Answered
                </span>
              )}
            </div>
            <p className="text-[#E0E0E0] font-semibold text-sm" style={{ fontFamily: 'Playfair Display, serif' }}>
              {prayer.title}
            </p>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Clock size={12} className="text-[#A0A0A0]" />
            <span className="text-[#A0A0A0] text-xs" style={{ fontFamily: 'Lato, sans-serif' }}>
              {prayer.createdAt}
            </span>
          </div>
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-3">
              <p className="text-[#C0C0C0] text-sm leading-[1.75]" style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>
                {prayer.content}
              </p>

              {prayer.verse && (
                <div
                  className="rounded-lg p-3"
                  style={{ background: 'rgba(136,189,191,0.08)', borderLeft: '2px solid #88BDBF' }}
                >
                  <p className="text-[#88BDBF] text-xs font-semibold mb-0.5" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {prayer.verseRef}
                  </p>
                  <p className="text-[#C0C0C0] text-xs leading-relaxed" style={{ fontFamily: 'Lato, sans-serif' }}>
                    "{prayer.verse}"
                  </p>
                </div>
              )}

              {prayer.answeredAt && (
                <p className="text-[#7CA982] text-xs" style={{ fontFamily: 'Lato, sans-serif' }}>
                  ✓ Answered on {prayer.answeredAt}
                </p>
              )}

              <div className="flex gap-2 pt-1">
                {prayer.status === 'active' && (
                  <button
                    onClick={() => onMarkAnswered(prayer.id)}
                    className="flex-1 py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition-all active:scale-95"
                    style={{
                      background: 'rgba(124,169,130,0.15)',
                      color: '#7CA982',
                      border: '1px solid rgba(124,169,130,0.25)',
                      fontFamily: 'Lato, sans-serif',
                    }}
                  >
                    <CheckCircle size={14} />
                    Mark Answered
                  </button>
                )}
                <button
                  onClick={() => onDelete(prayer.id)}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all active:scale-95"
                  style={{ background: 'rgba(217,138,148,0.1)', border: '1px solid rgba(217,138,148,0.2)' }}
                >
                  <Trash2 size={14} className="text-[#D98A94]" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function PrayScreen() {
  const { prayers, markAnswered, deletePrayer } = useApp();
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [activeTab, setActiveTab] = useState<'active' | 'answered'>('active');
  const [showAddModal, setShowAddModal] = useState(false);

  const filtered = prayers.filter(p => {
    const matchCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchStatus = p.status === activeTab;
    return matchCategory && matchStatus;
  });

  const activePrayers = prayers.filter(p => p.status === 'active');
  const answeredPrayers = prayers.filter(p => p.status === 'answered');

  const handleMarkAnswered = (id: string) => {
    markAnswered(id);
    toast.success('Praise God! Prayer marked as answered 🙌', {
      description: 'Moved to your Gratitude Log.',
    });
  };

  const handleDelete = (id: string) => {
    deletePrayer(id);
    toast('Prayer removed from journal.');
  };

  return (
    <>
      <div className="min-h-full">
        {/* Header */}
        <div className="relative overflow-hidden" style={{ height: '180px' }}>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${PRAYER_BG})` }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(10,25,47,0.4) 0%, rgba(10,25,47,0.95) 100%)' }}
          />
          <div className="relative z-10 px-5 pt-12">
            <h1 className="text-[#E0E0E0] text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Prayer Journal
            </h1>
            <p className="text-[#A0A0A0] text-sm mt-1" style={{ fontFamily: 'Lato, sans-serif' }}>
              {activePrayers.length} active · {answeredPrayers.length} answered
            </p>
          </div>
        </div>

        <div className="px-5 mt-4 space-y-5 pb-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Active', value: activePrayers.length, color: '#88BDBF' },
              { label: 'Answered', value: answeredPrayers.length, color: '#7CA982' },
              { label: 'Total', value: prayers.length, color: '#D98A94' },
            ].map(stat => (
              <div
                key={stat.label}
                className="rounded-xl p-3 text-center"
                style={{ background: 'rgba(13,31,60,0.8)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <p className="text-2xl font-bold" style={{ color: stat.color, fontFamily: 'Playfair Display, serif' }}>
                  {stat.value}
                </p>
                <p className="text-[#A0A0A0] text-xs mt-0.5" style={{ fontFamily: 'Lato, sans-serif' }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Active / Answered tabs */}
          <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'rgba(13,31,60,0.8)' }}>
            {(['active', 'answered'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="flex-1 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all duration-200"
                style={{
                  background: activeTab === tab ? 'rgba(124,169,130,0.2)' : 'transparent',
                  color: activeTab === tab ? '#7CA982' : '#A0A0A0',
                  fontFamily: 'Lato, sans-serif',
                  border: activeTab === tab ? '1px solid rgba(124,169,130,0.3)' : '1px solid transparent',
                }}
              >
                {tab === 'active' ? `Active (${activePrayers.length})` : `Answered (${answeredPrayers.length})`}
              </button>
            ))}
          </div>

          {/* Category filter */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 active:scale-95"
                style={{
                  background: activeCategory === cat ? 'rgba(124,169,130,0.2)' : 'rgba(255,255,255,0.05)',
                  color: activeCategory === cat ? '#7CA982' : '#A0A0A0',
                  border: `1px solid ${activeCategory === cat ? 'rgba(124,169,130,0.3)' : 'rgba(255,255,255,0.08)'}`,
                  fontFamily: 'Lato, sans-serif',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Prayer entries */}
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <Heart size={40} className="text-[#D98A94] mx-auto mb-3 opacity-40" />
                <p className="text-[#A0A0A0] text-sm" style={{ fontFamily: 'Lato, sans-serif' }}>
                  {activeTab === 'answered'
                    ? 'No answered prayers yet. Keep praying — God is always listening.'
                    : 'No prayers here yet. Take a moment to talk with God.'}
                </p>
              </motion.div>
            ) : (
              <div className="space-y-3">
                {filtered.map(prayer => (
                  <PrayerCard
                    key={prayer.id}
                    prayer={prayer}
                    onMarkAnswered={handleMarkAnswered}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* FAB: Add Prayer */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-[100px] right-5 w-14 h-14 rounded-full flex items-center justify-center z-40 transition-all duration-200 active:scale-90"
        style={{
          background: '#7CA982',
          boxShadow: '0 0 24px rgba(124,169,130,0.5), 0 4px 16px rgba(0,0,0,0.3)',
        }}
        aria-label="Add prayer"
      >
        <Plus size={24} className="text-[#0A192F]" />
      </motion.button>

      {/* Add Prayer Modal */}
      <AnimatePresence>
        {showAddModal && (
          <AddPrayerModal onClose={() => setShowAddModal(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
