"use client";

import React from "react";
import { BookOpen, GraduationCap, MapPin, Pickaxe } from "lucide-react";
import {
  educationList,
  learningFocus,
  relevantCoursework,
} from "@/data/education";
import { useWorld } from "@/context/WorldContext";
import { DiamondOreSprite, EnchantBookSprite } from "./MinecraftArt";
import styles from "./EducationSection.module.scss";

export default function EducationSection() {
  const { discoverEasterEgg, playSound, discoveredIds } = useWorld();
  const diamondFound = discoveredIds.includes("library-diamond");

  const handleMineDiamond = () => {
    playSound("mine");
    discoverEasterEgg(
      "library-diamond",
      "Advancement Made! — Diamonds of Knowledge",
      "Discovered the hidden Diamond Ore inside the Enchantment Library.",
      "cyan"
    );
  };

  return (
    <section id="education" className="section-shell">
      <div className="container">
        <div className={styles.headerRow} data-reveal="">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-kicker">
              <EnchantBookSprite size={15} />
              KNOWLEDGE LIBRARY // ENCHANTMENT TABLE
            </span>
            <h2 className="section-title">Education & Academic Foundations</h2>
            <p className="section-subtitle">
              Formal academic milestones in Artificial Intelligence, Data
              Science, and core mathematical sciences.
            </p>
          </div>

          <button
            type="button"
            className={`${styles.diamondOreBtn} ${
              diamondFound ? styles.found : ""
            }`}
            onClick={handleMineDiamond}
            aria-label="Inspect hidden diamond ore block"
            title="Mine Diamond Ore"
          >
            <DiamondOreSprite size={24} />
            <span className={styles.oreLabel}>
              <Pickaxe size={12} />
              {diamondFound ? "DIAMOND FOUND" : "ORE VEIN"}
            </span>
          </button>
        </div>

        <div className={styles.timeline}>
          {educationList.map((edu, index) => (
            <article
              key={edu.id}
              data-interactive="card"
              className={styles.eduCard}
              data-reveal=""
              style={{ "--reveal-delay": `${index * 70}ms` } as React.CSSProperties}
            >
              <div className={styles.cardTop}>
                <span className={styles.levelBadge}>{edu.levelBadge}</span>
                <span className={styles.duration}>{edu.duration}</span>
              </div>

              <div className={styles.cardMain}>
                <div className={styles.titleBlock}>
                  <h3 className={styles.institution}>
                    <GraduationCap size={20} className={styles.capIcon} />
                    <span>{edu.institution}</span>
                  </h3>
                  <p className={styles.degree}>
                    {edu.degree}
                    {edu.specialization ? ` · ${edu.specialization}` : ""}
                  </p>
                  <p className={styles.location}>
                    <MapPin size={14} />
                    <span>{edu.location}</span>
                  </p>
                </div>

                <div className={styles.perfBox}>
                  <span className={styles.perfLabel}>{edu.performanceLabel}</span>
                  <span className={styles.perfValue}>{edu.performanceValue}</span>
                  <div className={styles.xpMeter} aria-hidden="true">
                    <div
                      className={styles.xpMeterFill}
                      style={{ width: `${edu.xpPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {edu.semesterResults && edu.semesterResults.length > 0 && (
                <div
                  tabIndex={0}
                  role="region"
                  aria-labelledby={`${edu.id}-results-caption`}
                  className={styles.resultsWrapper}
                >
                  <table className={styles.resultsTable}>
                    <caption
                      id={`${edu.id}-results-caption`}
                      className={styles.resultsCaption}
                    >
                      Semester Wise Result
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Semester</th>
                        <th scope="col">SG (SGPA)</th>
                        <th scope="col">CG (CGPA)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {edu.semesterResults.map((res, resIdx) => {
                        const isLatest =
                          resIdx === edu.semesterResults!.length - 1;
                        return (
                          <tr
                            key={res.semester}
                            className={isLatest ? styles.latestRow : undefined}
                          >
                            <th scope="row">{res.semester}</th>
                            <td>{res.sg}</td>
                            <td>
                              <span className={styles.cgCell}>
                                <span>{res.cg}</span>
                                {isLatest && (
                                  <span className={styles.latestBadge}>
                                    LATEST
                                  </span>
                                )}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              <ul className={styles.highlights}>
                {edu.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Coursework & Continuous Learning */}
        <div className={styles.libraryGrid} data-reveal="">
          <div className={styles.courseworkPanel} data-interactive="card">
            <div className={styles.panelHead}>
              <BookOpen size={17} className={styles.panelIcon} />
              <h3>Relevant Academic Coursework</h3>
            </div>
            <div className={styles.courseGrid}>
              {relevantCoursework.map((course) => (
                <div
                  key={course.code}
                  data-interactive="tile"
                  className={styles.courseCard}
                >
                  <span className={styles.courseCode}>{course.code}</span>
                  <span className={styles.courseTitle}>{course.title}</span>
                  <span className={styles.courseDomain}>{course.domain}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className={styles.learningPanel} data-interactive="card">
            <div className={styles.panelHead}>
              <EnchantBookSprite size={20} />
              <h3>{learningFocus.title}</h3>
            </div>
            <p className={styles.learningDesc}>{learningFocus.description}</p>
            <ul className={styles.topicList}>
              {learningFocus.topics.map((topic) => (
                <li key={topic} className={styles.topicChip}>
                  {topic}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
