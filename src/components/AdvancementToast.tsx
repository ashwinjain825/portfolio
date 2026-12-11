"use client";

import React from "react";
import { X } from "lucide-react";
import { useWorld } from "@/context/WorldContext";
import {
  DiamondOreSprite,
  EmeraldOreSprite,
  EndEyeSprite,
} from "./MinecraftArt";
import styles from "./AdvancementToast.module.scss";

export default function AdvancementToast() {
  const { activeToast, dismissToast } = useWorld();

  if (!activeToast) return null;

  return (
    <aside
      className={`${styles.toast} ${styles[activeToast.tone]}`}
      role="status"
      aria-live="polite"
    >
      <div className={styles.iconBox}>
        {activeToast.tone === "cyan" ? (
          <DiamondOreSprite size={26} />
        ) : activeToast.tone === "violet" ? (
          <EndEyeSprite size={26} />
        ) : (
          <EmeraldOreSprite size={26} />
        )}
      </div>
      <div className={styles.copy}>
        <span className={styles.title}>{activeToast.title}</span>
        <span className={styles.subtitle}>{activeToast.subtitle}</span>
      </div>
      <button
        type="button"
        className={styles.closeBtn}
        onClick={dismissToast}
        aria-label="Dismiss advancement notification"
      >
        <X size={14} />
      </button>
    </aside>
  );
}
