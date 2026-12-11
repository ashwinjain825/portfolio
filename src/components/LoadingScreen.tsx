"use client";

import React, { useEffect, useState } from "react";
import { useWorld } from "@/context/WorldContext";
import { CreeperSprite, GrassBlockSprite } from "./MinecraftArt";
import styles from "./LoadingScreen.module.scss";

const LOAD_STAGES = [
  { pct: 18, msg: "Generating World..." },
  { pct: 42, msg: "Loading Chunks..." },
  { pct: 68, msg: "Building Terrain..." },
  { pct: 88, msg: "Preparing Inventory..." },
  { pct: 100, msg: "Entering Ashwin's World..." },
];

// 5x5 voxel terrain assembly map (0 = empty, 1 = stone, 2 = grass, 3 = diamond/emerald)
const VOXEL_GRID = [
  0, 0, 2, 0, 0,
  0, 2, 2, 2, 0,
  2, 1, 3, 1, 2,
  1, 1, 1, 1, 1,
  1, 3, 1, 1, 1,
];

export default function LoadingScreen() {
  const { setLoaderDone } = useWorld();
  const [stageIdx, setStageIdx] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const alreadyVisited =
      typeof sessionStorage !== "undefined" &&
      sessionStorage.getItem("aj_world_loaded") === "1";

    if (prefersReduced || alreadyVisited) {
      setStageIdx(LOAD_STAGES.length - 1);
      setExiting(true);
      const t = setTimeout(() => {
        setDismissed(true);
        setLoaderDone(true);
      }, 120);
      return () => clearTimeout(t);
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    const timings = [160, 380, 650, 940, 1220];

    timings.forEach((ms, idx) => {
      timers.push(
        setTimeout(() => {
          setStageIdx(idx);
        }, ms)
      );
    });

    timers.push(
      setTimeout(() => {
        setExiting(true);
        try {
          sessionStorage.setItem("aj_world_loaded", "1");
        } catch {
          // ignore storage restrictions
        }
      }, 1520)
    );

    timers.push(
      setTimeout(() => {
        setDismissed(true);
        setLoaderDone(true);
      }, 2050)
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [setLoaderDone]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem("aj_world_loaded", "1");
    } catch {
      // ignore
    }
    setExiting(true);
    setTimeout(() => {
      setDismissed(true);
      setLoaderDone(true);
    }, 320);
  };

  if (dismissed) return null;

  const currentStage = LOAD_STAGES[stageIdx] ?? LOAD_STAGES[0];

  return (
    <div
      className={`${styles.overlay} ${exiting ? styles.exiting : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Ashwin Jain portfolio world"
    >
      <div className={styles.gridBackdrop} aria-hidden="true" />

      <div className={styles.centerCard}>
        <div className={styles.headerRow}>
          <GrassBlockSprite size={20} />
          <span className={styles.worldTag}>SEED: ASHWIN-2029 // OVERWORLD</span>
        </div>

        <div className={styles.terrainAssembly} aria-hidden="true">
          {VOXEL_GRID.map((cell, i) => {
            const threshold = (i % 5) * 18;
            const visible = cell !== 0 && currentStage.pct >= threshold;
            const cellClass =
              cell === 2
                ? styles.grassCell
                : cell === 3
                ? styles.oreCell
                : cell === 1
                ? styles.stoneCell
                : styles.emptyCell;

            return (
              <span
                key={i}
                className={`${styles.voxel} ${cellClass} ${
                  visible ? styles.voxelVisible : ""
                }`}
                style={{ transitionDelay: `${(i % 5) * 35}ms` }}
              />
            );
          })}
          <div className={styles.creeperPeek}>
            <CreeperSprite size={28} />
          </div>
        </div>

        <div className={styles.statusBlock}>
          <p className={styles.stageMsg}>{currentStage.msg}</p>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${currentStage.pct}%` }}
            />
          </div>
          <div className={styles.metaRow}>
            <span className={styles.pctText}>{currentStage.pct}%</span>
            <button
              type="button"
              className={styles.skipBtn}
              onClick={handleSkip}
            >
              Skip Intro →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
