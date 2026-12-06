"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import type { ReactNode } from "react";

import MKLogo from "./MKLogo";

interface IntroSequenceProps {
  children: ReactNode;
}

const INTRO_DURATION = 8000;
const REDUCED_INTRO_DURATION = 1800;

function getIntroPreferences() {
  let seen = false;

  try {
    seen = window.sessionStorage.getItem("mk-intro-seen") === "true";
  } catch {
    // The intro can still play when session storage is unavailable.
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  let muted = false;

  try {
    muted = window.localStorage.getItem("mk-intro-muted") === "true";
  } catch {
    // Audio remains enabled by default when local storage is unavailable.
  }

  return `${seen ? "seen" : "new"}:${reducedMotion ? "reduced" : "full"}:${muted ? "muted" : "unmuted"}`;
}

function subscribeToIntroPreferences(onChange: () => void) {
  const motionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );
  motionPreference.addEventListener("change", onChange);
  window.addEventListener("storage", onChange);
  window.addEventListener("mk-intro-mute-change", onChange);

  return () => {
    motionPreference.removeEventListener("change", onChange);
    window.removeEventListener("storage", onChange);
    window.removeEventListener("mk-intro-mute-change", onChange);
  };
}

function playTone(
  context: AudioContext,
  frequency: number,
  duration: number,
  volume: number,
  delay: number,
  endFrequency = frequency,
  type: OscillatorType = "sine",
) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const start = context.currentTime + delay;
  const peak = start + Math.min(0.06, duration / 3);
  const end = start + duration;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  oscillator.frequency.linearRampToValueAtTime(endFrequency, end);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(volume, peak);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.onended = () => {
    oscillator.disconnect();
    gain.disconnect();
  };
  oscillator.start(start);
  oscillator.stop(end + 0.02);
}

export default function IntroSequence({ children }: IntroSequenceProps) {
  const [dismissed, setDismissed] = useState(false);
  const [muteOverride, setMuteOverride] = useState<boolean | null>(null);
  const preferences = useSyncExternalStore(
    subscribeToIntroPreferences,
    getIntroPreferences,
    () => "hydrating",
  );
  const ready = preferences !== "hydrating";
  const showIntro =
    ready && preferences.startsWith("new") && !dismissed;
  const reducedMotion = preferences.includes(":reduced:");
  const muted = muteOverride ?? preferences.endsWith(":muted");
  const introDuration = reducedMotion
    ? REDUCED_INTRO_DURATION
    : INTRO_DURATION;

  const audioContext = useRef<AudioContext | null>(null);
  const introStartedAt = useRef<number | null>(null);
  const soundTimeouts = useRef<number[]>([]);
  const soundResumePending = useRef(false);
  const soundHasStarted = useRef(false);
  const controlsRef = useRef<HTMLDivElement>(null);
  const skipButtonRef = useRef<HTMLButtonElement>(null);

  const stopSound = useCallback(() => {
    soundTimeouts.current.forEach((timeout) => window.clearTimeout(timeout));
    soundTimeouts.current = [];
    soundResumePending.current = false;
    soundHasStarted.current = false;

    const context = audioContext.current;
    audioContext.current = null;

    if (context && context.state !== "closed") {
      void context.close().catch(() => undefined);
    }
  }, []);

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem("mk-intro-seen", "true");
    } catch {
      // The homepage remains usable when session storage is unavailable.
    }

    stopSound();
    setDismissed(true);
  }, [stopSound]);

  useEffect(() => {
    if (!showIntro) return;

    introStartedAt.current = performance.now();
    const timeout = window.setTimeout(finishIntro, introDuration);

    return () => window.clearTimeout(timeout);
  }, [showIntro, introDuration, finishIntro]);

  const startSound = useCallback((fromUserGesture = false) => {
    if (
      !showIntro ||
      (muted && !fromUserGesture) ||
      (soundResumePending.current && !fromUserGesture) ||
      soundHasStarted.current
    ) {
      return;
    }

    if (typeof window.AudioContext === "undefined") return;

    let context = audioContext.current;

    if (!context || context.state === "closed") {
      try {
        context = new window.AudioContext();
      } catch {
        return;
      }

      audioContext.current = context;
    }

    soundResumePending.current = true;
    let resumePromise: Promise<void>;

    try {
      resumePromise = context.resume();
    } catch {
      stopSound();
      return;
    }

    void resumePromise
      .then(() => {
        soundResumePending.current = false;

        if (
          audioContext.current !== context ||
          context.state !== "running" ||
          soundHasStarted.current
        ) {
          return;
        }

        soundHasStarted.current = true;

        const startedAt = introStartedAt.current;
        const elapsed = startedAt === null
          ? 0
          : (performance.now() - startedAt) / 1000;
        const cues = reducedMotion
          ? [
              { at: 0.05, play: () => playTone(context, 146, 0.45, 0.018, 0) },
              { at: 0.35, play: () => playTone(context, 190, 0.4, 0.022, 0, 430) },
              {
                at: 0.78,
                play: () => {
                  playTone(context, 740, 0.32, 0.024, 0);
                  playTone(context, 990, 0.28, 0.012, 0.02);
                },
              },
              { at: 1.28, play: () => playTone(context, 92, 0.36, 0.025, 0, 72) },
            ]
          : [
              { at: 0.12, play: () => playTone(context, 146, 1.05, 0.018, 0, 160) },
              { at: 1.15, play: () => playTone(context, 190, 1.05, 0.024, 0, 480) },
              { at: 2.9, play: () => playTone(context, 280, 0.62, 0.016, 0, 560, "triangle") },
              {
                at: 4.15,
                play: () => {
                  playTone(context, 660, 0.62, 0.03, 0);
                  playTone(context, 990, 0.52, 0.015, 0.025);
                },
              },
              { at: 7.15, play: () => playTone(context, 92, 0.65, 0.03, 0, 72) },
            ];

        cues.forEach(({ at, play }) => {
          if (at >= elapsed) {
            soundTimeouts.current.push(
              window.setTimeout(play, (at - elapsed) * 1000),
            );
          }
        });
      })
      .catch(() => {
        soundResumePending.current = false;
        if (audioContext.current === context) {
          stopSound();
        }
      });
  }, [muted, reducedMotion, showIntro, stopSound]);

  useEffect(() => {
    if (!showIntro || muted) {
      stopSound();
      return;
    }

    startSound();
  }, [muted, showIntro, startSound, stopSound]);

  useEffect(() => {
    if (!showIntro || muted) return;

    const handleUserGesture = () => startSound(true);
    document.addEventListener("pointerdown", handleUserGesture, {
      capture: true,
      passive: true,
    });
    document.addEventListener("keydown", handleUserGesture, true);

    return () => {
      document.removeEventListener("pointerdown", handleUserGesture, true);
      document.removeEventListener("keydown", handleUserGesture, true);
    };
  }, [muted, showIntro, startSound]);

  useEffect(() => {
    if (!showIntro) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showIntro]);

  useEffect(() => {
    if (showIntro) {
      skipButtonRef.current?.focus();
    }
  }, [showIntro]);

  useEffect(() => {
    return () => stopSound();
  }, [stopSound]);

  const toggleMute = () => {
    const nextMuted = !muted;

    try {
      window.localStorage.setItem("mk-intro-muted", String(nextMuted));
      setMuteOverride(null);
    } catch {
      setMuteOverride(nextMuted);
    }

    window.dispatchEvent(new Event("mk-intro-mute-change"));

    if (nextMuted) {
      stopSound();
    } else {
      startSound(true);
    }
  };

  return (
    <>
      <div aria-hidden={ready && showIntro} inert={ready && showIntro}>
        {children}
      </div>

      <AnimatePresence>
        {ready && showIntro && (
          <motion.section
            className="mk-intro"
            initial={reducedMotion ? false : { opacity: 1 }}
            exit={{
              opacity: 0,
              scale: reducedMotion ? 1 : 1.015,
              transition: {
                duration: reducedMotion ? 0 : 0.55,
                ease: "easeInOut",
              },
            }}
            aria-labelledby="mk-intro-name"
            role="dialog"
            aria-modal="true"
            onKeyDown={(event) => {
              if (event.key !== "Tab") return;

              const buttons = controlsRef.current?.querySelectorAll("button");
              const firstButton = buttons?.[0];
              const lastButton = buttons?.[buttons.length - 1];

              if (!firstButton || !lastButton) return;

              if (event.shiftKey && document.activeElement === firstButton) {
                event.preventDefault();
                lastButton.focus();
              } else if (
                !event.shiftKey &&
                document.activeElement === lastButton
              ) {
                event.preventDefault();
                firstButton.focus();
              }
            }}
          >
            <div className="mk-intro-grid" aria-hidden="true" />
            <div className="mk-intro-glow" aria-hidden="true" />

            <div className="mk-intro-content">
              <motion.div
                className="mk-intro-logo"
                initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reducedMotion ? 0 : 0.55 }}
              >
                <MKLogo reducedMotion={reducedMotion} />
              </motion.div>

              <motion.p
                id="mk-intro-name"
                className="mk-intro-name"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: reducedMotion ? 0 : 3.45,
                  duration: reducedMotion ? 0 : 0.45,
                }}
              >
                Maurice Kabubu
              </motion.p>

              <motion.p
                className="mk-intro-tagline"
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: reducedMotion ? 0 : 3.95,
                  duration: reducedMotion ? 0 : 0.45,
                }}
              >
                Building software that solves real problems.
              </motion.p>
            </div>

            <motion.div
              className="mk-intro-progress"
              initial={{ scaleX: reducedMotion ? 1 : 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: reducedMotion ? 0 : introDuration / 1000,
                ease: "linear",
              }}
              aria-hidden="true"
            />

            <div className="mk-intro-controls" ref={controlsRef}>
              <button
                type="button"
                className="mk-intro-control"
                onClick={toggleMute}
                aria-label={muted ? "Unmute intro sound" : "Mute intro sound"}
                aria-pressed={muted}
              >
                {muted ? (
                  <VolumeX size={15} aria-hidden="true" />
                ) : (
                  <Volume2 size={15} aria-hidden="true" />
                )}
                <span>{muted ? "Unmute" : "Mute"}</span>
              </button>

              <button
                type="button"
                className="mk-intro-control"
                onClick={finishIntro}
                aria-label="Skip intro and reveal the homepage"
                ref={skipButtonRef}
              >
                <span>Skip intro</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
