"use client";

import { useEffect } from "react";

export function useScrollReveal(): void {
  useEffect(() => {
    const root = document.documentElement;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        el.setAttribute("data-reveal", "visible");
      });
      return;
    }

    root.classList.add("js-reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const observeAll = () => {
      document
        .querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal="visible"])')
        .forEach((el) => observer.observe(el));
    };

    observeAll();

    return () => {
      observer.disconnect();
    };
  }, []);
}
