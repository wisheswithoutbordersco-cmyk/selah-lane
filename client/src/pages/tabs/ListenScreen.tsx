// ============================================================
// SELAH LANE — Listen (Wind-Down) Screen
// Full audio player, sleep timer, playlists, mood categories
// Design: Starfield Devotional — Cosmic Sacred Minimalism
// ============================================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Volume2, Moon, Clock, Music2, ChevronRight, Shuffle, Repeat } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { worshipTracks, formatDuration, WorshipTrack } from '@/lib/mockData';
import { toast } from 'sonner';

const WORSHIP_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663555998255/ihyq3B829yBJoM4YAmfH59/hero-worship-e8BtR3JvrnhEPqDcGGhVJk.webp";

const SLEEP_TIMER_OPTIONS = [15, 30, 60] as const;
const MOODS = ['All', 'Post-Shift Wind Down', 'Morning Strength', 'Meditation'] as const;
type Mood = typeof MOODS[number];

function FullPlayer() {
  const { audio, playTrack, pauseTrack, resumeTrack, nextTrack, prevTrack, setVolume, seekTo, setSleepTimer, clearSleepTimer } = useApp();
  const { currentTrack, isPlaying, currentTime, duration, volume, sleepTimer, sleepTimerActive } = audio;
  const [showSleepTimer, setShowSleepTimer] = useState(false);
  const [shuffleOn, setShuffleOn] = useState(() => {
    try { return localStorage.getItem('selah_shuffle') === 'true'; } catch { return false; }
  });
  const [repeatOn, setRepeatOn] = useState(() => {
    try { return localStorage.getItem('selah_repeat') === 'true'; } catch { return false; }
  });

  const toggleShuffle = () => {
    const next = !shuffleOn;
    setShuffleOn(next);
    try { localStorage.setItem('selah_shuffle', String(next)); } catch {}
    toast(next ? 'Shuffle on — tracks will play in random order' : 'Shuffle off — playing in order');
  };

  const toggleRepeat = () => {
    const next = !repeatOn;
    setRepeatOn(next);
    try { localStorage.setItem('selah_repeat', String(next)); } catch {}
    toast(next ? 'Repeat on — current track will loop' : 'Repeat off');
  };

  if (!currentTrack) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = x / rect.width;
    seekTo(Math.floor(ratio * duration));
  };

  const handleSleepTimer = (minutes: number) => {
    setSleepTimer(minutes);
    setShowSleepTimer(false);
    toast.success(`Sleep timer set for ${minutes} minutes 🌙`, {
      description: 'Music will fade out gently.',
    });
  };

  return (
    <div className="px-5 py-6">
      {/* Album art with breathing glow */}
      <div className="flex justify-center mb-8">
        <div className="relative">
          {/* Outer glow rings */}
          {isPlaying && (
            <>
              <motion.div
                className="absolute inset-0 rounded-3xl"
                animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                style={{ background: 'rgba(124,169,130,0.3)', filter: 'blur(12px)' }}
              />
              <motion.div
                className="absolute inset-0 rounded-3xl"
                animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.05, 0.15] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                style={{ background: 'rgba(136,189,191,0.3)', filter: 'blur(20px)' }}
              />
            </>
          )}
          <img
            src={currentTrack.coverUrl}
            alt={currentTrack.title}
            className="w-56 h-56 rounded-3xl object-cover relative z-10"
            style={{
              boxShadow: isPlaying
                ? '0 0 40px rgba(124,169,130,0.3), 0 20px 60px rgba(0,0,0,0.5)'
                : '0 20px 60px rgba(0,0,0,0.5)',
            }}
          />
          {/* Vinyl spin effect when playing */}
          {isPlaying && (
            <motion.div
              className="absolute inset-0 rounded-3xl z-20 pointer-events-none"
              animate={{ opacity: [0, 0.05, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1), transparent 70%)' }}
            />
          )}
        </div>
      </div>

      {/* Track info */}
      <div className="text-center mb-6">
        <h2 className="text-[#E0E0E0] text-xl font-bold mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
          {currentTrack.title}
        </h2>
        <p className="text-[#A0A0A0] text-sm" style={{ fontFamily: 'Lato, sans-serif' }}>
          {currentTrack.artist}
        </p>
        <span
          className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold"
          style={{ background: 'rgba(124,169,130,0.12)', color: '#7CA982', fontFamily: 'Lato, sans-serif' }}
        >
          {currentTrack.mood}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div
          className="h-1.5 rounded-full bg-white/10 cursor-pointer relative"
          onClick={handleSeek}
        >
          <motion.div
            className="h-full rounded-full"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #7CA982, #88BDBF)',
              boxShadow: '0 0 8px #7CA982',
            }}
            transition={{ duration: 0.5 }}
          />
          {/* Scrubber dot */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-lg"
            style={{ left: `calc(${progress}% - 7px)` }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[#A0A0A0] text-xs" style={{ fontFamily: 'Lato, sans-serif' }}>
            {formatDuration(currentTime)}
          </span>
          <span className="text-[#A0A0A0] text-xs" style={{ fontFamily: 'Lato, sans-serif' }}>
            {formatDuration(duration)}
          </span>
        </div>
      </div>

      {/* Main controls */}
      <div className="flex items-center justify-center gap-6 mb-6">
        <button
          onClick={toggleShuffle}
          className="w-10 h-10 flex items-center justify-center rounded-full transition-all active:scale-90"
          style={{ color: shuffleOn ? '#7CA982' : '#A0A0A0', background: shuffleOn ? 'rgba(124,169,130,0.15)' : 'transparent' }}
        >
          <Shuffle size={20} />
        </button>
        <button
          onClick={prevTrack}
          className="w-12 h-12 flex items-center justify-center rounded-full transition-all active:scale-90"
          style={{ color: '#E0E0E0' }}
        >
          <SkipBack size={26} />
        </button>
        <motion.button
          onClick={isPlaying ? pauseTrack : resumeTrack}
          className="w-16 h-16 rounded-full flex items-center justify-center transition-all active:scale-90"
          style={{
            background: '#7CA982',
            boxShadow: '0 0 24px rgba(124,169,130,0.5)',
          }}
          whileTap={{ scale: 0.93 }}
        >
          {isPlaying ? (
            <Pause size={28} className="text-[#0A192F]" />
          ) : (
            <Play size={28} className="text-[#0A192F] ml-1" />
          )}
        </motion.button>
        <button
          onClick={nextTrack}
          className="w-12 h-12 flex items-center justify-center rounded-full transition-all active:scale-90"
          style={{ color: '#E0E0E0' }}
        >
          <SkipForward size={26} />
        </button>
        <button
          onClick={toggleRepeat}
          className="w-10 h-10 flex items-center justify-center rounded-full transition-all active:scale-90"
          style={{ color: repeatOn ? '#7CA982' : '#A0A0A0', background: repeatOn ? 'rgba(124,169,130,0.15)' : 'transparent' }}
        >
          <Repeat size={20} />
        </button>
      </div>

      {/* Volume + Sleep timer */}
      <div className="flex items-center gap-4 mb-6">
        <Volume2 size={16} className="text-[#A0A0A0] flex-shrink-0" />
        <div className="flex-1 relative h-1.5 rounded-full bg-white/10">
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={e => setVolume(parseFloat(e.target.value))}
            className="absolute inset-0 w-full opacity-0 cursor-pointer h-full"
          />
          <div
            className="h-full rounded-full"
            style={{ width: `${volume * 100}%`, background: 'rgba(136,189,191,0.7)' }}
          />
        </div>
        <div className="relative">
          <button
            onClick={() => setShowSleepTimer(!showSleepTimer)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all active:scale-95"
            style={{
              background: sleepTimerActive ? 'rgba(124,169,130,0.2)' : 'rgba(255,255,255,0.06)',
              border: `1px solid ${sleepTimerActive ? 'rgba(124,169,130,0.4)' : 'rgba(255,255,255,0.1)'}`,
            }}
          >
            <Moon size={14} className={sleepTimerActive ? 'text-[#7CA982]' : 'text-[#A0A0A0]'} />
            <span
              className="text-xs font-semibold"
              style={{ color: sleepTimerActive ? '#7CA982' : '#A0A0A0', fontFamily: 'Lato, sans-serif' }}
            >
              {sleepTimerActive ? `${sleepTimer}m` : 'Timer'}
            </span>
          </button>

          <AnimatePresence>
            {showSleepTimer && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 8 }}
                className="absolute bottom-full right-0 mb-2 rounded-xl overflow-hidden z-50"
                style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.1)', minWidth: '140px' }}
              >
                {sleepTimerActive && (
                  <button
                    onClick={() => { clearSleepTimer(); setShowSleepTimer(false); toast('Sleep timer cancelled.'); }}
                    className="w-full px-4 py-2.5 text-left text-sm text-[#D98A94] border-b border-white/5"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    Cancel timer
                  </button>
                )}
                {SLEEP_TIMER_OPTIONS.map(mins => (
                  <button
                    key={mins}
                    onClick={() => handleSleepTimer(mins)}
                    className="w-full px-4 py-2.5 text-left text-sm text-[#E0E0E0] hover:bg-white/5 transition-colors"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    {mins} minutes
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default function ListenScreen() {
  const { audio, playTrack } = useApp();
  const [activeMood, setActiveMood] = useState<Mood>('All');

  const filteredTracks = activeMood === 'All'
    ? worshipTracks
    : worshipTracks.filter(t => t.mood === activeMood);

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="relative overflow-hidden" style={{ height: '200px' }}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${WORSHIP_BG})` }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(10,25,47,0.3) 0%, rgba(10,25,47,0.95) 100%)' }}
        />
        <div className="relative z-10 px-5 pt-12">
          <h1 className="text-[#E0E0E0] text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
            Wind-Down
          </h1>
          <p className="text-[#A0A0A0] text-sm mt-1" style={{ fontFamily: 'Lato, sans-serif' }}>
            Worship music to restore your soul
          </p>
        </div>
      </div>

      {/* Full player (when track is active) */}
      <AnimatePresence>
        {audio.currentTrack && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <FullPlayer />
            <div className="px-5 mb-2">
              <div className="h-px bg-white/8" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-5 mt-4 space-y-5 pb-6">
        {/* Mood filter */}
        <div>
          <p className="text-[#A0A0A0] text-xs font-semibold uppercase tracking-wider mb-3" style={{ fontFamily: 'Lato, sans-serif' }}>
            Mood
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {MOODS.map(mood => (
              <button
                key={mood}
                onClick={() => setActiveMood(mood)}
                className="flex-shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 active:scale-95"
                style={{
                  background: activeMood === mood ? 'rgba(124,169,130,0.2)' : 'rgba(13,31,60,0.8)',
                  color: activeMood === mood ? '#7CA982' : '#A0A0A0',
                  border: `1px solid ${activeMood === mood ? 'rgba(124,169,130,0.4)' : 'rgba(255,255,255,0.08)'}`,
                  fontFamily: 'Lato, sans-serif',
                }}
              >
                {mood}
              </button>
            ))}
          </div>
        </div>

        {/* Track list */}
        <div>
          <p className="text-[#A0A0A0] text-xs font-semibold uppercase tracking-wider mb-3" style={{ fontFamily: 'Lato, sans-serif' }}>
            {filteredTracks.length} Tracks
          </p>
          <div className="space-y-2">
            {filteredTracks.map((track, i) => {
              const isCurrentTrack = audio.currentTrack?.id === track.id;
              const isPlaying = isCurrentTrack && audio.isPlaying;

              return (
                <motion.button
                  key={track.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => playTrack(track)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 active:scale-[0.98]"
                  style={{
                    background: isCurrentTrack ? 'rgba(124,169,130,0.12)' : 'rgba(13,31,60,0.8)',
                    border: `1px solid ${isCurrentTrack ? 'rgba(124,169,130,0.3)' : 'rgba(255,255,255,0.06)'}`,
                  }}
                >
                  {/* Cover */}
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover" />
                    {isCurrentTrack && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        {isPlaying ? (
                          <div className="flex gap-0.5 items-end h-4">
                            {[1,2,3].map(j => (
                              <motion.div
                                key={j}
                                className="w-0.5 rounded-full bg-[#7CA982]"
                                animate={{ height: ['3px', `${6+j*3}px`, '3px'] }}
                                transition={{ duration: 0.6, repeat: Infinity, delay: j * 0.1 }}
                              />
                            ))}
                          </div>
                        ) : (
                          <Music2 size={14} className="text-[#7CA982]" />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 text-left min-w-0">
                    <p
                      className="text-sm font-semibold truncate"
                      style={{ color: isCurrentTrack ? '#7CA982' : '#E0E0E0', fontFamily: 'Lato, sans-serif' }}
                    >
                      {track.title}
                    </p>
                    <p className="text-[#A0A0A0] text-xs truncate" style={{ fontFamily: 'Lato, sans-serif' }}>
                      {track.artist}
                    </p>
                  </div>

                  {/* Duration + mood */}
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span className="text-[#A0A0A0] text-xs" style={{ fontFamily: 'Lato, sans-serif' }}>
                      {formatDuration(track.duration)}
                    </span>
                    <span
                      className="text-[9px] px-1.5 py-0.5 rounded-full"
                      style={{
                        background: track.mood === 'Morning Strength' ? 'rgba(136,189,191,0.15)' : 'rgba(124,169,130,0.12)',
                        color: track.mood === 'Morning Strength' ? '#88BDBF' : '#7CA982',
                        fontFamily: 'Lato, sans-serif',
                      }}
                    >
                      {track.mood === 'Post-Shift Wind Down' ? 'Wind Down' : track.mood === 'Morning Strength' ? 'Strength' : 'Meditation'}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
