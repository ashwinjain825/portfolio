"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  playMinecraftSound,
  unlockAudioContext,
  type SoundEffectType,
} from "@/utils/sound";

export type SectionId =
  | "home"
  | "projects"
  | "education"
  | "experience"
  | "contact";

export interface AdvancementToastData {
  id: string;
  title: string;
  subtitle: string;
  tone: "emerald" | "cyan" | "violet";
}

interface WorldContextValue {
  soundEnabled: boolean;
  toggleSound: () => void;
  playSound: (type: SoundEffectType) => void;
  activeSection: SectionId;
  scrollProgress: number;
  discoveredIds: string[];
  discoverEasterEgg: (
    id: string,
    title: string,
    subtitle: string,
    tone?: "emerald" | "cyan" | "violet"
  ) => void;
  activeToast: AdvancementToastData | null;
  dismissToast: () => void;
  loaderDone: boolean;
  setLoaderDone: (done: boolean) => void;
}

const WorldContext = createContext<WorldContextValue | null>(null);

const SFX_STORAGE_KEY = "aj_sfx_enabled";

const SECTIONS: SectionId[] = [
  "home",
  "projects",
  "education",
  "experience",
  "contact",
];

export function WorldProvider({ children }: { children: React.ReactNode }) {
  // Enabled by default; audio playback unlocks cleanly on first permitted user gesture
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [discoveredIds, setDiscoveredIds] = useState<string[]>([]);
  const [activeToast, setActiveToast] = useState<AdvancementToastData | null>(
    null
  );
  const [loaderDone, setLoaderDone] = useState(false);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const soundEnabledRef = useRef(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SFX_STORAGE_KEY);
      if (saved === "0") {
        setSoundEnabled(false);
        soundEnabledRef.current = false;
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    const unlock = () => {
      if (soundEnabledRef.current) {
        unlockAudioContext();
      }
    };
    window.addEventListener("pointerdown", unlock, { passive: true, once: true });
    window.addEventListener("keydown", unlock, { passive: true, once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  const playSound = useCallback((type: SoundEffectType) => {
    playMinecraftSound(type, soundEnabledRef.current);
  }, []);

  const toggleSound = useCallback(() => {
    unlockAudioContext();
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEnabledRef.current = next;
      try {
        localStorage.setItem(SFX_STORAGE_KEY, next ? "1" : "0");
      } catch {
        // Ignore storage restrictions
      }
      if (next) {
        playMinecraftSound("xp", true);
      }
      return next;
    });
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setActiveToast(null);
  }, []);

  const discoverEasterEgg = useCallback(
    (
      id: string,
      title: string,
      subtitle: string,
      tone: "emerald" | "cyan" | "violet" = "emerald"
    ) => {
      setDiscoveredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      playMinecraftSound(
        tone === "violet" ? "portal" : "xp",
        soundEnabledRef.current
      );
      setActiveToast({ id, title, subtitle, tone });

      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      toastTimerRef.current = setTimeout(() => {
        setActiveToast(null);
      }, 4200);
    },
    []
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
          : 0;
      setScrollProgress(pct);

      const viewportAnchor = scrollTop + window.innerHeight * 0.32;
      let current: SectionId = "home";
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec);
        if (el && el.offsetTop <= viewportAnchor) {
          current = sec;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const value = useMemo<WorldContextValue>(
    () => ({
      soundEnabled,
      toggleSound,
      playSound,
      activeSection,
      scrollProgress,
      discoveredIds,
      discoverEasterEgg,
      activeToast,
      dismissToast,
      loaderDone,
      setLoaderDone,
    }),
    [
      soundEnabled,
      toggleSound,
      playSound,
      activeSection,
      scrollProgress,
      discoveredIds,
      discoverEasterEgg,
      activeToast,
      dismissToast,
      loaderDone,
    ]
  );

  return (
    <WorldContext.Provider value={value}>{children}</WorldContext.Provider>
  );
}

export function useWorld(): WorldContextValue {
  const ctx = useContext(WorldContext);
  if (!ctx) {
    throw new Error("useWorld must be used within a WorldProvider");
  }
  return ctx;
}
