"use client";

import React, { useEffect, useState } from "react";
import { useWorld } from "@/context/WorldContext";
import styles from "./LoadingScreen.module.scss";

const GRID_SIZE = 11; // 11x11 = 121 chunks centered at (5, 5)
const CENTER = 5;

const STAGE_MESSAGES = [
  { minPct: 0, text: "Generating World..." },
  { minPct: 22, text: "Loading Chunks..." },
  { minPct: 48, text: "Building Terrain..." },
  { minPct: 76, text: "Preparing Spawn Area..." },
  { minPct: 98, text: "Entering Ashwin's World..." },
];

// Deterministic radial + slight pseudo-random offset per chunk so it fills organically like Minecraft
const CHUNKS = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, idx) => {
  const row = Math.floor(idx / GRID_SIZE);
  const col = idx % GRID_SIZE;
  const dx = Math.abs(col - CENTER);
  const dy = Math.abs(row - CENTER);
  const dist = Math.max(dx, dy) + Math.hypot(dx, dy) * 0.28;
  const jitter = ((row * 17 + col * 31) % 7) * 1.8;
  const threshold = Math.min(94, Math.round(dist * 12.5 + jitter));
  return { id: idx, row, col, dist, threshold };
});

function getChunkPhase(pct: number, threshold: number, isCenter: boolean) {
  if (pct < threshold) return "empty";
  const delta = pct - threshold;
  if (delta < 8) return "carving";
  if (delta < 17) return "lighting";
  if (isCenter) return "spawn";
  return "loaded";
}

export default function LoadingScreen() {
  const { setLoaderDone } = useWorld();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const alreadyVisited =
      typeof sessionStorage !== "undefined" &&
      sessionStorage.getItem("aj_mc_world_loaded_v2") === "1";

    if (prefersReduced || alreadyVisited) {
      setProgress(100);
      setExiting(true);
      const t = setTimeout(() => {
        setDismissed(true);
        setLoaderDone(true);
      }, 120);
      return () => clearTimeout(t);
    }

    const durationMs = 2000;
    const startTime = performance.now();
    let rafId = 0;
    let exitTimer: ReturnType<typeof setTimeout> | null = null;
    let doneTimer: ReturnType<typeof setTimeout> | null = null;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth ease-out curve so spawn area finishes crisp at 100%
      const eased = 1 - Math.pow(1 - t, 2.1);
      const nextPct = Math.min(100, Math.round(eased * 100));
      setProgress(nextPct);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        try {
          sessionStorage.setItem("aj_mc_world_loaded_v2", "1");
        } catch {
          // ignore storage restrictions
        }
        exitTimer = setTimeout(() => {
          setExiting(true);
        }, 220);
        doneTimer = setTimeout(() => {
          setDismissed(true);
          setLoaderDone(true);
        }, 720);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (exitTimer) clearTimeout(exitTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [setLoaderDone]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem("aj_mc_world_loaded_v2", "1");
    } catch {
      // ignore
    }
    setProgress(100);
    setExiting(true);
    setTimeout(() => {
      setDismissed(true);
      setLoaderDone(true);
    }, 280);
  };

  if (dismissed) return null;

  const currentStage =
    [...STAGE_MESSAGES].reverse().find((s) => progress >= s.minPct) ??
    STAGE_MESSAGES[0];

  return (
    <div
      className={`${styles.overlay} ${exiting ? styles.exiting : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Generating Ashwin Jain portfolio world"
    >
      <div className={styles.dirtPattern} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />

      <div className={styles.worldGenContainer}>
        <p className={styles.stageTitle}>{currentStage.text}</p>

        {/* Iconic Minecraft Chunk Generation Square */}
        <div className={styles.chunkMapFrame} aria-hidden="true">
          <div className={styles.chunkGrid}>
            {CHUNKS.map((chunk) => {
              const isCenter = chunk.row === CENTER && chunk.col === CENTER;
              const phase = getChunkPhase(progress, chunk.threshold, isCenter);
              return (
                <span
                  key={chunk.id}
                  className={`${styles.chunkCell} ${styles[phase]}`}
                />
              );
            })}
          </div>
        </div>

        <p className={styles.percentText}>{progress}%</p>

        <div className={styles.mcBarTrack} aria-hidden="true">
          <div
            className={styles.mcBarFill}
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className={styles.footerRow}>
          <span className={styles.seedLabel}>SEED: ASHWIN-2029 // OVERWORLD</span>
          <button
            type="button"
            className={styles.skipBtn}
            onClick={handleSkip}
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
