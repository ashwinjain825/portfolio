"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDownRight,
  Code2,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Pickaxe,
  RefreshCw,
  Sparkles,
  Terminal,
} from "lucide-react";
import { personalInfo, skillGroups } from "@/data/personal";
import {
  fetchAllCodingProfiles,
  getInitialProfiles,
  type LiveProfileState,
} from "@/utils/codingProfiles";
import { useWorld } from "@/context/WorldContext";
import {
  CreeperSprite,
  EmeraldOreSprite,
  GrassBlockSprite,
} from "./MinecraftArt";
import ManifestoReveal from "./ManifestoReveal";
import styles from "./HomeSection.module.scss";

export default function HomeSection() {
  const { discoverEasterEgg, playSound, discoveredIds } = useWorld();
  const [oreMined, setOreMined] = useState(false);
  const [profiles, setProfiles] = useState<LiveProfileState[]>(() =>
    getInitialProfiles()
  );
  const [syncingProfiles, setSyncingProfiles] = useState(true);

  useEffect(() => {
    let active = true;
    fetchAllCodingProfiles()
      .then((data) => {
        if (active) setProfiles(data);
      })
      .finally(() => {
        if (active) setSyncingProfiles(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleRefreshProfiles = () => {
    playSound("click");
    setSyncingProfiles(true);
    fetchAllCodingProfiles(true)
      .then((data) => setProfiles(data))
      .finally(() => setSyncingProfiles(false));
  };

  const handleMineEmerald = () => {
    playSound("mine");
    setOreMined(true);
    discoverEasterEgg(
      "overworld-emerald",
      "Advancement Made! — World Explorer",
      "Mined the Overworld Emerald Ore in Ashwin's Spawn Chunk.",
      "emerald"
    );
  };

  const quickLinks = [
    {
      label: "GitHub",
      href: "https://github.com/ashwinjain825",
      icon: <Github size={16} />,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ashwinjain825/",
      icon: <Linkedin size={16} />,
    },
    {
      label: "LeetCode",
      href: "https://leetcode.com/u/ashwinjain8253/",
      icon: <Code2 size={16} />,
    },
    {
      label: "CodeChef",
      href: "https://www.codechef.com/users/ashwinjain825",
      icon: <Terminal size={16} />,
    },
    {
      label: "Codeforces",
      href: "https://codeforces.com/profile/ashwinjain825",
      icon: <Terminal size={16} />,
    },
    {
      label: "Email",
      href: `mailto:${personalInfo.email}`,
      icon: <Mail size={16} />,
    },
  ];

  return (
    <section id="home" className={`section-shell ${styles.homeSection}`}>
      <div className="container">
        {/* HERO GRID */}
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <div className={styles.hudBar}>
              <span className={styles.hudDot} aria-hidden="true" />
              <span className={styles.hudStatus}>{personalInfo.hudStatus.active}</span>
              <span className={styles.hudBiome}>{personalInfo.hudStatus.biome}</span>
            </div>

            <h1 className={styles.heroTitle}>
              <span className={styles.greeting}>SPAWN POINT // DEVELOPER WORLD</span>
              {personalInfo.name}
            </h1>

            <p className={styles.heroHeadline}>{personalInfo.headline}</p>

            <p className={styles.heroBio}>{personalInfo.positioning}</p>

            <div className={styles.identityMeta}>
              <span className={styles.metaChip}>
                <GrassBlockSprite size={15} />
                {personalInfo.degree} · {personalInfo.institution} ({personalInfo.batch})
              </span>
              <span className={styles.metaChip}>
                <MapPin size={14} />
                {personalInfo.location.hometown} → {personalInfo.location.campus}
              </span>
            </div>

            <div className={styles.ctaRow}>
              <a
                href="#projects"
                data-interactive="magnetic"
                className={styles.primaryBtn}
                onClick={() => playSound("nav")}
              >
                <span>View Projects</span>
                <ArrowDownRight size={18} />
              </a>
              <a
                href="#contact"
                data-interactive="magnetic"
                className={styles.secondaryBtn}
                onClick={() => playSound("nav")}
              >
                <span>Contact Me</span>
              </a>
              <a
                href={personalInfo.resumeUrl}
                download="Ashwin_Jain_Resume.pdf"
                data-interactive="magnetic"
                className={styles.ghostBtn}
                onClick={() => playSound("click")}
              >
                <Download size={16} />
                <span>Resume PDF</span>
              </a>
            </div>

            <ul className={styles.quickLinks} aria-label="Developer profiles">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      link.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    data-interactive="tile"
                    className={styles.profilePill}
                    onClick={() => playSound("click")}
                  >
                    {link.icon}
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* PLAYER PROFILE CARD */}
          <div className={styles.profileColumn}>
            <div className={styles.playerCard}>
              <div className={styles.playerCardTop}>
                <span className={styles.playerTag}>PLAYER_PROFILE // ID: 825</span>
                <button
                  type="button"
                  className={`${styles.oreButton} ${
                    oreMined || discoveredIds.includes("overworld-emerald")
                      ? styles.oreMined
                      : ""
                  }`}
                  onClick={handleMineEmerald}
                  aria-label="Mine hidden emerald ore block"
                  title="Mine Emerald Ore"
                >
                  <EmeraldOreSprite size={22} />
                  <span className={styles.oreAction}>
                    <Pickaxe size={12} />
                    {oreMined ? "MINED" : "MINE"}
                  </span>
                </button>
              </div>

              <div className={styles.avatarFrame} data-cursor="image">
                <Image
                  src={personalInfo.photoUrl}
                  alt="Ashwin Jain standing at historic stone steps"
                  width={480}
                  height={560}
                  priority
                  className={styles.avatarImg}
                />
                <div className={styles.creeperCompanion} title="Friendly Creeper">
                  <CreeperSprite size={32} />
                </div>
              </div>

              <div className={styles.playerStats}>
                <div className={styles.statCell}>
                  <span className={styles.statLabel}>INSTITUTION</span>
                  <span className={styles.statValue}>IIITDM Kurnool</span>
                </div>
                <div className={styles.statCell}>
                  <span className={styles.statLabel}>TRACK</span>
                  <span className={styles.statValue}>AI & Data Science</span>
                </div>
                <div className={styles.statCell}>
                  <span className={styles.statLabel}>OPEN SOURCE</span>
                  <span className={styles.statValue}>2 PyPI Packages</span>
                </div>
                <div className={styles.statCell}>
                  <span className={styles.statLabel}>FOCUS</span>
                  <span className={styles.statValue}>Systems & CP</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STORY & INTERESTS (Unified inside Home — no separate About section) */}
        <div className={styles.storyGrid} data-reveal="">
          <article className={styles.storyCard} data-interactive="card">
            <div className={styles.cardHeader}>
              <Sparkles size={16} className={styles.accentIcon} />
              <h2>Engineering Mindset & Journey</h2>
            </div>
            <div className={styles.storyBody}>
              {personalInfo.introParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </article>

          <aside className={styles.interestsCard} data-interactive="card">
            <div className={styles.cardHeader}>
              <Terminal size={16} className={styles.accentIcon} />
              <h2>Core Technical Domains</h2>
            </div>
            <ul className={styles.interestTags}>
              {personalInfo.interests.map((interest) => (
                <li key={interest} className={styles.interestTag}>
                  {interest}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {/* SCROLL-ILLUMINATED PHILOSOPHY STRIP */}
        <ManifestoReveal />

        {/* COMPETITIVE PROGRAMMING SNAPSHOT */}
        <div className={styles.subBlock} data-reveal="">
          <div className={styles.subHeaderRow}>
            <div className={styles.subHeader}>
              <span className="section-kicker">ARENA_STATS // COMPETITIVE PROGRAMMING</span>
              <h2 className={styles.subTitle}>Problem Solving & Coding Profiles</h2>
            </div>
            <button
              type="button"
              className={styles.refreshBtn}
              onClick={handleRefreshProfiles}
              disabled={syncingProfiles}
              aria-label="Refresh live coding profile statistics"
            >
              <RefreshCw
                size={14}
                className={syncingProfiles ? styles.spinning : undefined}
              />
              <span>{syncingProfiles ? "Syncing APIs..." : "Refresh Live"}</span>
            </button>
          </div>

          <div className={styles.cpGrid}>
            {profiles.map((cp) => (
              <a
                key={cp.id}
                href={cp.url}
                target="_blank"
                rel="noopener noreferrer"
                data-interactive="card"
                className={styles.cpCard}
                onClick={() => playSound("card")}
              >
                <div className={styles.cpTop}>
                  <span className={styles.cpPlatform}>{cp.platform}</span>
                  <div className={styles.cpTopRight}>
                    <span
                      className={`${styles.livePill} ${
                        cp.isLive ? styles.isLive : ""
                      }`}
                    >
                      {cp.isLive ? "LIVE" : "BASE"}
                    </span>
                    <ExternalLink size={15} className={styles.cpArrow} />
                  </div>
                </div>
                <div className={styles.cpMetric}>
                  <span className={styles.cpRating}>{cp.rating}</span>
                  <span className={styles.cpBadge}>{cp.rankOrBadge}</span>
                </div>
                <p className={styles.cpDetail}>{cp.detail}</p>
                <span className={styles.cpSnapshot}>{cp.snapshotNote}</span>
              </a>
            ))}
          </div>
        </div>

        {/* TECHNICAL INVENTORY / SKILLS */}
        <div className={styles.subBlock} data-reveal="">
          <div className={styles.subHeader}>
            <span className="section-kicker">INVENTORY_SLOTS // TECHNICAL STACK</span>
            <h2 className={styles.subTitle}>Tools, Languages & Systems</h2>
          </div>

          <div className={styles.skillsGrid}>
            {skillGroups.map((group) => (
              <div
                key={group.id}
                data-interactive="card"
                className={styles.skillCard}
              >
                <div className={styles.skillTop}>
                  <span className={styles.skillCode}>{group.minecraftLabel}</span>
                  <h3>{group.title}</h3>
                </div>
                <ul className={styles.skillList}>
                  {group.items.map((item) => (
                    <li key={item} className={styles.skillSlot}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
