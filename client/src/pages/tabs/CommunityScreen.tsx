// ============================================================
// SELAH LANE — Community Screen
// Uplifting video feed + Prayer Wall
// FUNCTIONAL: YouTube embed modal, Web Share API, persistent interactions
// Design: Starfield Devotional — Cosmic Sacred Minimalism
// ============================================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Share2, Play, HandHeart, Plus, X, Users } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { CommunityVideo } from '@/lib/mockData';
import { toast } from 'sonner';

const COMMUNITY_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663555998255/ihyq3B829yBJoM4YAmfH59/hero-community-m4JYw73pzPoySFUQTJnu8Q.webp";

const CATEGORY_COLORS: Record<string, string> = {
  'Health': '#D98A94',
  'Provision': '#7CA982',
  'Peace': '#88BDBF',
  'Family': '#D98A94',
  'Guidance': '#88BDBF',
  'Praise': '#7CA982',
};

// ─── YouTube Video Player Modal ─────────────────────────────
function VideoPlayerModal({ video, onClose }: { video: CommunityVideo; onClose: () => void }) {
  // Extract YouTube video ID from URL
  const getYouTubeId = (url: string): string => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
    return match ? match[1] : '';
  };

  const videoId = getYouTubeId(video.videoUrl);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(10,25,47,0.95)', backdropFilter: 'blur(12px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
        className="w-full max-w-[480px] mx-4"
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <div className="flex justify-end mb-3">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-90"
            style={{ background: 'rgba(255,255,255,0.1)' }}
          >
            <X size={20} className="text-[#E0E0E0]" />
          </button>
        </div>

        {/* YouTube Embed */}
        <div className="relative w-full rounded-2xl overflow-hidden" style={{ paddingBottom: '56.25%' }}>
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Video info */}
        <div className="mt-4 px-1">
          <h3 className="text-[#E0E0E0] text-lg font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
            {video.title}
          </h3>
          <p className="text-[#7CA982] text-sm font-semibold mt-1" style={{ fontFamily: 'Lato, sans-serif' }}>
            {video.speaker}
          </p>
          <p className="text-[#A0A0A0] text-xs mt-2 leading-relaxed" style={{ fontFamily: 'Lato, sans-serif' }}>
            {video.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Add Prayer Wall Modal ──────────────────────────────────
function AddPrayerWallModal({ onClose }: { onClose: () => void }) {
  const { addPrayerWallEntry } = useApp();
  const [firstName, setFirstName] = useState('');
  const [request, setRequest] = useState('');
  const [category, setCategory] = useState('Peace');
  const [anonymous, setAnonymous] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    if (!request.trim()) {
      toast.error('Please write your prayer request.');
      return;
    }
    setIsSubmitting(true);
    // Simulate brief network delay for realism
    setTimeout(() => {
      addPrayerWallEntry({
        firstName: anonymous ? 'Anonymous' : (firstName.trim() || 'Anonymous'),
        request: request.trim(),
        category,
      });
      toast.success('Prayer request shared 🙏', {
        description: 'The community is praying with you.',
      });
      setIsSubmitting(false);
      onClose();
    }, 600);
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
        style={{ background: 'linear-gradient(180deg, #112240 0%, #0A192F 100%)', maxHeight: '85vh' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="overflow-y-auto" style={{ maxHeight: '85vh' }}>
          <div className="p-6 pb-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[#E0E0E0] text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                Share Prayer Request
              </h2>
              <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10">
                <X size={16} className="text-[#A0A0A0]" />
              </button>
            </div>

            {/* Anonymous toggle */}
            <div className="flex items-center justify-between mb-4 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <span className="text-[#E0E0E0] text-sm" style={{ fontFamily: 'Lato, sans-serif' }}>Post anonymously</span>
              <button
                onClick={() => setAnonymous(!anonymous)}
                className="w-12 h-6 rounded-full relative transition-all duration-200"
                style={{ background: anonymous ? '#7CA982' : 'rgba(255,255,255,0.15)' }}
              >
                <div
                  className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-200"
                  style={{ left: anonymous ? '26px' : '2px' }}
                />
              </button>
            </div>

            {!anonymous && (
              <div className="mb-4">
                <label className="text-[#A0A0A0] text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ fontFamily: 'Lato, sans-serif' }}>
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="Your first name"
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  className="w-full rounded-xl px-4 py-3 text-[#E0E0E0] text-sm outline-none"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', fontFamily: 'Lato, sans-serif' }}
                />
              </div>
            )}

            {/* Category */}
            <div className="mb-4">
              <label className="text-[#A0A0A0] text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ fontFamily: 'Lato, sans-serif' }}>
                Category
              </label>
              <div className="flex flex-wrap gap-2">
                {Object.keys(CATEGORY_COLORS).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-95"
                    style={{
                      background: category === cat ? `${CATEGORY_COLORS[cat]}25` : 'rgba(255,255,255,0.05)',
                      color: category === cat ? CATEGORY_COLORS[cat] : '#A0A0A0',
                      border: `1px solid ${category === cat ? CATEGORY_COLORS[cat] + '40' : 'rgba(255,255,255,0.08)'}`,
                      fontFamily: 'Lato, sans-serif',
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Request */}
            <div className="mb-6">
              <label className="text-[#A0A0A0] text-xs font-semibold uppercase tracking-wider mb-2 block" style={{ fontFamily: 'Lato, sans-serif' }}>
                Prayer Request
              </label>
              <textarea
                placeholder="Share what's on your heart..."
                value={request}
                onChange={e => setRequest(e.target.value)}
                rows={4}
                className="w-full rounded-xl px-4 py-3 text-[#E0E0E0] text-sm outline-none resize-none"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  fontFamily: 'Lato, sans-serif',
                  lineHeight: '1.7',
                }}
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full py-4 rounded-2xl font-semibold text-[#0A192F] transition-all duration-200 active:scale-95 disabled:opacity-60"
              style={{ background: '#7CA982', fontFamily: 'Lato, sans-serif', boxShadow: '0 0 20px rgba(124,169,130,0.3)' }}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="inline-block w-4 h-4 border-2 border-[#0A192F] border-t-transparent rounded-full"
                  />
                  Sharing...
                </span>
              ) : 'Share with Community'}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Community Screen ──────────────────────────────────
export default function CommunityScreen() {
  const { videos, heartVideo, prayerWall, prayForEntry } = useApp();
  const [activeTab, setActiveTab] = useState<'videos' | 'wall'>('videos');
  const [showAddPrayer, setShowAddPrayer] = useState(false);
  const [activeVideo, setActiveVideo] = useState<CommunityVideo | null>(null);

  const handleShare = async (video: CommunityVideo) => {
    const shareData = {
      title: video.title,
      text: `${video.title} by ${video.speaker} — Watch on Selah Lane`,
      url: video.videoUrl,
    };

    try {
      if (navigator.share && navigator.canShare(shareData)) {
        await navigator.share(shareData);
        toast.success('Shared successfully');
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(video.videoUrl);
        toast.success('Link copied to clipboard ✓', { description: video.title });
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== 'AbortError') {
        // User didn't cancel, try clipboard fallback
        try {
          await navigator.clipboard.writeText(video.videoUrl);
          toast.success('Link copied to clipboard ✓', { description: video.title });
        } catch {
          toast.error('Unable to share');
        }
      }
    }
  };

  const handlePray = (id: string) => {
    prayForEntry(id);
    const entry = prayerWall.find(e => e.id === id);
    if (entry && !entry.isPraying) {
      toast('🙏 Praying for this request', { description: 'Your prayer has been counted.' });
    }
  };

  return (
    <>
      <div className="min-h-full">
        {/* Header */}
        <div className="relative overflow-hidden" style={{ height: '180px' }}>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${COMMUNITY_BG})` }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(10,25,47,0.4) 0%, rgba(10,25,47,0.95) 100%)' }}
          />
          <div className="relative z-10 px-5 pt-12">
            <h1 className="text-[#E0E0E0] text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Community
            </h1>
            <p className="text-[#A0A0A0] text-sm mt-1" style={{ fontFamily: 'Lato, sans-serif' }}>
              Uplifting voices & prayer wall
            </p>
          </div>
        </div>

        <div className="px-5 mt-4 space-y-5 pb-6">
          {/* Tab switcher */}
          <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'rgba(13,31,60,0.8)' }}>
            {[
              { id: 'videos', label: 'Featured Voices' },
              { id: 'wall', label: 'Prayer Wall' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'videos' | 'wall')}
                className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
                style={{
                  background: activeTab === tab.id ? 'rgba(124,169,130,0.2)' : 'transparent',
                  color: activeTab === tab.id ? '#7CA982' : '#A0A0A0',
                  fontFamily: 'Lato, sans-serif',
                  border: activeTab === tab.id ? '1px solid rgba(124,169,130,0.3)' : '1px solid transparent',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'videos' ? (
              <motion.div
                key="videos"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.22 }}
                className="space-y-4"
              >
                {videos.map((video, i) => (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="rounded-2xl overflow-hidden"
                    style={{
                      background: 'rgba(13,31,60,0.85)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    {/* Thumbnail */}
                    <div className="relative">
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="w-full h-44 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      {/* Play button — opens in-app video player */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <button
                          onClick={() => setActiveVideo(video)}
                          className="w-14 h-14 rounded-full flex items-center justify-center transition-all active:scale-90"
                          style={{ background: 'rgba(124,169,130,0.9)', boxShadow: '0 0 24px rgba(124,169,130,0.5)' }}
                        >
                          <Play size={22} className="text-[#0A192F] ml-1" />
                        </button>
                      </div>
                      {/* Duration badge */}
                      <div
                        className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md text-xs font-semibold text-white"
                        style={{ background: 'rgba(0,0,0,0.75)', fontFamily: 'Lato, sans-serif' }}
                      >
                        {video.duration}
                      </div>
                      {/* Category badge */}
                      <div
                        className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-xs font-semibold"
                        style={{ background: 'rgba(124,169,130,0.85)', color: '#0A192F', fontFamily: 'Lato, sans-serif' }}
                      >
                        {video.category}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-4">
                      <p className="text-[#E0E0E0] font-semibold text-sm leading-snug mb-1" style={{ fontFamily: 'Lato, sans-serif' }}>
                        {video.title}
                      </p>
                      <p className="text-[#7CA982] text-xs font-semibold mb-2" style={{ fontFamily: 'Lato, sans-serif' }}>
                        {video.speaker}
                      </p>
                      <p className="text-[#A0A0A0] text-xs leading-relaxed line-clamp-2 mb-3" style={{ fontFamily: 'Lato, sans-serif' }}>
                        {video.description}
                      </p>

                      {/* Actions */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => heartVideo(video.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all active:scale-90"
                          style={{
                            background: video.hearted ? 'rgba(217,138,148,0.2)' : 'rgba(255,255,255,0.06)',
                            border: `1px solid ${video.hearted ? 'rgba(217,138,148,0.4)' : 'rgba(255,255,255,0.1)'}`,
                          }}
                        >
                          <Heart
                            size={14}
                            className={video.hearted ? 'text-[#D98A94] fill-[#D98A94]' : 'text-[#A0A0A0]'}
                          />
                          <span
                            className="text-xs font-semibold"
                            style={{ color: video.hearted ? '#D98A94' : '#A0A0A0', fontFamily: 'Lato, sans-serif' }}
                          >
                            {video.hearts.toLocaleString()}
                          </span>
                        </button>
                        <button
                          onClick={() => handleShare(video)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all active:scale-90"
                          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                        >
                          <Share2 size={14} className="text-[#A0A0A0]" />
                          <span className="text-[#A0A0A0] text-xs font-semibold" style={{ fontFamily: 'Lato, sans-serif' }}>
                            Share
                          </span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="wall"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                className="space-y-3"
              >
                {/* Wall stats */}
                <div
                  className="rounded-xl p-4 flex items-center gap-4"
                  style={{ background: 'rgba(13,31,60,0.8)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(124,169,130,0.15)' }}
                  >
                    <Users size={22} className="text-[#7CA982]" />
                  </div>
                  <div>
                    <p className="text-[#E0E0E0] font-semibold text-sm" style={{ fontFamily: 'Lato, sans-serif' }}>
                      Community Prayer Wall
                    </p>
                    <p className="text-[#A0A0A0] text-xs mt-0.5" style={{ fontFamily: 'Lato, sans-serif' }}>
                      {prayerWall.length} requests · A safe, uplifting space
                    </p>
                  </div>
                </div>

                {prayerWall.map((entry, i) => {
                  const color = CATEGORY_COLORS[entry.category] || '#7CA982';
                  return (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="rounded-xl p-4"
                      style={{
                        background: 'rgba(13,31,60,0.85)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderLeft: `3px solid ${color}`,
                      }}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold"
                            style={{ background: `${color}20`, color, fontFamily: 'Lato, sans-serif' }}
                          >
                            {entry.firstName[0]}
                          </div>
                          <div>
                            <p className="text-[#E0E0E0] text-sm font-semibold" style={{ fontFamily: 'Lato, sans-serif' }}>
                              {entry.firstName}
                            </p>
                            <p className="text-[#A0A0A0] text-xs" style={{ fontFamily: 'Lato, sans-serif' }}>
                              {entry.createdAt}
                            </p>
                          </div>
                        </div>
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                          style={{ background: `${color}20`, color, fontFamily: 'Lato, sans-serif' }}
                        >
                          {entry.category}
                        </span>
                      </div>

                      <p className="text-[#C0C0C0] text-sm leading-relaxed mb-3" style={{ fontFamily: 'Lato, sans-serif' }}>
                        {entry.request}
                      </p>

                      <button
                        onClick={() => handlePray(entry.id)}
                        className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all active:scale-95"
                        style={{
                          background: entry.isPraying ? 'rgba(124,169,130,0.2)' : 'rgba(255,255,255,0.06)',
                          color: entry.isPraying ? '#7CA982' : '#A0A0A0',
                          border: `1px solid ${entry.isPraying ? 'rgba(124,169,130,0.35)' : 'rgba(255,255,255,0.1)'}`,
                          fontFamily: 'Lato, sans-serif',
                        }}
                      >
                        <HandHeart size={14} />
                        {entry.isPraying ? 'Praying' : 'Praying for you'} · {entry.prayingCount}
                      </button>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* FAB: Add prayer wall entry (only on wall tab) */}
      <AnimatePresence>
        {activeTab === 'wall' && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setShowAddPrayer(true)}
            className="fixed bottom-[100px] right-5 w-14 h-14 rounded-full flex items-center justify-center z-40 transition-all duration-200 active:scale-90"
            style={{
              background: '#88BDBF',
              boxShadow: '0 0 24px rgba(136,189,191,0.5), 0 4px 16px rgba(0,0,0,0.3)',
            }}
            aria-label="Add prayer request"
          >
            <Plus size={24} className="text-[#0A192F]" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Add Prayer Wall Modal */}
      <AnimatePresence>
        {showAddPrayer && (
          <AddPrayerWallModal onClose={() => setShowAddPrayer(false)} />
        )}
      </AnimatePresence>

      {/* Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
