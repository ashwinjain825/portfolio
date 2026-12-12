"use client";

import React from "react";
import styles from "./MinecraftBackground.module.scss";

const PARTICLES = [
  { id: 1, x: "6%", size: 4, duration: "22s", delay: "-4s", tone: "emerald" },
  { id: 2, x: "14%", size: 3, duration: "28s", delay: "-15s", tone: "lime" },
  { id: 3, x: "23%", size: 5, duration: "25s", delay: "-9s", tone: "emerald" },
  { id: 4, x: "34%", size: 3, duration: "31s", delay: "-21s", tone: "cyan" },
  { id: 5, x: "45%", size: 4, duration: "24s", delay: "-2s", tone: "emerald" },
  { id: 6, x: "56%", size: 3, duration: "29s", delay: "-17s", tone: "violet" },
  { id: 7, x: "66%", size: 4, duration: "26s", delay: "-11s", tone: "lime" },
  { id: 8, x: "74%", size: 5, duration: "33s", delay: "-25s", tone: "cyan" },
  { id: 9, x: "83%", size: 3, duration: "23s", delay: "-6s", tone: "emerald" },
  { id: 10, x: "92%", size: 4, duration: "27s", delay: "-14s", tone: "violet" },
  { id: 11, x: "29%", size: 3, duration: "30s", delay: "-19s", tone: "lime" },
  { id: 12, x: "61%", size: 3, duration: "21s", delay: "-8s", tone: "emerald" },
];

export default function MinecraftBackground() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.chunkGrid} />
      <div className={styles.ambientGlowTop} />
      <div className={styles.ambientGlowMid} />
      <div className={styles.ambientGlowBottom} />
      <div className={styles.lightTrailOne} />
      <div className={styles.lightTrailTwo} />
      <div className={styles.cursorAura} />
      <div className={styles.particles}>
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className={`${styles.particle} ${styles[p.tone]}`}
            style={
              {
                left: p.x,
                width: `${p.size}px`,
                height: `${p.size}px`,
                "--p-duration": p.duration,
                "--p-delay": p.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
