import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Heart, BookOpen, Sparkles, Volume2, VolumeX, Share2, Flame, BookMarked } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { FooterAttribution } from "@/components/Brand";
import { useSpeech } from "@/lib/useSpeech";
import { useUser, useVerseOfDay, useHabits, useStreak, HABIT_KINDS, type HabitKind } from "@/lib/local";

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "Peace to you tonight";
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  if (h < 21) return "Good evening";
  return "Peace to you tonight";
}

export default function Home() {
  const { user } = useUser();
  const { verse, loading: verseLoading } = useVerseOfDay();
  const { isDone, completedCount } = useHabits();
  const streak = useStreak();
  const speech = useSpeech();
  const [startFlow, setStartFlow] = useState(false);

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        <p className="text-sm text-muted-foreground tracking-wide uppercase mb-1">{greeting()}</p>
        <h1 className="font-display text-2xl md:text-[28px] leading-tight text-foreground" data-testid="text-greeting-name">
          {user.name}.
        </h1>
      </motion.div>

      {/* Verse of the Day */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, delay: 0.04, ease: "easeOut" }}
      >
        <div className="relative">
          <div
            className="glass-card-verse p-7 md:p-9 relative overflow-hidden"
            data-testid="card-verse-of-day"
          >
            <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-4 relative">Verse of the Day</div>
            {verseLoading || !verse ? (
              <>
                <Skeleton className="h-6 w-3/4 mb-3" />
                <Skeleton className="h-6 w-full mb-2" />
                <Skeleton className="h-6 w-1/2" />
              </>
            ) : (
              <>
                <p className="font-display text-xl md:text-[22px] leading-snug text-foreground/95" data-testid="text-verse-body">
                  "{verse.text}"
                </p>
                <p className="text-sm text-secondary mt-4 tracking-wide" data-testid="text-verse-ref">
                  — {verse.reference}
                </p>
                <div className="flex items-center gap-2 mt-6 flex-wrap">
                  <button
                    onClick={() => speech.toggle(`${verse.text}. ${verse.reference}`)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full border transition-colors ${speech.speaking ? "bg-white/10 border-white/20 text-foreground" : "bg-white/5 hover:bg-white/10 border-white/10"}`}
                    data-testid="button-listen-verse"
                    aria-label={speech.speaking ? "Stop listening" : "Listen"}
                  >
                    {speech.speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />} {speech.speaking ? "Stop" : "Listen"}
                  </button>
                  <button
                    onClick={() => {
                      const text = `"${verse.text}" — ${verse.reference}`;
                      if (navigator.share) {
                        navigator.share({ text }).catch(() => {});
                      } else {
                        navigator.clipboard?.writeText(text);
                        toast.success("Copied to clipboard");
                      }
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                    data-testid="button-share-verse"
                  >
                    <Share2 className="h-3.5 w-3.5" /> Share
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>

      {/* Start Your Day CTA */}
      <button
        onClick={() => setStartFlow(true)}
        className="w-full glass-card p-5 text-left hover:bg-white/[0.04] transition-colors group relative overflow-hidden"
        data-testid="button-start-your-day"
      >
        <div className="flex items-center justify-between relative">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="h-4 w-4 text-foreground/60" />
              <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Start your day</span>
            </div>
            <p className="font-display text-lg text-foreground">A 3-minute morning sequence</p>
            <p className="text-xs text-muted-foreground mt-1">Verse · Breath · Stillness</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-white/[0.06] border border-white/[0.08] flex items-center justify-center group-hover:bg-white/[0.10] transition-colors">
            <Sparkles className="h-4 w-4 text-foreground/70" />
          </div>
        </div>
      </button>

      {/* Quick links */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { href: "/journal", icon: Heart, label: "Journal", desc: "Prayers & gratitude" },
          { href: "/plans", icon: BookMarked, label: "Reading Plans", desc: "Walk with scripture" },
          { href: "/bible", icon: BookOpen, label: "Bible", desc: "WEB · KJV · ASV" },
          { href: "/sanctuary", icon: Sparkles, label: "Sanctuary", desc: "Calm · Radio · Sermons" },
        ].map((q) => {
          const Icon = q.icon;
          return (
            <Link key={q.href} href={q.href}>
              <div className="glass-card p-4 cursor-pointer hover:bg-card/80 transition-colors h-full" data-testid={`quick-${q.label.toLowerCase().replace(/\s+/g, "-")}`}>
                <Icon className="h-5 w-5 text-foreground/50 mb-2" />
                <div className="text-sm font-medium">{q.label}</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">{q.desc}</div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Habit streak strip */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Flame className="h-4 w-4" style={{ color: 'hsl(var(--warm))' }} />
          <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Today's rhythm</span>
          <span className="text-xs text-foreground/60 ml-auto">{completedCount}/5</span>
          {streak > 0 && (
            <span className="text-xs text-muted-foreground">{streak}-day streak</span>
          )}
        </div>
        <div className="grid grid-cols-5 gap-2">
          {HABIT_KINDS.map((k) => (
            <HabitDot key={k} kind={k} done={isDone(k)} />
          ))}
        </div>
      </div>

      <div className="gold-divider" />
      <FooterAttribution />

      {startFlow && <StartDayFlow verse={verse} onClose={() => setStartFlow(false)} />}
    </div>
  );
}

function HabitDot({ kind, done }: { kind: HabitKind; done: boolean }) {
  const { toggle } = useHabits();
  const label = kind.charAt(0).toUpperCase() + kind.slice(1);
  return (
    <button
      onClick={() => toggle(kind)}
      className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all ${
        done
          ? "bg-white/[0.12] border-white/[0.20] text-foreground"
          : "border-border/60 text-muted-foreground hover:border-white/[0.12]"
      }`}
      data-testid={`habit-${kind}`}
    >
      <div className={`h-2 w-2 rounded-full ${done ? "bg-foreground/80" : "bg-muted-foreground/40"}`} />
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

function StartDayFlow({ verse, onClose }: { verse: { text: string; reference: string } | null; onClose: () => void }) {
  const [stage, setStage] = useState<"verse" | "breath" | "still" | "done">("verse");
  const [breathTime, setBreathTime] = useState(30);

  useEffect(() => {
    if (stage !== "breath") return;
    const t = setInterval(() => {
      setBreathTime((s) => {
        if (s <= 1) {
          clearInterval(t);
          setStage("still");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [stage]);

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-6">
      <button onClick={onClose} className="absolute top-6 right-6 text-muted-foreground hover:text-foreground" data-testid="button-close-flow">
        Close
      </button>
      <div className="max-w-md w-full text-center">
        {stage === "verse" && verse && (
          <>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Step 1 · Receive the word</p>
            <p className="font-display text-2xl leading-snug">"{verse.text}"</p>
            <p className="text-muted-foreground mt-3">— {verse.reference}</p>
            <button onClick={() => setStage("breath")} className="mt-8 px-5 py-2 rounded-full bg-white/[0.08] border border-white/[0.12] text-foreground hover:bg-white/[0.12] transition-colors" data-testid="button-flow-next-breath">
              Continue
            </button>
          </>
        )}
        {stage === "breath" && (
          <>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Step 2 · Breathe</p>
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                boxShadow: [
                  "0 0 60px -10px hsla(0 0% 100% / 0.08)",
                  "0 0 90px -10px hsla(0 0% 100% / 0.15)",
                  "0 0 60px -10px hsla(0 0% 100% / 0.08)",
                ],
              }}
              transition={{ duration: 8, repeat: Infinity }}
              className="h-32 w-32 mx-auto rounded-full border border-white/[0.12]"
            />
            <p className="mt-6 text-muted-foreground">{breathTime}s</p>
          </>
        )}
        {stage === "still" && (
          <>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Step 3 · Be still</p>
            <p className="font-display text-xl">
              Be still, and know that he is God.
            </p>
            <button onClick={onClose} className="mt-8 px-5 py-2 rounded-full bg-white/[0.08] border border-white/[0.12] text-foreground hover:bg-white/[0.12] transition-colors" data-testid="button-flow-finish">
              Amen
            </button>
          </>
        )}
      </div>
    </div>
  );
}
