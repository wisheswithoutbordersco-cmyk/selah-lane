import { useEffect, useRef, useState, useCallback } from "react";

/**
 * useSpeech — robust SpeechSynthesis hook.
 * Waits for voiceschanged, picks an English voice, sets rate/pitch/volume,
 * tracks speaking state via onend/onerror, cancels prior utterances on toggle.
 */
export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);
  const [ready, setReady] = useState(false);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices || voices.length === 0) return;
      // Prefer en-US Google/Apple natural voices, then any en voice
      const preferred =
        voices.find((v) => /en[-_]US/i.test(v.lang) && /google|samantha|natural|neural/i.test(v.name)) ||
        voices.find((v) => /en[-_]US/i.test(v.lang)) ||
        voices.find((v) => /^en/i.test(v.lang)) ||
        voices[0];
      voiceRef.current = preferred || null;
      setReady(true);
    };
    pickVoice();
    window.speechSynthesis.addEventListener("voiceschanged", pickVoice);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", pickVoice);
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  const toggle = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      // Always cancel any prior utterance first — this is the critical fix.
      window.speechSynthesis.cancel();
      if (speaking) {
        setSpeaking(false);
        return;
      }
      if (!text || !text.trim()) return;
      const u = new SpeechSynthesisUtterance(text);
      if (voiceRef.current) u.voice = voiceRef.current;
      u.rate = 0.95;
      u.pitch = 1.0;
      u.volume = 1.0;
      u.lang = voiceRef.current?.lang || "en-US";
      u.onstart = () => setSpeaking(true);
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      utterRef.current = u;
      // Small delay helps iOS Safari engage after cancel()
      setTimeout(() => {
        try {
          window.speechSynthesis.speak(u);
        } catch {
          setSpeaking(false);
        }
      }, 60);
    },
    [speaking]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return { speaking, toggle, stop, ready };
}
