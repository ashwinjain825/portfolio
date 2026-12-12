"use client";

import React from "react";
import { Award, Shield, Trophy, Users } from "lucide-react";
import { achievements, experiences } from "@/data/experience";
import styles from "./ExperienceSection.module.scss";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-shell">
      <div className="container">
        <div className="section-header" data-reveal="">
          <span className="section-kicker">
            <Trophy size={14} />
            ADVENTURE LOG // ADVANCEMENTS
          </span>
          <h2 className="section-title">Experience, Leadership & Milestones</h2>
          <p className="section-subtitle">
            Technical community leadership, developer workshops, campus
            coordination, and extracurricular distinctions.
          </p>
        </div>

        <div className={styles.logTimeline}>
          {experiences.map((exp, idx) => (
            <article
              key={exp.id}
              className={styles.logItem}
              data-reveal=""
              style={{ "--reveal-delay": `${idx * 75}ms` } as React.CSSProperties}
            >
              <div className={styles.markerColumn} aria-hidden="true">
                <span className={styles.markerNode}>
                  <Award size={15} />
                </span>
                <span className={styles.markerLine} />
              </div>

              <div className={styles.logCard} data-interactive="card">
                <div className={styles.logMetaRow}>
                  <span className={styles.advancementBadge}>
                    {exp.advancementTitle}
                  </span>
                  <span className={styles.duration}>{exp.duration}</span>
                </div>

                <div className={styles.roleRow}>
                  <div>
                    <h3 className={styles.roleTitle}>{exp.role}</h3>
                    <p className={styles.orgName}>
                      {exp.organization}
                      {exp.meta ? ` · ${exp.meta}` : ""}
                    </p>
                  </div>
                  <span className={styles.impactPill}>
                    <Users size={14} />
                    <span>{exp.impactMetric}</span>
                  </span>
                </div>

                <ul className={styles.respList}>
                  {exp.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Extracurricular & Distinctions */}
        <div className={styles.achievementsBlock} data-reveal="">
          <div className={styles.subHead}>
            <Shield size={17} className={styles.shieldIcon} />
            <h3>Notable Distinctions & Athletics</h3>
          </div>
          <div className={styles.achGrid}>
            {achievements.map((ach) => (
              <article
                key={ach.id}
                data-interactive="card"
                className={styles.achCard}
              >
                <div className={styles.achTop}>
                  <span className={styles.achBadge}>{ach.badge}</span>
                  <span className={styles.achPeriod}>{ach.period}</span>
                </div>
                <h4 className={styles.achTitle}>{ach.title}</h4>
                <p className={styles.achDetail}>{ach.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
