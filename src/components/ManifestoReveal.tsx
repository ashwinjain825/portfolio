"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./ManifestoReveal.module.scss";

const MANIFESTO_WORDS = [
  "Every",
  "system",
  "I",
  "build",
  "starts",
  "from",
  "first",
  "principles—",
  "whether",
  "partitioning",
  "India",
  "into",
  "10m",
  "grids,",
  "implementing",
  "Taylor",
  "series",
  "without",
  "dependencies,",
  "or",
  "wiring",
  "triple-redundant",
  "ESP32",
  "hardware.",
];

export default function ManifestoReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [litRatio, setLitRatio] = useState(0.25);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setLitRatio(1);
      return;
    }

    const updateProgress = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.88;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.min(1, Math.max(0.12, raw));
      setLitRatio(clamped);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const litCount = Math.round(litRatio * MANIFESTO_WORDS.length);

  return (
    <div ref={containerRef} className={styles.manifestoBox}>
      <span className={styles.kicker}>BUILD_PHILOSOPHY // FIRST PRINCIPLES</span>
      <p className={styles.text}>
        {MANIFESTO_WORDS.map((word, idx) => {
          const isLit = idx < litCount;
          const isAccent = [
            "first",
            "principles—",
            "10m",
            "Taylor",
            "ESP32",
          ].includes(word);
          return (
            <span
              key={idx}
              className={`${styles.word} ${isLit ? styles.lit : ""} ${
                isAccent && isLit ? styles.accent : ""
              }`}
            >
              {word}{" "}
            </span>
          );
        })}
      </p>
      <div className={styles.tagsRow} aria-label="Core engineering traits">
        <span>/PURE PYTHON</span>
        <span>/GEOSPATIAL GRIDS</span>
        <span>/ESP32 IOT</span>
        <span>/COMPETITIVE PROGRAMMING</span>
        <span>/OPEN SOURCE</span>
      </div>
    </div>
  );
}
