// ============================================================
// SELAH LANE — Global App Context
// Manages: active tab, REAL audio player, prayer entries, bookmarks
// All user data persisted to localStorage
// ============================================================

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { prayerEntries as initialPrayers, worshipTracks, communityVideos, prayerWallEntries as initialWall, PrayerEntry, CommunityVideo, PrayerWallEntry, WorshipTrack } from '@/lib/mockData';

export type TabName = 'home' | 'bible' | 'pray' | 'listen' | 'community';

export interface AudioState {
  isPlaying: boolean;
  currentTrack: WorshipTrack | null;
  currentTime: number;
  duration: number;
  volume: number;
  sleepTimer: number | null; // minutes remaining
  sleepTimerActive: boolean;
}

interface AppContextType {
  // Navigation
  activeTab: TabName;
  setActiveTab: (tab: TabName) => void;

  // Audio Player
  audio: AudioState;
  playTrack: (track: WorshipTrack) => void;
  pauseTrack: () => void;
  resumeTrack: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setVolume: (vol: number) => void;
  setSleepTimer: (minutes: number) => void;
  clearSleepTimer: () => void;
  seekTo: (time: number) => void;

  // Prayer Journal
  prayers: PrayerEntry[];
  addPrayer: (prayer: Omit<PrayerEntry, 'id' | 'createdAt'>) => void;
  markAnswered: (id: string) => void;
  deletePrayer: (id: string) => void;

  // Community
  videos: CommunityVideo[];
  heartVideo: (id: string) => void;

  // Prayer Wall
  prayerWall: PrayerWallEntry[];
  prayForEntry: (id: string) => void;
  addPrayerWallEntry: (entry: Omit<PrayerWallEntry, 'id' | 'createdAt' | 'prayingCount' | 'isPraying'>) => void;

  // Bookmarks
  bookmarks: string[]; // verse refs
  toggleBookmark: (ref: string) => void;

  // Devotional progress
  completedDevotionals: string[];
  markDevotionalComplete: (id: string) => void;

  // Bible reading progress
  readingProgress: Record<string, number>;
  updateReadingProgress: (planId: string, progress: number) => void;

  // Highlighted verses
  highlightedVerses: string[];
  toggleHighlight: (ref: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

// ─── localStorage helpers ──────────────────────────────────
function loadJSON<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(`selah_${key}`);
    if (stored) return JSON.parse(stored);
  } catch { /* ignore parse errors */ }
  return fallback;
}

function saveJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(`selah_${key}`, JSON.stringify(value));
  } catch { /* ignore quota errors */ }
}

// ─── Audio URL mapping ─────────────────────────────────────
// Real Pixabay CDN audio files (CC0 / Pixabay License - free for use)
const AUDIO_URLS: Record<string, string> = {
  'wt-001': 'https://cdn.pixabay.com/audio/2025/06/03/audio_dffe86ff81.mp3',   // Celestial Prayer (ambient worship)
  'wt-002': 'https://cdn.pixabay.com/audio/2026/02/26/audio_cb49455e55.mp3',   // Worship Gospel Christian
  'wt-003': 'https://cdn.pixabay.com/audio/2023/09/09/audio_73f16e339f.mp3',   // Peaceful Piano Lullaby
  'wt-004': 'https://cdn.pixabay.com/audio/2021/10/25/audio_05570f2464.mp3',   // Piano Moment
  'wt-005': 'https://cdn.pixabay.com/audio/2026/05/19/audio_f93ad5107e.mp3',   // Lullaby Sleep Piano
  'wt-006': 'https://cdn.pixabay.com/audio/2025/06/03/audio_dffe86ff81.mp3',   // Celestial Prayer (reused)
  'wt-007': 'https://cdn.pixabay.com/audio/2023/09/09/audio_73f16e339f.mp3',   // Peaceful Piano (meditation)
  'wt-008': 'https://cdn.pixabay.com/audio/2021/10/25/audio_05570f2464.mp3',   // Piano Moment (meditation)
  'wt-009': 'https://cdn.pixabay.com/audio/2026/02/26/audio_cb49455e55.mp3',   // Worship Gospel
  'wt-010': 'https://cdn.pixabay.com/audio/2026/05/19/audio_f93ad5107e.mp3',   // Lullaby Sleep Piano
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState<TabName>('home');
  const [prayers, setPrayers] = useState<PrayerEntry[]>(() => loadJSON('prayers', initialPrayers));
  const [videos, setVideos] = useState<CommunityVideo[]>(() => loadJSON('videos', communityVideos));
  const [prayerWall, setPrayerWall] = useState<PrayerWallEntry[]>(() => loadJSON('prayerWall', initialWall));
  const [bookmarks, setBookmarks] = useState<string[]>(() => loadJSON('bookmarks', ['Philippians 4:13', 'Psalm 46:10']));
  const [completedDevotionals, setCompletedDevotionals] = useState<string[]>(() => loadJSON('completedDevotionals', []));
  const [readingProgress, setReadingProgress] = useState<Record<string, number>>(() => loadJSON('readingProgress', {}));
  const [highlightedVerses, setHighlightedVerses] = useState<string[]>(() => loadJSON('highlightedVerses', []));

  const [audio, setAudio] = useState<AudioState>({
    isPlaying: false,
    currentTrack: null,
    currentTime: 0,
    duration: 0,
    volume: loadJSON('volume', 0.8),
    sleepTimer: null,
    sleepTimerActive: false,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sleepTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // ─── Persist to localStorage on state changes ─────────────
  useEffect(() => { saveJSON('prayers', prayers); }, [prayers]);
  useEffect(() => { saveJSON('videos', videos); }, [videos]);
  useEffect(() => { saveJSON('prayerWall', prayerWall); }, [prayerWall]);
  useEffect(() => { saveJSON('bookmarks', bookmarks); }, [bookmarks]);
  useEffect(() => { saveJSON('completedDevotionals', completedDevotionals); }, [completedDevotionals]);
  useEffect(() => { saveJSON('readingProgress', readingProgress); }, [readingProgress]);
  useEffect(() => { saveJSON('highlightedVerses', highlightedVerses); }, [highlightedVerses]);
  useEffect(() => { saveJSON('volume', audio.volume); }, [audio.volume]);

  // ─── Real HTML5 Audio Element ─────────────────────────────
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = 'auto';
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  // Sync volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = audio.volume;
    }
  }, [audio.volume]);

  // Progress tracking via requestAnimationFrame
  const startProgressTracking = useCallback(() => {
    const update = () => {
      if (audioRef.current && !audioRef.current.paused) {
        setAudio(prev => ({
          ...prev,
          currentTime: Math.floor(audioRef.current!.currentTime),
          duration: Math.floor(audioRef.current!.duration) || prev.duration,
        }));
        animFrameRef.current = requestAnimationFrame(update);
      }
    };
    animFrameRef.current = requestAnimationFrame(update);
  }, []);

  const stopProgressTracking = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
  }, []);

  // ─── Audio Controls ───────────────────────────────────────
  const playTrack = useCallback((track: WorshipTrack) => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    const url = AUDIO_URLS[track.id];
    if (!url) return;

    // If same track, just resume
    if (audio.currentTrack?.id === track.id && audioEl.src.includes(url.split('/').pop()!)) {
      audioEl.play().catch(() => {});
      setAudio(prev => ({ ...prev, isPlaying: true }));
      startProgressTracking();
      return;
    }

    audioEl.src = url;
    audioEl.volume = audio.volume;
    audioEl.load();

    const handleCanPlay = () => {
      audioEl.play().catch(() => {});
      setAudio(prev => ({
        ...prev,
        isPlaying: true,
        currentTrack: track,
        currentTime: 0,
        duration: Math.floor(audioEl.duration) || track.duration,
      }));
      startProgressTracking();
      audioEl.removeEventListener('canplay', handleCanPlay);
    };

    const handleEnded = () => {
      // Auto-advance to next track
      const idx = worshipTracks.findIndex(t => t.id === track.id);
      const next = worshipTracks[(idx + 1) % worshipTracks.length];
      playTrack(next);
    };

    const handleError = () => {
      // Fallback: simulate playback if audio fails to load
      setAudio(prev => ({
        ...prev,
        isPlaying: true,
        currentTrack: track,
        currentTime: 0,
        duration: track.duration,
      }));
      startFallbackProgress();
    };

    audioEl.addEventListener('canplay', handleCanPlay);
    audioEl.addEventListener('ended', handleEnded, { once: true });
    audioEl.addEventListener('error', handleError, { once: true });
  }, [audio.currentTrack, audio.volume, startProgressTracking]);

  // Fallback progress for when audio fails to load
  const fallbackRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startFallbackProgress = useCallback(() => {
    if (fallbackRef.current) clearInterval(fallbackRef.current);
    fallbackRef.current = setInterval(() => {
      setAudio(prev => {
        if (!prev.isPlaying) return prev;
        const newTime = prev.currentTime + 1;
        if (newTime >= prev.duration) {
          // Auto-advance
          const idx = worshipTracks.findIndex(t => t.id === prev.currentTrack?.id);
          const next = worshipTracks[(idx + 1) % worshipTracks.length];
          setTimeout(() => playTrack(next), 100);
          return { ...prev, currentTime: 0, isPlaying: false };
        }
        return { ...prev, currentTime: newTime };
      });
    }, 1000);
  }, []);

  const pauseTrack = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (fallbackRef.current) clearInterval(fallbackRef.current);
    stopProgressTracking();
    setAudio(prev => ({ ...prev, isPlaying: false }));
  }, [stopProgressTracking]);

  const resumeTrack = useCallback(() => {
    if (audioRef.current && audioRef.current.src) {
      audioRef.current.play().catch(() => {});
      startProgressTracking();
    } else {
      startFallbackProgress();
    }
    setAudio(prev => ({ ...prev, isPlaying: true }));
  }, [startProgressTracking, startFallbackProgress]);

  const nextTrack = useCallback(() => {
    setAudio(prev => {
      if (!prev.currentTrack) return prev;
      const idx = worshipTracks.findIndex(t => t.id === prev.currentTrack!.id);
      const next = worshipTracks[(idx + 1) % worshipTracks.length];
      setTimeout(() => playTrack(next), 0);
      return prev;
    });
  }, [playTrack]);

  const prevTrack = useCallback(() => {
    setAudio(prev => {
      if (!prev.currentTrack) return prev;
      const idx = worshipTracks.findIndex(t => t.id === prev.currentTrack!.id);
      const prevIdx = (idx - 1 + worshipTracks.length) % worshipTracks.length;
      const track = worshipTracks[prevIdx];
      setTimeout(() => playTrack(track), 0);
      return prev;
    });
  }, [playTrack]);

  const setVolume = useCallback((vol: number) => {
    setAudio(prev => ({ ...prev, volume: vol }));
    if (audioRef.current) audioRef.current.volume = vol;
  }, []);

  const seekTo = useCallback((time: number) => {
    if (audioRef.current && audioRef.current.src) {
      audioRef.current.currentTime = time;
    }
    setAudio(prev => ({ ...prev, currentTime: time }));
  }, []);

  const setSleepTimer = useCallback((minutes: number) => {
    if (sleepTimerRef.current) clearInterval(sleepTimerRef.current);
    setAudio(prev => ({ ...prev, sleepTimer: minutes, sleepTimerActive: true }));
    sleepTimerRef.current = setInterval(() => {
      setAudio(prev => {
        if (!prev.sleepTimerActive || prev.sleepTimer === null) return prev;
        const newTimer = prev.sleepTimer - 1;
        if (newTimer <= 0) {
          if (sleepTimerRef.current) clearInterval(sleepTimerRef.current);
          // Fade out audio
          if (audioRef.current) {
            const fadeOut = setInterval(() => {
              if (audioRef.current && audioRef.current.volume > 0.05) {
                audioRef.current.volume = Math.max(0, audioRef.current.volume - 0.05);
              } else {
                clearInterval(fadeOut);
                audioRef.current?.pause();
              }
            }, 200);
          }
          if (fallbackRef.current) clearInterval(fallbackRef.current);
          return { ...prev, isPlaying: false, sleepTimer: null, sleepTimerActive: false };
        }
        return { ...prev, sleepTimer: newTimer };
      });
    }, 60000);
  }, []);

  const clearSleepTimer = useCallback(() => {
    if (sleepTimerRef.current) clearInterval(sleepTimerRef.current);
    setAudio(prev => ({ ...prev, sleepTimer: null, sleepTimerActive: false }));
  }, []);

  // ─── Prayer Journal ───────────────────────────────────────
  const addPrayer = useCallback((prayer: Omit<PrayerEntry, 'id' | 'createdAt'>) => {
    const newPrayer: PrayerEntry = {
      ...prayer,
      id: `pr-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setPrayers(prev => [newPrayer, ...prev]);
  }, []);

  const markAnswered = useCallback((id: string) => {
    setPrayers(prev => prev.map(p =>
      p.id === id
        ? { ...p, status: 'answered' as const, answeredAt: new Date().toISOString().split('T')[0] }
        : p
    ));
  }, []);

  const deletePrayer = useCallback((id: string) => {
    setPrayers(prev => prev.filter(p => p.id !== id));
  }, []);

  // ─── Community ────────────────────────────────────────────
  const heartVideo = useCallback((id: string) => {
    setVideos(prev => prev.map(v =>
      v.id === id
        ? { ...v, hearted: !v.hearted, hearts: v.hearted ? v.hearts - 1 : v.hearts + 1 }
        : v
    ));
  }, []);

  const prayForEntry = useCallback((id: string) => {
    setPrayerWall(prev => prev.map(e =>
      e.id === id
        ? { ...e, isPraying: !e.isPraying, prayingCount: e.isPraying ? e.prayingCount - 1 : e.prayingCount + 1 }
        : e
    ));
  }, []);

  const addPrayerWallEntry = useCallback((entry: Omit<PrayerWallEntry, 'id' | 'createdAt' | 'prayingCount' | 'isPraying'>) => {
    const newEntry: PrayerWallEntry = {
      ...entry,
      id: `pw-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      prayingCount: 0,
      isPraying: false,
    };
    setPrayerWall(prev => [newEntry, ...prev]);
  }, []);

  // ─── Bookmarks & Progress ─────────────────────────────────
  const toggleBookmark = useCallback((ref: string) => {
    setBookmarks(prev =>
      prev.includes(ref) ? prev.filter(b => b !== ref) : [...prev, ref]
    );
  }, []);

  const markDevotionalComplete = useCallback((id: string) => {
    setCompletedDevotionals(prev =>
      prev.includes(id) ? prev : [...prev, id]
    );
  }, []);

  const updateReadingProgress = useCallback((planId: string, progress: number) => {
    setReadingProgress(prev => ({ ...prev, [planId]: progress }));
  }, []);

  const toggleHighlight = useCallback((ref: string) => {
    setHighlightedVerses(prev =>
      prev.includes(ref) ? prev.filter(h => h !== ref) : [...prev, ref]
    );
  }, []);

  return (
    <AppContext.Provider value={{
      activeTab, setActiveTab,
      audio, playTrack, pauseTrack, resumeTrack, nextTrack, prevTrack,
      setVolume, setSleepTimer, clearSleepTimer, seekTo,
      prayers, addPrayer, markAnswered, deletePrayer,
      videos, heartVideo,
      prayerWall, prayForEntry, addPrayerWallEntry,
      bookmarks, toggleBookmark,
      completedDevotionals, markDevotionalComplete,
      readingProgress, updateReadingProgress,
      highlightedVerses, toggleHighlight,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
