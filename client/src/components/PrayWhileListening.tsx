import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useRadio } from "./RadioContext";
import { useVerseOfDay } from "@/lib/local";

const AFFIRMATIONS = [
  "Be still and know that I am God.",
  "His mercies are new every morning.",
  "Peace I leave with you; my peace I give to you.",
  "The Lord is near to the brokenhearted.",
  "You are fearfully and wonderfully made.",
  "Cast all your anxieties on him, for he cares for you.",
];

export function PrayWhileListening() {
  const radio = useRadio();
  const [index, setIndex] = useState(0);
  const { verse } = useVerseOfDay();

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % AFFIRMATIONS.length), 8000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-6 text-center" data-testid="overlay-pray-while-listening">
      {/* Monastic radial halo — neutral dark grays only */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 30%, hsla(0 0% 14% / 0.7), transparent 65%), radial-gradient(ellipse 60% 50% at 50% 80%, hsla(0 0% 8% / 0.5), transparent 65%)",
        }}
      />
      <button
        onClick={() => radio.setPrayMode(false)}
        className="absolute top-6 right-6 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors z-10"
        aria-label="Exit"
        data-testid="button-exit-pray-mode"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Breathing circle — neutral palette */}
      <motion.div
        animate={{ scale: [1, 1.25, 1.25, 1] }}
        transition={{ duration: 19, repeat: Infinity, times: [0, 0.21, 0.58, 1] }}
        className="relative z-10 h-48 w-48 rounded-full border border-white/[0.15] flex items-center justify-center mb-12"
        style={{ boxShadow: "0 0 80px -10px hsla(0 0% 60% / 0.2), 0 0 120px -30px hsla(0 0% 40% / 0.15)" }}
      >
        <div className="h-32 w-32 rounded-full bg-white/[0.04] border border-white/[0.10]" />
      </motion.div>

      <motion.p
        key={index}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2 }}
        className="font-display text-xl md:text-2xl text-foreground/95 max-w-md z-10 leading-relaxed"
      >
        {AFFIRMATIONS[index]}
      </motion.p>

      {verse && (
        <p className="mt-6 text-sm text-muted-foreground z-10 max-w-md">
          <span className="italic">"{verse.text.slice(0, 120)}{verse.text.length > 120 ? "…" : ""}"</span>
          <span className="block mt-1 not-italic text-primary/80">— {verse.reference}</span>
        </p>
      )}

      <p className="absolute bottom-8 text-xs text-muted-foreground/70 z-10">
        {radio.station?.name} • playing
      </p>
    </div>
  );
}
