"use client";

import React from "react";
import styles from "./MinecraftBackground.module.scss";

const PARTICLES = [
  { id: 1, x: "8%", y: "18%", size: 4, delay: "0s", tone: "emerald" },
  { id: 2, x: "24%", y: "42%", size: 3, delay: "1.4s", tone: "lime" },
  { id: 3, x: "48%", y: "14%", size: 4, delay: "0.7s", tone: "emerald" },
  { id: 4, x: "72%", y: "28%", size: 3, delay: "2.1s", tone: "cyan" },
  { id: 5, x: "88%", y: "52%", size: 4, delay: "1.1s", tone: "emerald" },
  { id: 6, x: "15%", y: "76%", size: 3, delay: "2.6s", tone: "violet" },
  { id: 7, x: "62%", y: "82%", size: 4, delay: "0.4s", tone: "violet" },
  { id: 8, x: "91%", y: "88%", size: 3, delay: "1.9s", tone: "lime" },
];

export default function MinecraftBackground() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.chunkGrid} />
      <div className={styles.ambientGlowTop} />
      <div className={styles.ambientGlowBottom} />
      <div className={styles.particles}>
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className={`${styles.particle} ${styles[p.tone]}`}
            style={
              {
                left: p.x,
                top: p.y,
                width: `${p.size}px`,
                height: `${p.size}px`,
                "--p-delay": p.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
