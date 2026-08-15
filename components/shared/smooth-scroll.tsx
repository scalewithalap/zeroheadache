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

    const initLenis = () => {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.0,
      });

      function raf(time: number) {
        if (lenis) {
          lenis.raf(time);
          animationFrameId = requestAnimationFrame(raf);
        }
      }

      animationFrameId = requestAnimationFrame(raf);

      handlePointerDown = (e: PointerEvent) => {
        const target = e.target as HTMLElement | null;
        const isInteractive = target?.closest(
          "button, a, input, select, textarea, [role='button'], [tabindex], .cursor-pointer",
        );

        if (isInteractive && lenis && lenis.isSmooth) {
          lenis.scrollTo(lenis.actualScroll, { immediate: true });
        }
      };

      window.addEventListener("pointerdown", handlePointerDown, {
        capture: true,
      });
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
      cancelAnimationFrame(animationFrameId);
      if (lenis) {
        lenis.destroy();
      }
    };
  }, []);

  return <>{children}</>;
}
