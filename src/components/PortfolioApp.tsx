"use client";

import React from "react";
import { WorldProvider } from "@/context/WorldContext";
import { useScrollReveal } from "@/utils/useScrollReveal";
import AdvancementToast from "./AdvancementToast";
import ContactSection from "./ContactSection";
import EducationSection from "./EducationSection";
import ExperienceSection from "./ExperienceSection";
import FirebaseAnalytics from "./FirebaseAnalytics";
import Footer from "./Footer";
import HomeSection from "./HomeSection";
import LoadingScreen from "./LoadingScreen";
import MinecraftBackground from "./MinecraftBackground";
import Navbar from "./Navbar";
import ProjectsSection from "./ProjectsSection";

function PortfolioShell() {
  useScrollReveal();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <LoadingScreen />
      <MinecraftBackground />
      <Navbar />
      <main id="main-content" style={{ position: "relative", zIndex: 10 }}>
        <HomeSection />
        <ProjectsSection />
        <EducationSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      <AdvancementToast />
    </>
  );
}

export default function PortfolioApp() {
  return (
    <WorldProvider>
      <FirebaseAnalytics />
      <PortfolioShell />
    </WorldProvider>
  );
}
