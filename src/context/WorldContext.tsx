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
import { playMinecraftSound, type SoundEffectType } from "@/utils/sound";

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

const SECTIONS: SectionId[] = [
  "home",
  "projects",
  "education",
  "experience",
  "contact",
];

export function WorldProvider({ children }: { children: React.ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [discoveredIds, setDiscoveredIds] = useState<string[]>([]);
  const [activeToast, setActiveToast] = useState<AdvancementToastData | null>(
    null
  );
  const [loaderDone, setLoaderDone] = useState(false);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const playSound = useCallback(
    (type: SoundEffectType) => {
      playMinecraftSound(type, soundEnabled);
    },
    [soundEnabled]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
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
      playMinecraftSound(tone === "violet" ? "portal" : "xp", soundEnabled);
      setActiveToast({ id, title, subtitle, tone });

      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      toastTimerRef.current = setTimeout(() => {
        setActiveToast(null);
      }, 4200);
    },
    [soundEnabled]
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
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
