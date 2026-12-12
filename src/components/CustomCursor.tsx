"use client";

import React, { useEffect, useRef } from "react";
import { useWorld } from "@/context/WorldContext";
import styles from "./CustomCursor.module.scss";

type CursorState =
  | "default"
  | "link"
  | "button"
  | "project"
  | "image"
  | "text"
  | "drag"
  | "disabled";

function resolveCursorTarget(target: EventTarget | null): {
  state: CursorState;
  interactiveEl: Element | null;
} {
  if (!(target instanceof Element)) {
    return { state: "default", interactiveEl: null };
  }

  const disabledEl = target.closest(
    '[disabled], [aria-disabled="true"], [data-cursor="disabled"]'
  );
  if (disabledEl) {
    return { state: "disabled", interactiveEl: disabledEl };
  }

  const customTagged = target.closest("[data-cursor]");
  if (customTagged) {
    const tag = customTagged.getAttribute("data-cursor") as CursorState | null;
    if (tag) return { state: tag, interactiveEl: customTagged };
  }

  const textInput = target.closest(
    'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]'
  );
  if (textInput) {
    return { state: "text", interactiveEl: textInput };
  }

  const draggable = target.closest('[draggable="true"]');
  if (draggable) {
    return { state: "drag", interactiveEl: draggable };
  }

  const btn = target.closest('button, [role="button"], [data-interactive="magnetic"]');
  if (btn) {
    return { state: "button", interactiveEl: btn };
  }

  const link = target.closest("a[href]");
  if (link) {
    return { state: "link", interactiveEl: link };
  }

  const project = target.closest('[data-interactive="project"]');
  if (project) {
    return { state: "project", interactiveEl: project };
  }

  const textBlock = target.closest("p, h1, h2, h3, h4, li, code, pre");
  if (textBlock && window.getSelection()?.toString()) {
    return { state: "text", interactiveEl: null };
  }

  return { state: "default", interactiveEl: null };
}

export default function CustomCursor() {
  const { playSound } = useWorld();
  const playSoundRef = useRef(playSound);
  playSoundRef.current = playSound;

  const rootRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    if (!finePointer.matches) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const rootEl = rootRef.current;
    const coreEl = coreRef.current;
    const frameEl = frameRef.current;
    const labelEl = labelRef.current;
    const rippleEl = rippleRef.current;
    if (!rootEl || !coreEl || !frameEl || !labelEl || !rippleEl) return;

    let mouseX = -200;
    let mouseY = -200;
    let frameX = -200;
    let frameY = -200;
    let visible = false;
    let isPointerDown = false;
    let currentState: CursorState = "default";
    let lastHoveredInteractive: Element | null = null;
    let scrollTimer: ReturnType<typeof setTimeout> | null = null;
    let rafId = 0;

    const setLabelText = (state: CursorState) => {
      if (state === "project") labelEl.textContent = "CRAFT";
      else if (state === "image") labelEl.textContent = "VIEW";
      else if (state === "drag") labelEl.textContent = "DRAG";
      else labelEl.textContent = "";
    };

    const activateCursor = () => {
      if (!visible) {
        visible = true;
        rootEl.dataset.visible = "true";
        document.documentElement.classList.add("custom-cursor-active");
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      mouseX = e.clientX;
      mouseY = e.clientY;
      activateCursor();

      const { state, interactiveEl } = resolveCursorTarget(e.target);

      const effectiveState: CursorState =
        isPointerDown && state === "default" ? "drag" : state;

      if (effectiveState !== currentState) {
        currentState = effectiveState;
        rootEl.dataset.state = effectiveState;
        setLabelText(effectiveState);
      }

      if (interactiveEl && interactiveEl !== lastHoveredInteractive) {
        lastHoveredInteractive = interactiveEl;
        if (effectiveState !== "disabled" && effectiveState !== "text") {
          playSoundRef.current("hover");
        }
      } else if (!interactiveEl) {
        lastHoveredInteractive = null;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      isPointerDown = true;
      rootEl.dataset.clicking = "true";

      rippleEl.style.left = `${e.clientX}px`;
      rippleEl.style.top = `${e.clientY}px`;
      rippleEl.classList.remove(styles.rippleActive);
      // Restart CSS ripple animation cleanly
      void rippleEl.offsetWidth;
      rippleEl.classList.add(styles.rippleActive);
    };

    const handlePointerUp = () => {
      isPointerDown = false;
      delete rootEl.dataset.clicking;
    };

    const handleWheel = () => {
      if (!visible) return;
      rootEl.dataset.scrolling = "true";
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        delete rootEl.dataset.scrolling;
      }, 180);
    };

    const handleWindowLeave = () => {
      visible = false;
      delete rootEl.dataset.visible;
      document.documentElement.classList.remove("custom-cursor-active");
    };

    const handlePointerMediaChange = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        handleWindowLeave();
      }
    };

    const animate = () => {
      const ease = prefersReduced.matches ? 1 : 0.22;
      frameX += (mouseX - frameX) * ease;
      frameY += (mouseY - frameY) * ease;

      coreEl.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      frameEl.style.transform = `translate3d(${frameX}px, ${frameY}px, 0)`;

      // Feed background cursor aura without duplicating listeners
      document.documentElement.style.setProperty("--cursor-x", `${mouseX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${mouseY}px`);

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleWindowLeave);
    finePointer.addEventListener("change", handlePointerMediaChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (scrollTimer) clearTimeout(scrollTimer);
      document.documentElement.classList.remove("custom-cursor-active");
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("wheel", handleWheel);
      document.documentElement.removeEventListener("mouseleave", handleWindowLeave);
      finePointer.removeEventListener("change", handlePointerMediaChange);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={styles.cursorLayer}
      data-state="default"
      aria-hidden="true"
    >
      <span ref={rippleRef} className={styles.clickRipple} />
      <div ref={frameRef} className={styles.outerFrame}>
        <span className={styles.cornerTL} />
        <span className={styles.cornerTR} />
        <span className={styles.cornerBL} />
        <span className={styles.cornerBR} />
        <span ref={labelRef} className={styles.stateLabel} />
      </div>
      <div ref={coreRef} className={styles.innerCore} />
    </div>
  );
}
