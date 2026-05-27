/**
 * local.ts — Client-only data layer. All state lives in localStorage.
 * No /api/* calls anywhere. No premium gating. No community/wall/circles.
 */

import { useState, useEffect, useCallback, useRef } from "react";
import { VERSE_REFS } from "@/data/verseOfDayRefs";
import { STATIONS, type RadioStation } from "@/data/stations";
import { SERMONS, type Sermon } from "@/data/sermons";
import { READING_PLANS, type Plan } from "@/data/plans";

// ─── useLocalState ────────────────────────────────────────────────────────────
/** useState + localStorage + cross-tab storage sync. Safe against quota errors. */
export function useLocalState<T>(key: string, initial: T): [T, (v: T | ((prev: T) => T)) => void] {
  const [state, _setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });

  const setState = useCallback(
    (value: T | ((prev: T) => T)) => {
      _setState((prev) => {
        const next = typeof value === "function" ? (value as (p: T) => T)(prev) : value;
        try {
          localStorage.setItem(key, JSON.stringify(next));
        } catch {
          // localStorage full or unavailable — state still updates in memory.
        }
        return next;
      });
    },
    [key],
  );

  // Cross-tab sync
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        try {
          _setState(JSON.parse(e.newValue) as T);
        } catch {}
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [key]);

  return [state, setState];
}

// ─── useUser ──────────────────────────────────────────────────────────────────
export type LocalUser = { id: "local"; name: string };

export function useUser() {
  const [name, setName] = useLocalState<string>("selah_user_name", "Friend");
  const user: LocalUser = { id: "local", name };
  const setUserName = (n: string) => setName(n);
  return { user, setUserName };
}

// ─── Generic CRUD ─────────────────────────────────────────────────────────────
type WithId = { id: string };

function useCrudStore<T extends WithId>(storageKey: string, initial: T[] = []) {
  const [items, setItems] = useLocalState<T[]>(storageKey, initial);

  const add = useCallback(
    (item: Omit<T, "id"> & Partial<Pick<T, "id">>) => {
      const newItem = { ...item, id: item.id ?? crypto.randomUUID() } as T;
      setItems((prev) => [newItem, ...prev]);
      return newItem;
    },
    [setItems],
  );

  const remove = useCallback(
    (id: string) => {
      setItems((prev) => prev.filter((i) => i.id !== id));
    },
    [setItems],
  );

  const update = useCallback(
    (id: string, patch: Partial<T>) => {
      setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
    },
    [setItems],
  );

  return { items, add, remove, update, setItems };
}

// ─── Prayers ─────────────────────────────────────────────────────────────────
export type Prayer = {
  id: string;
  title: string;
  body: string;
  category: string;
  is_private: boolean;
  status: "active" | "answered";
  created_at: number;
  answered_at?: number;
};

export function usePrayers() {
  const store = useCrudStore<Prayer>("selah_prayers");

  const addPrayer = (p: Omit<Prayer, "id" | "created_at" | "status">) =>
    store.add({ ...p, status: "active", created_at: Date.now() });

  const markAnswered = (id: string) =>
    store.update(id, { status: "answered", answered_at: Date.now() });

  const activePrayers = store.items.filter((p) => p.status === "active");
  const answeredPrayers = store.items.filter((p) => p.status === "answered");

  return {
    prayers: store.items,
    activePrayers,
    answeredPrayers,
    addPrayer,
    markAnswered,
    remove: store.remove,
    update: store.update,
  };
}

// ─── Gratitude ───────────────────────────────────────────────────────────────
export type GratitudeEntry = {
  id: string;
  body: string;
  mood: string;
  created_at: number;
};

export function useGratitude() {
  const store = useCrudStore<GratitudeEntry>("selah_gratitude");
  const addEntry = (body: string, mood: string) =>
    store.add({ body, mood, created_at: Date.now() });
  return { entries: store.items, addEntry, remove: store.remove, update: store.update };
}

// ─── Surrender ───────────────────────────────────────────────────────────────
export type SurrenderEntry = {
  id: string;
  title: string;
  body: string;
  status: "held" | "released";
  created_at: number;
};

export function useSurrenders() {
  const store = useCrudStore<SurrenderEntry>("selah_surrenders");
  const addSurrender = (title: string, body: string) =>
    store.add({ title, body, status: "held", created_at: Date.now() });
  const release = (id: string) => store.update(id, { status: "released" });
  const burn = (id: string) => store.remove(id);
  return { surrenders: store.items, addSurrender, release, burn, update: store.update };
}

// ─── Highlights (unlimited) ──────────────────────────────────────────────────
export type Highlight = {
  id: string;
  book: string;
  chapter: number;
  verse: number;
  color: string;
  verse_text: string;
  translation: string;
  created_at: number;
};

export function useHighlights() {
  const store = useCrudStore<Highlight>("selah_highlights");

  const addHighlight = (h: Omit<Highlight, "id" | "created_at">) => {
    // Remove existing highlight for the same verse first so re-highlighting replaces it.
    const existing = store.items.find(
      (i) => i.book === h.book && i.chapter === h.chapter && i.verse === h.verse,
    );
    if (existing) store.remove(existing.id);
    return store.add({ ...h, created_at: Date.now() });
  };

  return { highlights: store.items, addHighlight, remove: store.remove };
}

// ─── Bible Bookmarks ─────────────────────────────────────────────────────────
export type Bookmark = { id: string; ref: string; translation: string; created_at: number };

export function useBookmarks() {
  const store = useCrudStore<Bookmark>("selah_bookmarks");
  const add = (ref: string, translation: string) => {
    const existing = store.items.find((b) => b.ref === ref && b.translation === translation);
    if (existing) return existing;
    return store.add({ ref, translation, created_at: Date.now() });
  };
  const has = (ref: string, translation: string) =>
    store.items.some((b) => b.ref === ref && b.translation === translation);
  return { bookmarks: store.items, add, remove: store.remove, has };
}

// ─── Habits ──────────────────────────────────────────────────────────────────
export const HABIT_KINDS = ["prayer", "scripture", "worship", "gratitude", "stillness"] as const;
export type HabitKind = (typeof HABIT_KINDS)[number];

type HabitLog = Record<string, Record<HabitKind, boolean>>;

export function useHabits() {
  const [log, setLog] = useLocalState<HabitLog>("selah_habits", {});

  const todayStr = new Date().toISOString().slice(0, 10);
  const todayLog = log[todayStr] ?? ({} as Record<HabitKind, boolean>);

  const toggle = (kind: HabitKind) => {
    setLog((prev) => {
      const dayLog = prev[todayStr] ?? {};
      return { ...prev, [todayStr]: { ...dayLog, [kind]: !dayLog[kind] } };
    });
  };

  const isDone = (kind: HabitKind) => !!todayLog[kind];
  const completedCount = HABIT_KINDS.filter((k) => isDone(k)).length;

  return { log, todayLog, toggle, isDone, completedCount };
}

// ─── Streak ──────────────────────────────────────────────────────────────────
export function useStreak() {
  const { log } = useHabits();

  const streak = (() => {
    let count = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const dayLog = log[key];
      if (!dayLog) break;
      const done = HABIT_KINDS.filter((k) => dayLog[k]).length;
      if (done > 0) count++;
      else break;
    }
    return count;
  })();

  return streak;
}

// ─── Verse of Day ────────────────────────────────────────────────────────────
export type VerseData = { reference: string; text: string };

function pickRefForToday(): string {
  const now = new Date();
  const dayOfYear = Math.floor(
    (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000,
  );
  return VERSE_REFS[dayOfYear % VERSE_REFS.length];
}

export function useVerseOfDay() {
  const todayStr = new Date().toISOString().slice(0, 10);
  const cacheKey = `selah_votd_${todayStr}`;

  const [verse, setVerse] = useState<VerseData | null>(() => {
    try {
      const raw = localStorage.getItem(cacheKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(!verse);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (verse) return;
    const ref = pickRefForToday();
    setLoading(true);
    fetch(`https://bible-api.com/${encodeURIComponent(ref)}?translation=web`)
      .then((r) => r.json())
      .then((data) => {
        if (data.text && data.reference) {
          const v: VerseData = { reference: data.reference, text: data.text.trim() };
          setVerse(v);
          try {
            localStorage.setItem(cacheKey, JSON.stringify(v));
          } catch {}
        } else {
          setError("Verse unavailable");
        }
      })
      .catch(() => setError("Could not load verse"))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { verse, loading, error };
}

// ─── Bible Passage ───────────────────────────────────────────────────────────
type BibleVerse = { book_id: string; book_name: string; chapter: number; verse: number; text: string };
export type BiblePassage = {
  reference: string;
  verses: BibleVerse[];
  text: string;
  translation_id: string;
  translation_name: string;
};

const passageMemCache = new Map<string, BiblePassage>();

export function useBiblePassage(ref: string, translation: string) {
  const cacheKey = `selah_bible_${ref}_${translation}`;
  const [passage, setPassage] = useState<BiblePassage | null>(() => {
    const mem = passageMemCache.get(cacheKey);
    if (mem) return mem;
    try {
      const raw = localStorage.getItem(cacheKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(!passage && !!ref);
  const [error, setError] = useState<string | null>(null);
  const prevRef = useRef<string>("");

  useEffect(() => {
    if (!ref) return;
    const key = `${ref}_${translation}`;
    if (prevRef.current === key && passage) return;
    prevRef.current = key;

    const cached = passageMemCache.get(cacheKey);
    if (cached) {
      setPassage(cached);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    fetch(`https://bible-api.com/${encodeURIComponent(ref)}?translation=${translation}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.verses?.length) {
          passageMemCache.set(cacheKey, data);
          try {
            localStorage.setItem(cacheKey, JSON.stringify(data));
          } catch {}
          setPassage(data);
        } else {
          setError("Passage unavailable");
        }
      })
      .catch(() => setError("Could not load passage"))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, translation]);

  return { passage, loading, error };
}

// ─── Plans ───────────────────────────────────────────────────────────────────
type PlanProgress = Record<string, Record<number, boolean>>;

export function usePlans() {
  const [progress, setProgress] = useLocalState<PlanProgress>("selah_plan_progress", {});

  const getProgress = (slug: string) => progress[slug] ?? {};

  const completedDays = (slug: string) => Object.values(getProgress(slug)).filter(Boolean).length;

  const nextDay = (slug: string, totalDays: number) => {
    const prog = getProgress(slug);
    for (let i = 1; i <= totalDays; i++) {
      if (!prog[i]) return i;
    }
    return null;
  };

  const completeDay = (slug: string, day: number) => {
    setProgress((prev) => {
      const planProg = prev[slug] ?? {};
      return { ...prev, [slug]: { ...planProg, [day]: true } };
    });
  };

  const plans = READING_PLANS.map((p) => ({
    ...p,
    completed_days: completedDays(p.slug),
    next_day: nextDay(p.slug, p.days.length),
  }));

  const activePlans = plans.filter(
    (p) => completedDays(p.slug) > 0 && nextDay(p.slug, p.days.length) !== null,
  );

  return { plans, activePlans, completeDay, completedDays, nextDay, getProgress };
}

// ─── Sermons ─────────────────────────────────────────────────────────────────
type SermonProgressData = { position_sec: number; completed: boolean };
type SermonProgressStore = Record<number, SermonProgressData>;

export function useSermons() {
  const [progressStore, setProgressStore] = useLocalState<SermonProgressStore>(
    "selah_sermon_progress",
    {},
  );

  const getProgress = (id: number): SermonProgressData | null => progressStore[id] ?? null;

  const saveProgress = (id: number, position_sec: number, completed: boolean) => {
    setProgressStore((prev) => ({ ...prev, [id]: { position_sec, completed } }));
  };

  // No premium gating — all sermons accessible.
  const sermonsWithProgress = SERMONS.map((s) => ({
    ...s,
    progress: getProgress(s.id),
    locked: false,
  }));

  const activeSermons = sermonsWithProgress.filter(
    (s) => s.progress && s.progress.position_sec > 0 && !s.progress.completed,
  );

  return { sermons: sermonsWithProgress, activeSermons, saveProgress, getProgress };
}

// ─── Radio Stations ──────────────────────────────────────────────────────────
export function useRadioStations() {
  return { stations: STATIONS };
}

// Re-export shared types
export type { RadioStation, Sermon, Plan };
