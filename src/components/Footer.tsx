"use client";

import React from "react";
import { personalInfo } from "@/data/personal";
import { socialLinks } from "@/data/socialLinks";
import { GrassBlockSprite } from "./MinecraftArt";
import styles from "./Footer.module.scss";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <GrassBlockSprite size={20} />
          <div>
            <p className={styles.name}>{personalInfo.name}</p>
            <p className={styles.note}>
              B.Tech AI & Data Science · IIITDM Kurnool · Built with Next.js,
              TypeScript & SCSS Modules
            </p>
          </div>
        </div>

        <nav className={styles.links} aria-label="Footer social links">
          {socialLinks
            .filter((s) =>
              ["github", "linkedin", "pypi", "leetcode", "email"].includes(s.id)
            )
            .map((s) => (
              <a
                key={s.id}
                href={s.url}
                target={s.id === "email" ? undefined : "_blank"}
                rel={s.id === "email" ? undefined : "noopener noreferrer"}
                className={styles.link}
              >
                {s.label}
              </a>
            ))}
        </nav>

        <p className={styles.copyright}>
          © {year} {personalInfo.name}. Crafted in the Overworld.
        </p>
      </div>
    </footer>
  );
}
