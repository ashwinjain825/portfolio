"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Package,
  Sparkles,
} from "lucide-react";
import {
  ProjectCategory,
  ProjectItem,
  projectCategories,
  projects,
} from "@/data/projects";
import { useWorld } from "@/context/WorldContext";
import { CraftingTableSprite } from "./MinecraftArt";
import styles from "./ProjectsSection.module.scss";

function ProjectBlueprint({ project }: { project: ProjectItem }) {
  return (
    <div
      className={`${styles.blueprint} ${styles[project.accentTone]}`}
      aria-hidden="true"
    >
      <div className={styles.blueprintGrid} />
      <div className={styles.blueprintMeta}>
        <span className={styles.slotCode}>{project.slotCode}</span>
        <span className={styles.categoryTag}>{project.category}</span>
      </div>
      <div className={styles.blueprintCenter}>
        {project.id === "from4" && (
          <div className={styles.grid36}>
            {Array.from({ length: 9 }).map((_, idx) => (
              <span
                key={idx}
                className={idx === 4 ? styles.gridCellActive : styles.gridCell}
              />
            ))}
          </div>
        )}
        {project.id === "syncswitch" && (
          <div className={styles.circuitNodes}>
            <span>PHY</span>
            <span className={styles.nodeLine} />
            <span className={styles.nodeCore}>ESP32</span>
            <span className={styles.nodeLine} />
            <span>CLOUD</span>
          </div>
        )}
        {project.id === "ur1ens" && (
          <div className={styles.telemetryBar}>
            <span>HEX_ID</span>
            <span>&lt;50ms</span>
            <span>15+ TELEMETRY</span>
          </div>
        )}
        {project.id === "bigcalc" && (
          <div className={styles.mathGlyph}>
            <span>Σ xⁿ/n!</span>
            <span>det(A)</span>
            <span>13 UNITS</span>
          </div>
        )}
        {project.id === "seekerkit" && (
          <div className={styles.graphMini}>
            <span className={styles.gNode}>S</span>
            <span className={styles.gEdge} />
            <span className={styles.gNode}>h(n)</span>
            <span className={styles.gEdge} />
            <span className={styles.gNodeActive}>G</span>
          </div>
        )}
        {project.id === "visualdraw" && (
          <div className={styles.pixelCanvasMini}>
            {Array.from({ length: 12 }).map((_, idx) => (
              <span
                key={idx}
                className={
                  [1, 2, 5, 6, 9, 10].includes(idx)
                    ? styles.pixelOn
                    : styles.pixelOff
                }
              />
            ))}
          </div>
        )}
        {project.id === "egg-engine" && (
          <div className={styles.logicGateMini}>
            <span>(A ∧ B)</span>
            <span>→</span>
            <span>K-MAP · SOP</span>
          </div>
        )}
        {project.id === "mess-portal" && (
          <div className={styles.telemetryBar}>
            <span>MESS A/B</span>
            <span>SYNC</span>
            <span>FIRESTORE</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const { playSound } = useWorld();

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter(
          (p) =>
            p.category === selectedCategory ||
            p.tags.includes(selectedCategory)
        );

  return (
    <section id="projects" className="section-shell">
      <div className="container">
        <div className="section-header" data-reveal="">
          <span className="section-kicker">
            <CraftingTableSprite size={15} />
            WORKSHOP // CRAFTING BENCH
          </span>
          <h2 className="section-title">Crafted Projects & Open Source</h2>
          <p className="section-subtitle">
            Systems, Python packages, hardware integrations, and interactive web
            applications engineered from first principles.
          </p>
        </div>

        {/* Category Filter */}
        <div
          className={styles.filterBar}
          role="group"
          aria-label="Filter projects by category"
          data-reveal=""
        >
          {projectCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                data-interactive="tile"
                className={`${styles.filterBtn} ${active ? styles.active : ""}`}
                aria-pressed={active}
                onClick={() => {
                  playSound("click");
                  setSelectedCategory(cat);
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className={styles.grid}>
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              data-interactive="project"
              data-cursor="project"
              className={`${styles.card} ${
                project.featured ? styles.featured : ""
              }`}
              style={{ "--reveal-delay": `${(idx % 3) * 60}ms` } as React.CSSProperties}
            >
              <ProjectBlueprint project={project} />

              <div className={styles.cardBody}>
                <div className={styles.titleRow}>
                  <div>
                    <h3 className={styles.projectName}>{project.name}</h3>
                    <p className={styles.projectSub}>{project.subtitle}</p>
                  </div>
                  {project.featured && (
                    <span className={styles.featuredBadge}>
                      <Sparkles size={12} />
                      FEATURED
                    </span>
                  )}
                </div>

                <div className={styles.statusLine}>
                  <span className={styles.statusDot} aria-hidden="true" />
                  <span>{project.status}</span>
                </div>

                <div className={styles.narrative}>
                  <p>
                    <strong>Problem:</strong> {project.problem}
                  </p>
                  <p>
                    <strong>Engineering:</strong> {project.solution}
                  </p>
                </div>

                <ul className={styles.highlights}>
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={14} className={styles.checkIcon} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className={styles.techList} aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <li key={tech} className={styles.techTag}>
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className={styles.cardLinks}>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.linkBtn}
                      onClick={() => playSound("card")}
                    >
                      <FolderGit2 size={15} />
                      <span>GitHub</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.linkBtn} ${styles.primaryLink}`}
                      onClick={() => playSound("card")}
                    >
                      <ExternalLink size={15} />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.pypiUrl && (
                    <a
                      href={project.pypiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.linkBtn} ${styles.primaryLink}`}
                      onClick={() => playSound("card")}
                    >
                      <Package size={15} />
                      <span>PyPI Package</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
