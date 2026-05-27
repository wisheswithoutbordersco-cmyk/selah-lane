import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Radio, X, Mic2, Timer as TimerIcon, Play, Pause, RotateCcw } from "lucide-react";
import { useRadio } from "@/components/RadioContext";
import SermonsList from "./Sermons";
import { useRadioStations, useHabits } from "@/lib/local";

const AFFIRMATIONS = [
  "Be still, and know that I am God.",
  "His mercies are new every morning.",
  "Peace I leave with you; my peace I give to you.",
  "The Lord is near to the brokenhearted.",
  "Cast all your anxieties on him.",
  "You are fearfully and wonderfully made.",
];

type SubTab = "calm" | "timer" | "radio" | "sermons";

export default function SanctuaryPage() {
  const [calmOpen, setCalmOpen] = useState(false);
  const [tab, setTab] = useState<SubTab>("calm");
  const { stations } = useRadioStations();
  const radio = useRadio();

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-1">The Sanctuary</p>
        <h1 className="font-display text-2xl md:text-[28px] text-foreground">A quiet space to breathe.</h1>
      </div>

      {/* Sub-tab row */}
      <div className="flex items-center gap-2 mb-6 p-1 rounded-md border border-white/[0.06] bg-white/[0.02] w-fit overflow-x-auto" data-testid="sanctuary-subtabs">
        {([
          { v: "calm", label: "Calm", Icon: Sparkles },
          { v: "timer", label: "Timer", Icon: TimerIcon },
          { v: "radio", label: "Radio", Icon: Radio },
          { v: "sermons", label: "Sermons", Icon: Mic2 },
        ] as const).map((t) => (
          <button
            key={t.v}
            onClick={() => setTab(t.v)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs transition-colors ${
              tab === t.v ? "bg-white/[0.10] text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
            data-testid={`subtab-${t.v}`}
          >
            <t.Icon className="h-3.5 w-3.5" /> {t.label}
          </button>
        ))}
      </div>

      {tab === "sermons" && <SermonsList />}

      {tab === "calm" && (
        <div className="mb-10">
          <button
            onClick={() => setCalmOpen(true)}
            className="glass-card p-8 text-left relative overflow-hidden group hover:bg-card/80 transition-colors w-full"
            data-testid="button-enter-calm"
          >
            <Sparkles className="h-6 w-6 text-foreground/50 mb-4" />
            <h3 className="font-display text-2xl mb-2 text-foreground">Enter Calm Mode</h3>
            <p className="text-sm text-muted-foreground max-w-md">Guided breath · rotating affirmations · ambient pad.</p>
          </button>
        </div>
      )}

      {tab === "timer" && <PrayerTimer />}

      {tab === "radio" && (
        <>
          <div className="glass-card p-6 mb-6 text-center">
            <Radio className="h-5 w-5 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-display text-xl mb-1 text-foreground">Listen to Radio</h3>
            <p className="text-xs text-muted-foreground">Worship · teaching · ambient.</p>
          </div>

          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Stations</span>
          </div>

          <div className="space-y-2" data-testid="radio-stations-list">
            {stations.map((s) => {
              const isCurrent = radio.station?.id === s.id;
              return (
                <div
                  key={s.id}
                  className={`glass-card p-4 flex items-center gap-3 ${isCurrent ? "border-white/[0.15]" : ""}`}
                  data-testid={`station-${s.slug}`}
                >
                  <div className="h-12 w-12 rounded-md bg-white/[0.04] border border-white/[0.06] flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-lg text-foreground/70">{s.name[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm">{s.name}</div>
                    <div className="text-[11px] text-muted-foreground truncate">{s.description}</div>
                  </div>
                  <button
                    onClick={() => (isCurrent && radio.playing ? radio.toggle() : radio.play(s))}
                    className={`p-2.5 rounded-md border transition-colors ${isCurrent && radio.playing ? "bg-white/[0.12] border-white/[0.15]" : "bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.06]"}`}
                    data-testid={`button-play-${s.slug}`}
                    aria-label={isCurrent && radio.playing ? "Pause" : "Play"}
                  >
                    {isCurrent && radio.playing ? (
                      <Pause className="h-4 w-4 text-foreground" />
                    ) : (
                      <Play className="h-4 w-4 text-foreground/70" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}

      {calmOpen && <CalmMode onClose={() => setCalmOpen(false)} />}
    </div>
  );
}

function PrayerTimer() {
  const PRESETS = [
    { label: "3 min", secs: 180 },
    { label: "5 min", secs: 300 },
    { label: "10 min", secs: 600 },
    { label: "15 min", secs: 900 },
    { label: "20 min", secs: 1200 },
  ];
  const [duration, setDuration] = useState(300);
  const [remaining, setRemaining] = useState(300);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const { toggle: toggleHabit, isDone } = useHabits();

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(t);
          setRunning(false);
          setDone(true);
          try { if (!isDone("prayer")) toggleHabit("prayer"); } catch {}
          try {
            const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.frequency.value = 528;
            g.gain.value = 0.08;
            osc.connect(g); g.connect(ctx.destination);
            osc.start();
            setTimeout(() => { osc.stop(); ctx.close(); }, 900);
          } catch {}
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, toggleHabit, isDone]);

  const setPreset = (s: number) => {
    setDuration(s);
    setRemaining(s);
    setRunning(false);
    setDone(false);
  };
  const reset = () => { setRemaining(duration); setRunning(false); setDone(false); };
  const toggle = () => { if (done) reset(); setRunning((r) => !r); };

  const mm = Math.floor(remaining / 60).toString().padStart(2, "0");
  const ss = (remaining % 60).toString().padStart(2, "0");
  const pct = duration > 0 ? ((duration - remaining) / duration) * 100 : 0;

  return (
    <div className="glass-card p-8" data-testid="prayer-timer">
      <div className="text-center mb-6">
        <TimerIcon className="h-5 w-5 text-muted-foreground mx-auto mb-3" />
        <h3 className="font-display text-xl mb-1 text-foreground">Prayer Timer</h3>
        <p className="text-xs text-muted-foreground">Set a quiet interval. Be still.</p>
      </div>

      <div className="flex items-center justify-center gap-2 flex-wrap mb-8" data-testid="timer-presets">
        {PRESETS.map((p) => (
          <button
            key={p.secs}
            onClick={() => setPreset(p.secs)}
            className={`px-3 py-1.5 rounded text-xs border transition-colors ${
              duration === p.secs
                ? "bg-white/[0.10] border-white/[0.18] text-foreground"
                : "bg-white/[0.02] border-white/[0.06] text-muted-foreground hover:text-foreground"
            }`}
            data-testid={`preset-${p.secs}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="relative mx-auto mb-8" style={{ width: 220, height: 220 }}>
        <svg viewBox="0 0 220 220" className="absolute inset-0 -rotate-90">
          <circle cx="110" cy="110" r="100" fill="none" stroke="hsla(0 0% 100% / 0.06)" strokeWidth="2" />
          <circle
            cx="110" cy="110" r="100" fill="none"
            stroke="hsla(0 0% 100% / 0.70)" strokeWidth="2" strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 100}
            strokeDashoffset={(2 * Math.PI * 100) * (1 - pct / 100)}
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="font-display text-5xl text-foreground tabular-nums" data-testid="text-timer-display">{mm}:{ss}</div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3">
        <button
          onClick={toggle}
          className="flex items-center gap-2 px-5 py-2.5 rounded-md bg-white/[0.10] hover:bg-white/[0.14] border border-white/[0.15] text-sm text-foreground transition-colors"
          data-testid="button-timer-toggle"
        >
          {running ? <><Pause className="h-4 w-4" /> Pause</> : done ? <><RotateCcw className="h-4 w-4" /> Again</> : <><Play className="h-4 w-4" /> {remaining === duration ? "Begin" : "Resume"}</>}
        </button>
        <button
          onClick={reset}
          className="flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] text-sm text-muted-foreground hover:text-foreground transition-colors"
          data-testid="button-timer-reset"
        >
          <RotateCcw className="h-4 w-4" /> Reset
        </button>
      </div>

      {done && (
        <p className="text-center text-xs text-muted-foreground mt-6" data-testid="text-timer-complete">
          Logged to your prayer habit.
        </p>
      )}
    </div>
  );
}

function CalmMode({ onClose }: { onClose: () => void }) {
  const [aff, setAff] = useState(0);
  const radio = useRadio();

  useEffect(() => {
    const t = setInterval(() => setAff((i) => (i + 1) % AFFIRMATIONS.length), 12000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (radio.playing) radio.toggle();
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-6 text-center" data-testid="overlay-calm-mode">
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 0%, hsla(0 0% 10% / 0.60), transparent 65%)" }}
      />
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 z-10"
        aria-label="Exit"
        data-testid="button-exit-calm"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Breathing circle — 4-7-8 rhythm */}
      <motion.div
        animate={{
          scale: [1, 1.35, 1.35, 1, 1],
          boxShadow: [
            "0 0 120px -10px hsla(0 0% 100% / 0.06)",
            "0 0 160px -10px hsla(0 0% 100% / 0.12)",
            "0 0 160px -10px hsla(0 0% 100% / 0.12)",
            "0 0 140px -10px hsla(0 0% 100% / 0.08)",
            "0 0 120px -10px hsla(0 0% 100% / 0.06)",
          ],
        }}
        transition={{ duration: 19, repeat: Infinity, times: [0, 0.21, 0.58, 0.84, 1], ease: "easeInOut" }}
        className="relative z-10 h-52 w-52 md:h-64 md:w-64 rounded-full border border-white/[0.12] flex items-center justify-center mb-12"
        data-testid="breath-circle"
      >
        <div className="h-32 w-32 md:h-40 md:w-40 rounded-full bg-white/[0.04] border border-white/[0.06]" />
      </motion.div>

      <motion.p
        key={aff}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4 }}
        className="font-display text-xl md:text-2xl text-foreground/95 max-w-md z-10 leading-relaxed"
        data-testid="text-affirmation"
      >
        {AFFIRMATIONS[aff]}
      </motion.p>

      <p className="absolute bottom-8 text-xs text-muted-foreground/70 z-10">
        Inhale 4 · hold 7 · exhale 8
      </p>

      {/* Ambient pad */}
      <audio
        autoPlay
        loop
        src="https://cdn.pixabay.com/audio/2022/10/04/audio_4ec3cfd4d3.mp3"
      />
    </div>
  );
}
