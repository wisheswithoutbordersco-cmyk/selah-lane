import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Highlighter, BookOpen, ArrowLeft, Trash2, Copy, Check, Bookmark } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import { BIBLE_BOOKS, type BibleBook } from "@/data/bibleBooks";
import { useBiblePassage, useHighlights, useBookmarks } from "@/lib/local";

type Translation = "web" | "kjv" | "asv";

type Verse = {
  book_id: string;
  book_name: string;
  chapter: number;
  verse: number;
  text: string;
};

// Monastic gray highlight colors — no pink, no coral, no magenta
const COLORS = [
  { v: "underline1", label: "Underline 1", hsl: "hsl(0 0% 70%)" },
  { v: "underline2", label: "Underline 2", hsl: "hsl(0 0% 50%)" },
  { v: "underline3", label: "Underline 3", hsl: "hsl(0 0% 30%)" },
] as const;

type ColorKey = typeof COLORS[number]["v"];

export default function BibleReader() {
  const [book, setBook] = useState<BibleBook>(() => BIBLE_BOOKS.find((b) => b.slug === "john") ?? BIBLE_BOOKS[0]);
  const [chapter, setChapter] = useState(3);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [openVerseKey, setOpenVerseKey] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [translation, setTranslation] = useState<Translation>("web");

  const { highlights, addHighlight, remove: removeHighlight } = useHighlights();
  const { bookmarks, add: addBookmark, remove: removeBookmark, has: hasBookmark } = useBookmarks();

  const reference = `${book.slug}+${chapter}`;
  const { passage, loading: isLoading } = useBiblePassage(reference, translation);

  const highlightForVerse = (v: Verse) =>
    highlights.find(
      (h) =>
        h.book.toLowerCase() === (v.book_name || book.name).toLowerCase() &&
        h.chapter === v.chapter &&
        h.verse === v.verse,
    );

  const handleAddHighlight = (v: Verse, color: ColorKey) => {
    addHighlight({
      book: v.book_name || book.name,
      chapter: v.chapter,
      verse: v.verse,
      color,
      verse_text: v.text.trim(),
      translation,
    });
    setOpenVerseKey(null);
  };

  const copyVerse = async (v: Verse) => {
    const text = `"${v.text.trim()}" — ${v.book_name || book.name} ${v.chapter}:${v.verse}`;
    try {
      await navigator.clipboard.writeText(text);
      const key = `${v.chapter}-${v.verse}`;
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((k) => (k === key ? null : k)), 1400);
    } catch {
      toast.error("Could not copy");
    }
  };

  const goPrev = () => {
    if (chapter > 1) { setChapter(chapter - 1); return; }
    const idx = BIBLE_BOOKS.findIndex((b) => b.slug === book.slug);
    if (idx > 0) { const prev = BIBLE_BOOKS[idx - 1]; setBook(prev); setChapter(prev.chapters); }
  };

  const goNext = () => {
    if (chapter < book.chapters) { setChapter(chapter + 1); return; }
    const idx = BIBLE_BOOKS.findIndex((b) => b.slug === book.slug);
    if (idx < BIBLE_BOOKS.length - 1) { const next = BIBLE_BOOKS[idx + 1]; setBook(next); setChapter(1); }
  };

  const verses: Verse[] = passage?.verses ?? [];
  const translationName = passage?.translation_name ?? translation.toUpperCase();

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.18em] text-secondary mb-1">The Word</p>
        <h1 className="font-display text-2xl md:text-[28px]">Bible.</h1>
      </div>

      {/* Controls bar */}
      <div className="glass-card p-3 mb-5 flex items-center gap-2 flex-wrap">
        <button
          onClick={() => setPickerOpen(true)}
          className="flex items-center gap-2 px-3 py-2 rounded-md bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] text-sm flex-1 min-w-[160px]"
          data-testid="button-book-picker"
        >
          <BookOpen className="h-4 w-4 text-primary" />
          <span className="font-display">{book.name} {chapter}</span>
        </button>

        <div className="flex items-center gap-1 rounded-md border border-white/[0.06] bg-white/[0.03] p-0.5" data-testid="tx-toggle">
          {(["web", "kjv", "asv"] as Translation[]).map((t) => (
            <button
              key={t}
              onClick={() => setTranslation(t)}
              className={`px-2.5 py-1.5 rounded text-[11px] uppercase tracking-wider transition-colors ${
                translation === t ? "bg-white/[0.1] text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
              data-testid={`tx-${t}`}
            >
              {t}
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            const ref = `${book.name} ${chapter}`;
            if (hasBookmark(ref, translation)) {
              const existing = bookmarks.find((b) => b.ref === ref && b.translation === translation);
              if (existing) {
                removeBookmark(existing.id);
                toast.success("Bookmark removed");
              }
            } else {
              addBookmark(ref, translation);
              toast.success("Bookmark added");
            }
          }}
          className="px-3 py-2 rounded-md bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] text-xs flex items-center gap-1.5"
          data-testid="button-bookmark"
          aria-label={hasBookmark(`${book.name} ${chapter}`, translation) ? "Remove bookmark" : "Bookmark this chapter"}
        >
          <Bookmark className={`h-3.5 w-3.5 ${hasBookmark(`${book.name} ${chapter}`, translation) ? "fill-foreground text-foreground" : "text-secondary"}`} />
        </button>

        <Link href="/bible/highlights">
          <button
            className="px-3 py-2 rounded-md bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] text-xs flex items-center gap-1.5"
            data-testid="link-highlights"
          >
            <Highlighter className="h-3.5 w-3.5 text-secondary" /> Highlights
          </button>
        </Link>
      </div>

      {bookmarks.length > 0 && (
        <div className="mb-5">
          <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground mb-2">Bookmarks</div>
          <div className="flex flex-wrap gap-2">
            {bookmarks.slice(0, 8).map((b) => (
              <button
                key={b.id}
                onClick={() => {
                  // Parse "Book Name Chapter" — book name may contain spaces.
                  const m = b.ref.match(/^(.+)\s+(\d+)$/);
                  if (!m) return;
                  const target = BIBLE_BOOKS.find((bk) => bk.name === m[1]);
                  if (target) {
                    setBook(target);
                    setChapter(parseInt(m[2], 10));
                    if (b.translation === "web" || b.translation === "kjv" || b.translation === "asv") {
                      setTranslation(b.translation as Translation);
                    }
                  }
                }}
                className="px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] text-[11px] text-foreground/85"
                data-testid={`bookmark-jump-${b.id}`}
              >
                {b.ref} · {b.translation.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Passage */}
      <div className="glass-card p-6 md:p-8 relative" data-testid="passage-container">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => <Skeleton key={i} className="h-5 w-full" />)}
          </div>
        ) : !verses.length ? (
          <p className="text-sm text-muted-foreground text-center py-6">
            Couldn't load this passage. Try another chapter.
          </p>
        ) : (
          <div className="space-y-1.5 leading-relaxed" data-testid="passage-text">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-3">
              {translationName}
            </p>
            <div className="font-serif text-[17px] md:text-[18px] text-foreground/90 space-y-3">
              {verses.map((v) => {
                const key = `${v.chapter}-${v.verse}`;
                const hl = highlightForVerse(v);
                const color = hl ? COLORS.find((c) => c.v === hl.color)?.hsl : null;
                const isOpen = openVerseKey === key;
                const isCopied = copiedKey === key;
                return (
                  <div key={key} className="flex gap-3 group relative" data-testid={`verse-${v.chapter}-${v.verse}`}>
                    {/* Left-margin color dot */}
                    <div className="relative flex-shrink-0 pt-1.5">
                      <button
                        onClick={() => setOpenVerseKey(isOpen ? null : key)}
                        className="h-3.5 w-3.5 rounded-full border transition-all hover:scale-110"
                        style={{
                          backgroundColor: color ? color.replace(")", " / 0.85)") : "transparent",
                          borderColor: color ? color.replace(")", " / 0.9)") : "hsla(0 0% 100% / 0.18)",
                        }}
                        aria-label={hl ? "Change highlight" : "Add highlight"}
                        data-testid={`dot-${key}`}
                      />
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, x: -4, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: -4, scale: 0.95 }}
                            transition={{ duration: 0.12 }}
                            className="absolute left-5 top-0 z-20 flex items-center gap-1.5 p-1.5 rounded-md border border-white/10 bg-black/95 shadow-xl backdrop-blur-md"
                          >
                            {COLORS.map((c) => (
                              <button
                                key={c.v}
                                onClick={() => handleAddHighlight(v, c.v as ColorKey)}
                                className="h-5 w-5 rounded-full border transition-transform hover:scale-110"
                                style={{
                                  backgroundColor: c.hsl.replace(")", " / 0.85)"),
                                  borderColor: hl?.color === c.v ? "hsla(0 0% 100% / 0.9)" : c.hsl.replace(")", " / 0.6)"),
                                }}
                                aria-label={c.label}
                                data-testid={`color-${c.v}-${key}`}
                              />
                            ))}
                            {hl && (
                              <button
                                onClick={() => { removeHighlight(hl.id); setOpenVerseKey(null); }}
                                className="h-5 w-5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] flex items-center justify-center"
                                aria-label="Remove highlight"
                                data-testid={`remove-${key}`}
                              >
                                <Trash2 className="h-2.5 w-2.5 text-muted-foreground" />
                              </button>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Verse body */}
                    <p
                      className="flex-1 rounded-sm px-1 -mx-1 transition-colors"
                      style={{
                        backgroundColor: color ? color.replace(")", " / 0.08)") : undefined,
                        borderLeft: color ? `2px solid ${color.replace(")", " / 0.4)")}` : undefined,
                        paddingLeft: color ? "0.5rem" : undefined,
                      }}
                    >
                      <sup className="text-[10px] text-secondary/80 font-sans mr-1 select-none">{v.verse}</sup>
                      {v.text.trim()}
                    </p>

                    {/* Copy button */}
                    <button
                      onClick={() => copyVerse(v)}
                      className="flex-shrink-0 self-start mt-1 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/[0.04] opacity-60 md:opacity-0 md:group-hover:opacity-100 transition-opacity"
                      aria-label="Copy verse"
                      data-testid={`copy-${key}`}
                    >
                      {isCopied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Chapter nav */}
        <div className="flex items-center justify-between mt-8 pt-5 border-t border-white/[0.06]">
          <button
            onClick={goPrev}
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/[0.04] text-sm text-muted-foreground"
            data-testid="button-prev-chapter"
          >
            <ChevronLeft className="h-4 w-4" /> Prev
          </button>
          <span className="text-xs text-muted-foreground">{book.name} {chapter} of {book.chapters}</span>
          <button
            onClick={goNext}
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/[0.04] text-sm text-muted-foreground"
            data-testid="button-next-chapter"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <p className="text-[11px] text-muted-foreground/70 text-center mt-6">
        Scripture: WEB · KJV · ASV via{" "}
        <a href="https://bible-api.com" target="_blank" rel="noreferrer" className="underline">bible-api.com</a> — public domain translations.
      </p>

      {/* Book picker */}
      <Dialog open={pickerOpen} onOpenChange={setPickerOpen}>
        <DialogContent className="glass-card max-w-md p-0 max-h-[80vh] flex flex-col">
          <DialogHeader className="p-5 pb-3 border-b border-white/[0.06]">
            <DialogTitle className="font-display text-xl">Choose a book</DialogTitle>
          </DialogHeader>
          <ScrollArea className="flex-1 px-4 pb-4">
            <BookList
              onPick={(b, c) => {
                setBook(b);
                setChapter(c);
                setPickerOpen(false);
              }}
            />
          </ScrollArea>
        </DialogContent>
      </Dialog>

    </div>
  );
}

function BookList({ onPick }: { onPick: (b: BibleBook, chapter: number) => void }) {
  const [openBook, setOpenBook] = useState<string | null>(null);
  const ot = BIBLE_BOOKS.filter((b) => b.testament === "OT");
  const nt = BIBLE_BOOKS.filter((b) => b.testament === "NT");

  const renderGroup = (label: string, group: BibleBook[]) => (
    <div className="mb-4">
      <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground px-2 py-2">{label}</p>
      <div className="grid grid-cols-2 gap-1">
        {group.map((b) => (
          <div key={b.slug}>
            <button
              onClick={() => setOpenBook(openBook === b.slug ? null : b.slug)}
              className="w-full text-left px-3 py-2 rounded-md hover:bg-white/[0.04] text-sm flex items-center justify-between"
              data-testid={`book-${b.slug}`}
            >
              <span>{b.name}</span>
              <span className="text-[10px] text-muted-foreground">{b.chapters}</span>
            </button>
            <AnimatePresence>
              {openBook === b.slug && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-6 gap-1 px-2 py-2">
                    {Array.from({ length: b.chapters }, (_, i) => i + 1).map((c) => (
                      <button
                        key={c}
                        onClick={() => onPick(b, c)}
                        className="text-xs py-1.5 rounded bg-white/[0.04] hover:bg-white/[0.1] hover:text-primary transition-colors"
                        data-testid={`chapter-${b.slug}-${c}`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="pt-2">
      {renderGroup("Old Testament", ot)}
      {renderGroup("New Testament", nt)}
    </div>
  );
}

export function BibleHighlights() {
  const [, setLocation] = useLocation();
  const { highlights, remove } = useHighlights();

  return (
    <div>
      <button
        onClick={() => setLocation("/bible")}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
        data-testid="button-back-bible"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Bible
      </button>

      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.18em] text-secondary mb-1">Your Marginalia</p>
        <h1 className="font-display text-2xl md:text-[28px]">Highlights.</h1>
      </div>

      {highlights.length === 0 ? (
        <div className="glass-card p-8 text-center text-muted-foreground">
          <Highlighter className="h-6 w-6 mx-auto mb-3 text-primary/60" />
          <p className="font-display text-lg text-foreground/80">No highlights yet.</p>
          <p className="text-sm mt-1">Tap a verse to mark it.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {highlights.map((h) => {
            const color = COLORS.find((c) => c.v === h.color);
            return (
              <div
                key={h.id}
                className="glass-card p-5"
                style={{ borderLeft: `3px solid ${color?.hsl ?? "transparent"}` }}
                data-testid={`highlight-${h.id}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-wider text-secondary mb-2">
                      {h.book} {h.chapter}:{h.verse} · <span className="text-muted-foreground normal-case tracking-normal">{h.translation.toUpperCase()}</span>
                    </p>
                    <p className="text-sm font-serif text-foreground/90 italic">"{h.verse_text.trim()}"</p>
                  </div>
                  <button
                    onClick={() => remove(h.id)}
                    className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
                    data-testid={`button-remove-${h.id}`}
                    aria-label="Remove highlight"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
