import { useEffect, useRef, useState } from "react";
import { Play, Pause, Mic2, Clock } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { useRadio } from "@/components/RadioContext";
import { useSermons } from "@/lib/local";

function fmtTime(s: number) {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

export default function SermonsList() {
  const { sermons } = useSermons();
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <div>
      <div className="mb-5">
        <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Long-form teaching</p>
        <h2 className="font-display text-xl">Sermons & messages</h2>
      </div>

      <div className="space-y-3">
        {sermons.map((s) => (
          <SermonCard
            key={s.id}
            s={s}
            isActive={activeId === s.id}
            onActivate={() => setActiveId(s.id)}
            onClose={() => setActiveId(null)}
          />
        ))}
      </div>

      <p className="text-[11px] text-muted-foreground/70 text-center mt-8 max-w-md mx-auto leading-relaxed">
        Sermons drawn from the public domain — Andrew Murray, John Bunyan, D.L. Moody, Jonathan Edwards, B.B. Warfield — read aloud and shared under their original license. Attribution preserved on each card.
      </p>
    </div>
  );
}

function SermonCard({
  s,
  isActive,
  onActivate,
  onClose,
}: {
  s: ReturnType<typeof useSermons>["sermons"][number];
  isActive: boolean;
  onActivate: () => void;
  onClose: () => void;
}) {
  const radio = useRadio();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const [dur, setDur] = useState(s.duration_sec ?? 0);
  const { saveProgress, getProgress } = useSermons();

  // Resume from saved position when activated
  useEffect(() => {
    if (isActive && audioRef.current) {
      const savedProgress = getProgress(s.id);
      if (savedProgress && savedProgress.position_sec > 0 && pos === 0) {
        audioRef.current.currentTime = savedProgress.position_sec;
        setPos(savedProgress.position_sec);
      }
    }
  }, [isActive]);

  // Pause radio when sermon plays
  useEffect(() => {
    if (playing && radio.playing) {
      radio.toggle();
    }
  }, [playing]);

  // Save progress every 15s
  useEffect(() => {
    if (!isActive || !playing) return;
    const t = setInterval(() => {
      if (audioRef.current) {
        const cur = audioRef.current.currentTime;
        const total = audioRef.current.duration || s.duration_sec || 0;
        saveProgress(s.id, Math.floor(cur), total > 0 && cur / total > 0.95);
      }
    }, 15000);
    return () => clearInterval(t);
  }, [isActive, playing]);

  const togglePlay = () => {
    if (!isActive) {
      onActivate();
      return;
    }
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      audioRef.current.pause();
      setPlaying(false);
      saveProgress(s.id, Math.floor(audioRef.current.currentTime), false);
    }
  };

  const onSeek = (vals: number[]) => {
    const v = vals[0];
    if (audioRef.current && Number.isFinite(v)) {
      audioRef.current.currentTime = v;
      setPos(v);
    }
  };

  return (
    <div
      className={`glass-card p-5 relative overflow-hidden ${isActive ? "border border-white/[0.12]" : ""}`}
      data-testid={`sermon-${s.slug}`}
    >
      <div className="flex items-start gap-4">
        <button
          onClick={togglePlay}
          className="flex-shrink-0 h-12 w-12 rounded-full bg-white/[0.06] hover:bg-white/[0.10] border border-white/[0.10] flex items-center justify-center transition-colors"
          data-testid={`button-play-sermon-${s.slug}`}
          aria-label={playing ? "Pause" : "Play"}
        >
          {isActive && playing ? (
            <Pause className="h-5 w-5 text-foreground" />
          ) : (
            <Play className="h-5 w-5 text-foreground ml-0.5" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Mic2 className="h-3 w-3 text-muted-foreground" />
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.speaker}</span>
          </div>
          <h3 className="font-display text-lg leading-tight" data-testid={`text-sermon-title-${s.slug}`}>{s.title}</h3>
          {s.description && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{s.description}</p>
          )}
          {s.duration_sec ? (
            <p className="text-[11px] text-muted-foreground/80 mt-2 flex items-center gap-1">
              <Clock className="h-3 w-3" /> {fmtTime(s.duration_sec)}
            </p>
          ) : null}
        </div>
      </div>

      {isActive && (
        <div className="mt-4 pt-4 border-t border-white/[0.06] space-y-3">
          <Slider
            value={[pos]}
            max={dur || 1}
            step={1}
            onValueChange={onSeek}
            className="w-full"
            data-testid={`slider-sermon-${s.slug}`}
          />
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span data-testid={`sermon-pos-${s.slug}`}>{fmtTime(pos)}</span>
            <span>{fmtTime(dur)}</span>
          </div>
          <audio
            ref={audioRef}
            src={s.audio_url}
            preload="metadata"
            onLoadedMetadata={(e) => setDur((e.target as HTMLAudioElement).duration || s.duration_sec || 0)}
            onTimeUpdate={(e) => setPos((e.target as HTMLAudioElement).currentTime)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              setPlaying(false);
              saveProgress(s.id, Math.floor(audioRef.current?.duration ?? 0), true);
            }}
            data-testid={`audio-sermon-${s.slug}`}
          />
          {s.source_attribution && (
            <p className="text-[10px] text-muted-foreground/70 italic pt-1">{s.source_attribution}</p>
          )}
          <button onClick={onClose} className="text-[11px] text-muted-foreground hover:text-foreground" data-testid={`button-close-sermon-${s.slug}`}>Close</button>
        </div>
      )}
    </div>
  );
}
