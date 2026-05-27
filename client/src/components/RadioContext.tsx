import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";
import type { RadioStation } from "@/data/stations";

type RadioState = {
  station: RadioStation | null;
  playing: boolean;
  volume: number;
  prayMode: boolean;
};

type RadioAPI = RadioState & {
  play: (s: RadioStation) => void;
  toggle: () => void;
  stop: () => void;
  setVolume: (v: number) => void;
  setPrayMode: (v: boolean) => void;
  audioRef: React.RefObject<HTMLAudioElement>;
};

const RadioContext = createContext<RadioAPI | null>(null);

export function RadioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [station, setStation] = useState<RadioStation | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.7);
  const [prayMode, setPrayMode] = useState(false);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const play = (s: RadioStation) => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    if (station?.id !== s.id) {
      audio.src = s.stream_url;
      setStation(s);
    }
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };

  const toggle = () => {
    if (!audioRef.current || !station) return;
    if (audioRef.current.paused) {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      audioRef.current.pause();
      setPlaying(false);
    }
  };

  const stop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
    }
    setPlaying(false);
    setStation(null);
    setPrayMode(false);
  };

  const setVolume = (v: number) => setVolumeState(Math.max(0, Math.min(1, v)));

  return (
    <RadioContext.Provider
      value={{ station, playing, volume, prayMode, play, toggle, stop, setVolume, setPrayMode, audioRef }}
    >
      <audio
        ref={audioRef}
        preload="none"
        crossOrigin="anonymous"
        data-testid="audio-radio"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {children}
    </RadioContext.Provider>
  );
}

export function useRadio() {
  const ctx = useContext(RadioContext);
  if (!ctx) throw new Error("useRadio must be used within RadioProvider");
  return ctx;
}
