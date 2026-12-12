"use client";

import React from "react";
import { personalInfo } from "@/data/personal";
import { GrassBlockSprite } from "./MinecraftArt";
import styles from "./Footer.module.scss";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <GrassBlockSprite size={20} />
          <p className={styles.name}>{personalInfo.name}</p>
        </div>

        <p className={styles.copyright}>
          © {year} {personalInfo.name}. Crafted in the Overworld.
        </p>
      </div>
    </footer>
  );
}
