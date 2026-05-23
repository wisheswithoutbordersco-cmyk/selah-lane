// ============================================================
// SELAH LANE — Mini Audio Player
// Persistent player above bottom nav when audio is active
// ============================================================

import { motion } from 'framer-motion';
import { Play, Pause, SkipForward, Music } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { formatDuration } from '@/lib/mockData';

interface MiniPlayerProps {
  onExpand: () => void;
}

export default function MiniPlayer({ onExpand }: MiniPlayerProps) {
  const { audio, pauseTrack, resumeTrack, nextTrack } = useApp();
  const { currentTrack, isPlaying, currentTime, duration } = audio;

  if (!currentTrack) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className="glass rounded-2xl overflow-hidden cursor-pointer"
      style={{
        boxShadow: '0 -4px 24px rgba(124, 169, 130, 0.15), 0 4px 24px rgba(0,0,0,0.4)',
        border: '1px solid rgba(124, 169, 130, 0.2)',
      }}
    >
      {/* Progress bar */}
      <div className="h-0.5 w-full bg-white/10">
        <motion.div
          className="h-full rounded-full"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #7CA982, #88BDBF)',
            boxShadow: '0 0 6px #7CA982',
          }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <div className="flex items-center gap-3 px-4 py-3" onClick={onExpand}>
        {/* Album art */}
        <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
          <img
            src={currentTrack.coverUrl}
            alt={currentTrack.title}
            className="w-full h-full object-cover"
          />
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Music size={14} className="text-[#7CA982]" />
              </motion.div>
            </div>
          )}
        </div>

        {/* Track info */}
        <div className="flex-1 min-w-0">
          <p className="text-[#E0E0E0] text-sm font-semibold truncate" style={{ fontFamily: 'Lato, sans-serif' }}>
            {currentTrack.title}
          </p>
          <p className="text-[#A0A0A0] text-xs truncate" style={{ fontFamily: 'Lato, sans-serif' }}>
            {currentTrack.artist}
          </p>
        </div>

        {/* Time */}
        <span className="text-[#A0A0A0] text-xs flex-shrink-0" style={{ fontFamily: 'Lato, sans-serif' }}>
          {formatDuration(currentTime)}
        </span>

        {/* Controls */}
        <div className="flex items-center gap-1 flex-shrink-0" onClick={e => e.stopPropagation()}>
          <button
            onClick={isPlaying ? pauseTrack : resumeTrack}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-150 active:scale-95"
            style={{ background: 'rgba(124, 169, 130, 0.2)' }}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause size={16} className="text-[#7CA982]" />
            ) : (
              <Play size={16} className="text-[#7CA982] ml-0.5" />
            )}
          </button>
          <button
            onClick={nextTrack}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150 active:scale-95"
            aria-label="Next track"
          >
            <SkipForward size={16} className="text-[#A0A0A0]" />
          </button>
        </div>
      </div>
    </div>
  );
}
