"use client";

import { useEffect } from "react";

export function useInteractiveBlocks(): void {
  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer) return;

    let activeEl: HTMLElement | null = null;
    let rafId = 0;
    let pendingEvent: { el: HTMLElement; clientX: number; clientY: number } | null =
      null;

    const resetElement = (el: HTMLElement) => {
      el.style.removeProperty("--tilt-x");
      el.style.removeProperty("--tilt-y");
      el.style.removeProperty("--mag-x");
      el.style.removeProperty("--mag-y");
      delete el.dataset.hovered;
    };

    const flush = () => {
      rafId = 0;
      if (!pendingEvent) return;
      const { el, clientX, clientY } = pendingEvent;
      pendingEvent = null;

      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const nx = (x / rect.width) * 2 - 1; // -1..1
      const ny = (y / rect.height) * 2 - 1; // -1..1

      el.style.setProperty("--mx", `${x.toFixed(1)}px`);
      el.style.setProperty("--my", `${y.toFixed(1)}px`);
      el.dataset.hovered = "true";

      if (reducedMotion) return;

      const mode = el.getAttribute("data-interactive");
      if (mode === "project") {
        const maxTilt = 2.4;
        el.style.setProperty("--tilt-x", `${(nx * maxTilt).toFixed(2)}deg`);
        el.style.setProperty("--tilt-y", `${(-ny * maxTilt).toFixed(2)}deg`);
      } else if (mode === "magnetic") {
        el.style.setProperty("--mag-x", `${(nx * 4.5).toFixed(2)}px`);
        el.style.setProperty("--mag-y", `${(ny * 3.5).toFixed(2)}px`);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const target =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>("[data-interactive]")
          : null;

      if (activeEl && activeEl !== target) {
        resetElement(activeEl);
      }
      activeEl = target;

      if (!target) return;
      pendingEvent = { el: target, clientX: e.clientX, clientY: e.clientY };
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const handlePointerOut = (e: PointerEvent) => {
      if (!activeEl) return;
      if (
        e.relatedTarget instanceof Node &&
        activeEl.contains(e.relatedTarget)
      ) {
        return;
      }
      resetElement(activeEl);
      activeEl = null;
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerout", handlePointerOut, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (activeEl) resetElement(activeEl);
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerout", handlePointerOut);
    };
  }, []);
}
