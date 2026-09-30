"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Only run Lenis on devices with a mouse/trackpad pointer; touch screens use native momentum scroll
    if (typeof window === "undefined") return;
    const isTouch = !window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (isTouch || prefersReducedMotion) return;

    let lenis: Lenis | null = null;
    let animationFrameId: number;
    let handlePointerDown: ((e: PointerEvent) => void) | null = null;
    let handleAnchorClick: ((e: MouseEvent) => void) | null = null;

    const initLenis = () => {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.0,
      });

      // Expose to window so modals/overlays can freeze background scrolling
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

      function raf(time: number) {
        if (lenis) {
          lenis.raf(time);
          animationFrameId = requestAnimationFrame(raf);
        }
      }

      animationFrameId = requestAnimationFrame(raf);

      handlePointerDown = (e: PointerEvent) => {
        const target = e.target as HTMLElement | null;
        // Do not interrupt smooth scrolling for in-page hash links
        if (target?.closest("a[href^='#']")) {
          return;
        }

        const isInteractive = target?.closest(
          "button, a, input, select, textarea, [role='button'], [tabindex], .cursor-pointer",
        );

        if (isInteractive && lenis && lenis.isSmooth) {
          lenis.scrollTo(lenis.actualScroll, { immediate: true });
        }
      };

      handleAnchorClick = (e: MouseEvent) => {
        const anchor = (e.target as HTMLElement | null)?.closest("a");
        if (!anchor) return;
        const href = anchor.getAttribute("href");
        if (href && href.startsWith("#") && href.length > 1) {
          try {
            const targetEl = document.querySelector(href);
            if (targetEl && lenis) {
              e.preventDefault();
              lenis.scrollTo(targetEl as HTMLElement, { offset: -90 });
              window.history.pushState(null, "", href);
            }
          } catch {
            // Ignore invalid selector
          }
        }
      };

      window.addEventListener("pointerdown", handlePointerDown, {
        capture: true,
      });
      window.addEventListener("click", handleAnchorClick);
    };

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(initLenis);
    } else {
      setTimeout(initLenis, 200);
    }

    return () => {
      if (handlePointerDown) {
        window.removeEventListener("pointerdown", handlePointerDown, {
          capture: true,
        });
      }
      if (handleAnchorClick) {
        window.removeEventListener("click", handleAnchorClick);
      }
      cancelAnimationFrame(animationFrameId);
      if (lenis) {
        lenis.destroy();
        delete (window as unknown as { __lenis?: Lenis }).__lenis;
      }
    };
  }, []);

  return <>{children}</>;
}
