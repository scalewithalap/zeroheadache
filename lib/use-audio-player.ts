"use client";

import { useState, useRef, useEffect, useCallback } from "react";

type ActivePlayer = {
  audio: HTMLAudioElement;
  stop: () => void;
};

// Module-level singleton to guarantee strict single-playback mutex across all tabs/orbs
let activePlayer: ActivePlayer | null = null;

export function stopAllDemoAudio() {
  if (activePlayer) {
    activePlayer.stop();
    activePlayer = null;
  }
}

export function useAudioPlayer(src: string) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const startTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lastTimeUpdateRef = useRef<number>(0);

  const updateProgress = useCallback(() => {
    const audio = audioRef.current;
    const ring = ringRef.current;
    if (audio && ring && audio.duration > 0) {
      const circumference = ring.getTotalLength
        ? ring.getTotalLength()
        : 157.08;
      const progress = Math.min(
        1,
        Math.max(0, audio.currentTime / audio.duration),
      );
      ring.style.strokeDashoffset = `${circumference * (1 - progress)}`;
    }

    // Throttled currentTime update (~10Hz) for transcript sync — 
    // much faster than ontimeupdate (~4Hz) but avoids 60fps re-renders
    if (audio) {
      const now = performance.now();
      if (now - lastTimeUpdateRef.current >= 100) {
        lastTimeUpdateRef.current = now;
        setCurrentTime(audio.currentTime);
      }
    }

    if (audio && !audio.paused && !audio.ended) {
      rafIdRef.current = requestAnimationFrame(updateProgress);
    }
  }, []);

  const stop = useCallback(() => {
    // Clear 1-second delayed start timer if active
    if (startTimeoutRef.current) {
      clearTimeout(startTimeoutRef.current);
      startTimeoutRef.current = null;
    }

    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {
        // Ignore if audio not yet seekable
      }
    }

    if (ringRef.current) {
      const circumference = ringRef.current.getTotalLength
        ? ringRef.current.getTotalLength()
        : 157.08;
      ringRef.current.style.strokeDashoffset = `${circumference}`;
    }

    setCurrentTime(0);
    setIsPlaying(false);
    setIsLoading(false);

    if (activePlayer?.audio === audio) {
      activePlayer = null;
    }
  }, []);

  // Cleanup on unmount or src change
  useEffect(() => {
    return () => {
      stop();
      if (audioRef.current) {
        const audio = audioRef.current;
        audio.pause();
        // Remove listeners before clearing src to prevent synthetic error event

        audio.onwaiting = null;
        audio.oncanplay = null;
        audio.onplaying = null;
        audio.onpause = null;
        audio.onended = null;
        audio.onerror = null;
        audio.src = "";
        audioRef.current = null;
      }
    };
  }, [src, stop]);

  const toggle = useCallback(() => {
    // If waiting during the 1-second delay, clicking again cancels playback
    if (startTimeoutRef.current) {
      clearTimeout(startTimeoutRef.current);
      startTimeoutRef.current = null;
      setIsLoading(false);
      setIsPlaying(false);
      setCurrentTime(0);
      if (activePlayer?.audio === audioRef.current) {
        activePlayer = null;
      }
      return;
    }

    // Lazy initialize the audio element on first play click
    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = "auto";

      // currentTime is updated via rAF in updateProgress for ~60fps granularity
      audio.onwaiting = () => setIsLoading(true);
      audio.oncanplay = () => {
        // Only clear loading if we're not currently waiting on the 1-second start timer
        if (!startTimeoutRef.current) {
          setIsLoading(false);
        }
      };
      audio.onplaying = () => {
        setIsLoading(false);
        setIsPlaying(true);
        // Start rAF loop when playback begins (handles resume and initial play)
        if (!rafIdRef.current) {
          rafIdRef.current = requestAnimationFrame(updateProgress);
        }
      };
      audio.onpause = () => setIsPlaying(false);
      audio.onended = () => {
        setIsPlaying(false);
        setCurrentTime(0);
        if (ringRef.current) {
          const circumference = ringRef.current.getTotalLength
            ? ringRef.current.getTotalLength()
            : 157.08;
          ringRef.current.style.strokeDashoffset = `${circumference}`;
        }
        if (activePlayer?.audio === audio) {
          activePlayer = null;
        }
      };
      audio.onerror = () => {
        // Discard if src was cleared or empty
        if (!audio.src || audio.src === window.location.href) return;
        // Discard aborted events (e.g. paused quickly or unmounted)
        if (audio.error?.code === 1) return; // MEDIA_ERR_ABORTED

        console.warn(
          "Audio load error:",
          audio.error?.message || "Format unsupported or network issue",
        );
        setIsLoading(false);
        setIsPlaying(false);
        setCurrentTime(0);
        if (activePlayer?.audio === audio) {
          activePlayer = null;
        }
      };

      audio.src = src;
      audio.load();
      audioRef.current = audio;
    }

    const audio = audioRef.current;

    if (audio.paused) {
      // If another orb is currently playing, stop it first
      if (activePlayer && activePlayer.audio !== audio) {
        activePlayer.stop();
      }

      activePlayer = {
        audio,
        stop,
      };

      // Show connecting/buffering state immediately
      setIsLoading(true);

      // Start playing after exactly 1 second delay
      startTimeoutRef.current = setTimeout(() => {
        startTimeoutRef.current = null;

        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsLoading(false);
              setIsPlaying(true);
              setCurrentTime(audio.currentTime);
              rafIdRef.current = requestAnimationFrame(updateProgress);
            })
            .catch((err) => {
              // Ignore benign abort errors when playback was quickly paused/toggled
              if (err.name === "AbortError") return;
              console.warn("Audio play prevented:", err);
              setIsLoading(false);
              setIsPlaying(false);
              if (activePlayer?.audio === audio) {
                activePlayer = null;
              }
            });
        }
      }, 500);
    } else {
      audio.pause();
      setIsPlaying(false);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      if (activePlayer?.audio === audio) {
        activePlayer = null;
      }
    }
  }, [src, stop, updateProgress]);

  return {
    isPlaying,
    isLoading,
    currentTime,
    ringRef,
    toggle,
    stop,
  };
}
