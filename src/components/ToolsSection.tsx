"use client";

import React from "react";
import { skillGroups } from "@/data/personal";
import styles from "./ToolsSection.module.scss";

export default function ToolsSection() {
  return (
    <section id="tools" className="section-shell">
      <div className="container">
        <div className={styles.subBlock} data-reveal="">
          <div className={styles.subHeader}>
            <span className="section-kicker">
              INVENTORY_SLOTS // TECHNICAL STACK
            </span>
            <h2 className="section-title">Tools, Languages & Systems</h2>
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
