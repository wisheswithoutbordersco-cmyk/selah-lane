import { Link, useLocation, useRoute } from "wouter";
import { useState } from "react";
import { ChevronLeft, Check, Sparkles, BookOpen, Volume2, VolumeX, ChevronRight, Feather, Music2, Sprout, Anchor, Cross, Mountain, Sun, Star, Compass, Crown } from "lucide-react";

const PLAN_ICONS = {
  Feather, Music2, Sprout, Anchor, Cross, Mountain, Sun, Star, Compass, Crown,
} as const;

function PlanIcon({ name, className }: { name: keyof typeof PLAN_ICONS; className?: string }) {
  const Icon = PLAN_ICONS[name];
  return <Icon className={className} strokeWidth={1.5} aria-hidden />;
}
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { useSpeech } from "@/lib/useSpeech";
import { motion } from "framer-motion";
import { usePlans, useBiblePassage, useGratitude } from "@/lib/local";

// ====================================================================
// PLANS INDEX
// ====================================================================
export default function PlansIndex() {
  const { plans, activePlans } = usePlans();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-secondary mb-2">Reading Plans</p>
        <h1 className="font-display text-2xl md:text-[28px] leading-tight">Walk with scripture, day by day.</h1>
        <p className="text-sm text-muted-foreground mt-2">Pick a path. Linger a few minutes each day. Let the words shape you.</p>
      </div>

      {activePlans.length > 0 && (
        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">In progress</p>
          {activePlans.map((a) => {
            const nd = a.next_day ?? 1;
            const pct = Math.round(((nd - 1) / a.days.length) * 100);
            return (
              <Link key={a.slug} href={`/plans/${a.slug}`}>
                <div
                  className="glass-card block px-4 py-3 cursor-pointer hover:bg-card/80 transition-colors"
                  data-testid={`link-active-plan-${a.slug}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-white/[0.08] border border-white/[0.12] flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{a.title}</p>
                      <p className="text-xs text-muted-foreground">Day {nd} of {a.days.length} · {pct}%</p>
                      <div className="mt-1.5 h-1 rounded-full bg-white/5 overflow-hidden">
                        <div className="h-full bg-primary/60" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      <div className="space-y-3">
        {plans.map((p) => (
          <Link key={p.slug} href={`/plans/${p.slug}`}>
            <div
              className="glass-card block p-5 cursor-pointer hover:bg-card/80 transition-colors relative overflow-hidden"
              data-testid={`link-plan-${p.slug}`}
            >
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-white/[0.04] border border-white/[0.08]"><PlanIcon name={p.cover_icon} className="h-6 w-6 text-foreground/85" /></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-lg text-foreground truncate" data-testid={`text-plan-title-${p.slug}`}>{p.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{p.subtitle}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{p.days.length} days</span>
                    {p.completed_days > 0 && <span className="text-primary">· {p.completed_days} completed</span>}
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ====================================================================
// PLAN DETAIL
// ====================================================================
export function PlanDetailPage() {
  const [match, params] = useRoute("/plans/:slug");
  const slug = params?.slug;
  const { plans, completeDay, completedDays, nextDay } = usePlans();

  if (!match || !slug) return null;

  const plan = plans.find((p) => p.slug === slug);

  if (!plan) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-32 rounded-2xl" />
      </div>
    );
  }

  const nd = nextDay(slug, plan.days.length);
  const compDays = completedDays(slug);

  return (
    <div className="space-y-6">
      <Link href="/plans">
        <span className="inline-flex items-center text-xs text-muted-foreground hover:text-foreground cursor-pointer" data-testid="link-back-plans">
          <ChevronLeft className="h-4 w-4" /> Back to plans
        </span>
      </Link>

      <div className="glass-card p-6 relative overflow-hidden" data-testid="card-plan-header">
        <div className="relative">
          <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-white/[0.04] border border-white/[0.08] mb-3"><PlanIcon name={plan.cover_icon} className="h-7 w-7 text-foreground/85" /></div>
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h1 className="font-display text-2xl">{plan.title}</h1>
          </div>
          <p className="text-sm text-foreground/80 mb-3">{plan.subtitle}</p>
          <p className="text-sm text-muted-foreground">{plan.description}</p>
          <p className="text-xs text-muted-foreground mt-3">
            {plan.days.length} days · {compDays} completed
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {plan.days.map((d) => {
          const done = completedDays(slug) >= d.day_number;
          const unlocked = d.day_number === 1 || done || (nd !== null && d.day_number <= nd);
          return (
            <DayRow key={d.day_number} planSlug={slug} day={d} completed={done} unlocked={unlocked} />
          );
        })}
      </div>

      {nd !== null && (
        <Link href={`/plans/${slug}/day/${nd}`}>
          <Button className="w-full" data-testid="button-continue-plan">
            {compDays === 0 ? "Begin Day 1" : `Continue — Day ${nd}`}
          </Button>
        </Link>
      )}

      {nd === null && (
        <div className="glass-card p-5 text-center">
          <Check className="h-5 w-5 mx-auto mb-2 text-primary" />
          <p className="text-sm font-display">Plan complete. Well done.</p>
        </div>
      )}
    </div>
  );
}

function DayRow({
  planSlug,
  day,
  completed,
  unlocked,
}: {
  planSlug: string;
  day: { day_number: number; title: string; ref: string };
  completed: boolean;
  unlocked: boolean;
}) {
  const content = (
    <div
      className={`glass-card p-4 flex items-center gap-3 ${!unlocked ? "opacity-50" : "cursor-pointer hover:bg-card/80 transition-colors"}`}
      data-testid={`row-day-${day.day_number}`}
    >
      <div className={`h-9 w-9 rounded-full flex items-center justify-center flex-shrink-0 ${
        completed ? "bg-primary/20 border border-primary/40" : unlocked ? "bg-white/[0.08] border border-white/[0.12]" : "bg-muted"
      }`}>
        {completed ? <Check className="h-4 w-4 text-primary" /> : <span className="text-sm font-medium text-muted-foreground">{day.day_number}</span>}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{day.title}</p>
        <p className="text-xs text-muted-foreground">{day.ref}</p>
      </div>
      <ChevronRight className="h-4 w-4 text-muted-foreground" />
    </div>
  );
  if (!unlocked) return content;
  return (
    <Link href={`/plans/${planSlug}/day/${day.day_number}`}>
      {content}
    </Link>
  );
}

// ====================================================================
// PLAN DAY READING SCREEN
// ====================================================================
export function PlanDayPage() {
  const [match, params] = useRoute("/plans/:slug/day/:day");
  const [, setLocation] = useLocation();
  const slug = params?.slug;
  const dayNum = params?.day ? parseInt(params.day, 10) : 0;
  const speech = useSpeech();
  const { plans, completeDay, completedDays } = usePlans();
  const { addEntry: addGratitude } = useGratitude();
  const [journalText, setJournalText] = useState("");
  const [journalSaved, setJournalSaved] = useState(false);

  if (!match || !slug || !dayNum) return null;

  const plan = plans.find((p) => p.slug === slug);
  if (!plan) return <div className="space-y-4"><Skeleton className="h-8 w-1/2" /><Skeleton className="h-40 rounded-2xl" /></div>;

  const day = plan.days.find((d) => d.day_number === dayNum);
  if (!day) return <div className="glass-card p-8 text-center text-muted-foreground">Day not found.</div>;

  const isCompleted = completedDays(slug) >= dayNum;

  return (
    <DayView
      plan={plan}
      day={day}
      slug={slug}
      isCompleted={isCompleted}
      speech={speech}
      journalText={journalText}
      setJournalText={setJournalText}
      journalSaved={journalSaved}
      onComplete={() => {
        completeDay(slug, dayNum);
        toast.success(`Day ${dayNum} complete`);
        setTimeout(() => setLocation(`/plans/${slug}`), 600);
      }}
      onSaveJournal={(text) => {
        addGratitude(text, "reflective");
        setJournalSaved(true);
        toast.success("Saved to journal");
      }}
    />
  );
}

function DayView({
  plan,
  day,
  slug,
  isCompleted,
  speech,
  journalText,
  setJournalText,
  journalSaved,
  onComplete,
  onSaveJournal,
}: {
  plan: any;
  day: any;
  slug: string;
  isCompleted: boolean;
  speech: ReturnType<typeof useSpeech>;
  journalText: string;
  setJournalText: (v: string) => void;
  journalSaved: boolean;
  onComplete: () => void;
  onSaveJournal: (text: string) => void;
}) {
  const { passage, loading: bibleLoading } = useBiblePassage(day.ref, "web");

  const listenText = passage
    ? `${day.title}. ${day.ref}. ${passage.text}. Reflection. ${day.reflection}`
    : `${day.title}. ${day.ref}. ${day.reflection}`;

  const verses = passage?.verses ?? [];

  return (
    <div className="space-y-6">
      <Link href={`/plans/${slug}`}>
        <span className="inline-flex items-center text-xs text-muted-foreground hover:text-foreground cursor-pointer" data-testid="link-back-plan">
          <ChevronLeft className="h-4 w-4" /> {plan.title}
        </span>
      </Link>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        <p className="text-xs uppercase tracking-[0.2em] text-secondary mb-1">Day {day.day_number} of {plan.days.length}</p>
        <h1 className="font-display text-2xl md:text-[28px] leading-tight mb-1" data-testid="text-day-title">{day.title}</h1>
        <p className="text-sm text-muted-foreground tracking-wide" data-testid="text-day-reference">{day.ref}</p>
      </motion.div>

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => speech.toggle(listenText)}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full border transition-colors ${speech.speaking ? "bg-white/[0.1] border-white/[0.2] text-primary" : "bg-white/5 hover:bg-white/10 border-white/10"}`}
          data-testid="button-listen-day"
          aria-label={speech.speaking ? "Stop" : "Listen"}
        >
          {speech.speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          {speech.speaking ? "Stop" : "Listen"}
        </button>
      </div>

      {/* Scripture */}
      <div className="glass-card p-6" data-testid="card-day-scripture">
        <p className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground mb-3">Scripture</p>
        {bibleLoading ? (
          <>
            <Skeleton className="h-5 w-full mb-2" />
            <Skeleton className="h-5 w-4/5 mb-2" />
            <Skeleton className="h-5 w-3/4" />
          </>
        ) : verses.length > 0 ? (
          <div className="space-y-2">
            {verses.map((v: any) => (
              <p key={`${v.chapter}-${v.verse}`} className="text-[15px] leading-relaxed text-foreground/95">
                <span className="text-secondary text-xs font-medium mr-1.5 align-top">{v.verse}</span>
                {v.text.trim()}
              </p>
            ))}
            {passage?.translation_name && <p className="text-xs text-muted-foreground pt-2">{passage.translation_name}</p>}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Scripture unavailable. Reference: {day.ref}</p>
        )}
      </div>

      {/* Reflection */}
      <div className="glass-card p-6" data-testid="card-day-reflection">
        <p className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground mb-3">Reflection</p>
        <p className="text-[15px] leading-relaxed text-foreground/90 whitespace-pre-wrap">{day.reflection}</p>
      </div>

      {/* Journal prompt */}
      <div className="glass-card p-6 space-y-3" data-testid="card-day-prompt">
        <p className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Journal prompt</p>
        <p className="font-display text-base text-foreground/80">{day.prompt}</p>
        <textarea
          value={journalText}
          onChange={(e) => setJournalText(e.target.value)}
          placeholder="Write your reflection..."
          rows={5}
          className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:border-white/20 resize-none"
          data-testid="input-journal"
        />
        <Button
          variant="outline"
          size="sm"
          disabled={!journalText.trim() || journalSaved}
          onClick={() => onSaveJournal(journalText.trim())}
          data-testid="button-save-journal"
        >
          {journalSaved ? "Saved" : "Save to journal"}
        </Button>
      </div>

      {/* Complete button */}
      <Button
        className="w-full"
        size="lg"
        disabled={isCompleted}
        onClick={onComplete}
        data-testid="button-complete-day"
      >
        {isCompleted ? (
          <><Check className="h-4 w-4 mr-2" /> Completed</>
        ) : (
          <><Sparkles className="h-4 w-4 mr-2" /> Mark Day {day.day_number} Complete</>
        )}
      </Button>
    </div>
  );
}
