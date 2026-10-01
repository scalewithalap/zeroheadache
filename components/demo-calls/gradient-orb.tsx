"use client";

import React from "react";
import {
  Play,
  Pause,
  Loader2,
  PhoneIncoming,
  PhoneOutgoing,
} from "lucide-react";
import { useAudioPlayer } from "@/lib/use-audio-player";
import { demoTranscripts, TranscriptCue } from "@/lib/demo-transcripts";

interface GradientOrbProps {
  src: string;
  gradientColors: [string, string, string];
  callType: "inbound" | "outbound";
  label: string;
  description: string;
}

export default function GradientOrb({
  src,
  gradientColors,
  callType,
  label,
  description,
}: GradientOrbProps) {
  const { isPlaying, isLoading, currentTime, ringRef, toggle } =
    useAudioPlayer(src);

  const [color1, color2, color3] = gradientColors;

  // Retrieve transcript cues for this recording
  const transcriptKey = src.replace(/^\/?calls\//, "").replace(/\.mp3$/, "");
  const cues: TranscriptCue[] = demoTranscripts[transcriptKey] || [];

  // Small offset (seconds) so text appears just after words are spoken, not before
  const DISPLAY_OFFSET = 0.05;

  const activeCue: TranscriptCue | null = React.useMemo(() => {
    if (!isPlaying && !isLoading && currentTime === 0) return null;
    if (cues.length === 0) return null;
    if (isLoading && currentTime === 0) return cues[0];

    // Apply offset: effectively delay text display relative to audio
    const displayTime = Math.max(0, currentTime - DISPLAY_OFFSET);

    // Find cue whose range covers displayTime
    const found = cues.find(
      (c) => displayTime >= c.start && displayTime <= c.end,
    );
    if (found) return found;

    // If between cues, pick the most recent one played
    for (let i = cues.length - 1; i >= 0; i--) {
      if (displayTime >= cues[i].start) {
        return cues[i];
      }
    }
    return cues[0];
  }, [isPlaying, isLoading, currentTime, cues]);

  return (
    <div
      className="bg-surface border border-border rounded-2xl p-3.5 sm:p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-brand/30 hover:shadow-md relative overflow-hidden group w-full"
      data-playing={isPlaying}
      data-loading={isLoading}
      style={
        {
          "--orb-color-1": color1,
          "--orb-color-2": color2,
          "--orb-color-3": color3,
          "--orb-glow": color1,
        } as React.CSSProperties
      }
    >
      {/* Top Direction Badge */}
      <div className="flex items-center justify-center">
        {callType === "inbound" ? (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-2xs">
            <PhoneIncoming className="w-3.5 h-3.5 text-emerald-600" />
            <span>{label}</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-800 border border-sky-200/80 shadow-2xs">
            <PhoneOutgoing className="w-3.5 h-3.5 text-sky-600" />
            <span>{label}</span>
          </div>
        )}
      </div>

      {/* Orb container */}
      <div className="relative my-2.5 sm:my-5 flex items-center justify-center">
        {/* Ambient Soft Glow (Dual-tone) */}
        <div
          className="orb-glow-container absolute inset-2 rounded-full blur-2xl opacity-40 transition-opacity duration-500 pointer-events-none group-hover:opacity-70"
          style={{
            background: `radial-gradient(circle, ${color1} 0%, ${color2} 60%, transparent 100%)`,
          }}
        />

        {/* Outer Circular Boundary */}
        <div className="orb-canvas-wrapper relative w-32 h-32 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full overflow-hidden shadow-[0_16px_36px_-10px_rgba(0,0,0,0.22),0_2px_8px_rgba(0,0,0,0.06)] transition-transform duration-500 will-change-transform border border-black/5">
          {/* Base Dual-Color Split Gradient */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${color1} 0%, ${color1} 35%, ${color2} 75%, ${color3} 100%)`,
            }}
          />

          {/* Morphing Gradient Layer 1: Contrasting rotating blob */}
          <div
            className="orb-layer-1 absolute inset-[-25%] rounded-full opacity-90"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${color2} 0%, ${color2} 40%, transparent 72%)`,
            }}
          />

          {/* Morphing Gradient Layer 2: Opposing counter-rotating blob */}
          <div
            className="orb-layer-2 absolute inset-[-25%] rounded-full opacity-85 mix-blend-screen"
            style={{
              background: `radial-gradient(circle at 70% 70%, ${color1} 0%, ${color1} 45%, transparent 75%)`,
            }}
          />

          {/* Morphing Gradient Layer 3: Conic sweep blending both colors */}
          <div
            className="orb-layer-3 absolute inset-[-20%] rounded-full opacity-40 mix-blend-overlay"
            style={{
              background: `conic-gradient(from 45deg at 50% 50%, ${color1}, ${color2}, ${color3}, ${color1})`,
            }}
          />

          {/* 3D Specular Highlight Glint */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 32% 24%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.08) 25%, transparent 55%)",
            }}
          />

          {/* 3D Spherical Edge Shadow (Vignette) */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, transparent 60%, rgba(0, 0, 0, 0.18) 85%, rgba(0, 0, 0, 0.45) 100%)",
            }}
          />

          {/* Fine grain overlay for tactile texture */}
          <div
            className="absolute inset-0 opacity-12 pointer-events-none mix-blend-soft-light"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255, 255, 255, 0.9) 1px, transparent 0)",
              backgroundSize: "4px 4px",
            }}
          />

          {/* Center Circular Play Button Disc */}
          <button
            onClick={toggle}
            aria-label={
              isLoading
                ? `Loading ${label}`
                : isPlaying
                  ? `Pause ${label}`
                  : `Play ${label}`
            }
            className="absolute inset-0 m-auto w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white text-main shadow-[0_4px_16px_rgba(0,0,0,0.18)] flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 z-20 group/btn focus:outline-none focus-visible:ring-2 focus-visible:ring-brand border border-black/5"
          >
            {/* Circular Progress Ring */}
            <svg
              className="absolute -inset-1 w-13 h-13 sm:w-15 sm:h-15 pointer-events-none -rotate-90"
              viewBox="0 0 64 64"
            >
              {/* Background ring track */}
              <circle
                cx="32"
                cy="32"
                r="28"
                className="stroke-black/10 fill-none"
                strokeWidth="2.5"
              />
              {/* Animated Progress Ring */}
              <circle
                ref={ringRef}
                cx="32"
                cy="32"
                r="28"
                className="fill-none stroke-brand"
                strokeWidth="3"
                strokeDasharray="175.93"
                strokeDashoffset="175.93"
                strokeLinecap="round"
                style={{ willChange: "stroke-dashoffset" }}
              />
            </svg>

            {/* Icon */}
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin text-main" />
            ) : isPlaying ? (
              <Pause className="w-5 h-5 fill-current text-main" />
            ) : (
              <Play className="w-5 h-5 fill-current text-main ml-0.5" />
            )}
          </button>
        </div>
      </div>

      {/* Description / Live Transcript */}
      <div className="w-full max-w-lg min-h-10 sm:min-h-12 flex items-center justify-center">
        {isLoading && currentTime === 0 ? (
          <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm text-muted font-medium animate-pulse">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-brand" />
            <span>Downloading audio...</span>
          </div>
        ) : activeCue && (isPlaying || currentTime > 0) ? (
          <div className="flex flex-col items-center justify-center text-center gap-1 w-full px-1 animate-in fade-in duration-150">
            <span
              className={`mt-0.5 md:mt-1 inline-flex items-center px-2 py-px rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider ${
                activeCue.speaker === "ai"
                  ? "bg-brand/10 text-brand border border-brand/20"
                  : "bg-accent/10 text-accent border border-accent/20"
              }`}
            >
              {activeCue.speaker === "ai" ? "AI Assistant" : "Caller"}
            </span>
            <p className="text-xs sm:text-sm text-main font-medium leading-snug mt-0.5 md:mt-1">
              &ldquo;{activeCue.text}&rdquo;
            </p>
          </div>
        ) : (
          <p className="text-sm sm:text-base text-main font-medium leading-snug flex items-center justify-center">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
