"use client";

import React from "react";
import { WorldProvider } from "@/context/WorldContext";
import { useInteractiveBlocks } from "@/utils/useInteractiveBlocks";
import { useScrollReveal } from "@/utils/useScrollReveal";
import AdvancementToast from "./AdvancementToast";
import ContactSection from "./ContactSection";
import CustomCursor from "./CustomCursor";
import EducationSection from "./EducationSection";
import ExperienceSection from "./ExperienceSection";
import FirebaseAnalytics from "./FirebaseAnalytics";
import Footer from "./Footer";
import HomeSection from "./HomeSection";
import LoadingScreen from "./LoadingScreen";
import MinecraftBackground from "./MinecraftBackground";
import Navbar from "./Navbar";
import ProjectsSection from "./ProjectsSection";
import ToolsSection from "./ToolsSection";

function PortfolioShell() {
  useScrollReveal();
  useInteractiveBlocks();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <CustomCursor />
      <LoadingScreen />
      <MinecraftBackground />
      <Navbar />
      <main id="main-content" style={{ position: "relative", zIndex: 10 }}>
        <HomeSection />
        <EducationSection />
        <ToolsSection />
        <ProjectsSection />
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
