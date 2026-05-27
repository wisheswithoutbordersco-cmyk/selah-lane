import { useState } from "react";
import { Play, Pause, X, Volume2, Sparkles } from "lucide-react";
import { useRadio } from "./RadioContext";
import { Slider } from "@/components/ui/slider";
import { PrayWhileListening } from "./PrayWhileListening";

export function MiniRadioPlayer() {
  const radio = useRadio();
  const [volumeOpen, setVolumeOpen] = useState(false);

  if (!radio.station) return null;

  const stationName = radio.station.name;
  const longTitle = stationName.length > 22;

  return (
    <>
      <div
        className="fixed left-2 right-2 md:left-auto md:right-4 md:w-96 z-40"
        style={{ bottom: "calc(4rem + env(safe-area-inset-bottom))" }}
      >
        <div className="glass-card flex items-center gap-2 px-3 py-2.5 copper-glow" data-testid="mini-radio-player">
          {/* Artwork */}
          <div className="h-10 w-10 rounded-md bg-gradient-to-br from-primary/30 to-primary/5 border border-primary/20 flex items-center justify-center flex-shrink-0">
            <span className="font-display text-base copper-text">Q</span>
          </div>
          <div className="flex-1 min-w-0 overflow-hidden">
            <div className="text-sm font-medium overflow-hidden whitespace-nowrap" data-testid="text-station-name">
              {longTitle ? (
                <span className="marquee-track">{stationName} &nbsp;&nbsp;&nbsp; {stationName} &nbsp;&nbsp;&nbsp;</span>
              ) : (
                <span className="truncate block">{stationName}</span>
              )}
            </div>
            <div className="text-[11px] text-muted-foreground truncate">{radio.playing ? "Now playing" : "Paused"}</div>
          </div>
          <button
            onClick={() => setVolumeOpen((v) => !v)}
            className="p-2 rounded-md hover:bg-accent/40 transition-colors"
            aria-label="Volume"
            data-testid="button-radio-volume"
          >
            <Volume2 className="h-4 w-4 text-muted-foreground" />
          </button>
          <button
            onClick={() => radio.setPrayMode(true)}
            className="p-2 rounded-md hover:bg-accent/40 transition-colors"
            aria-label="Pray while listening"
            data-testid="button-pray-while-listening"
          >
            <Sparkles className="h-4 w-4 text-primary" />
          </button>
          <button
            onClick={radio.toggle}
            className="p-2 rounded-md bg-primary/15 hover:bg-primary/25 border border-primary/30 transition-colors"
            aria-label={radio.playing ? "Pause" : "Play"}
            data-testid="button-radio-play"
          >
            {radio.playing ? (
              <Pause className="h-4 w-4 text-primary" />
            ) : (
              <Play className="h-4 w-4 text-primary" />
            )}
          </button>
          <button
            onClick={radio.stop}
            className="p-2 rounded-md hover:bg-accent/40 transition-colors"
            aria-label="Stop"
            data-testid="button-radio-stop"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
        {volumeOpen && (
          <div className="glass-card mt-2 p-3 px-4" data-testid="radio-volume-panel">
            <Slider
              defaultValue={[radio.volume * 100]}
              max={100}
              step={1}
              onValueChange={(v) => radio.setVolume(v[0] / 100)}
              data-testid="slider-volume"
            />
          </div>
        )}
      </div>
      {radio.prayMode && <PrayWhileListening />}
    </>
  );
}
