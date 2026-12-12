"use client";

import React, { useEffect, useState } from "react";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { SectionId, useWorld } from "@/context/WorldContext";
import { GrassBlockSprite } from "./MinecraftArt";
import styles from "./Navbar.module.scss";

const NAV_ITEMS: { id: SectionId; label: string; coord: string }[] = [
  { id: "home", label: "Home", coord: "01" },
  { id: "projects", label: "Projects", coord: "02" },
  { id: "education", label: "Education", coord: "03" },
  { id: "experience", label: "Experience", coord: "04" },
  { id: "contact", label: "Contact", coord: "05" },
];

export default function Navbar() {
  const {
    activeSection,
    scrollProgress,
    soundEnabled,
    toggleSound,
    playSound,
    discoveredIds,
  } = useWorld();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = () => {
    playSound("nav");
    setMobileOpen(false);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.xpTrack} aria-hidden="true">
        <div
          className={styles.xpFill}
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      <div className={`container ${styles.inner}`}>
        <a
          href="#home"
          className={styles.brand}
          onClick={handleNavClick}
          aria-label="Ashwin Jain — Back to top"
        >
          <span className={styles.brandBlock}>
            <GrassBlockSprite size={24} />
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>Ashwin Jain</span>
            <span className={styles.brandCoords}>
              XYZ: 25 / {Math.round(64 + scrollProgress * 0.6)} / 2029
            </span>
          </span>
        </a>

        <nav className={styles.desktopNav} aria-label="Primary">
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    data-interactive="tile"
                    className={`${styles.navLink} ${
                      isActive ? styles.active : ""
                    }`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={handleNavClick}
                  >
                    <span className={styles.navIndex} aria-hidden="true">
                      {item.coord}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          {discoveredIds.length > 0 && (
            <span
              className={styles.oreBadge}
              title="Discovered world secrets"
              aria-label={`${discoveredIds.length} of 3 world secrets found`}
            >
              {discoveredIds.length}/3 ORES
            </span>
          )}

          <button
            type="button"
            className={styles.soundBtn}
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={
              soundEnabled
                ? "Disable sound effects"
                : "Enable subtle sound effects"
            }
            title={soundEnabled ? "Sound: ON" : "Sound: OFF"}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span className={styles.soundLabel}>
              {soundEnabled ? "SFX ON" : "SFX OFF"}
            </span>
          </button>

          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => {
              playSound("click");
              setMobileOpen((v) => !v);
            }}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          className={styles.mobileDrawer}
          aria-label="Mobile"
        >
          <ul className={styles.mobileList}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`${styles.mobileLink} ${
                      isActive ? styles.active : ""
                    }`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={handleNavClick}
                  >
                    <span className={styles.navIndex} aria-hidden="true">
                      {item.coord}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
