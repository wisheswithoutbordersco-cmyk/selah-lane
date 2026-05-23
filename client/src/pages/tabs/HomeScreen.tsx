// ============================================================
// SELAH LANE — Home (Sanctuary) Screen
// Greeting, hero verse, 1-min devotional, audio widget, pastor feed
// Design: Starfield Devotional — Cosmic Sacred Minimalism
// ============================================================

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, BookOpen, Heart, ChevronRight, Star, Clock, Music, X, CheckCircle } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { getTodayVerse, getTodayDevotional, devotionals, communityVideos, worshipTracks, getGreeting } from '@/lib/mockData';
import { toast } from 'sonner';

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663555998255/ihyq3B829yBJoM4YAmfH59/hero-sanctuary-ViXGQCo85N3BneGuMLsoeV.webp";
const PRAYER_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663555998255/ihyq3B829yBJoM4YAmfH59/hero-prayer-BhG3jdHUS994xgS6u4itBd.webp";

function DevotionalModal({ devotional, onClose, onComplete }: {
  devotional: ReturnType<typeof getTodayDevotional>;
  onClose: () => void;
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  const startReading = () => {
    setStarted(true);
    const totalSeconds = 60;
    let elapsed = 0;
    intervalRef.current = setInterval(() => {
      elapsed++;
      setProgress((elapsed / totalSeconds) * 100);
      if (elapsed >= totalSeconds) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setCompleted(true);
      }
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{ background: 'rgba(10, 25, 47, 0.92)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
        className="w-full max-w-[480px] rounded-t-3xl overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #112240 0%, #0A192F 100%)', maxHeight: '90vh' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Progress bar */}
        <div className="h-1 w-full bg-white/10">
          <motion.div
            className="h-full rounded-full progress-glow"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #7CA982, #88BDBF)',
            }}
            transition={{ duration: 0.5 }}
          />
        </div>

        <div className="overflow-y-auto" style={{ maxHeight: 'calc(90vh - 4px)' }}>
          <div className="p-6 pb-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-[#7CA982]" />
                <span className="text-[#7CA982] text-xs font-semibold" style={{ fontFamily: 'Lato, sans-serif' }}>
                  1-MINUTE DEVOTIONAL
                </span>
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10">
                <X size={16} className="text-[#A0A0A0]" />
              </button>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-[#E0E0E0] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              {devotional.title}
            </h2>

            {/* Verse */}
            <div
              className="rounded-xl p-4 mb-6"
              style={{
                background: 'rgba(124, 169, 130, 0.08)',
                borderLeft: '3px solid #7CA982',
              }}
            >
              <p className="scripture text-[#E0E0E0] text-base leading-relaxed mb-1">
                "{devotional.verse}"
              </p>
              <p className="text-[#7CA982] text-xs font-semibold" style={{ fontFamily: 'Lato, sans-serif' }}>
                — {devotional.verseRef}
              </p>
            </div>

            {/* Content */}
            <div className="space-y-4">
              {devotional.content.split('\n\n').map((para, i) => (
                <p key={i} className="text-[#C0C0C0] text-[15px] leading-[1.75]" style={{ fontFamily: 'Lato, sans-serif' }}>
                  {para}
                </p>
              ))}
            </div>

            {/* Theme tag */}
            <div className="flex items-center gap-2 mt-6">
              <span
                className="px-3 py-1 rounded-full text-xs font-semibold"
                style={{ background: 'rgba(136, 189, 191, 0.15)', color: '#88BDBF', fontFamily: 'Lato, sans-serif' }}
              >
                {devotional.theme}
              </span>
              <span className="text-[#A0A0A0] text-xs" style={{ fontFamily: 'Lato, sans-serif' }}>
                {devotional.author}
              </span>
            </div>

            {/* Action buttons */}
            <div className="mt-8 space-y-3">
              {!completed ? (
                <button
                  onClick={startReading}
                  disabled={started}
                  className="w-full py-4 rounded-2xl font-semibold text-[#0A192F] transition-all duration-200 active:scale-95 disabled:opacity-60"
                  style={{
                    background: started ? 'rgba(124, 169, 130, 0.4)' : '#7CA982',
                    fontFamily: 'Lato, sans-serif',
                    boxShadow: started ? 'none' : '0 0 20px rgba(124, 169, 130, 0.4)',
                  }}
                >
                  {started ? `Reflecting... ${Math.round(progress)}%` : 'Begin Your Moment With God'}
                </button>
              ) : (
                <motion.button
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  onClick={() => { onComplete(); onClose(); }}
                  className="w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 active:scale-95"
                  style={{
                    background: '#7CA982',
                    color: '#0A192F',
                    fontFamily: 'Lato, sans-serif',
                    boxShadow: '0 0 20px rgba(124, 169, 130, 0.4)',
                  }}
                >
                  <CheckCircle size={18} />
                  Reflect & Save
                </motion.button>
              )}
              <button
                onClick={onClose}
                className="w-full py-3 rounded-2xl font-semibold text-[#A0A0A0] border border-white/10 transition-all duration-200 active:scale-95"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function HomeScreen() {
  const { audio, playTrack, pauseTrack, resumeTrack, setActiveTab, markDevotionalComplete, completedDevotionals } = useApp();
  const [showDevotional, setShowDevotional] = useState(false);
  const [selectedDevotional, setSelectedDevotional] = useState(getTodayDevotional());

  const todayVerse = getTodayVerse();
  const greeting = getGreeting();
  const windDownTrack = worshipTracks[0]; // Oceans
  const isPlayingWindDown = audio.isPlaying && audio.currentTrack?.id === windDownTrack.id;

  const handleWindDown = () => {
    if (isPlayingWindDown) {
      pauseTrack();
    } else if (audio.currentTrack?.id === windDownTrack.id) {
      resumeTrack();
    } else {
      playTrack(windDownTrack);
    }
  };

  const handleOpenDevotional = (dev = getTodayDevotional()) => {
    setSelectedDevotional(dev);
    setShowDevotional(true);
  };

  const handleCompleteDevotional = () => {
    markDevotionalComplete(selectedDevotional.id);
    toast.success('Devotional saved to your journal ✨', {
      description: 'Keep coming back. Each day is a new gift.',
    });
  };

  const pastorVideos = communityVideos.slice(0, 3);

  return (
    <>
      <div className="min-h-full">
        {/* Hero Section */}
        <div className="relative overflow-hidden" style={{ minHeight: '340px' }}>
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_BG})` }}
          />
          {/* Overlay gradient */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(10,25,47,0.3) 0%, rgba(10,25,47,0.6) 60%, rgba(10,25,47,1) 100%)',
            }}
          />
          {/* Radial glow behind text */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 60% 40% at 50% 55%, rgba(124,169,130,0.12) 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 px-5 pt-14 pb-8">
            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="text-[#7CA982] text-xs font-semibold mb-1 tracking-[0.2em] uppercase"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              {greeting}, LaTisha ✨
            </motion.p>

            {/* App name */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="text-[#E0E0E0] text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                Selah Lane
              </span>
              <span className="text-[#A0A0A0] text-sm" style={{ fontFamily: 'Lato, sans-serif' }}>
                · pause. reflect. be still.
              </span>
            </motion.div>

            {/* Daily verse */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <p
                className="scripture text-[#E0E0E0] text-xl leading-relaxed mb-2"
                style={{ textShadow: '0 0 30px rgba(124,169,130,0.3)' }}
              >
                "{todayVerse.text}"
              </p>
              <p className="text-[#7CA982] text-sm font-semibold" style={{ fontFamily: 'Lato, sans-serif' }}>
                — {todayVerse.reference}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-5 -mt-2 space-y-3">
          {/* Start Devotional CTA */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            onClick={() => handleOpenDevotional()}
            className="w-full rounded-2xl p-4 flex items-center gap-4 transition-all duration-200 active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, rgba(124,169,130,0.2) 0%, rgba(136,189,191,0.1) 100%)',
              border: '1px solid rgba(124,169,130,0.3)',
              boxShadow: '0 4px 20px rgba(124,169,130,0.1)',
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(124,169,130,0.2)' }}
            >
              <BookOpen size={22} className="text-[#7CA982]" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-[#E0E0E0] font-semibold text-base" style={{ fontFamily: 'Lato, sans-serif' }}>
                Take 1 Minute With God
              </p>
              <p className="text-[#A0A0A0] text-xs mt-0.5" style={{ fontFamily: 'Lato, sans-serif' }}>
                {getTodayDevotional().title} · {getTodayDevotional().theme}
              </p>
            </div>
            <div className="flex items-center gap-1">
              {completedDevotionals.includes(getTodayDevotional().id) && (
                <CheckCircle size={16} className="text-[#7CA982]" />
              )}
              <ChevronRight size={18} className="text-[#A0A0A0]" />
            </div>
          </motion.button>

          {/* Wind Down with Worship */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            onClick={handleWindDown}
            className="w-full rounded-2xl p-4 flex items-center gap-4 transition-all duration-200 active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, rgba(136,189,191,0.15) 0%, rgba(217,138,148,0.08) 100%)',
              border: '1px solid rgba(136,189,191,0.25)',
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden"
              style={{ background: 'rgba(136,189,191,0.2)' }}
            >
              {isPlayingWindDown && (
                <motion.div
                  className="absolute inset-0 rounded-xl"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ background: 'rgba(136,189,191,0.3)' }}
                />
              )}
              {isPlayingWindDown ? (
                <Pause size={22} className="text-[#88BDBF] relative z-10" />
              ) : (
                <Play size={22} className="text-[#88BDBF] relative z-10 ml-0.5" />
              )}
            </div>
            <div className="flex-1 text-left">
              <p className="text-[#E0E0E0] font-semibold text-base" style={{ fontFamily: 'Lato, sans-serif' }}>
                {isPlayingWindDown ? 'Now Playing' : 'Let Worship Carry You to Rest'}
              </p>
              <p className="text-[#A0A0A0] text-xs mt-0.5" style={{ fontFamily: 'Lato, sans-serif' }}>
                {windDownTrack.title} · {windDownTrack.artist}
              </p>
            </div>
            {isPlayingWindDown && (
              <div className="flex gap-0.5 items-end h-5">
                {[1, 2, 3, 4].map(i => (
                  <motion.div
                    key={i}
                    className="w-0.5 rounded-full"
                    style={{ background: '#88BDBF' }}
                    animate={{ height: ['4px', `${8 + i * 3}px`, '4px'] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </div>
            )}
          </motion.button>
        </div>

        {/* Devotional Archive */}
        <div className="px-5 mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[#E0E0E0] text-lg font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Recent Devotionals
            </h2>
            <button
              onClick={() => toast('All devotionals shown below')}
              className="text-[#7CA982] text-sm font-semibold"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              See all
            </button>
          </div>

          <div className="space-y-3">
            {devotionals.slice(0, 4).map((dev, i) => (
              <motion.button
                key={dev.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.06, duration: 0.35 }}
                onClick={() => handleOpenDevotional(dev)}
                className="w-full text-left rounded-xl p-4 flex items-center gap-3 transition-all duration-200 active:scale-[0.98]"
                style={{
                  background: 'rgba(13, 31, 60, 0.8)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderLeft: `3px solid ${i === 0 ? '#7CA982' : i === 1 ? '#88BDBF' : '#D98A94'}`,
                }}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        background: 'rgba(124,169,130,0.12)',
                        color: '#7CA982',
                        fontFamily: 'Lato, sans-serif',
                      }}
                    >
                      {dev.theme}
                    </span>
                    {completedDevotionals.includes(dev.id) && (
                      <CheckCircle size={12} className="text-[#7CA982]" />
                    )}
                  </div>
                  <p className="text-[#E0E0E0] font-semibold text-sm truncate" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {dev.title}
                  </p>
                  <p className="text-[#A0A0A0] text-xs mt-0.5 truncate" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {dev.verseRef}
                  </p>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Clock size={12} className="text-[#A0A0A0]" />
                  <span className="text-[#A0A0A0] text-xs" style={{ fontFamily: 'Lato, sans-serif' }}>1 min</span>
                  <ChevronRight size={14} className="text-[#A0A0A0] ml-1" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Featured Voices */}
        <div className="px-5 mt-8 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[#E0E0E0] text-lg font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Featured Voices
            </h2>
            <button
              className="text-[#7CA982] text-sm font-semibold"
              style={{ fontFamily: 'Lato, sans-serif' }}
              onClick={() => setActiveTab('community')}
            >
              See all
            </button>
          </div>

          <div className="space-y-3">
            {pastorVideos.map((video, i) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.07, duration: 0.35 }}
                onClick={() => setActiveTab('community')}
                className="rounded-xl overflow-hidden transition-all duration-200 active:scale-[0.98] cursor-pointer"
                style={{
                  background: 'rgba(13, 31, 60, 0.8)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div className="relative">
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-full h-36 object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(124,169,130,0.85)', boxShadow: '0 0 20px rgba(124,169,130,0.5)' }}
                    >
                      <Play size={20} className="text-[#0A192F] ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md text-xs font-semibold text-white"
                    style={{ background: 'rgba(0,0,0,0.7)', fontFamily: 'Lato, sans-serif' }}>
                    {video.duration}
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-[#E0E0E0] font-semibold text-sm leading-tight mb-1" style={{ fontFamily: 'Lato, sans-serif' }}>
                    {video.title}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-[#7CA982] text-xs font-semibold" style={{ fontFamily: 'Lato, sans-serif' }}>
                      {video.speaker}
                    </p>
                    <div className="flex items-center gap-1">
                      <Heart size={12} className="text-[#D98A94]" />
                      <span className="text-[#A0A0A0] text-xs" style={{ fontFamily: 'Lato, sans-serif' }}>
                        {video.hearts.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Devotional Modal */}
      <AnimatePresence>
        {showDevotional && (
          <DevotionalModal
            devotional={selectedDevotional}
            onClose={() => setShowDevotional(false)}
            onComplete={handleCompleteDevotional}
          />
        )}
      </AnimatePresence>
    </>
  );
}
